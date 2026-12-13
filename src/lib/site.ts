import settingsJson from '../content/settings.json';
import leadershipJson from '../content/leadership.json';

export interface Settings {
  siteName: string;
  shortName: string;
  tagline?: string;
  associationName?: string;
  email?: string;
  mailingAddress?: string;
  dues?: { amount?: string; deadline?: string; zelleEmail?: string; note?: string };
  alert?: { show?: boolean; message?: string; linkText?: string; link?: string };
  boardDriveUrl?: string;
}

export interface Leader {
  role: string;
  name?: string;
}

export const settings = settingsJson as Settings;
export const leadership = ((leadershipJson as { members?: Leader[] }).members ?? []) as Leader[];

export const CMS_URL = 'https://app.pagescms.org/github/Henson-Valley-ACC/website/main';

/** Route names that are built into the site; a page with one of these slugs would be hidden. */
export const RESERVED_SLUGS = ['news', 'events', 'newsletters', 'documents', 'board', '404'];

const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turn a site path ("/news/", "/files/form.pdf") into a URL that works under the base path. */
export function url(path?: string): string {
  if (!path) return basePrefix + '/';
  if (/^([a-z]+:|\/\/|#)/i.test(path)) return path;
  const clean = path.startsWith('/') ? path : '/' + path;
  if (basePrefix && (clean === basePrefix || clean.startsWith(basePrefix + '/'))) return clean;
  return basePrefix + clean;
}

/** Dates come from the CMS as calendar days, so format them in UTC to avoid shifting a day. */
export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return date.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  });
}

/** Today's date as YYYY-MM-DD in Fort Washington's time zone. */
export function todayKey(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
}

export function dateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** File name and type label for a download link, e.g. "PDF". */
export function fileType(path: string): string {
  const ext = path.split('?')[0].split('.').pop() ?? '';
  return ext.toUpperCase();
}
