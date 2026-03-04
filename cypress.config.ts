// cypress.config.ts
import { defineConfig } from 'cypress';
import * as fs from 'fs';

export default defineConfig({
  video: true,
  videoCompression: 32,

  // ✅ Use the plugin’s reporter (not plain mochawesome)
  reporter: 'cypress-mochawesome-reporter',

  reporterOptions: {
    reportDir: 'cypress/reports/jsons', // JSONs will be saved here
    overwrite: false,
    html: false,
    json: true,
  },

  e2e: {
    baseUrl: 'https://www.saucedemo.com/',
    pageLoadTimeout: 90000,
    requestTimeout: 90000,
    defaultCommandTimeout: 90000,
    retries: { runMode: 1, openMode: 0 },
    viewportWidth: 1366,
    viewportHeight: 768,
    specPattern: 'cypress/e2e/Specs/**/*.{js,jsx,ts,tsx}',
    screenshotOnRunFailure: true,
    video: false,

    setupNodeEvents(on, config) {
      // ✅ Register Mochawesome plugin properly
      require('cypress-mochawesome-reporter/plugin')(on);

      // ✅ Optional: delete passed test videos to save space
      on('after:spec', (_spec, results) => {
        if (results && results.video && results.stats.failures === 0) {
          fs.unlinkSync(results.video);
        }
      });

      return config;
    },
  },

  env: {
    USER_PASSWORD: process.env.USER_PASSWORD,
  },
});

