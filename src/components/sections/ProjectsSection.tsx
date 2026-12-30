import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Building2, Search } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { ProjectPreview } from '../visuals/ProjectPreview';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Enterprise',
  'NPM Library',
  'Fintech',
  'Data Viz',
  'IoT / Systems',
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const { data } = usePortfolio();
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.projects.filter((project) => {
      if (project.visible === false) return false;
      const matchesCategory =
        category === 'All' ||
        project.category === category ||
        (category === 'NPM Library' && project.category === 'NPM / SDK');
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.company.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [data.projects, category, query]);

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Production systems &"
            accentWord="case studies"
            description="Company and client projects I contributed to during my tenure — presented as technical case studies without confidential assets. Click any card for the full breakdown."
          />
        </Reveal>

        <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition sm:min-h-0 sm:py-1.5 ${
                  category === cat
                    ? 'bg-accent text-white dark:text-zinc-950'
                    : 'border border-line bg-surface text-muted hover:border-accent/45 hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, D3, Stripe..."
              className="min-h-[42px] w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-3 text-xs text-ink placeholder:text-muted focus:border-accent/60 focus:outline-none sm:min-h-0 sm:py-2"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface p-12 text-center">
            <p className="text-sm text-muted">No projects matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-3 text-xs font-semibold text-accent hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project, index) => (
              <SpotlightCard
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className={`group flex cursor-pointer flex-col p-5 text-left hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  index === 0 && category === 'All' && !query ? 'xl:col-span-2' : ''
                }`}
              >
                <ProjectPreview
                  type={project.visualType}
                  imageUrl={project.previewImageUrl}
                  alt={project.title}
                  caption={project.previewCaption}
                />

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="accent">{project.category}</Badge>
                      <Badge variant="outline">{project.status}</Badge>
                    </div>
                    {!project.previewImageUrl && (
                      <span className="font-mono text-[10px] text-muted/80">Illustration</span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-muted">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{project.company}</span>
                    </span>
                    <span className="whitespace-nowrap text-ink/70">{project.period}</span>
                  </p>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line/70 bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink/90 sm:px-2 sm:py-0.5 sm:text-[10px]"
                      >
                        {item}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded-md bg-elevated px-2.5 py-1 font-mono text-[11px] text-muted sm:px-2 sm:py-0.5 sm:text-[10px]">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex min-h-[36px] items-center justify-between border-t border-line pt-3 text-xs font-semibold text-accent">
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
