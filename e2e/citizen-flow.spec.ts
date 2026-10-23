import { test, expect } from '@playwright/test';

test.describe('Flujo ciudadano', () => {
  test('login → reportar → ver confirmación en panel', async ({ page, context }) => {
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude: 4.6097, longitude: -74.0817 });

    await page.goto('/iniciar-sesion?redirect=/reportar');

    await page.getByLabel('Email').fill('e2e@test.ecobogota.local');
    await page.getByLabel('Contraseña').fill('testpass123');
    await Promise.all([
      page.waitForURL((url) => new URL(url).pathname === '/reportar'),
      page.getByRole('button', { name: 'Iniciar sesión' }).click(),
    ]);

    await expect(page.getByRole('heading', { name: 'Reportar problema' })).toBeVisible();

    await page.locator('select[name="type"]').selectOption('OTHER');
    await page.getByLabel(/descripción/i).fill('Reporte E2E Playwright');
    await page.getByRole('button', { name: /enviar reporte/i }).click();

    await expect(page).toHaveURL(/\/panel\?reported=1/);
    await expect(page.getByRole('status')).toContainText(/Reporte enviado/i);
    await expect(page.getByText('Reporte E2E Playwright')).toBeVisible();
  });
});
