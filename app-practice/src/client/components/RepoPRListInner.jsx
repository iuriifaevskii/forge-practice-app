import React, { useEffect, useState } from "react";
import { Text, Stack, DynamicTable } from '@forge/react';
import { invoke } from '@forge/bridge';
import MergePRActionButton from './MergePRActionButton';

const mapPRList = (data, owner, repoName, token) =>
  (data || []).map((pr) => ({
    key: pr.id,
    cells: [{ 
      content: pr.title 
    }, { 
      content: <MergePRActionButton owner={owner} repoName={repoName} prNumber={pr.number} title={pr.title} state={pr.state} token={token} />
    }, {
      content: pr.state 
    }, { 
      content: pr.merged_at 
    }]
  }));

const RepoPRListInner = ({ owner, repoName, token }) => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await invoke('getPRList', { owner, repo: repoName, token });
      console.log('data', data);
      setRows(mapPRList(
        data?.prList || [],
        owner,
        repoName,
        token
      ));
    };
    load();
  }, [owner, repoName, token]);

  return (
    <Stack>
      {rows.length === 0 ? (
        <Text>No data yet.</Text>
      ) : (
        <DynamicTable head={{ cells: [{ content: 'Title' }, { content: 'Merge PR Action'}, { content: 'State' }, { content: 'Merged At' }] }} rows={rows} />
      )}
    </Stack>
  );
};

export default RepoPRListInner;