import React, { useRef, useState } from 'react';
import { Check, Copy, Download, Upload } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { PortfolioData } from '../../types/portfolio';
import { downloadJsonFile } from '../../utils/formatters';

export const JsonSyncTab: React.FC = () => {
  const { data, updateData, showToast } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      showToast('Copied portfolioData.json');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Clipboard blocked — download file instead', 'error');
    }
  };

  const handleDownload = () => {
    downloadJsonFile('portfolioData.json', data);
    showToast('Downloaded portfolioData.json');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioData;
        if (!parsed.profile || !Array.isArray(parsed.projects)) {
          throw new Error('Invalid format');
        }
        updateData(parsed);
        showToast('Imported portfolioData.json');
      } catch {
        showToast('Invalid JSON structure', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs leading-relaxed text-muted">
        <p className="font-semibold text-ink">Sync edits permanently to GitHub:</p>
        <ol className="mt-2 list-decimal space-y-1 pl-4">
          <li>Make edits in Studio for instant local preview.</li>
          <li>Download or copy the generated JSON below.</li>
          <li>
            Replace <code className="text-accent">public/data/portfolioData.json</code> in GitHub.
          </li>
          <li>GitHub Actions rebuilds and publishes automatically.</li>
        </ol>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-accent py-2.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated py-2.5 text-xs font-medium text-ink hover:border-accent/45"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy JSON'}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/json"
        onChange={handleImport}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-canvas py-2.5 text-xs font-medium text-muted hover:border-accent/45 hover:text-ink"
      >
        <Upload className="h-3.5 w-3.5" />
        Import portfolioData.json
      </button>

      <pre className="max-h-60 overflow-auto rounded-xl border border-line bg-canvas p-3 font-mono text-[10px] text-muted">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};
