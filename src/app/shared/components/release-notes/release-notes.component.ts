import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { ReleaseItem, ReleaseNote } from '../../models/release-note.model';

/** A run of text in a release line: plain, **bold** or `code`. */
export interface InlineSegment {
  kind: 'text' | 'bold' | 'code';
  text: string;
}

/** Splits a release line into plain, **bold** and `code` runs. Unclosed marks stay as text. */
export function parseInline(line: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const pattern = /\*\*(.+?)\*\*|`([^`]+)`/g;
  let last = 0;
  for (const match of line.matchAll(pattern)) {
    if (match.index > last) segments.push({ kind: 'text', text: line.slice(last, match.index) });
    segments.push(match[1] !== undefined ? { kind: 'bold', text: match[1] } : { kind: 'code', text: match[2] });
    last = match.index + match[0].length;
  }
  if (last < line.length) segments.push({ kind: 'text', text: line.slice(last) });
  return segments;
}

/** Renders a changelog from data, newest release first, with the first marked Latest. */
@Component({
  selector: 'app-release-notes',
  standalone: true,
  imports: [DatePipe, NgTemplateOutlet],
  templateUrl: './release-notes.component.html',
  styleUrl: './release-notes.component.scss',
})
export class ReleaseNotesComponent {
  readonly notes = input.required<ReleaseNote[]>();

  readonly groups = [
    { key: 'added', label: 'Added' },
    { key: 'changed', label: 'Changed' },
    { key: 'fixed', label: 'Fixed' },
  ] as const;

  readonly parse = parseInline;

  textOf(item: ReleaseItem): string {
    return typeof item === 'string' ? item : item.text;
  }

  detailsOf(item: ReleaseItem): string[] {
    return typeof item === 'string' ? [] : item.details;
  }
}
