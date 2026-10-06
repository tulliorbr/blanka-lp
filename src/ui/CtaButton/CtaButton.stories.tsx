import type { Meta, StoryObj } from '@storybook/react-vite';
import { CtaButton } from './CtaButton';

const meta = {
  title: 'UI/CtaButton',
  component: CtaButton,
  args: { location: 'hero' },
} satisfies Meta<typeof CtaButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dark: Story = { args: { variant: 'dark', location: 'final' } };
export const FullWidthOnMobile: Story = { args: { fullWidthOnMobile: true } };
export const Short: Story = { args: { label: 'Agendar', size: 'sm', location: 'header' } };
