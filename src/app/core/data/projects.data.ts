import type { Project } from '../models/project.model';
export const PROJECTS: readonly Project[] = [
  {
    "id": "portfolio",
    "name": {
      "es": "Portafolio profesional",
      "en": "Professional Portfolio"
    },
    "summary": {
      "es": "Sitio personal desarrollado con Angular y una identidad visual tecnológica.",
      "en": "Personal website built with Angular and a technology-inspired visual identity."
    },
    "description": {
      "es": "Componentes standalone, diseño responsive y visualizaciones SVG y Canvas 2D sin WebGL.",
      "en": "Standalone components, responsive design and SVG and Canvas 2D visuals without WebGL."
    },
    "category": "personal",
    "status": "in-progress",
    "year": 2026,
    "featured": true,
    "technologyIds": [
      "angular",
      "typescript",
      "tailwindcss",
      "github"
    ],
    "highlights": [
      {
        "es": "Sistema de diseño reutilizable",
        "en": "Reusable design system"
      },
      {
        "es": "Animaciones ligeras y accesibles",
        "en": "Lightweight, accessible animations"
      }
    ],
    "repositoryUrl": "https://github.com/mbozop/mbozop.github.io"
  },
  {
    "id": "cai-check",
    "name": {
      "es": "CAI Check",
      "en": "CAI Check"
    },
    "summary": {
      "es": "Aplicación web para generar y validar documentos de capacitación.",
      "en": "Web application for generating and validating training documents."
    },
    "description": {
      "es": "Participé en el desarrollo de funcionalidades de administración y seguimiento de la capacitación en CAI Usach.",
      "en": "I contributed to administration and training tracking features at CAI Usach."
    },
    "category": "professional",
    "status": "not-specified",
    "year": 2023,
    "featured": true,
    "technologyIds": [],
    "highlights": [
      {
        "es": "Certificados de aprobación y actas de calificaciones",
        "en": "Completion certificates and grade records"
      },
      {
        "es": "Administración de usuarios, participantes, empresas y cursos",
        "en": "Administration of users, participants, companies and courses"
      }
    ]
  },
  {
    "id": "institutional-platforms",
    "name": {
      "es": "Plataformas institucionales",
      "en": "Institutional platforms"
    },
    "summary": {
      "es": "Desarrollo full-stack e integración de aplicaciones institucionales.",
      "en": "Full-stack development and integration of institutional applications."
    },
    "description": {
      "es": "Experiencia en funcionalidades de negocio, interoperabilidad y gestión documental en CITIAPS.",
      "en": "Experience with business features, interoperability and document management at CITIAPS."
    },
    "category": "professional",
    "status": "not-specified",
    "featured": true,
    "technologyIds": [],
    "highlights": [
      {
        "es": "APIs e integración de sistemas externos",
        "en": "APIs and external system integration"
      },
      {
        "es": "Informes, dashboards y validaciones de negocio",
        "en": "Reports, dashboards and business validations"
      }
    ]
  }
];
