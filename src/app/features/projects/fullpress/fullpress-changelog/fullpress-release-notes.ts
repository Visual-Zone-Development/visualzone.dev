import { ReleaseNote } from '../../../../shared/models/release-note.model';

/** FullPress's reader-facing updates by month, newest first. FullPress ships continuously, so it has no version numbers. */
export const FULLPRESS_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: 'December 2026',
    date: '2026-12-25',
    added: [
      'When a season ends, a recap of the title game.',
      'The weekly recap covers every game and names the biggest win and the closest finish.',
      'Send feedback and hear back when it\'s answered.',
    ],
    fixed: [
      'Sleeper trades keep the draft picks that changed hands.',
      'Recap results name the winner, with points to two decimals.',
    ],
  },
  {
    version: 'November 2026',
    date: '2026-11-08',
    fixed: ['Stories tell each matchup\'s score from each team\'s own side, so they never mix up who scored what.'],
  },
  {
    version: 'October 2026',
    date: '2026-10-27',
    added: [
      'Season Awards: once you confirm the champion, the season\'s awards story files straight away.',
      'Yahoo leagues, in beta.',
      'Plans and pricing, including a Recaps plan.',
    ],
    changed: ['The daily update\'s cover is redesigned as a box score.'],
    fixed: [
      'The daily update no longer stops after the first league files, and skips a day when no starter played overnight.',
      'Basketball matchups count games played and left, and record lineup locks.',
      'Fantrax leagues read the live scoring period correctly.',
    ],
  },
];
