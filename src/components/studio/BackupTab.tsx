import React, { useRef, useState } from 'react';
import { Check, Copy, Download, Upload } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { PortfolioData } from '../../types/portfolio';
import { downloadJsonFile } from '../../utils/formatters';

function isValidBackup(value: unknown): value is PortfolioData {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<PortfolioData>;
  return Boolean(
    candidate.profile &&
      typeof candidate.profile.name === 'string' &&
      Array.isArray(candidate.projects) &&
      Array.isArray(candidate.experience) &&
      Array.isArray(candidate.skillCategories) &&
      Array.isArray(candidate.stats) &&
      Array.isArray(candidate.education)
  );
}

export const BackupTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      showToast('Backup JSON copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Clipboard blocked — download backup instead.', 'error');
    }
  };

  const handleDownload = () => {
    downloadJsonFile('portfolio-backup.json', data);
    showToast('Backup downloaded.');
  };

  const handleRestore = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        if (!isValidBackup(parsed)) {
          throw new Error('Invalid backup structure');
        }
        const confirmed = window.confirm(
          'Replace current draft content with this backup file?'
        );
        if (!confirmed) return;
        updateData(parsed);
        showToast('Backup restored locally. Click Save Changes to persist.');
      } catch {
        showToast('Invalid backup file.', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs leading-relaxed text-muted">
        <p className="font-semibold text-ink">Backup &amp; Restore</p>
        <p className="mt-1.5">
          Download a backup copy of your portfolio content, copy it to clipboard, or restore from an exported backup file. After restoring, click <strong className="text-ink">Save Changes</strong> to publish.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-accent py-2.5 text-xs font-semibold text-white hover:brightness-110 dark:text-zinc-950"
        >
          <Download className="h-3.5 w-3.5" />
          Download Backup
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated py-2.5 text-xs font-medium text-ink hover:border-accent/45"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy Backup JSON'}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/json"
        onChange={handleRestore}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-canvas py-2.5 text-xs font-medium text-muted hover:border-accent/45 hover:text-ink"
      >
        <Upload className="h-3.5 w-3.5" />
        Restore Backup
      </button>

      <pre className="max-h-56 overflow-auto rounded-xl border border-line bg-canvas p-3 font-mono text-[10px] text-muted">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};
