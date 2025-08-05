# AIGENTS Project

## Overview
This project is a Playwright testing framework setup for end-to-end testing of a sample application. It includes various test cases to ensure the functionality and reliability of the application.

## Project Structure
```
AIGENTS
├── tests
│   ├── example.spec.ts
│   └── auth.spec.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Setup Instructions
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd AIGENTS
   ```

2. **Install Dependencies**
   Make sure you have Node.js installed. Then run:
   ```bash
   npm install
   ```

3. **Run Tests**
   To execute the tests, use the following command:
   ```bash
   npx playwright test
   ```

## Test Files
- **example.spec.ts**: Contains sample test cases demonstrating Playwright's capabilities.
- **auth.spec.ts**: Focuses on testing authentication features such as login and logout.

## Configuration Files
- **playwright.config.ts**: Configuration settings for Playwright tests.
- **package.json**: Lists project dependencies and scripts.
- **tsconfig.json**: TypeScript configuration for the project.

## Git
The `.gitignore` file is included to prevent unnecessary files from being tracked by Git.

## Contribution
Feel free to contribute by submitting issues or pull requests.