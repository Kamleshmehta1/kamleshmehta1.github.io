import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useGitHub } from '../hooks/useGitHub';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import type {
  AccentPreset,
  GitHubRepo,
  GitHubUserProfile,
  PortfolioData,
  ToastMessage,
} from '../types/portfolio';

interface PortfolioContextValue {
  data: PortfolioData;
  isCustomized: boolean;
  updateData: (updater: PortfolioData | ((prev: PortfolioData) => PortfolioData)) => void;
  resetData: () => void;
  isDark: boolean;
  toggleTheme: () => void;
  setAccentPreset: (accent: AccentPreset) => void;
  githubProfile: GitHubUserProfile;
  githubRepos: GitHubRepo[];
  githubLoading: boolean;
  githubLive: boolean;
  studioOpen: boolean;
  setStudioOpen: (open: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (text: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: number) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, isCustomized, updateData, resetData } = usePortfolioData();
  const { isDark, toggleTheme } = useTheme();
  const { toasts, showToast, dismissToast } = useToast();
  const github = useGitHub(data.profile.githubUsername, data.githubConfig.enableLiveSync);

  const [studioOpen, setStudioOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setAccentPreset = useCallback(
    (accentPreset: AccentPreset) => {
      updateData((prev) => ({
        ...prev,
        profile: { ...prev.profile, accentPreset },
      }));
    },
    [updateData]
  );

  const handleReset = useCallback(() => {
    resetData();
    showToast('Reset back to default portfolio data', 'info');
  }, [resetData, showToast]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      data,
      isCustomized,
      updateData,
      resetData: handleReset,
      isDark,
      toggleTheme,
      setAccentPreset,
      githubProfile: github.profile,
      githubRepos: github.repos,
      githubLoading: github.loading,
      githubLive: github.isLive,
      studioOpen,
      setStudioOpen,
      commandOpen,
      setCommandOpen,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      data,
      isCustomized,
      updateData,
      handleReset,
      isDark,
      toggleTheme,
      setAccentPreset,
      github.profile,
      github.repos,
      github.loading,
      github.isLive,
      studioOpen,
      commandOpen,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
