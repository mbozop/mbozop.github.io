import type { ProfessionalProfile } from '../models/profile.model';
export const PROFILE: ProfessionalProfile = {
  "firstName": "Matías",
  "fullName": "Matías Bozo",
  "greeting": {
    "es": "¡Hola! Soy",
    "en": "Hi! I'm"
  },
  "headline": {
    "es": "Desarrollador de software enfocado en backend, integración y automatización.",
    "en": "Software developer focused on backend, integration, and automation."
  },
  "description": {
    "es": "Construyo soluciones robustas, automatizo procesos y conecto sistemas para generar impacto real.",
    "en": "I build robust solutions, automate processes, and connect systems to create real impact."
  },
  "about": [
    {
      "es": "Soy Ingeniero Civil en Informática de la Universidad de Santiago de Chile, con experiencia en desarrollo de software full-stack, aplicaciones web e integración de APIs. Me interesa diseñar soluciones que respondan a necesidades concretas y que sean mantenibles en el tiempo.",
      "en": "I am a Computer Engineering graduate from the University of Santiago, Chile, with experience in full-stack software development, web applications and API integration. I am interested in designing maintainable solutions that address concrete needs."
    },
    {
      "es": "He participado en el desarrollo de plataformas institucionales, funcionalidades de gestión documental, informes y mejoras de procesos. Valoro la autonomía, la organización y el trabajo colaborativo, junto con el aprendizaje continuo.",
      "en": "I have contributed to institutional platforms, document management features, reporting and process improvements. I value autonomy, organization, collaboration and continuous learning."
    }
  ],
  "location": {
    "es": "Chile",
    "en": "Chile"
  },
  "cvPath": "documents/cv-matias-bozo.pdf",
  "socialLinks": [
    {
      "platform": "github",
      "label": "GitHub",
      "url": "https://github.com/mbozop"
    },
    {
      "platform": "linkedin",
      "label": "LinkedIn",
      "url": "https://linkedin.com/in/matiasbozo"
    },
    {
      "platform": "email",
      "label": "Correo",
      "url": "mailto:matias.bozo.p@usach.cl"
    }
  ]
};
