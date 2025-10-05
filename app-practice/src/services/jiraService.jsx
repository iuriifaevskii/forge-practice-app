import api, { route } from '@forge/api';

export const getJiraIssueTransitionsAPI = async (jiraIssueID) => {
  try {
    const response = await api
      .asApp()
      .requestJira(route`/rest/api/3/issue/${jiraIssueID}/transitions`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
    if (!response.ok) throw new Error(`Failed to get transitions: ${response.status}`);
    return response.json();
  } catch (error) {
    console.error('Error in getJiraIssueTransitionsAPI:', error);
    throw error;
  }
};

export const updateJiraIssueTransitionAPI = async (jiraIssueID, transitionId, commentText) => {
  try {
    const body = {
      transition: { id: String(transitionId) },
      ...(commentText && {
        update: {
          comment: [
            {
              add: {
                body: {
                  type: 'doc',
                  version: 1,
                  content: [
                    {
                      type: 'paragraph',
                      content: [{ type: 'text', text: commentText }],
                    },
                  ],
                },
              },
            },
          ],
        },
      }),
    };

    const response = await api
      .asApp()
      .requestJira(route`/rest/api/3/issue/${jiraIssueID}/transitions`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

    if (!response.ok) throw new Error(`Failed to update transition: ${response.status}`);
  } catch (error) {
    console.error('Error in updateJiraIssueTransitionAPI:', error);
    throw error;
  }
};
