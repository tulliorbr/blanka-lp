# 07 · SEO, ética profissional (CFP) e LGPD

## SEO

Meta tags estáticas no `index.html` (não dependem de JS — importantes para pré-visualização no WhatsApp/Instagram):

- `<title>`: **Blanka Finoketti · Psicóloga em Santa Cruz do Sul e online | Terapia do Esquema**
- `meta description` (≤ 155 caracteres): "Psicoterapia com acolhimento e escuta genuína. Atendimento online e presencial em Santa Cruz do Sul/RS. Agende sua primeira consulta."
- Open Graph + Twitter Card com `og-image.jpg` (1200×630, colorido, com nome e foto).
- `link rel="canonical"`, `robots.txt`, `sitemap.xml`.
- **JSON-LD** `Psychologist` (schema.org, subtipo de `MedicalBusiness`) com nome, cidade, `areaServed`, `telephone`, `sameAs` (Instagram), `availableService` (online/presencial).
- Palavras-chave naturais no texto: psicóloga Santa Cruz do Sul, terapia online, Terapia do Esquema, burnout, ansiedade.
- Hierarquia de títulos correta (h1 no Hero, h2 por seção).

## Ética profissional — Código de Ética do Psicólogo / CFP

Requisitos que **devem ser validados pela Blanka** (ela é a responsável técnica pela divulgação):

- [ ] **Nome completo e número do CRP visíveis** (header ou hero + rodapé).
- [ ] **Não prometer resultados**, cura ou prazos ("você vai superar a ansiedade em X sessões" — proibido).
- [ ] **Sem depoimentos de pacientes** nem avaliações/estrelas.
- [ ] **Não usar preço como forma de propaganda** (não exibir promoções/descontos).
- [ ] Não se apresentar como **"especialista em Terapia do Esquema"** — usar "formação em andamento", como no PDF (título de especialista exige registro no CFP).
- [ ] Atendimento online: confirmar **cadastro no e-Psi** (Resolução CFP nº 11/2018) e, se houver, exibir o selo/indicação.
- [ ] Checklist de sinais explicitamente **não é diagnóstico** (texto já previsto no componente).
- [ ] ~~Aviso de emergência no rodapé (CVV 188 / SAMU 192)~~ — removido a pedido da Blanka.
- [ ] Não usar imagens que sensacionalizem sofrimento (fotos de banco de imagem com pessoas chorando etc.).

## LGPD / privacidade

- **Google Analytics 4** (`G-HYM64H7RVD`), escolhido pela Blanka. Como usa cookies, só é carregado **depois do consentimento**: aviso de cookies (`layout/ConsentBanner`) com Aceitar/Recusar; a escolha fica em `localStorage` (`blanka-consent-v1`).
- Recusou → o GA nunca é carregado. Retirou o consentimento depois → `ga-disable` + remoção dos cookies `_ga`. Link **Preferências de cookies** no rodapé reabre o aviso.
- A tag do GA **não** fica no `index.html`; é inserida por `src/lib/analytics.ts`. Em dev nada é enviado (`VITE_ANALYTICS_IN_DEV=true` para testar).
- O `SignsChecklist` **não salva** as respostas; o analytics recebe só **quantos** sinais foram marcados, nunca quais (dado de saúde é sensível pela LGPD).
- Nenhum formulário na v1; o contato acontece pelo WhatsApp. Se um formulário for adicionado no futuro: consentimento explícito, finalidade declarada, política de privacidade.

## Eventos de analytics (GA4)

| Evento | Parâmetros | Para quê |
|---|---|---|
| (automático) `page_view`, `user_engagement`, `scroll` | — | visitantes, tempo médio de engajamento, rolagem |
| `whatsapp_click` | `cta_location` (hero, pains, signs, final, header, menu, sticky-mobile) | cliques no WhatsApp e de onde vieram |
| `section_view` | `section_id` | até onde as pessoas leem |
| `signs_start` | — | quantas pessoas usam as perguntas |
| `signs_checked` | `signs_count` | quantos sinais marcam (nunca quais) |
| `menu_open` | — | uso do menu mobile |
