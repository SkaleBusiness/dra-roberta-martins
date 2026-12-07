import { CLINIC_CONFIG } from '../config/clinic';

export type ConsentStatus = 'pending' | 'accepted' | 'essential_only';

export type ConversionIntentType =
  | 'whatsapp_click'
  | 'interest_implantes'
  | 'interest_facetas'
  | 'schedule_evaluation_click'
  | 'clinical_cases_view'
  | 'scroll_depth';

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
}

const UTM_KEYS: Array<keyof UtmParams> = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
];

const CONSENT_STORAGE_KEY = 'rm_odontologia_lgpd_consent';
const UTM_STORAGE_KEY = 'rm_odontologia_utms';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function captureAndPersistUtms(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const search = new URLSearchParams(window.location.search);
    const existingRaw = sessionStorage.getItem(UTM_STORAGE_KEY);
    const existing: UtmParams = existingRaw ? JSON.parse(existingRaw) : {};
    const updated: UtmParams = { ...existing };

    let hasNew = false;
    for (const key of UTM_KEYS) {
      const value = search.get(key);
      if (value) {
        updated[key] = value;
        hasNew = true;
      }
    }

    if (hasNew) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch {
    return {};
  }
}

export function getStoredUtms(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getStoredConsent(): ConsentStatus {
  if (typeof window === 'undefined') return 'pending';
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'essential_only') return value;
    return 'pending';
  } catch {
    return 'pending';
  }
}

export function setStoredConsent(status: 'accepted' | 'essential_only'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage restriction
  }
  if (status === 'accepted') {
    initializeAnalyticsTags();
  }
}

let tagsInitialized = false;

export function initializeAnalyticsTags(): void {
  if (typeof window === 'undefined' || tagsInitialized) return;
  if (getStoredConsent() !== 'accepted') return;

  tagsInitialized = true;
  window.dataLayer = window.dataLayer || [];

  const { gtmId, ga4Id, metaPixelId } = CLINIC_CONFIG.tracking;

  if (gtmId && !document.getElementById('rm-gtm-script')) {
    const script = document.createElement('script');
    script.id = 'rm-gtm-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  }

  if (ga4Id && !document.getElementById('rm-ga4-script')) {
    const script = document.createElement('script');
    script.id = 'rm-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ arguments: args });
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { anonymize_ip: true });
  }

  if (metaPixelId && !document.getElementById('rm-meta-pixel')) {
    const script = document.createElement('script');
    script.id = 'rm-meta-pixel';
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    if (window.fbq) {
      window.fbq('init', metaPixelId);
      window.fbq('track', 'PageView');
    }
  }
}

export function trackEvent(
  eventName: ConversionIntentType,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const consent = getStoredConsent();
  if (consent !== 'accepted') {
    return;
  }

  const utms = getStoredUtms();
  const payload = {
    event: eventName,
    ...params,
    ...utms,
    page_location: window.location.href,
    timestamp: new Date().toISOString(),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, { ...params, ...utms });
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'whatsapp_click') {
      window.fbq('trackCustom', 'WhatsAppIntentClick', { ...params, ...utms });
    } else {
      window.fbq('trackCustom', eventName, { ...params, ...utms });
    }
  }
}

export function buildWhatsAppUrl(
  message: string,
  _placement?: string,
  _interestArea?: 'implantes' | 'facetas' | 'geral'
): string {
  const utms = getStoredUtms();
  const campaignRef = utms.utm_campaign ? ` [Ref: ${utms.utm_campaign}]` : '';
  const finalMessage = `${message}${campaignRef}`;
  const cleanPhone = CLINIC_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(finalMessage);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export function handleWhatsAppNavigation(
  placement: string,
  interestArea: 'implantes' | 'facetas' | 'geral' = 'geral'
): void {
  // Importante: clique no WhatsApp registra apenas intenção de contato, não agendamento confirmado.
  trackEvent('whatsapp_click', {
    placement,
    interest_area: interestArea,
    intent_only: true,
    confirmed_booking: false,
  });

  trackEvent('schedule_evaluation_click', {
    placement,
    interest_area: interestArea,
  });

  if (interestArea === 'implantes') {
    trackEvent('interest_implantes', { placement });
  } else if (interestArea === 'facetas') {
    trackEvent('interest_facetas', { placement });
  }
}
