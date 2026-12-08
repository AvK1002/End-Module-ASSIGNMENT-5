# Module-End Assignment 5 – Playwright UI and API Automation

This project contains solutions for the four practical assignments and supporting material for evaluation sections Q1–Q5.

## Project structure

```text
Module_End_Assignment_5/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   └── Q1-Q5-evidence-guide.md
├── postman/
│   └── booking-query-params.postman_collection.json
├── tests/
│   ├── network-mocking.spec.js
│   ├── api-request-chaining.spec.js
│   └── api-query-faker.spec.ts
├── utils/
│   └── APIHelper.ts
├── package.json
├── package-lock.json (generate using npm install)
├── playwright.config.ts
└── .gitignore
```

## Prerequisites

- Node.js 20 or later
- npm
- VS Code
- Postman (for Practical 3)
- GitHub account (for Practical 5 CI/CD evidence)

## Setup

Open this project folder in VS Code terminal and run:

```powershell
npm install
npx playwright install chromium
```

`npm install` creates `package-lock.json`. Commit that file so GitHub Actions can use `npm ci`.

## Practical 1 – Network Mocking

```powershell
npx playwright test tests/network-mocking.spec.js
```

The test intercepts `**/api/v1/fruits`, returns the two specified mock records with HTTP 200 and JSON content type, validates the intercepted API response and checks that both names are visible.

## Practical 2 – API Request Chaining

Set credentials in the current PowerShell terminal:

```powershell
$env:RB_USERNAME = "admin"
$env:RB_PASSWORD = "password123"
```

Run:

```powershell
npx playwright test tests/api-request-chaining.spec.js
```

The test creates the booking, extracts its ID, retrieves and validates the booking, obtains an authentication token, deletes the booking using the Cookie header and verifies the final GET returns 404. It also includes a negative API test.

The credentials are read from environment variables and are not stored in the test source.

## Practical 3 – Postman Query Parameters

Import this collection into Postman:

`postman/booking-query-params.postman_collection.json`

The GET request uses:

- URL: `https://restful-booker.herokuapp.com/booking`
- `firstname`: `Mary`
- `lastname`: `Ericssson`

Send the request and inspect the response array. The collection includes basic response assertions and logs the returned booking IDs. The service's data can change, so the matching result may vary over time.

## Practical 4 – TypeScript + Faker

```powershell
npx playwright test tests/api-query-faker.spec.ts
```

`utils/APIHelper.ts` generates a random first name, last name and price between 1,000 and 10,000. The test creates a booking, validates its response, retrieves booking IDs using the generated names as query parameters and confirms that the created ID is present.

## Run all Playwright tests

Set the two environment variables first, then:

```powershell
npx playwright test
```

## View HTML report

```powershell
npx playwright show-report
```

The report is generated in `playwright-report/`.

## CI/CD – GitHub Actions

The workflow is:

`.github/workflows/playwright.yml`

Push the project to GitHub. Add repository secrets named `RB_USERNAME` and `RB_PASSWORD` under:

Settings → Secrets and variables → Actions → New repository secret

The workflow installs dependencies and Chromium, runs the UI and API tests, and uploads the HTML report and test results as artifacts.

## Q1–Q5 submission evidence

Follow `docs/Q1-Q5-evidence-guide.md` to collect the Postman screenshot, test screenshots, HTML report, GitHub Actions run, AI prompt/review/correction and a genuine failure/fix/rerun record.

## Notes

- The PDF specifies the Practical 2 booking dates as 2026-01-10 and 2026-01-15. Those exact values are retained in that exercise.
- Practical 4 uses fresh generated names and dates in 2027 to avoid using a past booking date for newly created test data.
- The Restful Booker public demo service is shared and may occasionally be unavailable or rate-limited. A failed request caused by service downtime should be investigated separately from an assertion or test-code failure.
- Do not commit credentials, `node_modules`, test results or generated reports.
