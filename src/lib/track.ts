// Conversion events. Names only, no personal data: the event goes to Microsoft Clarity and, for a sent form, to Google Ads
// and OpenAI ads, and only when the visitor has accepted it (window.clarity and window.gtag exist only after consent, see
// components/Consent.astro; lib/openai-ads.ts asks for the consent itself).
import { ADS_FORM_SENT } from './analytics';
import { allows } from './consent';
import { reportLead } from './openai-ads';

type Tracker = (command: string, ...args: unknown[]) => void;

export function track(name: string) {
  const w = window as unknown as { clarity?: Tracker; gtag?: Tracker };
  try {
    w.clarity?.('event', name);
    if (name === 'form_sent') {
      w.gtag?.('event', 'conversion', { send_to: ADS_FORM_SENT });
      reportLead();
    }
  } catch {
    // analytics must never break the page
  }
}

/** An enquiry that really arrived, for the Tag Manager container: a sent form or a confirmed Cal.com booking. No personal
    data, and nothing without the analytics opt-in. The Ads conversion of the form is sent by track() above, so a tag in
    the container must not report it to the same Ads action again. */
export function leadEvent(type: 'form' | 'booking') {
  if (!allows('analytics')) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event: 'generate_lead', event_label: 'generate_lead', lead_type: type });
}

/** One delegated listener for the ways to reach Kiril that are links or buttons; the form calls track() itself. */
export function trackClicks() {
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest('[data-cal-link]')) return track('book_call');
    if (target.closest('a[href^="mailto:"]')) return track('email_click');
    if (target.closest('a[href^="https://wa.me/"]')) return track('whatsapp_click');
    if (target.closest('[data-pick-topic="project"]')) return track('cta_project');
    if (target.closest('a[href$="#contact"], a[href$="#shop-check"]')) track('cta_shop_check');
  });
  // Cal.com reports a confirmed booking (layouts/BaseLayout.astro).
  document.addEventListener('cal-booked', () => {
    track('booking_done');
    leadEvent('booking');
  });
}
