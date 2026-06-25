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

const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
const headers = {
  'Authorization': `Basic ${auth}`,
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

const BASE_URL = `https://${JIRA_DOMAIN}/rest/api/3`;

async function createFilter() {
  console.log("Creating Jira Filter...");
  try {
    const response = await fetch(`${BASE_URL}/filter`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: "MDP Modernization Issues Filter",
        description: "Filter to track all stories, test cases, and bugs in the Legacy System Modernization project",
        jql: "project = MDP ORDER BY key DESC",
        favourite: true
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Failed to create filter: ${JSON.stringify(data)}`);
    }

    console.log(`Filter created successfully! ID: ${data.id}, Name: ${data.name}`);
    return data;
  } catch (err) {
    console.error("Error creating filter:", err.message);
    process.exit(1);
  }
}

createFilter();
