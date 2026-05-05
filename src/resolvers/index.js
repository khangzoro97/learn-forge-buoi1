import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
const resolver = new Resolver();
const logInfo = (message, data = {}) => {
  console.log(
    JSON.stringify({
      level: 'info',
      message,
      ...data,
    })
  );
};

const logError = (message, data = {}) => {
  console.error(
    JSON.stringify({
      level: 'error',
      message,
      ...data,
    })
  );
};

resolver.define('getIssueDetails', async ({ payload, context }) => {
  const { issueKey } = payload;

  logInfo('getIssueDetails called', {
    issueKey,
    accountId: context.accountId,
  });

  try {
    const response = await api.asApp().requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=summary,status,assignee`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      logError('Jira issue API call failed', {
        issueKey,
        status: response.status,
        errorText: errorText.substring(0, 300),
      });
      throw new Error(`Failed to load issue ${issueKey}. Status: ${response.status}`);
    }

    const issue = await response.json();
    const fields = issue.fields ?? {};

    logInfo('Issue details fetched', {
      issueKey,
      status: fields.status?.name ?? 'N/A',
      hasAssignee: Boolean(fields.assignee?.displayName),
    });

    return {
      summary: fields.summary ?? 'N/A',
      status: fields.status?.name ?? 'N/A',
      assignee: fields.assignee?.displayName ?? 'Unassigned',
    };
  } catch (error) {
    logError('Unexpected resolver error', {
      issueKey,
      error: error.message,
    });
    throw error;
  }
});

export const handler = resolver.getDefinitions();