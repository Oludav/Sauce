# Saucedemo Automation

A Cypress-based end-to-end test automation framework for the Saucedemo application with TypeScript support.

## Project Overview

This project automates testing for critical user workflows on the Saucedemo web application, including:
- User authentication (Login)
- Shopping cart operations (Cart)
- User logout functionality

## Tech Stack

- **Cypress**: ^15.9.0
- **TypeScript**: ^5.9.3
- **Mochawesome Reporter**: ^4.0.2
- **Node.js**: CommonJS

## Project Structure

```
cypress/
├── data/
│   └── data.ts                 # Test data and constants
├── e2e/
│   ├── pages/
│   │   ├── CartPage.ts         # Cart page object model
│   │   ├── LoginPage.ts        # Login page object model
│   │   └── LogoutPage.ts       # Logout page object model
│   └── Specs/
│       ├── Cart.spec.ts        # Cart test scenarios
│       ├── Login.spec.ts       # Login test scenarios
│       └── Logout.spec.ts      # Logout test scenarios
├── fixtures/
│   └── example.json            # Test fixtures
└── support/
    ├── commands.ts             # Custom Cypress commands
    ├── e2e.ts                  # E2E setup and configuration
    └── global.d.ts             # TypeScript global definitions
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

- **cypress.config.ts**: Main Cypress configuration file
- **cypress.env.json**: Environment variables
- **tsconfig.json**: TypeScript configuration

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (UI)
```bash
npx cypress open
```

### Run specific test file
```bash
npx cypress run --spec "cypress/e2e/Specs/Login.spec.ts"
```

## Page Object Model

This project follows the Page Object Model (POM) pattern to maintain clean and scalable test code:

- **LoginPage**: Handles login page interactions
- **CartPage**: Handles shopping cart interactions
- **LogoutPage**: Handles logout functionality

## Test Data

Test data is centralized in `cypress/data/data.ts` for easy maintenance and reusability.

## Reporting

Tests generate Mochawesome reports for detailed test execution results and analytics.

## Best Practices

- ✅ Uses Page Object Model pattern for maintainability
- ✅ TypeScript for type safety
- ✅ Centralized test data management
- ✅ Custom Cypress commands for reusable functionality
- ✅ Organized test specifications by feature

## Contributing

When adding new tests:
1. Create corresponding page object in `cypress/e2e/pages/`
2. Add test data to `cypress/data/data.ts`
3. Write test specs in `cypress/e2e/Specs/`
4. Follow existing naming conventions and patterns

## License

ISC
