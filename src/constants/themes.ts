import type { AccentPreset } from '../types/portfolio';

export interface AccentOption {
  id: AccentPreset;
  label: string;
  swatch: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  { id: 'emerald', label: 'Emerald', swatch: '#10b981' },
  { id: 'cyan', label: 'Cyan', swatch: '#06b6d4' },
  { id: 'amber', label: 'Amber', swatch: '#f59e0b' },
  { id: 'rose', label: 'Rose', swatch: '#f43f5e' },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  CSS: '#a855f7',
  HTML: '#f97316',
  Python: '#38bdf8',
  C: '#71717a',
  'C#': '#22c55e',
  Java: '#d97706',
};
