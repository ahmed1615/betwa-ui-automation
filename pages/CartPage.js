const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page, '/cart.html');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
