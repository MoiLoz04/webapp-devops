const { test, expect } = require('@playwright/test');

test('Fallo controlado de Playwright para validar CI/CD', async () => {
    expect(true).toBe(false);
});
