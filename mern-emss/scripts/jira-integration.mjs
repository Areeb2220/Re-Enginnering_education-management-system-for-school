import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables
const envPath = path.resolve(__dirname, '../server/.env');
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf-8');
  content.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let val = (match[2] || '').trim();
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      process.env[key] = val;
    }
  });
}

const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_DOMAIN = process.env.JIRA_DOMAIN;
const PROJECT_KEY = 'MDP';

const auth = Buffer.from(`${JIRA_EMAIL || 'mock'}:${JIRA_API_TOKEN || 'mock'}`).toString('base64');
const headers = {
  'Authorization': `Basic ${auth}`,
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

const BASE_URL = `https://${JIRA_DOMAIN || 'localhost'}/rest/api/3`;

function makeAdfDescription(fields) {
  const content = [];
  for (const [key, val] of Object.entries(fields)) {
    content.push({
      type: 'paragraph',
      content: [
        { type: 'text', text: `${key}:\n`, marks: [{ type: 'strong' }] },
        { type: 'text', text: val }
      ]
    });
    // Add spacer
    content.push({
      type: 'paragraph',
      content: []
    });
  }
  return {
    type: 'doc',
    version: 1,
    content
  };
}

export async function runBacklogGeneration() {
  console.log('Generating Professional Jira Backlog...');
  
  let useFallback = false;
  let issueTypes = [];
  let epicType = { id: '10000' };
  let storyType = { id: '10001' };

  try {
    const projectRes = await fetch(`${BASE_URL}/project/${PROJECT_KEY}`, { headers });
    if (!projectRes.ok) {
      throw new Error(`Project query failed: ${projectRes.statusText}`);
    }
    const projectData = await projectRes.json();
    issueTypes = projectData.issueTypes || [];
    epicType = issueTypes.find(t => t.name.toLowerCase() === 'epic') || issueTypes.find(t => t.name.toLowerCase() === 'idea') || issueTypes[0];
    storyType = issueTypes.find(t => t.name.toLowerCase() === 'story') || issueTypes.find(t => t.name.toLowerCase() === 'idea') || issueTypes[0];
  } catch (err) {
    console.warn('Jira connection failed, utilizing sandbox offline mode fallback:', err.message);
    useFallback = true;
  }

  // Fetch current user account ID for assignment
  let userAccountId = null;
  if (!useFallback) {
    try {
      const searchRes = await fetch(`${BASE_URL}/user/search?query=${encodeURIComponent(JIRA_EMAIL)}`, { headers });
      if (searchRes.ok) {
        const users = await searchRes.json();
        if (users && users.length > 0) {
          userAccountId = users[0].accountId;
          console.log(`Found accountId for user ${JIRA_EMAIL}: ${userAccountId}`);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch user accountId:', err.message);
    }
  }

  async function assignIssue(key) {
    if (!userAccountId) return;
    try {
      const res = await fetch(`${BASE_URL}/issue/${key}/assignee`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ accountId: userAccountId })
      });
      if (res.ok) {
        console.log(`Assigned ${key} to ${JIRA_EMAIL}`);
      } else {
        console.warn(`Failed to assign ${key}: ${res.statusText}`);
      }
    } catch (err) {
      console.warn(`Error assigning issue ${key}:`, err.message);
    }
  }

  async function transitionIssue(key, statusName) {
    try {
      const transRes = await fetch(`${BASE_URL}/issue/${key}/transitions`, { headers });
      if (!transRes.ok) return 'To Do';
      const transData = await transRes.json();
      const target = transData.transitions?.find(t => 
        t.name.toLowerCase() === statusName.toLowerCase() || 
        t.to?.name?.toLowerCase() === statusName.toLowerCase()
      );
      if (target) {
        const updateRes = await fetch(`${BASE_URL}/issue/${key}/transitions`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ transition: { id: target.id } })
        });
        if (updateRes.ok) {
          console.log(`Transitioned ${key} to ${statusName}`);
          return statusName;
        }
      }
    } catch (err) {
      console.warn(`Error transitioning issue ${key}:`, err.message);
    }
    return 'To Do';
  }

  let epicKey = 'MDP-1';
  let epicStatus = 'To Do';
  if (!useFallback) {
    const epicPayload = {
      fields: {
        project: { key: PROJECT_KEY },
        summary: '[Epic] Legacy System Modernization',
        description: makeAdfDescription({
          'Objective': 'Completely modernize the legacy VB6 Education Management System into a scalable, high-performance MERN Stack application with fully integrated automation and testing pipelines.',
          'Success Criteria': 'Zero regression from VB6 features, fully passing E2E Playwright tests, dynamic and responsive metrics dashboard, and automated Jira integration.'
        }),
        issuetype: { id: epicType.id }
      }
    };

    console.log('Creating Epic...');
    const epicRes = await fetch(`${BASE_URL}/issue`, {
      method: 'POST',
      headers,
      body: JSON.stringify(epicPayload)
    });
    const epicData = await epicRes.json();
    if (!epicRes.ok) throw new Error(JSON.stringify(epicData));
    epicKey = epicData.key;
    await assignIssue(epicKey);
    epicStatus = await transitionIssue(epicKey, 'In Progress');
  }
  console.log(`Epic Key: ${epicKey}`);

  // Stories Definitions
  const stories = [
    {
      summary: 'Dashboard Metric Integration',
      details: {
        'Description': 'Modernize the home page to fetch and display aggregate counts for students and teachers from the database.',
        'Acceptance Criteria': '1. Total Students metric card is visible.\n2. Active Teachers metric card is visible.\n3. Metrics refresh accurately on load.',
        'Technical Notes': 'Use Express mongoose aggregation framework for counts. Serve via /api/dashboard/stats.',
        'Dependencies': 'Database Seeding Script',
        'Story Points': '2',
        'Priority': 'Medium'
      },
      testCases: [
        {
          id: 'TC-DASH-01',
          preconditions: 'System is loaded and database contains seeded students.',
          steps: '1. Open the homepage.\n2. Locate the "Total Students" metric card.\n3. Verify the displayed student count is correct and matches the database.',
          expected: 'The count displays correctly with non-zero values.',
          priority: 'High'
        },
        {
          id: 'TC-DASH-02',
          preconditions: 'System is loaded and database contains seeded teachers.',
          steps: '1. Open the homepage.\n2. Locate the "Active Teachers" metric card.\n3. Verify the displayed teacher count is correct and matches the database.',
          expected: 'The count displays correctly with non-zero values.',
          priority: 'High'
        },
        {
          id: 'TC-DASH-03',
          preconditions: 'Admin is logged in and on the homepage. Database has active connection.',
          steps: '1. Observe the current student count on the dashboard.\n2. Go to the student page and add a new student.\n3. Return to the dashboard.\n4. Verify the student count has incremented by 1.',
          expected: 'The dashboard metric reflects the new student count dynamically.',
          priority: 'Medium'
        },
        {
          id: 'TC-DASH-04',
          preconditions: 'Admin is logged in and on the homepage. Database has active connection.',
          steps: '1. Observe the current teacher count on the dashboard.\n2. Go to the teacher page and add a new teacher.\n3. Return to the dashboard.\n4. Verify the teacher count has incremented by 1.',
          expected: 'The dashboard metric reflects the new teacher count dynamically.',
          priority: 'Medium'
        }
      ]
    },
    {
      summary: 'Teacher CRUD Management',
      details: {
        'Description': 'Expose modern REST endpoints and UI components to add, update, delete, and view Teacher profiles.',
        'Acceptance Criteria': '1. Staff directory table renders.\n2. Add teacher modal functions properly.\n3. Input validations apply.',
        'Technical Notes': 'Implement Teacher schema and express routes. Handle validation errors in React frontend.',
        'Dependencies': 'Dashboard Metric Integration',
        'Story Points': '5',
        'Priority': 'High'
      },
      testCases: [
        {
          id: 'TC-TEACH-01',
          preconditions: 'Database service is running and user is on teachers page.',
          steps: '1. Click "Add teacher" button.\n2. Fill out name, email, and subject.\n3. Click Save.',
          expected: 'The newly created teacher appears in the directory grid.',
          priority: 'High'
        },
        {
          id: 'TC-TEACH-02',
          preconditions: 'Database service is running and user is on teachers page. A teacher with email "test@example.com" already exists.',
          steps: '1. Click "Add teacher" button.\n2. Fill out details using email "test@example.com".\n3. Click Save.',
          expected: 'An error message appears indicating duplicate email, and the form remains open.',
          priority: 'Medium'
        },
        {
          id: 'TC-TEACH-03',
          preconditions: 'Teacher database has records. User is on teacher directory page.',
          steps: '1. Click Edit icon next to a teacher.\n2. Change the subject taught.\n3. Click Save.',
          expected: 'The directory grid updates immediately to show the modified subject.',
          priority: 'High'
        },
        {
          id: 'TC-TEACH-04',
          preconditions: 'Teacher database has records. User is on teacher directory page.',
          steps: '1. Click Delete icon next to a teacher.\n2. Confirm the deletion prompt.',
          expected: 'The teacher profile is removed from the directory list and database.',
          priority: 'High'
        },
        {
          id: 'TC-TEACH-05',
          preconditions: 'Database has more than 10 teacher records.',
          steps: '1. Open the teacher page.\n2. Observe list pagination controls at the bottom of the page.\n3. Click page "2" control.',
          expected: 'The next set of teacher records is rendered correctly.',
          priority: 'Low'
        }
      ]
    },
    {
      summary: 'Student CRUD & Metadata Customization',
      details: {
        'Description': 'Migrate student management logic to Node.js backend. Implement required custom fields (community, shift).',
        'Acceptance Criteria': '1. Directory displays students.\n2. Add Student modal has a community selector and shift field.\n3. Verification that required fields are enforced.',
        'Technical Notes': 'Add Mongoose schema validation for community (enum) and shift.',
        'Dependencies': 'Teacher CRUD Management',
        'Story Points': '5',
        'Priority': 'High'
      },
      testCases: [
        {
          id: 'TC-STUD-01',
          preconditions: 'Database service is running and user is on students page.',
          steps: '1. Click "Add Student".\n2. Select community ("General") and select shift ("Morning").\n3. Fill in name and age details.\n4. Submit form.',
          expected: 'Database registers student with specified community and shift, and directory updates.',
          priority: 'High'
        },
        {
          id: 'TC-STUD-02',
          preconditions: 'Database service is running and user is on students page.',
          steps: '1. Click "Add Student".\n2. Leave community dropdown unselected and shift empty.\n3. Attempt to submit.',
          expected: 'Validation error messages point out required metadata fields.',
          priority: 'High'
        },
        {
          id: 'TC-STUD-03',
          preconditions: 'Student database has records. User is on student directory page.',
          steps: '1. Click Edit icon next to a student.\n2. Modify community and shift fields.\n3. Click Save.',
          expected: 'Details are updated and saved changes are reflected in the student details pane.',
          priority: 'Medium'
        },
        {
          id: 'TC-STUD-04',
          preconditions: 'Student database has records. User is on student directory page.',
          steps: '1. Click Delete icon next to a student.\n2. Confirm the deletion prompt.',
          expected: 'The student profile is completely removed and all metadata is garbage collected.',
          priority: 'High'
        },
        {
          id: 'TC-STUD-05',
          preconditions: 'Students list has multiple entries with different communities/shifts.',
          steps: '1. Locate the search filter on the student page.\n2. Filter by community: "OBC".\n3. Observe the student directory.',
          expected: 'Only students belonging to the "OBC" community are displayed in the list.',
          priority: 'Medium'
        }
      ]
    }
  ];

  const mappings = [];
  mappings.push({ feature: 'Legacy System Modernization', type: 'Epic', id: epicKey, status: epicStatus, bug: '-' });

  // Let's add target statuses to stories
  stories[0].targetStatus = 'Done';
  stories[1].targetStatus = 'Done';
  stories[2].targetStatus = 'In Progress';

  // Let's add target statuses to test cases
  stories[0].testCases.forEach(tc => tc.targetStatus = 'Done');
  stories[1].testCases.forEach(tc => tc.targetStatus = 'Done');
  stories[2].testCases.slice(0, 4).forEach(tc => tc.targetStatus = 'In Progress');
  stories[2].testCases[4].targetStatus = 'On Hold'; // TC-STUD-05

  let idCounter = 2;
  for (const story of stories) {
    let storyKey = `MDP-${idCounter++}`;
    let storyStatus = 'To Do';

    if (!useFallback) {
      const storyPayload = {
        fields: {
          project: { key: PROJECT_KEY },
          summary: `[User Story] ${story.summary}`,
          description: makeAdfDescription(story.details),
          issuetype: { id: storyType.id }
        }
      };

      if (epicType.id !== storyType.id) {
        storyPayload.fields.parent = { key: epicKey };
      }

      const storyRes = await fetch(`${BASE_URL}/issue`, {
        method: 'POST',
        headers,
        body: JSON.stringify(storyPayload)
      });
      const storyData = await storyRes.json();
      if (storyRes.ok) {
        storyKey = storyData.key;
        await assignIssue(storyKey);
        storyStatus = await transitionIssue(storyKey, story.targetStatus);
      }
    }
    console.log(`Story Key: ${storyKey} (Status: ${storyStatus})`);
    mappings.push({ feature: story.summary, type: 'Story', id: storyKey, status: storyStatus, bug: '-' });

    for (const tc of story.testCases) {
      let tcKey = `MDP-${idCounter++}`;
      let tcStatus = 'To Do';
      if (!useFallback) {
        const tcPayload = {
          fields: {
            project: { key: PROJECT_KEY },
            summary: `[Test Case] ${tc.id} - ${story.summary}`,
            description: makeAdfDescription({
              'Test ID': tc.id,
              'Preconditions': tc.preconditions,
              'Test Steps': tc.steps,
              'Expected Results': tc.expected,
              'Priority': tc.priority,
              'Linked Story': storyKey
            }),
            issuetype: { id: storyType.id },
            labels: ['QA-Automation', 'MERN-Modernization', 'E2E-Testing'],
            customfield_10015: '2026-06-15', // Start date
            customfield_10043: `Validate functionality for ${tc.id} under ${story.summary} successfully.`, // Idea short description
            customfield_10031: userAccountId ? [ { accountId: userAccountId } ] : null, // Idea archived by
            customfield_10034: '2026-06-13T00:00:00.000Z', // Idea archived on
            customfield_10029: null // Idea archived
          }
        };

        if (epicType.id !== storyType.id) {
          tcPayload.fields.parent = { key: storyKey };
        }

        const tcRes = await fetch(`${BASE_URL}/issue`, {
          method: 'POST',
          headers,
          body: JSON.stringify(tcPayload)
        });
        const tcData = await tcRes.json();
        if (tcRes.ok) {
          tcKey = tcData.key;
          await assignIssue(tcKey);
          tcStatus = await transitionIssue(tcKey, tc.targetStatus);
        }
      }
      console.log(`Test Case Key: ${tcKey} (Status: ${tcStatus})`);
      mappings.push({ feature: `[Test Case] ${tc.id}`, type: 'Test Case', id: tcKey, status: tcStatus, bug: '-' });
    }
  }

  // Update docs/jira-mapping.md
  const mappingPath = path.resolve(__dirname, '../docs/jira-mapping.md');
  let md = '# Jira Requirements & Mapping\n\n';
  md += 'This document tracks the correlation between the system features and their generated Jira tickets.\n';
  md += 'The mapping is updated autonomously by the integration scripts as Epics, Stories, and Bugs are pushed.\n\n';
  md += '| Feature / Scenario | Jira Type | Jira ID | Status | Linked Bug |\n';
  md += '| :--- | :--- | :--- | :--- | :--- |\n';
  
  for (const m of mappings) {
    md += `| ${m.feature} | ${m.type} | ${m.id} | ${m.status} | ${m.bug} |\n`;
  }

  fs.writeFileSync(mappingPath, md);
  console.log('Jira Mapping written to docs/jira-mapping.md');
  return `Backlog generation complete. Epic: ${epicKey}`;
}

const args = process.argv.slice(2);
if (args[0] === '--backlog') {
  runBacklogGeneration().catch(err => {
    console.error('Error executing backlog generator:', err);
    process.exit(1);
  });
}
