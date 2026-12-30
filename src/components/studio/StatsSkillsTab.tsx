import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const StatsSkillsTab: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const [newSkillByCat, setNewSkillByCat] = useState<Record<string, string>>({});
  const [newAppliedByCat, setNewAppliedByCat] = useState<Record<string, string>>({});
  const [confirmSkillKey, setConfirmSkillKey] = useState<string | null>(null);

  const moveStat = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.stats.length) return;
    updateData((prev) => {
      const list = [...prev.stats];
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, stats: list };
    });
  };

  const addSkill = (catId: string) => {
    const name = (newSkillByCat[catId] || '').trim();
    if (!name) return;
    const appliedIn = (newAppliedByCat[catId] || '').trim();
    updateData((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) =>
        cat.id !== catId ? cat : { ...cat, skills: [...cat.skills, { name, appliedIn }] }
      ),
    }));
    setNewSkillByCat((prev) => ({ ...prev, [catId]: '' }));
    setNewAppliedByCat((prev) => ({ ...prev, [catId]: '' }));
  };

  const moveSkill = (catId: string, index: number, direction: -1 | 1) => {
    updateData((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) => {
        if (cat.id !== catId) return cat;
        const target = index + direction;
        if (target < 0 || target >= cat.skills.length) return cat;
        const list = [...cat.skills];
        [list[index], list[target]] = [list[target], list[index]];
        return { ...cat, skills: list };
      }),
    }));
  };

  const deleteSkill = (catId: string, skillName: string) => {
    const key = `${catId}:${skillName}`;
    if (confirmSkillKey !== key) {
      setConfirmSkillKey(key);
      return;
    }
    updateData((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) =>
        cat.id !== catId
          ? cat
          : { ...cat, skills: cat.skills.filter((s) => s.name !== skillName) }
      ),
    }));
    setConfirmSkillKey(null);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Hero Statistics</p>
        {data.stats.map((stat, idx) => (
          <div key={stat.id} className="space-y-2 rounded-xl border border-line bg-canvas p-3">
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={stat.value}
                onChange={(e) => {
                  const value = e.target.value;
                  updateData((prev) => ({
                    ...prev,
                    profile:
                      stat.id === 'dsa' ? { ...prev.profile, leetcodeSolved: value } : prev.profile,
                    stats: prev.stats.map((item, i) => (i === idx ? { ...item, value } : item)),
                  }));
                }}
                className="w-16 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-xs font-bold text-accent"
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
                className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-ink"
              />
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveStat(idx, -1)}
                aria-label="Move stat up"
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                disabled={idx === data.stats.length - 1}
                onClick={() => moveStat(idx, 1)}
                aria-label="Move stat down"
                className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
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
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Skills &amp; Categories
        </p>
        {data.skillCategories.map((cat) => (
          <div key={cat.id} className="space-y-2 rounded-xl border border-line bg-canvas p-3">
            <input
              type="text"
              value={cat.name}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  skillCategories: prev.skillCategories.map((c) =>
                    c.id === cat.id ? { ...c, name: e.target.value } : c
                  ),
                }))
              }
              className="w-full rounded-lg border border-line bg-surface px-2.5 py-1 font-display text-xs font-bold text-accent"
            />
            <div className="space-y-1.5">
              {cat.skills.map((skill, sIdx) => {
                const delKey = `${cat.id}:${skill.name}`;
                return (
                  <div
                    key={delKey}
                    className="flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-ink">{skill.name}</p>
                      <p className="truncate font-mono text-[9px] text-muted">{skill.appliedIn}</p>
                    </div>
                    <button
                      type="button"
                      disabled={sIdx === 0}
                      onClick={() => moveSkill(cat.id, sIdx, -1)}
                      aria-label="Move skill up"
                      className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={sIdx === cat.skills.length - 1}
                      onClick={() => moveSkill(cat.id, sIdx, 1)}
                      aria-label="Move skill down"
                      className="flex h-6 w-6 items-center justify-center rounded text-muted hover:text-ink disabled:opacity-30"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSkill(cat.id, skill.name)}
                      className={`flex h-6 items-center justify-center rounded px-1.5 font-mono text-[9px] ${
                        confirmSkillKey === delKey
                          ? 'bg-rose-500/20 text-rose-500'
                          : 'text-muted hover:text-rose-500'
                      }`}
                    >
                      {confirmSkillKey === delKey ? 'Confirm?' : <Trash2 className="h-3 w-3" />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-1.5 pt-1">
              <input
                type="text"
                value={newSkillByCat[cat.id] || ''}
                onChange={(e) =>
                  setNewSkillByCat((prev) => ({ ...prev, [cat.id]: e.target.value }))
                }
                placeholder="New skill name"
                className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] text-ink"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newAppliedByCat[cat.id] || ''}
                  onChange={(e) =>
                    setNewAppliedByCat((prev) => ({ ...prev, [cat.id]: e.target.value }))
                  }
                  placeholder="Where applied (optional)"
                  className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] text-ink"
                />
                <button
                  type="button"
                  onClick={() => addSkill(cat.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-white dark:text-zinc-950"
                >
                  <Plus className="h-3 w-3" />
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
