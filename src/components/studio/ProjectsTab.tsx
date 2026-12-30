import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type {
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  ProjectVisualType,
} from '../../types/portfolio';

const VISUAL_BY_CATEGORY: Record<ProjectCategory, ProjectVisualType> = {
  Enterprise: 'cfrs',
  'NPM Library': 'scanner',
  'NPM / SDK': 'scanner',
  Fintech: 'payment',
  'Data Viz': 'chart',
  'IoT / Systems': 'iot',
};

interface DraftState {
  id: string | null;
  title: string;
  shortTitle: string;
  company: string;
  period: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  problem: string;
  architecture: string;
  highlightsText: string;
  techText: string;
  previewImageUrl: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  visible: boolean;
}

const EMPTY_DRAFT: DraftState = {
  id: null,
  title: '',
  shortTitle: '',
  company: '',
  period: '',
  category: 'Enterprise',
  status: 'Production',
  summary: '',
  problem: '',
  architecture: '',
  highlightsText: '',
  techText: 'React.js, TypeScript',
  previewImageUrl: '',
  liveUrl: '',
  repoUrl: '',
  featured: true,
  visible: true,
};

function toDraft(item: ProjectItem): DraftState {
  return {
    id: item.id,
    title: item.title,
    shortTitle: item.shortTitle || '',
    company: item.company,
    period: item.period,
    category: item.category,
    status: item.status,
    summary: item.summary,
    problem: item.problem,
    architecture: item.architecture,
    highlightsText: item.highlights.join('\n'),
    techText: item.tech.join(', '),
    previewImageUrl: item.previewImageUrl || '',
    liveUrl: item.liveUrl || '',
    repoUrl: item.repoUrl || '',
    featured: item.featured,
    visible: item.visible !== false,
  };
}

