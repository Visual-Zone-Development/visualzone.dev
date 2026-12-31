import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReleaseNotesComponent } from '../../../../shared/components/release-notes/release-notes.component';
import { CONTEXT_RECALL_RELEASE_NOTES } from './context-recall-release-notes';

@Component({
  selector: 'app-context-recall-changelog',
  standalone: true,
  imports: [RouterLink, ReleaseNotesComponent],
  templateUrl: './context-recall-changelog.component.html',
  styleUrl: './context-recall-changelog.component.scss',
})
export class ContextRecallChangelogComponent {
  readonly notes = CONTEXT_RECALL_RELEASE_NOTES;
}
