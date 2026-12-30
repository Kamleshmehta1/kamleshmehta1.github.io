import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import {
  CAREER_STATUS_OPTIONS,
  EMPLOYMENT_TYPE_OPTIONS,
  getCareerAvailability,
  getStatusMeta,
  SUGGESTED_ROLES,
  WORK_MODE_OPTIONS,
} from '../../constants/availability';
import { usePortfolio } from '../../context/PortfolioContext';
import type { CareerAvailability, CareerStatus, EmploymentType, WorkMode } from '../../types/portfolio';
import { CareerAvailabilityCard } from '../sections/CareerAvailabilityCard';

export const CareerAvailabilitySection: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const availability = getCareerAvailability(data.profile);
  const [roleDraft, setRoleDraft] = useState('');
  const [locationsText, setLocationsText] = useState(availability.preferredLocations.join(', '));

  const patchAvailability = (patch: Partial<CareerAvailability>) => {
    const today = new Date().toISOString().slice(0, 10);
    updateData((prev) => {
      const current = getCareerAvailability(prev.profile);
      const next: CareerAvailability = {
        ...current,
        ...patch,
        updatedAt: today,
      };
      const meta = getStatusMeta(next.status);
      return {
        ...prev,
        profile: {
          ...prev.profile,
          isAvailable: next.status !== 'not_looking' && next.visible,
          availabilityText: meta.label,
          availability: next,
        },
      };
    });
  };

  const handleStatusChange = (status: CareerStatus) => {
    const meta = getStatusMeta(status);
    patchAvailability({ status, description: meta.defaultDescription });
  };

  const toggleRole = (role: string) => {
    const exists = availability.preferredRoles.includes(role);
    const next = exists
      ? availability.preferredRoles.filter((item) => item !== role)
      : [...availability.preferredRoles, role];
    patchAvailability({ preferredRoles: next });
  };

  const addCustomRole = () => {
    const trimmed = roleDraft.trim();
    if (!trimmed) return;
    if (!availability.preferredRoles.includes(trimmed)) {
      patchAvailability({ preferredRoles: [...availability.preferredRoles, trimmed] });
    }
    setRoleDraft('');
  };

  const toggleEmployment = (type: EmploymentType) => {
    const exists = availability.employmentTypes.includes(type);
    const next = exists
      ? availability.employmentTypes.filter((item) => item !== type)
      : [...availability.employmentTypes, type];
    patchAvailability({ employmentTypes: next });
  };

  const toggleWorkMode = (mode: WorkMode) => {
    const exists = availability.workModes.includes(mode);
    const next = exists
      ? availability.workModes.filter((item) => item !== mode)
      : [...availability.workModes, mode];
    patchAvailability({ workModes: next });
  };

  const handleLocationsChange = (value: string) => {
    setLocationsText(value);
    const list = value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    patchAvailability({ preferredLocations: list });
  };

  const allRoleChoices = Array.from(new Set([...SUGGESTED_ROLES, ...availability.preferredRoles]));

  return (
    <div className="space-y-4 rounded-2xl border border-line bg-canvas p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-sm font-bold text-ink">Career Availability</h3>
          <p className="text-[11px] text-muted">
            Updates hero status indicator and public availability card.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-ink">
          <span>Visible</span>
          <input
            type="checkbox"
            checked={availability.visible}
            onChange={(e) => patchAvailability({ visible: e.target.checked })}
            className="h-4 w-4 accent-emerald-500"
          />
        </label>
      </div>

      <div className="grid gap-2">
        {CAREER_STATUS_OPTIONS.map((opt) => {
          const active = availability.status === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleStatusChange(opt.id)}
              aria-pressed={active}
              className={`rounded-xl border p-3 text-left transition ${
                active ? 'border-accent bg-accent/10' : 'border-line bg-surface hover:border-accent/40'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${opt.dotClass}`} />
                <span className="text-xs font-semibold text-ink">{opt.label}</span>
              </div>
              <p className="mt-0.5 pl-4 text-[11px] leading-snug text-muted">{opt.adminHint}</p>
            </button>
          );
        })}
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          Preferred Roles
        </p>
        <div className="flex flex-wrap gap-1.5">
          {allRoleChoices.map((role) => {
            const selected = availability.preferredRoles.includes(role);
            return (
              <button
                key={role}
                type="button"
                onClick={() => toggleRole(role)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] transition ${
                  selected
                    ? 'border-accent/50 bg-accent/15 text-accent'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {role}
                {selected && !SUGGESTED_ROLES.includes(role) && <X className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={roleDraft}
            onChange={(e) => setRoleDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCustomRole();
              }
            }}
            placeholder="Add custom role"
            className="flex-1 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={addCustomRole}
            className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent/45"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          Employment Type
        </p>
        <div className="flex flex-wrap gap-1.5">
          {EMPLOYMENT_TYPE_OPTIONS.map((type) => {
            const selected = availability.employmentTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleEmployment(type)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                  selected
                    ? 'border-accent/50 bg-accent/15 text-accent'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          Work Mode
        </p>
        <div className="flex flex-wrap gap-1.5">
          {WORK_MODE_OPTIONS.map((mode) => {
            const selected = availability.workModes.includes(mode);
            return (
              <button
                key={mode}
                type="button"
                onClick={() => toggleWorkMode(mode)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                  selected
                    ? 'border-accent/50 bg-accent/15 text-accent'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Preferred Locations (comma-separated)
        </label>
        <input
          type="text"
          value={locationsText}
          onChange={(e) => handleLocationsChange(e.target.value)}
          placeholder="India, Remote"
          className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Short Availability Description
        </label>
        <textarea
          rows={3}
          value={availability.description}
          onChange={(e) => patchAvailability({ description: e.target.value })}
          className="w-full min-h-[84px] resize-y rounded-xl border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink focus:border-accent/60 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Recruiter Note (Optional)
        </label>
        <textarea
          rows={2}
          value={availability.recruiterNote}
          onChange={(e) => patchAvailability({ recruiterNote: e.target.value })}
          placeholder="e.g., Notice period or preferred outreach context"
          className="w-full min-h-[68px] resize-y rounded-xl border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
        />
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          Live Preview
        </p>
        <CareerAvailabilityCard compactPreview />
      </div>
    </div>
  );
};
