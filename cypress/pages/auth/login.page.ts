import { LoginLocators } from '../../locators/auth/login.locators';

/**
 * Pantalla de login: solo acciones y validaciones técnicas de UI.
 * No contiene reglas de negocio ni flujos completos.
 */
export class LoginPage {
  /** Escribe el nombre de usuario en el campo correspondiente */
  typeUsername(value: string): void {
    cy.getElement(LoginLocators.username).clear().type(value);
  }

  /** Escribe la contraseña en el campo correspondiente */
  typePassword(value: string): void {
    cy.getElement(LoginLocators.password).clear().type(value);
  }

  /** Hace clic en el botón de iniciar sesión */
  clickLogin(): void {
    cy.getElement(LoginLocators.loginButton).click();
  }

  /** Verifica que el mensaje de error sea visible y contenga el texto esperado */
  assertErrorMessage(expectedText: string): void {
    cy.getElement(LoginLocators.error)
      .should('be.visible')
      .and('contain.text', expectedText);
  }

  /** Verifica que el usuario llegó al catálogo de productos después del login */
  assertDashboardVisible(): void {
    cy.getElement(LoginLocators.dashboard).should('be.visible');
  }

  /** Verifica que el mensaje de error esté visible (sin validar texto exacto) */
  assertErrorVisible(): void {
    cy.getElement(LoginLocators.error).should('be.visible');
  }
}
