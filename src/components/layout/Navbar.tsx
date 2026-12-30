import React, { useState } from 'react';
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { getCareerAvailability, getStatusMeta } from '../../constants/availability';
import { NAV_LINKS } from '../../constants/navigation';
import { usePortfolio } from '../../context/PortfolioContext';
import { useActiveSection } from '../../hooks/useActiveSection';

export const Navbar: React.FC = () => {
  const { data, isDark, toggleTheme, setCommandOpen } = usePortfolio();
  const activeId = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const availability = getCareerAvailability(data.profile);
  const statusMeta = getStatusMeta(availability.status);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openResume = () => {
    setMobileOpen(false);
    if (data.profile.resumePdfUrl) {
      window.open(data.profile.resumePdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.print();
    }
  };

  return (
    <>
      <header className="no-print safe-top fixed left-0 right-0 top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-2 xl:gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex min-h-[40px] min-w-0 items-center gap-2.5 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-3"
            title="Scroll to top"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/15 font-mono text-xs font-bold text-accent">
              {data.profile.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-sm font-semibold leading-none text-ink">
                {data.profile.name}
              </span>
              <span className="mt-1 hidden max-w-[160px] truncate font-mono text-[10px] leading-none text-muted sm:block xl:max-w-none">
                {data.profile.role.split('|')[0].trim()}
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  aria-current={active ? 'true' : undefined}
                  onClick={() => navigateTo(link.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition xl:px-3.5 xl:text-[13px] ${
                    active
                      ? 'bg-accent/15 text-accent'
                      : 'text-muted hover:bg-elevated hover:text-ink'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-muted transition hover:border-accent/45 hover:text-ink sm:flex"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Jump</span>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px] text-ink/70">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent/45 hover:text-ink sm:h-9 sm:w-9"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={openResume}
              aria-label="Download Resume"
              title={data.profile.resumePdfUrl ? 'Download Resume PDF' : 'Print / Save Resume'}
              className="flex h-10 items-center gap-1.5 rounded-lg bg-accent px-2.5 text-xs font-semibold text-white transition hover:brightness-110 dark:text-zinc-950 sm:h-9 sm:px-3.5"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden min-[380px]:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent/45 hover:text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="safe-bottom max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas px-4 py-4 shadow-xl lg:hidden">
            {availability.visible && (
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className={`mb-3 flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-medium ${statusMeta.pillClass}`}
              >
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
                  {statusMeta.label}
                </span>
                <span className="font-mono text-[11px] opacity-85">
                  {availability.preferredLocations[0] || 'India'}
                </span>
              </button>
            )}
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const active = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      active
                        ? 'border-accent/50 bg-accent/15 text-accent'
                        : 'border-line bg-surface text-ink hover:border-accent/45 hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCommandOpen(true);
              }}
              className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-elevated px-3 py-2.5 font-mono text-xs text-muted hover:text-ink"
            >
              <Command className="h-3.5 w-3.5" />
              Search &amp; Quick Jump
            </button>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          className="no-print fixed inset-0 z-30 bg-black/55 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};
