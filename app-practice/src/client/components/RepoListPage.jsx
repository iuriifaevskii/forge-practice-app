import React, { useEffect, useState } from "react";
import { invoke } from '@forge/bridge';
import{ Text, Stack, Inline, DynamicTable } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';
import RepoPRList from './RepoPRList';

const mapRepoList = (data, token) => data.map((repo) => ({
  key: repo.name,
  cells: [
    { content: repo.name }, 
    { content: <RepoPRList owner={repo.owner?.login} repoName={repo.name} token={token} /> },
    { content: repo.description }, 
    { content: repo.html_url }, 
    { content: repo.clone_url }, 
    { content: repo.created_at }, 
    { content: repo.updated_at }, 
    { content: repo.pushed_at }, 
    { content: repo.size }, 
    { content: repo.stargazers_count }, 
    { content: repo.watchers_count }, 
    { content: repo.language }]
}))

const RepoListPage = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const getRepoList = async () => {
      const tokenResponse = await invoke('getToken');
      const data = await invoke('getRepoList', tokenResponse.token);
      setRows(mapRepoList(data.repoList, tokenResponse.token));
    }
    getRepoList();
  }, []);

  return (
    <Stack>
        <Inline>
            <Text>Repo List Page</Text>
            <Text>Here you can review the list of PRs:</Text>
        </Inline>
        <Stack>
        {rows.length === 0 ? <Text>No data yet.</Text> : (
            <DynamicTable
            head={{ cells: [{ content: 'Title' }, { content: 'PR List' }, { content: 'Description' }, { content: 'URL' }, { content: 'Clone URL' }, { content: 'Created At' }, { content: 'Updated At' }, { content: 'Pushed At' }, { content: 'Size' }, { content: 'Stargazers Count' }, { content: 'Watchers Count' }, { content: 'Language' }] }}
            rows={rows}
            />
        )}
        </Stack>
        <Inline>
            <Link to={PATHS.TOKEN}>Go To Token Page</Link>
            <Link to={PATHS.HOME}>Go Home</Link>
      </Inline>
    </Stack>
  );
}

export default RepoListPage;