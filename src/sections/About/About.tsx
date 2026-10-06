import { about } from '@/content/about';
import { site } from '@/content/site';
import { Reveal, Stagger } from '@/motion/Reveal';
import { PhotoBlob } from '@/patterns/PhotoBlob';
import { QuoteHighlight } from '@/patterns/QuoteHighlight';
import { SectionHeader } from '@/patterns/SectionHeader';
import { Container } from '@/ui/Container';
import { Pill } from '@/ui/Pill';
import { Section } from '@/ui/Section';
import { Text } from '@/ui/Text';

export function About() {
  return (
    <Section id="sobre" tone="lilac" labelledBy="sobre-title" className="grain overflow-hidden">
      <Container className="grid items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <PhotoBlob
          src={about.photo.src}
          alt={about.photo.alt}
          initials="BF"
          className="max-w-xs md:max-w-sm"
        />

        <div className="flex flex-col gap-6">
          <SectionHeader id="sobre-title" eyebrow={about.eyebrow} title={about.title} tone="sun" />
          <Stagger className="flex flex-col gap-4" gap={0.12}>
            {about.paragraphs.map((p) => (
              <Reveal key={p.slice(0, 24)}>
                <Text>{p}</Text>
              </Reveal>
            ))}
          </Stagger>
          <Stagger as="ul" className="flex flex-wrap gap-2" gap={0.1}>
            {about.values.map((v) => (
              <Reveal key={v.label} as="li" preset="scaleIn">
                <Pill tone={v.tone}>{v.label}</Pill>
              </Reveal>
            ))}
          </Stagger>
          <p className="text-ink-soft text-sm font-semibold">
            {site.name} · {site.role} · {site.crp}
          </p>
        </div>
      </Container>

      <Container size="prose" className="mt-20 md:mt-28">
        <QuoteHighlight quote={about.quote} />
      </Container>
    </Section>
  );
}
