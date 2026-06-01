/**
 * Locators de la pantalla de login (SauceDemo).
 * Solo strings: sin lógica ni comandos Cypress.
 */
export const LoginLocators = {
  /** Campo donde el usuario escribe su nombre de usuario */
  username: '//*[@id="user-name"]',

  /** Campo donde el usuario escribe su contraseña */
  password: '//*[@id="password"]',

  /** Botón para enviar el formulario de login */
  loginButton: '//input[@id="login-button"]',

  /** Mensaje de error que aparece cuando las credenciales fallan o el usuario está bloqueado */
  error: '//*[@id="login_button_container"]/div/form/div[3]/h3',

  /** Título del catálogo de productos; confirma que el login fue exitoso */
  dashboard: '//*[@id="header_container"]/div[2]/span[contains(text(),"Products")]',
} as const;
