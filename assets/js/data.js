// =========================================
// DATOS DEL PORTAFOLIO - JHOMAYRA MAMANI CHOQUETICLLA
// =========================================

const portfolioData = {
  // Información personal
  personal: {
    name: "Jhomayra Mamani Choqueticlla",
    nickname: "Jhomayra",
    title: "Desarrolladora web y estudiante de Ingeniería de Sistemas",
    email: "jhomymch03@gmail.com",
    phone: "+591 72419429",
    location: "Sucre, Bolivia",
    university: "UNIVALLE",
    universityUrl: "https://www.univalle.edu/",
    semester: "Sexto Semestre",
    career: "Ingeniería de Sistemas",
    age: 20,
    experience: 3,
    completedProjects: 8,
    technologies: 24,
    dedication: 100
  },

  // Roles para el efecto de typing
  roles: [
    "Desarrolladora web",
    "Estudiante de Ingeniería de Sistemas", 
    "Desarrolladora Python",
    "Desarrolladora Full Stack",
    "Programadora en formación"
  ],

  // Habilidades técnicas
  skills: {
    frontend: [
      { name: "HTML5", percentage: 90 },
      { name: "CSS3", percentage: 88 },
      { name: "JavaScript", percentage: 85 },
      { name: "Bootstrap", percentage: 95 },
      { name: "React", percentage: 70 }
    ],
    backend: [
      { name: "Python", percentage: 85 },
      { name: "FastAPI", percentage: 75 },
      { name: "SQLite", percentage: 75 },
      { name: "Supabase", percentage: 70 },
      { name: "Firebase", percentage: 75 },
      { name: "API REST", percentage: 75 },
      { name: "MySQL", percentage: 65 },
      { name: "JSON", percentage: 80 },
      { name: "SQL Server", percentage: 65 }
    ],
    tools: [
      { name: "Git", percentage: 80 },
      { name: "GitHub", percentage: 80 },
      { name: "VS Code", percentage: 95 },
      { name: "Windows", percentage: 85 },
      { name: "Linux", percentage: 80 },
      { name: "Figma", percentage: 60 },
      { name: "Postman", percentage: 70 },
      { name: "Android Studio", percentage: 70 },
      { name: "Unity", percentage: 60 },
      { name: "GNS3", percentage: 60 }
    ]
  },

  // Proyectos
  projects: [
    {
      id: 1,
      title: "Diseño de aerolínea para compra de pasajes",
      description: "Interfaz web para explorar opciones de vuelo y representar el proceso de compra de pasajes dentro de Bolivia. Fue desarrollada como una propuesta frontend independiente, sin base de datos.",
      image: null,
      category: "university",
      tags: ["HTML", "CSS", "JavaScript"],
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Diseño de interfaz para una aerolínea",
        "Flujo visual para compra de pasajes",
        "Información de viajes en Bolivia",
        "Diseño responsive",
        "Sin conexión a base de datos"
      ],
      links: {
        demo: "https://jhomayra21.github.io/PROYECTO-INTEGRADOR/",
        github: "https://github.com/Jhomayra21/PROYECTO-INTEGRADOR",
        live: "https://jhomayra21.github.io/PROYECTO-INTEGRADOR/"
      },
      status: "completed",
      date: "2026"
    },
    {
      id: 2,
      title: "Sistema de veterinaria multiplataforma",
      description: "Solución para administrar una veterinaria, creada con React y adaptada para entornos web y de escritorio, con almacenamiento respaldado por SQL Server.",
      image: null,
      category: "university",
      tags: ["React", "SQL Server", "Web", "Escritorio"],
      technologies: ["React", "SQL Server"],
      features: ["Gestión veterinaria", "Aplicación web", "Aplicación de escritorio", "Base de datos SQL Server"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 3,
      title: "Sistema de veterinaria en C#",
      description: "Programa de escritorio orientado a organizar la gestión de una veterinaria, construido en C# y conectado con una base de datos de SQL Server.",
      image: null,
      category: "university",
      tags: ["C#", "SQL Server", "Escritorio"],
      technologies: ["C#", "SQL Server"],
      features: ["Aplicación de escritorio", "Gestión veterinaria", "Base de datos SQL Server"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 4,
      title: "Sistema de titulaciones UNIVALLE",
      description: "Plataforma web y móvil pensada para facilitar el seguimiento de los procesos de titulación en UNIVALLE. Su desarrollo continúa actualmente.",
      image: null,
      category: "university",
      tags: ["Web", "Móvil", "En proceso"],
      technologies: ["Web", "Desarrollo móvil"],
      features: ["Aplicación web", "Aplicación móvil", "Gestión de titulaciones", "Proyecto en proceso"],
      links: { demo: null, github: null, live: null },
      status: "in-progress",
      date: "2026"
    },
    {
      id: 5,
      title: "Sistema de hojas de ruta",
      description: "Aplicación web creada para organizar, consultar y administrar información relacionada con hojas de ruta.",
      image: null,
      category: "university",
      tags: ["Web"],
      technologies: ["Desarrollo web"],
      features: ["Aplicación web", "Gestión de hojas de ruta"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 6,
      title: "Procesamiento digital de imágenes",
      description: "Sistema de análisis de imágenes que identifica placas vehiculares y extrae los caracteres alfanuméricos que contienen.",
      image: null,
      category: "university",
      tags: ["Procesamiento de imágenes", "Reconocimiento de placas"],
      technologies: ["Procesamiento digital de imágenes", "Reconocimiento de caracteres"],
      features: ["Reconocimiento de placas", "Lectura de números", "Lectura de letras", "Procesamiento de imágenes"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 7,
      title: "Carrito controlado desde el celular",
      description: "Prototipo de Internet de las Cosas compuesto por un carrito controlado a distancia desde el celular mediante una placa Arduino.",
      image: null,
      category: "personal",
      tags: ["IoT", "Arduino", "Móvil"],
      technologies: ["Arduino", "IoT", "Control móvil"],
      features: ["Carrito controlado desde el celular", "Proyecto IoT", "Integración con Arduino"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 8,
      title: "Dispensador automático de comida para animales",
      description: "Prototipo IoT que automatiza la entrega de alimento para animales utilizando una placa ESP32.",
      image: null,
      category: "personal",
      tags: ["IoT", "ESP32", "Automatización"],
      technologies: ["ESP32", "IoT", "Automatización"],
      features: ["Dispensado automático de comida", "Proyecto IoT", "Uso de ESP32"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2025"
    },
    {
      id: 9,
      title: "Conversor de sistemas numéricos",
      description: "Uno de mis primeros trabajos de programación: una herramienta en C# para transformar valores entre los sistemas binario, hexadecimal, decimal y octal.",
      image: null,
      category: "personal",
      tags: ["C#", "Binario", "Hexadecimal", "Decimal", "Octal"],
      technologies: ["C#"],
      features: ["Conversión binaria", "Conversión hexadecimal", "Conversión decimal", "Conversión octal"],
      links: { demo: null, github: null, live: null },
      status: "completed",
      date: "2023"
    }
  ],

  // Certificaciones
  certifications: [
    { title: "Fundamentos de IA con IBM SkillsBuild", issuer: "Cisco", date: "9 de diciembre de 2024" },
    { title: "Fundamentos de la Inteligencia Artificial", issuer: "IBM SkillsBuild", date: "9 de diciembre de 2024" },
    { title: "CCNA: Introducción a las redes", issuer: "Cisco", date: "16 de junio de 2026" },
    { title: "Introducción a la ciberseguridad", issuer: "Cisco", date: "8 de diciembre de 2024" },
    { title: "Introducción a la IA moderna", issuer: "Cisco", date: "22 de octubre de 2025" },
    { title: "Networking Academy Learn-A-Thon 2024", issuer: "Cisco", date: "30 de enero de 2025" },
    { title: "Learning A-Thon de la Academia de Networking 2025", issuer: "Cisco", date: "14 de enero de 2026" },
    { title: "Esenciales de Python 1", issuer: "Cisco", date: "27 de octubre de 2024" },
    { title: "Uso de ordenadores y dispositivos móviles", issuer: "Cisco", date: "1 de noviembre de 2025" },
    { title: "Database Design - Español", issuer: "Oracle Academy / UNIVALLE", date: "29 de mayo de 2025" }
  ],

  // Redes sociales
  social: {
    github: {
      url: "https://github.com/Jhomayra21",
      icon: "fab fa-github"
    },
    instagram: {
      url: "https://www.instagram.com/jhomayramc/",
      icon: "fab fa-instagram"
    },
    email: {
      url: "mailto:jhomymch03@gmail.com",
      icon: "fas fa-envelope"
    },
    phone: {
      url: "tel:+59172419429",
      icon: "fas fa-phone"
    }
  },

  // Configuración de la aplicación
  config: {
    typingSpeed: 100,
    typingDelay: 2000,
    animationDuration: 800,
    scrollOffset: 100,
    projectsPerPage: 9,
    autoSave: true,
    theme: 'light' // 'light' | 'dark'
  },

  // Textos del sitio
  texts: {
    hero: {
      greeting: "Hola, soy",
      description: "Soy estudiante de Ingeniería de Sistemas en UNIVALLE y desarrolladora web en formación. Me interesa crear soluciones digitales funcionales, claras y eficientes."
    },
    about: {
      title: "Sobre mí",
      subtitle: "Conoce más sobre mi trayectoria y pasiones",
      intro: "¡Hola! Soy Jhomayra Mamani Choqueticlla",
      description1: "Actualmente curso el sexto semestre de Ingeniería de Sistemas en la Universidad del Valle (UNIVALLE). Mi preparación abarca frontend con HTML, CSS, JavaScript, Bootstrap y React, junto con conocimientos de backend y bases de datos.",
      description2: "Soy una persona creativa, responsable y autodidacta, con interés constante por seguir aprendiendo. Me gusta convertir retos tecnológicos en soluciones prácticas y desarrollar proyectos que respondan a necesidades reales."
    },
    skills: {
      title: "Habilidades Técnicas",
      subtitle: "Tecnologías que domino y herramientas que utilizo"
    },
    projects: {
      title: "Mis Proyectos",
      subtitle: "Una muestra de mi trabajo y experiencia",
      filters: {
        all: "Todos",
        university: "Universitarios",
        freelance: "Freelance", 
        personal: "Personales"
      }
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Tienes un proyecto en mente? ¡Hablemos!",
      form: {
        name: "Nombre completo",
        email: "Correo electrónico",
        subject: "Asunto",
        message: "Mensaje",
        send: "Enviar Mensaje"
      }
    },
    footer: {
      copyright: "© 2026 Jhomayra Mamani Choqueticlla. Todos los derechos reservados.",
      madeWith: "Desarrollado con ❤️ y mucho café ☕"
    }
  }
};

// Exportar para uso global
if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
