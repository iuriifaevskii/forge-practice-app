export const getJiraIssueID = (prOrBranchName) => {
    const jiraIssueID = prOrBranchName.match(/[A-Z]{2,}-\d+/);
    return jiraIssueID ? jiraIssueID[0] : null;
};

export const getTransitionId = (transitions, transitionName) => {
    return transitions.find(transition => transition.name === transitionName).id;
};