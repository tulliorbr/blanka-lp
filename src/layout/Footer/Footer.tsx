import { site } from '@/content/site';
import { bookingHref } from '@/lib/booking';
import { setConsent } from '@/lib/consent';
import { Container } from '@/ui/Container';
import { Icon } from '@/ui/Icon';

export function Footer() {
  const year = new Date().getFullYear();
  const contacts = [
    {
      icon: 'message-circle' as const,
      label: `WhatsApp ${site.phoneDisplay}`,
      href: bookingHref(site.booking),
    },
    site.instagram && { icon: 'sparkles' as const, label: 'Instagram', href: site.instagram },
    site.email && { icon: 'mail' as const, label: site.email, href: `mailto:${site.email}` },
  ].filter((c) => !!c);

  return (
    <footer className="bg-ink text-cream pt-16 pb-28 md:pb-12">
      <Container className="flex flex-col gap-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <p className="font-display text-2xl font-semibold">{site.name}</p>
            <p className="text-cream/75">
              {site.role} · {site.crp}
            </p>
            <p className="text-cream/75 flex items-center gap-2">
              <Icon name="map-pin" size={16} /> {site.city} e online
            </p>
          </div>

          <nav aria-label="Rodapé">
            <ul className="flex flex-col gap-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-cream/80 hover:text-sun inline-flex min-h-10 items-center transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic">
            <ul className="flex flex-col gap-1">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-cream/80 hover:text-sun inline-flex min-h-10 items-center gap-2 transition-colors"
                  >
                    <Icon
                      name={c.icon}
                      size={18}
                      className="transition-transform group-hover:-rotate-12"
                    />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>

        <div className="border-cream/15 text-cream/70 flex flex-col gap-3 border-t pt-8 text-sm">
          <p>{site.privacyNotice}</p>
          <p>
            <button
              type="button"
              onClick={() => setConsent(null)}
              className="hover:text-sun min-h-10 underline underline-offset-2 transition-colors"
            >
              {site.consent.manage}
            </button>
          </p>
          <p>
            © {year} {site.name} · {site.crp}
          </p>
        </div>
      </Container>
    </footer>
  );
}
