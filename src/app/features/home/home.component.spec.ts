import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { GitflexChangelogComponent } from '../projects/gitflex/gitflex-changelog/gitflex-changelog.component';
import { PUSHPLAY_RELEASE_NOTES } from '../projects/pushplay/pushplay-changelog/pushplay-release-notes';

class NoopIntersectionObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

describe('HomeComponent', () => {
  beforeEach(async () => {
    globalThis.IntersectionObserver ??= NoopIntersectionObserver as unknown as typeof IntersectionObserver;
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function projectCard(el: HTMLElement, title: string): HTMLElement {
    const card = Array.from(el.querySelectorAll<HTMLElement>('.project-card')).find(
      c => c.querySelector('.card-title')?.textContent?.trim() === title,
    );
    expect(card, `no card for ${title}`).toBeTruthy();
    return card!;
  }

  it('shows Ranked One as a retired card that is not a link', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const card = projectCard(fixture.nativeElement, 'Ranked One');

    expect(card.tagName).toBe('ARTICLE');
    expect(card.closest('a')).toBeNull();
    expect(card.querySelector('a, button')).toBeNull();
    expect(card.querySelector('.card-status')?.textContent?.trim()).toBe('RETIRED');
    expect(card.querySelector('.card-cta')).toBeNull();
  });

  it('still links live projects to their pages', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const card = projectCard(fixture.nativeElement, 'Landfall');

    expect(card.tagName).toBe('A');
    expect(card.getAttribute('href')).toBe('/projects/landfall');
  });

  it('leads with the products we most want seen and puts retired work last', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const titles = Array.from(fixture.nativeElement.querySelectorAll('.project-card .card-title')).map(
      t => (t as HTMLElement).textContent?.trim(),
    );

    expect(titles).toEqual([
      'GitFlex',
      'PushPlay',
      'Landfall',
      'FullPress',
      'PromptMD',
      'Context Recall',
      'GamePack',
      'Ranked One',
    ]);
  });

  it('counts only live products in the projects lead', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('#projects .block-lead')?.textContent).toContain(
      'Seven live products and counting',
    );
  });

  it('keeps the retired Ranked One out of the hero and gives PushPlay the featured orbit', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const hero: HTMLElement = fixture.nativeElement.querySelector('.hero-visual');

    expect(hero.querySelector('img[src*="ranked-one"]')).toBeNull();
    expect(hero.querySelector('.orbit--featured img')?.getAttribute('src')).toBe(
      'assets/images/pushplay/pushplay-icon.png',
    );
  });

  it('spotlights each latest release and links to its changelog', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const cards = Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('.spotlight-card'));

    expect(cards.map(c => c.getAttribute('href'))).toEqual([
      '/projects/pushplay/changelog',
      '/projects/gitflex/changelog',
      '/projects/landfall/changelog',
    ]);
    expect(cards[0].querySelector('.spotlight-meta')?.textContent).toContain(PUSHPLAY_RELEASE_NOTES[0].version);
  });

  it("shows the same GitFlex version on its card and spotlight as the newest on its changelog", async () => {
    const changelog = TestBed.createComponent(GitflexChangelogComponent);
    await changelog.whenStable();
    const newest = changelog.nativeElement.querySelector('.version-number')?.textContent?.trim();

    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const card = projectCard(fixture.nativeElement, 'GitFlex');
    const spotlight = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.spotlight-card')).find(
      c => c.querySelector('.spotlight-title')?.textContent?.trim() === 'GitFlex',
    );

    expect(newest).toMatch(/^v\d+\.\d+\.\d+$/);
    expect(card.querySelector('.card-status')?.textContent).toContain(newest);
    expect(spotlight?.querySelector('.spotlight-meta')?.textContent).toContain(newest);
  });
});
