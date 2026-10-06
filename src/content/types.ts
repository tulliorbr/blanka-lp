import type { IconName } from '@/ui/Icon/icons';

export type ColorTone = 'coral' | 'lilac' | 'sun' | 'sky' | 'rose' | 'mint';

export type CtaLocation =
  'header' | 'menu' | 'hero' | 'pains' | 'signs' | 'final' | 'sticky-mobile';

export type BookingConfig =
  { kind: 'whatsapp'; phone: string; message: string } | { kind: 'url'; href: string };

export type SocialNetwork = 'instagram' | 'linkedin' | 'tiktok';

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  handle: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface ChipContent {
  icon: IconName;
  label: string;
  tone: ColorTone;
}

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  tone: ColorTone;
  icon: IconName;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  tone: ColorTone;
}

export interface TimelineItem {
  id: string;
  title: string;
  detail?: string;
  status: 'done' | 'in-progress';
  icon: IconName;
  tone: ColorTone;
  highlight?: { value: number; suffix: string; label: string };
}

export interface Sign {
  id: string;
  text: string;
}
