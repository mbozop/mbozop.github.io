import { Component, computed, input } from '@angular/core';
import { getTechnologiesByIds } from '../../core/data/technologies.data';
import { TechnologyIcon } from '../technology-icon/technology-icon';
@Component({ selector: 'app-technology-tags', imports: [TechnologyIcon], templateUrl: './technology-tags.html', styleUrl: './technology-tags.scss' })
export class TechnologyTags {
  readonly ids = input.required<readonly string[]>();
  readonly technologies = computed(() => getTechnologiesByIds(this.ids()));
}
