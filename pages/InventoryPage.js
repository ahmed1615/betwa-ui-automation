const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page, '/inventory.html');
    this.title = page.getByTestId('title');
    this.productCards = page.getByTestId('inventory-item');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.sortOptions = {
      nameAToZ: 'Name (A to Z)',
      nameZToA: 'Name (Z to A)',
      priceLowToHigh: 'Price (low to high)',
      priceHighToLow: 'Price (high to low)',
    };
  }

  productCard(productName) {
    return this.productCards.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async addProductToCart(productName) {
    await this.productCard(productName).locator(this.addToCartButton).click();
  }

  async addProductsToCart(productNames) {
    for (const productName of productNames) {
      await this.addProductToCart(productName);
    }
  }

  async removeProductFromCart(productName) {
    await this.productCard(productName).locator(this.removeButton).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortByNameAToZ() {
    await this.sortDropdown.selectOption({ label: this.sortOptions.nameAToZ });
  }

  async sortByNameZToA() {
    await this.sortDropdown.selectOption({ label: this.sortOptions.nameZToA });
  }

  async sortByPriceLowToHigh() {
    await this.sortDropdown.selectOption({ label: this.sortOptions.priceLowToHigh });
  }

  async sortByPriceHighToLow() {
    await this.sortDropdown.selectOption({ label: this.sortOptions.priceHighToLow });
  }

  async getProductNames() {
    await this.productNames.first().waitFor();
    return this.productNames.allTextContents();
  }

  async getProductPrices() {
    await this.productPrices.first().waitFor();
    const priceTexts = await this.productPrices.allTextContents();

    const prices = [];
    for (const priceText of priceTexts) {
      const price = priceText.replace('$', '');
      prices.push(Number(price));
    }
    return prices;
  }
}

module.exports = { InventoryPage };
