import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Play,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

const LAB_MATCH_IDS = new Set(['scanner-npm', 'stock-chart', 'cfrs', 'sfi', 'lds']);

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  allProjects,
  onSelectProject,
  onClose,
}) => {
  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < allProjects.length - 1;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && hasPrev) {
        onSelectProject(allProjects[currentIndex - 1]);
      }
      if (event.key === 'ArrowRight' && hasNext) {
        onSelectProject(allProjects[currentIndex + 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, hasPrev, hasNext, allProjects, currentIndex, onSelectProject]);

  const jumpToLab = () => {
    onClose();
    window.setTimeout(() => {
      document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const prevProject = hasPrev ? allProjects[currentIndex - 1] : null;
  const nextProject = hasNext ? allProjects[currentIndex + 1] : null;

  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      titleId="case-study-title"
      scrollKey={project?.id}
      header={
        project && (
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-2 pr-10">
              <Badge variant="accent">{project.category}</Badge>
              <Badge variant="outline">{project.status}</Badge>
              <span className="font-mono text-[11px] text-muted">{project.period}</span>
              {currentIndex >= 0 && (
                <span className="ml-auto font-mono text-[11px] text-muted">
                  {currentIndex + 1} / {allProjects.length}
                </span>
              )}
            </div>

            <h3
              id="case-study-title"
              className="pr-10 font-display text-xl font-bold text-ink sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-muted">
              {project.company} · Company / client project
            </p>
          </div>
        )
      }
      footer={
        project && (
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {LAB_MATCH_IDS.has(project.id) && (
                <button
                  type="button"
                  onClick={jumpToLab}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-accent/35 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent hover:bg-accent/20 sm:min-h-0 sm:py-1.5"
                >
                  <Play className="h-3.5 w-3.5" />
                  Explore in Lab
                </button>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:brightness-110"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-elevated px-3.5 py-1.5 text-xs font-medium text-ink hover:border-accent/45"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                disabled={!prevProject}
                title={prevProject ? `Previous: ${prevProject.shortTitle}` : undefined}
                onClick={() => prevProject && onSelectProject(prevProject)}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-line bg-elevated px-3.5 py-2 text-xs font-medium text-ink transition hover:border-accent/45 disabled:opacity-35 sm:min-h-0 sm:rounded-lg sm:px-3 sm:py-1.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={!nextProject}
                title={nextProject ? `Next: ${nextProject.shortTitle}` : undefined}
                onClick={() => nextProject && onSelectProject(nextProject)}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent/20 disabled:border-line disabled:bg-elevated disabled:text-muted disabled:opacity-35 sm:min-h-0 sm:rounded-lg sm:px-3 sm:py-1.5"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )
      }
    >
      {project && (
        <div key={project.id} className="animate-fade-up">
          {project.previewImageUrl ? (
            <figure className="overflow-hidden rounded-2xl border border-line bg-canvas">
              <img
                src={project.previewImageUrl}
                alt={project.title}
                loading="lazy"
                className="max-h-72 w-full object-cover object-top"
              />
              <figcaption className="border-t border-line px-3.5 py-2 font-mono text-[10px] text-muted">
                {project.previewCaption || 'Sanitized project screenshot'}
              </figcaption>
            </figure>
          ) : (
            <p className="rounded-xl border border-line bg-canvas px-3.5 py-2 font-mono text-[10px] text-muted">
              No public screenshot attached — enterprise visual details are summarized below without confidential assets.
            </p>
          )}

          <p className="mt-4 rounded-xl border border-accent/25 bg-accent/10 p-3.5 text-sm leading-relaxed text-ink">
            {project.summary}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-line bg-canvas p-2.5 sm:p-3.5">
                <p className="font-display text-sm font-bold text-accent sm:text-lg">{metric.value}</p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-muted sm:text-[10px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Engineering Challenge
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>

            {project.contribution && (
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  My Contribution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.contribution}</p>
              </div>
            )}

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Architecture &amp; Key Engineering Decisions
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.architecture}</p>
            </div>

            {project.challenges && project.challenges.length > 0 && (
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Challenges Solved
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.challenges.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Key Outcomes
              </h4>
              <ul className="mt-2 space-y-2">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-ink/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
