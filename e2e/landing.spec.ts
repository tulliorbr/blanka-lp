import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const isMobile = (name: string) => name === 'mobile';
const CONSENT_KEY = 'blanka-consent-v1';

// Nestes testes a escolha de cookies já foi feita ("recusar"), para o aviso não
// cobrir a página. O fluxo do aviso em si está em consent.spec.ts.
test.beforeEach(async ({ page }) => {
  await page.addInitScript((key) => localStorage.setItem(key, 'denied'), CONSENT_KEY);
});

test('carrega com h1 visível e sem erros no console', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.mouse.wheel(0, 4000);
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test('todos os CTAs apontam para o WhatsApp com mensagem', async ({ page }) => {
  await page.goto('/');
  const ctas = page.locator('[data-cta]');
  expect(await ctas.count()).toBeGreaterThanOrEqual(4);
  for (const href of await ctas.evaluateAll((els) => els.map((el) => el.getAttribute('href')))) {
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+/);
  }
});

test('sem rolagem horizontal', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('menu mobile abre, prende foco e fecha com Esc e ao clicar num link', async ({
  page,
}, info) => {
  test.skip(!isMobile(info.project.name), 'menu só existe no mobile');
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Abrir menu' });
  await toggle.click();
  const dialog = page.getByRole('dialog', { name: 'Menu' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Sobre' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await dialog.getByRole('link', { name: 'Formação' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('#formacao')).toBeInViewport();
});

test('checklist mostra mensagens e não grava nada', async ({ page }) => {
  await page.goto('/#quando-buscar');
  const boxes = page.getByRole('checkbox');
  await boxes.nth(0).click();
  await expect(page.getByText('Se algo aqui ressoou em você')).toBeVisible();
  await boxes.nth(1).click();
  await boxes.nth(2).click();
  await expect(page.getByText('Você não precisa lidar com isso sozinho(a)')).toBeVisible();
  await expect(boxes.nth(0)).toHaveAttribute('aria-checked', 'true');
  // Só a escolha de cookies fica guardada; nada sobre os sinais.
  const stored = await page.evaluate(() => [
    ...Object.keys(localStorage),
    ...Object.keys(sessionStorage),
  ]);
  expect(stored).toEqual([CONSENT_KEY]);
});

test('barra de CTA fixa aparece após o Hero e some no bloco final', async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), 'barra fixa só no mobile');
  await page.goto('/');
  const bar = page.locator('[data-cta="sticky-mobile"]');
  await expect(bar).toHaveCount(0);
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5));
  await expect(bar).toBeVisible();
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await expect(bar).toHaveCount(0);
});

test('com movimento reduzido nenhum canvas WebGL é criado @webgl', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://localhost:4173/');
  await page.waitForLoadState('load');
  await page.waitForTimeout(3000);
  await expect(page.locator('canvas')).toHaveCount(0);
  await context.close();
});

/** Fixa o hardware que a página enxerga (useDeviceTier), independente da máquina do teste. */
async function simulateHardware(page: Page, cores: number, memoryGb: number) {
  await page.addInitScript(
    ([c, m]) => {
      Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => c });
      Object.defineProperty(navigator, 'deviceMemory', { get: () => m });
    },
    [cores, memoryGb],
  );
}

test('3D é carregado depois da página (um único canvas) @webgl', async ({ page }) => {
  await simulateHardware(page, 8, 8);
  await page.goto('/');
  await expect(page.locator('canvas')).toHaveCount(1, { timeout: 10_000 });
});

test('aparelho fraco recebe o fallback em CSS, sem WebGL @webgl', async ({ page }) => {
  await simulateHardware(page, 2, 2);
  await page.goto('/');
  await page.waitForLoadState('load');
  await page.waitForTimeout(3000);
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('sem violações de acessibilidade (axe)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(800);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  const serious = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  );
  expect(
    serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([]);
});
