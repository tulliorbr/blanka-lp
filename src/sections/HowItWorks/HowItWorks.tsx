import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import { howItWorks } from '@/content/howItWorks';
import { cn } from '@/lib/cn';
import { Reveal } from '@/motion/Reveal';
import { ScrollWords } from '@/motion/ScrollWords';
import { InfoChips } from '@/patterns/InfoChips';
import { SectionHeader } from '@/patterns/SectionHeader';
import { StepFlow } from '@/patterns/StepFlow';
import { MorphBlob } from '@/motion/MorphBlob';
import { Scene3DSlot } from '@/three/Scene3DSlot';
import { Container } from '@/ui/Container';
import { Section } from '@/ui/Section';
import { Text } from '@/ui/Text';

export function HowItWorks() {
  const reduced = useReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] });
  // O nó só termina de se desfazer depois que a frase acendeu.
  const knotProgress = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  return (
    <Section id="atendimento" tone="ink" labelledBy="atendimento-title">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          id="atendimento-title"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          tone="sky"
        />
        <InfoChips chips={howItWorks.chips} />
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <Text size="lead" className="text-cream/85">
              {howItWorks.intro}
            </Text>
          </Reveal>
          <Reveal delay={0.1}>
            <Text size="lead" className="text-cream/85">
              {howItWorks.understanding}
            </Text>
          </Reveal>
        </div>
      </Container>

      {/* Bloco "fixado": a frase acende e o nó se desfaz enquanto o usuário rola. */}
      <div ref={pinRef} className={cn('relative', !reduced && 'h-[220vh]')}>
        <div className={cn(!reduced && 'sticky top-0 flex min-h-[100dvh] items-center pt-16')}>
          <Container className="grid items-center gap-4 py-10 md:grid-cols-[2fr_3fr] md:gap-12">
            <Scene3DSlot
              scene="patternKnot"
              progress={knotProgress}
              fallback={
                <MorphBlob tones={['lilac', 'sky', 'mint']} animated={!reduced} className="w-3/4" />
              }
              className="mx-auto aspect-square w-full max-w-[min(52vw,26rem)] md:max-w-none"
            />
            <ScrollWords
              text={howItWorks.turningPoint}
              progress={scrollYProgress}
              range={[0.05, 0.75]}
              highlight={howItWorks.turningPointHighlight}
              className="font-display text-cream text-[1.2rem] leading-snug font-medium sm:text-3xl md:text-4xl"
            />
          </Container>
        </div>
      </div>

      <Container className="pt-6">
        <StepFlow steps={howItWorks.steps} />
      </Container>
    </Section>
  );
}
