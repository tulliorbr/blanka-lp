# 07 · SEO, ética profissional (CFP) e LGPD

## SEO e AEO

Tudo gerado a partir do conteúdo (fonte única) por `seo.plugin.ts` + `src/seo/`:

- **Pré-renderização**: o build injeta o HTML completo da página em `dist/index.html` (robôs de IA como GPTBot, ClaudeBot e PerplexityBot não executam JS).
- `<title>` (≤ 60): **Psicóloga em Santa Cruz do Sul e online | Blanka Finoketti**; `description` (≤ 155); `robots` com `max-image-preview:large`; canonical; `hreflang` pt-BR; `geo.region` BR-RS.
- Open Graph + Twitter Card com `og-image.jpg` (1200×630, 57 KB, gerada por `scripts/generate-icons.mjs`).
- **JSON-LD**: WebSite, WebPage, ImageObject, Person (UNISC, CRP, áreas), MedicalBusiness (endereço da cidade, telefone, serviços online/presencial/Terapia do Esquema), FAQPage.
- **Perguntas frequentes** visíveis na página (`src/content/faq.ts`, aprovadas pela Blanka) — respostas sempre no HTML, mesmo recolhidas.
- `robots.txt` libera explicitamente robôs de busca e de IA; `sitemap.xml` com `lastmod` e imagem; `/llms.txt` (llmstxt.org) com o resumo da página para assistentes.
- Ícones: favicon SVG + PNG 48px (exigência do Google), apple-touch-icon, manifest com ícones 192/512/maskable.
- HTML semântico: um `h1`, `h2` por seção, `h3` nas perguntas, contato em `<address>`.

Fora do código (depois de publicar): Google Search Console e Bing Webmaster Tools (enviar o sitemap) e **Perfil da Empresa no Google** (o fator mais forte de busca local).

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

- **Google Tag Manager** (`GTM-NZ67L6QV`), com o **Google Analytics 4** (`G-HYM64H7RVD`) configurado dentro dele. O GTM carrega no `index.html` com **Consent Mode v2** começando tudo negado; as tags só gravam cookies **depois do consentimento**. Os eventos da página vão ao `dataLayer` como `{ event, ...params }` (gatilhos "Evento personalizado" no GTM): aviso de cookies (`layout/ConsentBanner`) com Aceitar/Recusar; a escolha fica em `localStorage` (`blanka-consent-v1`).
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
