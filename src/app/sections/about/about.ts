import { Component } from '@angular/core';
import { PROFILE } from '../../core/data/profile.data';
@Component({ selector: 'app-about', imports: [], templateUrl: './about.html', styleUrl: './about.scss' })
export class About {
  readonly profile = PROFILE;
  readonly code = JSON.stringify({ name: PROFILE.fullName, role: "Software Developer", focus: ["Backend", "Integration", "Automation"], location: "Chile" }, null, 2);
}
