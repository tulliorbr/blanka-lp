import { m } from 'motion/react';
import { site } from '@/content/site';
import { track } from '@/lib/analytics';
import { spring } from '@/motion/presets';
import { SocialIcon } from '@/ui/SocialIcon';

/** Instagram, LinkedIn e TikTok como botões redondos animados. */
export function SocialLinks() {
  return (
    <ul className="mt-4 flex gap-3" aria-label="Redes sociais">
      {site.social.map((s) => (
        <li key={s.network}>
          <m.a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${s.label} (${s.handle})`}
            title={`${s.label} · ${s.handle}`}
            onClick={() => track('social_click', { network: s.network })}
            className="bg-cream/10 text-cream hover:bg-sun hover:text-ink grid size-12 place-items-center rounded-full transition-colors"
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            transition={spring.bouncy}
          >
            <SocialIcon network={s.network} size={22} />
          </m.a>
        </li>
      ))}
    </ul>
  );
}
