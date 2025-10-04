import React, { useEffect, useState } from "react";
import { Text, Stack, DynamicTable } from '@forge/react';
import { invoke } from '@forge/bridge';

const mapRepoPRList = (data) =>
  (data || []).map((pr) => ({
    key: pr.id,
    cells: [{ content: pr.title }, { content: pr.author }]
  }));

const RepoPRListInner = ({ owner, repoName, token }) => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await invoke('getPRList', { owner, repo: repoName, token });
      setRows(mapRepoPRList(data?.prList));
    };
    load();
  }, [owner, repoName, token]);

  return (
    <Stack>
      {rows.length === 0 ? (
        <Text>No data yet.</Text>
      ) : (
        <DynamicTable head={{ cells: [{ content: 'Title' }, { content: 'Author' }] }} rows={rows} />
      )}
    </Stack>
  );
};

export default RepoPRListInner;