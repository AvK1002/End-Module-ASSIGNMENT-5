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

### Terminal Screenshot

<img width="940" height="762" alt="image" src="https://github.com/user-attachments/assets/3eabe1e5-1e8b-406c-9d31-f87aebd272a7" />

### Report Screenshot

<img width="940" height="598" alt="image" src="https://github.com/user-attachments/assets/1de4c63a-210a-43ce-ae29-c5c36a913650" />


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

### Terminal Screenshot

<img width="940" height="812" alt="image" src="https://github.com/user-attachments/assets/6f626ee0-3b2b-4c1f-92a3-26695224ee2f" />

### Report Screenshot

<img width="940" height="565" alt="image" src="https://github.com/user-attachments/assets/5ec5cdd2-e5e8-46f7-b5b5-f1acce5d625b" />
<img width="940" height="615" alt="image" src="https://github.com/user-attachments/assets/6cc9867c-2dc2-4f29-b24d-d2b212ddaade" />
<img width="940" height="597" alt="image" src="https://github.com/user-attachments/assets/93ec4c90-eb36-4b8d-b4c6-f3ad94e2a087" />


## Practical 3 – Postman Query Parameters

Import this collection into Postman:

`postman/booking-query-params.postman_collection.json`

The GET request uses:

- URL: `https://restful-booker.herokuapp.com/booking`
- `firstname`: `Mary`
- `lastname`: `Ericssson`

Send the request and inspect the response array. The collection includes basic response assertions and logs the returned booking IDs. The service's data can change, so the matching result may vary over time.

### Postman Screenshot

<img width="940" height="534" alt="image" src="https://github.com/user-attachments/assets/b94ad7fb-93a0-41c7-a03b-1598f84cdc9a" />


## Practical 4 – TypeScript + Faker

```powershell
npx playwright test tests/api-query-faker.spec.ts
```

`utils/APIHelper.ts` generates a random first name, last name and price between 1,000 and 10,000. The test creates a booking, validates its response, retrieves booking IDs using the generated names as query parameters and confirms that the created ID is present.

### Terminal Screenshot

<img width="940" height="571" alt="image" src="https://github.com/user-attachments/assets/e79294a2-ac71-4dc7-9b19-b49ffe6001c8" />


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

