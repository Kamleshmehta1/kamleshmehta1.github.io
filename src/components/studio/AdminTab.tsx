import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Mail, RefreshCw, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  fetchInboxMessages,
  removeInboxMessage,
  setMessageRead,
} from '../../services/portfolioApi';
import type { InboxMessage } from '../../types/portfolio';

interface AdminTabProps {
  token: string;
  onAuthError: () => void;
}

export const AdminTab: React.FC<AdminTabProps> = ({ token, onAuthError }) => {
  const { data, syncStatus, showToast } = usePortfolio();
  const baseUrl = data.profile.apiBaseUrl.trim();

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
      onAuthError();
    } finally {
      setBusy(false);
    }
  }, [baseUrl, token, showToast, onAuthError]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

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

  return (
    <div className="space-y-4">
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
          disabled={busy}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${busy ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-xl border border-line bg-canvas p-6 text-center text-xs text-muted">
          {busy ? 'Loading messages...' : 'No messages received yet.'}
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
                    title={
                      confirmDeleteId === item.id
                        ? 'Click again to confirm delete'
                        : 'Delete message'
                    }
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
