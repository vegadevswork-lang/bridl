declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

let gaInitialized = false;

export function initAnalytics() {
  if (typeof window === 'undefined' || gaInitialized || !GA_ID) return;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

export function trackPageView(path: string) {
  if (typeof window === 'undefined') return;
  initAnalytics();
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackLeadEvent(
  eventName: 'form_submit' | 'call_click' | 'whatsapp_click',
  params?: Record<string, string>,
) {
  if (typeof window === 'undefined') return;
  initAnalytics();
  window.gtag?.('event', eventName, params || {});
}
