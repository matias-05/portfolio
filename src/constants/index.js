import orilla from "../assets/orilla.webp";
import swish from "../assets/swish.webp";
// NUEVO: Importa la captura/mockup de Altos Web Moderna
import altos from "../assets/altos.webp";
import budin from "../assets/budin.webp";
import gym from "../assets/proyecto-gym.webp";
import todo from "../assets/todo.webp";

export const PROJECTS = [
  {
    id: 1,
    title: "Orilla Mates",
    description:
      "Proyecto e-commerce para la venta de mates, termos, bombillas, etc.",
    frontend: ["React", "React Router", "Tailwind"],
    backend: ["Node.js"],
    db: ["Firebase"],
    link: "https://github.com/matias-05/orilla-mates",
    linkPag: "https://orilla-mates.vercel.app/",
    image: orilla,
  },
  {
    id: 2,
    title: "Swish",
    description: "Proyecto e-commerce para la venta de accesorios deportivos.",
    frontend: ["React", "React Router", "Tailwind"],
    backend: ["Node.js"],
    db: ["Firebase"],
    link: "https://github.com/matias-05/swish",
    linkPag: "https://swish-parana.vercel.app/",
    image: swish,
  },
  {
    id: 3,
    title: "Altos Web Moderna",
    description:
      "Rediseño de la web de una liga de fútbol amateur de Paraná. Obtención y normalización de datos mediante web scraping del sitio original para renderizarlos en un frontend moderno y veloz.",
    frontend: ["React", "Tailwind CSS", "TypeScript", "Framer Motion"],
    backend: ["Node.js", "Web Scraping / Scraping API"],
    db: [],
    link: "https://github.com/matias-05/altos-web-moderna",
    linkPag: "https://altos-web-moderna.vercel.app/",
    image: altos,
  },
  {
    id: 4,
    title: "Rincón Del Budín",
    description: "Proyecto e-commerce para la venta de budines",
    frontend: ["React", "React Router", "Tailwind"],
    backend: ["Node.js"],
    db: ["Firebase"],
    link: "https://github.com/matias-05/proyecto-budin",
    linkPag: "https://rincon-del-budin.vercel.app/",
    image: budin,
  },
  {
    id: 5,
    title: "Gym Manager App",
    description:
      "Sitio Web para la gestión de rutinas, en donde se pueden crear rutinas con ejercicios y editarlas o borrarlas.",
    frontend: ["React", "Material UI", "Axios", "React Router"],
    backend: ["Python", "FastAPI", "SQLModel/SQLAlchemy", "Pydantic"],
    db: ["PostgreSQL"],
    link: "https://github.com/matias-05/proyecto-gym",
    image: gym,
  },
  {
    id: 6,
    title: "To Do App",
    description:
      "Sitio Web para la gestión de tareas, que permite crearlas, asignarlas a personas, marcarlas como completadas o borrarlas.",
    frontend: ["Vaadin Flow"],
    backend: ["Java", "Spring Boot", "Maven"],
    db: ["PostgreSQL"],
    link: "https://github.com/matias-05/to-do-app",
    image: todo,
  },
];
