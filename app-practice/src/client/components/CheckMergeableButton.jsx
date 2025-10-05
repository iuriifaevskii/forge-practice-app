import React, { useState } from 'react';
import { Button, Lozenge, Inline } from '@forge/react';
import { invoke } from '@forge/bridge';

const STATUS_CONFIG = {
  mergeable: { canMerge: true, message: 'Ready to Merge', appearance: 'success' },
  notMergeable: { canMerge: false, message: 'Cannot Merge', appearance: 'removed' },
  alreadyMerged: { canMerge: false, message: 'Already Merged', appearance: 'success' },
  checkFailed: { canMerge: false, message: 'Check Failed', appearance: 'removed' },
};

const determinePRStatus = ({ mergeable, merged }) => {
  if (merged) return STATUS_CONFIG.alreadyMerged;
  if (mergeable === true) return STATUS_CONFIG.mergeable;
  return STATUS_CONFIG.notMergeable;
};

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
        token,
      });

      if (result.status === 'success' && result.prDetails) {
        const status = determinePRStatus(result.prDetails);
        setMergeableStatus(status);

        if (typeof onMergeableChecked === 'function') {
          onMergeableChecked(status.canMerge, status.message);
        }
      } else {
        throw new Error(result.message || 'Failed to check mergeable status');
      }
    } catch (error) {
      console.error('Error checking mergeable status:', error);
      setMergeableStatus(STATUS_CONFIG.checkFailed);

      if (typeof onMergeableChecked === 'function') {
        onMergeableChecked(false, 'Check failed');
      }
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <Inline space="space.150" alignBlock="center">
      <Button appearance="default" onClick={handleCheckMergeable} isDisabled={isChecking}>
        {isChecking ? 'Checking...' : 'Check Mergeable'}
      </Button>

      {mergeableStatus && (
        <Lozenge appearance={mergeableStatus.appearance}>{mergeableStatus.message}</Lozenge>
      )}
    </Inline>
  );
};

export default CheckMergeableButton;
