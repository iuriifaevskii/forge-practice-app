import api from '@forge/api';

const BASE_URL = 'https://api.github.com';

export const getRepoListAPI = async (token) => {
    try {
        if (!token) {
            throw new Error('Token is required');
        }

        const response = await api.fetch(`${BASE_URL}/user/repos`, {
            headers: {
              "Accept": "application/vnd.github+json",
              'Authorization': `Bearer ${token}`,
              'X-GitHub-Api-Version': '2022-11-28'
            },
          });
          if (!response.ok) {
            throw new Error('Failed to fetch repo list');
          }
          return response.json();
    } catch (error) {
        console.error(error);
        throw new Error('Failed to fetch repo list');
    }
};

export const getPRListAPI = async (owner, repo, token) => {
    try {
        if (!owner || !repo || !token) {
            throw new Error('Owner, repo, and token are required');
        }
        
        const response = await api.fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls`, {
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2022-11-28'
            },
        });
        if (!response.ok) {
            throw new Error('Failed to fetch PR list');
        }
        return response.json();
    } catch (error) {
        console.error(error);
        throw new Error('Failed to fetch PR list');
    }
};

export const mergePRAPI = async (owner, repo, prNumber, token, commitTitle, commitMessage) => {
    try {
        if (!owner || !repo || !prNumber || !token || !commitTitle || !commitMessage) {
            throw new Error('Owner, repo, prNumber, token, commitTitle, and commitMessage are required');
        }
        const response = await api.fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls/${prNumber}/merge`, {
            method: 'PUT',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2022-11-28'
            },
            body: JSON.stringify({
                commit_title: commitTitle,
                commit_message: commitMessage
            }),
        });
        if (!response.ok) {
            throw new Error('Failed to merge PR');
        }
        return response.json();
    } catch (error) {
        console.error(error);
        throw new Error('Failed to merge PR');
    }
};
