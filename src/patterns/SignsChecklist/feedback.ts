export type SignsFeedbackLevel = 'none' | 'few' | 'many';

/** 0 → nenhuma mensagem; 1–2 → acolhimento leve; 3+ → convite ao primeiro passo. */
export function feedbackLevel(checked: number): SignsFeedbackLevel {
  if (checked <= 0) return 'none';
  return checked < 3 ? 'few' : 'many';
}
