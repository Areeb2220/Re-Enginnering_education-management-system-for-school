# Education Management System (EMS) - Modern MERN Stack

![Architecture Diagram](/Users/macm4/.gemini/antigravity-ide/brain/6885824c-4e7c-4942-a6b5-377efaa71953/architecture_diagram_1781911505542.png)

## Project Overview
This project is a modernized MERN (MongoDB, Express, React, Node.js) stack re-engineering of the legacy Education Management System. It replaces outdated, monolithic architectures with a modular, scalable, and responsive cloud-native solution. Key highlights include autonomous validation, self-healing test mechanics, and deep Jira integration.

## Architecture
The system follows a clean MERN architecture:
- **Client (Frontend)**: React + Vite + Tailwind CSS for a fast, responsive UI.
- **Server (Backend)**: Express + Node.js REST API layer handling business logic and auth.
- **Database**: MongoDB (Atlas) providing flexible schema-less data storage.
- **Testing**: Playwright for robust End-to-End browser testing.
- **Automation**: Custom CI/CD-ready Node.js scripts for validation and autonomous defect management.

## Folder Structure
```
root/
├── server/             # Express REST API (Controllers, Models, Routes)
├── client/             # React application (Components, Pages, Hooks)
├── playwright/         # E2E Test Suite and configurations
├── scripts/            # Automation scripts (Validation, Jira Integration)
├── docs/               # Architecture, test strategies, and migration reports
├── logs/               # Execution logs and debug outputs
├── reports/            # Execution summaries and HTML test reports
└── package.json        # Root scripts & configurations
```

## Setup Instructions

1. **Install Dependencies**
Ensure you have Node.js (v18+) installed.
```bash
# Install root dependencies (Playwright, ts-node)
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd client && npm install
```

## Environment Variables
Create a `.env` file in the `server/` directory based on `.env.example`:
```bash
PORT=5001
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/
JIRA_API_TOKEN=<your-jira-api-token>
JIRA_EMAIL=<your-jira-email>
JIRA_DOMAIN=<your-domain.atlassian.net>
```

## Running the Application Locally
You need to run both the frontend and backend servers concurrently.

```bash
# Terminal 1: Start Backend Server
cd server
npm run dev

# Terminal 2: Start Frontend Client
cd client
npm run dev
```

## Testing Instructions
We use Playwright to execute full E2E journeys. Tests run in a headless browser to simulate real user interactions.

```bash
# Execute full validation pipeline (Typecheck, Lint, E2E)
./scripts/validate.sh

# Run Playwright tests directly with UI
npx playwright test --ui
```

## Jira Integration Setup
The automation scripts autonomously translate failed E2E tests into Jira Bug tickets. Ensure your Jira API tokens are correctly set in the `.env` file.

```bash
# Manually trigger Jira Backlog Generation (Epics, Stories, Test Cases)
npx ts-node scripts/jira-integration.ts --backlog
```

## Automation Workflow Explanation
Our automation workflow handles the heavy lifting of CI/CD and bug reporting:
1. **Code Commit**: Triggers the validation suite (`validate.sh`).
2. **E2E Testing**: Playwright runs the test cases against the UI.
3. **Self-Healing**: If a test fails, an AI script analyzes traces and attempts autonomous patching.
4. **Jira Bug Reporting**: If self-healing fails, a detailed bug ticket (with traces and screenshots) is pushed to Jira.

## Troubleshooting Guide
- **MongoDB Connection Error**: Ensure your IP is whitelisted in MongoDB Atlas and the `MONGODB_URI` is correct.
- **Playwright Browser Not Found**: Run `npx playwright install` to download required browser binaries.
- **Jira API Errors**: Verify your `JIRA_API_TOKEN` has the right permissions and your email matches your Atlassian account.
- **Port Conflicts**: Ensure `PORT` (default 5001) and Vite port (default 5173) are not in use by other processes.
