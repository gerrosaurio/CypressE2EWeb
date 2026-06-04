# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **Cypress + Cucumber E2E test suite** against the hosted **SauceDemo** app (`https://www.saucedemo.com/`). There is no local application server to start.

### Services

| What | Notes |
|------|--------|
| **SauceDemo (remote)** | Required. Tests use `cy.visit('/')` against `baseUrl` from `config/env/{ENV}.env.json`. Default UAT: `https://www.saucedemo.com/`. Needs outbound HTTPS. |
| **Node + npm** | Install deps from repo root. See `package.json` scripts. |
| **Google Chrome** | All npm scripts pass `--browser chrome`. Chrome must be installed on the VM. |
| **Java 8+** | Only for `npm run allure:report` / `allure:open` (Allure CLI). |

### Common commands (repo root)

Documented in `README.md` and `docs/README.md`:

- **Install:** `npm install`
- **Headless UAT (primary smoke):** `npm run cy:run:uat`
- **Cypress UI:** `npm run cy:open` (needs display / Desktop pane)
- **UAT + Allure:** `npm run test:uat`
- **Allure only:** `npm run allure:report` (requires prior Cypress run that wrote `allure-results/`)

Environment override: `cypress run --env ENV=uat|dev|prod`. Dev/prod URLs in config are placeholders unless those hosts exist.

### Lint / typecheck

There is **no** ESLint script in `package.json`. Optional strict check: `npx tsc --noEmit` (may report a known `moduleResolution` warning on `cypress.config.ts` imports; Cypress runs are the authoritative validation).

### Gotchas

- First `cypress run` downloads the Cypress binary to `~/.cache/Cypress/` (network required).
- Tests are **not** a monorepo; single `package.json` at root.
- No Docker, no `docker compose`, no local backend.
- Credentials for scenarios live in feature/fixture data (`standard_user` / `secret_sauce`, etc.).
