# AutomationExercise Playwright Framework

End-to-end test framework for automationexercise.com built with Playwright and TypeScript. Covers UI and API layers, with reusable session state via storageState.

This README is written for someone who has never run this project before. Follow the steps in order.

## Table of contents

## 1. Current status

### Done (Week 1)

- Project scaffold: Playwright + TypeScript, strict mode
- Typed configuration with Zod validation (src/config)
- API login client (AuthApiClient.verifyLogin)
- API fixture via test.extend (api.fixture.ts)
- API smoke test (verify-login.spec.ts)
- Session state generation (auth.spec.ts → .auth/user.json)
- Path aliases (@api, @config/*, @fixtures/*) resolved via tsconfig-paths
- .gitignore excludes .env, .auth/, node_modules/

### Done (Week 2)

- BasePage (src/helpers/page/page.helper.ts) — open(path) via new URL(path, config.baseUrl)
- PageFactory (src/helpers/page/factory.helper.ts) — instance cache by class name
- AppPages facade (src/ui/index.ts) — Login / Products / Cart getters
- TimeHelper (src/helpers/time.helper.ts)
- Page Objects: LoginPage, ProductsPage, CartPage
- Component Object: HeaderComponent
- PagesFixtures type (src/types/pages.types.ts)
- pages fixture via test.extend (src/fixtures/pages.fixture.ts) — wraps PageFactory + AppPages
- UI tests: login (positive/negative), add to cart, remove from cart
- Path aliases: @helpers/*, @pages/*, @types/*, @ui

### Planned (rest)

- authenticatedPage fixture (loads .auth/user.json)
- API test suite: productsList, searchProduct
- Hybrid E2E: API setup → UI verification
- GitHub Actions CI (api-tests + ui-tests jobs)
- Allure reporting
- Final polish: typings, builders, README demo video

## 2. Prerequisites

Make sure you have installed:

Tool | Version | How to check
---|---|---
Node.js | 18 or newer | node --version
npm | 9 or newer | npm --version
Git | any | git --version

If Node.js is not installed, download it from nodejs.org (LTS version).

## 3. Clone and install

git clone https://github.com/AlexejSem/auto-exercise-palywright.git
cd auto-exercise-palywright
npm install
npx playwright install chromium

npm install installs all dependencies. npx playwright install chromium downloads the Chromium browser that Playwright uses.

Note: only Chromium is installed. If you later add Firefox or WebKit projects, run npx playwright install without arguments.

## 4. Configure environment

Copy the template file and fill in your values:

cp .env.example .env

Open .env in any text editor and set:

BASE_URL=https://automationexercise.com
TEST_EMAIL=your-test-user@example.com
TEST_PASSWORD=your-password

Variable | Required | Description
---|---|---
BASE_URL | yes | Target application URL. Defaults to https://automationexercise.com if omitted.
TEST_EMAIL | yes | Email of a registered AutomationExercise user.
TEST_PASSWORD | yes | Password of that user.

Important:
.env is gitignored. Never commit it. .env.example is the committed template with empty values.
The project validates these variables with Zod when it starts. If a variable is missing or invalid, the process stops before any browser opens.

## 5. Create a test user on AutomationExercise

The API endpoint POST /api/verifyLogin returns responseCode: 404 if the user does not exist. You must register a real user first.

- Open automationexercise.com
- Click Signup / Login
- Register a new account with a valid email and password
- Put those credentials into .env as TEST_EMAIL and TEST_PASSWORD

Note: AutomationExercise may require email confirmation depending on the account. If login fails, check your inbox.

## 6. Generate the session state

UI tests need an authenticated browser context. The setup script logs in once and saves the session to .auth/user.json.

npm run auth

What happens:

- Playwright opens the setup spec src/tests/setup/auth.spec.ts
- It tries API login via POST /api/verifyLogin
- If the API returns responseCode: 200, it saves the cookies via request.storageState()
- If the API does not set a session cookie, it falls back to UI login and saves page.context().storageState()
- The result is written to .auth/user.json

Note:
.auth/ is gitignored. The file is generated locally and never committed.
You only need to run this once. Re-run it if your session expires or you change credentials.

## 7. Run tests

# All tests
npm test

# API tests only
npm test -- src/tests/api

# UI tests only
npm test -- src/tests/ui

# A single spec
npm test -- src/tests/ui/login.spec.ts

# UI mode (interactive)
npm run test:ui

### Available scripts

Script | What it does
---|---
npm test | Runs all specs under src/tests
npm run test:ui | Opens Playwright UI mode
npm run auth | Generates .auth/user.json

### Expected result

After npm test, you should see something like:

Running 4 tests using 1 worker
  4 passed (5.1s)

If the API test fails with responseCode: 404, the credentials in .env do not match a registered user. See Troubleshooting.

## 8. Project structure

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
│   ├── helpers/
│   │   ├── time.helper.ts
│   │   └── page/
│   │       ├── page.helper.ts    # BasePage
│   │       └── factory.helper.ts # PageFactory
│   ├── types/
│   │   └── pages.types.ts        # PagesFixtures
│   ├── fixtures/
│   │   ├── api.fixture.ts        # test.extend with authApi
│   │   └── pages.fixture.ts      # test.extend with pages (via PageFactory + AppPages)
│   ├── ui/
│   │   ├── index.ts              # AppPages facade
│   │   └── pages/
│   │       ├── login.page.ts
│   │       ├── products.page.ts
│   │       ├── cart.page.ts
│   │       ├── index.ts
│   │       └── components/
│   │           ├── header.component.ts
│   │           └── index.ts
│   └── tests/
│       ├── setup/
│       │   └── auth.spec.ts      # login + save storageState
│       ├── api/
│       │   └── verify-login.spec.ts
│       └── ui/
│           ├── login.spec.ts
│           └── add-to-cart.spec.ts
└── .auth/
    └── user.json                 # generated, gitignored

## 9. Architecture notes

### API login

AuthApiClient.verifyLogin() wraps POST /api/verifyLogin:

const response = await this.request.post('/api/verifyLogin', {
  form: { email, password },
});
const body = await response.json();
return {
  httpStatus: response.status(),
  responseCode: body.responseCode,
  message: body.message,
};

Important: this API always returns HTTP 200. The real result is in responseCode:

responseCode | Meaning
---|---
200 | User exists
404 | User not found
400 | Bad request (missing parameters)

Always assert on responseCode, not on httpStatus.

### Session reuse

auth.spec.ts logs in once and saves the browser state to .auth/user.json. UI tests load this file via storageState, so they start already authenticated.

### Fixtures

api.fixture.ts exposes authApi via test.extend. Specs never instantiate API clients manually:

import { test, expect } from '@fixtures/api.fixture';

test('example', async ({ authApi }) => {
  const result = await authApi.verifyLogin('a@b.com', 'secret');
  expect(result.responseCode).toBe(200);
});

pages.fixture.ts exposes loginPage, productsPage, cartPage via test.extend. Internally it creates a single PageFactory + AppPages per test; each page fixture is a getter on the facade, so instances are cached by class name:

import { test, expect } from '@fixtures/pages.fixture';

test('example', async ({ loginPage }) => {
  await loginPage.open();
  // ...
});

Do not instantiate Page Objects directly in specs (new LoginPage(page)) — always use the fixture.

### Path aliases

Aliases are defined in tsconfig.json:

"paths": {
  "@api": ["./src/api/index.ts"],
  "@config/*": ["./src/config/*"],
  "@fixtures/*": ["./src/fixtures/*"],
  "@helpers/*": ["./src/helpers/*"],
  "@pages/*": ["./src/ui/pages/*"],
  "@types/*": ["./src/types/*"],
  "@ui": ["./src/ui/index.ts"]
}

They are resolved at runtime via tsconfig-paths, registered in the package.json scripts:

"test": "node -r tsconfig-paths/register ./node_modules/@playwright/test/cli.js test"

Do not run npx playwright test directly — aliases will not resolve. Always use npm test.

## 10. Troubleshooting

### Cannot find module '@api/auth_api_client'

You ran Playwright directly instead of through the npm script. Use:

npm test

not npx playwright test.

### Error: ENOENT: no such file or directory, open '.../.auth/user.json'

The session file does not exist yet. Run:

npm run auth

### API test fails with responseCode: 404

The TEST_EMAIL / TEST_PASSWORD in .env do not match a registered AutomationExercise user. Register a user on the site and update .env.

### Cannot find name 'path' or Cannot find name '__dirname'

@types/node is not loaded. Make sure tsconfig.json contains:

"types": ["node"]

### No tests found when running npm run auth

The setup file must match Playwright's test pattern (*.spec.ts). If you renamed it to auth.setup.ts, either rename it back to auth.spec.ts or add testMatch: /.*\.(spec|setup)\.ts/ to playwright.config.ts.

### No overload matches this call ... 'resolve' does not exist

Playwright does not support a resolve.alias option in playwright.config.ts. Remove it and rely on tsconfig-paths as described in Path aliases.

### pages.fixture.ts: 'AppPages' is not assignable to type ...

AppPages must accept PageFactory in its constructor (not Page). See Architecture notes → Fixtures.

## 11. Roadmap

### Week 1 — done

- Project scaffold and typed config
- API login client and fixture
- Session state generation
- API smoke test (verifyLogin)

### Week 2 — done

- Page Objects: LoginPage, ProductsPage, CartPage
- Component Object: HeaderComponent
- pages fixture via test.extend (wraps PageFactory + AppPages)
- PagesFixtures type in src/types
- UI tests: login (positive/negative), add to cart, remove from cart

### Week 3 — planned

- authenticatedPage fixture (loads .auth/user.json)
- API tests: productsList, searchProduct
- Refactor UI tests to use fixtures (done for login / add-to-cart)

### Week 4 — planned

- Hybrid E2E: API setup → UI verification
- GitHub Actions CI
- Secrets via GitHub Secrets

### Week 5 — planned

- Allure reporting
- Typings, builders, README demo video
- Final polish

## Notes

- .env and .auth/ are gitignored and must never be committed.
- TEST_EMAIL / TEST_PASSWORD must belong to a user registered on automationexercise.com.
- The project uses strict TypeScript. Run npx tsc --noEmit before pushing.