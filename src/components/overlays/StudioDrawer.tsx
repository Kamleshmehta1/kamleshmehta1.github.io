import React, { useEffect, useState } from 'react';
import { CloudUpload, Lock, LogOut, RotateCcw, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { loginAdmin, savePortfolioToDb } from '../../services/portfolioApi';
import { AdminTab } from '../studio/AdminTab';
import { BackupTab } from '../studio/BackupTab';
import { EducationTab } from '../studio/EducationTab';
import { ExperienceTab } from '../studio/ExperienceTab';
import { ProfileTab } from '../studio/ProfileTab';
import { ProjectsTab } from '../studio/ProjectsTab';
import { StatsSkillsTab } from '../studio/StatsSkillsTab';

type StudioTab =
  | 'admin'
  | 'profile'
  | 'projects'
  | 'experience'
  | 'education'
  | 'metrics'
  | 'backup';

const TOKEN_KEY = 'km_admin_token';
const LAST_SAVED_KEY = 'km_last_saved_at';

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'admin', label: 'Inbox' },
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'metrics', label: 'Stats & Skills' },
  { id: 'backup', label: 'Backup' },
];

export const StudioDrawer: React.FC = () => {
  const { data, isDirty, studioOpen, setStudioOpen, markSaved, resetData, showToast } =
    usePortfolio();
  const baseUrl = data.profile.apiBaseUrl.trim();

  const [tab, setTab] = useState<StudioTab>('admin');
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string>(() => {
    try {
      return localStorage.getItem(LAST_SAVED_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  if (!studioOpen) return null;

  const handleClose = () => {
    if (isDirty) {
      const ok = window.confirm('You have unsaved changes. Close anyway?');
      if (!ok) return;
    }
    setStudioOpen(false);
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!baseUrl) {
      showToast('Backend service is unavailable.', 'error');
      return;
    }
    setBusy(true);
    try {
      const result = await loginAdmin(baseUrl, email, password);
      sessionStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setPassword('');
      showToast('Signed in.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Invalid credentials.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    showToast('Signed out.', 'info');
  };

  const handleSaveChanges = async () => {
    if (busy || !token) return;
    if (!baseUrl) {
      showToast('Could not save — service is unavailable.', 'error');
      return;
    }
    setBusy(true);
    try {
      await savePortfolioToDb(baseUrl, token, data);
      const stamp = new Date().toLocaleString([], {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
      try {
        localStorage.setItem(LAST_SAVED_KEY, stamp);
      } catch {
      }
      setLastSavedAt(stamp);
      markSaved();
      showToast('Changes saved.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not save changes.';
      showToast(message, 'error');
      if (message.toLowerCase().includes('token') || message.toLowerCase().includes('auth')) {
        handleLogout();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Discard unsaved local draft changes?')) {
      resetData();
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Admin Panel"
        onClick={(event) => event.stopPropagation()}
        className="safe-top flex h-full w-full max-w-xl flex-col border-l border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-ink">Admin Panel</h2>
              <p className="font-mono text-[10px] text-muted">
                {token ? (isDirty ? 'Unsaved changes' : 'Signed in') : 'Private access'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {token && (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                title="Sign out"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated text-muted hover:text-rose-500"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close admin panel"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!token ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <form
              onSubmit={handleLogin}
              className="w-full space-y-4 rounded-2xl border border-line bg-canvas p-6"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Owner Sign In</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Sign in to manage portfolio content and view messages.
                </p>
              </div>
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-accent py-2.5 text-xs font-semibold text-white dark:text-zinc-950 transition hover:brightness-110 disabled:opacity-55"
              >
                {busy ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <>
            <div
              role="tablist"
              aria-label="Admin sections"
              className="flex flex-wrap gap-1.5 border-b border-line px-4 py-2.5"
            >
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    tab === item.id
                      ? 'bg-accent text-white dark:text-zinc-950'
                      : 'border border-line/70 bg-canvas/70 text-muted hover:border-accent/40 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="touch-scroll flex-1 overflow-y-auto p-5">
              {tab === 'admin' && <AdminTab token={token} onAuthError={handleLogout} />}
              {tab === 'profile' && <ProfileTab />}
              {tab === 'projects' && <ProjectsTab />}
              {tab === 'experience' && <ExperienceTab />}
              {tab === 'education' && <EducationTab />}
              {tab === 'metrics' && <StatsSkillsTab />}
              {tab === 'backup' && <BackupTab />}
            </div>

            <div className="safe-bottom flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface px-5 pt-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!isDirty || busy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-rose-500 disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Discard
                </button>
                {lastSavedAt && (
                  <span className="font-mono text-[10px] text-muted">
                    Saved {lastSavedAt}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 transition hover:brightness-110 disabled:opacity-55"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                {busy ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
