import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Creates a new task in Jira via REST API
 * @param {string} summary - The issue title
 * @param {string} description - The issue description
 */
export const createJiraIssue = async (summary, description) => {
  const domain = process.env.JIRA_DOMAIN;
  const email = process.env.JIRA_EMAIL;
  const apiToken = process.env.JIRA_API_TOKEN;

  if (!domain || !email || !apiToken) {
    throw new Error('Jira credentials are not fully configured in .env');
  }

  const url = `https://${domain}.atlassian.net/rest/api/3/issue`;
  
  const payload = {
    fields: {
      // Assumes a project with key "EMSS" exists. Update this to your actual Jira project key.
      project: { key: 'EMSS' },
      summary: summary,
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: description }]
          }
        ]
      },
      issuetype: { name: 'Task' }
    }
  };

  const config = {
    headers: {
      'Authorization': `Basic ${Buffer.from(`${email}:${apiToken}`).toString('base64')}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  };

  try {
    const response = await axios.post(url, payload, config);
    return response.data;
  } catch (error) {
    console.error('Jira API Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.errorMessages?.[0] || 'Error creating Jira issue');
  }
};
