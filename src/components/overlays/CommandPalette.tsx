import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Moon,
  Palette,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  Terminal,
} from 'lucide-react';
import { ACCENT_OPTIONS } from '../../constants/themes';
import { usePortfolio } from '../../context/PortfolioContext';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    data,
    isDark,
    toggleTheme,
    setAccentPreset,
    commandOpen,
    setCommandOpen,
    setStudioOpen,
    resetData,
    showToast,
  } = usePortfolio();
  const [query, setQuery] = useState('');

  const items = useMemo<CommandItem[]>(() => {
    const go = (id: string) => {
      setCommandOpen(false);
      setQuery('');
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'projects', group: 'Navigate', label: 'Case Studies & Projects', icon: FolderGit2, run: () => go('projects') },
      { id: 'lab', group: 'Navigate', label: 'Interactive Lab', icon: Terminal, run: () => go('lab') },
      { id: 'experience', group: 'Navigate', label: 'Experience Timeline', icon: Briefcase, run: () => go('experience') },
      { id: 'opensource', group: 'Navigate', label: 'GitHub Repositories', icon: Github, run: () => go('opensource') },
      { id: 'skills', group: 'Navigate', label: 'Skills & Tooling', icon: Code2, run: () => go('skills') },
      { id: 'contact', group: 'Navigate', label: 'Contact', icon: Mail, run: () => go('contact') },
      {
        id: 'studio',
        group: 'Studio',
        label: 'Open Live Studio Editor',
        icon: SlidersHorizontal,
        run: () => {
          setCommandOpen(false);
          setStudioOpen(true);
        },
      },
      {
        id: 'theme',
        group: 'Theme',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        icon: isDark ? Sun : Moon,
        run: () => {
          toggleTheme();
          setCommandOpen(false);
        },
      },
      ...ACCENT_OPTIONS.map((opt) => ({
        id: `accent-${opt.id}`,
        group: 'Accent',
        label: `Accent: ${opt.label}`,
        icon: Palette,
        run: () => {
          setAccentPreset(opt.id);
          showToast(`Accent set to ${opt.label}`, 'info');
          setCommandOpen(false);
        },
      })),
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy ${data.profile.email}`,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(data.profile.email);
          showToast(`Copied ${data.profile.email}`);
          setCommandOpen(false);
        },
      },
      {
        id: 'resume',
        group: 'Actions',
        label: 'Print / Save A4 Resume',
        icon: FileText,
        run: () => {
          setCommandOpen(false);
          window.setTimeout(() => window.print(), 150);
        },
      },
      {
        id: 'lc',
        group: 'Links',
        label: 'Open LeetCode Profile',
        icon: Code2,
        run: () => {
          window.open(data.profile.leetcodeUrl || data.profile.leetcodeRepoUrl, '_blank', 'noopener,noreferrer');
          setCommandOpen(false);
        },
      },
      {
        id: 'gh',
        group: 'Links',
        label: 'Open GitHub',
        icon: Github,
        run: () => {
          window.open(data.profile.githubUrl, '_blank', 'noopener,noreferrer');
          setCommandOpen(false);
        },
      },
      {
        id: 'li',
        group: 'Links',
        label: 'Open LinkedIn',
        icon: Linkedin,
        run: () => {
          window.open(data.profile.linkedinUrl, '_blank', 'noopener,noreferrer');
          setCommandOpen(false);
        },
      },
      {
        id: 'reset',
        group: 'Studio',
        label: 'Reset to Default JSON',
        icon: RotateCcw,
        run: () => {
          resetData();
          setCommandOpen(false);
        },
      },
    ];
  }, [data.profile, isDark, resetData, setAccentPreset, setCommandOpen, setStudioOpen, showToast, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!commandOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
      onClick={() => setCommandOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(event) => event.stopPropagation()}
        className="animate-fade-up w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 text-accent" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, switch theme, or run action..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted">No matching commands.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs text-ink transition hover:bg-accent/15 hover:text-accent"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-muted" />
                    <span className="font-medium">{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] text-muted">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
