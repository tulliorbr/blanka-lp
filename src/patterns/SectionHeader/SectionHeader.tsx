import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal } from '@/motion/Reveal';
import { SplitText } from '@/motion/SplitText';
import { Heading } from '@/ui/Heading';
import { Pill } from '@/ui/Pill';
import { Text } from '@/ui/Text';

export interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: ColorTone;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  tone = 'sun',
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <Reveal preset="scaleIn">
        <Pill tone={tone}>{eyebrow}</Pill>
      </Reveal>
      <Heading level={2} id={id} className="max-w-[18ch]">
        <SplitText text={title} />
      </Heading>
      {description && (
        <Reveal delay={0.2}>
          <Text size="lead" muted className={cn(align === 'center' && 'mx-auto')}>
            {description}
          </Text>
        </Reveal>
      )}
    </header>
  );
}
