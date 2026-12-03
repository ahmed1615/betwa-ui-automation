const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page, '/inventory.html');
    this.title = page.getByTestId('title');
  }
}

module.exports = { InventoryPage };
