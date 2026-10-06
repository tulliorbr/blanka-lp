import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domAnimation } from 'motion/react';
import { feedbackLevel } from './feedback';
import { SignsChecklist } from './SignsChecklist';

const items = [
  { id: 'a', text: 'Sinal A' },
  { id: 'b', text: 'Sinal B' },
  { id: 'c', text: 'Sinal C' },
];
const feedback = { few: 'Mensagem leve', many: 'Mensagem forte' };

function setup() {
  const onCheck = vi.fn();
  render(
    <LazyMotion features={domAnimation}>
      <SignsChecklist items={items} helper="ajuda" feedback={feedback} onCheck={onCheck} />
    </LazyMotion>,
  );
  return { onCheck, user: userEvent.setup() };
}

describe('feedbackLevel', () => {
  it.each([
    [0, 'none'],
    [1, 'few'],
    [2, 'few'],
    [3, 'many'],
    [9, 'many'],
  ] as const)('%i marcados → %s', (count, level) => {
    expect(feedbackLevel(count)).toBe(level);
  });
});

describe('SignsChecklist', () => {
  it('alterna aria-checked e mostra a mensagem conforme a quantidade', async () => {
    const { user, onCheck } = setup();
    const [a, b, c] = screen.getAllByRole('checkbox');

    expect(screen.queryByText('Mensagem leve')).not.toBeInTheDocument();

    await user.click(a);
    expect(a).toHaveAttribute('aria-checked', 'true');
    expect(await screen.findByText('Mensagem leve')).toBeInTheDocument();

    await user.click(b);
    await user.click(c);
    expect(await screen.findByText('Mensagem forte')).toBeInTheDocument();
    expect(onCheck).toHaveBeenLastCalledWith(3);

    await user.click(a);
    expect(a).toHaveAttribute('aria-checked', 'false');
  });

  it('não grava nada no storage', async () => {
    const { user } = setup();
    await user.click(screen.getAllByRole('checkbox')[0]);
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });
});
