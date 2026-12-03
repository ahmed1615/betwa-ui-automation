const { test, expect } = require('../fixtures');
const env = require('../config/env');
const { generateCredentials } = require('../utils/dataGenerator');
const { loginErrors } = require('../test-data/messages');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('logs in with valid credentials', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(env.user, env.password);

    await expect(page).toHaveURL(inventoryPage.path);
    await expect(inventoryPage.title).toContainText('Products');
  });

  test('shows an error with invalid credentials', async ({ page, loginPage }) => {
    const { username, password } = generateCredentials();

    await loginPage.login(username, password);

    await expect(loginPage.errorMessage).toContainText(loginErrors.invalidCredentials);
    await expect(page).toHaveURL(loginPage.path);
  });

  test('shows an error with empty fields', async ({ page, loginPage }) => {
    await loginPage.clickOnLoginButton();

    await expect(loginPage.errorMessage).toContainText(loginErrors.usernameRequired);
    await expect(page).toHaveURL(loginPage.path);
  });
});
