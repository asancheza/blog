import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const repo = 'asancheza/blog';
const remote = `https://github.com/${repo}.git`;
const env = { ...process.env };
delete env.GH_TOKEN;
delete env.GITHUB_TOKEN;
const gh = args => execFileSync('gh', args, { env, encoding: 'utf8' }).trim();
if (gh(['api', 'user', '--jq', '.login']) !== 'asancheza') {
  throw new Error('Deploy requires the asancheza GitHub account in the gh credential store.');
}

const directory = await mkdtemp(resolve('.pages-deploy-'));
const git = args => execFileSync('git', [
  '-c', 'credential.helper=',
  '-c', 'credential.helper=!gh auth git-credential',
  ...args,
], { cwd: directory, env, encoding: 'utf8' }).trim();

try {
  git(['init', '-b', 'gh-pages']);
  git(['remote', 'add', 'origin', remote]);
  const existing = git(['ls-remote', '--heads', 'origin', 'gh-pages']);
  if (existing) {
    git(['fetch', '--depth=1', 'origin', 'gh-pages']);
    git(['checkout', '-B', 'gh-pages', 'FETCH_HEAD']);
    git(['rm', '-r', '--ignore-unmatch', '.']);
  }
  await cp(resolve('dist'), directory, { recursive: true });
  git(['add', '.']);
  if (git(['status', '--porcelain'])) {
    git(['commit', '-m', 'Publish React blog']);
    git(['push', 'origin', 'gh-pages']);
  }
  gh(['api', `repos/${repo}/pages`, '--method', 'PUT',
    '-f', 'build_type=legacy', '-f', 'source[branch]=gh-pages', '-f', 'source[path]=/']);
  gh(['api', `repos/${repo}/pages/builds`, '--method', 'POST']);
  console.log('Published build. GitHub Pages deployment may take a few minutes.');
} finally {
  await rm(directory, { recursive: true, force: true });
}
