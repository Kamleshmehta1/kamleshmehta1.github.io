import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { EducationItem } from '../../types/portfolio';

interface EduDraft {
  id: string | null;
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  note: string;
}

const EMPTY_DRAFT: EduDraft = {
  id: null,
  degree: '',
  specialization: '',
  institution: '',
  period: '',
  note: '',
};

export const EducationTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [draft, setDraft] = useState<EduDraft>(EMPTY_DRAFT);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.degree.trim() || !draft.institution.trim()) return;

    const record: EducationItem = {
      id: draft.id || `edu-${Date.now()}`,
      degree: draft.degree.trim(),
      specialization: draft.specialization.trim() || undefined,
      institution: draft.institution.trim(),
      period: draft.period.trim(),
      note: draft.note.trim() || undefined,
    };

    if (draft.id) {
      updateData((prev) => ({
        ...prev,
        education: prev.education.map((item) => (item.id === draft.id ? record : item)),
      }));
      showToast('Education updated locally. Click Save Changes to persist.');
    } else {
      updateData((prev) => ({ ...prev, education: [...prev.education, record] }));
      showToast('Education added locally. Click Save Changes to persist.');
    }

    setDraft(EMPTY_DRAFT);
  };

  const handleDelete = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    updateData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
    if (draft.id === id) setDraft(EMPTY_DRAFT);
    setConfirmDeleteId(null);
    showToast('Qualification removed locally. Click Save Changes to persist.', 'info');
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
            {draft.id ? 'Edit Qualification' : 'Add Qualification'}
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
          value={draft.degree}
          onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
          placeholder="Degree / Qualification"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          value={draft.specialization}
          onChange={(e) => setDraft({ ...draft, specialization: e.target.value })}
          placeholder="Specialization (optional)"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          required
          value={draft.institution}
          onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
          placeholder="Institution"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          required
          value={draft.period}
          onChange={(e) => setDraft({ ...draft, period: e.target.value })}
          placeholder="2017 – 2020"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <textarea
          rows={2}
          value={draft.note}
          onChange={(e) => setDraft({ ...draft, note: e.target.value })}
          placeholder="Description (optional)"
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:brightness-110"
        >
          {draft.id ? 'Update Qualification' : 'Add Qualification'}
        </button>
      </form>

      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Qualifications ({data.education.length})
        </p>
        {data.education.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{item.degree}</p>
              <p className="truncate font-mono text-[10px] text-muted">
                {item.institution} · {item.period}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    id: item.id,
                    degree: item.degree,
                    specialization: item.specialization || '',
                    institution: item.institution,
                    period: item.period,
                    note: item.note || '',
                  })
                }
                aria-label={`Edit ${item.degree}`}
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-accent"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={`Delete ${item.degree}`}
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
