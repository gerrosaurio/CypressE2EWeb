/**
 * Plugins Node de Cypress.
 * La configuración principal (Allure, Cucumber) vive en cypress.config.ts.
 * Extiende aquí tareas personalizadas (Jira, DB, etc.) cuando se integre CI/CD.
 */
export default function plugins(_on: Cypress.PluginEvents, config: Cypress.PluginConfigOptions) {
  return config;
}
