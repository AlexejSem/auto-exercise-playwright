##The Schema

```text
automationexercise-playwright/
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
│   │   └── AuthApiClient.ts      # verifyLogin wrapper
│   ├── fixtures/
│   │   └── api.fixture.ts        # test.extend with authApi
│   ├── setup/
│   │   └── auth.setup.ts         # login + save storageState
│   └── tests/
│       └── api/
│           └── verify-login.spec.ts
└── .auth/
    └── user.json                 # generated, gitignored
```