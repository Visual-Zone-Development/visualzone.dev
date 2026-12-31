import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimateOnScrollDirective } from '../../../shared/directives/animate-on-scroll.directive';
import { DeckFrameComponent } from '../../../shared/components/deck-frame/deck-frame.component';
import { DeviceFrameComponent } from '../../../shared/components/device-frame/device-frame.component';
import { PushplayShipDemoComponent } from '../../../shared/components/pushplay-ship-demo/pushplay-ship-demo.component';
import {
  CarouselSlide,
  ScreenshotCarouselComponent,
} from '../../../shared/components/screenshot-carousel/screenshot-carousel.component';

/** A game made for PushPlay, shown with its library cover and linked to its public repo. */
export interface PushplayGame {
  name: string;
  cover: string;
  blurb: string;
  repo: string;
}

@Component({
  selector: 'app-pushplay',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AnimateOnScrollDirective,
    ScreenshotCarouselComponent,
    DeckFrameComponent,
    DeviceFrameComponent,
    PushplayShipDemoComponent,
  ],
  templateUrl: './pushplay.component.html',
  styleUrl: './pushplay.component.scss',
})
export class PushplayComponent {
  /** Our own public games for PushPlay. Covers are the 720×500 library art each game builds. */
  readonly games: PushplayGame[] = [
    {
      name: 'Neon Swarm',
      cover: 'assets/images/pushplay/games/neon-swarm.webp',
      blurb: 'A twin-stick neon roguelite: pick a ship, draft upgrades that stack, and clear three sectors and their bosses.',
      repo: 'https://github.com/Visual-Zone-Development/neon-swarm',
    },
    {
      name: 'Livefire',
      cover: 'assets/images/pushplay/games/livefire.webp',
      blurb: 'A four-against-four arena shooter inside a training simulation, everyone starting equal.',
      repo: 'https://github.com/Visual-Zone-Development/livefire-game',
    },
    {
      name: 'Singularity',
      cover: 'assets/images/pushplay/games/singularity.webp',
      blurb: 'Merge matching space objects, from stardust to moons, planets, stars and finally a black hole.',
      repo: 'https://github.com/Visual-Zone-Development/singularity',
    },
    {
      name: 'Arcade Sampler',
      cover: 'assets/images/pushplay/games/arcade-sampler.webp',
      blurb: 'Twelve tiny, complete games in one cabinet, each a different genre in its own art style.',
      repo: 'https://github.com/Visual-Zone-Development/arcade-sampler',
    },
    {
      name: 'Motion Lab',
      cover: 'assets/images/pushplay/games/motion-lab.webp',
      blurb: 'Your phone as a motion controller: tilt mazes, swing for home runs, slash fruit and steer a kart.',
      repo: 'https://github.com/Visual-Zone-Development/motion-lab',
    },
  ];

  readonly screenshots: CarouselSlide[] = [
    {
      src: 'assets/images/pushplay/library.webp',
      alt: 'PushPlay library with game covers in a grid, filters down the side and the focused game\'s details above',
      caption: 'Your Library',
      title: 'Your Library',
      description:
        'Game covers in a grid, with favorites, filters and what\'s new, all reachable on the d-pad.',
      width: 1280,
      height: 800,
    },
    {
      src: 'assets/images/pushplay/detail.webp',
      alt: 'A game page with banner art, a Play button, tags and stats',
      caption: 'Game Pages',
      title: 'Game Pages',
      description:
        'Every game gets a page with its art, tags and versions, plus a roll back if an update misbehaves.',
      width: 1280,
      height: 800,
    },
    {
      src: 'assets/images/pushplay/add-github.webp',
      alt: 'Connect GitHub screen with a short code and a QR code to scan',
      caption: 'Sign In With Your Phone',
      title: 'Sign In With Your Phone',
      description:
        'Scan a QR code to connect GitHub, so there\'s no typing on the handheld. Public and private repos both work.',
      width: 1280,
      height: 800,
    },
    {
      src: 'assets/images/pushplay/playing.webp',
      alt: 'Neon Swarm, a neon twin-stick shooter, being played full screen',
      caption: 'Playing',
      title: 'Playing',
      description: 'Web games and native builds, full screen and controller-first.',
      width: 1280,
      height: 800,
    },
    {
      src: 'assets/images/pushplay/pause.webp',
      alt: 'The pause menu over a game with Resume, Restart game and Quit to library',
      caption: 'Pause Menu',
      title: 'Pause Menu',
      description: 'Hold Start + Select in any web game to resume, restart or quit to the library.',
      width: 1280,
      height: 800,
    },
  ];
}
