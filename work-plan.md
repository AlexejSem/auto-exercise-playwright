# AutomationExercise Playwright Framework

End-to-end test framework for [automationexercise.com](https://automationexercise.com) built with **Playwright** and **TypeScript**. Covers UI and API layers, with reusable session state via `storageState`.

This README is written for someone who has never run this project before. Follow the steps in order.

---

## Table of contents

1. [Current status](#1-current-status)
2. [Prerequisites](#2-prerequisites)
3. [Clone and install](#3-clone-and-install)
4. [Configure environment](#4-configure-environment)
5. [Create a test user on AutomationExercise](#5-create-a-test-user-on-automationexercise)
6. [Generate the session state](#6-generate-the-session-state)
7. [Run tests](#7-run-tests)
8. [Project structure](#8-project-structure)
9. [Architecture notes](#9-architecture-notes)
10. [Troubleshooting](#10-troubleshooting)
11. [Roadmap](#11-roadmap)

---

## 1. Current status

### Done (Week 1)

- [x] Project scaffold: Playwright + TypeScript, strict mode
- [x] Typed configuration with Zod validation (`src/config`)
- [x] API login client (`AuthApiClient.verifyLogin`)
- [x] API fixture via `test.extend` (`api.fixture.ts`)
- [x] API smoke test (`verify-login.spec.ts`)
- [x] Session state generation (`auth.spec.ts` → `.auth/user.json`)
- [x] Path aliases (`@api/*`, `@config/*`, `@fixtures/*`) resolved via `tsconfig-paths`
- [x] `.gitignore` excludes `.env`, `.auth/`, `node_modules/`

### In progress (this week)

- [ ] Page Objects: `LoginPage`, `ProductsPage`, `CartPage`
- [ ] Component Object: `HeaderComponent`
- [ ] `pages` fixture via `test.extend`
- [ ] First UI tests: login (positive/negative), add to cart

### Planned (rest)

- [ ] `authenticatedPage` fixture (loads `.auth/user.json`)
- [ ] API test suite: `productsList`, `searchProduct`
- [ ] Hybrid E2E: API setup → UI verification
- [ ] GitHub Actions CI (api-tests + ui-tests jobs)
- [ ] Allure reporting
- [ ] Final polish: typings, builders, README demo video

---

## 2. Prerequisites

Make sure you have installed:

| Tool | Version | How to check |
|------|---------|--------------|
| Node.js | 18 or newer | `node --version` |
| npm | 9 or newer | `npm --version` |
| Git | any | `git --version` |

If Node.js is not installed, download it from [nodejs.org](https://nodejs.org) (LTS version).

---

## 3. Clone and install

```bash
git clone https://github.com/AlexejSem/auto-exercise-palywright.git
cd auto-exercise-palywright
npm install
npx playwright install chromium
```

`npm install` installs all dependencies. `npx playwright install chromium` downloads the Chromium browser that Playwright uses.

> **Note:** only Chromium is installed. If you later add Firefox or WebKit projects, run `npx playwright install` without arguments.

---

## 4. Configure environment

Copy the template file and fill in your values:

```bash
cp .env.example .env
```

Open `.env` in any text editor and set:

```bash
BASE_URL=https://automationexercise.com
TEST_EMAIL=your-test-user@example.com
TEST_PASSWORD=your-password
```

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_URL` | yes | Target application URL. Defaults to `https://automationexercise.com` if omitted. |
| `TEST_EMAIL` | yes | Email of a **registered** AutomationExercise user. |
| `TEST_PASSWORD` | yes | Password of that user. |

> **Important:** `.env` is gitignored. Never commit it. `.env.example` is the committed template with empty values.

The project validates these variables with Zod when it starts. If a variable is missing or invalid, the process stops before any browser opens.

---

## 5. Create a test user on AutomationExercise

The API endpoint `POST /api/verifyLogin` returns `responseCode: 404` if the user does not exist. **You must register a real user first.**

1. Open [automationexercise.com](https://automationexercise.com)
2. Click **Signup / Login**
3. Register a new account with a valid email and password
4. Put those credentials into `.env` as `TEST_EMAIL` and `TEST_PASSWORD`

> **Note:** AutomationExercise may require email confirmation depending on the account. If login fails, check your inbox.

---

## 6. Generate the session state

UI tests need an authenticated browser context. The setup script logs in once and saves the session to `.auth/user.json`.

```bash
npm run auth
```

What happens:

1. Playwright opens the setup spec `src/tests/setup/auth.spec.ts`
2. It tries API login via `POST /api/verifyLogin`
3. If the API returns `responseCode: 200`, it saves the cookies via `request.storageState()`
4. If the API does not set a session cookie, it falls back to UI login and saves `page.context().storageState()`
5. The result is written to `.auth/user.json`

> **Note:** `.auth/` is gitignored. The file is generated locally and never committed.

You only need to run this once. Re-run it if your session expires or you change credentials.

---

## 7. Run tests

```bash
# All tests
npm test

# API tests only
npm test -- src/tests/api

# A single spec
npm test -- src/tests/api/verify-login.spec.ts

# UI mode (interactive)
npm run test:ui
```

### Available scripts

| Script | What it does |
|--------|--------------|
| `npm test` | Runs all specs under `src/tests` |
| `npm run test:ui` | Opens Playwright UI mode |
| `npm run auth` | Generates `.auth/user.json` |

### Expected result

After `npm test`, you should see something like:

```text
Running 1 test using 1 worker
  1 passed (2.3s)
```

If the API test fails with `responseCode: 404`, the credentials in `.env` do not match a registered user. See [Troubleshooting](#10-troubleshooting).

---

## 8. Project structure

```text
auto-exercise-palywright/
├── .env                          # local secrets (gitignored)
├── .env.example                  # committed template
├── .gitignore
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── src/
│   ├── config/
│   │   ├── environment.ts        # dotenv + zod validation
│   │   └── configuration.ts      # typed config object
│   ├── api/
│   │   └── auth_api_client.ts    # verifyLogin wrapper
│   ├── fixtures/
│   │   └── api.fixture.ts        # test.extend with authApi
│   └── tests/
│       ├── setup/
│       │   └── auth.spec.ts      # login + save storageState
│       └── api/
│           └── verify-login.spec.ts
└── .auth/
    └── user.json                 # generated, gitignored
```

**Planned additions this week:**

```text
src/
├── pages/
│   ├── login.page.ts
│   ├── products.page.ts
│   ├── cart.page.ts
│   └── components/
│       └── header.component.ts
├── fixtures/
│   └── pages.fixture.ts          # test.extend with pages
└── tests/
    └── ui/
        └── login.spec.ts
```

---

## 9. Architecture notes

### API login

`AuthApiClient.verifyLogin()` wraps `POST /api/verifyLogin`:

```typescript
const response = await this.request.post('/api/verifyLogin', {
  form: { email, password },
});
const body = await response.json();
return {
  httpStatus: response.status(),
  responseCode: body.responseCode,
  message: body.message,
};
```

**Important:** this API always returns HTTP 200. The real result is in `responseCode`:

| `responseCode` | Meaning |
|----------------|---------|
| `200` | User exists |
| `404` | User not found |
| `400` | Bad request (missing parameters) |

Always assert on `responseCode`, not on `httpStatus`.

### Session reuse

`auth.spec.ts` logs in once and saves the browser state to `.auth/user.json`. UI tests load this file via `storageState`, so they start already authenticated.

### Fixtures

`api.fixture.ts` exposes `authApi` via `test.extend`. Specs never instantiate API clients manually:

```typescript
import { test, expect } from '@fixtures/api.fixture';

test('example', async ({ authApi }) => {
  const result = await authApi.verifyLogin('a@b.com', 'secret');
  expect(result.responseCode).toBe(200);
});
```

### Path aliases

Aliases are defined in `tsconfig.json`:

```json
"paths": {
  "@api/*": ["./src/api/*"],
  "@config/*": ["./src/config/*"],
  "@fixtures/*": ["./src/fixtures/*"]
}
```

They are resolved at runtime via `tsconfig-paths`, registered in the `package.json` scripts:

```json
"test": "node -r tsconfig-paths/register ./node_modules/@playwright/test/cli.js test"
```

> **Do not** run `npx playwright test` directly — aliases will not resolve. Always use `npm test`.

---

## 10. Troubleshooting

### `Cannot find module '@api/auth_api_client'`

You ran Playwright directly instead of through the npm script. Use:

```bash
npm test
```

not `npx playwright test`.

### `Error: ENOENT: no such file or directory, open '...\.auth\user.json'`

The session file does not exist yet. Run:

```bash
npm run auth
```

### API test fails with `responseCode: 404`

The `TEST_EMAIL` / `TEST_PASSWORD` in `.env` do not match a registered AutomationExercise user. Register a user on the site and update `.env`.

### `Cannot find name 'path'` or `Cannot find name '__dirname'`

`@types/node` is not loaded. Make sure `tsconfig.json` contains:

```json
"types": ["node"]
```

### `No tests found` when running `npm run auth`

The setup file must match Playwright's test pattern (`*.spec.ts`). If you renamed it to `auth.setup.ts`, either rename it back to `auth.spec.ts` or add `testMatch: /.*\.(spec|setup)\.ts/` to `playwright.config.ts`.

### `No overload matches this call ... 'resolve' does not exist`

Playwright does not support a `resolve.alias` option in `playwright.config.ts`. Remove it and rely on `tsconfig-paths` as described in [Path aliases](#path-aliases).

---

## 11. Roadmap

### Week 1 — done

- [x] Project scaffold and typed config
- [x] API login client and fixture
- [x] Session state generation
- [x] API smoke test (`verifyLogin`)

### Week 2 — in progress

- [ ] Page Objects: `LoginPage`, `ProductsPage`, `CartPage`
- [ ] Component Object: `HeaderComponent`
- [ ] `pages` fixture via `test.extend`
- [ ] UI tests: login (positive/negative), add to cart

### Week 3 — planned

- [ ] `authenticatedPage` fixture
- [ ] API tests: `productsList`, `searchProduct`
- [ ] Refactor UI tests to use fixtures

### Week 4 — planned

- [ ] Hybrid E2E: API setup → UI verification
- [ ] GitHub Actions CI
- [ ] Secrets via GitHub Secrets

### Week 5 — planned
gi
- [ ] Allure reporting
- [ ] Typings, builders, README demo video
- [ ] Final polish

---

## Notes

- `.env` and `.auth/` are gitignored and must never be committed.
- `TEST_EMAIL` / `TEST_PASSWORD` must belong to a user registered on automationexercise.com.
- The project uses strict TypeScript. Run `npx tsc --noEmit` before pushing.