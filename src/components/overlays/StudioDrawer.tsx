import React, { useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { AdminTab } from '../studio/AdminTab';
import { JsonSyncTab } from '../studio/JsonSyncTab';
import { ProfileTab } from '../studio/ProfileTab';
import { ProjectsTab } from '../studio/ProjectsTab';
import { StatsSkillsTab } from '../studio/StatsSkillsTab';

type StudioTab = 'profile' | 'projects' | 'metrics' | 'admin' | 'sync';

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'metrics', label: 'Stats & Skills' },
  { id: 'admin', label: 'Inbox / DB' },
  { id: 'sync', label: 'Sync JSON' },
];

export const StudioDrawer: React.FC = () => {
  const { data, isCustomized, studioOpen, setStudioOpen, resetData } = usePortfolio();
  const [tab, setTab] = useState<StudioTab>('profile');

  if (!studioOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={() => setStudioOpen(false)}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Live Portfolio Studio"
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <SlidersHorizontal className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-ink">Portfolio Studio</h2>
              <p className="font-mono text-[10px] text-muted">
                {isCustomized ? 'Local edits active' : 'Synced with default JSON'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStudioOpen(false)}
            aria-label="Close studio"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated text-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-line px-4 py-2">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === item.id
                  ? 'bg-accent text-white'
                  : 'text-muted hover:bg-elevated hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'profile' && <ProfileTab />}
          {tab === 'projects' && <ProjectsTab />}
          {tab === 'metrics' && <StatsSkillsTab />}
          {tab === 'admin' && <AdminTab />}
          {tab === 'sync' && <JsonSyncTab />}
        </div>

        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <button
            type="button"
            onClick={resetData}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-rose-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Default
          </button>
          <span className="font-mono text-[10px] text-muted">Updated {data.lastUpdated}</span>
        </div>
      </aside>
    </div>
  );
};
