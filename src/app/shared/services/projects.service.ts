import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { GITFLEX_RELEASE_NOTES } from '../../features/projects/gitflex/gitflex-changelog/gitflex-release-notes';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  /** In the order the home page shows them: what we most want people to see first, retired work last. */
  readonly projects: Project[] = [
    {
      id: 'gitflex',
      title: 'GitFlex',
      tagline: 'Supercharge your GitHub workflow',
      description:
        'A browser extension with smarter pull-request views, comment tools, a global issue creator, and multi-account support.',
      icon: 'assets/images/gitflex/gitflex-icon.png',
      tags: ['GitHub', 'Free', 'Extension'],
      categories: ['Developer Tools', 'Productivity'],
      badges: [
        { label: 'Featured Extension', type: 'featured', title: 'Featured on the Chrome Web Store' },
        { label: 'Trusted Publisher', type: 'trusted', title: 'Trusted Publisher on the Chrome Web Store' },
      ],
      links: [
        {
          label: 'Download Extension',
          url: 'https://chromewebstore.google.com/detail/gitflex-ux-enhancements-f/mchhhlkgpmiinbnonjpeillinmgaoein',
          primary: true,
        },
      ],
      hasChangelog: true,
      hasFeatures: true,
      route: '/projects/gitflex',
      status: 'live',
      statusLabel: `${GITFLEX_RELEASE_NOTES[0].version} · LIVE`,
      cardCta: 'Download extension →',
    },
    {
      id: 'pushplay',
      title: 'PushPlay',
      tagline: 'Push code. Press play.',
      description:
        'Your games on every screen: Steam Deck, Windows, Mac and Linux, with a phone and tablet app on the way. Add games from GitHub, a folder or a website, and they update on their own when you push.',
      icon: 'assets/images/pushplay/pushplay-icon.png',
      tags: ['Steam Deck', 'Desktop', 'Mobile'],
      categories: ['Developer Tools', 'Games & Play'],
      badges: [],
      links: [
        { label: 'Visit PushPlay', url: 'https://pushplay.gg', primary: true },
      ],
      hasChangelog: false,
      hasFeatures: false,
      route: '/projects/pushplay',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Learn more →',
    },
    {
      id: 'landfall',
      title: 'Landfall',
      tagline: 'Online Catan, taken seriously',
      description:
        'Leagues, tournaments, team play and stats for competitive Catan. Play in the browser, on the iOS and Android apps, on a Steam Deck, or with the board on the TV and your hand on your phone.',
      icon: 'assets/images/landfall-logo.png',
      tags: ['Catan', 'Mobile Apps', 'TV & Steam Deck'],
      categories: ['Games & Play'],
      badges: [],
      links: [
        { label: 'Visit Landfall', url: 'https://landfall.gg', primary: true },
      ],
      hasChangelog: false,
      hasFeatures: false,
      route: '/projects/landfall',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Learn more →',
    },
    {
      id: 'fullpress',
      title: 'FullPress',
      tagline: 'Your fantasy league, with a newsroom',
      description:
        'A living history of every fantasy season plus AI-written articles about your matchups and rivalries — making the league feel real.',
      icon: 'assets/images/fullpress-logo.png',
      tags: ['Fantasy', 'AI Articles', 'History'],
      categories: ['Games & Play'],
      badges: [],
      links: [
        { label: 'Visit FullPress', url: 'https://fullpress.app', primary: true },
      ],
      hasChangelog: false,
      hasFeatures: false,
      route: '/projects/fullpress',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Learn more →',
    },
    {
      id: 'promptmd',
      title: 'PromptMD',
      tagline: 'Markdown made simple for AI chats',
      description:
        'Adds a markdown toolbar and live preview to ChatGPT and Gemini, so your prompts come out perfectly formatted every time.',
      icon: 'assets/images/promptmd/promptmd-icon.png',
      tags: ['Markdown', 'Free', 'Extension'],
      categories: ['Productivity'],
      badges: [
        { label: 'Trusted Publisher', type: 'trusted', title: 'Trusted Publisher on the Chrome Web Store' },
      ],
      links: [
        {
          label: 'Install on Chrome',
          url: 'https://chromewebstore.google.com/detail/promptmd/cnacaeojcleglddehgcgddcejmpleada',
          primary: true,
        },
      ],
      hasChangelog: true,
      hasFeatures: false,
      route: '/projects/promptmd',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Install on Chrome →',
    },
    {
      id: 'context-recall',
      title: 'Context Recall',
      tagline: 'Never lose your place again',
      description:
        'A VS Code extension that saves workspace snapshots — open files, cursor positions, and Git branches — so you can switch tasks in seconds.',
      icon: 'assets/images/context-recall/context-recall-logo.png',
      tags: ['VS Code', 'Free', 'Git'],
      categories: ['Developer Tools', 'Productivity'],
      badges: [],
      links: [
        {
          label: 'Download Extension',
          url: 'https://marketplace.visualstudio.com/items?itemName=VisualZoneDevelopment.context-recall',
          primary: true,
        },
      ],
      hasChangelog: true,
      hasFeatures: false,
      route: '/projects/context-recall',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Install for VS Code →',
    },
    {
      id: 'gamepack',
      title: 'GamePack',
      tagline: 'Be social at a distance',
      description:
        'A free online party-game platform with built-in video chat. No sign-up — just share a room link and play together.',
      icon: 'assets/images/gamepack/gamepack-stacked-logo.png',
      heroIcon: 'assets/images/gamepack/gamepack-initials-no-padding.png',
      iconContain: true,
      tags: ['Multiplayer', 'Free', 'Web App'],
      categories: ['Games & Play'],
      badges: [],
      links: [
        {
          label: 'Visit GamePack',
          url: 'https://www.gamepack.app',
          primary: true,
        },
      ],
      hasChangelog: false,
      hasFeatures: false,
      route: '/projects/gamepack',
      status: 'live',
      statusLabel: 'LIVE',
      cardCta: 'Play now →',
    },
    {
      id: 'ranked-one',
      title: 'Ranked One',
      tagline: 'Build the ultimate college hoops roster',
      description:
        'Spin for a random conference and era, then draft the best 5-man college basketball roster you can. Multiple game modes and shareable seeds to challenge your friends.',
      icon: 'assets/images/ranked-one/ranked-one-icon.svg',
      tags: ['College Basketball', 'Web App'],
      categories: ['Games & Play'],
      badges: [],
      // The site is offline: keep the card as past work, with nothing to click through to.
      links: [],
      hasChangelog: false,
      hasFeatures: false,
      status: 'retired',
      statusLabel: 'RETIRED',
    },
  ];

  getById(id: string): Project | undefined {
    return this.projects.find(p => p.id === id);
  }

  filterByCategory(category: string | null): Project[] {
    if (!category) return this.projects;
    return this.projects.filter(p => p.categories.includes(category as any));
  }
}
