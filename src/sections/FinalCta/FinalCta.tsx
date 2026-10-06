import { finalCta } from '@/content/finalCta';
import { MorphBlob } from '@/motion/MorphBlob';
import { Reveal } from '@/motion/Reveal';
import { SplitText } from '@/motion/SplitText';
import { Container } from '@/ui/Container';
import { CtaButton } from '@/ui/CtaButton';
import { Heading } from '@/ui/Heading';
import { Text } from '@/ui/Text';

export function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="bg-brand-gradient animate-gradient grain text-ink relative isolate scroll-mt-20 overflow-hidden bg-[length:200%_200%] py-24 md:py-36"
    >
      <MorphBlob
        tones={['sun', 'coral']}
        className="absolute -top-16 -left-16 -z-10 w-56 opacity-70"
      />
      <MorphBlob
        tones={['mint', 'sky']}
        className="absolute -right-12 -bottom-16 -z-10 w-64 opacity-70"
        style={{ animationDelay: '-7s' }}
      />
      <Container size="prose" className="flex flex-col items-center gap-6 text-center">
        <Heading level={2} id="contato-title" size="display">
          <SplitText text={finalCta.title} />
        </Heading>
        <Reveal>
          <Text size="lead" className="mx-auto">
            {finalCta.subtitle}
          </Text>
        </Reveal>
        <Reveal preset="scaleIn" delay={0.2}>
          <CtaButton location="final" variant="dark" />
        </Reveal>
      </Container>
    </section>
  );
}
