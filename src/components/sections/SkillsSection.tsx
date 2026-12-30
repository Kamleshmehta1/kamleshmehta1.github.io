import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export const SkillsSection: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedId, setSelectedId] = useState('all');

  const categories =
    selectedId === 'all'
      ? data.skillCategories
      : data.skillCategories.filter((item) => item.id === selectedId);

  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Production stack &"
            accentWord="tooling"
            description="Every technology mapped to real enterprise applications, internal libraries, or full-stack work."
          />
        </Reveal>

        <div className="mb-7 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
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
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                selectedId === cat.id
                  ? 'bg-accent text-white dark:text-zinc-950'
                  : 'border border-line bg-surface text-muted hover:border-accent/45 hover:text-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat) => (
            <SpotlightCard key={cat.id} className="p-6">
              <h3 className="font-display text-lg font-bold text-ink">{cat.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{cat.description}</p>

              <div className="mt-5 space-y-2.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-ink">{skill.name}</p>
                    {skill.appliedIn && (
                      <p className="mt-0.5 font-mono text-[10px] leading-snug text-muted">
                        {skill.appliedIn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
