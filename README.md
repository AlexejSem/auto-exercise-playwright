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
- Path aliases (@api, @config/, @fixtures/) resolved via tsconfig-paths
- .gitignore excludes .env, .auth/, node_modules/

### Done (Week 2)

- BasePage (src/helpers/page/page.helper.ts) — open(path) via new URL(path, config.baseUrl)
- PageFactory (src/helpers/page/factory.helper.ts) — instance cache by class name
- AppPages facade (src/ui/index.ts) — Login / Products / Cart getters
- TimeHelper (src/helpers/time.helper.ts)
- Page Objects: LoginPage, ProductsPage, CartPage
- Component Object: HeaderComponent
- PagesFixtures type (src/types/page-fixtures.types.ts)
- pages fixture via test.extend (src/fixtures/pages.fixture.ts)
- UI tests: login (positive/negative), add to cart, remove from cart
- Path aliases: @helpers/, @pages/, @app-types/*, @ui

### Done (Week 3)

- ProductsApiClient (getProductsList, searchProduct)
- ApiFixtures type (src/types/api.types.ts) — authApi, productsApi
- api.fixture.ts extended with productsApi
- AuthFixtures type (src/types/auth.types.ts) — authenticatedPage
- auth.fixture.ts — authenticatedPage via browser.newContext({ storageState })
- API tests: productsList (ID-5), searchProduct positive (ID-6), searchProduct negative (ID-7)
- UI test: authenticated session (ID-8)
- auth.spec.ts switched to UI login (API login does not set a session cookie)
- @api barrel alias (src/api/index.ts)
- src/types/index.ts barrel

### Done (Week 4)

- CODEOWNERS
- CI workflow (api-tests, ui-tests, typecheck, lint) — branch trigger fixed to master, all jobs green
- merged.fixture.ts
- Hybrid E2E (cart-flow.spec.ts, @ID-9, @ID-10)
- playwright.config.ts CI settings
- README CI section
- ESLint flat config (eslint.config.js) — formatting + async/await rules active
- lint / lint:fix / typecheck scripts added to package.json
- ESM migration ("type": "module") — __dirname reconstructed via import.meta.url
- Zod validation schemas centralized in src/schemas/
- Type consolidation (src/types/api.types.ts) — duplicate products-api.types.ts removed
- Auth setup uses env.TEST_EMAIL / env.TEST_PASSWORD (real credentials from environment)

### Planned (rest)

- Branch protection / required checks (recommended, not enforced)
- work-plan.md sync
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

Important: .env is gitignored. Never commit it. .env.example is the committed template with empty values. The project validates these variables with Zod when it starts. If a variable is missing or invalid, the process stops before any browser opens.

## 5. Create a test user on AutomationExercise

The API endpoint POST /api/verifyLogin returns responseCode: 404 if the user does not exist. You must register a real user first.

- Open automationexercise.com
- Click Signup / Login
- Register a new account with a valid email and password
- Put those credentials into .env as TEST_EMAIL and TEST_PASSWORD

Note: AutomationExercise may require email confirmation depending on the account. If login fails, check your inbox.

## 6. Generate the session state

UI tests need an authenticated browser context. The setup script logs in once via the UI form and saves the session to .auth/user.json.

npm run auth

What happens:

- Playwright opens the setup spec src/tests/setup/auth.spec.ts
- The spec logs in via the UI form (LoginPage.login)
- It waits for the Logout link (`a[href="/logout"]`) to appear — this guarantees the session cookie is written
- page.context().storageState() is written to .auth/user.json

Important: POST /api/verifyLogin does NOT set a browser session cookie. It only returns responseCode: 200 in the response body. That is why the setup spec uses the UI form, not the API.

Note: .auth/ is gitignored. The file is generated locally and never committed. You only need to run this once. Re-run it if your session expires or you change credentials.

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
npm run auth | Generates .auth/user.json via UI login
npm run lint | Runs ESLint (flat config, formatting + async/await rules)
npm run lint:fix | Runs ESLint with autofix
npm run typecheck | Runs tsc --noEmit

### Expected result

After npm test, you should see something like:

Running 12 tests using 1 worker
12 passed (12.3s)

If the API test fails with responseCode: 404, the credentials in .env do not match a registered user. See Troubleshooting.

## 7.1. CI (GitHub Actions)

The workflow .github/workflows/ci.yml runs four jobs on push/PR to master:

Job | What it runs | Secrets used
---|---|---
api-tests | npm test -- src/tests/api | BASE_URL, TEST_EMAIL, TEST_PASSWORD
ui-tests | npm run auth → npm test -- src/tests/ui → npm test -- src/tests/hybrid | same
typecheck | npm run typecheck | —
lint | npm run lint | —

Configure repository secrets in Settings → Secrets and variables → Actions:

- BASE_URL — e.g. https://automationexercise.com
- TEST_EMAIL — a registered AutomationExercise user
- TEST_PASSWORD — that user's password

.auth/user.json is not committed — the ui-tests job generates it via npm run auth before running UI specs.

Playwright HTML reports are uploaded as artifacts (api-report, ui-report) with 7-day retention.

### Branch protection (recommended)

Configure in GitHub: Settings → Branches → Add rule for master:

- Require status checks: api-tests, ui-tests, typecheck, lint
- Require branches to be up to date before merging

### Notes

- The project uses ESM ("type": "module"). __dirname is reconstructed via fileURLToPath(import.meta.url) where needed.
- API responses are validated with Zod schemas centralized in src/schemas/.
- Auth setup reads TEST_EMAIL / TEST_PASSWORD from the environment.

## 8. Project structure

auto-exercise-palywright/
├── .env                          # local secrets (gitignored)
├── .env.example                  # committed template
├── .gitignore
├── CODEOWNERS
├── eslint.config.js              # ESLint flat config
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── src/
│   ├── config/
│   │   ├── environment.ts        # dotenv + zod validation
│   │   └── configuration.ts      # typed config object
│   ├── schemas/
│   │   ├── api.schemas.ts        # Category, Product, ProductsResponse, ErrorResponse
│   │   ├── auth.schemas.ts       # AuthResponse
│   │   └── index.ts              # barrel
│   ├── api/
│   │   ├── index.ts              # barrel: auth + products clients
│   │   ├── auth-api-client.ts    # verifyLogin wrapper
│   │   └── products-api-client.ts# productsList, searchProduct (uses Zod .parse())
│   ├── helpers/
│   │   ├── time.helper.ts
│   │   └── page/
│   │       ├── page.helper.ts    # BasePage
│   │       └── factory.helper.ts # PageFactory
│   ├── types/
│   │   ├── index.ts              # barrel
│   │   ├── api.types.ts          # ApiFixtures, ApiResponse, Product, ProductCategory, ProductsListBody, ErrorResponse
│   │   ├── auth.types.ts         # AuthFixtures
│   │   └── page-fixtures.types.ts# PagesFixtures
│   ├── fixtures/
│   │   ├── api.fixture.ts        # test.extend with authApi + productsApi
│   │   ├── auth.fixture.ts       # test.extend with authenticatedPage
│   │   ├── pages.fixture.ts      # test.extend with loginPage/productsPage/cartPage
│   │   └── merged.fixture.ts     # merged API + pages + auth fixture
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
│       │   └── auth.spec.ts      # UI login + save storageState
│       ├── api/
│       │   ├── verify-login.spec.ts
│       │   └── products-list.spec.ts
│       ├── hybrid/
│       │   └── cart-flow.spec.ts # @ID-9, @ID-10
│       └── ui/
│           ├── login.spec.ts
│           ├── add-to-cart.spec.ts
│           └── authenticated.spec.ts
└── .auth/
    └── user.json                 # generated, gitignored

## 9. Architecture notes

### API login vs UI login

POST /api/verifyLogin always returns HTTP 200. The real result is in responseCode:

responseCode | Meaning
---|---
200 | User exists
404 | User not found
400 | Bad request (missing parameters)

Always assert on responseCode, not on httpStatus.

Important: verifyLogin does NOT set a browser session cookie. For storageState you must log in via the UI form (see step 6).

### Session reuse

auth.spec.ts logs in once via the UI and saves the browser state to .auth/user.json. UI tests load this file via storageState, so they start already authenticated.

### Fixtures

api.fixture.ts exposes authApi and productsApi via test.extend. Specs never instantiate API clients manually:

import { test, expect } from '@fixtures/api.fixture';

test('example', async ({ productsApi }) => {
  const result = await productsApi.getProductsList();
  expect(result.responseCode).toBe(200);
});

pages.fixture.ts exposes loginPage, productsPage, cartPage via test.extend. Internally it creates a single AppPages (which wraps PageFactory) per test; each page fixture is a getter on the facade, so instances are cached by class name:

import { test, expect } from '@fixtures/pages.fixture';

test('example', async ({ loginPage }) => {
  await loginPage.open();
  // ...
});

auth.fixture.ts exposes authenticatedPage — a Page in a browser context loaded with .auth/user.json:

import { test, expect } from '@fixtures/auth.fixture';

test('example', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('/');
  // already logged in
});

Do not instantiate Page Objects directly in specs (new LoginPage(page)) — always use the fixture.

### Zod validation

API responses are validated with Zod schemas centralized in src/schemas/:

- api.schemas.ts — CategorySchema, ProductSchema, ProductsResponseSchema, ErrorResponseSchema
- auth.schemas.ts — AuthResponseSchema
- index.ts — barrel re-export

API clients (products-api-client.ts, auth-api-client.ts) use .parse() instead of raw response.json().

### Path aliases

Aliases are defined in tsconfig.json:

"paths": {
  "@api": ["./src/api/index.ts"],
  "@app-types/": ["./src/types/"],
  "@config/": ["./src/config/"],
  "@fixtures/": ["./src/fixtures/"],
  "@helpers/": ["./src/helpers/"],
  "@pages/": ["./src/ui/pages/"],
  "@ui": ["./src/ui/index.ts"]
}

They are resolved at runtime via tsconfig-paths, registered in the package.json scripts:

"test": "node -r tsconfig-paths/register ./node_modules/@playwright/test/cli.js test"

Do not run npx playwright test directly — aliases will not resolve. Always use npm test.

Note: @types/* is intentionally NOT used as an alias — it collides with TypeScript's reserved typeRoots prefix (TS6137). Use @app-types/* instead.

### ESM

The project uses ESM ("type": "module" in package.json). Where __dirname is needed (auth.fixture.ts, auth.spec.ts), it is reconstructed via fileURLToPath(import.meta.url) + path.dirname().

tsconfig.json uses module: ESNext and moduleResolution: bundler.

## 10. Troubleshooting

### Cannot find module '@api/auth-api-client'

The @api/* alias was replaced by a barrel @api (src/api/index.ts). Use:

import { AuthApiClient } from '@api';

### Cannot import type declaration files (TS6137)

You used @types/* as an alias. TypeScript reserves that prefix. Rename the alias to @app-types/* in tsconfig.json and in imports.

### Error: ENOENT: no such file or directory, open '.../.auth/user.json'

The session file does not exist yet. Run:

npm run auth

### API test fails with responseCode: 404

The TEST_EMAIL / TEST_PASSWORD in .env do not match a registered AutomationExercise user. Register a user on the site and update .env.

### authenticated.spec.ts: Logout link not visible

.auth/user.json is empty or stale (cookies: []). Re-run npm run auth. The setup spec logs in via the UI and waits for a[href="/logout"] before saving storageState.

### Cannot find name 'path' or Cannot find name '__dirname'

@types/node is not loaded. Make sure tsconfig.json contains:

"types": ["node"]

### No tests found when running npm run auth

The setup file must match Playwright's test pattern (.spec.ts). If you renamed it to auth.setup.ts, either rename it back to auth.spec.ts or add testMatch: /..(spec|setup).ts/ to playwright.config.ts.

### No overload matches this call ... 'resolve' does not exist

Playwright does not support a resolve.alias option in playwright.config.ts. Remove it and rely on tsconfig-paths as described in Path aliases.

## 11. Roadmap

### Week 1 — done

- Project scaffold and typed config
- API login client and fixture
- Session state generation
- API smoke test (verifyLogin)

### Week 2 — done

- Page Objects: LoginPage, ProductsPage, CartPage
- Component Object: HeaderComponent
- pages fixture via test.extend
- UI tests: login (positive/negative), add to cart, remove from cart

### Week 3 — done

- authenticatedPage fixture (loads .auth/user.json)
- API tests: productsList, searchProduct
- UI tests refactored to fixtures
- UI-based session state generation (API login does not set a cookie)

### Week 4 — done

- Hybrid E2E: API setup → UI verification (cart-flow.spec.ts, @ID-9, @ID-10)
- GitHub Actions CI (api-tests, ui-tests, typecheck, lint) — branch trigger master
- Secrets via GitHub Secrets
- ESLint flat config + lint/lint:fix/typecheck scripts
- ESM migration
- Zod validation schemas centralized in src/schemas/
- Type consolidation (products-api.types.ts merged into api.types.ts)
- Auth setup uses env.TEST_EMAIL / env.TEST_PASSWORD
- Branch protection / required checks — recommended, not enforced
- work-plan.md sync

### Week 5 — planned

- Allure reporting
- Typings, builders, README demo video
- Final polish

## Notes

- .env and .auth/ are gitignored and must never be committed.
- TEST_EMAIL / TEST_PASSWORD must belong to a user registered on automationexercise.com.
- The project uses strict TypeScript. Run npm run typecheck before pushing.
- API login (verifyLogin) does NOT create a browser session — use UI login for storageState.