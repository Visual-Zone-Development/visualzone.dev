import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { PROMPTMD_RELEASE_NOTES } from './promptmd-release-notes';

@Component({
  selector: 'app-promptmd-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './promptmd-changelog.component.html',
  styleUrl: './promptmd-changelog.component.scss',
})
export class PromptmdChangelogComponent {
  readonly notes = PROMPTMD_RELEASE_NOTES;
}
