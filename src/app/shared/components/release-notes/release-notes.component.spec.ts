import { TestBed } from '@angular/core/testing';
import { ReleaseNotesComponent, parseInline } from './release-notes.component';
import { ReleaseNote } from '../../models/release-note.model';

describe('ReleaseNotesComponent', () => {
  const notes: ReleaseNote[] = [
    { version: 'v2.0.0', date: '2026-12-31', added: ['A new thing'], fixed: ['A broken thing'] },
    { version: 'v1.0.0', date: '2026-01-01', changed: ['An old thing'] },
  ];

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(ReleaseNotesComponent);
    fixture.componentRef.setInput('notes', notes);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('lists every release in the order given, with its date', async () => {
    const el = await render();
    const sections = Array.from(el.querySelectorAll('.version-section'));

    expect(sections.map(s => s.querySelector('.version-number')?.textContent)).toEqual(['v2.0.0', 'v1.0.0']);
    expect(sections[0].querySelector('.version-date')?.textContent).toBe('December 31, 2026');
  });

  it('marks only the first release as Latest', async () => {
    const el = await render();

    expect(el.querySelectorAll('.version-latest-badge').length).toBe(1);
    expect(el.querySelector('.version-section--latest .version-number')?.textContent).toBe('v2.0.0');
  });

  it('shows only the groups a release has, labelled Added, Changed and Fixed', async () => {
    const el = await render();
    const groupsOf = (i: number) =>
      Array.from(el.querySelectorAll('.version-section')[i].querySelectorAll('.category-title')).map(t => t.textContent);

    expect(groupsOf(0)).toEqual(['Added', 'Fixed']);
    expect(groupsOf(1)).toEqual(['Changed']);
    expect(el.querySelector('.category-title.added + ul li')?.textContent?.trim()).toBe('A new thing');
  });
});

describe('parseInline', () => {
  it('splits a line into plain, bold and code runs', () => {
    expect(parseInline('**Label:** uses `fn()` now')).toEqual([
      { kind: 'bold', text: 'Label:' },
      { kind: 'text', text: ' uses ' },
      { kind: 'code', text: 'fn()' },
      { kind: 'text', text: ' now' },
    ]);
  });

  it('leaves an unclosed mark as plain text', () => {
    expect(parseInline('5 ** 2 and a `tick')).toEqual([{ kind: 'text', text: '5 ** 2 and a `tick' }]);
  });
});

describe('ReleaseNotesComponent with marks and sub-points', () => {
  it('shows a bold lead-in, code and the sub-points under an entry', async () => {
    const fixture = TestBed.createComponent(ReleaseNotesComponent);
    fixture.componentRef.setInput('notes', [
      {
        version: 'v1.0.0',
        date: '2026-01-01',
        added: [{ text: '**Breadcrumbs:** a trail with `links`', details: ['Clickable', 'Truncated titles'] }],
      },
    ] satisfies ReleaseNote[]);
    await fixture.whenStable();
    const li: HTMLElement = fixture.nativeElement.querySelector('.category-block > ul > li');

    expect(li.querySelector('strong')?.textContent).toBe('Breadcrumbs:');
    expect(li.querySelector('code')?.textContent).toBe('links');
    expect(Array.from(li.querySelectorAll('.details li')).map(d => d.textContent?.trim())).toEqual([
      'Clickable',
      'Truncated titles',
    ]);
  });
});
