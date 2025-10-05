import React, { useEffect, useState, useCallback } from 'react';
import { Text, Stack, Lozenge, Box, Inline, Heading, Spinner } from '@forge/react';
import { invoke, showFlag } from '@forge/bridge';
import MergePRActionButton from './MergePRActionButton';
import CheckMergeableButton from './CheckMergeableButton';

const RepoPRListInner = ({ owner, repoName, token }) => {
  const [prList, setPrList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mergeableStatus, setMergeableStatus] = useState({});

  const fetchPRList = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await invoke('getPRList', { owner, repo: repoName, token });
      console.log('data', data);
      setPrList(data?.prList || []);
    } catch (error) {
      console.error('Error fetching PR list:', error);
    } finally {
      setIsLoading(false);
    }
  }, [owner, repoName, token]);

  const handleMergeSuccess = useCallback(
    async (prTitle) => {
      showFlag({
        id: `merge-success-${Date.now()}`,
        title: 'Pull Request Merged',
        type: 'success',
        description: `Successfully merged: ${prTitle}`,
        isAutoDismiss: true,
      });

      await fetchPRList();
    },
    [fetchPRList]
  );

  const handleMergeError = useCallback((errorMessage) => {
    console.error('Merge error:', errorMessage);

    showFlag({
      id: `merge-error-${Date.now()}`,
      title: 'Merge Failed',
      type: 'error',
      description: errorMessage || 'Failed to merge PR. Please check the logs for details.',
      isAutoDismiss: true,
    });
  }, []);

  const handleMergeableChecked = useCallback((prNumber, canMerge, message) => {
    setMergeableStatus((prev) => ({
      ...prev,
      [prNumber]: canMerge,
    }));
    console.log(`PR #${prNumber} mergeable status:`, canMerge, message);
  }, []);

  useEffect(() => {
    fetchPRList();
  }, [fetchPRList]);

  if (isLoading) {
    return (
      <Box padding="space.300">
        <Stack space="space.200" alignInline="center">
          <Spinner size="large" />
          <Text>Loading pull requests...</Text>
        </Stack>
      </Box>
    );
  }

  if (prList.length === 0) {
    return (
      <Box padding="space.300" backgroundColor="color.background.neutral">
        <Text>No pull requests found for this repository.</Text>
      </Box>
    );
  }

  return (
    <Stack space="space.200">
      {prList.map((pr) => (
        <Box key={pr.id} padding="space.200" backgroundColor="color.background.neutral">
          <Stack space="space.150">
            <Inline space="space.100" spread="space-between">
              <Stack space="space.050">
                <Heading size="small">
                  #{pr.number} {pr.title}
                </Heading>
                <Inline space="space.100">
                  {pr.state === 'merged' && <Lozenge appearance="success">Merged</Lozenge>}
                  {pr.state === 'open' && <Lozenge appearance="inprogress">Open</Lozenge>}
                  {pr.state === 'closed' && <Lozenge appearance="removed">Closed</Lozenge>}
                  {pr.merged_at && (
                    <Text size="small">Merged: {new Date(pr.merged_at).toLocaleDateString()}</Text>
                  )}
                </Inline>
              </Stack>
            </Inline>

            <Inline space="space.100">
              <CheckMergeableButton
                owner={owner}
                repoName={repoName}
                prNumber={pr.number}
                token={token}
                onMergeableChecked={(canMerge, message) =>
                  handleMergeableChecked(pr.number, canMerge, message)
                }
              />
              <MergePRActionButton
                owner={owner}
                repoName={repoName}
                prNumber={pr.number}
                title={pr.title}
                state={pr.state}
                token={token}
                canMerge={mergeableStatus[pr.number] || false}
                onMergeSuccess={handleMergeSuccess}
                onMergeError={handleMergeError}
              />
            </Inline>
          </Stack>
        </Box>
      ))}
    </Stack>
  );
};

export default RepoPRListInner;
