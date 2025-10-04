import React, { useEffect, useState } from "react";
import { invoke } from '@forge/bridge';
import { Text, Stack, Inline, Box, Heading, Lozenge, Spinner, Icon } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';
import RepoPRList from './RepoPRList';

const RepoListPage = () => {
  const [repos, setRepos] = useState([]);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getRepoList = async () => {
      try {
        setIsLoading(true);
        const tokenResponse = await invoke('getToken');
        const data = await invoke('getRepoList', tokenResponse.token);
        setRepos(data.repoList || []);
        setToken(tokenResponse.token);
      } catch (error) {
        console.error('Error loading repos:', error);
      } finally {
        setIsLoading(false);
      }
    }
    getRepoList();
  }, []);

  if (isLoading) {
    return (
      <Box padding="space.400">
        <Stack space="space.300" alignInline="center">
          <Spinner size="large" />
          <Text>Loading repositories...</Text>
        </Stack>
      </Box>
    );
  }

  return (
    <Stack space="space.300">
      <Box padding="space.200" backgroundColor="color.background.brand.bold">
        <Stack space="space.100">
          <Heading size="large">GitHub Repositories</Heading>
          <Text>Manage your repositories and pull requests</Text>
        </Stack>
      </Box>

      <Box padding="space.200">
        <Stack space="space.300">
          {repos.length === 0 ? (
            <Box padding="space.300" backgroundColor="color.background.neutral">
              <Text>No repositories found. Please check your GitHub token.</Text>
            </Box>
          ) : (
            repos.map((repo) => (
              <Box 
                key={repo.name} 
                padding="space.250" 
                backgroundColor="color.background.neutral"
              >
                <Stack space="space.200">
                  <Stack space="space.100">
                    <Inline space="space.100" spread="space-between">
                      <Heading size="medium">{repo.name}</Heading>
                      <Inline space="space.050">
                        {repo.language && <Lozenge appearance="default">{repo.language}</Lozenge>}
                        <Inline space="space.050">
                          <Text size="small">⭐ {repo.stargazers_count}</Text>
                        </Inline>
                      </Inline>
                    </Inline>
                    
                    {repo.description && (
                      <Text size="small">{repo.description}</Text>
                    )}
                    
                    <Inline space="space.100">
                      <Text size="small">Updated: {new Date(repo.updated_at).toLocaleDateString()}</Text>
                      <Text size="small">•</Text>
                      <Text size="small">Size: {repo.size} KB</Text>
                    </Inline>
                  </Stack>

                  <RepoPRList owner={repo.owner?.login} repoName={repo.name} token={token} />
                </Stack>
              </Box>
            ))
          )}
        </Stack>
      </Box>

      <Box padding="space.200">
        <Inline space="space.200">
          <Link to={PATHS.TOKEN}>Token Settings</Link>
          <Link to={PATHS.HOME}>Home</Link>
        </Inline>
      </Box>
    </Stack>
  );
}

export default RepoListPage;