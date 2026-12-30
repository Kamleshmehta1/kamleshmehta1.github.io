import React, { useState } from 'react';
import { Award, Briefcase, ChevronDown, Code2, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export const ExperienceSection: React.FC = () => {
  const { data } = usePortfolio();
  const [expandedId, setExpandedId] = useState(data.experience[0]?.id || '');

  return (
    <section id="experience" className="py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Career Journey"
            title="Experience &"
            accentWord="leadership"
            description="From embedded Python and Raspberry Pi sensors to leading frontend development across enterprise web apps."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {data.experience.map((exp) => {
              const isOpen = expandedId === exp.id;
              return (
                <SpotlightCard key={exp.id} className={isOpen ? 'border-accent/45' : ''}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.period}
                        </span>
                        {exp.badge && <Badge variant="accent">{exp.badge}</Badge>}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink">{exp.role}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-muted">
                        <span className="font-medium text-ink/90">{exp.company}</span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-xs">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{exp.summary}</p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-line bg-canvas/60 px-5 py-4 sm:px-6 sm:py-5">
                      <ul className="space-y-2.5">
                        {exp.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-ink/85"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              );
            })}
          </div>

          <div className="space-y-4 lg:col-span-4">
            {data.education.map((edu) => (
              <SpotlightCard key={edu.id} className="p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Education
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{edu.degree}</h3>
                {edu.specialization && (
                  <p className="mt-0.5 text-xs font-medium text-accent">{edu.specialization}</p>
                )}
                <p className="mt-1 text-sm text-ink/90">{edu.institution}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">{edu.period}</p>
                {edu.note && <p className="mt-3 text-xs leading-relaxed text-muted">{edu.note}</p>}
              </SpotlightCard>
            ))}

            <SpotlightCard className="p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Code2 className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Problem Solving
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                {data.profile.leetcodeSolved} LeetCode
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Regular practice across arrays, sliding window, trees, graphs, and dynamic programming.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {data.profile.leetcodeUrl && (
                  <a
                    href={data.profile.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-accent/35 bg-accent/10 px-3.5 py-2 text-xs font-medium text-accent hover:bg-accent/20"
                  >
                    <span>LeetCode Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={data.profile.leetcodeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-line bg-elevated px-3.5 py-2 text-xs font-medium text-ink hover:border-accent/45"
                >
                  <span>NeetCode Submissions</span>
                  <ExternalLink className="h-3.5 w-3.5 text-muted" />
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Award className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Key Highlights
              </p>
              <ul className="mt-2 space-y-2 text-xs leading-relaxed text-muted">
                <li>Led a 3-member frontend team and later assumed sole frontend ownership across three enterprise applications.</li>
                <li>Scaled one enterprise application to 70+ screens and 85 routes with ~100 reusable components and 31 custom hooks.</li>
                <li>Independently developed the internal scan-app-file-generate TypeScript NPM scanning library published to Nexus Repository.</li>
                <li>Mentored 3–4 interns in a 10–11 member team at WebOsmotic Pvt. Ltd.</li>
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
