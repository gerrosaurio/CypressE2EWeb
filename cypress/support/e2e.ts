import '@shelex/cypress-allure-plugin';
import 'cypress-xpath';
import './commands';
import { AuthApi } from '../api/auth.api';
import { buildDebugContext } from './helpers/debugContext';

// Etiqueta Allure por ambiente en cada spec
beforeEach(() => {
  const env = Cypress.env('environmentName') || Cypress.env('ENV') || 'uat';
  cy.allure().parameter('environment', env);
  cy.allure().feature('Login SauceDemo');
});

// Limpieza de storage entre tests cuando no se usa cy.session
afterEach(function () {
  if (this.currentTest?.state === 'failed') {
    cy.attachDebugContext(
      buildDebugContext({ spec: this.currentTest?.title || '' }),
    );
    cy.screenshot(`failed-${Date.now()}`, { capture: 'fullPage' });
  }
});

// Verificación ligera de que el ambiente responde (API-first)
before(() => {
  AuthApi.assertApplicationReachable();
});
