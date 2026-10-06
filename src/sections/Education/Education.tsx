import { education } from '@/content/education';
import { MorphBlob } from '@/motion/MorphBlob';
import { Parallax } from '@/motion/Parallax';
import { SectionHeader } from '@/patterns/SectionHeader';
import { Timeline } from '@/patterns/Timeline';
import { Container } from '@/ui/Container';
import { Section } from '@/ui/Section';

export function Education() {
  return (
    <Section id="formacao" tone="sun" labelledBy="formacao-title" className="grain overflow-hidden">
      <Parallax offset={-120} className="absolute top-10 -right-24 -z-10 w-72 opacity-50">
        <MorphBlob tones={['coral', 'rose']} blur />
      </Parallax>
      <Container className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <SectionHeader
          id="formacao-title"
          eyebrow={education.eyebrow}
          title={education.title}
          tone="coral"
          className="md:sticky md:top-32 md:self-start"
        />
        <Timeline items={education.items} />
      </Container>
    </Section>
  );
}
