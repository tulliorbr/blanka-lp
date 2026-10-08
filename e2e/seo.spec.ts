import { expect, test } from '@playwright/test';

test.describe('SEO/AEO', () => {
  test('sem JavaScript (como robôs de IA) a página tem o conteúdo completo', async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('http://localhost:4173/');
    const body = page.locator('#root');
    for (const text of [
      'Entender não basta',
      'Prazer, sou a Blanka.',
      'No que a terapia pode te ajudar',
      'Como funciona o atendimento',
      'Formação e experiência',
      'Quando é hora de buscar atendimento?',
      'Perguntas frequentes',
      'As sessões têm duração de 50 minutos.',
      'CRP 07/44873',
    ]) {
      await expect(body).toContainText(text);
    }
    await expect(page.locator('h1')).toHaveCount(1);
    await context.close();
  });

  test('meta tags e JSON-LD válidos', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Psicóloga em Santa Cruz do Sul/);
    const head = page.locator('head');
    await expect(head.locator('meta[name="description"]')).toHaveAttribute('content', /.{80,155}/);
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//);
    await expect(head.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /og-image\.jpg$/,
    );

    const raw = await head.locator('script[type="application/ld+json"]').textContent();
    const graph = JSON.parse(raw ?? '{}')['@graph'] as {
      '@type': string;
      mainEntity?: unknown[];
      sameAs?: string[];
    }[];
    // Perfis oficiais ligam a pessoa às redes (identidade única para Google e IAs).
    expect(graph.find((n) => n['@type'] === 'Person')?.sameAs).toEqual([
      'https://www.instagram.com/blankapsico/',
      'https://www.linkedin.com/in/blankapf/',
      'https://www.tiktok.com/@blanka.finoketti',
    ]);
    const types = graph.map((n) => n['@type']);
    expect(types).toEqual(
      expect.arrayContaining(['WebSite', 'WebPage', 'Person', 'MedicalBusiness', 'FAQPage']),
    );
    expect(graph.find((n) => n['@type'] === 'FAQPage')?.mainEntity?.length).toBeGreaterThan(3);
  });

  test('arquivos para robôs e imagens de compartilhamento existem', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toMatch(/User-agent: GPTBot[\s\S]*Sitemap: https:\/\//);
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://');
    const llms = await (await request.get('/llms.txt')).text();
    expect(llms).toMatch(/^# Blanka Finoketti/);
    // Lighthouse exige ao menos um link em Markdown: [nome](url).
    expect(llms).toMatch(/\[[^\]]+\]\(https:\/\/[^)]+\)/);
    expect(JSON.parse(await (await request.get('/site.webmanifest')).text()).icons).toHaveLength(3);
    for (const path of ['/og-image.jpg', '/icons/favicon-48.png', '/icons/apple-touch-icon.png']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test('FAQ: abre e fecha as respostas', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('blanka-consent-v1', 'denied'));
    await page.goto('/#perguntas');
    const question = page.getByRole('button', { name: 'Quanto tempo dura cada sessão?' });
    await question.click();
    await expect(question).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.getByRole('region', { name: 'Quanto tempo dura cada sessão?' }),
    ).toBeVisible();
    await question.click();
    await expect(question).toHaveAttribute('aria-expanded', 'false');
  });
});
