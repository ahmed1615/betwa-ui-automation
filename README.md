# SauceDemo tests

End-to-end tests for [saucedemo.com](https://www.saucedemo.com/), written in JavaScript with Playwright and the Page Object Model.

## Installation

You need Node.js. I used version 22.

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

The values in `.env.example` are the public demo login from the SauceDemo home page, so you don't need to change anything.

## Running the tests

```bash
npm test
```

To watch the browser while the tests run:

```bash
npm run test:headed
```

To slow each step down so it's easier to follow (1000 = one second):

```bash
SLOW_MO=1000 npm run test:headed
```

## Viewing the report

```bash
npm run report
```

This opens the Playwright HTML report from the last run. When a test fails, the report also has a screenshot and a video.

There's also an Allure report. Run the tests first, then:

```bash
npm run allure:report
npm run allure:open
```

The first command builds the report from the last run, and the second one opens it in the browser.

## GitHub Actions

The tests run automatically on every push to `main` and on every pull request. You can also start a run by hand from the **Actions** tab with the **Run workflow** button.

After each run on `main`, the Allure report is published here:
https://ahmed1615.github.io/betwa-ui-automation/

Both reports (Allure and Playwright) can also be downloaded from the run's page, under **Artifacts**.

In CI, the login values come from the repository secrets `BASE_URL`, `SAUCE_USER` and `SAUCE_PASSWORD`. If a secret isn't set, the public SauceDemo values are used.

## What's tested

The three flows from the assignment:

| Flow | Test |
|---|---|
| Successful login with `standard_user` | `tests/login.spec.js` › logs in with valid credentials |
| Failed login with invalid credentials | `tests/login.spec.js` › shows an error with invalid credentials |
| Full purchase, from login to the confirmation message | `tests/checkout.spec.js` › completes a purchase with one product |

I also added a few extra tests, because they cover the main parts of the same pages:

- Login with empty fields shows an error.
- Checkout with an empty form shows an error.
- The cart badge goes up by one for each product added, and down by one for each product removed.
- Sorting by name (A to Z, Z to A) and by price (low to high, high to low).

## Project structure

```
pages/        One class per page, holding its selectors and actions
tests/        The test files, one per feature
fixtures/     Gives each test ready-made page objects
config/       Reads the .env file and stops the run if a value is missing
test-data/    Expected messages (errors and the order confirmation)
utils/        Random data for forms
```

## Decisions

**Page Object Model.** Every selector lives in a page class. Tests only call actions like `login()` or `addProductToCart()` and check the results. If the site changes, I only fix the page class. Pages hold actions; the checks (assertions) stay in the tests.

**`BasePage`.** All pages extend a small base class with the page's URL and an `open()` method, so I don't repeat that code in every page.

**Selectors.** SauceDemo puts a `data-test` attribute on almost every element, so I use `getByTestId()` and set `testIdAttribute: 'data-test'` in the config. These attributes are made for testing, so they don't break when the design or the text changes. For the "Add to cart" and "Remove" buttons I use `getByRole()` inside the product card instead, because their `data-test` value changes with every product.

**Fixtures.** A custom fixture creates the page objects, so tests don't start with a block of `new LoginPage(page)` lines.

**Environment variables.** `BASE_URL`, `SAUCE_USER` and `SAUCE_PASSWORD` come from `.env`. If one is missing, the run stops right away and names it. I used `SAUCE_USER` instead of `USER` because macOS and Linux already have a `USER` variable.

**Test data.**
- The invalid login and the checkout form use random values, so the tests don't depend on one fixed value.
- Product names and prices are read from the page, so the cart and sorting tests still work if the product list changes.
- Expected messages are kept in one file, `test-data/messages.js`.

**Sorting checks.** I read the names or prices from the page and check that each one is in the right order compared to the next one. The "A to Z" test sorts Z to A first, because A to Z is the default and the test would pass even if sorting didn't work.

**Reports.** The assignment asks for the Playwright HTML report, and it's there. I added Allure on top of it, because it's easier to read for people who don't write code. This adds two packages (`allure-playwright` and `allure`). The Playwright report doesn't need anything extra.

**Playwright config.**
- Test timeout of 30 seconds and assertion timeout of 5 seconds.
- Two retries in CI and none locally, so a flaky test is easy to notice on my machine.
- HTML report, plus screenshots and video on failure, and a trace on retry.
- Only Chromium runs, to keep runs short. Firefox and WebKit are in the config but commented out.
- Tests run one at a time (`workers: 1`) and the window opens maximized, so the run is easy to watch.

## Known limitations

- The tests run against the public SauceDemo site, so they fail if the site is down or slow.
- Only Chromium is enabled.
- Running one test at a time is slower. With 11 tests it takes about 10 seconds.
- Without `--headed` there is no screen to maximize to, so the browser window is small (800 × 600). With `--headed`, the window size depends on your screen.
- Because the cart and sorting tests read products from the page, they won't notice if a product is missing.
- Random data isn't printed, so if a test fails, the report doesn't show which values were used.
- Only `standard_user` is tested. SauceDemo has other users with built-in problems that I didn't cover.
