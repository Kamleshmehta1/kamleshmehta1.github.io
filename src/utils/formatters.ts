export function prettifyRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function isNoiseRepo(name: string, hiddenList: string[]): boolean {
  const lower = name.toLowerCase();
  if (hiddenList.some((item) => item.toLowerCase() === lower)) return true;
  if (/^\d+$/.test(name)) return true;
  return name.length <= 3 && !['lds', 'sfi', 'dsa'].includes(lower);
}

export function formatShortDate(iso: string): string {
  return iso.slice(0, 7);
}

export function downloadJsonFile(filename: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
