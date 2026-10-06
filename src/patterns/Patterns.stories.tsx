import type { Meta, StoryObj } from '@storybook/react-vite';
import { about } from '@/content/about';
import { education } from '@/content/education';
import { hero } from '@/content/hero';
import { howItWorks } from '@/content/howItWorks';
import { pains } from '@/content/pains';
import { signs } from '@/content/signs';
import { InfoChips } from './InfoChips';
import { PainCard } from './PainCard';
import { PhotoBlob } from './PhotoBlob';
import { QuoteHighlight } from './QuoteHighlight';
import { SectionHeader } from './SectionHeader';
import { SignsChecklist } from './SignsChecklist';
import { StackedCards } from './StackedCards';
import { StepFlow } from './StepFlow';
import { Timeline } from './Timeline';

const meta = { title: 'Patterns', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cabecalho: Story = {
  render: () => (
    <SectionHeader id="demo" eyebrow={pains.eyebrow} title={pains.title} tone="coral" />
  ),
};

export const Chips: Story = { render: () => <InfoChips chips={hero.chips} trigger="mount" /> };

export const CardDeDor: Story = {
  render: () => (
    <div className="max-w-sm">
      <PainCard pain={pains.items[0]} index={0} />
    </div>
  ),
};

export const CardsEmpilhados: Story = { render: () => <StackedCards items={pains.items} /> };

export const Citacao: Story = { render: () => <QuoteHighlight quote={about.quote} /> };

export const Foto: Story = {
  render: () => <PhotoBlob alt={about.photo.alt} initials="BF" className="max-w-xs" />,
};

export const LinhaDoTempo: Story = {
  parameters: { backgrounds: { value: 'cream' } },
  render: () => <Timeline items={education.items} />,
};

export const Passos: Story = {
  globals: { backgrounds: { value: 'ink' } },
  render: () => <StepFlow steps={howItWorks.steps} />,
};

export const ChecklistDeSinais: Story = {
  render: () => (
    <SignsChecklist items={signs.items} helper={signs.helper} feedback={signs.feedback} />
  ),
};
