# Arquitectura E2E Cypress

## Capas

| Capa | Ubicación | Responsabilidad |
|------|-----------|-----------------|
| **Locators** | `cypress/locators/**/**.locators.ts` | Solo strings XPath/CSS |
| **Pages** | `cypress/pages/**/**.page.ts` | Acciones UI atómicas y asserts técnicos |
| **Actions** | `cypress/actions/*.actions.ts` | Flujos de negocio (login, errores, dashboard) |
| **Specs** | `cypress/e2e/**/*.feature` + `step_definitions` | Escenarios Gherkin; sin `cy.get` |
| **API** | `cypress/api/` | Setup por `cy.request` sin UI |
| **Support** | `cypress/support/` | Commands, hooks, Allure |

## Por qué separar Locators

- Un cambio de DOM se corrige en **un solo archivo**.
- Pages y Actions no repiten selectores.
- PRs de UI se revisan solo en `.locators.ts`.

## Por qué App Actions (capa Actions)

- Los specs leen como casos de negocio.
- `cy.session` y API viven en Actions, no en Gherkin.
- Evita Page Objects “gordos” tipo Selenium.

## Page vs Action

| Page | Action |
|------|--------|
| `type`, `click` | `loginAndExpectDashboard` |
| `assert visible`, `contain.text` | `assertLoginError` |
| Usa locators vía `getElement` | Usa Page; **no** declara locators |
| Sin reglas de negocio | Orquesta flujo completo |

## Reglas de mantenimiento

1. Nuevo selector → `cypress/locators/{dominio}/*.locators.ts` primero.
2. Nueva interacción UI → método en `.page.ts` (≤ 5 acciones).
3. Nuevo flujo → método en `.actions.ts`.
4. Nuevo escenario → `.feature` + step que llame Action.
5. Prohibido `cy.wait(tiempo fijo)`.
6. Prohibido `cy.get` en steps/specs.

## Anti-patrones

- Locators dentro de Actions o step definitions.
- Pages con métodos `loginCompleto()` de 15 pasos.
- Commands que duplican Actions (`cy.login` con flujo largo + Action igual).
- Tests que dependen del orden de ejecución.
- Wrappers de `cy.get` sin valor (usar `getElement` o Page).

## Tags

- `@smoke` — pipeline PR
- `@regression` — nightly
- `@uat` — ambiente de pruebas (filtro Cucumber)

## Reportes

Allure se genera en `allure-results/`; ver `docs/README.md`.
