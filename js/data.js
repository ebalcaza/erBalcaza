/* ==========================================================================
   DATOS DEL SITIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para personalizar el sitio.
   Reemplaza los textos de ejemplo por tu información real.
   Las imágenes van en la carpeta /img (puedes usar .jpg, .png, .webp, .svg).
   ========================================================================== */

const PERFIL = {
  nombre: "Tu Nombre",
  titulo: "Desarrollador de Software",
  ubicacion: "Tu Ciudad, Tu País",
  email: "tu-correo@ejemplo.com",
  github: "https://github.com/tu-usuario",
  linkedin: "https://www.linkedin.com/in/tu-usuario",

  // Foto principal (sección Bienvenido)
  fotoPrincipal: "img/perfil.svg",

  // Galería de fotos (sección Conóceme). Agrega todas las que quieras.
  fotos: [
    { src: "img/perfil.svg", alt: "Foto de perfil" },
    { src: "img/foto-2.svg", alt: "Otra foto mía" },
    { src: "img/foto-3.svg", alt: "Una foto más" },
  ],

  // ---- Bienvenido ----
  saludo: "¡Hola, viajero digital! 👋",
  mensajeBienvenida:
    "Llegaste al lugar correcto (o al menos a uno muy colorido). Ponete cómodo, " +
    "prepará un mate 🧉 o un café ☕ y explorá: acá no hay bugs… solo features sorpresa.",
  presentacionCorta:
    "Soy Tu Nombre, desarrollador de software apasionado por crear soluciones " +
    "digitales simples, útiles y con buena onda.",

  datosCuriosos: [
    "Mi primer “Hola Mundo” funcionó al tercer intento. Desde entonces, nunca más paré.",
    "Creo firmemente que los puntos y comas tienen sentimientos.",
    "Puedo depurar código a las 2 AM, pero no encontrar las llaves de casa.",
    "Mi teclado favorito es el que hace click-click-click.",
  ],

  // ---- Conóceme ----
  sobreMi: [
    "Escribe aquí quién eres: tu nombre, de dónde eres y qué te motiva. " +
      "Cuenta brevemente cómo llegaste al mundo de la tecnología.",
    "Agrega un segundo párrafo con lo que haces hoy, qué tipo de proyectos " +
      "disfrutas y hacia dónde quieres crecer profesionalmente.",
  ],

  datos: [
    { icono: "fa-solid fa-location-dot", etiqueta: "De", valor: "Tu Ciudad, Tu País" },
    { icono: "fa-solid fa-cake-candles", etiqueta: "Edad", valor: "XX años" },
    { icono: "fa-solid fa-language", etiqueta: "Idiomas", valor: "Español, Inglés" },
    { icono: "fa-solid fa-briefcase", etiqueta: "Rol", valor: "Desarrollador de Software" },
  ],

  formacion: [
    {
      titulo: "Título / Carrera",
      institucion: "Nombre de la institución",
      periodo: "2020 – Actualidad",
      descripcion: "Breve descripción de lo que estudiaste o estás estudiando.",
    },
    {
      titulo: "Curso o certificación",
      institucion: "Plataforma / Institución",
      periodo: "2019",
      descripcion: "Describe qué aprendiste en este curso.",
    },
  ],

  experiencia: [
    {
      puesto: "Puesto actual",
      empresa: "Empresa",
      periodo: "2023 – Actualidad",
      descripcion: "Tus responsabilidades y logros principales.",
    },
    {
      puesto: "Puesto anterior",
      empresa: "Empresa anterior",
      periodo: "2021 – 2023",
      descripcion: "Qué hacías y qué aprendiste.",
    },
  ],
};

/* --------------------------------------------------------------------------
   PROYECTOS DIGITALES
   - id: identificador único, sin espacios (se usa en la URL del detalle)
   - repositorio / web: deja "" si no existe y el botón no se mostrará
   -------------------------------------------------------------------------- */
