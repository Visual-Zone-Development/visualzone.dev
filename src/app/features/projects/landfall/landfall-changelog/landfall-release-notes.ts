import { ReleaseNote } from '../../../../shared/models/release-note.model';

/** Landfall's player-facing updates by month, newest first. Landfall ships continuously, so it has no version numbers. */
export const LANDFALL_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: 'December 2026',
    date: '2026-12-10',
    added: [
      'Landfall on Android TV and Google TV: play a whole game with the remote or a controller, trades and discards included.',
      'Send feedback from every platform, from the game and results pages.',
      'A list of your signed-in devices, with sign out per device or everywhere else.',
      'Cities & Knights knight moves, the merchant and barbarian attacks get their own game log, recap and announcer lines.',
      'One console-style Game menu on handhelds, and controller hints that match the buttons on your pad.',
    ],
    changed: [
      'A calmer board: slimmer coasts, ships along their edges, smaller icons and quieter ports.',
      'Seats on a TV are readable from the sofa.',
      'The screen stays on during a game or lobby, and catches up after your device sleeps.',
      'Reach a TV through the Android TV app or its browser instead of Google Cast.',
    ],
    fixed: [
      'An abandoned game now says so on the game and lobby screens instead of leaving a frozen board.',
      'The iOS app opens on iOS 27.',
    ],
  },
  {
    version: 'November 2026',
    date: '2026-11-29',
    added: [
      'Cities & Knights is out of beta, for up to six players, with knights, city improvements, commodities, the barbarians and the Trade cards.',
      'The Shared screen runs from the Google TV app, and phones with the Landfall app get their hand there.',
      'Sign in on a TV by approving a code on your phone.',
      'A results podium that shows where every player\'s points came from.',
    ],
    changed: [
      'Pick who to steal from beside the board, with their card counts.',
      'Your cards show whole in the bottom bar, and resources are listed in one order on every screen.',
      'The game log\'s dice rolls are easier to read, and the results page has one row of actions.',
    ],
  },
];
