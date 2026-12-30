// The contact forms (sections/Contact.astro, pages/de/website-fuer-autohaendler.astro): every form[data-contact-form].
import { leadEvent, track } from '../lib/track';
import { source } from '../lib/source';

// Sends the form without leaving the page, and says how it went. The page and the utm_* of its address go along,
// so the email shows where the visitor came from. When the visitor first touches the form, a signed token comes
// from the same address (api/contact.js): no message goes out without one, and not within seconds of it.
const DAY_HALF = 12 * 60 * 60 * 1000;
for (const form of document.querySelectorAll<HTMLFormElement>('[data-contact-form]')) {
  let token: Promise<string> | null = null;
  let tokenAt = 0;
  let readyAt = 0;
  const getToken = () => {
    if (!token || Date.now() - tokenAt > DAY_HALF) {
      tokenAt = Date.now();
      token = fetch(form.action, { headers: { accept: 'application/json' }, cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
        .then((data: { token?: string }) => {
          // api/contact.js drops submissions within 3s of issue, including fast autofill.
          readyAt = performance.now() + 3100;
          return data.token || '';
        })
        .catch(() => {
          token = null;
          return '';
        });
    }
    return token;
  };
  form.addEventListener('focusin', getToken);
  form.addEventListener('input', getToken);
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const say = (selector: string) => {
    status.textContent = form.querySelector(selector)!.textContent;
    status.hidden = false;
  };
  // "Call me back": the phone field shows, and is required, only while the box is ticked (forms without it skip this).
  const callback = form.querySelector<HTMLInputElement>('[data-callback]');
  const phoneLabel = form.querySelector<HTMLElement>('[data-phone]');
  const phone = phoneLabel?.querySelector<HTMLInputElement>('input');
  const syncPhone = () => {
    if (!callback || !phoneLabel || !phone) return;
    phoneLabel.hidden = !callback.checked;
    phone.required = callback.checked;
  };
  syncPhone();
  callback?.addEventListener('change', () => {
    syncPhone();
    if (callback.checked) phone?.focus();
  });
  form.addEventListener('reset', () => setTimeout(syncPhone));
  // Coming from the move calculator with a shop already on Shopify (scripts/umzug.ts): its domain goes into the
  // Shop-Check form, once.
  const shopField = form.querySelector<HTMLInputElement>('input[name="shop"]');
  if (shopField && !shopField.value && form.querySelector('input[name="topic"][value="check"]')) {
    try {
      const domain = sessionStorage.getItem('shop-check-domain');
      if (domain) {
        shopField.value = domain;
        sessionStorage.removeItem('shop-check-domain');
      }
    } catch {
      /* storage off */
    }
  }
  const steps = form.hasAttribute('data-steps') ? stepByStep(form) : null;
  const hidden = (name: string) => form.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  hidden('page').value = location.pathname;
  // Filled when the form is sent, so a consent given meanwhile still counts (lib/source.ts).
  const fillSource = () => {
    const from = source();
    hidden('utm').value = from.utm;
    hidden('ref').value = from.ref;
    hidden('land').value = from.land;
  };
  fillSource();
  form.addEventListener('focusin', fillSource);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    // Enter in an early step goes on to the next one; the last step sends.
    if (steps && !steps.ready()) return;
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    status.hidden = true;
    try {
      const fields = Object.fromEntries(new FormData(form).entries());
      const t = await getToken();
      if (!t) throw new Error('Contact form unavailable');
      const remaining = readyAt - performance.now();
      if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ ...fields, t }),
      });
      if (!response.ok) throw new Error(String(response.status));
      token = null;
      form.reset();
      say('[data-form-sent]');
      track('form_sent');
      leadEvent('form');
    } catch {
      say('[data-form-failed]');
    } finally {
      button.disabled = false;
      button.textContent = button.dataset.label!;
    }
  });
}

/** The form of sections/Contact.astro, one question at a time: the store check in two steps (topic, then shop and email),
    a project in three (topic, plan, email). */
