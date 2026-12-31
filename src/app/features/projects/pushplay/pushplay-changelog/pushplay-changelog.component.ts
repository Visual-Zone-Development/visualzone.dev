import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { PUSHPLAY_RELEASE_NOTES } from './pushplay-release-notes';

@Component({
  selector: 'app-pushplay-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './pushplay-changelog.component.html',
  styleUrl: './pushplay-changelog.component.scss',
})
export class PushplayChangelogComponent {
  readonly notes = PUSHPLAY_RELEASE_NOTES;
}
