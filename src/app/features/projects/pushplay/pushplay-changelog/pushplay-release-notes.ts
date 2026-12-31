import { ReleaseNote } from '../../../../shared/models/release-note.model';

/**
 * The launcher's release notes, newest first, from the builds in
 * Visual-Zone-Development/pushplay-releases. Builds that shipped together are grouped.
 * Only what reaches the released launcher goes here: the phone and TV apps are still coming soon.
 */
export const PUSHPLAY_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: 'v0.4.70 – v0.4.72',
    date: '2026-12-31',
    changed: [
      'A simpler Home in the Library: the banner, Recent games, then your games, with collections as views instead of shelves of their own.',
      'Choosing a view or filter changes only the games, so the banner and Recent games stay put.',
      'The banner\'s main button opens the game\'s page, where its updates are, with Play at the far end.',
      'Recent games lists only the games played on this device.',
      'A new highlight for the selected entry in the Library list.',
    ],
    fixed: [
      'Quitting a game in Gaming Mode always lands back in PushPlay, not in Steam\'s library.',
      'An update waiting for a restart is replaced when a newer one comes out, so you go straight to the latest.',
    ],
  },
  {
    version: 'v0.4.69',
    date: '2026-12-28',
    added: ['Games with their own server keep their online rooms up, and the relay carries players through to them.'],
    fixed: ['Check for updates no longer gets stuck on "Checking…".'],
  },
  {
    version: 'v0.4.64 – v0.4.68',
    date: '2026-12-21',
    added: [
      'Steam artwork for games added to Steam, and sharing a game straight from GitHub.',
      'Game pages recommend the devices a game plays best on.',
    ],
    changed: [
      'Add game now lives in Manage, with folding groups, and the phone remote comes first in Settings.',
      'Smoother controller navigation on the Steam Deck and PC, and focus returns where you left it.',
    ],
    fixed: ['A search box never takes focus unless you go there.'],
  },
  {
    version: 'v0.4.60 – v0.4.63',
    date: '2026-12-19',
    added: [
      'A redesigned Library and Discover: shelves of covers, a storefront for new games and a Featured card you can swipe.',
      'Manage, a tab of its own beside Library and Discover.',
      '"Buy us a coffee" in Settings › About.',
    ],
    changed: [
      'Game pages take a store layout, with updates right under Play.',
      'A game with several versions shows once in the Library, with its builds on its page.',
      'On PC, the Library list is a panel of its own, as in Steam.',
    ],
  },
  {
    version: 'v0.4.53 – v0.4.59',
    date: '2026-12-09',
    added: [
      'Game pages with screenshots, a gameplay clip, How to play, What\'s new and More like this.',
      'Games can say what changed in each version, in their own words.',
      'A list beside the Library and Discover to browse by players, inputs and genre.',
      'Games that use the camera can ask for it once you allow it.',
      'Roll back and Check for updates for Discover games.',
    ],
    changed: ['Check for updates turns into Update once one is found.'],
    fixed: [
      'A web game resumes after every controller disconnects.',
      'A renamed repo is followed instead of adding its games again.',
    ],
  },
  {
    version: 'v0.4.46 – v0.4.52',
    date: '2026-11-30',
    added: [
      'Use your phone as a remote for PushPlay, with no code to type.',
      'A Continue banner for the game you last played, and a Discover hero with picks.',
      'Game pages tinted from their art, with time played, and a Most played order.',
      'Start + Select gets you out of a game that has frozen.',
      '"The game stopped", with Restart and Quit, when a game crashes.',
    ],
    changed: [
      'Button prompts show the labels on your own controller.',
      'Screens arrive with a short motion, focus glows, and A squishes what it presses.',
    ],
  },
];
