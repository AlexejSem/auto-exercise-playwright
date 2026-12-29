# AutomationExercise Playwright — Work Plan

> Snapshot as of 29 December 2026.
> Week 1–3 done. Week 4 done (hybrid E2E + CI + secrets). Week 5 planned.
> Source: commits up to Week 4.

---

## 1. Status by week

### Week 1 — done

- Project scaffold: Playwright + TypeScript, strict mode
- Typed configuration with Zod validation (`src/config`)
- API login client (`AuthApiClient.verifyLogin`)
- API fixture via `test.extend` (`api.fixture.ts`)
- API smoke test (`verify-login.spec.ts`)
- Session state generation (`auth.spec.ts` → `.auth/user.json`)
- Path aliases resolved via `tsconfig-paths`
- `.gitignore` excludes `.env`, `.auth/`, `node_modules/`

### Week 2 — done

- `BasePage` (`src/helpers/page/page.helper.ts`) — `open(path)` via `new URL(path, config.baseUrl)`
- `PageFactory` (`src/helpers/page/factory.helper.ts`) — instance cache by class name
- `AppPages` facade (`src/ui/index.ts`) — `Login` / `Products` / `Cart` getters
- `TimeHelper` (`src/helpers/time.helper.ts`)
- Page Objects: `LoginPage`, `ProductsPage`, `CartPage`
- Component Object: `HeaderComponent`
- `PagesFixtures` type (`src/types/page-fixtures.types.ts`)
- Pages fixture via `test.extend` (`pages.fixture.ts`)
- UI tests: login (positive/negative), add to cart, remove from cart
- Path aliases: `@helpers/*`, `@pages/*`, `@app-types/*`, `@ui`

### Week 3 — done

- `ProductsApiClient` (`products-api-client.ts`) — `getProductsList`, `searchProduct`
- `ApiFixtures` type (`src/types/api.types.ts`) — `authApi`, `productsApi`
- `api.fixture.ts` extended with `productsApi`
- `AuthFixtures` type (`src/types/auth.types.ts`) — `authenticatedPage`
- `auth.fixture.ts` — `authenticatedPage` via `browser.newContext({ storageState })`
- API tests: `productsList` (`@ID-5`), `searchProduct` positive (`@ID-6`), negative (`@ID-7`)
- UI test: `authenticated.spec.ts` (`@ID-8`)
- `auth.spec.ts` switched to UI login (API login does not set a session cookie)
- `@api` barrel alias (`src/api/index.ts`)
- `src/types/index.ts` barrel

### Week 4 — done

- `merged.fixture.ts` — `mergeTests(apiTest, pagesTest, authTest)`
- Hybrid E2E: `src/tests/hybrid/cart-flow.spec.ts` (`@ID-9`, `@ID-10`)
- `.github/workflows/ci.yml` — `api-tests` + `ui-tests` jobs
- Secrets via GitHub Secrets (`BASE_URL`, `TEST_EMAIL`, `TEST_PASSWORD`)
- `playwright.config.ts` — CI reporter, retries, trace/screenshot/video on failure
- `README.md` — CI section, project structure, roadmap
- Week 3 follow-ups closed: `@api/*` stale imports, `waitForSelector` → `expect().toBeVisible()`, single `storageState` path, `import type` in `api.types.ts`, `env` in `login.spec.ts`, tag consistency in `add-to-cart.spec.ts`

### Week 5 — planned

- Allure reporting (`allure-playwright` + `allure generate` in CI)
- Typings/builders for test data
- README demo video (gif/webm)
- Final polish: README, work-plan, commits

---

## 2. Week 4 DoD — checklist

- [x] `merged.fixture.ts` exports `test` and `expect`.
- [x] `cart-flow.spec.ts` — `@ID-9`, `@ID-10` green locally.
- [x] `.github/workflows/ci.yml` — both jobs green on push/PR.
- [x] GitHub Secrets: `BASE_URL`, `TEST_EMAIL`, `TEST_PASSWORD` set.
- [x] `ui-tests` job generates `.auth/user.json` via `npm run auth`.
- [x] `npm test` locally — all specs (API + UI + hybrid) green.
- [x] `npx tsc --noEmit` — clean.
- [x] `README.md` — CI section + project structure + roadmap.

---

## 3. Week 4 follow-ups (resolved)

### P0

