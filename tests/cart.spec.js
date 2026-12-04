const { test, expect } = require('../fixtures');
const env = require('../config/env');

test.describe('Cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(env.user, env.password);
  });

  test('cart count goes up with each product added', async ({ inventoryPage, cartPage }) => {
    const products = await inventoryPage.getProductNames();
    await expect(inventoryPage.cartBadge).toBeHidden();

    for (let i = 0; i < products.length; i++) {
      await inventoryPage.addProductToCart(products[i]);
      await expect(inventoryPage.cartBadge).toHaveText(String(i + 1));
    }

    await inventoryPage.goToCart();
    await expect(cartPage.itemNames).toHaveText(products);
  });

  test('cart count goes down with each product removed', async ({ inventoryPage }) => {
    const products = await inventoryPage.getProductNames();
    await inventoryPage.addProductsToCart(products);
    await expect(inventoryPage.cartBadge).toHaveText(String(products.length));

    for (let i = 0; i < products.length; i++) {
      await inventoryPage.removeProductFromCart(products[i]);

      const remaining = products.length - (i + 1);
      if (remaining === 0) {
        await expect(inventoryPage.cartBadge).toBeHidden();
      } else {
        await expect(inventoryPage.cartBadge).toHaveText(String(remaining));
      }
    }
  });
});
