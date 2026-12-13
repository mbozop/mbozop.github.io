import { Component } from '@angular/core';
import { PROFILE } from '../../core/data/profile.data';
@Component({ selector: 'app-footer', imports: [], templateUrl: './footer.html', styleUrl: './footer.scss' })
export class Footer {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
}
