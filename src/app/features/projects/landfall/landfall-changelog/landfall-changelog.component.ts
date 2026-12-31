import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { LANDFALL_RELEASE_NOTES } from './landfall-release-notes';

@Component({
  selector: 'app-landfall-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './landfall-changelog.component.html',
  styleUrl: './landfall-changelog.component.scss',
})
export class LandfallChangelogComponent {
  readonly notes = LANDFALL_RELEASE_NOTES;
}
