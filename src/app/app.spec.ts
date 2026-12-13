import { TestBed } from '@angular/core/testing';

import {
  mockBrowserApis,
  restoreBrowserApis,
} from '../testing/browser-mocks';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    mockBrowserApis();

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    restoreBrowserApis();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the navigation and hero', async () => {
    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-navbar')).not.toBeNull();
    expect(compiled.querySelector('app-hero')).not.toBeNull();

    expect(
      compiled.querySelector('h1')?.textContent?.trim(),
    ).toBe('Matías');
  });

  it('should provide navigation section targets', async () => {
    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    for (const id of [
      'home',
      'expertise',
      'about',
      'experience',
      'projects',
      'technologies',
      'contact',
    ]) {
      expect(compiled.querySelector(`#${id}`)).not.toBeNull();
    }
  });
  it('renders the professional sections and a downloadable CV', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-footer')).not.toBeNull();
    expect(element.querySelector('#home a[download]')?.getAttribute('href')).toBe('documents/cv-matias-bozo.pdf');
    expect(element.querySelectorAll('#expertise article')).toHaveLength(3);
    expect(element.querySelector('#projects article')).not.toBeNull();
    expect(element.querySelectorAll('#technologies .technology-card').length).toBeGreaterThan(0);
  });
});
