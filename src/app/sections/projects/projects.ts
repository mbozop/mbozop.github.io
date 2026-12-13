import { Component, signal, computed } from '@angular/core';
import { TechnologyTags } from '../../shared/technology-tags/technology-tags';
import { PROJECTS } from '../../core/data/projects.data';
import type { ProjectCategory } from '../../core/models/project.model';
@Component({ selector: 'app-projects', imports: [TechnologyTags], templateUrl: './projects.html', styleUrl: './projects.scss' })
export class Projects {
  readonly filters = [{ id: 'all', label: 'Todos' }, { id: 'personal', label: 'Personales' }, { id: 'professional', label: 'Profesionales' }, { id: 'academic', label: 'Académicos' }, { id: 'open-source', label: 'Código abierto' }] as const;
  readonly availableFilters = this.filters.filter(f => f.id === 'all' || PROJECTS.some(p => p.category === f.id));
  readonly selected = signal<ProjectCategory | 'all'>('all');
  readonly projects = computed(() => PROJECTS.filter(p => this.selected() === 'all' || p.category === this.selected()).sort((a, b) => Number(b.featured) - Number(a.featured) || (b.year ?? 0) - (a.year ?? 0)));
  readonly categoryLabels: Record<ProjectCategory, string> = { personal: 'Personal', professional: 'Profesional', academic: 'Académico', 'open-source': 'Código abierto' };
  readonly statusLabels = { completed: 'Completado', 'in-progress': 'En desarrollo', archived: 'Archivado', 'not-specified': '' };
}
