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

if (!JIRA_API_TOKEN || !JIRA_EMAIL || !JIRA_DOMAIN) {
  console.error("Missing JIRA credentials in .env");
  process.exit(1);
}

const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
const headers = {
  'Authorization': `Basic ${auth}`,
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

const BASE_URL = `https://${JIRA_DOMAIN}/rest/api/3`;

async function createDashboard() {
  console.log("Creating Jira Dashboard...");
  try {
    const response = await fetch(`${BASE_URL}/dashboard`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: "MDP Modernization & QA Dashboard",
        description: "Eye-catching overview of the Legacy System Modernization (MDP) progress, stories, and test case QA statuses",
        sharePermissions: []
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Failed to create dashboard: ${JSON.stringify(data)}`);
    }

    console.log(`Dashboard created successfully! ID: ${data.id}, View URL: ${data.view}`);
    return data;
  } catch (err) {
    console.error("Error creating dashboard:", err.message);
    process.exit(1);
  }
}

createDashboard();
