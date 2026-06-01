/// <reference types="cypress" />
/// <reference types="@shelex/cypress-allure-plugin" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Obtiene un elemento por XPath o CSS según el formato del selector.
     */
    getElement(selector: string): Chainable<JQuery<HTMLElement>>;

    /**
     * Autentica y guarda la sesión para reutilizarla en siguientes tests.
     */
    loginSession(username: string, password: string): Chainable<void>;

    /**
     * Registra información de depuración en Allure (sin datos sensibles).
     */
    attachDebugContext(context: Record<string, string>): Chainable<void>;
  }
}
