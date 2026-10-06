import { useState } from 'react';
import { m } from 'motion/react';
import { site } from '@/content/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { ease } from '@/motion/presets';
import { MobileMenu } from '@/layout/MobileMenu';
import { CtaButton } from '@/ui/CtaButton';
import { MenuToggle } from './MenuToggle';

const sectionIds = site.nav.map((item) => item.href.slice(1));

export function Header() {
  const { direction, scrolled } = useScrollDirection();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const hidden = direction === 'down' && !open;

  function toggle() {
    if (!open) track('menu_open');
    setOpen(!open);
  }

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4"
        initial={{ y: -100 }}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.45, ease: ease.out }}
      >
        <div
          className={cn(
            'mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full px-4 transition-[background-color,box-shadow,backdrop-filter] duration-500 sm:px-6',
            scrolled &&
              !open &&
              'bg-paper/80 shadow-[0_10px_30px_-18px_rgba(42,30,63,0.45)] backdrop-blur-md',
          )}
        >
          <a
            href="#inicio"
            className="group flex flex-col leading-none"
            onClick={() => setOpen(false)}
          >
            <span className="font-display group-hover:text-coral-deep text-xl font-semibold tracking-tight transition-colors">
              {site.name}
            </span>
            <span className="text-ink-soft text-[0.7rem] font-medium tracking-[0.2em] uppercase">
              {site.role.toLowerCase()}
            </span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'true' : undefined}
                      className="group relative inline-flex min-h-11 items-center px-3 text-sm font-semibold"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'bg-brand-gradient absolute inset-x-3 bottom-2 h-0.5 origin-left rounded-full transition-transform duration-300',
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <CtaButton location="header" label={site.ctaShortLabel} size="sm" />
            </div>
            <MenuToggle open={open} onToggle={toggle} className="lg:hidden" />
          </div>
        </div>
      </m.header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
