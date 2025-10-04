import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';
import { getRepoListAPI, getPRListAPI } from '../services/githubService';

const resolver = new Resolver();

resolver.define('saveGithubToken', async (req) => {
  try {
    if (!req.payload) {
      return {status: 'error', message: 'Token is required'};
    }

    await kvs.set('token', req.payload);
  
    return {status: 'success'};
  } catch (error) {
    console.error(error);
    return {status: 'error'};
  }
});

resolver.define('getToken', async () => {
  try {
    const token = await kvs.get('token');
    if (!token) {
      return {status: 'error', message: 'Token not found'};
    }
    return {status: 'success', token};
  } catch (error) {
    console.error(error);
    return {status: 'error'};
  }
});

resolver.define('getRepoList', async (req) => {
  try {
    const repoList = await getRepoListAPI(req.payload);
    return {status: 'success', repoList};
  } catch (error) {
    console.error(error);
    return {status: 'error'};
  }
});

resolver.define('getPRList', async (req) => {
  try {
    const { owner, repo, token } = req.payload;
    const prList = await getPRListAPI(owner, repo, token);
    return {status: 'success', prList};
  } catch (error) {
    console.error(error);
    return {status: 'error'};
  }
});

export const handler = resolver.getDefinitions();
