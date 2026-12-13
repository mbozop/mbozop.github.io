import { Component } from '@angular/core';
import { TechnologyTags } from '../../shared/technology-tags/technology-tags';
import { EXPERIENCES } from '../../core/data/experience.data';
import { PROFILE } from '../../core/data/profile.data';
@Component({ selector: 'app-experience', imports: [TechnologyTags], templateUrl: './experience.html', styleUrl: './experience.scss' })
export class Experience {
  readonly experiences = [...EXPERIENCES].sort((a, b) => b.startDate.localeCompare(a.startDate));
  readonly profile = PROFILE;
  formatDate(value: string | null): string {
    if (!value) return 'Actualidad';
    const [year, month] = value.split('-');
    return `${month}/${year}`;
  }
}
