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

export const checkMergeableAPI = async (owner, repo, prNumber, token) => {
    try {
        if (!owner || !repo || !prNumber || !token) {
            throw new Error('Owner, repo, prNumber, and token are required');
        }
        
        // GitHub API endpoint to get PR details including mergeable status
        const response = await api.fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls/${prNumber}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2022-11-28'
            },
        });
        
        console.log('Check Mergeable Response Status:', response.status);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('GitHub API Error:', errorData);
            throw new Error(errorData.message || `Failed to check PR mergeable status (Status: ${response.status})`);
        }
        
        const prData = await response.json();
        
        return {
            mergeable: prData.mergeable,
            mergeable_state: prData.mergeable_state,
            state: prData.state,
            merged: prData.merged,
            draft: prData.draft,
            title: prData.title,
            number: prData.number
        };
    } catch (error) {
        console.error('Error in checkMergeableAPI:', error);
        throw error;
    }
};

export const mergePRAPI = async (owner, repo, prNumber, token, commitTitle, commitMessage) => {
    try {
        if (!owner || !repo || !prNumber || !token || !commitTitle || !commitMessage) {
            throw new Error('Owner, repo, prNumber, token, commitTitle, and commitMessage are required');
        }
        
        // GitHub API endpoint for merging PRs
        const response = await api.fetch(`${BASE_URL}/repos/${owner}/${repo}/pulls/${prNumber}/merge`, {
            method: 'PUT',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'X-GitHub-Api-Version': '2022-11-28'
            },
            body: JSON.stringify({
                commit_title: commitTitle,
                commit_message: commitMessage,
                merge_method: 'merge'
            }),
        });
        
        console.log('Merge PR Response Status:', response.status);
        console.log('Merge PR Response:', response);
        
        // Handle specific error cases
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('GitHub API Error:', errorData);
            
            // Provide more specific error messages
            if (response.status === 405) {
                throw new Error('Pull request cannot be merged. It may already be merged, closed, or not in a mergeable state.');
            } else if (response.status === 409) {
                throw new Error('Pull request has merge conflicts that must be resolved first.');
            } else if (response.status === 403) {
                throw new Error('You do not have permission to merge this pull request.');
            } else {
                throw new Error(errorData.message || `Failed to merge PR (Status: ${response.status})`);
            }
        }
        
        return response.json();
    } catch (error) {
        console.error('Error in mergePRAPI:', error);
        throw error; 
    }
};
