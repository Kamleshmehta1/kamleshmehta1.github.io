import React from 'react';
import { ACCENT_OPTIONS } from '../../constants/themes';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ProfileData } from '../../types/portfolio';

export const ProfileTab: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const { profile } = data;

  const setField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    updateData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [key]: value },
    }));
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          Accent Theme
        </p>
        <div className="grid grid-cols-4 gap-2">
          {ACCENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setField('accentPreset', opt.id)}
              className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-[10px] transition ${
                profile.accentPreset === opt.id
                  ? 'border-accent bg-accent/15 text-ink'
                  : 'border-line bg-canvas text-muted hover:text-ink'
              }`}
            >
              <span className="h-4 w-4 rounded-full" style={{ backgroundColor: opt.swatch }} />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <TextField label="Name" value={profile.name} onChange={(v) => setField('name', v)} />
      <TextField label="Role" value={profile.role} onChange={(v) => setField('role', v)} />
      <TextField
        label="Availability Badge"
        value={profile.availabilityText}
        onChange={(v) => setField('availabilityText', v)}
      />

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
          Summary
        </label>
        <textarea
          rows={3}
          value={profile.summary}
          onChange={(e) => setField('summary', e.target.value)}
          className="w-full resize-none rounded-xl border border-line bg-canvas px-3 py-2 text-xs leading-relaxed text-ink focus:border-accent/60 focus:outline-none"
        />
      </div>

      <TextField label="Email" value={profile.email} onChange={(v) => setField('email', v)} />
      <TextField
        label="LeetCode URL"
        value={profile.leetcodeUrl}
        placeholder="https://leetcode.com/u/username/"
        onChange={(v) => setField('leetcodeUrl', v)}
      />
      <TextField
        label="Resume PDF URL"
        value={profile.resumePdfUrl}
        placeholder="Blank uses built-in print resume"
        onChange={(v) => setField('resumePdfUrl', v)}
      />
      <TextField
        label="Backend API URL (MERN)"
        value={profile.apiBaseUrl}
        placeholder="https://kamlesh-portfolio-api.onrender.com"
        onChange={(v) => setField('apiBaseUrl', v)}
      />
      <TextField
        label="Formspree Endpoint"
        value={profile.formspreeEndpoint}
        placeholder="https://formspree.io/f/..."
        onChange={(v) => setField('formspreeEndpoint', v)}
      />
      <TextField
        label="GitHub Username"
        value={profile.githubUsername}
        onChange={(v) => setField('githubUsername', v)}
      />

      <ToggleRow
        label="Show phone number publicly"
        checked={profile.showPhone}
        onChange={(checked) => setField('showPhone', checked)}
      />
      <ToggleRow
        label="Show availability badge"
        checked={profile.isAvailable}
        onChange={(checked) => setField('isAvailable', checked)}
      />
    </div>
  );
};

interface TextFieldProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const TextField: React.FC<TextFieldProps> = ({ label, value, placeholder, onChange }) => (
  <div>
    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
      {label}
    </label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
    />
  </div>
);

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ label, checked, onChange }) => (
  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-xs text-ink">
    <span>{label}</span>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-4 w-4 accent-emerald-500"
    />
  </label>
);
