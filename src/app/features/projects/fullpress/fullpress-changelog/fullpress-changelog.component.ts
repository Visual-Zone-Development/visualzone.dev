import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { FULLPRESS_RELEASE_NOTES } from './fullpress-release-notes';

@Component({
  selector: 'app-fullpress-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './fullpress-changelog.component.html',
  styleUrl: './fullpress-changelog.component.scss',
})
export class FullpressChangelogComponent {
  readonly notes = FULLPRESS_RELEASE_NOTES;
}
