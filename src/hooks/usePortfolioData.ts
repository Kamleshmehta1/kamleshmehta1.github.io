import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_DATA } from '../data/defaultData';
import type { PortfolioData } from '../types/portfolio';
import { readJson, removeKey, writeJson } from '../utils/storage';

const DATA_KEY = 'km_portfolio_data';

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

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', data.profile.accentPreset || 'emerald');
  }, [data.profile.accentPreset]);

  useEffect(() => {
    if (isCustomized) return;
    let active = true;
    fetch(`./data/portfolioData.json?v=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: PortfolioData | null) => {
        if (active && json?.profile && Array.isArray(json.projects)) {
          setData(json);
        }
      })
      .catch(() => undefined);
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

  return { data, isCustomized, updateData, resetData };
}
