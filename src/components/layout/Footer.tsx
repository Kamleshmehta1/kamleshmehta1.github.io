import React from 'react';
import { ArrowUp, Lock } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { data, setStudioOpen } = usePortfolio();

  return (
    <footer className="no-print safe-bottom border-t border-line bg-surface/50 pt-10">
      <div className="shell flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {data.profile.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            aria-label="Open admin panel"
            title="Admin"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-[11px] text-muted transition hover:border-accent/45 hover:text-accent sm:min-h-0 sm:px-2.5 sm:py-1.5 sm:text-[10px]"
          >
            <Lock className="h-3 w-3" />
            Admin
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent/45 hover:text-ink sm:h-8 sm:w-8"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
