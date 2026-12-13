import type { Technology } from '../models/technology.model';
export const TECHNOLOGIES = [
  {
    "id": "go",
    "name": "Go",
    "category": "language",
    "icon": "icons/technologies/go.svg",
    "color": "#00ADD8",
    "featured": true
  },
  {
    "id": "python",
    "name": "Python",
    "category": "language",
    "icon": "icons/technologies/python.svg",
    "color": "#3776AB",
    "featured": true
  },
  {
    "id": "javascript",
    "name": "JavaScript",
    "category": "language",
    "icon": "icons/technologies/javascript.svg",
    "color": "#F7DF1E",
    "featured": false
  },
  {
    "id": "typescript",
    "name": "TypeScript",
    "category": "language",
    "icon": "icons/technologies/typescript.svg",
    "color": "#3178C6",
    "featured": false
  },
  {
    "id": "nodejs",
    "name": "Node.js",
    "category": "backend",
    "icon": "icons/technologies/nodejs.svg",
    "color": "#339933",
    "featured": false
  },
  {
    "id": "angular",
    "name": "Angular",
    "category": "frontend",
    "icon": "icons/technologies/angular.svg",
    "color": "#DD0031",
    "featured": false
  },
  {
    "id": "vuejs",
    "name": "Vue.js",
    "category": "frontend",
    "icon": "icons/technologies/vuejs.svg",
    "color": "#42B883",
    "featured": false
  },
  {
    "id": "tailwindcss",
    "name": "Tailwind CSS",
    "category": "frontend",
    "icon": "icons/technologies/tailwindcss.svg",
    "color": "#06B6D4",
    "featured": false
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "category": "database",
    "icon": "icons/technologies/postgresql.svg",
    "color": "#4169E1",
    "featured": true
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "category": "database",
    "icon": "icons/technologies/mongodb.svg",
    "color": "#47A248",
    "featured": false
  },
  {
    "id": "docker",
    "name": "Docker",
    "category": "devops",
    "icon": "icons/technologies/docker.svg",
    "color": "#2496ED",
    "featured": true
  },
  {
    "id": "git",
    "name": "Git",
    "category": "devops",
    "icon": "icons/technologies/git.svg",
    "color": "#F05032",
    "featured": true
  },
  {
    "id": "github",
    "name": "GitHub",
    "category": "devops",
    "icon": "icons/technologies/github.svg",
    "color": "#F1F5F9",
    "featured": false
  },
  {
    "id": "linux",
    "name": "Linux",
    "category": "devops",
    "icon": "icons/technologies/linux.svg",
    "color": "#FCC624",
    "featured": false
  },
  {
    "id": "postman",
    "name": "Postman",
    "category": "tool",
    "icon": "icons/technologies/postman.svg",
    "color": "#FF6C37",
    "featured": false
  }
] as const satisfies readonly Technology[];
export type TechnologyId = (typeof TECHNOLOGIES)[number]['id'];
const technologyMap = new Map<string, Technology>(TECHNOLOGIES.map(t => [t.id, t]));
export function getTechnologyById(id: string): Technology | undefined { return technologyMap.get(id); }
export function getTechnologiesByIds(ids: readonly string[]): Technology[] { return ids.map(getTechnologyById).filter((t): t is Technology => t !== undefined); }
