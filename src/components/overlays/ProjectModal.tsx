import React from 'react';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <Modal open={Boolean(project)} onClose={onClose} titleId="case-study-title">
      {project && (
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2 pr-10">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="outline">{project.status}</Badge>
            <span className="font-mono text-[11px] text-muted">{project.period}</span>
          </div>

          <h3 id="case-study-title" className="pr-10 font-display text-2xl font-bold text-ink sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">{project.company}</p>

          <p className="mt-4 rounded-xl border border-accent/25 bg-accent/10 p-3.5 text-sm leading-relaxed text-ink">
            {project.summary}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-line bg-canvas p-3.5">
                <p className="font-display text-lg font-bold text-accent">{metric.value}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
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

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Architecture &amp; Trade-offs
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.architecture}</p>
            </div>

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

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-elevated px-4 py-2 text-xs font-medium text-ink hover:border-accent/45"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};
