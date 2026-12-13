import { Component } from '@angular/core';
import { PROFILE } from '../../core/data/profile.data';
@Component({ selector: 'app-contact', imports: [], templateUrl: './contact.html', styleUrl: './contact.scss' })
export class Contact {
  readonly profile = PROFILE;
}
