import { defineConfig } from 'astro/config';

// Automatically detect GitHub Pages URL and base path in GitHub Actions
const repository = process.env.GITHUB_REPOSITORY || '';
const [ownerFromEnv, repoFromEnv] = repository.split('/');

const owner = process.env.GITHUB_PAGES_OWNER || ownerFromEnv || 'wzq152';
const repo = process.env.GITHUB_PAGES_REPO || repoFromEnv || 'ICSmyBeloved';

const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const site = `https://${owner}.github.io`;
const base =
  process.env.GITHUB_PAGES_BASE !== undefined
    ? process.env.GITHUB_PAGES_BASE
    : isUserSite || !process.env.GITHUB_ACTIONS
      ? '/'
      : `/${repo}`;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    smartypants: false,
  },
});
