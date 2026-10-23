import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

test.describe('Reporte → moderar', () => {
  const description = `Reporte E2E moderate ${Date.now()}`;

  test('ciudadano reporta y admin aprueba hasta lista pública', async ({
    page,
    context,
  }) => {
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
    await page.getByLabel(/descripción/i).fill(description);
    await page.getByRole('button', { name: /enviar reporte/i }).click();

    await expect(page).toHaveURL(/\/panel\?reported=1/);
    await expect(page.getByText(description)).toBeVisible();

    await page.getByRole('button', { name: /salir|cerrar sesión/i }).click();
    await expect(page).toHaveURL('/');

    await page.goto('/iniciar-sesion?redirect=/admin/reportes');
    await page.getByLabel('Email').fill('admin@test.ecobogota.local');
    await page.getByLabel('Contraseña').fill('adminpass123');
    await Promise.all([
      page.waitForURL((url) => new URL(url).pathname.startsWith('/admin')),
      page.getByRole('button', { name: 'Iniciar sesión' }).click(),
    ]);

    await expect(page.getByRole('heading', { name: 'Cola de moderación' })).toBeVisible();
    await expect(page.getByText(description)).toBeVisible();

    const row = page.getByRole('row').filter({ hasText: description });
    await row.getByRole('button', { name: 'Aprobar reporte' }).click();
    // revalidatePath remounts the table; pending queue should drop the report
    await expect(page.getByText(description)).toHaveCount(0, { timeout: 15_000 });

    await page.goto('/admin/reportes?status=RESOLVED');
    await expect(page.getByText(description)).toBeVisible();

    await page.goto('/mapa/lista');
    await expect(page.getByRole('heading', { name: /reportes aprobados/i })).toBeVisible();
    const reportsSection = page.locator('section[aria-labelledby="list-reports-heading"]');
    await expect(reportsSection.getByText('Otro', { exact: true })).toBeVisible();
    await expect(reportsSection).not.toContainText('Sin reportes aprobados');
  });
});
