import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_DATA } from '../data/defaultData';
import { fetchRemotePortfolio } from '../services/portfolioApi';
import type { PortfolioData } from '../types/portfolio';
import { readJson, removeKey, writeJson } from '../utils/storage';

const DATA_KEY = 'km_portfolio_data';

export type SyncStatus = 'syncing' | 'live' | 'static';

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData>(() => {
    const saved = readJson<PortfolioData>(localStorage, DATA_KEY);
    if (
      saved?.profile &&
      Array.isArray(saved.projects) &&
      saved.schemaVersion === DEFAULT_DATA.schemaVersion
    ) {
      return saved;
    }
    return DEFAULT_DATA;
  });

  const [isCustomized, setIsCustomized] = useState<boolean>(() => {
    const saved = readJson<PortfolioData>(localStorage, DATA_KEY);
    return Boolean(saved && saved.schemaVersion === DEFAULT_DATA.schemaVersion);
  });

  const [isDirty, setIsDirty] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    data.profile.apiBaseUrl?.trim() ? 'syncing' : 'static'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', data.profile.accentPreset || 'emerald');
  }, [data.profile.accentPreset]);

  useEffect(() => {
    if (isCustomized) {
      setSyncStatus('static');
      return;
    }
    let active = true;

    const loadInitial = async () => {
      try {
        const res = await fetch(`./data/portfolioData.json?v=${Date.now()}`);
        const fallback = res.ok ? ((await res.json()) as PortfolioData) : DEFAULT_DATA;
        const apiUrl = fallback.profile.apiBaseUrl?.trim() || DEFAULT_DATA.profile.apiBaseUrl?.trim();

        if (active && fallback?.profile && Array.isArray(fallback.projects)) {
          setData((prev) => (prev.schemaVersion > fallback.schemaVersion ? prev : fallback));
        }

        if (apiUrl) {
          if (active) setSyncStatus('syncing');
          const remote = await fetchRemotePortfolio(apiUrl).catch(() => null);
          if (!active) return;
          if (remote && (remote.schemaVersion ?? 0) >= (fallback.schemaVersion ?? 0)) {
            setData({
              ...remote,
              profile: {
                ...remote.profile,
                apiBaseUrl: remote.profile.apiBaseUrl || apiUrl,
              },
            });
            setSyncStatus('live');
          } else {
            setSyncStatus('static');
          }
        } else if (active) {
          setSyncStatus('static');
        }
      } catch {
        if (active) setSyncStatus('static');
      }
    };

    loadInitial();
    return () => {
      active = false;
    };
  }, [isCustomized]);

  const updateData = useCallback(
    (updater: PortfolioData | ((prev: PortfolioData) => PortfolioData)) => {
      setData((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        const stamped: PortfolioData = {
          ...next,
          lastUpdated: new Date().toISOString().slice(0, 10),
        };
        if (writeJson(localStorage, DATA_KEY, stamped)) {
          setIsCustomized(true);
        }
        setIsDirty(true);
        return stamped;
      });
    },
    []
  );

  const markSaved = useCallback(() => {
    removeKey(localStorage, DATA_KEY);
    setIsCustomized(false);
    setIsDirty(false);
    setSyncStatus('live');
  }, []);

  const resetData = useCallback(() => {
    removeKey(localStorage, DATA_KEY);
    setIsCustomized(false);
    setIsDirty(false);
    setData(DEFAULT_DATA);
  }, []);

  return { data, isCustomized, isDirty, syncStatus, updateData, markSaved, resetData };
}
