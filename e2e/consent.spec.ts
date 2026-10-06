import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const GA = /googletagmanager\.com\/gtag\/js\?id=G-HYM64H7RVD/;

/** Intercepta o gtag.js (não envia nada ao Google) e conta quantas vezes foi pedido. */
async function mockGtag(page: Page) {
  const requests: string[] = [];
  // Pega o script (googletagmanager) e a coleta (google-analytics): nada sai para o Google.
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
  return requests;
}

/** Lê os eventos enviados ao dataLayer: ['event', nome, params]. */
function events(page: Page): Promise<unknown[][]> {
  return page.evaluate(() => {
    const layer = (window as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? [];
    return layer.map((args) => Array.from(args)).filter((args) => args[0] === 'event');
  });
}

test('o aviso aparece e o Google Analytics não carrega antes da escolha', async ({ page }) => {
  const requests = await mockGtag(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(requests).toEqual([]);
  const results = await new AxeBuilder({ page })
    .include('[aria-labelledby="consent-title"]')
    .analyze();
  expect(
    results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical'),
  ).toEqual([]);
});

test('recusar: some, não carrega o GA e lembra a escolha', async ({ page }) => {
  const requests = await mockGtag(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Recusar' }).click();
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeHidden();
  await page.reload();
  await page.waitForTimeout(1500);
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toHaveCount(0);
  expect(requests).toEqual([]);
});

test('aceitar: carrega o GA e registra WhatsApp e sinais (só a quantidade)', async ({ page }) => {
  const requests = await mockGtag(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Aceitar' }).click();
  await expect.poll(() => requests.filter((u) => GA.test(u)).length).toBe(1);

  // Clique no WhatsApp (sem sair da página).
  await page.evaluate(() =>
    document.addEventListener('click', (e) => {
      if ((e.target as Element).closest('[data-cta]')) e.preventDefault();
    }),
  );
  await page.locator('[data-cta="hero"]').click();

  await page.locator('#quando-buscar').scrollIntoViewIfNeeded();
  const boxes = page.getByRole('checkbox');
  await boxes.nth(0).click();
  await boxes.nth(3).click();

  await expect
    .poll(async () => (await events(page)).map((e) => e[1]))
    .toEqual(expect.arrayContaining(['whatsapp_click', 'signs_start', 'signs_checked']));
  const sent = await events(page);
  expect(sent).toContainEqual(['event', 'whatsapp_click', { cta_location: 'hero' }]);
  expect(sent).toContainEqual(['event', 'signs_checked', { signs_count: 2 }]);
  // Nenhum evento carrega quais sinais foram marcados.
  expect(JSON.stringify(sent)).not.toMatch(/ansiedade|repeat|persist|intense/);
});

test('"Preferências de cookies" no rodapé reabre o aviso', async ({ page }) => {
  await mockGtag(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Recusar' }).click();
  await page.getByRole('button', { name: 'Preferências de cookies' }).click();
  await expect(page.getByRole('heading', { name: 'Cookies e privacidade' })).toBeVisible();
});
