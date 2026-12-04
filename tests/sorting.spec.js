const { test, expect } = require('../fixtures');
const env = require('../config/env');

test.describe('Sorting', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(env.user, env.password);
  });

  test('sorts products by name from A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortByNameZToA();
    await inventoryPage.sortByNameAToZ();

    const names = await inventoryPage.getProductNames();
    expect(names.length).toBeGreaterThan(1);

    for (let i = 0; i < names.length - 1; i++) {
      expect(names[i].localeCompare(names[i + 1])).toBeLessThanOrEqual(0);
    }
  });

  test('sorts products by name from Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortByNameZToA();

    const names = await inventoryPage.getProductNames();
    expect(names.length).toBeGreaterThan(1);

    for (let i = 0; i < names.length - 1; i++) {
      expect(names[i].localeCompare(names[i + 1])).toBeGreaterThanOrEqual(0);
    }
  });

  test('sorts products by price from low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortByPriceLowToHigh();

    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(1);

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('sorts products by price from high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortByPriceHighToLow();

    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(1);

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });
});
