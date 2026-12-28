# AutomationExercise Playwright Framework

End-to-end test framework for [automationexercise.com](https://automationexercise.com) built with **Playwright** and **TypeScript**. Covers UI and API layers, with reusable session state via `storageState`.

This README is written for someone who has never run this project before. Follow the steps in order.

---

## Table of contents

1. [Prerequisites](#1-prerequisites)
2. [Clone and install](#2-clone-and-install)
3. [Configure environment](#3-configure-environment)
4. [Create a test user on AutomationExercise](#4-create-a-test-user-on-automationexercise)
5. [Generate the session state](#5-generate-the-session-state)
6. [Run tests](#6-run-tests)
7. [Project structure](#7-project-structure)
8. [Architecture notes](#8-architecture-notes)
9. [Troubleshooting](#9-troubleshooting)
10. [Roadmap](#10-roadmap)

---

## 1. Prerequisites

Make sure you have installed:

| Tool | Version | How to check |
|------|---------|--------------|
| Node.js | 18 or newer | `node --version` |
| npm | 9 or newer | `npm --version` |
| Git | any | `git --version` |

If Node.js is not installed, download it from [nodejs.org](https://nodejs.org) (LTS version).

---

## 2. Clone and install

```bash
git clone https://github.com/AlexejSem/auto-exercise-playwright.git
cd auto-exercise-playwright
npm install
npx playwright install chromium
```

`npm install` installs all dependencies. `npx playwright install chromium` downloads the Chromium browser that Playwright uses.

> **Note:** only Chromium is installed. If you later add Firefox or WebKit projects, run `npx playwright install` without arguments.

---

## 3. Configure environment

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

## 4. Create a test user on AutomationExercise

The API endpoint `POST /api/verifyLogin` returns `responseCode: 404` if the user does not exist. **You must register a real user first.**

1. Open [automationexercise.com](https://automationexercise.com)
2. Click **Signup / Login**
3. Register a new account with a valid email and password
4. Put those credentials into `.env` as `TEST_EMAIL` and `TEST_PASSWORD`

> **Note:** AutomationExercise may require email confirmation depending on the account. If login fails, check your inbox.

---

## 5. Generate the session state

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

## 6. Run tests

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

If the API test fails with `responseCode: 404`, the credentials in `.env` do not match a registered user. See [Troubleshooting](#9-troubleshooting).

---

## 7. Project structure

```text
auto-exercise-playwright/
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

---

## 8. Architecture notes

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
  "@api": ["./src/api/index.ts"],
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

## 9. Roadmap

- [x] Project scaffold and typed config
- [x] API login client and fixture
- [x] Session state generation
- [x] API smoke test (`verifyLogin`)
- [ ] Page Objects and Component Objects
- [ ] UI test suite (login, products, cart)
- [ ] Checkout flow
- [ ] GitHub Actions CI
- [ ] Allure reporting

---

## Notes

- `.env` and `.auth/` are gitignored and must never be committed.
- `TEST_EMAIL` / `TEST_PASSWORD` must belong to a user registered on automationexercise.com.
- The project uses strict TypeScript. Run `npx tsc --noEmit` before pushing.