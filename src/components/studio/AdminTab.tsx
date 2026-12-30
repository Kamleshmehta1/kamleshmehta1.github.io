import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Mail, RefreshCw, Search, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  fetchInboxMessages,
  removeInboxMessage,
  setMessageRead,
} from '../../services/portfolioApi';
import type { InboxMessage } from '../../types/portfolio';

type InboxFilter = 'all' | 'unread' | 'read';

interface AdminTabProps {
  token: string;
  onAuthError: () => void;
}

export const AdminTab: React.FC<AdminTabProps> = ({ token, onAuthError }) => {
  const { data, showToast } = usePortfolio();
  const baseUrl = data.profile.apiBaseUrl.trim();

  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<InboxFilter>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    if (!baseUrl || !token) return;
    setBusy(true);
    try {
      const items = await fetchInboxMessages(baseUrl, token);
      setMessages(items);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Session expired.', 'error');
      onAuthError();
    } finally {
      setBusy(false);
    }
  }, [baseUrl, token, showToast, onAuthError]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((item) => {
      if (filter === 'unread' && item.read) return false;
      if (filter === 'read' && !item.read) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [messages, search, filter]);

  const unreadCount = useMemo(
    () => messages.filter((item) => !item.read).length,
    [messages]
  );

  const handleToggleRead = async (item: InboxMessage) => {
    if (!baseUrl || !token) return;
    try {
      await setMessageRead(baseUrl, token, item.id, !item.read);
      setMessages((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, read: !item.read } : m))
      );
    } catch {
      showToast('Could not update message status.', 'error');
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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Inbox ({messages.length}) · {unreadCount} unread
        </p>
        <button
          type="button"
          onClick={loadMessages}
          disabled={busy}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${busy ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sender or message..."
            className="w-full rounded-xl border border-line bg-canvas py-1.5 pl-8 pr-3 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'unread', 'read'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] capitalize transition ${
                filter === item
                  ? 'bg-accent text-white dark:text-zinc-950'
                  : 'border border-line bg-canvas text-muted hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-line bg-canvas p-6 text-center text-xs text-muted">
          {busy ? 'Loading messages...' : 'No matching messages.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-3 ${
                item.read ? 'border-line bg-canvas/70' : 'border-accent/40 bg-accent/5'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink">{item.name}</p>
                  <a
                    href={`mailto:${item.email}`}
                    className="block truncate font-mono text-[10px] text-accent hover:underline"
                  >
                    {item.email}
                  </a>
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
                    title={confirmDeleteId === item.id ? 'Click again to delete' : 'Delete message'}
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
                <span>{new Date(item.createdAt).toLocaleString()}</span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3 w-3 text-accent" />
                  {item.emailSent ? 'Notification sent' : 'Inbox only'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
