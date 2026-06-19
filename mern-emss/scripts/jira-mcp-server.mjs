import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from backend/.env if not already set
function loadEnv() {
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
}
loadEnv();

const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_DOMAIN = process.env.JIRA_DOMAIN;
const PROJECT_KEY = 'MDP';

const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
const headers = {
  'Authorization': `Basic ${auth}`,
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};
const BASE_URL = `https://${JIRA_DOMAIN}/rest/api/3`;

// Logger for debugging
function logDebug(msg) {
  fs.appendFileSync(path.resolve(__dirname, '../logs/mcp-server.log'), `[${new Date().toISOString()}] ${msg}\n`);
}

// Ensure logs folder exists
if (!fs.existsSync(path.resolve(__dirname, '../logs'))) {
  fs.mkdirSync(path.resolve(__dirname, '../logs'));
}

// Tools list
const tools = [
  {
    name: 'create_backlog',
    description: 'Generates a highly structured, professional Jira backlog (Epic, User Stories, and Test Cases) and maps them.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'create_issue',
    description: 'Creates a custom issue in Jira under the MDP project.',
    inputSchema: {
      type: 'object',
      properties: {
        summary: { type: 'string', description: 'Title of the issue' },
        description: { type: 'string', description: 'Description content' },
        type: { type: 'string', description: 'Issue type (e.g. Story, Bug, Test Case)' },
        parentKey: { type: 'string', description: 'Optional key of parent issue' }
      },
      required: ['summary', 'description']
    }
  },
  {
    name: 'transition_issue',
    description: 'Transition issue status (e.g. To Do, In Progress, Code Review, Testing, Done, Blocked).',
    inputSchema: {
      type: 'object',
      properties: {
        issueKey: { type: 'string', description: 'Key of the issue (e.g., MDP-10)' },
        statusName: { type: 'string', description: 'Name of the target status' }
      },
      required: ['issueKey', 'statusName']
    }
  },
  {
    name: 'get_issue',
    description: 'Get details of an issue by key.',
    inputSchema: {
      type: 'object',
      properties: {
        issueKey: { type: 'string', description: 'Key of the issue (e.g. MDP-10)' }
      },
      required: ['issueKey']
    }
  }
];

// Helper: Fetch Issue Types
async function getIssueTypes() {
  const res = await fetch(`${BASE_URL}/project/${PROJECT_KEY}`, { headers });
  if (!res.ok) throw new Error(`Failed to fetch project issue types: ${res.statusText}`);
  const data = await res.json();
  return data.issueTypes || [];
}

// Helper: Find issue type ID
function findIssueTypeId(issueTypes, typeName) {
  const name = typeName.toLowerCase();
  const found = issueTypes.find(t => t.name.toLowerCase() === name);
  if (found) return found.id;
  // Fallback to task/idea or first one
  const idea = issueTypes.find(t => t.name.toLowerCase() === 'idea');
  if (idea) return idea.id;
  const task = issueTypes.find(t => t.name.toLowerCase() === 'task');
  if (task) return task.id;
  return issueTypes[0]?.id;
}

