# SauceDemo tests

End-to-end tests for [saucedemo.com](https://www.saucedemo.com/), built with JavaScript and Playwright.

So far this is just the project structure. I'll add the page objects first, then the login tests and the purchase test.

## Installation

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

The values in `.env.example` are the public demo credentials from the SauceDemo login page, so there's nothing to change.

## Running the tests

```bash
npm test
```

To watch the browser while they run:

```bash
npm run test:headed
```

There are no tests yet, so for now Playwright answers "No tests found".

## Viewing the report

```bash
npm run report
```

## Decisions

- Only Chromium is enabled, to keep runs short. Firefox and WebKit are commented out in `playwright.config.js`.
- `.env` is not committed. If a variable is missing, the run stops and says which ones are needed.
- The variables are `SAUCE_USER` and `SAUCE_PASSWORD` because macOS and Linux already have a `USER` variable.
- Retries only run in CI. Locally I'd rather see a flaky test fail.

## Known limitations

- The tests depend on the public site, so they fail if it's down.
- They only run on Chromium for now.
