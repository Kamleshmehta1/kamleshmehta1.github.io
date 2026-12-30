import React from 'react';
import { ArrowUp, Lock } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { data, syncStatus, isCustomized, setStudioOpen } = usePortfolio();

  const statusLabel =
    syncStatus === 'live'
      ? 'Live DB'
      : syncStatus === 'syncing'
      ? 'Connecting DB'
      : isCustomized
      ? 'Local Draft'
      : 'Static Ready';

  return (
    <footer className="no-print safe-bottom border-t border-line bg-surface/50 pt-10">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {data.profile.name}{' '}
            <span className="font-mono text-xs text-muted">© {new Date().getFullYear()}</span>
          </p>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
            Built with React, TypeScript, Vite, Tailwind CSS, Node.js, Express &amp; MongoDB Atlas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] text-muted"
            title="Portfolio backend connection status"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                syncStatus === 'live'
                  ? 'bg-accent'
                  : syncStatus === 'syncing'
                  ? 'animate-pulse bg-amber-400'
                  : 'bg-muted/60'
              }`}
            />
            {statusLabel}
          </span>

          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            aria-label="Open owner admin panel"
            title="Owner Admin & Inbox"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 py-1.5 font-mono text-[10px] text-muted transition hover:border-accent/45 hover:text-accent"
          >
            <Lock className="h-3 w-3" />
            Admin
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent/45 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
