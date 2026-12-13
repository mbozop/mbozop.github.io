import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
} from '@angular/core';

import { TechDiagram } from '../../shared/tech-diagram/tech-diagram';
import { ParticleWave } from '../../shared/particle-wave/particle-wave';

import { PROFILE } from '../../core/data/profile.data';

@Component({
  selector: 'app-hero',
  imports: [TechDiagram, ParticleWave],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly profile = PROFILE;
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private animationFrame: number | null = null;

  constructor() {
    afterNextRender(() => {
      this.ngZone.runOutsideAngular(() => {
        this.initializeSpotlight();
      });
    });
  }

  private initializeSpotlight(): void {
    const hero =
      this.element.nativeElement.querySelector<HTMLElement>('.hero');

    if (!hero) {
      return;
    }

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const pointerPreference = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    );

    const handlePointerMove = (event: PointerEvent): void => {
      if (
        motionPreference.matches ||
        !pointerPreference.matches ||
        event.pointerType === 'touch'
      ) {
        return;
      }

      if (this.animationFrame !== null) {
        cancelAnimationFrame(this.animationFrame);
      }

      this.animationFrame = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();

        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;

        hero.style.setProperty('--spotlight-x', `${x}px`);
        hero.style.setProperty('--spotlight-y', `${y}px`);
        hero.style.setProperty('--spotlight-opacity', '1');

        this.animationFrame = null;
      });
    };

    const handlePointerLeave = (): void => {
      if (this.animationFrame !== null) {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = null;
      }

      hero.style.setProperty('--spotlight-opacity', '0');
    };

    hero.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    hero.addEventListener('pointerleave', handlePointerLeave);

    this.destroyRef.onDestroy(() => {
      handlePointerLeave();

      hero.removeEventListener(
        'pointermove',
        handlePointerMove,
      );

      hero.removeEventListener(
        'pointerleave',
        handlePointerLeave,
      );
    });
  }
}
