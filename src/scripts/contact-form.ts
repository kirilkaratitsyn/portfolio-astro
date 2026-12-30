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
  const extra = form.querySelector<HTMLDetailsElement>('[data-extra]');
  const message = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
  if (extra && shopField && message) {
    const project = form.querySelector<HTMLInputElement>('input[value="project"]')!;
    const clearError = () => shopField.setCustomValidity('');
    form.addEventListener('input', clearError);
    project.addEventListener('change', () => { extra.open = true; });
    // "Projekt anfragen" (components/ShopActions.astro) opens the form with the project enquiry picked.
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element) || !event.target.closest('[data-pick-topic="project"]')) return;
      project.checked = true;
      // The extra fields open once the scroll to the form has ended: a page that changes length on the way stops the
      // scroll (scripts/motion.ts measures it again).
      let last = -1;
      let left = 40;
      const timer = window.setInterval(() => {
        const arrived = window.scrollY === last && form.getBoundingClientRect().top < window.innerHeight;
        last = window.scrollY;
        if (!arrived && --left > 0) return;
        window.clearInterval(timer);
        if (project.checked) extra.open = true;
      }, 150);
    });
    form.addEventListener('reset', () => {
      extra.open = false;
      clearError();
    });
  }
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
    if (extra && shopField && !shopField.value.trim() && !message?.value.trim()) {
      shopField.setCustomValidity(form.dataset.missing!);
      shopField.reportValidity();
      return;
    }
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
