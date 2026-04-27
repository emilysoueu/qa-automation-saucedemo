const { test, expect } = require('@playwright/test');

test('login com sucesso no SauceDemo', async ({ page }) => {
  // Acessa o site
  await page.goto('https://www.saucedemo.com/');

  // Preenche usuário e senha
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');

  // Clica no botão de login
  await page.click('[data-test="login-button"]');

  // Valida se foi redirecionado para a página de produtos
  await expect(page).toHaveURL(/inventory/);

  // Valida se o título da página está correto
  await expect(page.locator('.title')).toHaveText('Products');
});