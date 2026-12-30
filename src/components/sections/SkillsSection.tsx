import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export const SkillsSection: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedId, setSelectedId] = useState('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    data.skillCategories.slice(0, 2).map((item) => item.id)
  );

  const categories =
    selectedId === 'all'
      ? data.skillCategories
      : data.skillCategories.filter((item) => item.id === selectedId);

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Production stack &"
            accentWord="tooling"
            description="Every technology mapped to real enterprise applications, internal libraries, or full-stack work."
          />
        </Reveal>

        <div className="mb-6 flex flex-wrap gap-2 sm:mb-7">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition sm:min-h-0 sm:py-1.5 ${
              selectedId === 'all'
                ? 'bg-accent text-white dark:text-zinc-950'
                : 'border border-line bg-surface text-muted hover:border-accent/45 hover:text-ink'
            }`}
          >
            All
          </button>
          {data.skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedId(cat.id);
                if (!expandedIds.includes(cat.id)) {
                  setExpandedIds((prev) => [...prev, cat.id]);
                }
              }}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition sm:min-h-0 sm:py-1.5 ${
                selectedId === cat.id
                  ? 'bg-accent text-white dark:text-zinc-950'
                  : 'border border-line bg-surface text-muted hover:border-accent/45 hover:text-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid gap-3.5 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat) => {
            const mobileExpanded = selectedId !== 'all' || expandedIds.includes(cat.id);
            return (
              <SpotlightCard key={cat.id} className="p-4 sm:p-6">
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-expanded={mobileExpanded}
                  className="flex min-h-[48px] w-full items-start justify-between gap-3 text-left md:pointer-events-none md:min-h-0"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{cat.description}</p>
                  </div>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted md:hidden">
                    {cat.skills.length}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileExpanded ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`mt-4 space-y-2.5 sm:mt-5 md:block ${
                    mobileExpanded ? 'block' : 'hidden'
                  }`}
                >
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5"
                    >
                      <p className="break-words text-xs font-semibold text-ink sm:text-[13px]">
                        {skill.name}
                      </p>
                      {skill.appliedIn && (
                        <p className="mt-0.5 break-words font-mono text-[11px] leading-snug text-muted sm:text-[10px]">
                          {skill.appliedIn}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
