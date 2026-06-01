import { AuthActions } from '../actions/auth.actions';

/**
 * Busca un elemento por XPath o CSS.
 * Si el selector empieza con // o ( se trata como XPath; si no, como CSS.
 */
Cypress.Commands.add('getElement', (selector: string) => {
  const isXPath =
    selector.startsWith('//') ||
    selector.startsWith('(') ||
    selector.startsWith('./');

  if (isXPath) {
    return cy.xpath(selector);
  }

  return cy.get(selector);
});

/**
 * Login con cy.session para reutilizar autenticación entre tests.
 * Opcional: usar cuando el escenario no valida la pantalla de login.
 */
Cypress.Commands.add(
  'loginSession',
  (username: string, password: string) => {
    AuthActions.loginWithSession(username, password);
  },
);

/**
 * Adjunta contexto útil al reporte Allure cuando un test falla.
 */
Cypress.Commands.add('attachDebugContext', (context: Record<string, string>) => {
  const safe = { ...context };
  delete safe.password;
  delete safe.token;

  cy.allure().logStep(`Contexto: ${JSON.stringify(safe)}`);
});

export {};
