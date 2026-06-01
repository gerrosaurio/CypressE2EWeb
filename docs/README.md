# E2E Cypress — SauceDemo Login

Proyecto de automatización E2E con arquitectura enterprise: **Locators → Pages → Actions → Specs (Gherkin)**.

## Requisitos

- Node.js 18+
- npm 9+
- Chrome (navegador por defecto)
- Java 8+ (solo para comando `allure` CLI)

## Instalación

```bash
cd E2ECypress
npm install
```

## Arquitectura por capas

### Locators (`cypress/locators/auth/login.locators.ts`)

- Solo strings (XPath / CSS).
- Carpeta dedicada, separada de Pages.
- Comentarios que explican cada elemento.
- Sin lógica ni Cypress.

### Pages (`cypress/pages/auth/login.page.ts`)

- Usan locators vía `cy.getElement`.
- Acciones atómicas: escribir, clic, validar visible/texto.
- Sin lógica de negocio.

### Actions (`cypress/actions/auth.actions.ts`)

- Flujos: login exitoso, error esperado, dashboard.
- Pueden usar `cy.session`.
- **No** declaran locators ni `cy.get`.

### Specs (`cypress/e2e/HU-Login/login.feature`)

- Escenarios en Gherkin.
- Steps en `cypress/e2e/step_definitions/` llaman solo a Actions.
- **No** usan `cy.get`.

## Buenas prácticas

| Hacer | Evitar |
|-------|--------|
| `cy.intercept` + alias | `cy.wait(5000)` |
| `data-testid` cuando exista | clases CSS dinámicas, `nth-child` |
| Tests cortos (< 20 líneas en steps) | lógica condicional en features |
| Setup por API cuando aplique | flujos largos solo UI |
| Un comportamiento por escenario | mezclar UI y negocio en Pages |

## Ambientes

| ENV | URL |
|-----|-----|
| `uat` | https://www.saucedemo.com/ |
| `dev` | https://www.DEV.aucedemo.com/ |
| `prod` | https://www.PROD.saucedemo.com/ |

Configuración: `config/env/{ENV}.env.json`

## Ejecución

```bash
# Interfaz gráfica (Chrome)
npx cypress open

# Headless
npx cypress run

# Ambiente UAT
npx cypress run --env ENV=uat

# Dev / Prod
npx cypress run --env ENV=dev
npx cypress run --env ENV=prod

# Filtrar por tags Cucumber
npx cypress run --env ENV=uat,TAGS="@smoke"
npx cypress run --env ENV=uat,TAGS="@regression"
npx cypress run --env ENV=uat,TAGS="@loginHP1"
```

Scripts npm:

```bash
npm run cy:open
npm run cy:run:uat
npm run cy:run:smoke
npm run cy:run:regression
```

## Reportes Allure

### Generar

```bash
npx cypress run --env ENV=uat
npm run allure:report
```

### Ver HTML

```bash
npm run allure:open
```

### Ubicación

| Carpeta | Contenido |
|---------|-----------|
| `allure-results/` | Resultados crudos (CI: publicar como artefacto) |
| `allure-report/` | HTML generado |
| `cypress/screenshots/` | Capturas en fallo |
| `cypress/videos/` | Videos de ejecución |

## Commands personalizados

| Command | Uso |
|---------|-----|
| `cy.getElement(selector)` | XPath (`//...`) o CSS |
| `cy.loginSession(user, pass)` | Login con `cy.session` |
| `cy.attachDebugContext({...})` | Contexto en Allure al fallar |

## Estructura del proyecto

```
E2ECypress/
├── config/env/          # dev, uat, prod
├── cypress/
│   ├── e2e/HU-Login/    # features
│   ├── e2e/step_definitions/
│   ├── locators/auth/   # selectores (solo strings)
│   ├── pages/auth/
│   ├── actions/
│   ├── api/
│   ├── fixtures/
│   ├── plugins/
│   └── support/
├── docs/
├── cypress.config.ts
└── package.json
```

## CI/CD (futuro)

- Job smoke: `npm run cy:run:smoke`
- Job regression nightly: `npm run cy:run:regression`
- Publicar `allure-results` y `cypress/videos` como artefactos
- Trazabilidad Jira: tag `@JIRA-XXX` en features
