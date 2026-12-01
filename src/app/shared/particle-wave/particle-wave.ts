import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-particle-wave',
  imports: [],
  templateUrl: './particle-wave.html',
  styleUrl: './particle-wave.scss',
})
export class ParticleWave {
  private readonly canvasRef =
    viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private context: CanvasRenderingContext2D | null = null;

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private motionPreference: MediaQueryList | null = null;

  private animationFrame: number | null = null;

  private width = 0;
  private height = 0;

  private visible = true;
  private destroyed = false;
  private reducedMotion = false;

  private lastFrame = 0;
  private elapsedTime = 0;

  private readonly frameInterval = 1000 / 30;

  constructor() {
    afterNextRender(() => {
      this.ngZone.runOutsideAngular(() => {
        this.initialize();
      });
    });

    this.destroyRef.onDestroy(() => {
      this.destroy();
    });
  }

  private initialize(): void {
    if (this.destroyed) {
      return;
    }

    const canvas = this.canvasRef().nativeElement;

    this.context = canvas.getContext('2d');

    if (!this.context) {
      return;
    }

    this.motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    this.reducedMotion = this.motionPreference.matches;

    this.motionPreference.addEventListener(
      'change',
      this.handleMotionPreference,
    );

    this.resizeObserver = new ResizeObserver(() => {
      this.resize();
    });

    this.resizeObserver.observe(canvas);

    this.intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
        this.updateAnimation();
      },
      {
        threshold: 0,
      },
    );

    this.intersectionObserver.observe(canvas);

    document.addEventListener(
      'visibilitychange',
      this.handleVisibilityChange,
    );

    this.resize();
    this.updateAnimation();
  }

  private resize(): void {
    const canvas = this.canvasRef().nativeElement;
    const bounds = canvas.getBoundingClientRect();

    this.width = bounds.width;
    this.height = bounds.height;

    if (this.width <= 0 || this.height <= 0) {
      return;
    }

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      2,
    );

    canvas.width = Math.round(this.width * pixelRatio);
    canvas.height = Math.round(this.height * pixelRatio);

    this.context?.setTransform(
      pixelRatio,
      0,
      0,
      pixelRatio,
      0,
      0,
    );

    this.draw(this.elapsedTime);
  }

  private readonly animate = (timestamp: number): void => {
    this.animationFrame = null;

    if (!this.shouldAnimate()) {
      return;
    }

    if (this.lastFrame === 0) {
      this.lastFrame = timestamp;
    }

    const delta = timestamp - this.lastFrame;

    if (delta >= this.frameInterval) {
      this.elapsedTime += Math.min(delta, 100);

      this.draw(this.elapsedTime);

      this.lastFrame = timestamp;
    }

    this.animationFrame = requestAnimationFrame(this.animate);
  };

  private draw(timestamp: number): void {
    const context = this.context;

    if (!context || this.width <= 0 || this.height <= 0) {
      return;
    }

    context.clearRect(0, 0, this.width, this.height);

    const mobile = this.width < 768;

    const spacing = mobile ? 9 : 10;
    const rows = mobile ? 18 : 28;

    const columns = Math.max(
      2,
      Math.ceil(this.width / spacing),
    );

    const time = timestamp * 0.00045;

    for (let row = 0; row < rows; row++) {
      const depth = row / (rows - 1);

      const baseY =
        this.height * 0.22 +
        depth * this.height * 0.65;

      const amplitude =
        this.height * (0.10 + depth * 0.16);

      for (let column = 0; column <= columns; column++) {
        const normalizedX = column / columns;

        const x = normalizedX * this.width;

        const wave =
          Math.sin(
            normalizedX * 9 +
            time +
            depth * 2.8,
          ) * amplitude +
          Math.sin(
            normalizedX * 16 -
            time * 0.8 +
            depth * 2,
          ) * amplitude * 0.45;

        const y = baseY + wave;

        const edgeFade = Math.pow(
          Math.sin(normalizedX * Math.PI),
          0.65,
        );

        const opacity =
          (0.12 + depth * 0.50) * edgeFade;

        const radius =
          0.50 + depth * 0.75;

        context.fillStyle =
          `rgba(84, 232, 221, ${opacity})`;

        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  private shouldAnimate(): boolean {
    return (
      !this.destroyed &&
      !this.reducedMotion &&
      this.visible &&
      !document.hidden
    );
  }

  private updateAnimation(): void {
    if (this.shouldAnimate()) {
      if (this.animationFrame === null) {
        this.lastFrame = 0;

        this.animationFrame =
          requestAnimationFrame(this.animate);
      }

      return;
    }

    this.stopAnimation();

    if (this.reducedMotion) {
      this.draw(0);
    }
  }

  private stopAnimation(): void {
    if (this.animationFrame !== null) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }

    this.lastFrame = 0;
  }

  private readonly handleVisibilityChange = (): void => {
    this.updateAnimation();
  };

  private readonly handleMotionPreference = (
    event: MediaQueryListEvent,
  ): void => {
    this.reducedMotion = event.matches;
    this.updateAnimation();
  };

  private destroy(): void {
    this.destroyed = true;

    this.stopAnimation();

    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();

    this.motionPreference?.removeEventListener(
      'change',
      this.handleMotionPreference,
    );

    if (this.context) {
      document.removeEventListener(
        'visibilitychange',
        this.handleVisibilityChange,
      );
    }

    this.context = null;
  }
}
