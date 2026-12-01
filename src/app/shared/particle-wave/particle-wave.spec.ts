
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ParticleWave } from './particle-wave';

describe('ParticleWave', () => {
  let fixture: ComponentFixture<ParticleWave>;

  beforeEach(async () => {
    vi.spyOn(
      HTMLCanvasElement.prototype,
      'getContext',
    ).mockReturnValue(null);

    await TestBed.configureTestingModule({
      imports: [ParticleWave],
    }).compileComponents();

    fixture = TestBed.createComponent(ParticleWave);

    await fixture.whenStable();
  });

  afterEach(() => {
    fixture?.destroy();
    vi.restoreAllMocks();
  });

  it('should create the particle wave component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render exactly one canvas', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(
      element.querySelectorAll('canvas').length,
    ).toBe(1);
  });

  it('should mark the canvas as decorative', () => {
    const element = fixture.nativeElement as HTMLElement;

    const canvas = element.querySelector('canvas');

    expect(
      canvas?.getAttribute('aria-hidden'),
    ).toBe('true');

    expect(
      canvas?.getAttribute('role'),
    ).toBe('presentation');
  });

  it('should handle an unavailable canvas context', () => {
    expect(
      HTMLCanvasElement.prototype.getContext,
    ).toHaveBeenCalledWith('2d');

    expect(fixture.componentInstance).toBeTruthy();
  });
});
