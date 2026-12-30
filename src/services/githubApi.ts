import type { GitHubRepo, GitHubUserProfile } from '../types/portfolio';
import { readJson, writeJson } from '../utils/storage';

export const FALLBACK_GITHUB_PROFILE: GitHubUserProfile = {
  login: 'Kamleshmehta1',
  name: 'Kamlesh Mehta',
  avatar_url: 'https://avatars.githubusercontent.com/u/81505652?v=4',
  bio: 'Full Stack Developer focused on building reliable React & TypeScript applications.',
  company: 'BrightPeers Pvt. Ltd.',
  location: 'Ahmedabad',
  public_repos: 98,
  followers: 1,
  following: 0,
  html_url: 'https://github.com/Kamleshmehta1',
};

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 1454228512,
    name: 'neetcode-submissions',
    full_name: 'Kamleshmehta1/neetcode-submissions',
    description: 'My NeetCode.io problem submissions',
    html_url: 'https://github.com/Kamleshmehta1/neetcode-submissions',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-30T00:00:00Z',
    updated_at: '2026-12-30T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['dsa', 'javascript'],
  },
  {
    id: 2,
    name: 'job-portal',
    full_name: 'Kamleshmehta1/job-portal',
    description: 'Job portal web application built with React',
    html_url: 'https://github.com/Kamleshmehta1/job-portal',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-03-25T00:00:00Z',
    updated_at: '2026-03-25T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['react'],
  },
  {
    id: 3,
    name: 'date-picker-mui',
    full_name: 'Kamleshmehta1/date-picker-mui',
    description: 'Custom Material UI date picker implementation',
    html_url: 'https://github.com/Kamleshmehta1/date-picker-mui',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-06-03T00:00:00Z',
    updated_at: '2024-06-03T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['mui'],
  },
  {
    id: 4,
    name: 'AdverGrow',
    full_name: 'Kamleshmehta1/AdverGrow',
    description: 'Frontend application built with React',
    html_url: 'https://github.com/Kamleshmehta1/AdverGrow',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-05-15T00:00:00Z',
    updated_at: '2024-05-15T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['frontend'],
  },
  {
    id: 5,
    name: 'innextrix-task',
    full_name: 'Kamleshmehta1/innextrix-task',
    description: 'TypeScript frontend engineering task',
    html_url: 'https://github.com/Kamleshmehta1/innextrix-task',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-05-01T00:00:00Z',
    updated_at: '2024-05-01T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['typescript'],
  },
  {
    id: 6,
    name: 'react-typescript',
    full_name: 'Kamleshmehta1/react-typescript',
    description: 'Typed React and TypeScript patterns',
    html_url: 'https://github.com/Kamleshmehta1/react-typescript',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-04-29T00:00:00Z',
    updated_at: '2024-04-29T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['react', 'typescript'],
  },
  {
    id: 7,
    name: 'namaste-react',
    full_name: 'Kamleshmehta1/namaste-react',
    description: 'React internals, hooks, and mini projects',
    html_url: 'https://github.com/Kamleshmehta1/namaste-react',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-04-24T00:00:00Z',
    updated_at: '2024-04-24T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['react'],
  },
  {
    id: 8,
    name: 'mern-proj1',
    full_name: 'Kamleshmehta1/mern-proj1',
    description: 'MERN stack application prototype',
    html_url: 'https://github.com/Kamleshmehta1/mern-proj1',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2024-03-29T00:00:00Z',
    updated_at: '2024-03-29T00:00:00Z',
    fork: false,
    archived: false,
    topics: ['mern'],
  },
];

interface CachedSnapshot {
  timestamp: number;
  profile: GitHubUserProfile;
  repos: GitHubRepo[];
}

const CACHE_TTL_MS = 15 * 60 * 1000;

export async function fetchGitHubSnapshot(username: string): Promise<{
  profile: GitHubUserProfile;
  repos: GitHubRepo[];
  isLive: boolean;
}> {
  const safeUser = username.trim() || 'Kamleshmehta1';
  const cacheKey = `km_gh_${safeUser.toLowerCase()}`;
  const cached = readJson<CachedSnapshot>(sessionStorage, cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS && cached.repos.length > 0) {
    return { profile: cached.profile, repos: cached.repos, isLive: true };
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(safeUser)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(safeUser)}/repos?per_page=100&sort=pushed`),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error('GitHub request failed');
    }

    const profile = (await profileRes.json()) as GitHubUserProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];

    writeJson<CachedSnapshot>(sessionStorage, cacheKey, {
      timestamp: Date.now(),
      profile,
      repos,
    });

    return { profile, repos, isLive: true };
  } catch {
    return {
      profile: { ...FALLBACK_GITHUB_PROFILE, login: safeUser },
      repos: FALLBACK_GITHUB_REPOS,
      isLive: false,
    };
  }
}