export const ProjectsTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [draft, setDraft] = useState<DraftState>(EMPTY_DRAFT);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim()) return;

    const highlights = draft.highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const tech = draft.techText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (draft.id) {
      updateData((prev) => ({
        ...prev,
        projects: prev.projects.map((item) =>
          item.id !== draft.id
            ? item
            : {
                ...item,
                title: draft.title.trim(),
                shortTitle: draft.shortTitle.trim() || draft.title.trim(),
                company: draft.company.trim(),
                period: draft.period.trim(),
                category: draft.category,
                status: draft.status,
                summary: draft.summary.trim(),
                problem: draft.problem.trim(),
                architecture: draft.architecture.trim(),
                highlights: highlights.length ? highlights : item.highlights,
                tech,
                previewImageUrl: draft.previewImageUrl.trim() || undefined,
                liveUrl: draft.liveUrl.trim() || undefined,
                repoUrl: draft.repoUrl.trim() || undefined,
                featured: draft.featured,
                visible: draft.visible,
              }
        ),
      }));
      showToast('Project updated locally. Click Save Changes to persist.');
    } else {
      const nextProject: ProjectItem = {
        id: `proj-${Date.now()}`,
        title: draft.title.trim(),
        shortTitle: draft.shortTitle.trim() || draft.title.trim(),
        category: draft.category,
        status: draft.status,
        company: draft.company.trim() || 'Independent',
        period: draft.period.trim() || String(new Date().getFullYear()),
        summary: draft.summary.trim() || 'Update project summary.',
        problem: draft.problem.trim() || 'Add challenge summary.',
        architecture: draft.architecture.trim() || 'Add architecture summary.',
        highlights: highlights.length ? highlights : ['Key engineering deliverable.'],
        metrics: [
          { label: 'Category', value: draft.category },
          { label: 'Status', value: draft.status },
          { label: 'Year', value: draft.period.trim() || String(new Date().getFullYear()) },
        ],
        tech,
        featured: draft.featured,
        visible: draft.visible,
        visualType: VISUAL_BY_CATEGORY[draft.category],
        previewImageUrl: draft.previewImageUrl.trim() || undefined,
        liveUrl: draft.liveUrl.trim() || undefined,
        repoUrl: draft.repoUrl.trim() || undefined,
      };
      updateData((prev) => ({ ...prev, projects: [nextProject, ...prev.projects] }));
      showToast('Project added locally. Click Save Changes to persist.');
    }

    setDraft(EMPTY_DRAFT);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.projects.length) return;
    updateData((prev) => {
      const list = [...prev.projects];
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, projects: list };
    });
  };

  const handleToggleVisibility = (id: string) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, visible: item.visible === false } : item
      ),
    }));
  };

  const handleDelete = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
    if (draft.id === id) setDraft(EMPTY_DRAFT);
    setConfirmDeleteId(null);
    showToast('Project removed locally. Click Save Changes to persist.', 'info');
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
            {draft.id ? 'Edit Project' : 'Add Project'}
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
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="Project title"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={draft.company}
            onChange={(e) => setDraft({ ...draft, company: e.target.value })}
            placeholder="Company"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
          />
          <input
            type="text"
            value={draft.period}
            onChange={(e) => setDraft({ ...draft, period: e.target.value })}
            placeholder="Duration"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <select
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value as ProjectCategory })}
            className="rounded-lg border border-line bg-canvas px-2 py-1.5 text-xs text-ink"
          >
            <option value="Enterprise">Enterprise</option>
            <option value="NPM Library">NPM Library</option>
            <option value="Fintech">Fintech</option>
            <option value="Data Viz">Data Viz</option>
            <option value="IoT / Systems">IoT / Systems</option>
          </select>
          <select
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as ProjectStatus })}
            className="rounded-lg border border-line bg-canvas px-2 py-1.5 text-xs text-ink"
          >
            <option value="Production">Production</option>
            <option value="Published">Published</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Delivered">Delivered</option>
            <option value="Upcoming">Upcoming</option>
          </select>
        </div>
        <textarea
          rows={2}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          placeholder="Summary"
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <textarea
          rows={2}
          value={draft.highlightsText}
          onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
          placeholder="Highlights (one bullet per line)"
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          value={draft.techText}
          onChange={(e) => setDraft({ ...draft, techText: e.target.value })}
          placeholder="React.js, TypeScript"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
        />
        <input
          type="url"
          value={draft.previewImageUrl}
          onChange={(e) => setDraft({ ...draft, previewImageUrl: e.target.value })}
          placeholder="Screenshot URL (optional)"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="url"
            value={draft.liveUrl}
            onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
            placeholder="Live URL (optional)"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
          />
          <input
            type="url"
            value={draft.repoUrl}
            onChange={(e) => setDraft({ ...draft, repoUrl: e.target.value })}
            placeholder="Repo URL (optional)"
            className="rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
          />
        </div>
        <div className="flex gap-4 text-[11px] text-ink">
          <label className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
              className="accent-emerald-500"
            />
            Featured
          </label>
          <label className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={draft.visible}
              onChange={(e) => setDraft({ ...draft, visible: e.target.checked })}
              className="accent-emerald-500"
            />
            Visible
          </label>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:brightness-110"
        >
          {draft.id ? 'Update Project' : 'Add Project'}
        </button>
      </form>

      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Projects ({data.projects.length})
        </p>
        {data.projects.map((item, idx) => (
          <div
            key={item.id}
            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 ${
              item.visible === false ? 'border-line bg-canvas/40 opacity-60' : 'border-line bg-canvas'
            }`}
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{item.shortTitle || item.title}</p>
              <p className="font-mono text-[10px] text-muted">
                {item.category} · {item.status}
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
                disabled={idx === data.projects.length - 1}
                onClick={() => handleMove(idx, 1)}
                aria-label="Move down"
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleVisibility(item.id)}
                title={item.visible === false ? 'Show on site' : 'Hide from site'}
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-accent"
              >
                {item.visible === false ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              </button>
              <button
                type="button"
                onClick={() => setDraft(toDraft(item))}
                aria-label={`Edit ${item.title}`}
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-accent"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={`Delete ${item.title}`}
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
