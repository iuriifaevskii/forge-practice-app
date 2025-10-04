import React, { useState } from "react";
import { Inline, Button, Lozenge } from '@forge/react';
import { invoke } from '@forge/bridge';

// Constant for the commit message body when merging PRs
const MERGE_PR_COMMIT_BODY = 'Merged PR. Action performed by practice app';


const MergePRActionButton = ({ owner, repoName, prNumber, title, state, token, canMerge, onMergeSuccess, onMergeError }) => {
    const [isMerging, setIsMerging] = useState(false);

    const handleMergePR = async () => {
        if (state === 'merged' || isMerging) {
            return;
        }

        try {
            setIsMerging(true);
            
            const result = await invoke('mergePR', { 
                owner, 
                repoName, 
                prNumber, 
                token, 
                commitTitle: `Merged: ${title}`, 
                commitMessage: MERGE_PR_COMMIT_BODY 
            });
            
            if (result.status === 'success') {
                if (typeof onMergeSuccess === 'function') {
                    await onMergeSuccess(title);
                }
            } else {
                throw new Error('Merge failed');
            }
        } catch (error) {
            console.error('Error merging PR:', error);
            
            if (typeof onMergeError === 'function') {
                onMergeError(error.message || 'Failed to merge PR. Please check the logs for details.');
            }
        } finally {
            setIsMerging(false);
        }
    };

    const isMergeDisabled = state === 'merged' || isMerging || !canMerge;

    return (
        <Inline space="small" alignBlock="center">
            <Button 
                appearance="primary" 
                onClick={handleMergePR}
                isDisabled={isMergeDisabled}
            >
                {isMerging ? 'Merging...' : 'Merge PR'}
            </Button>
        </Inline>
    );
};

export default MergePRActionButton;