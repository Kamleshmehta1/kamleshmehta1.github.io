import React, { useCallback, useContext, useEffect, useMemo, useState, createContext } from 'react';
import { useGitHub } from '../hooks/useGitHub';
import { usePortfolioData, type SyncStatus } from '../hooks/usePortfolioData';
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
  isDirty: boolean;
  syncStatus: SyncStatus;
  updateData: (updater: PortfolioData | ((prev: PortfolioData) => PortfolioData)) => void;
  markSaved: () => void;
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
  const { data, isCustomized, isDirty, syncStatus, updateData, markSaved, resetData } =
    usePortfolioData();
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
    const openAdminFromHash = () => {
      if (window.location.hash === '#admin') {
        setStudioOpen(true);
      }
    };
    openAdminFromHash();
    window.addEventListener('hashchange', openAdminFromHash);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', openAdminFromHash);
      window.removeEventListener('keydown', onKeyDown);
    };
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
    showToast('Draft discarded.', 'info');
  }, [resetData, showToast]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      data,
      isCustomized,
      isDirty,
      syncStatus,
      updateData,
      markSaved,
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
      isDirty,
      syncStatus,
      updateData,
      markSaved,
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
