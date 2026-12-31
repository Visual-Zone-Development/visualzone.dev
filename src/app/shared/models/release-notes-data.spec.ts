import { ReleaseItem, ReleaseNote } from './release-note.model';
import { GITFLEX_RELEASE_NOTES } from '../../features/projects/gitflex/gitflex-changelog/gitflex-release-notes';
import { CONTEXT_RECALL_RELEASE_NOTES } from '../../features/projects/context-recall/context-recall-changelog/context-recall-release-notes';
import { PROMPTMD_RELEASE_NOTES } from '../../features/projects/promptmd/promptmd-changelog/promptmd-release-notes';
import { PUSHPLAY_RELEASE_NOTES } from '../../features/projects/pushplay/pushplay-changelog/pushplay-release-notes';
import { FULLPRESS_RELEASE_NOTES } from '../../features/projects/fullpress/fullpress-changelog/fullpress-release-notes';
import { LANDFALL_RELEASE_NOTES } from '../../features/projects/landfall/landfall-changelog/landfall-release-notes';

// These files are edited by hand and by the portfolio-sync skill, so the shape is checked here.
const ALL: Record<string, ReleaseNote[]> = {
  gitflex: GITFLEX_RELEASE_NOTES,
  'context-recall': CONTEXT_RECALL_RELEASE_NOTES,
  promptmd: PROMPTMD_RELEASE_NOTES,
  pushplay: PUSHPLAY_RELEASE_NOTES,
  landfall: LANDFALL_RELEASE_NOTES,
  fullpress: FULLPRESS_RELEASE_NOTES,
};

const textOf = (i: ReleaseItem) => (typeof i === 'string' ? i : i.text);

describe.each(Object.entries(ALL))('%s release notes', (_, notes) => {
  it('has at least one release', () => {
    expect(notes.length).toBeGreaterThan(0);
  });

  it('dates every release as a real YYYY-MM-DD date, newest first', () => {
    for (const n of notes) {
      expect(n.date, n.version).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(n.date)), n.version).toBe(false);
    }
    const dates = notes.map(n => n.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('names each release once and gives each at least one non-empty line', () => {
    const versions = notes.map(n => n.version);
    expect(new Set(versions).size).toBe(versions.length);
    for (const n of notes) {
      const items = [...(n.added ?? []), ...(n.changed ?? []), ...(n.fixed ?? [])];
      expect(items.length, n.version).toBeGreaterThan(0);
      for (const i of items) expect(textOf(i).trim(), n.version).not.toBe('');
    }
  });
});
