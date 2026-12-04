const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page, '/cart.html');
    this.itemNames = page.getByTestId('inventory-item-name');
  }
}

module.exports = { CartPage };
