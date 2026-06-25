# Autonomous Validation Execution Summary

- **Overall Status**: FAILED
- **Execution Time**: 6/24/2026, 5:06:46 PM
- **Environment**: Local Development

## Service Health Status

| Service | Endpoint | Status |
| :--- | :--- | :--- |
| **Backend Server** | `http://localhost:5001/api/students` | ✅ HEALTHY |
| **Frontend Client** | `http://localhost:5173` | ✅ HEALTHY |

## Validation Steps

| Step Name | Status | Details |
| :--- | :--- | :--- |
| Linting | ✅ PASSED | All checks passed. |
| Type Checking | ✅ PASSED | All checks passed. |
| Build Validation | ✅ PASSED | All checks passed. |
| Unit Tests | ✅ PASSED | All checks passed. |
| Playwright Tests | ❌ FAILED | Errors detected. Check logs below. |

## Detailed Logs

### Linting Output

```text

```

### Type Checking Output

```text
Client typecheck:


E2E typecheck:
```

### Build Validation Output

```text
> client@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 1457 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.48 kB │ gzip:  0.31 kB
dist/assets/index-DFHR5-XQ.css   32.52 kB │ gzip:  6.19 kB
dist/assets/index-CCMtMSLX.js   290.59 kB │ gzip: 84.32 kB
✓ built in 956ms
```

### Unit Tests Output

```text
> mern-emss@1.0.0 test
> jest

  console.log
    ◇ injected env (0) from .env // tip: ⌘ multiple files { path: ['.env.local', '.env'] }

      at _log (server/node_modules/dotenv/lib/main.js:131:11)

  console.error
    Jira API Error: { errorMessages: [ 'Project EMSS not found' ] }

      50 |     return response.data;
      51 |   } catch (error) {
    > 52 |     console.error('Jira API Error:', error.response?.data || error.message);
         |             ^
      53 |     throw new Error(error.response?.data?.errorMessages?.[0] || 'Error creating Jira issue');
      54 |   }
      55 | };

      at createJiraIssue (server/services/jiraService.js:52:13)
      at Object.<anonymous> (tests/jira.test.js:59:5)
```

### Playwright Tests Output

```text
> mern-emss@1.0.0 test:e2e
> npx playwright test


Running 15 tests using 5 workers

BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connected.
  ✘   2 [chromium] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (5.6s)
  ✘   1 [chromium] › playwright/student-e2e.spec.ts:5:3 › School Management System E2E › should load the dashboard and display student directory (5.8s)
  ✘   5 [chromium] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (5.8s)
  ✘   3 [chromium] › playwright/e2e.spec.ts:99:3 › School Management System - E2E POM Suite › Teacher CRUD Happy Path & Cancel Validation (5.8s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
  ✘   6 [chromium] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (retry #1) (5.4s)
  ✘   7 [chromium] › playwright/student-e2e.spec.ts:5:3 › School Management System E2E › should load the dashboard and display student directory (retry #1) (5.6s)
  ✘   8 [chromium] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (retry #1) (5.7s)
  ✘   9 [chromium] › playwright/e2e.spec.ts:99:3 › School Management System - E2E POM Suite › Teacher CRUD Happy Path & Cancel Validation (retry #1) (5.7s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
  ✘  10 [firefox] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (6.3s)
  ✘  12 [firefox] › playwright/e2e.spec.ts:99:3 › School Management System - E2E POM Suite › Teacher CRUD Happy Path & Cancel Validation (6.7s)
  ✘  11 [firefox] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (6.3s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools
  ✘  14 [firefox] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (retry #1) (6.2s)
  ✘  15 [firefox] › playwright/e2e.spec.ts:99:3 › School Management System - E2E POM Suite › Teacher CRUD Happy Path & Cancel Validation (retry #1) (6.3s)
  ✘  16 [firefox] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (retry #1) (6.4s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connected.
  ✘   4 [chromium] › playwright/e2e.spec.ts:159:3 › School Management System - E2E POM Suite › Results Calculation Happy Path (30.2s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [info]: %cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools font-weight:bold
  ✘  17 [firefox] › playwright/student-e2e.spec.ts:5:3 › School Management System E2E › should load the dashboard and display student directory (6.0s)
  ✘  18 [webkit] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (6.5s)
  ✘  19 [webkit] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (6.6s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
  ✘  21 [firefox] › playwright/student-e2e.spec.ts:5:3 › School Management System E2E › should load the dashboard and display student directory (retry #1) (6.0s)
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
BROWSER CONSOLE [debug]: [vite] connecting...
BROWSER CONSOLE [debug]: [vite] connected.
  ✘  22 [webkit] › playwright/e2e.spec.ts:21:3 › School Management System - E2E POM Suite › Dashboard loads with accurate branding and statistics links (retry #1) (6.1s)
  ✘  23 [webkit] › playwright/e2e.spec.ts:27:3 › School Management System - E2E POM Suite › Student CRUD Happy Path & Form Validations (retry #1) (6.2s)
BROWSER CONSOLE [debug]
```

