import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FullpressComponent } from './fullpress.component';

class NoopIntersectionObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

describe('FullpressComponent', () => {
  it("links to FullPress's monthly updates from the hero", async () => {
    globalThis.IntersectionObserver ??= NoopIntersectionObserver as unknown as typeof IntersectionObserver;
    await TestBed.configureTestingModule({
      imports: [FullpressComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(FullpressComponent);
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector('.hero-actions a[href="/projects/fullpress/changelog"]')?.textContent?.trim(),
    ).toBe("What's New");
  });
});
