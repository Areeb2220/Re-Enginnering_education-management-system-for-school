# Jira Requirements & Issue Mapping

![Jira Mapping](/Users/macm4/.gemini/antigravity-ide/brain/6885824c-4e7c-4942-a6b5-377efaa71953/jira_mapping_1781911551032.png)

## Traceability Matrix
This document establishes the traceability matrix correlating system features, test cases, and their generated Jira tickets.
The mapping is updated autonomously by our integration scripts as Epics, Stories, and Bugs are synced with Atlassian Jira.

### Current Mapping State

| Feature / Scenario | Jira Type | Jira ID | Status | Linked Bug |
| :--- | :--- | :--- | :--- | :--- |
| **Legacy System Modernization** | Epic | `MDP-96` | To Do | - |
| **Dashboard Metric Integration** | Story | `MDP-97` | Done | `MDP-114` |
| [Test Case] TC-DASH-01 | Test Case | `MDP-98` | Done | - |
| [Test Case] TC-DASH-02 | Test Case | `MDP-99` | Done | - |
| [Test Case] TC-DASH-03 | Test Case | `MDP-100` | Done | - |
| [Test Case] TC-DASH-04 | Test Case | `MDP-101` | Done | - |
| **Teacher CRUD Management** | Story | `MDP-102` | Done | - |
| [Test Case] TC-TEACH-01 | Test Case | `MDP-103` | Done | - |
| [Test Case] TC-TEACH-02 | Test Case | `MDP-104` | Done | - |
| [Test Case] TC-TEACH-03 | Test Case | `MDP-105` | Done | - |
| [Test Case] TC-TEACH-04 | Test Case | `MDP-106` | Done | - |
| [Test Case] TC-TEACH-05 | Test Case | `MDP-107` | Done | - |
| **Student CRUD & Metadata Customization** | Story | `MDP-108` | Done | - |
| [Test Case] TC-STUD-01 | Test Case | `MDP-109` | Done | - |
| [Test Case] TC-STUD-02 | Test Case | `MDP-110` | Done | - |
| [Test Case] TC-STUD-03 | Test Case | `MDP-111` | Done | - |
| [Test Case] TC-STUD-04 | Test Case | `MDP-112` | Done | - |
| [Test Case] TC-STUD-05 | Test Case | `MDP-113` | Done | - |
| [AUTO][PLAYWRIGHT] Failed Scenario - Dashboard loads with accurate branding and statistics links | Bug | `MDP-114` | To Do | - |

> **Note**: This file is actively managed by `scripts/jira-integration.ts`. Manual edits to the table IDs may cause sync conflicts.
