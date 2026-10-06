import { pains } from '@/content/pains';
import { Reveal } from '@/motion/Reveal';
import { SectionHeader } from '@/patterns/SectionHeader';
import { StackedCards } from '@/patterns/StackedCards';
import { Container } from '@/ui/Container';
import { CtaButton } from '@/ui/CtaButton';
import { Section } from '@/ui/Section';

export function Pains() {
  return (
    <Section id="como-ajuda" tone="cream" labelledBy="como-ajuda-title">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          id="como-ajuda-title"
          eyebrow={pains.eyebrow}
          title={pains.title}
          tone="coral"
        />
        <StackedCards items={pains.items} />
        <Reveal className="flex justify-center">
          <CtaButton location="pains" />
        </Reveal>
      </Container>
    </Section>
  );
}
