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
            description="Every technology mapped directly to real enterprise systems, SDKs, or full-stack APIs."
            action={
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedId('all')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedId === 'all'
                      ? 'bg-accent text-white'
                      : 'border border-line bg-surface text-muted hover:text-ink'
                  }`}
                >
                  All
                </button>
                {data.skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      selectedId === cat.id
                        ? 'bg-accent text-white'
                        : 'border border-line bg-surface text-muted hover:text-ink'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat) => (
            <SpotlightCard key={cat.id} className="p-6">
              <h3 className="font-display text-lg font-bold text-ink">{cat.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{cat.description}</p>

              <div className="mt-5 space-y-3.5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">{skill.name}</span>
                      <span className="font-mono text-[10px] text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-elevated">
                      <div
                        className="h-full rounded-full bg-accent transition-[width] duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-muted">{skill.appliedIn}</p>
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
