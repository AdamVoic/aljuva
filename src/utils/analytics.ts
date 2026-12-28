/**
 * Pasirenkama Google Analytics 4 integracija per VITE_GA_MEASUREMENT_ID.
 * Scenarijus įkeliamas tik tuomet, kai yra sukonfigūruotas ID IR vartotojas davė sutikimą.
 * Asmens duomenys ar gedimo aprašymai niekada nesiunčiami.
 */

export type AnalyticsConsent = 'granted' | 'denied' | 'unset';

const CONSENT_STORAGE_KEY = 'aljuva_analytics_consent';
const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let scriptLoaded = false;

export function hasAnalyticsConfigured(): boolean {
  return Boolean(MEASUREMENT_ID);
}

export function getAnalyticsConsent(): AnalyticsConsent {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'granted' || raw === 'denied') return raw;
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function setAnalyticsConsent(consent: Exclude<AnalyticsConsent, 'unset'>): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch {
    // Saugykla nepasiekiama — tęsiame tik atmintyje
  }

  if (consent === 'granted' && MEASUREMENT_ID) {
    loadGaScript(MEASUREMENT_ID);
  } else if (consent === 'denied' && window.gtag && MEASUREMENT_ID) {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
    });
  }
}

function loadGaScript(id: string): void {
  if (scriptLoaded || typeof document === 'undefined') return;
  scriptLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function initAnalyticsIfAllowed(): void {
  if (!MEASUREMENT_ID) return;
  if (getAnalyticsConsent() === 'granted') {
    loadGaScript(MEASUREMENT_ID);
  }
}

export function trackEvent(
  eventName: 'phone_click' | 'service_select' | 'booking_open',
  params?: Record<string, string>,
): void {
  if (!MEASUREMENT_ID || getAnalyticsConsent() !== 'granted' || !window.gtag) {
    return;
  }
  window.gtag('event', eventName, params || {});
}
