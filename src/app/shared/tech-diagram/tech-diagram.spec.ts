import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TechDiagram } from './tech-diagram';

describe('TechDiagram', () => {
  let component: TechDiagram;
  let fixture: ComponentFixture<TechDiagram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechDiagram],
    }).compileComponents();

    fixture = TestBed.createComponent(TechDiagram);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the technology diagram', () => {
    expect(component).toBeTruthy();
  });

  it('should define six technology nodes', () => {
    expect(component.nodes.length).toBe(6);
  });

  it('should define unique technology identifiers', () => {
    const ids = component.nodes.map((node) => node.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should render all technology nodes', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.diagram-node').length)
      .toBe(6);
  });

  it('should render a connection for each node', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.connection-base').length)
      .toBe(6);

    expect(element.querySelectorAll('.connection-signal').length)
      .toBe(6);
  });

  it('should render the central backend node', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.core-label')?.textContent?.trim())
      .toBe('BACKEND');
  });
});