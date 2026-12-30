import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  titleId?: string;
  maxWidthClass?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  scrollKey?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  titleId,
  maxWidthClass = 'max-w-3xl',
  header,
  footer,
  scrollKey,
  children,
}) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [scrollKey, open]);

  if (!open) return null;

  const isStructured = Boolean(header || footer);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className={`animate-fade-up relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl ${maxWidthClass}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3.5 top-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition hover:text-ink sm:right-4 sm:top-4 sm:h-8 sm:w-8 sm:rounded-lg"
        >
          <X className="h-4 w-4" />
        </button>

        {isStructured ? (
          <>
            {header && (
              <div className="shrink-0 border-b border-line bg-surface px-4 pb-3 pt-4 sm:px-7 sm:pb-4 sm:pt-6">
                {header}
              </div>
            )}
            <div
              ref={bodyRef}
              className="touch-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-7 sm:py-5"
            >
              {children}
            </div>
            {footer && (
              <div className="safe-bottom shrink-0 border-t border-line bg-surface px-4 pt-3 sm:px-7 sm:pt-3.5">
                {footer}
              </div>
            )}
          </>
        ) : (
          <div
            ref={bodyRef}
            className="touch-scroll safe-bottom overflow-y-auto p-5 sm:p-7"
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
};
