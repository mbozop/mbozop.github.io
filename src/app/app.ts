import { Component } from '@angular/core';
import { Navbar } from './layout/navbar/navbar';
import { Hero } from './sections/hero/hero';

import { Expertise } from './sections/expertise/expertise';
import { About } from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Projects } from './sections/projects/projects';
import { Technologies } from './sections/technologies/technologies';
import { Contact } from './sections/contact/contact';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Expertise, About, Experience, Projects, Technologies, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
