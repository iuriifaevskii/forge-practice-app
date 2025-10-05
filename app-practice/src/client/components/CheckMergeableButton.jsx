import React, { useState } from "react";
import { Button, Lozenge, Inline } from '@forge/react';
import { invoke } from '@forge/bridge';

const CheckMergeableButton = ({ owner, repoName, prNumber, token, onMergeableChecked }) => {
    const [isChecking, setIsChecking] = useState(false);
    const [mergeableStatus, setMergeableStatus] = useState(null);

    const handleCheckMergeable = async () => {
        try {
            setIsChecking(true);
            setMergeableStatus(null);
            
            const result = await invoke('checkMergeable', { 
                owner, 
                repoName, 
                prNumber, 
                token 
            });
            
            console.log('Check mergeable result:', result);
            
            if (result.status === 'success' && result.prDetails) {
                const { mergeable, mergeable_state, state, merged, draft } = result.prDetails;
                
                let status = {
                    canMerge: false,
                    message: '',
                    appearance: 'default'
                };
                
                if (merged) {
                    status = {
                        canMerge: false,
                        message: 'Already Merged',
                        appearance: 'success'
                    };
                } else if (state === 'closed') {
                    status = {
                        canMerge: false,
                        message: 'Closed',
                        appearance: 'removed'
                    };
                } else if (draft) {
                    status = {
                        canMerge: false,
                        message: 'Draft PR',
                        appearance: 'default'
                    };
                } else if (mergeable === true) {
                    status = {
                        canMerge: true,
                        message: 'Ready to Merge',
                        appearance: 'success'
                    };
                } else if (mergeable === false) {
                    status = {
                        canMerge: false,
                        message: 'Has Conflicts',
                        appearance: 'removed'
                    };
                } else if (mergeable_state === 'blocked') {
                    status = {
                        canMerge: false,
                        message: 'Blocked',
                        appearance: 'removed'
                    };
                } else if (mergeable_state === 'behind') {
                    status = {
                        canMerge: false,
                        message: 'Behind Base',
                        appearance: 'moved'
                    };
                } else if (mergeable_state === 'dirty') {
                    status = {
                        canMerge: false,
                        message: 'Has Conflicts',
                        appearance: 'removed'
                    };
                } else if (mergeable_state === 'unstable') {
                    status = {
                        canMerge: false,
                        message: 'Checks Failed',
                        appearance: 'removed'
                    };
                } else {
                    status = {
                        canMerge: false,
                        message: 'Status Unknown',
                        appearance: 'default'
                    };
                }
                
                setMergeableStatus(status);
                
                if (typeof onMergeableChecked === 'function') {
                    onMergeableChecked(status.canMerge, status.message);
                }
            } else {
                throw new Error(result.message || 'Failed to check mergeable status');
            }
        } catch (error) {
            console.error('Error checking mergeable status:', error);
            setMergeableStatus({
                canMerge: false,
                message: 'Check Failed',
                appearance: 'removed'
            });
            
            if (typeof onMergeableChecked === 'function') {
                onMergeableChecked(false, 'Check failed');
            }
        } finally {
            setIsChecking(false);
        }
    };

    return (
        <Inline space="space.100" alignBlock="center">
            <Button 
                appearance="default" 
                onClick={handleCheckMergeable}
                isDisabled={isChecking}
            >
                {isChecking ? 'Checking...' : 'Check Mergeable'}
            </Button>
            
            {mergeableStatus && (
                <Lozenge appearance={mergeableStatus.appearance}>
                    {mergeableStatus.message}
                </Lozenge>
            )}
        </Inline>
    );
};

export default CheckMergeableButton;
