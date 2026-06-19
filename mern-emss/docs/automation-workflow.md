# CI/CD Automation Workflow

![Automation Workflow](/Users/macm4/.gemini/antigravity-ide/brain/6885824c-4e7c-4942-a6b5-377efaa71953/automation_workflow_1781911537344.png)

## Autonomous Pipeline Definitions
Our project leverages an advanced, autonomous workflow integrated directly into our SDLC (Software Development Life Cycle) tools.

### Phase 1: Jira Backlog Generation
The system parses project epics and autonomously breaks them down into actionable User Stories and Test Cases. These are pushed via REST API directly to the Jira board, ensuring documentation perfectly mirrors the development plan.

### Phase 2: Implementation & Validation
As developers write code, our custom validation script (`validate.sh`) provides a rigorous gateway. It triggers:
- Static Type Checking (TypeScript)
- Code Linting (ESLint)
- Automated Playwright E2E Test Execution

### Phase 3: AI Self-Healing Mechanism
If an E2E test fails during the validation phase:
1. The AI agent immediately reads the Playwright trace, console logs, and failure screenshots.
2. The AI formulates and applies a targeted patch to the source code to resolve the issue.
3. The validation script is automatically re-triggered to verify the fix.

### Phase 4: Defect Reporting
If the autonomous self-healing attempt is unsuccessful, the system calls the Jira API to create a highly detailed Bug ticket. The ticket automatically includes:
- Relevant stack traces and terminal output
- Visual evidence (screenshots and video traces)
- Explicit steps to reproduce
- Direct linking to the parent User Story

### Phase 5: Status Automation
Jira tickets are autonomously transitioned across the Kanban board (`To Do` -> `In Progress` -> `Testing` -> `Done` or `Blocked`) based on the validation script outputs, minimizing administrative overhead.
