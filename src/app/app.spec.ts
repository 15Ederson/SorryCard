import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { ApologyPage } from './apology-page';
import { LandingPage } from './landing-page';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, ApologyPage, LandingPage],
      providers: [provideRouter([])],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the router outlet', () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    vi.restoreAllMocks();
  });

  it('should attempt to start music when the app opens', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(play).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.querySelector('.sound-toggle').getAttribute('aria-pressed')).toBe('true');
    vi.restoreAllMocks();
  });

  it('should show the crying GIF on the question page', () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.center-picture').getAttribute('src')).toBe('gifs/cry.webp');
  });

  it('should show the happy GIF on the apology page', () => {
    const fixture = TestBed.createComponent(ApologyPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.card-picture').getAttribute('src')).toBe('gifs/hugs.webp');
  });

  it('should move No after a hover and on click while keeping it away from Yes', async () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();
    const field = fixture.nativeElement.querySelector('.button-field') as HTMLDivElement;
    const noDodge = fixture.nativeElement.querySelector('.no-dodge') as HTMLDivElement;
    const noButton = noDodge.querySelector('button') as HTMLButtonElement;
    const yesButton = fixture.nativeElement.querySelector('.yes-button') as HTMLAnchorElement;

    vi.spyOn(field, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 480, 150));
    vi.spyOn(noDodge, 'getBoundingClientRect').mockReturnValue(new DOMRect(250, 14, 116, 50));
    vi.spyOn(yesButton, 'getBoundingClientRect').mockReturnValue(new DOMRect(114, 14, 116, 50));
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.5).mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.1).mockReturnValueOnce(0.9);
    noDodge.dispatchEvent(new PointerEvent('pointerenter'));
    await new Promise((resolve) => setTimeout(resolve, 130));
    fixture.detectChanges();

    expect(noButton.disabled).toBe(false);
    expect(noDodge.style.left).toBe('364px');
    expect(noDodge.style.top).toBe('100px');
    expect(parseFloat(noDodge.style.left)).toBeGreaterThanOrEqual(yesButton.getBoundingClientRect().right);

    noButton.click();
    fixture.detectChanges();

    expect(noDodge.style.left).toBe('257.8px');
    expect(noDodge.style.top).toBe('90px');
    vi.restoreAllMocks();
  });
});
