import { Component } from '@angular/core';
import { TechnologyTags } from '../../shared/technology-tags/technology-tags';
import { EXPERTISE } from '../../core/data/expertise.data';
@Component({ selector: 'app-expertise', imports: [TechnologyTags], templateUrl: './expertise.html', styleUrl: './expertise.scss' })
export class Expertise {
  readonly areas = EXPERTISE;
}