// Helper: Transition issue
async function doTransition(issueKey, statusName) {
  logDebug(`Transitioning issue ${issueKey} to ${statusName}...`);
  // Get available transitions
  const transRes = await fetch(`${BASE_URL}/issue/${issueKey}/transitions`, { headers });
  if (!transRes.ok) throw new Error(`Failed to get transitions: ${await transRes.text()}`);
  const transData = await transRes.json();
  
  const target = transData.transitions?.find(t => t.name.toLowerCase() === statusName.toLowerCase() || t.to?.name?.toLowerCase() === statusName.toLowerCase());
  if (!target) {
    throw new Error(`Transition "${statusName}" not found. Available: ${transData.transitions?.map(t => `${t.name} (to ${t.to?.name})`).join(', ')}`);
  }

  const transitionPayload = {
    transition: { id: target.id }
  };

  const updateRes = await fetch(`${BASE_URL}/issue/${issueKey}/transitions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(transitionPayload)
  });

  if (!updateRes.ok) throw new Error(`Failed to transition issue: ${await updateRes.text()}`);
  return `Successfully transitioned ${issueKey} to ${statusName}`;
}

// Core Handlers
async function handleToolCall(name, args) {
  logDebug(`Call tool: ${name} with args: ${JSON.stringify(args)}`);
  if (!JIRA_API_TOKEN || !JIRA_EMAIL || !JIRA_DOMAIN) {
    return { isError: true, content: [{ type: 'text', text: 'Jira environment variables are missing.' }] };
  }

  try {
    if (name === 'create_backlog') {
      // Import backlog generation dynamically or call it
      const { runBacklogGeneration } = await import('./jira-integration.mjs');
      const msg = await runBacklogGeneration();
      return { content: [{ type: 'text', text: msg }] };
    }

    if (name === 'create_issue') {
      const issueTypes = await getIssueTypes();
      const typeId = findIssueTypeId(issueTypes, args.type || 'story');
      
      const payload = {
        fields: {
          project: { key: PROJECT_KEY },
          summary: args.type ? `[${args.type}] ${args.summary}` : args.summary,
          description: {
            type: 'doc',
            version: 1,
            content: [{ type: 'paragraph', content: [{ type: 'text', text: args.description }] }]
          },
          issuetype: { id: typeId }
        }
      };

      if (args.parentKey) {
        payload.fields.parent = { key: args.parentKey };
      }

      const res = await fetch(`${BASE_URL}/issue`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(JSON.stringify(data));
      return { content: [{ type: 'text', text: `Created issue successfully: ${data.key}` }] };
    }

    if (name === 'transition_issue') {
      const result = await doTransition(args.issueKey, args.statusName);
      return { content: [{ type: 'text', text: result }] };
    }

    if (name === 'get_issue') {
      const res = await fetch(`${BASE_URL}/issue/${args.issueKey}`, { headers });
      if (!res.ok) throw new Error(`Issue not found: ${res.statusText}`);
      const data = await res.json();
      const summary = data.fields?.summary || 'No Summary';
      const status = data.fields?.status?.name || 'Unknown';
      const descText = data.fields?.description?.content?.[0]?.content?.[0]?.text || '';
      return {
        content: [{ type: 'text', text: `Key: ${data.key}\nSummary: ${summary}\nStatus: ${status}\nDescription: ${descText}` }]
      };
    }

    return { isError: true, content: [{ type: 'text', text: `Tool not found: ${name}` }] };
  } catch (err) {
    logDebug(`Error in tool call: ${err.message}`);
    return { isError: true, content: [{ type: 'text', text: `Error executing tool: ${err.message}` }] };
  }
}

// Read stdin line-by-line
let buffer = '';
process.stdin.on('data', chunk => {
  buffer += chunk.toString();
  let boundary = buffer.indexOf('\n');
  while (boundary !== -1) {
    const line = buffer.substring(0, boundary).trim();
    buffer = buffer.substring(boundary + 1);
    if (line) {
      handleRequest(line);
    }
    boundary = buffer.indexOf('\n');
  }
});

async function sendResponse(id, result, error = null) {
  const response = { jsonrpc: '2.0', id };
  if (error) {
    response.error = error;
  } else {
    response.result = result;
  }
  process.stdout.write(JSON.stringify(response) + '\n');
}

async function handleRequest(line) {
  logDebug(`Received RPC line: ${line}`);
  let request;
  try {
    request = JSON.parse(line);
  } catch (err) {
    logDebug(`JSON parse error: ${err.message}`);
    return;
  }

  const { method, params, id } = request;
  if (method === 'initialize') {
    return sendResponse(id, {
      protocolVersion: '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: { name: 'jira-mcp-server', version: '1.0.0' }
    });
  }

  if (method === 'initialized') {
    // Notification, no reply needed
    return;
  }

  if (method === 'tools/list') {
    return sendResponse(id, { tools });
  }

  if (method === 'tools/call') {
    const result = await handleToolCall(params.name, params.arguments);
    return sendResponse(id, result);
  }

  // Unknown method
  if (id !== undefined) {
    return sendResponse(id, null, { code: -32601, message: `Method not found: ${method}` });
  }
}

logDebug('Jira MCP Server initialized.');
