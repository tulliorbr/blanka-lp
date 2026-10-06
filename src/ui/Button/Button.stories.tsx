import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '@/ui/Icon';
import { Button } from './Button';

const meta = {
  title: 'UI/Button',
  component: Button,
  args: { href: '#', children: 'Agendar primeira consulta' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'dark', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary', trailing: <Icon name="arrow-right" size={18} /> },
};
export const Dark: Story = { args: { variant: 'dark' } };
export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Conhecer meu trabalho' },
};
export const Ghost: Story = { args: { variant: 'ghost', children: 'Saiba mais' } };
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
      <Button {...args} size="lg" />
    </div>
  ),
};
