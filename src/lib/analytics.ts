// Microsoft Clarity (heatmaps, session recordings). It sets cookies, so it loads only after the visitor opts in
// (components/Consent.astro). An empty ID switches the banner and the footer link off.
export const CLARITY_ID = 'z464dtme6f';

// Google Ads conversion tracking (account 181-316-3580). Loads together with Clarity and only after the same opt-in;
// the form reports one conversion after it was sent (lib/track.ts). Enhanced conversions stay off: no form data to Google.
export const ADS_ID = 'AW-18597779170';
export const ADS_FORM_SENT = 'AW-18597779170/RLCLCN6LkMAdEOKtjqRF';

// OpenAI (ChatGPT) ads conversion tracking: the Pixel ID from Ads Manager > Conversions > Data sources. Empty = off.
// Unlike the two above, its script never runs in a page with a form: see lib/openai-ads.ts.
export const OPENAI_PIXEL_ID = 'Hm1STepdCFDf7AJwRYxwoP';

// Google Analytics 4 (property "karatitsyn.com", measurement ID G-...) and Google Tag Manager (container GTM-...).
// Both load only after the opt-in, like the services above (components/Consent.astro). Empty = off.
// GA4 runs through gtag.js from this code, not as a tag inside GTM: a second GA4 tag in the container would count every
// visit twice. The container is for tags agreed with Kiril; whoever publishes it can run code on every page.
export const GA4_ID = 'G-YWYPM35140';
export const GTM_ID = 'GTM-TMZX9QDV';
