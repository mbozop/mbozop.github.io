import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Technologies } from './technologies';
import { TECHNOLOGIES } from '../../core/data/technologies.data';

describe('Technologies', () => {
  let component: Technologies;
  let fixture: ComponentFixture<Technologies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Technologies],
    }).compileComponents();

    fixture = TestBed.createComponent(Technologies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('groups every technology exactly once', () => {
    const ids = component.groups.flatMap(group => group.technologies.map(t => t.id));
    expect(ids).toHaveLength(TECHNOLOGIES.length);
    expect(new Set(ids)).toEqual(new Set(TECHNOLOGIES.map(t => t.id)));
  });

  it('renders five labelled technology groups', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.technology-group')).toHaveLength(5);
    expect(element.querySelectorAll('.technology-card')).toHaveLength(TECHNOLOGIES.length);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
