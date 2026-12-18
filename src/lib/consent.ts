// The visitor's answer to the cookie notice (components/Consent.astro), kept in local storage.
// Each time a service was added, "Accept" got a new value, so an older yes never covers a service it was not asked about:
// 'granted' = Microsoft Clarity; 'granted-ads' = plus Google Ads; 'granted-ads-openai' = plus OpenAI (ChatGPT) ads;
// 'granted-ads-openai-ga' = plus Google Analytics and Google Tag Manager.
export const CONSENT_KEY = 'consent-analytics';
export const CONSENT_ALL = 'granted-ads-openai-ga';

type Service = 'clarity' | 'google' | 'openai' | 'analytics';
const COVERS: Record<string, Service[]> = {
  granted: ['clarity'],
  'granted-ads': ['clarity', 'google'],
  'granted-ads-openai': ['clarity', 'google', 'openai'],
  [CONSENT_ALL]: ['clarity', 'google', 'openai', 'analytics'],
};

export function readConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

/** Did the visitor accept this service? */
export const allows = (service: Service, choice = readConsent()) => Boolean(choice && COVERS[choice]?.includes(service));
