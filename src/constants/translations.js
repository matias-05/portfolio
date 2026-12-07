export const TRANSLATIONS = {
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      available: "Disponible para nuevas oportunidades",
      role: "Desarrollador Full Stack",
      bio: "Desarrollador Full Stack con base en Paraná, Entre Ríos. Diseño y construyo aplicaciones web escalables, claras y enfocadas en resolver necesidades reales.",
      downloadCv: "Descargar CV",
      cvFile: "/matias-fernandez-cv.pdf",
      cvFileName: "CV-Matias-Fernandez-ES.pdf",
      scrollNext: "Mira mi experiencia",
    },
    experience: {
      badge: "Trayectoria",
      title: "Experiencia Profesional",
      scrollNext: "Mira mis proyectos",
      items: [
        {
          id: 1,
          rol: "Desarrollador Full Stack",
          empresa: "Capasso Tech",
          fecha: "Junio 2026 - Septiembre 2026 (4 meses)",
          descripcion:
            "Desarrollo y mantenimiento del sistema “Vialto”, orientado a la gestión de empresas de transporte y logística. El frontend está desarrollado con React, mientras que el backend está construido en NestJS y empleando Prisma como ORM. Mis principales aportes incluyen la implementación de reglas de negocio complejas (como el cálculo proporcional de pagos a transportistas) y validaciones en el módulo de combustible. Además, trabajé en la normalización de filtros de búsqueda y el desarrollo de accesos dinámicos multitenant, mejorando la robustez y consistencia general del sistema.",
          tecnologias: ["TypeScript", "React", "NestJS", "Prisma ORM"],
        },
      ],
    },
    projects: {
      badge: "Trabajo seleccionado",
      title: "Proyectos Destacados",
      viewWeb: "Ver Web",
      scrollNext: "Contáctame",
      descriptions: {
        1: "Proyecto e-commerce para la venta de mates, termos, bombillas, etc.",
        2: "Proyecto e-commerce para la venta de accesorios deportivos.",
        3: "Rediseño moderno del sitio web de una liga de fútbol de Paraná. Consumo y procesamiento de datos de la página original para renderizarlos en una interfaz rápida, optimizada y 100% responsive.", // NUEVO (Altos Web)
        4: "Proyecto e-commerce para la venta de budines.",
        5: "Sitio Web para la gestión de rutinas, en donde se pueden crear rutinas con ejercicios y editarlas o borrarlas.",
        6: "Sitio Web para la gestión de tareas, que permite crearlas, asignarlas a personas, marcarlas como completadas o borrarlas.",
      },
    },
    contact: {
      badge: "Contacto",
      title: "¿Hablamos?",
      subtitle:
        "Actualmente estoy buscando nuevas oportunidades. Si tenés alguna pregunta o propuesta, mi bandeja de entrada está abierta.",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailLabel: "Email",
      emailPlaceholder: "tu@email.com",
      messageLabel: "Mensaje",
      messagePlaceholder: "¿En qué puedo ayudarte?",
      submit: "Enviar mensaje",
      sending: "Enviando...",
      success: "¡Mensaje enviado con éxito! Te responderé pronto.",
      error: "No se pudo enviar el mensaje. Intentá de nuevo más tarde.",
      backToTop: "Volver arriba",
    },
  },

  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      available: "Available for new opportunities",
      role: "Full Stack Developer",
      bio: "Full Stack Developer based in Paraná, Entre Ríos, Argentina. I design and build scalable, clean web applications focused on solving real-world needs.",
      downloadCv: "Download CV",
      cvFile: "/matias-fernandez-cv-en.pdf",
      cvFileName: "CV-Matias-Fernandez-EN.pdf",
      scrollNext: "View my experience",
    },
    experience: {
      badge: "Career",
      title: "Work Experience",
      scrollNext: "View my projects",
      items: [
        {
          id: 1,
          rol: "Full Stack Developer",
          empresa: "Capasso Tech",
          fecha: "June 2026 - September 2026 (4 months)",
          descripcion:
            "Development and maintenance of “Vialto”, a platform designed for transport and logistics management. The frontend is built with React, while the backend runs on NestJS using Prisma as the ORM. My main contributions include implementing complex business rules (such as proportional carrier payment calculations) and validations in the fuel module. I also standardized search filters and built dynamic multi-tenant access controls, improving the overall robustness and consistency of the system.",
          tecnologias: ["TypeScript", "React", "NestJS", "Prisma ORM"],
        },
      ],
    },
    projects: {
      badge: "Selected work",
      title: "Featured Projects",
      viewWeb: "Live Demo",
      scrollNext: "Contact me",
      descriptions: {
        1: "E-commerce web app for selling mates, thermoses, bombillas, and accessories.",
        2: "E-commerce web app for selling sports accessories.",
        3: "Modern redesign of an amateur soccer league website from Paraná. Consuming and parsing data from the original site to render it in a high-performance, fully optimized, and responsive frontend.", // NUEVO (Altos Web)
        4: "E-commerce web app for selling homemade pound cakes.",
        5: "Web application for managing workout routines, allowing users to create, edit, and delete exercise plans.",
        6: "Task management web app to create tasks, assign them to people, mark them as completed, or delete them.",
      },
    },
    contact: {
      badge: "Contact",
      title: "Let's talk",
      subtitle:
        "I'm currently looking for new opportunities. Whether you have a question or a proposal, my inbox is open.",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      messageLabel: "Message",
      messagePlaceholder: "How can I help you?",
      submit: "Send message",
      sending: "Sending...",
      success: "Message sent successfully! I'll get back to you soon.",
      error: "Could not send message. Please try again later.",
      backToTop: "Back to top",
    },
  },
};
