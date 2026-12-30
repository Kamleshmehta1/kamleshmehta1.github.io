import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type {
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  ProjectVisualType,
} from '../../types/portfolio';

const VISUAL_BY_CATEGORY: Record<ProjectCategory, ProjectVisualType> = {
  Enterprise: 'cfrs',
  'NPM / SDK': 'scanner',
  Fintech: 'payment',
  'Data Viz': 'chart',
  'IoT / Systems': 'iot',
};

export const ProjectsTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Enterprise');
  const [status, setStatus] = useState<ProjectStatus>('Production');
  const [summary, setSummary] = useState('');
  const [tech, setTech] = useState('React.js, TypeScript');
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;

    const nextProject: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      shortTitle: title.trim(),
      category,
      status,
      company: company.trim() || 'Independent',
      period: String(new Date().getFullYear()),
      summary: summary.trim() || 'Added through Live Studio.',
      problem: 'Add full context in public/data/portfolioData.json.',
      architecture: 'Modular component-driven frontend architecture.',
      highlights: ['Added dynamically from Studio'],
      metrics: [
        { label: 'Category', value: category },
        { label: 'Status', value: status },
        { label: 'Year', value: String(new Date().getFullYear()) },
      ],
      tech: tech.split(',').map((item) => item.trim()).filter(Boolean),
      featured: true,
      visualType: VISUAL_BY_CATEGORY[category],
      previewImageUrl: previewImageUrl.trim() || undefined,
    };

    updateData((prev) => ({ ...prev, projects: [nextProject, ...prev.projects] }));
    setTitle('');
    setCompany('');
    setSummary('');
    setPreviewImageUrl('');
    showToast(`Added "${nextProject.title}"`);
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
    setConfirmDeleteId(null);
    showToast('Project removed', 'info');
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="space-y-2.5 rounded-2xl border border-accent/30 bg-accent/5 p-3.5">
        <p className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
          <Plus className="h-4 w-4 text-accent" />
          Add Project
        </p>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project title"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company or context"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className="rounded-lg border border-line bg-canvas px-2 py-1.5 text-xs text-ink"
          >
            <option value="Enterprise">Enterprise</option>
            <option value="NPM / SDK">NPM / SDK</option>
            <option value="Fintech">Fintech</option>
            <option value="Data Viz">Data Viz</option>
            <option value="IoT / Systems">IoT / Systems</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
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
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Short summary..."
          className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink"
        />
        <input
          type="text"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
          placeholder="React.js, TypeScript"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
        />
        <input
          type="url"
          value={previewImageUrl}
          onChange={(e) => setPreviewImageUrl(e.target.value)}
          placeholder="Screenshot URL (optional)"
          className="w-full rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-white hover:brightness-110"
        >
          Add to Portfolio
        </button>
      </form>

      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Projects ({data.projects.length})
        </p>
        {data.projects.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{item.shortTitle || item.title}</p>
              <p className="font-mono text-[10px] text-muted">
                {item.category} · {item.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              aria-label={`Delete ${item.title}`}
              className={`flex h-7 shrink-0 items-center justify-center rounded-lg px-2 font-mono text-[10px] ${
                confirmDeleteId === item.id
                  ? 'bg-rose-500/20 text-rose-500'
                  : 'text-muted hover:bg-rose-500/15 hover:text-rose-500'
              }`}
            >
              {confirmDeleteId === item.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
