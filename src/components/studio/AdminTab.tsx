import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  LogOut,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  fetchInboxMessages,
  loginAdmin,
  removeInboxMessage,
  savePortfolioToDb,
  setMessageRead,
} from '../../services/portfolioApi';
import type { InboxMessage } from '../../types/portfolio';

const TOKEN_KEY = 'km_admin_token';

export const AdminTab: React.FC = () => {
  const { data, syncStatus, showToast } = usePortfolio();
  const baseUrl = data.profile.apiBaseUrl.trim();

  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [email, setEmail] = useState(data.profile.email);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    if (!baseUrl || !token) return;
    setBusy(true);
    try {
      const items = await fetchInboxMessages(baseUrl, token);
      setMessages(items);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Session expired.', 'error');
      setToken('');
      sessionStorage.removeItem(TOKEN_KEY);
    } finally {
      setBusy(false);
    }
  }, [baseUrl, token, showToast]);

  useEffect(() => {
    if (token && baseUrl) {
      loadMessages();
    }
  }, [token, baseUrl, loadMessages]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!baseUrl) {
      showToast('Set Backend API URL in Profile tab first.', 'error');
      return;
    }
    setBusy(true);
    try {
      const result = await loginAdmin(baseUrl, email, password);
      sessionStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setPassword('');
      showToast('Logged in to MongoDB backend.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Login failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveLive = async () => {
    if (!baseUrl || !token) return;
    setBusy(true);
    try {
      await savePortfolioToDb(baseUrl, token, data);
      showToast('Saved portfolio changes to MongoDB.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Save failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleRead = async (item: InboxMessage) => {
    if (!baseUrl || !token) return;
    try {
      await setMessageRead(baseUrl, token, item.id, !item.read);
      setMessages((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, read: !item.read } : m))
      );
    } catch {
      showToast('Could not update status.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!baseUrl || !token) return;
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    try {
      await removeInboxMessage(baseUrl, token, id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setConfirmDeleteId(null);
      showToast('Message deleted.', 'info');
    } catch {
      showToast('Could not delete message.', 'error');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setMessages([]);
    showToast('Signed out.', 'info');
  };

  if (!baseUrl) {
    return (
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs leading-relaxed text-muted">
        <p className="font-semibold text-ink">Connect your MERN Backend API</p>
        <p className="mt-1.5">
          Open the <strong className="text-ink">Profile</strong> tab and paste your live Render URL
          into <code className="text-accent">Backend API URL</code> to unlock MongoDB saving and
          live inbox management.
        </p>
      </div>
    );
  }

  if (!token) {
    return (
      <form onSubmit={handleLogin} className="space-y-3 rounded-xl border border-line bg-canvas p-4">
        <p className="font-display text-sm font-bold text-ink">Admin Login</p>
        <p className="font-mono text-[10px] text-muted truncate">{baseUrl}</p>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Admin email"
          className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink"
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-55"
        >
          {busy ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleSaveLive}
          disabled={busy}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-55"
        >
          <CloudUpload className="h-3.5 w-3.5" />
          Save to MongoDB
        </button>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated text-muted hover:text-rose-500"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Inbox ({messages.length})
          </p>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2 py-0.5 font-mono text-[9px] text-muted">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                syncStatus === 'live' ? 'bg-accent' : 'bg-amber-400'
              }`}
            />
            {syncStatus}
          </span>
        </div>
        <button
          type="button"
          onClick={loadMessages}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline"
        >
          <RefreshCw className="h-3 w-3" />
          Refresh
        </button>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-xl border border-line bg-canvas p-6 text-center text-xs text-muted">
          No messages received yet.
        </div>
      ) : (
        <div className="space-y-2.5">
          {messages.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-3 ${
                item.read ? 'border-line bg-canvas/70' : 'border-accent/40 bg-accent/5'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink">{item.name}</p>
                  <p className="truncate font-mono text-[10px] text-muted">{item.email}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleToggleRead(item)}
                    title={item.read ? 'Mark unread' : 'Mark read'}
                    className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-accent"
                  >
                    <CheckCircle2 className={`h-3.5 w-3.5 ${item.read ? 'text-accent' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    title={confirmDeleteId === item.id ? 'Click again to confirm delete' : 'Delete message'}
                    className={`flex h-6 items-center justify-center rounded px-1.5 font-mono text-[10px] ${
                      confirmDeleteId === item.id
                        ? 'bg-rose-500/20 text-rose-500'
                        : 'text-muted hover:text-rose-500'
                    }`}
                  >
                    {confirmDeleteId === item.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-ink/90">
                {item.message}
              </p>
              <div className="mt-2 flex items-center justify-between font-mono text-[9px] text-muted">
                <span>{item.createdAt.slice(0, 10)}</span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3 w-3 text-accent" />
                  {item.emailSent ? `emailed (${item.emailProvider})` : 'stored only'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
