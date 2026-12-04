const { test, expect } = require('../fixtures');
const env = require('../config/env');
const { generateUserData } = require('../utils/dataGenerator');
const { checkoutMessages } = require('../test-data/messages');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(env.user, env.password);
  });

  test('completes a purchase with one product', async ({ inventoryPage, cartPage, checkoutPage }) => {
    const [product] = await inventoryPage.getProductNames();
    const { username, postalCode } = generateUserData();

    await inventoryPage.addProductToCart(product);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();
    await expect(cartPage.itemNames).toHaveText([product]);

    await cartPage.goToCheckout();
    await checkoutPage.fillCustomerInfo({
      firstName: username,
      lastName: username,
      postalCode,
    });
    await expect(checkoutPage.itemNames).toHaveText([product]);

    await checkoutPage.finishOrder();
    await expect(checkoutPage.confirmationMessage).toContainText(checkoutMessages.orderComplete);
  });

  test('shows an error when customer information is empty', async ({ inventoryPage, cartPage, checkoutPage }) => {
    const [product] = await inventoryPage.getProductNames();

    await inventoryPage.addProductToCart(product);
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();

    await checkoutPage.clickContinueButton();

    await expect(checkoutPage.errorMessage).toHaveText(checkoutMessages.firstNameRequired);
    await expect(checkoutPage.page).toHaveURL(checkoutPage.path);
  });
});
