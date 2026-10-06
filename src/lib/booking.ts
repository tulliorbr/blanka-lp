import type { BookingConfig } from '@/content/types';

export function bookingHref(config: BookingConfig): string {
  if (config.kind === 'url') return config.href;
  const phone = config.phone.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(config.message)}`;
}

/** Detecta valores de exemplo esquecidos em site.ts. */
export function isPlaceholderBooking(config: BookingConfig): boolean {
  if (config.kind === 'url') return config.href.trim() === '';
  return /0{6,}|X/i.test(config.phone);
}
