import type { SocialNetwork } from '@/content/types';

/**
 * Ícones das redes no mesmo traço do lucide (o lucide removeu os ícones de marcas).
 * Instagram e LinkedIn seguem os desenhos antigos do lucide (licença ISC); TikTok é um traço próprio.
 */
const glyphs: Record<SocialNetwork, React.ReactNode> = {
  instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  tiktok: (
    <>
      <path d="M15 2v14a5 5 0 1 1-5-5" />
      <path d="M15 2c.5 3.2 2.9 5.6 6.5 5.8" />
    </>
  ),
};

export interface SocialIconProps {
  network: SocialNetwork;
  size?: number;
  className?: string;
}

export function SocialIcon({ network, size = 20, className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {glyphs[network]}
    </svg>
  );
}
