import { m } from 'motion/react';
import type { PainPoint } from '@/content/types';
import { TiltCard } from '@/motion/TiltCard';
import { Card } from '@/ui/Card';
import { Heading } from '@/ui/Heading';
import { Icon } from '@/ui/Icon';
import { Text } from '@/ui/Text';
import { iconMotion } from './iconMotion';

export interface PainCardProps {
  pain: PainPoint;
  index: number;
}

export function PainCard({ pain, index }: PainCardProps) {
  return (
    <TiltCard className="h-full">
      <m.div className="h-full" initial="rest" whileHover="active" whileTap="active">
        <Card tone={pain.tone} elevated className="flex h-full min-h-64 flex-col gap-4">
          <span
            aria-hidden="true"
            className="font-display text-ink/10 pointer-events-none absolute -right-2 -bottom-6 text-[8rem] leading-none font-bold select-none"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <m.span
            className="bg-paper/70 text-ink inline-grid size-12 place-items-center rounded-full"
            variants={{ rest: {}, active: iconMotion[pain.icon] ?? { scale: 1.15 } }}
          >
            <Icon name={pain.icon} size={22} />
          </m.span>
          <Heading level={3} size="h4" className="font-display max-w-[24ch] text-xl">
            {pain.title}
          </Heading>
          <Text size="small" className="text-ink/85 relative">
            {pain.description}
          </Text>
        </Card>
      </m.div>
    </TiltCard>
  );
}
