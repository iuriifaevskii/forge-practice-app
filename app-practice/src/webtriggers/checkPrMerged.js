import { getJiraIssueID, getTransitionId } from '../utils/jira';
import { getJiraIssueTransitionsAPI, updateJiraIssueTransitionAPI } from '../services/jiraService';

export const handler = async (event) => {
  try {
    const { action, pull_request: pullRequest } = JSON.parse(event.body);
    const { title: prTitle, head: { ref: prBranch }, html_url: prUrl } = pullRequest;
    const githubEvent = event.headers['x-github-event'];
    const isPRAction = (githubEvent || []).includes('pull_request');

    if (!isPRAction) {
        return {
            statusCode: 400,
            contentType: "application/json",
            body: JSON.stringify({ error: 'Invalid GitHub event' })
        };
    }

    if (!prTitle || !prBranch || !prUrl) {
        return {
            statusCode: 400,
            contentType: "application/json",
            body: JSON.stringify({ error: 'Invalid PR data' })
        };
    }

    let jiraIssueID = getJiraIssueID(prBranch);
    if (!jiraIssueID) {
        jiraIssueID = getJiraIssueID(prTitle);
    }
    console.log('Jira issue ID:', jiraIssueID);
    console.log('Action:', action);

    if (!jiraIssueID) {
        return {
            statusCode: 400,
            contentType: "application/json",
            body: JSON.stringify({ error: 'Invalid Jira issue ID' })
        };
    }

    if (action !== 'closed' && pullRequest.merged === false) {
        return {
            statusCode: 400,
            contentType: "application/json",
            body: JSON.stringify({ error: 'Invalid action or PR not merged' })
        };
    }

    console.log('PR was merged!');
    const jiraIssueTransitions = await getJiraIssueTransitionsAPI(jiraIssueID);
    const transitionId = getTransitionId(jiraIssueTransitions.transitions, 'Done');

    if (!transitionId) {
        return {
            statusCode: 400,
            contentType: "application/json",
            body: JSON.stringify({ error: 'Invalid transition ID' })
        };
    }
    await updateJiraIssueTransitionAPI(jiraIssueID, transitionId, 'PR is merged');
    console.log('Jira issue transition updated!');
} catch (error) {
    console.error('Error in checkPrMerged webtrigger:', error);
    return {
      statusCode: 500,
      contentType: "application/json",
      body: JSON.stringify({ error: error.message })
    };
  }
  return {
    statusCode: 200,
    contentType: "application/json",
    body: JSON.stringify({ message: 'PR was merged!', status: 'success'})
  };
};