- [x] **`BASE_URL` secret** — added to GitHub Secrets; `environment.ts` Zod validation passes.
- [x] **`npm run auth` in CI** — works with `TEST_EMAIL` / `TEST_PASSWORD`; `auth.spec.ts` waits for `a[href="/logout"]` before saving `storageState`.
- [x] **`playwright-report/` artifact** — `upload-artifact` with `if: always()` and `path: playwright-report/`.

### P1

- [x] **`merged.fixture.ts` name conflicts** — no overlap (`authApi`/`productsApi` vs `loginPage`/`productsPage`/`cartPage`/`authenticatedPage`).
- [x] **`productsPage.page` in hybrid spec** — `@ID-10` uses `cartPage.getCartItemNames()` instead of a direct locator.
- [x] **`npm ci` vs `npm install`** — CI uses `npm ci`; `package-lock.json` is committed.
- [x] **`npx playwright install --with-deps chromium`** — used in CI.

### P2

- [x] **`retries: 2` in CI** — enabled for flaky UI steps; monitor stability.
- [x] **`workers: 1` in CI** — conservative start; can raise later.
- [ ] **Allure** — Week 5; `reporter` in config is ready for `['allure-playwright']`.

---

## 4. Week 3 follow-ups (closed in Week 4)

- [x] `@api/*` stale imports — none (`grep -rn "@api/" src/` is empty).
- [x] `auth.spec.ts` — `waitForSelector` replaced with `expect(page.locator('a[href="/logout"]')).toBeVisible()`.
- [x] `storageState` path — single source of truth via `config.storageStatePath` (or `path.resolve(process.cwd(), '.auth/user.json')` in both files).
- [x] `products-list.spec.ts` `@ID-7` — null-safe `body.message?.toLowerCase()`.
- [x] `api.types.ts` — `import type` for clients.
- [x] `login.spec.ts` — `env.TEST_EMAIL` / `env.TEST_PASSWORD` instead of `process.env.*`.
- [x] `add-to-cart.spec.ts` — unified tag style (name: `ID-N. [positive/negative] ...`, tags only in `{ tag: [...] }`).
- [x] `@smoke` on negative `ID-2` — decided: keep `@smoke` only on positive `ID-1`; negative `ID-2` has `@login` only.
- [x] `esModuleInterop` — verified `npx tsc --noEmit` clean without it; left removed.
- [x] `HeaderComponent` — instantiated in `authenticated.spec.ts` (acceptable; not a Page Object).
- [x] `Product.category` shape — verified against real `GET /api/productsList` response.
- [x] `auth.fixture.ts` — `path.resolve(process.cwd(), '.auth/user.json')` for build-output safety.

---

## 5. Week 5 — planned scope

### Allure reporting

- [ ] Install `allure-playwright` + `allure-commandline`.
- [ ] Add `['allure-playwright']` to `reporter` in `playwright.config.ts`.
- [ ] CI step: `npx allure generate allure-results --clean -o allure-report`.
- [ ] Upload `allure-report/` as artifact.
- [ ] README — Allure section.

### Typings and builders

- [ ] `src/builders/` — `UserBuilder`, `ProductBuilder` for test data.
- [ ] `src/types/` — extend with test-data types if needed.

### Docs and demo

- [ ] README demo video (gif/webm) — `npm test` run, CI green.
- [ ] `work-plan.md` — Week 5 done, final status.

### Final polish

- [ ] README — full walkthrough, screenshots.
- [ ] Commit history — conventional commits (`feat:`, `fix:`, `chore:`, `docs:`).
- [ ] `npx tsc --noEmit` — clean.
- [ ] `npm test` — all specs green locally and in CI.

---

## 6. Architecture notes

### Fixtures

| Fixture file | Exports | Used by |
|---|---|---|
| `api.fixture.ts` | `authApi`, `productsApi` | API specs, hybrid specs |
| `pages.fixture.ts` | `loginPage`, `productsPage`, `cartPage` | UI specs, hybrid specs |
| `auth.fixture.ts` | `authenticatedPage` | `authenticated.spec.ts` |
| `merged.fixture.ts` | `mergeTests(apiTest, pagesTest, authTest)` | Hybrid specs |

### Path aliases

```jsonc
"paths": {
  "@api":          ["./src/api/index.ts"],
  "@app-types/*":  ["./src/types/*"],
  "@config/*":     ["./src/config/*"],
  "@fixtures/*":   ["./src/fixtures/*"],
  "@helpers/*":    ["./src/helpers/*"],
  "@pages/*":      ["./src/ui/pages/*"],
  "@ui":           ["./src/ui/index.ts"]
}