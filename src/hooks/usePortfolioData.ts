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
        const json = res.ok ? ((await res.json()) as PortfolioData) : null;
        if (active && json?.profile && Array.isArray(json.projects)) {
          setData(json);
          if (json.profile.apiBaseUrl?.trim()) {
            setSyncStatus('syncing');
            const remote = await fetchRemotePortfolio(json.profile.apiBaseUrl).catch(() => null);
            if (!active) return;
            if (remote) {
              setData({
                ...remote,
                profile: {
                  ...remote.profile,
                  apiBaseUrl: remote.profile.apiBaseUrl || json.profile.apiBaseUrl,
                },
              });
              setSyncStatus('live');
            } else {
              setSyncStatus('static');
            }
          } else {
            setSyncStatus('static');
          }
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
        return stamped;
      });
    },
    []
  );

  const resetData = useCallback(() => {
    removeKey(localStorage, DATA_KEY);
    setIsCustomized(false);
    setData(DEFAULT_DATA);
  }, []);

  return { data, isCustomized, syncStatus, updateData, resetData };
}
