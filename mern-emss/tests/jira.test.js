import { jest } from '@jest/globals';
import axios from 'axios';
import { createJiraIssue } from '../server/services/jiraService.js';

jest.mock('axios');

describe('Jira Service - createJiraIssue', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('should throw an error if Jira credentials are missing', async () => {
    // Intentionally omit credentials
    delete process.env.JIRA_API_TOKEN;
    
    await expect(createJiraIssue('Test Summary', 'Test Description'))
      .rejects
      .toThrow('Jira credentials are not fully configured in .env');
  });

  it('should call the Jira API and return data on success', async () => {
    // Setup mock credentials
    process.env.JIRA_DOMAIN = 'mockdomain';
    process.env.JIRA_EMAIL = 'test@example.com';
    process.env.JIRA_API_TOKEN = 'mocktoken123';

    // Setup axios mock response
    const mockResponse = { data: { id: '10000', key: 'EMSS-1', self: 'https://mockdomain.atlassian.net/...' } };
    axios.post.mockResolvedValueOnce(mockResponse);

    const result = await createJiraIssue('System Bug', 'Unable to login');

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(result).toHaveProperty('key', 'EMSS-1');
    expect(result).toHaveProperty('id', '10000');
  });

  it('should throw an error if Jira API returns a failure', async () => {
    process.env.JIRA_DOMAIN = 'mockdomain';
    process.env.JIRA_EMAIL = 'test@example.com';
    process.env.JIRA_API_TOKEN = 'mocktoken123';

    const mockError = {
      response: {
        data: {
          errorMessages: ['Project EMSS not found']
        }
      }
    };
    axios.post.mockRejectedValueOnce(mockError);

    await expect(createJiraIssue('System Bug', 'Unable to login'))
      .rejects
      .toThrow('Project EMSS not found');
  });
});
