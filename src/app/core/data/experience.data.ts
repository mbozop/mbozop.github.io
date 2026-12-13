import type { Experience } from '../models/experience.model';

// Source: the CV already distributed with this portfolio. Review before publication.
export const EXPERIENCES: readonly Experience[] = [
  {
    "id": "citiaps",
    "company": "CITIAPS",
    "position": {
      "es": "Desarrollador Web Full-Stack",
      "en": "Full-Stack Web Developer"
    },
    "employmentType": "other",
    "location": {
      "es": "Estación Central, Chile · Remoto",
      "en": "Estación Central, Chile · Remote"
    },
    "startDate": "2024-12",
    "endDate": null,
    "description": {
      "es": "Desarrollo y mantenimiento de plataformas institucionales, integraciones y funcionalidades de negocio.",
      "en": "Development and maintenance of institutional platforms, integrations and business features."
    },
    "responsibilities": [
      {
        "es": "Desarrollo y mantenimiento de la línea de producto del Sistema de Títulos y Grados de la Universidad de Santiago.",
        "en": "Development and maintenance of the University of Santiago’s degree and diploma system product line."
      },
      {
        "es": "Implementación de informes, dashboards, filtros por perfil y validaciones de negocio en una plataforma JUNAEB.",
        "en": "Implementation of reports, dashboards, profile-based filters and business validations on a JUNAEB platform."
      },
      {
        "es": "Desarrollo de APIs de integración, flujos de negocio y funcionalidades de gestión documental.",
        "en": "Development of integration APIs, business workflows and document management features."
      }
    ],
    "achievements": [],
    "technologyIds": []
  },
  {
    "id": "usach-teaching",
    "company": "Universidad de Santiago de Chile",
    "position": {
      "es": "Ayudante de Proyecto de Ingeniería Informática",
      "en": "Computer Engineering Project Teaching Assistant"
    },
    "employmentType": "other",
    "location": {
      "es": "Estación Central, Chile",
      "en": "Estación Central, Chile"
    },
    "startDate": "2024-09",
    "endDate": "2025-12",
    "description": {
      "es": "Apoyo a equipos en la elaboración y presentación de propuestas tecnológicas.",
      "en": "Support for teams developing and presenting technology proposals."
    },
    "responsibilities": [
      {
        "es": "Acompañamiento a equipos en la formulación de soluciones para necesidades relevantes.",
        "en": "Guidance for teams formulating solutions to relevant needs."
      },
      {
        "es": "Actualización del material de la asignatura en mercado, ingeniería, aspectos legales y financieros, y prototipado.",
        "en": "Updating course material on market analysis, engineering, legal and financial aspects, and prototyping."
      }
    ],
    "achievements": [],
    "technologyIds": []
  },
  {
    "id": "cai-usach",
    "company": "CAI Usach",
    "position": {
      "es": "Desarrollador Web",
      "en": "Web Developer"
    },
    "employmentType": "other",
    "location": {
      "es": "Estación Central, Chile",
      "en": "Estación Central, Chile"
    },
    "startDate": "2023-03",
    "endDate": "2023-08",
    "description": {
      "es": "Desarrollo de CAI Check, aplicación web para la gestión y validación de documentos de capacitación.",
      "en": "Development of CAI Check, a web application for managing and validating training documents."
    },
    "responsibilities": [
      {
        "es": "Generación y validación de certificados de aprobación y actas de calificaciones.",
        "en": "Generation and validation of completion certificates and grade records."
      },
      {
        "es": "Implementación de módulos de administración de usuarios, participantes, empresas y cursos.",
        "en": "Implementation of administration modules for users, participants, companies and courses."
      }
    ],
    "achievements": [],
    "technologyIds": []
  }
];
