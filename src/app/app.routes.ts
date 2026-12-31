import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'projects/gitflex',
    loadComponent: () =>
      import('./features/projects/gitflex/gitflex.component').then(m => m.GitflexComponent),
  },
  {
    path: 'projects/gitflex/changelog',
    loadComponent: () =>
      import('./features/projects/gitflex/gitflex-changelog/gitflex-changelog.component').then(
        m => m.GitflexChangelogComponent
      ),
  },
  {
    path: 'projects/gitflex/features',
    loadComponent: () =>
      import('./features/projects/gitflex/gitflex-features/gitflex-features.component').then(
        m => m.GitflexFeaturesComponent
      ),
  },
  {
    path: 'projects/promptmd',
    loadComponent: () =>
      import('./features/projects/promptmd/promptmd.component').then(m => m.PromptmdComponent),
  },
  {
    path: 'projects/promptmd/changelog',
    loadComponent: () =>
      import('./features/projects/promptmd/promptmd-changelog/promptmd-changelog.component').then(
        m => m.PromptmdChangelogComponent
      ),
  },
  {
    path: 'projects/context-recall',
    loadComponent: () =>
      import('./features/projects/context-recall/context-recall.component').then(
        m => m.ContextRecallComponent
      ),
  },
  {
    path: 'projects/context-recall/changelog',
    loadComponent: () =>
      import('./features/projects/context-recall/context-recall-changelog/context-recall-changelog.component').then(
        m => m.ContextRecallChangelogComponent
      ),
  },
  {
    path: 'projects/gamepack',
    loadComponent: () =>
      import('./features/projects/gamepack/gamepack.component').then(m => m.GamepackComponent),
  },
  {
    path: 'projects/landfall',
    loadComponent: () =>
      import('./features/projects/landfall/landfall.component').then(m => m.LandfallComponent),
  },
  {
    path: 'projects/landfall/changelog',
    loadComponent: () =>
      import('./features/projects/landfall/landfall-changelog/landfall-changelog.component').then(
        m => m.LandfallChangelogComponent
      ),
  },
  {
    path: 'projects/fullpress',
    loadComponent: () =>
      import('./features/projects/fullpress/fullpress.component').then(m => m.FullpressComponent),
  },
  {
    path: 'projects/fullpress/changelog',
    loadComponent: () =>
      import('./features/projects/fullpress/fullpress-changelog/fullpress-changelog.component').then(
        m => m.FullpressChangelogComponent
      ),
  },
  {
    path: 'projects/pushplay',
    loadComponent: () =>
      import('./features/projects/pushplay/pushplay.component').then(m => m.PushplayComponent),
  },
  {
    path: 'projects/pushplay/changelog',
    loadComponent: () =>
      import('./features/projects/pushplay/pushplay-changelog/pushplay-changelog.component').then(
        m => m.PushplayChangelogComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
