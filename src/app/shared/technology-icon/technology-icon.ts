import { Component, input, signal } from '@angular/core';
import type { Technology } from '../../core/models/technology.model';
@Component({ selector: 'app-technology-icon', templateUrl: './technology-icon.html', styleUrl: './technology-icon.scss' })
export class TechnologyIcon {
  readonly technology = input.required<Technology>();
  readonly failedSource = signal<string | null>(null);
}
