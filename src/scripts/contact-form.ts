// The contact forms (sections/Contact.astro, pages/de/website-fuer-autohaendler.astro): every form[data-contact-form].
import { track } from '../lib/track';
import { source } from '../lib/source';

// Sends the form without leaving the page, and says how it went. The page and the utm_* of its address go along,
// so the email shows where the visitor came from. When the visitor first touches the form, a signed token comes
// from the same address (api/contact.js): no message goes out without one, and not within seconds of it.
const DAY_HALF = 12 * 60 * 60 * 1000;
for (const form of document.querySelectorAll<HTMLFormElement>('[data-contact-form]')) {
  let token: Promise<string> | null = null;
  let tokenAt = 0;
  const getToken = () => {
    if (!token || Date.now() - tokenAt > DAY_HALF) {
      tokenAt = Date.now();
      token = fetch(form.action, { headers: { accept: 'application/json' }, cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
        .then((data: { token?: string }) => data.token || '')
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
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    status.hidden = true;
    try {
      // A tab left open for half a day gets a new token, and then waits the few seconds the server asks for.
      const stale = token !== null && Date.now() - tokenAt > DAY_HALF;
      const t = await getToken();
      if (stale) await new Promise((resolve) => setTimeout(resolve, 3500));
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), t }),
      });
      if (!response.ok) throw new Error(String(response.status));
      token = null;
      form.reset();
      say('[data-form-sent]');
      track('form_sent');
    } catch {
      say('[data-form-failed]');
    } finally {
      button.disabled = false;
      button.textContent = button.dataset.label!;
    }
  });
}