const PROYECTOS = [
  {
    id: "proyecto-uno",
    titulo: "Proyecto Uno",
    imagen: "img/proyecto-1.svg",
    resumen: "Una aplicación web que resuelve un problema cotidiano de forma simple.",
    descripcion: [
      "Describe aquí el proyecto en detalle: qué problema resuelve, para quién es y cómo funciona.",
      "Puedes agregar más párrafos contando los desafíos que enfrentaste y cómo los resolviste.",
    ],
    tecnologias: ["JavaScript", "HTML", "CSS"],
    rol: "Desarrollador full stack",
    fecha: "2025",
    repositorio: "https://github.com/tu-usuario/proyecto-uno",
    web: "https://tu-usuario.github.io/proyecto-uno",
  },
  {
    id: "proyecto-dos",
    titulo: "Proyecto Dos",
    imagen: "img/proyecto-2.svg",
    resumen: "API y panel de administración para gestionar datos de forma eficiente.",
    descripcion: [
      "Detalle del proyecto dos.",
      "Tecnologías, arquitectura, resultados obtenidos, etc.",
    ],
    tecnologias: ["C#", "SQL", "Docker"],
    rol: "Backend developer",
    fecha: "2024",
    repositorio: "https://github.com/tu-usuario/proyecto-dos",
    web: "",
  },
  {
    id: "proyecto-tres",
    titulo: "Proyecto Tres",
    imagen: "img/proyecto-3.svg",
    resumen: "Herramienta de análisis de datos con visualizaciones interactivas.",
    descripcion: ["Detalle del proyecto tres."],
    tecnologias: ["Python", "SQL"],
    rol: "Desarrollador",
    fecha: "2023",
    repositorio: "",
    web: "",
  },
];

/* --------------------------------------------------------------------------
   MIS CONOCIMIENTOS
   Iconos de https://devicon.dev (clase "devicon-xxx colored")
   o de https://fontawesome.com/icons (clase "fa-solid fa-xxx").
   -------------------------------------------------------------------------- */
const HABILIDADES = [
  { nombre: "Python", icono: "devicon-python-plain colored", categoria: "Lenguajes" },
  { nombre: "C++", icono: "devicon-cplusplus-plain colored", categoria: "Lenguajes" },
  { nombre: "C#", icono: "devicon-csharp-plain colored", categoria: "Lenguajes" },
  { nombre: "JavaScript", icono: "devicon-javascript-plain colored", categoria: "Lenguajes" },
  { nombre: "SQL", icono: "fa-solid fa-database", categoria: "Lenguajes" },
  { nombre: "GitHub", icono: "devicon-github-original", categoria: "Herramientas" },
  { nombre: "Docker", icono: "devicon-docker-plain colored", categoria: "Herramientas" },
  { nombre: "UI / UX", icono: "devicon-figma-plain colored", categoria: "Diseño" },
];

/* --------------------------------------------------------------------------
   MIS GUSTOS
   -------------------------------------------------------------------------- */
const GUSTOS = {
  musica: [
    { icono: "fa-solid fa-guitar", nombre: "Rock nacional", detalle: "Artistas o bandas favoritas." },
    { icono: "fa-solid fa-headphones", nombre: "Lo-fi para programar", detalle: "El combustible de mis sesiones de código." },
    { icono: "fa-solid fa-compact-disc", nombre: "Tu género favorito", detalle: "Cuenta qué escuchas y por qué." },
  ],
  actividades: [
    { icono: "fa-solid fa-person-running", nombre: "Deporte", detalle: "Qué deporte practicas." },
    { icono: "fa-solid fa-gamepad", nombre: "Videojuegos", detalle: "Tus juegos favoritos." },
    { icono: "fa-solid fa-book-open", nombre: "Lectura", detalle: "Libros que recomiendas." },
    { icono: "fa-solid fa-camera", nombre: "Fotografía", detalle: "Otra actividad que disfrutes." },
  ],
  compartir: [
    { icono: "fa-solid fa-lightbulb", nombre: "Una recomendación", detalle: "Algo que te gustaría compartir con quien visita tu sitio." },
    { icono: "fa-solid fa-quote-left", nombre: "Una frase", detalle: "“Primero resuelve el problema. Luego escribe el código.” — John Johnson" },
  ],
};
