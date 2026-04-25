/** Shared display helpers for `Recording` payloads from the Nest API. */

export function formatRecordingListWhen(iso: string | Date | undefined | null): string {
  if (iso == null) return '—';
  const d = typeof iso === 'string' || typeof iso === 'number' ? new Date(iso) : iso;
  if (Number.isNaN(d.getTime())) return '—';
  const date = d.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const time = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  return `${date} | ${time}`;
}

export function formatRecordingTimeLabel(iso: string | Date | undefined | null): string {
  if (iso == null) return '';
  const d = typeof iso === 'string' || typeof iso === 'number' ? new Date(iso) : iso;
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

export function highlightCountFromRecording(s: { recordingHighlights?: unknown[] } | null | undefined): number {
  return Array.isArray(s?.recordingHighlights) ? s.recordingHighlights.length : 0;
}

export function sportLabelFromTurf(
  supported: string[] | undefined | null,
  fallback = 'Pickleball',
): string {
  if (!supported?.length) return fallback;
  const raw = String(supported[0]);
  if (raw === 'Paddle') return 'Padel';
  return raw;
}
