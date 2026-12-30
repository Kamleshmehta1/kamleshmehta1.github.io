import React from 'react';
import { ArrowUp, Code2, Github, Linkedin, Lock, Mail } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { data, setStudioOpen } = usePortfolio();
  const { profile } = data;

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="no-print safe-bottom border-t border-line bg-surface/50 pt-8 sm:pt-10">
      <div className="shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4 lg:justify-start">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/15 font-mono text-xs font-bold text-accent">
                {profile.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-ink">{profile.name}</p>
                <p className="truncate font-mono text-[11px] text-muted">
                  {profile.role.split('|')[0].trim()}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 font-mono text-[11px] text-muted transition hover:border-accent/45 hover:text-accent lg:hidden"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-3 gap-1 border-y border-line/60 py-2.5 sm:flex sm:flex-nowrap sm:items-center sm:justify-center sm:gap-1 lg:border-0 lg:py-0"
          >
            {NAV_LINKS.map((link, index) => (
              <React.Fragment key={link.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className="flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-xs font-medium text-ink/75 transition hover:bg-accent/10 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:min-h-[34px] sm:px-3 sm:text-[13px] lg:px-2.5 xl:px-3"
                >
                  {link.label}
                </button>
                {index < NAV_LINKS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 shrink-0 rounded-full bg-line sm:inline-block"
                  />
                )}
              </React.Fragment>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-canvas px-3.5 font-mono text-[11px] text-muted transition hover:border-accent/45 hover:text-accent lg:inline-flex"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 pt-0 sm:flex-row sm:items-center sm:justify-between lg:mt-8 lg:border-t lg:border-line/70 lg:pt-5">
          <div className="flex items-center justify-between gap-4 sm:justify-start">
            <div className="flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.leetcodeUrl || profile.leetcodeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
              >
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              aria-label="Open admin panel"
              title="Admin"
              className="inline-flex h-9 items-center gap-1.5 px-2 font-mono text-[11px] text-muted/65 transition hover:text-accent sm:hidden"
            >
              <Lock className="h-3 w-3" />
              Admin
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              aria-label="Open admin panel"
              title="Admin"
              className="hidden items-center gap-1.5 font-mono text-[11px] text-muted/65 transition hover:text-accent sm:inline-flex"
            >
              <Lock className="h-3 w-3" />
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
