import React from 'react';
import { ArrowUp, SlidersHorizontal } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  const { data, setStudioOpen } = usePortfolio();

  return (
    <footer className="no-print border-t border-line bg-surface/50 py-10">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {data.profile.name} <span className="font-mono text-xs text-muted">© {new Date().getFullYear()}</span>
          </p>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
            {data.profile.footerNote}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button variant="accent-outline" size="sm" onClick={() => setStudioOpen(true)}>
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Edit Content
          </Button>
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
