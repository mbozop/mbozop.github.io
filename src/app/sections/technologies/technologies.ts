import { Component } from '@angular/core';
import { TECHNOLOGIES } from '../../core/data/technologies.data';
import type { TechnologyCategory } from '../../core/models/technology.model';
import { TechnologyIcon } from '../../shared/technology-icon/technology-icon';

@Component({
  selector: 'app-technologies',
  imports: [TechnologyIcon],
  templateUrl: './technologies.html',
  styleUrl: './technologies.scss',
})
export class Technologies {
  readonly categories: readonly {
    id: string;
    title: string;
    categories: readonly TechnologyCategory[];
  }[] = [
    { id: 'language', title: 'Lenguajes de programación', categories: ['language'] },
    { id: 'frameworks', title: 'Frameworks y entornos', categories: ['backend', 'frontend'] },
    { id: 'database', title: 'Bases de datos', categories: ['database'] },
    { id: 'devops', title: 'DevOps e infraestructura', categories: ['devops'] },
    { id: 'tools', title: 'Automatización y herramientas', categories: ['automation', 'tool'] },
  ];

  readonly groups = this.categories
    .map(group => ({
      ...group,
      technologies: TECHNOLOGIES.filter(t => group.categories.includes(t.category)),
    }))
    .filter(group => group.technologies.length > 0);
}
