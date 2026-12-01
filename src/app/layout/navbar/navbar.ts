import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  NgZone,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Navbar {
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  readonly menuOpen = signal(false);
  readonly activeSection = signal('home');

  readonly navigationItems = [
    { label: 'Inicio', id: 'home' },
    { label: 'Sobre mí', id: 'about' },
    { label: 'Experiencia', id: 'experience' },
    { label: 'Proyectos', id: 'projects' },
    { label: 'Contacto', id: 'contact' },
  ];

  private animationFrame: number | null = null;

  constructor() {
    afterNextRender(() => {
      this.ngZone.runOutsideAngular(() => {
        this.initializeScrollSpy();
      });
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  navigateTo(section: string): void {
    this.activeSection.set(section);
    this.closeMenu();
  }

  private initializeScrollSpy(): void {
    const update = (): void => {
      if (this.animationFrame !== null) {
        return;
      }

      this.animationFrame = requestAnimationFrame(() => {
        this.animationFrame = null;
        this.updateActiveSection();
      });
    };

    window.addEventListener('scroll', update, {
      passive: true,
    });

    window.addEventListener('resize', update, {
      passive: true,
    });

    window.addEventListener('hashchange', update);

    update();

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);

      if (this.animationFrame !== null) {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = null;
      }
    });
  }

  private updateActiveSection(): void {
    const sections = this.navigationItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const navbarHeight =
      document.querySelector('.navbar')?.getBoundingClientRect().height
      ?? 72;

    const activationOffset = navbarHeight + 48;

    let currentSection = sections[0].id;

    for (const section of sections) {
      if (
        section.getBoundingClientRect().top <= activationOffset
      ) {
        currentSection = section.id;
      }
    }

    const documentHeight =
      document.documentElement.scrollHeight;

    const isAtBottom =
      documentHeight > window.innerHeight &&
      window.scrollY + window.innerHeight >= documentHeight - 4;

    if (isAtBottom) {
      currentSection = sections[sections.length - 1].id;
    }

    if (this.activeSection() !== currentSection) {
      this.ngZone.run(() => {
        this.activeSection.set(currentSection);
      });
    }
  }
}
