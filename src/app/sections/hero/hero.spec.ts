import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  mockBrowserApis,
  restoreBrowserApis,
} from '../../../testing/browser-mocks';

import { Hero } from './hero';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;

  beforeEach(async () => {
    mockBrowserApis();

    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  afterEach(() => {
    fixture?.destroy();
    restoreBrowserApis();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});