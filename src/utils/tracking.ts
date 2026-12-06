declare global {
  interface Window {
    fbq?: (
      action: string,
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

export function trackTelegramJoin(placement: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Boss Trading Telegram',
        content_category: placement,
      });
    }
  } catch {
    // Ignore tracking errors if script is blocked by browser privacy settings
  }
}
