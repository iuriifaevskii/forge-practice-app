import React from "react";
import{ Text, Stack, Inline, Button, Lozenge } from '@forge/react';
import { invoke } from '@forge/bridge';

const MERGE_PR_COMMIT_BODY = 'Merged PR. Action performed by practice app';

const MergePRActionButton = ({ owner, repoName, prNumber, title, state, token }) => {
    const handleMergePR = async () => {
        await invoke('mergePR', { owner, repoName, prNumber, token, commitTitle: `Merged: ${title}`, commitMessage: MERGE_PR_COMMIT_BODY });
    }
    return (
        <Inline>
            <Button appearance="primary" onClick={handleMergePR}>Merge PR</Button>
            {state === 'merged' && <Lozenge appearance="success">Merged</Lozenge>}
            {state === 'open' && <Lozenge appearance="inprogress">Open</Lozenge>}
            {state === 'closed' && <Lozenge appearance="removed">Closed</Lozenge>}
        </Inline>
    );
}

export default MergePRActionButton;