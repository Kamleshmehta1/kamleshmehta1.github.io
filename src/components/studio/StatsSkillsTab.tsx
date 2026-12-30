import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const StatsSkillsTab: React.FC = () => {
  const { data, updateData } = usePortfolio();

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Hero Metrics</p>
        {data.stats.map((stat, idx) => (
          <div key={stat.id} className="space-y-2 rounded-xl border border-line bg-canvas p-3">
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={stat.value}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    stats: prev.stats.map((item, i) =>
                      i === idx ? { ...item, value: e.target.value } : item
                    ),
                  }))
                }
                className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs font-bold text-accent"
              />
              <input
                type="text"
                value={stat.label}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    stats: prev.stats.map((item, i) =>
                      i === idx ? { ...item, label: e.target.value } : item
                    ),
                  }))
                }
                className="col-span-2 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-ink"
              />
            </div>
            <input
              type="text"
              value={stat.detail}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  stats: prev.stats.map((item, i) =>
                    i === idx ? { ...item, detail: e.target.value } : item
                  ),
                }))
              }
              className="w-full rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] text-muted"
            />
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Skill Levels</p>
        {data.skillCategories.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-line bg-canvas p-3">
            <p className="mb-2 font-display text-xs font-bold text-accent">{cat.name}</p>
            <div className="space-y-2">
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-ink">{skill.name}</span>
                    <span className="font-mono text-accent">{skill.level}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={100}
                    value={skill.level}
                    onChange={(e) => {
                      const level = Number(e.target.value);
                      updateData((prev) => ({
                        ...prev,
                        skillCategories: prev.skillCategories.map((c) =>
                          c.id !== cat.id
                            ? c
                            : {
                                ...c,
                                skills: c.skills.map((s) =>
                                  s.name === skill.name ? { ...s, level } : s
                                ),
                              }
                        ),
                      }));
                    }}
                    className="mt-1 w-full accent-emerald-500"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
