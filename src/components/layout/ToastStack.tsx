import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = usePortfolio();

  if (!toasts.length) return null;

  return (
    <div className="no-print pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="animate-fade-up pointer-events-auto flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink shadow-xl"
        >
          {toast.variant === 'success' && <CheckCircle2 className="h-4 w-4 text-accent" />}
          {toast.variant === 'info' && <Info className="h-4 w-4 text-cyan-500" />}
          {toast.variant === 'error' && <AlertCircle className="h-4 w-4 text-rose-500" />}
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="ml-1 text-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
