import { m } from 'motion/react';
import { hero } from '@/content/hero';
import { MorphBlob } from '@/motion/MorphBlob';
import { Reveal, Stagger } from '@/motion/Reveal';
import { SplitText } from '@/motion/SplitText';
import { InfoChips } from '@/patterns/InfoChips';
import { Scene3DSlot } from '@/three/Scene3DSlot';
import { Button } from '@/ui/Button';
import { Container } from '@/ui/Container';
import { CtaButton } from '@/ui/CtaButton';
import { Heading } from '@/ui/Heading';
import { Pill } from '@/ui/Pill';
import { Text } from '@/ui/Text';

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="bg-cream relative isolate overflow-hidden"
    >
      <MorphBlob
        tones={['rose', 'sun']}
        blur
        className="absolute -top-24 -right-32 -z-10 w-[28rem] opacity-40"
      />
      <MorphBlob
        tones={['sky', 'lilac']}
        blur
        className="absolute bottom-0 -left-40 -z-10 w-[24rem] opacity-30"
        style={{ animationDelay: '-6s' }}
      />

      <Container className="grid min-h-[100dvh] items-center gap-x-10 gap-y-8 pt-28 pb-16 md:grid-cols-[1.15fr_1fr] md:grid-rows-[1fr_auto] md:pt-32">
        <Stagger
          trigger="mount"
          gap={0.12}
          delay={0.6}
          className="flex flex-col gap-6 md:row-start-1 md:self-end"
        >
          <Reveal preset="scaleIn">
            <Pill tone="lilac">{hero.eyebrow}</Pill>
          </Reveal>
          <Heading level={1} id="hero-title">
            <SplitText text={hero.title} trigger="mount" delay={0.1} highlight={['transformar']} />
          </Heading>
          <Reveal>
            <Text size="lead" muted>
              {hero.subtitle}
            </Text>
          </Reveal>
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaButton location="hero" fullWidthOnMobile />
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
        </Stagger>

        <Scene3DSlot
          scene="emotionBlob"
          className="mx-auto aspect-square w-full max-w-[min(88vw,34rem)] md:col-start-2 md:row-span-2 md:row-start-1"
        />

        <InfoChips
          chips={hero.chips}
          trigger="mount"
          delay={1.1}
          className="md:row-start-2 md:self-start"
        />
      </Container>

      <ScrollHint />
    </section>
  );
}

function ScrollHint() {
  return (
    <m.a
      href="#sobre"
      aria-label="Rolar para a próxima seção"
      className="border-ink/30 absolute bottom-6 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border-2 pt-2 lg:flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      <m.span
        className="bg-ink/50 block h-2 w-1 rounded-full"
        animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </m.a>
  );
}
