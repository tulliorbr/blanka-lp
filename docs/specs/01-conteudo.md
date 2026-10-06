# 01 · Conteúdo e estrutura da página

Texto transcrito **fielmente** do `LP Blanka.pdf`. Trechos marcados com **[PROPOSTA]** não estão no PDF e precisam de aprovação da Blanka antes do lançamento.

Todo o conteúdo abaixo deve ser implementado em `src/content/` (ver [02-arquitetura.md](./02-arquitetura.md)) — nunca hardcoded em JSX.

## Ordem das seções

| # | Seção | Âncora | Arquivo de conteúdo | Origem |
|---|---|---|---|---|
| 0 | Header | — | `site.ts` | [PROPOSTA] |
| 1 | Hero | `#inicio` | `hero.ts` | Aprovado (opção A) |
| 2 | Sobre mim | `#sobre` | `about.ts` | PDF |
| 3 | No que a terapia pode te ajudar | `#como-ajuda` | `pains.ts` | PDF |
| 4 | Como funciona o atendimento | `#atendimento` | `howItWorks.ts` | PDF |
| 5 | Formação e experiência | `#formacao` | `education.ts` | PDF |
| 6 | Quando é hora de buscar atendimento? | `#quando-buscar` | `signs.ts` | PDF |
| 7 | CTA final + Rodapé | `#contato` | `site.ts` | PDF + aprovado |

---

## 0. Header [PROPOSTA]

- Marca: **Blanka Finoketti** · subtítulo "Psicóloga · CRP __/_____"
- Navegação (desktop): Sobre · Como ajuda · Atendimento · Formação · Contato
- Mobile: botão de menu (hambúrguer animado → X) abrindo painel em tela cheia.
- CTA compacto: "Agendar"

## 1. Hero (aprovado: opção A)

O PDF não tem Hero. Proposta construída a partir da própria copy dela:

- **Eyebrow:** Psicóloga · Terapia do Esquema · Online e em Santa Cruz do Sul/RS
- **Título (opção A):** Entender não basta. Vamos transformar o que se repete.
- **Título (opção B):** Um espaço para entender o que você vive — e construir novos caminhos.
- **Subtítulo:** Psicoterapia com afeto, acolhimento e escuta genuína, respeitando o seu tempo e a sua singularidade.
- **CTA primário:** Agendar primeira consulta
- **CTA secundário:** Conhecer meu trabalho (rola até `#sobre`)
- **Selos rápidos:** Online ou presencial · Sessões de 50 min · Terapia do Esquema

## 2. Sobre mim

> Sou Blanka Finoketti, psicóloga formada pela UNISC, com formação em andamento em Terapia do Esquema pela Ana Rizzon.
>
> Antes de chegar à clínica, trabalhei por quatro anos com RH e recrutamento e seleção na área de tecnologia. Essa experiência me aproximou das relações de trabalho, das cobranças do mundo corporativo e de como aquilo que vivemos no trabalho pode impactar nossa saúde mental. Mais do que uma fonte de renda, o trabalho é um espaço de relações, reconhecimento, cobranças e experiências que também nos atravessam.
>
> Meu trabalho é feito com afeto, acolhimento e escuta genuína, respeitando o tempo e a singularidade de cada pessoa. A terapia é um espaço para entender o que você vive, construir novos caminhos e, aos poucos, encontrar formas mais livres de se relacionar consigo e com o mundo.

- Destaque visual (citação grande, animada): *"Mais do que uma fonte de renda, o trabalho é um espaço de relações, reconhecimento, cobranças e experiências que também nos atravessam."*
- Palavras-chave em "pílulas" coloridas: **afeto · acolhimento · escuta genuína**.
- Foto da Blanka (pendente).

## 3. No que a terapia pode te ajudar

Seis cards, cada um com cor própria da paleta e ícone.

| id | Título | Descrição | Cor | Ícone sugerido (lucide) |
|---|---|---|---|---|
| `burnout` | Está sobrecarregado no trabalho | Estresse, esgotamento e burnout: quando o trabalho consome a energia, o sono e a vontade de fazer qualquer coisa. | coral | `battery-low` |
| `patterns` | Identifica padrões, mas não consegue fazer escolhas diferentes | Percebe que algumas escolhas se repetem, mesmo quando você sabe que não te fazem bem. | lilac | `repeat` |
| `self-sabotage` | Se sabota sem entender por quê | Adia, foge de oportunidades ou se afasta de quem importa, mesmo desejando o contrário. | sun | `undo-2` |
| `anxiety` | Tem dificuldade de desacelerar, sentindo ansiedade | Sua cabeça não para: você pensa, antecipa, se preocupa e sente dificuldade para descansar. | sky | `wind` |
| `relationships` | Tem relações instáveis ou conturbadas | Com família, amigos ou parceiros: aproximações e rupturas intensas, conflitos que se repetem e a sensação de não conseguir construir vínculos seguros. | rose | `heart-crack` |
| `emotions` | Sente que suas emoções causam prejuízo | Reações intensas que parecem maiores do que a situação e dificuldade de se acalmar depois. | mint | `waves` |

