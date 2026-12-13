import type { Expertise } from '../models/expertise.model';
export const EXPERTISE: readonly Expertise[] = [
  {
    "id": "backend",
    "title": {
      "es": "Desarrollo Backend",
      "en": "Backend Development"
    },
    "description": {
      "es": "Servicios y APIs robustos, con foco en mantenibilidad y diseño de datos.",
      "en": "Robust services and APIs focused on maintainability and data design."
    },
    "icon": "server",
    "technologyIds": [
      "go",
      "python",
      "postgresql"
    ]
  },
  {
    "id": "integration",
    "title": {
      "es": "Integración de Sistemas",
      "en": "Systems Integration"
    },
    "description": {
      "es": "Conexión de aplicaciones y fuentes de datos mediante interfaces e integraciones.",
      "en": "Connecting applications and data sources through interfaces and integrations."
    },
    "icon": "workflow",
    "technologyIds": [
      "go",
      "python",
      "postman"
    ]
  },
  {
    "id": "automation",
    "title": {
      "es": "Automatización de Procesos",
      "en": "Process Automation"
    },
    "description": {
      "es": "Soluciones para reducir tareas repetitivas y mejorar la eficiencia operativa.",
      "en": "Solutions to reduce repetitive tasks and improve operational efficiency."
    },
    "icon": "bot",
    "technologyIds": [
      "python"
    ]
  }
];
