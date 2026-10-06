// [PROPOSTA] Perguntas frequentes para SEO/AEO. As respostas usam só fatos do PDF da Blanka;
// aguardam aprovação dela. Sem preços e sem promessa de resultado (CFP).
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const items: FaqItem[] = [
  {
    id: 'online-presencial',
    question: 'Os atendimentos são online ou presenciais?',
    answer:
      'Os dois. Os atendimentos acontecem de forma online ou presencialmente em Santa Cruz do Sul/RS.',
  },
  {
    id: 'duracao',
    question: 'Quanto tempo dura cada sessão?',
    answer: 'As sessões têm duração de 50 minutos.',
  },
  {
    id: 'terapia-do-esquema',
    question: 'O que é a Terapia do Esquema?',
    answer:
      'É uma abordagem que ajuda a compreender seus padrões, seus esquemas e o seu modo de funcionar: de onde vêm, como se mantêm e como aparecem hoje nas suas relações, no trabalho e em você mesmo(a). Além do trabalho com pensamentos e crenças, utiliza técnicas vivenciais e de imagem, que ajudam a acessar e transformar o que você sente, e não apenas a explicar o que já sabe.',
  },
  {
    id: 'quando-buscar',
    question: 'Quando é hora de buscar terapia?',
    answer:
      'Não existe um momento "certo" ou "grave o suficiente". Alguns sinais: os mesmos problemas se repetem nos relacionamentos, no trabalho ou consigo mesmo(a); a ansiedade, a tristeza ou o cansaço persistem mesmo após descansar; as emoções parecem intensas demais e afetam as relações; ou o trabalho está esgotando você.',
  },
  {
    id: 'burnout',
    question: 'A terapia pode ajudar com estresse e burnout no trabalho?',
    answer:
      'Estresse, esgotamento e burnout estão entre as questões trabalhadas na terapia. Antes da clínica, Blanka trabalhou por quatro anos com RH e recrutamento e seleção na área de tecnologia, o que a aproximou das cobranças do mundo corporativo e de como aquilo que vivemos no trabalho pode impactar a saúde mental.',
  },
  {
    id: 'formacao',
    question: 'Qual é a formação da psicóloga Blanka Finoketti?',
    answer:
      'Blanka Finoketti é psicóloga formada pela UNISC (CRP 07/44873), com formação em andamento em Terapia do Esquema com Ana Rizzon, e tem 4 anos de experiência em RH e recrutamento e seleção na área de tecnologia.',
  },
  {
    id: 'agendar',
    question: 'Como agendar a primeira consulta?',
    answer:
      'Pelo WhatsApp (55) 9 9666-2726, usando o botão "Agendar primeira consulta" desta página.',
  },
];

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Perguntas frequentes',
  items,
};
