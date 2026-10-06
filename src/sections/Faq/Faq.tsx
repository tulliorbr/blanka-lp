import { faq } from '@/content/faq';
import { FaqList } from '@/patterns/FaqList';
import { SectionHeader } from '@/patterns/SectionHeader';
import { Container } from '@/ui/Container';
import { Section } from '@/ui/Section';

export function Faq() {
  return (
    <Section id="perguntas" tone="lilac" labelledBy="perguntas-title" className="grain">
      <Container size="prose" className="flex flex-col gap-10">
        <SectionHeader id="perguntas-title" eyebrow={faq.eyebrow} title={faq.title} tone="sun" />
        <FaqList items={faq.items} />
      </Container>
    </Section>
  );
}
