import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';
import allureWriter from '@shelex/cypress-allure-plugin/writer';
import * as fs from 'fs';
import * as path from 'path';

function loadEnvironmentConfig(envName: string): Record<string, unknown> {
  const envFile = path.join(__dirname, 'config', 'env', `${envName}.env.json`);
  if (!fs.existsSync(envFile)) {
    throw new Error(`No existe configuración para ENV=${envName} en ${envFile}`);
  }
  return JSON.parse(fs.readFileSync(envFile, 'utf-8')) as Record<string, unknown>;
}

export default defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.ts',
    baseUrl: 'https://www.saucedemo.com/',
    chromeWebSecurity: false,
    defaultCommandTimeout: 15000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    viewportWidth: 1280,
    viewportHeight: 720,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    env: {
      ENV: 'uat',
      TAGS: '',
      allure: true,
      allureResultsPath: 'allure-results',
    },
    setupNodeEvents: async (on, config) => {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );

      allureWriter(on, config);

      const envName = (config.env.ENV as string) || 'uat';
      const envConfig = loadEnvironmentConfig(envName);

      config.baseUrl = envConfig.baseUrl as string;
      config.env = {
        ...config.env,
        ...envConfig,
        environmentName: envConfig.environmentName,
      };

      if (config.env.TAGS) {
        config.env.tags = config.env.TAGS;
      }

      return config;
    },
  },
});
