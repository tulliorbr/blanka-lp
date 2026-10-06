import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColorTone } from '@/content/types';
import { toneClasses, toneOrder } from '@/lib/tones';
import { Card } from '@/ui/Card';
import { Chip } from '@/ui/Chip';
import { Heading } from '@/ui/Heading';
import { Icon, icons, type IconName } from '@/ui/Icon';
import { Pill } from '@/ui/Pill';
import { Text } from '@/ui/Text';

const meta = { title: 'UI/Fundamentos' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cores: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {toneOrder.map((tone: ColorTone) => (
        <div key={tone} className="ring-ink/10 overflow-hidden rounded-[var(--radius-md)] ring-1">
          <div className={`h-16 ${toneClasses[tone].bg}`} />
          <div className={`h-8 ${toneClasses[tone].soft}`} />
          <p className="p-2 text-sm font-semibold">{tone}</p>
        </div>
      ))}
    </div>
  ),
};

export const Tipografia: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Heading level={1}>Entender não basta.</Heading>
      <Heading level={2}>No que a terapia pode te ajudar</Heading>
      <Heading level={3}>Compreender</Heading>
      <Text size="lead">Psicoterapia com afeto, acolhimento e escuta genuína.</Text>
      <Text>Texto de corpo em Plus Jakarta Sans, 16px no mínimo.</Text>
      <Text size="small" muted>
        Texto pequeno e secundário.
      </Text>
    </div>
  ),
};

export const PillsEChips: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {toneOrder.map((tone) => (
          <Pill key={tone} tone={tone}>
            {tone}
          </Pill>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip icon="monitor" label="Online" tone="sky" />
        <Chip icon="map-pin" label="Presencial" tone="mint" />
        <Chip icon="clock" label="50 minutos" tone="sun" />
      </div>
    </div>
  ),
};

export const Cards: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>Card neutro</Card>
      <Card tone="coral" elevated>
        Card colorido com sombra no tom
      </Card>
    </div>
  ),
};

export const Icones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(Object.keys(icons) as IconName[]).map((name, i) => (
        <span key={name} className="flex flex-col items-center gap-1 text-xs">
          <Icon name={name} tone={toneOrder[i % toneOrder.length]} />
          {name}
        </span>
      ))}
    </div>
  ),
};
