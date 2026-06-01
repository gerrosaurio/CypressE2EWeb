import { LoginPage } from '../pages/auth/login.page';

const loginPage = new LoginPage();

/**
 * Flujos de negocio de autenticación.
 * Orquesta la Page; no declara locators ni usa cy.get directamente.
 */
export class AuthActions {
  /** Abre la página de login usando la URL del ambiente configurado */
  static openLoginPage(): void {
    cy.visit('/');
  }

  /** Ingresa credenciales y envía el formulario */
  static login(username: string, password: string): void {
    loginPage.typeUsername(username);
    loginPage.typePassword(password);
    loginPage.clickLogin();
  }

  /**
   * Login con sesión cacheada (útil para suites que no prueban el login en cada test).
   * Reutiliza cookies/localStorage entre specs del mismo rol.
   */
  static loginWithSession(username: string, password: string): void {
    const env = Cypress.env('environmentName') || 'uat';
    cy.session([env, username], () => {
      cy.visit('/');
      loginPage.typeUsername(username);
      loginPage.typePassword(password);
      loginPage.clickLogin();
      loginPage.assertDashboardVisible();
    });
  }

  /** Valida que el usuario autenticado ve el listado de productos */
  static assertSuccessfulLogin(): void {
    loginPage.assertDashboardVisible();
  }

  /** Valida que se muestra el mensaje de error esperado en pantalla */
  static assertLoginError(expectedMessage: string): void {
    loginPage.assertErrorMessage(expectedMessage);
  }

  /** Flujo completo: abrir login, ingresar datos y validar catálogo */
  static loginAndExpectDashboard(username: string, password: string): void {
    this.openLoginPage();
    this.login(username, password);
    this.assertSuccessfulLogin();
  }

  /** Flujo completo: abrir login, ingresar datos incorrectos y validar error */
  static loginAndExpectError(
    username: string,
    password: string,
    expectedMessage: string,
  ): void {
    this.openLoginPage();
    this.login(username, password);
    this.assertLoginError(expectedMessage);
  }
}
