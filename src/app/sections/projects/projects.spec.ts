import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('filters professional projects without losing the personal portfolio', () => {
    expect(component.projects().some(p => p.id === 'portfolio')).toBe(true);
    component.selected.set('professional');
    expect(component.projects().length).toBeGreaterThan(0);
    expect(component.projects().every(p => p.category === 'professional')).toBe(true);
    component.selected.set('all');
    expect(component.projects().some(p => p.id === 'portfolio')).toBe(true);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
