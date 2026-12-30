import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ExperienceItem } from '../../types/portfolio';

interface ExpDraft {
  id: string | null;
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlightsText: string;
  techText: string;
  isCurrent: boolean;
}

const EMPTY_DRAFT: ExpDraft = {
  id: null,
  role: '',
  company: '',
  location: '',
  period: '',
  badge: '',
  summary: '',
  highlightsText: '',
  techText: '',
  isCurrent: false,
};

function toDraft(item: ExperienceItem): ExpDraft {
  return {
    id: item.id,
    role: item.role,
    company: item.company,
    location: item.location || '',
    period: item.period,
    badge: item.badge || '',
    summary: item.summary,
    highlightsText: item.highlights.join('\n'),
    techText: item.tech.join(', '),
    isCurrent: Boolean(item.isCurrent),
  };
}

export const ExperienceTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [draft, setDraft] = useState<ExpDraft>(EMPTY_DRAFT);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.role.trim() || !draft.company.trim()) return;

    const highlights = draft.highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const tech = draft.techText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const record: ExperienceItem = {
      id: draft.id || `exp-${Date.now()}`,
      role: draft.role.trim(),
      company: draft.company.trim(),
      location: draft.location.trim() || undefined,
      period: draft.period.trim(),
      badge: draft.badge.trim() || undefined,
      summary: draft.summary.trim(),
      highlights,
      tech,
      isCurrent: draft.isCurrent,
    };

    if (draft.id) {
      updateData((prev) => ({
        ...prev,
        experience: prev.experience.map((item) => (item.id === draft.id ? record : item)),
      }));
      showToast('Experience updated locally. Click Save Changes to persist.');
    } else {
      updateData((prev) => ({ ...prev, experience: [record, ...prev.experience] }));
      showToast('Experience added locally. Click Save Changes to persist.');
    }

    setDraft(EMPTY_DRAFT);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.experience.length) return;
    updateData((prev) => {
      const list = [...prev.experience];
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, experience: list };
    });
  };

  const handleDelete = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    updateData((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
    if (draft.id === id) setDraft(EMPTY_DRAFT);
    setConfirmDeleteId(null);
    showToast('Role removed locally. Click Save Changes to persist.', 'info');
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-2.5 rounded-2xl border border-accent/30 bg-accent/5 p-3.5"
      >
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
            {draft.id ? <Pencil className="h-3.5 w-3.5 text-accent" /> : <Plus className="h-4 w-4 text-accent" />}
            {draft.id ? 'Edit Role' : 'Add Role'}
          </p>
          {draft.id && (
            <button
              type="button"
              onClick={() => setDraft(EMPTY_DRAFT)}
              className="inline-flex items-center gap-1 text-[10px] text-muted hover:text-ink"
            >
              <X className="h-3 w-3" />
              Cancel
            </button>
          )}
        </div>
        <input
          type="text"
          required
          value={draft.role}
          onChange={(e) => setDraft({ ...draft, role: e.target.value })}
          placeholder="Designation"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          required
          value={draft.company}
          onChange={(e) => setDraft({ ...draft, company: e.target.value })}
          placeholder="Company"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            required
            value={draft.period}
            onChange={(e) => setDraft({ ...draft, period: e.target.value })}
            placeholder="May 2024 – Present"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
          />
          <input
            type="text"
            value={draft.badge}
            onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
            placeholder="Badge (optional)"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
          />
        </div>
        <input
          type="text"
          value={draft.location}
          onChange={(e) => setDraft({ ...draft, location: e.target.value })}
          placeholder="Location (optional)"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <textarea
          rows={2}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          placeholder="Role summary"
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <textarea
          rows={3}
          value={draft.highlightsText}
          onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
          placeholder="Achievement bullets (one per line)"
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          value={draft.techText}
          onChange={(e) => setDraft({ ...draft, techText: e.target.value })}
          placeholder="React.js, TypeScript"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
        />
        <label className="flex cursor-pointer items-center gap-2 text-xs text-ink">
          <input
            type="checkbox"
            checked={draft.isCurrent}
            onChange={(e) => setDraft({ ...draft, isCurrent: e.target.checked })}
            className="accent-emerald-500"
          />
          Current Role
        </label>
        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:brightness-110"
        >
          {draft.id ? 'Update Role' : 'Add Role'}
        </button>
      </form>

      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Experience ({data.experience.length})
        </p>
        {data.experience.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{item.role}</p>
              <p className="truncate font-mono text-[10px] text-muted">
                {item.company} · {item.period}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => handleMove(idx, -1)}
                aria-label="Move up"
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                disabled={idx === data.experience.length - 1}
                onClick={() => handleMove(idx, 1)}
                aria-label="Move down"
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setDraft(toDraft(item))}
                aria-label={`Edit ${item.role}`}
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-accent"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={`Delete ${item.role}`}
                className={`flex h-6 items-center justify-center rounded px-1.5 font-mono text-[10px] ${
                  confirmDeleteId === item.id
                    ? 'bg-rose-500/20 text-rose-500'
                    : 'text-muted hover:text-rose-500'
                }`}
              >
                {confirmDeleteId === item.id ? 'Confirm?' : <Trash2 className="h-3 w-3" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
