# Testing Repo

This is a testing repository for the ShieldUp project. It contains a basic
Next.js (App Router) project with TypeScript and the following tests:

- Vitest unit tests
- Playwright end-to-end (E2E) tests
- Evinced accessibility tests

## Getting started

Install Node.js 22.12 or newer and npm, then run:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. The homepage is a minimal starting point.

## Testing

| Command | Description |
| --- | --- |
| `npm test` | Run Vitest unit tests once |
| `npx vitest run --coverage` | Run Vitest and report code coverage |
| `npm run test:watch` | Run Vitest in watch mode |
| `npx playwright install chromium` | Install Chromium for Playwright (first run) |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run test:a11y` | Run Evinced accessibility tests (setup below) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check the project |
| `npm run build` | Build the production Next.js app |

Playwright starts the development server automatically; no separate server is
needed. Tests are in `tests/e2e` and `tests/accessibility`; Vitest tests live
alongside the source in `src`.

The `src/components` directory contains twelve standalone fake UI components
that are not mounted on the homepage. Ten have unit tests; `FakeProgress` and
`FakeTextInput` intentionally have no tests and are reported with zero coverage.
Two intentionally failing tests are commented out: `FakeCounter` expects an
initial value of one instead of zero, and `FakeToggle` expects to start pressed
instead of unpressed. The other eleven tests pass.

### Evinced setup

The Evinced Playwright SDK is private and is not required for normal setup or
E2E tests. Ask Evinced for access to their private npm registry and SDK
credentials, then install the SDK without saving it to the public dependency
list:

```sh
npm run test:a11y:install
```

Alternatively, if Evinced provides a local tarball, run
`npm install --no-save <path-to-sdk.tgz>`. Install Chromium as shown above, then
provide `EVINCED_SERVICE_ID` and `EVINCED_API_KEY` in your environment. For
offline testing, provide `EVINCED_AUTH_TOKEN` instead of `EVINCED_API_KEY`.
You can copy [.env.example](.env.example) to `.env.local` for local runs;
never commit real credentials. The accessibility test fails if the SDK or
credentials are missing, scans the homepage, and attaches an HTML report to
the Playwright results. Run `npm run test:a11y` to execute it.
