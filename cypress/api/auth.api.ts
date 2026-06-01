/**
 * Capa API (API-first): preparación de datos sin UI.
 * SauceDemo no expone API pública de login; este módulo queda listo para
 * integrar cy.request cuando el SUT tenga endpoints de autenticación.
 */
export class AuthApi {
  static getBaseUrl(): string {
    return Cypress.config('baseUrl') as string;
  }

  /**
   * Ejemplo de health-check del ambiente antes de correr UI.
   * No reemplaza el login visual cuando el escenario prueba la pantalla.
   */
  static assertApplicationReachable(): void {
    cy.request({
      url: '/',
      failOnStatusCode: false,
    }).its('status').should('be.oneOf', [200, 301, 302]);
  }
}
