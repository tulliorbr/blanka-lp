import { useState } from 'react';
import { signs } from '@/content/signs';
import { Reveal } from '@/motion/Reveal';
import { SectionHeader } from '@/patterns/SectionHeader';
import { SignsChecklist } from '@/patterns/SignsChecklist';
import { Scene3DSlot } from '@/three/Scene3DSlot';
import { Container } from '@/ui/Container';
import { CtaButton } from '@/ui/CtaButton';
import { Section } from '@/ui/Section';
import { Text } from '@/ui/Text';

export function Signs() {
  const [pulse, setPulse] = useState(0);

  return (
    <Section id="quando-buscar" tone="mint" labelledBy="quando-buscar-title" className="grain">
      <Container className="flex flex-col gap-8">
        <SectionHeader
          id="quando-buscar-title"
          eyebrow={signs.eyebrow}
          title={signs.title}
          tone="lilac"
        />
        <Reveal>
          <Text size="lead">{signs.intro}</Text>
        </Reveal>

        <div className="relative">
          <Scene3DSlot
            scene="confettiOrbs"
            pulseKey={pulse}
            interactive={false}
            fallback={null}
            className="absolute inset-0 z-10"
          />
          <SignsChecklist
            items={signs.items}
            helper={signs.helper}
            feedback={signs.feedback}
            onCheck={() => setPulse((n) => n + 1)}
            action={
              <Reveal className="flex flex-col items-start gap-5 pt-4">
                <p className="font-display text-h3 font-medium text-balance">{signs.closing}</p>
                <CtaButton location="signs" />
              </Reveal>
            }
          />
        </div>
      </Container>
    </Section>
  );
}
