/**
 * Construye contexto seguro para Allure (sin contraseñas ni tokens).
 */
export function buildDebugContext(extra: Record<string, string> = {}): Record<string, string> {
  return {
    environment: String(Cypress.env('environmentName') || Cypress.env('ENV') || ''),
    baseUrl: String(Cypress.config('baseUrl') || ''),
    browser: Cypress.browser?.name || 'chrome',
    ...extra,
  };
}
