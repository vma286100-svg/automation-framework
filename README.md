## Running the tests

Use Node.js 24 LTS.

```sh
npm ci
npx playwright install chromium
npm test
```

- `npm test -- --grep TC16` runs checkout only.
- `npm run test:headed` runs the tests in a visible browser. `npm run test:ui` opens Playwright UI.
- `npm run report` opens the latest HTML report.
- For Firefox and WebKit, run `npx playwright install`, then `npm run test:cross-browser`. On Linux, add `--with-deps` when installing browsers.

## Test notes

- The browser blocks requests to `pagead2.googlesyndication.com` and DoubleClick subdomains because the overlays can cover the controls. The site occasionally returns a queue-full page

## CI

GitHub Actions runs lint, formatting, type checks, and the Chromium tests in a Playwright Docker container. The workflow uploads the HTML report and failure artifacts. Update the Docker image tag when you update Playwright
