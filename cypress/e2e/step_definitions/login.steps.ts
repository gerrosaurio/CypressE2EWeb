import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { AuthActions } from '../../actions/auth.actions';

/**
 * Step definitions: capa Spec.
 * Solo orquestan Actions; sin cy.get ni locators.
 */

Given('Me encuentro el ambiente de {string}', (_ambiente: string) => {
  AuthActions.openLoginPage();
});

When(
  'Ingreso el usuario {string} y la {string}',
  (username: string, password: string) => {
    AuthActions.login(username, password);
  },
);

Then('Debo Visualizar los Productos', () => {
  AuthActions.assertSuccessfulLogin();
});

Then('Debo Visualizar el {string}', (mensajeError: string) => {
  AuthActions.assertLoginError(mensajeError);
});
