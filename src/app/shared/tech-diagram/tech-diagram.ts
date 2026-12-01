import { Component } from '@angular/core';

interface TechnologyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  connection: string;
}

@Component({
  selector: 'app-tech-diagram',
  imports: [],
  templateUrl: './tech-diagram.html',
  styleUrl: './tech-diagram.scss',
})
export class TechDiagram {
  readonly nodes: TechnologyNode[] = [
    {
      id: 'database',
      label: 'DATABASE',
      x: 105,
      y: 75,
      connection: 'M145 75H175Q190 75 190 90L220 179',
    },
    {
      id: 'rpa',
      label: 'RPA',
      x: 62,
      y: 230,
      connection: 'M102 230H190',
    },
    {
      id: 'api',
      label: 'REST API',
      x: 105,
      y: 385,
      connection: 'M145 385H175Q190 385 190 370L220 281',
    },
    {
      id: 'cloud',
      label: 'CLOUD',
      x: 435,
      y: 75,
      connection: 'M320 179L350 90Q350 75 365 75H395',
    },
    {
      id: 'cicd',
      label: 'CI/CD',
      x: 478,
      y: 230,
      connection: 'M350 230H438',
    },
    {
      id: 'data',
      label: 'DATA',
      x: 435,
      y: 385,
      connection: 'M320 281L350 370Q350 385 365 385H395',
    },
  ];
}