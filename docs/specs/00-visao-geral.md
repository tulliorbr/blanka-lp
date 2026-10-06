# 00 · Visão geral

## Objetivo

Converter visitantes em **agendamentos da primeira consulta** com a psicóloga Blanka Finoketti, transmitindo **acolhimento, afeto e competência técnica** (Terapia do Esquema) num layout colorido, vivo e memorável.

## Público-alvo

1. **Profissionais sobrecarregados** (especialmente do mundo corporativo/tecnologia) — estresse, burnout, ansiedade. Diferencial direto: a Blanka trabalhou 4 anos com RH em tecnologia.
2. **Pessoas que percebem padrões repetitivos** — já entendem o problema (muitas já fizeram terapia), mas não conseguem mudar. Diferencial: Terapia do Esquema + técnicas vivenciais ("entender não basta").
3. **Pessoas com relações instáveis / emoções intensas**.
4. **Pais e mães de adolescentes** em fase de mudança.

Acesso majoritário esperado: **celular, vindo do Instagram/WhatsApp/Google**. Por isso o design é mobile-first e o tempo até o primeiro conteúdo é crítico.

## Tom de voz

Acolhedor, humano, sem jargão, sem alarmismo. Fala em 2ª pessoa ("você"). Nada de promessas de cura ou resultado.

## Métricas de sucesso

| Métrica | Meta |
|---|---|
| Taxa de clique em CTA "Agendar primeira consulta" | ≥ 6% das sessões |
| LCP mobile (4G, aparelho intermediário) | < 2,5 s |
| Lighthouse mobile — Performance / A11y / SEO / Best Practices | ≥ 90 / ≥ 95 / 100 / ≥ 95 |
| CLS | < 0,05 |
| Rolagem até a seção "Quando é hora…" | ≥ 40% das sessões |

## Escopo

**Dentro:** página única (one-page) com âncoras; CTA para WhatsApp (ou link de agenda); cenas 3D; animações; SEO; analytics (GA4 com consentimento); deploy estático.

**Fora (por enquanto):** blog, área do paciente, agendamento integrado com pagamento, CMS, múltiplos idiomas. A arquitetura de `content/` deve permitir plugar um CMS depois sem refatorar componentes.
