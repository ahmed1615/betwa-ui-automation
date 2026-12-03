class BasePage {
  constructor(page, path) {
    this.page = page;
    this.path = path;
  }

  async open() {
    await this.page.goto(this.path);
  }
}

module.exports = { BasePage };
