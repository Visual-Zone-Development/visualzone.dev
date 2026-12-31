import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { GITFLEX_RELEASE_NOTES } from './gitflex-release-notes';

@Component({
  selector: 'app-gitflex-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './gitflex-changelog.component.html',
  styleUrl: './gitflex-changelog.component.scss',
})
export class GitflexChangelogComponent {
  readonly notes = GITFLEX_RELEASE_NOTES;
}
