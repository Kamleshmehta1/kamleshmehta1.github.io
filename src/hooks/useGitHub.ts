import { useEffect, useState } from 'react';
import {
  FALLBACK_GITHUB_PROFILE,
  FALLBACK_GITHUB_REPOS,
  fetchGitHubSnapshot,
} from '../services/githubApi';
import type { GitHubRepo, GitHubUserProfile } from '../types/portfolio';

export function useGitHub(username: string, enabled: boolean) {
  const [profile, setProfile] = useState<GitHubUserProfile>(FALLBACK_GITHUB_PROFILE);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_GITHUB_REPOS);
  const [loading, setLoading] = useState(enabled);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    if (!enabled) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchGitHubSnapshot(username).then((result) => {
      if (!active) return;
      setProfile(result.profile);
      setRepos(result.repos);
      setIsLive(result.isLive);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [username, enabled]);

  return { profile, repos, loading, isLive };
}
