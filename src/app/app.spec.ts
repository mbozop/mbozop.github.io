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
      'about',
      'experience',
      'projects',
      'contact',
    ]) {
      expect(compiled.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});