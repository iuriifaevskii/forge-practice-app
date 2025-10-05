import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';
import {
  getRepoListAPI,
  getPRListAPI,
  mergePRAPI,
  checkMergeableAPI,
} from '../services/githubService';

const resolver = new Resolver();

resolver.define('saveGithubToken', async (req) => {
  try {
    if (!req.payload) {
      return { status: 'error', message: 'Token is required' };
    }

    await kvs.set('token', req.payload);

    return { status: 'success' };
  } catch (error) {
    console.error(error);
    return { status: 'error' };
  }
});

resolver.define('getToken', async () => {
  try {
    const token = await kvs.get('token');
    if (!token) {
      return { status: 'error', message: 'Token not found' };
    }
    return { status: 'success', token };
  } catch (error) {
    console.error(error);
    return { status: 'error' };
  }
});

resolver.define('getRepoList', async (req) => {
  try {
    const repoList = await getRepoListAPI(req.payload);
    return { status: 'success', repoList };
  } catch (error) {
    console.error(error);
    return { status: 'error' };
  }
});

resolver.define('getPRList', async (req) => {
  try {
    const { owner, repo, token } = req.payload;
    const prList = await getPRListAPI(owner, repo, token);
    return { status: 'success', prList };
  } catch (error) {
    console.error(error);
    return { status: 'error' };
  }
});

resolver.define('mergePR', async (req) => {
  try {
    const { owner, repoName, prNumber, token, commitTitle, commitMessage } = req.payload || {};
    const pr = await mergePRAPI(owner, repoName, prNumber, token, commitTitle, commitMessage);
    return { status: 'success', pr };
  } catch (error) {
    console.error(error);
    return { status: 'error' };
  }
});

resolver.define('checkMergeable', async (req) => {
  try {
    const { owner, repoName, prNumber, token } = req.payload || {};
    const prDetails = await checkMergeableAPI(owner, repoName, prNumber, token);
    return { status: 'success', prDetails };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: error.message };
  }
});

export const handler = resolver.getDefinitions();
