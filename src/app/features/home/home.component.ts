import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../shared/services/projects.service';
import { ALL_CATEGORIES, Project, ProjectCategory } from '../../shared/models/project.model';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { ReleaseNote } from '../../shared/models/release-note.model';
import { PUSHPLAY_RELEASE_NOTES } from '../projects/pushplay/pushplay-changelog/pushplay-release-notes';
import { GITFLEX_RELEASE_NOTES } from '../projects/gitflex/gitflex-changelog/gitflex-release-notes';
import { LANDFALL_RELEASE_NOTES } from '../projects/landfall/landfall-changelog/landfall-release-notes';

interface Spotlight {
  id: string;
  title: string;
  /** Mono line under the title: which release, and when. */
  meta: string;
  icon: string;
  description: string;
  tags: string[];
  /** Where the card goes: the release's changelog. */
  link: string;
}

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

/** "v0.4.70 · Dec 31, 2026" for a release note. */
function releaseMeta(note: ReleaseNote): string {
  return `${note.version} · ${formatDate(note.date, 'MMM d, y', 'en-US', 'UTC')}`;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, AnimateOnScrollDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private projectsService = inject(ProjectsService);

  /** "All" plus the real categories, for the filter chips. */
  readonly filters: (ProjectCategory | 'All')[] = ['All', ...ALL_CATEGORIES];
  activeFilter = signal<ProjectCategory | 'All'>('All');

  readonly projects = this.projectsService.projects;

  /** "Seven live products", counted from the data so a launch or retirement keeps it right. */
  readonly liveCountLabel = (() => {
    const n = this.projects.filter(p => p.status === 'live').length;
    return `${NUMBER_WORDS[n] ?? n} live products`;
  })();

  filteredProjects = computed(() => {
    const f = this.activeFilter();
    return f === 'All'
      ? this.projects
      : this.projectsService.filterByCategory(f);
  });

  /**
   * The latest release of our three most active products. The version and date come from each
   * product's release notes; the description is written by hand, so refresh it with a big release.
   */
  readonly spotlights: Spotlight[] = [
    {
      id: 'pushplay',
      title: 'PushPlay',
      meta: releaseMeta(PUSHPLAY_RELEASE_NOTES[0]),
      icon: 'assets/images/pushplay/pushplay-icon.png',
      description:
        'A month of launcher updates: a redesigned Library and Discover, store-style game pages with screenshots and clips, and your phone as a remote. Plus a growing shelf of our own games to play on it.',
      tags: ['Steam Deck', 'Desktop', 'Game Dev'],
      link: '/projects/pushplay/changelog',
    },
    {
      id: 'gitflex',
      title: 'GitFlex',
      meta: releaseMeta(GITFLEX_RELEASE_NOTES[0]),
      icon: 'assets/images/gitflex/gitflex-icon.png',
      description:
        'Comment and resolve a review thread in one press. December also brought Your review in the top bar, ticket Autolinks, notification states, Mute bots and bulk label editing with Undo.',
      tags: ['Code Review', 'Labels', 'Notifications'],
      link: '/projects/gitflex/changelog',
    },
    {
      id: 'landfall',
      title: 'Landfall',
      meta: `${LANDFALL_RELEASE_NOTES[0].version} · Android TV`,
      icon: 'assets/images/landfall-logo.png',
      description:
        'Landfall comes to Android TV and Google TV, playable start to finish with a remote or a controller. Cities & Knights is out of beta for up to six players, on a calmer, cleaner board.',
      tags: ['Google TV', 'Cities & Knights', 'Controllers'],
      link: '/projects/landfall/changelog',
    },
  ];

  /** External destination for a live project that has no internal detail page. */
  primaryUrl(p: Project): string | undefined {
    return (p.links.find(l => l.primary) ?? p.links[0])?.url;
  }

  setFilter(filter: ProjectCategory | 'All'): void {
    this.activeFilter.set(filter);
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