function stepByStep(form: HTMLFormElement) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => form.querySelector<T>(selector)!;
  const panels = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const [topicPanel, aboutPanel, contactPanel] = panels;
  const next = find('[data-next]');
  const back = find('[data-back]');
  const send = find('button[type="submit"]');
  const count = find('[data-step-count]');
  const privacy = find('[data-privacy]');
  const shop = find<HTMLInputElement>('input[name="shop"]');
  const message = find<HTMLTextAreaElement>('textarea[name="message"]');
  let step = 0;
  const topic = () => find<HTMLInputElement>('input[name="topic"]:checked');
  const plan = () => (topic().value === 'check' ? [[topicPanel], [aboutPanel, contactPanel]] : [[topicPanel], [aboutPanel], [contactPanel]]);

  const show = (to = step) => {
    const check = topic().value === 'check';
    const pages = plan();
    step = Math.min(to, pages.length - 1);
    const last = step === pages.length - 1;
    for (const panel of panels) panel.hidden = !pages[step].includes(panel);
    for (const part of form.querySelectorAll<HTMLElement>('[data-for]')) part.hidden = part.dataset.for !== (check ? 'check' : 'project');
    shop.required = check;
    // A new shop has no address yet, and the store check needs no message.
    find('[data-shop]').hidden = topic().value === 'new';
    find('[data-message]').hidden = check;
    message.placeholder = topic().dataset.hint || '';
    count.textContent = count.dataset.text!.replace('{n}', String(step + 1)).replace('{total}', String(pages.length));
    count.hidden = false;
    next.hidden = last;
    send.hidden = !last;
    privacy.hidden = !last;
    back.hidden = step === 0;
  };

  /** The first field of the step that is not filled in properly gets the browser's own hint. */
  const valid = (index: number) => {
    for (const panel of plan()[index]) {
      for (const field of panel.querySelectorAll<HTMLInputElement>('input, textarea')) {
        if (field.checkValidity()) continue;
        if (index !== step) show(index);
        field.reportValidity();
        return false;
      }
    }
    return true;
  };

  const move = (to: number) => {
    find('[data-form-status]').hidden = true;
    show(to);
    [...form.querySelectorAll<HTMLElement>('[data-step-title]')].find((title) => title.offsetParent)?.focus({ preventScroll: true });
    const top = form.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight / 2) form.scrollIntoView({ block: 'start' });
  };
  const forward = () => {
    if (!valid(step)) return;
    move(step + 1);
    track(`form_step_${step + 1}`);
  };

  // Hidden steps hold required fields, so the steps check themselves (valid) instead of the browser on submit.
  form.noValidate = true;
  next.addEventListener('click', forward);
  back.addEventListener('click', () => move(step - 1));
  topicPanel.addEventListener('change', () => show());
  // Sent: only the thank-you stays. A link to the form (pick) starts it again.
  form.addEventListener('reset', () => setTimeout(() => {
    find<HTMLDetailsElement>('[data-extra]').open = false;
    for (const part of [...panels, count, next, back, send, privacy]) part.hidden = true;
  }));

  const pick = (value: string) => {
    form.querySelector<HTMLInputElement>(`input[name="topic"][value="${value}"]`)!.checked = true;
    find('[data-form-status]').hidden = true;
    show(value === 'check' ? 1 : 0);
  };
  // "Projekt anfragen" (data-pick-topic) opens the form with that topic picked, a store check link opens the check itself.
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-pick-topic], a[href$="#shop-check"]') : null;
    if (!link || link.pathname !== location.pathname) return;
    // The step changes once the scroll to the form has ended: a page that changes length on the way stops the scroll
    // (scripts/motion.ts measures it again).
    let last = -1;
    let left = 40;
    const timer = window.setInterval(() => {
      const arrived = window.scrollY === last && form.getBoundingClientRect().top < window.innerHeight;
      last = window.scrollY;
      if (!arrived && --left > 0) return;
      window.clearInterval(timer);
      pick(link.dataset.pickTopic || 'check');
    }, 150);
  });

  if (location.hash === '#shop-check') pick('check');
  else show(0);

  return {
    /** True on the last step with every step filled in; otherwise it goes on, or shows what is missing. */
    ready() {
      if (step < plan().length - 1) {
        forward();
        return false;
      }
      return plan().every((_, index) => valid(index));
    },
  };
}
