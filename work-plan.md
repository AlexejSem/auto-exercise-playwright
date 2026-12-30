# AutomationExercise Playwright — Work Plan

Snapshot as of 30 December 2026.
Week 1–4 done (hybrid E2E + CI + secrets + ESLint + ESM + Zod + type consolidation). Week 5 planned.
Source: PR #2 «CI update» (all tests passing).

## 1. Status by week

### Week 1 — done

- Project scaffold: Playwright + TypeScript, strict mode
- Typed configuration with Zod validation (src/config)
- API login client (AuthApiClient.verifyLogin)
- API fixture via test.extend (api.fixture.ts)
- API smoke test (verify-login.spec.ts)
- Session state generation (auth.spec.ts → .auth/user.json)
- Path aliases resolved via tsconfig-paths
- .gitignore excludes .env, .auth/, node_modules/

### Week 2 — done

- BasePage (src/helpers/page/page.helper.ts) — open(path) via new URL(path, config.baseUrl)
- PageFactory (src/helpers/page/factory.helper.ts) — instance cache by class name
- AppPages facade (src/ui/index.ts) — Login / Products / Cart getters
- TimeHelper (src/helpers/time.helper.ts)
- Page Objects: LoginPage, ProductsPage, CartPage
- Component Object: HeaderComponent
- PagesFixtures type (src/types/page-fixtures.types.ts)
- Pages fixture via test.extend (pages.fixture.ts)
- UI tests: login (positive/negative), add to cart, remove from cart
- Path aliases: @helpers/*, @pages/*, @app-types/*, @ui

### Week 3 — done

- ProductsApiClient (products-api-client.ts) — getProductsList, searchProduct
- ApiFixtures type (src/types/api.types.ts) — authApi, productsApi
- api.fixture.ts extended with productsApi
- AuthFixtures type (src/types/auth.types.ts) — authenticatedPage
- auth.fixture.ts — authenticatedPage via browser.newContext({ storageState })
- API tests: productsList (@ID-5), searchProduct positive (@ID-6), negative (@ID-7)
- UI test: authenticated.spec.ts (@ID-8)
- auth.spec.ts switched to UI login (API login does not set a session cookie)
- @api barrel alias (src/api/index.ts)
- src/types/index.ts barrel

### Week 4 — done

- CODEOWNERS
- merged.fixture.ts — mergeTests(apiTest, pagesTest, authTest)
- Hybrid E2E: src/tests/hybrid/cart-flow.spec.ts (@ID-9, @ID-10)
- .github/workflows/ci.yml — api-tests, ui-tests, typecheck, lint jobs; branch trigger fixed to master
- Secrets via GitHub Secrets (BASE_URL, TEST_EMAIL, TEST_PASSWORD)
- playwright.config.ts — CI reporter, retries, trace/screenshot/video on failure, CI settings
- README.md — CI section, project structure, roadmap
- ESLint flat config (eslint.config.js) — formatting + async/await rules active
- lint / lint:fix / typecheck scripts added to package.json
- ESM migration ("type": "module") — __dirname reconstructed via import.meta.url
- Zod validation schemas centralized in src/schemas/
- Type consolidation (src/types/api.types.ts) — duplicate products-api.types.ts removed
- Auth setup uses env.TEST_EMAIL / env.TEST_PASSWORD (real credentials from environment)
- Week 3 follow-ups closed: @api/* stale imports, waitForSelector → expect().toBeVisible(), single storageState path, import type in api.types.ts, env in login.spec.ts, tag consistency in add-to-cart.spec.ts
- Non-blocking, remaining: branch protection / required checks (recommended, not enforced)
- Non-blocking, remaining: work-plan.md sync (this update)

### Week 5 — planned

- Allure reporting (allure-playwright + allure generate in CI)
- Typings/builders for test data
- README demo video (gif/webm)
- Final polish: README, work-plan, commits

## 2. Week 4 DoD — checklist

- merged.fixture.ts exports test and expect.
- cart-flow.spec.ts — @ID-9, @ID-10 green locally.
- .github/workflows/ci.yml — all four jobs (api-tests, ui-tests, typecheck, lint) green on push/PR.
- GitHub Secrets: BASE_URL, TEST_EMAIL, TEST_PASSWORD set.
- ui-tests job generates .auth/user.json via npm run auth.
- npm test locally — all specs (API + UI + hybrid) green. 12/12 pass.
- npx tsc --noEmit — clean.
- npm run lint — clean.
- README.md — CI section + project structure + roadmap.
- Branch protection / required checks — recommended, not enforced.
- work-plan.md — synced.

## 3. Week 4 follow-ups (resolved)

### P0

- Branch trigger — fixed from main to master; all jobs green.
- ESLint setup — flat config (eslint.config.js) active; lint / lint:fix scripts pass.
- productsPage.open() callers — verified; UI and hybrid tests pass.
- BASE_URL secret — added to GitHub Secrets; environment.ts Zod validation passes.
- npm run auth in CI — works with TEST_EMAIL / TEST_PASSWORD; auth.spec.ts waits for a[href="/logout"] before saving storageState.
- playwright-report/ artifact — upload-artifact with if: always() and path: playwright-report/.

### P1

- merged.fixture.ts name conflicts — no overlap (authApi/productsApi vs loginPage/productsPage/cartPage/authenticatedPage).
- productsPage.page in hybrid spec — @ID-10 uses cartPage.getCartItemNames() instead of a direct locator.
- npm ci vs npm install — CI uses npm ci; package-lock.json is committed.
- npx playwright install --with-deps chromium — used in CI.
- ESM migration — "type": "module"; __dirname via fileURLToPath(import.meta.url) + path.dirname(); module ESNext, moduleResolution bundler.
- Zod schemas — centralized in src/schemas/ (api.schemas.ts, auth.schemas.ts, index.ts); API clients use .parse().
- Type consolidation — products-api.types.ts deleted; contents merged into api.types.ts; types/index.ts re-exports only api.types, auth.types, page-fixtures.types.
- Auth credentials — auth.spec.ts uses env.TEST_EMAIL / env.TEST_PASSWORD; loginPage.checkIfLoggedIn() replaces the URL assertion; placeholder credentials removed.

### P2

- retries: 2 in CI — enabled for flaky UI steps; monitor stability.
- workers: 1 in CI — conservative start; can raise later.
- Allure — Week 5; reporter in config is ready for ['allure-playwright'].
- Branch protection — recommended, not enforced; configure in GitHub Settings → Branches → Add rule for master with required checks: api-tests, ui-tests, typecheck, lint.

## 4. Week 3 follow-ups (closed in Week 4)

- @api/* stale imports — none (grep -rn "@api/" src/ is empty).
- auth.spec.ts — waitForSelector replaced with expect(page.locator('a[href="/logout"]')).toBeVisible().
- storageState path — single source of truth via config.storageStatePath (or path.resolve(process.cwd(), '.auth/user.json') in both files).
- products-list.spec.ts @ID-7 — null-safe body.message?.toLowerCase().
- api.types.ts — import type for clients.
- login.spec.ts — env.TEST_EMAIL / env.TEST_PASSWORD instead of process.env.*.
- add-to-cart.spec.ts — unified tag style (name: ID-N. [positive/negative] ..., tags only in { tag: [...] }).
- @smoke on negative ID-2 — decided: keep @smoke only on positive ID-1; negative ID-2 has @login only.
- esModuleInterop — verified npx tsc --noEmit clean without it; left removed.
- HeaderComponent — instantiated in authenticated.spec.ts (acceptable; not a Page Object).
- Product.category shape — verified against real GET /api/productsList response.
- auth.fixture.ts — path.resolve(process.cwd(), '.auth/user.json') for build-output safety.

## 5. Week 5 — planned scope

### Allure reporting

- Install allure-playwright + allure-commandline.
- Add ['allure-playwright'] to reporter in playwright.config.ts.
- CI step: npx allure generate allure-results --clean -o allure-report.
- Upload allure-report/ as artifact.
- README — Allure section.

### Typings and builders

- src/builders/ — UserBuilder, ProductBuilder for test data.
- src/types/ — extend with test-data types if needed.

### Docs and demo

- README demo video (gif/webm) — npm test run, CI green.
- work-plan.md — Week 5 done, final status.

### Final polish

- README — full walkthrough, screenshots.
- Commit history — conventional commits (feat:, fix:, chore:, docs:).
- npx tsc --noEmit — clean.
- npm test — all specs green locally and in CI.

## 6. Architecture notes

### Fixtures

Fixture file | Exports | Used by
---|---|---
api.fixture.ts | authApi, productsApi | API specs, hybrid specs
pages.fixture.ts | loginPage, productsPage, cartPage | UI specs, hybrid specs
auth.fixture.ts | authenticatedPage | authenticated.spec.ts
merged.fixture.ts | mergeTests(apiTest, pagesTest, authTest) | Hybrid specs

### Path aliases

 "paths": {
    "@api": ["./src/api/index.ts"],
    "@app-types": ["./src/types/index.ts"],
    "@config/*": ["./src/config/*"],
    "@fixtures/*": ["./src/fixtures/*"],
    "@helpers/*": ["./src/helpers/*"],
    "@pages/*": ["./src/ui/pages/*"],
    "@schemas": ["./src/schemas/index.ts"],
    "@ui": ["./src/ui/index.ts"]
}

### Schemas

- src/schemas/api.schemas.ts — CategorySchema, ProductSchema, ProductsResponseSchema, ErrorResponseSchema.
- src/schemas/auth.schemas.ts — AuthResponseSchema.
- src/schemas/index.ts — barrel re-export.