- **CTA:** Agendar primeira consulta
- Sugestão de revisão (não obrigatória): "sobrecarregado" → "sobrecarregado(a)", para manter a linguagem inclusiva usada no resto do texto.

## 4. Como funciona o atendimento

- **Info-chips:** 💻 Online · 📍 Presencial em Santa Cruz do Sul/RS · ⏱ Sessões de 50 minutos
- Texto:

> Os atendimentos acontecem de forma online ou presencialmente em Santa Cruz do Sul/RS. As sessões têm duração de 50 minutos.
>
> Na terapia, você pode: compreender seus padrões, seus esquemas e o seu modo de funcionar: de onde vêm, como se mantêm e como aparecem hoje nas suas relações, no trabalho e em você mesmo(a).
>
> Mas entender não basta. Por isso, além do trabalho com pensamentos e crenças, a Terapia do Esquema utiliza técnicas vivenciais e de imagem, que ajudam a acessar e transformar o que você sente, e não apenas a explicar o que já sabe.

- "**Mas entender não basta.**" é o momento-chave da página: revelação palavra por palavra ligada ao scroll + cena 3D do nó que se desfaz (ver [05](./05-animacoes-e-3d.md)).
- Sugestão de estrutura visual em 3 passos: **Compreender** (de onde vêm) → **Perceber** (como se mantêm / como aparecem hoje) → **Transformar** (técnicas vivenciais e de imagem).

## 5. Formação e experiência

Linha do tempo:

1. Graduação em Psicologia pela UNISC
2. Formação em Terapia do Esquema com Ana Rizzon (em andamento)
3. 4 anos de atuação em RH, atuando no recrutamento e seleção na área de tecnologia, o que me fez compreender de perto como o mundo corporativo atual impacta a saúde mental.

Destaque numérico animado: **4 anos** em RH de tecnologia.

> ⚠️ Não usar o termo "especialista em Terapia do Esquema" — a formação está em andamento (ver [07](./07-seo-etica-lgpd.md)).

## 6. Quando é hora de buscar atendimento?

> Não existe um momento "certo" ou "grave o suficiente". Mas alguns sinais podem indicar que é hora de pedir ajuda:

Sinais (lista interativa — ver componente `SignsChecklist`):

1. Você sente que os mesmos problemas se repetem, em relacionamentos, no trabalho ou consigo mesmo(a)
2. Já fez terapia, entende seus comportamentos, mas sente que algo continua se repetindo
3. A ansiedade, a tristeza ou o cansaço persistem, mesmo após descansar
4. Suas emoções parecem intensas demais e afetam suas relações
5. Você tem dificuldade para construir ou manter relações saudáveis
6. Sente vazio, inadequação ou baixa autoestima com frequência
7. O trabalho está esgotando você e isso já aparece no sono, no humor e na saúde física
8. Percebe que "se sabota" ou tem uma relação difícil com a comida
9. Seu filho ou filha adolescente está vivendo mudanças e você sente que ele(a) precisa de apoio.

Fechamento:

> Dar o primeiro passo já é um ato corajoso de cuidado consigo mesmo(a).

- **CTA:** Agendar primeira consulta

## 7. CTA final + Rodapé (aprovado)

- Bloco final colorido reaproveitando a frase "Dar o primeiro passo já é um ato corajoso de cuidado consigo mesmo(a)." se o checklist não for usado como fechamento; caso contrário, usar só o rodapé.
- Rodapé: nome, **CRP**, cidade/UF, WhatsApp, Instagram, e-mail, link de mapa (se houver consultório com endereço público), ano/©.
- Aviso de emergência (CVV 188 / SAMU 192): **removido a pedido da Blanka**.

## CTAs

Todos os botões "Agendar primeira consulta" usam o mesmo componente (`CtaButton`) e a mesma fonte de verdade (`site.ts › booking`):

```ts
booking: {
  kind: 'whatsapp',              // ou 'url' (Calendly, Doctoralia, etc.)
  phone: '55519XXXXXXXX',
  message: 'Olá, Blanka! Vim pelo site e gostaria de agendar uma primeira consulta.',
}
```

Cada CTA envia um evento `cta_click` com `location` (`hero`, `pains`, `signs`, `final`, `header`, `sticky-mobile`).

## Pendências de conteúdo

| Item | Bloqueia lançamento? |
|---|---|
| Número do **CRP** | ✅ 07/44873 |
| WhatsApp ou link de agendamento | ✅ (55) 9 9666-2726 |
| Aprovação do Hero (opção A ou B) | **Sim** |
| Fotos profissionais (retrato + 1–2 de ambiente/consultório) | Sim (há placeholder) |
| Instagram, e-mail | Não |
| Endereço do consultório (mostrar ou não?) | Não |
| Cadastro e-Psi (atendimento online) — confirmar | Recomendado |
| Logo / monograma, se existir | Não (usar wordmark tipográfico) |
| Domínio (ex.: blankapsico.com) | Para deploy final |
