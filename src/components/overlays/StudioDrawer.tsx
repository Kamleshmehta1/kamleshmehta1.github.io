import React, { useState } from 'react';
import { CloudUpload, Lock, LogOut, RotateCcw, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { loginAdmin, savePortfolioToDb } from '../../services/portfolioApi';
import { AdminTab } from '../studio/AdminTab';
import { JsonSyncTab } from '../studio/JsonSyncTab';
import { ProfileTab } from '../studio/ProfileTab';
import { ProjectsTab } from '../studio/ProjectsTab';
import { StatsSkillsTab } from '../studio/StatsSkillsTab';

type StudioTab = 'admin' | 'profile' | 'projects' | 'metrics' | 'sync';

const TOKEN_KEY = 'km_admin_token';

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'admin', label: 'Inbox' },
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'metrics', label: 'Stats & Skills' },
  { id: 'sync', label: 'Sync JSON' },
];

export const StudioDrawer: React.FC = () => {
  const { data, studioOpen, setStudioOpen, resetData, showToast } = usePortfolio();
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

  if (!studioOpen) return null;

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!baseUrl) {
      showToast('Backend API URL is not configured.', 'error');
      return;
    }
    setBusy(true);
    try {
      const result = await loginAdmin(baseUrl, email, password);
      sessionStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setPassword('');
      showToast('Signed in as Admin.');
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

  const handleSaveLive = async () => {
    if (!baseUrl || !token) return;
    setBusy(true);
    try {
      await savePortfolioToDb(baseUrl, token, data);
      showToast('Saved changes to live MongoDB.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Save failed.', 'error');
      handleLogout();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={() => setStudioOpen(false)}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Owner Admin Panel"
        onClick={(event) => event.stopPropagation()}
        className="safe-top flex h-full w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-ink">Admin Panel</h2>
              <p className="font-mono text-[10px] text-muted">
                {token ? 'Signed in' : 'Private access'}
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
              onClick={() => setStudioOpen(false)}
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
                className="w-full rounded-xl bg-accent py-2.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-55"
              >
                {busy ? 'Verifying...' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <>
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

            <div className="touch-scroll flex-1 overflow-y-auto p-5">
              {tab === 'admin' && <AdminTab token={token} onAuthError={handleLogout} />}
              {tab === 'profile' && <ProfileTab />}
              {tab === 'projects' && <ProjectsTab />}
              {tab === 'metrics' && <StatsSkillsTab />}
              {tab === 'sync' && <JsonSyncTab />}
            </div>

            <div className="safe-bottom flex items-center justify-between gap-2 border-t border-line px-5 pt-3">
              <button
                type="button"
                onClick={resetData}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-rose-500"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={handleSaveLive}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-55"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                {busy ? 'Saving...' : 'Save to MongoDB'}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
