/**
 * One line of a release. Plain text, with two marks: **Label:** for a bold lead-in and
 * `code` for code. An entry can carry sub-points in `details`.
 */
export type ReleaseItem = string | { text: string; details: string[] };

/** One release in a product's changelog. Newest first in every list. */
export interface ReleaseNote {
  /** What the release is called, e.g. "v0.4.70" or "December 2026". */
  version: string;
  /** ISO date (YYYY-MM-DD) the release shipped. */
  date: string;
  added?: ReleaseItem[];
  changed?: ReleaseItem[];
  fixed?: ReleaseItem[];
}
