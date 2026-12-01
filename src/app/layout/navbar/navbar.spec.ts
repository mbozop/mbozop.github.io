import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
  });

  it('should create the navbar', () => {
    expect(component).toBeTruthy();
  });

  it('should start with the mobile menu closed', () => {
    expect(component.menuOpen()).toBe(false);
  });

  it('should toggle the mobile menu', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBe(true);

    component.toggleMenu();
    expect(component.menuOpen()).toBe(false);
  });

  it('should close the menu when navigating', () => {
    component.toggleMenu();
    component.navigateTo('projects');

    expect(component.activeSection()).toBe('projects');
    expect(component.menuOpen()).toBe(false);
  });

  it('should close the menu explicitly', () => {
    component.toggleMenu();
    component.closeMenu();

    expect(component.menuOpen()).toBe(false);
  });
  it('should render all navigation links', async () => {
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;

    const links = element.querySelectorAll('.navbar-links a');

    expect(links.length).toBe(5);
  });

  it('should identify the active navigation link', async () => {
    await fixture.whenStable();

    component.navigateTo('projects');

    fixture.detectChanges();

    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;

    const projectsLink = element.querySelector(
      '.navbar-links a[href="#projects"]',
    );

    expect(component.activeSection()).toBe('projects');

    expect(projectsLink).not.toBeNull();

    expect(
      projectsLink?.classList.contains('active'),
    ).toBe(true);

    expect(
      projectsLink?.getAttribute('aria-current'),
    ).toBe('location');
  });

  it('should expose the mobile menu expanded state', () => {
    component.toggleMenu();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    const button = element.querySelector('.menu-toggle');

    expect(button?.getAttribute('aria-expanded')).toBe('true');

    component.closeMenu();
    fixture.detectChanges();

    expect(button?.getAttribute('aria-expanded')).toBe('false');
  });


});