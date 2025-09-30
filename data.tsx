import { BookText, CodeSquare, HomeIcon, UserRound, Linkedin, Workflow, Crop, Computer, Book, Rocket, Github, Instagram } from "lucide-react";

export const socialNetworks = [
    {
        id: 1,
        logo: <Linkedin size={30} strokeWidth={1} />,
        src: "https://www.linkedin.com/in/joseenriquecastillo/",
    },
    {
        id: 2,
        logo: <Github size={30} strokeWidth={1} />,
        src: "https://github.com/kikecastillocolombia",
    },
    {
        id: 3,
        logo: <Instagram size={30} strokeWidth={1} />,
        src: "https://www.instagram.com/enriquecastiyosoy",
    },
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",        
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    /*{
        id: 5,
        title: "Home",
        icon: <Speech size={25} color="#fff" strokeWidth={1} />,
        link: "/testimonials",
    },*/
];

export const dataAboutPage = [
    {
        id: 1,
        title: "Bootcamp de Inteligencia Artificial",
        subtitle: "Talento Tech",
        description: " Aprender a desarrollar soluciones de inteligencia artificial utilizando técnicas avanzadas para resolver problemas complejos en diversos dominios.",
        date: "Actual",
    },
    {
        id: 2,
        title: "Ciencia de datos con Python",
        subtitle: "Allura Latam & Oracle",
        description: "Aprender a analizar y visualizar datos utilizando Python, aplicando técnicas de ciencia de datos para extraer información valiosa y tomar decisiones informadas.",
        date: "Ago 2025",
    },
    {
        id: 3,
        title: "Python",
        subtitle: "Cisco Networking Academy",
        description: "Aprender a programar en Python, incluyendo estructuras de datos, programación orientada a objetos y desarrollo de aplicaciones.",
        date: " May 2025",
    },
    {
        id: 4,
        title: "Bootcamp Full Stack Web Developer",
        subtitle: "Henry",
        description: "Aprender a desarrollar aplicaciones web completas, desde el frontend hasta el backend, utilizando tecnologías modernas y mejores prácticas de desarrollo. Especializado en backend con NestJS.",
        date: "Feb 2025",
    },
    
    {
        id: 5,
        title: "Tecnólogo en Análisis y Desarrollo de Software",
        subtitle: "SENA",
        description: "Formación en desarrollo de software, abarcando desde la programación básica hasta el diseño y la implementación de aplicaciones complejas.",
        date: "Dic 2024",
    },
    {
        id: 6,
        title: "Cursos de Programación y Desarrollo Web",
        subtitle: "Platzi",
        description: "Aprender a desarrollar aplicaciones web completas utilizando tecnologías modernas y mejores prácticas de programación.",
        date: "Nov 2023",
    },
    {
        id: 7,
        title: "Curso Marketing Digital",
        subtitle: "Google",
        description: "Aprender a desarrollar estrategias de marketing digital efectivas, utilizando herramientas y técnicas clave para aumentar la visibilidad en línea y alcanzar objetivos comerciales.",
        date: "Jun 2022",
    },
    {
        id: 8,
        title: "Curso Facebook Ads",
        subtitle: "Udemy",
        description: "Aprender a crear, gestionar y optimizar campañas publicitarias en Facebook para maximizar el alcance y la conversión, utilizando estrategias efectivas y análisis de datos.",
        date: "Nov 2021",
    },
    {
        id: 9,
        title: "Curso Creación de Negocios Digitales",
        subtitle: "Domestika",
        description: "Aprender a conceptualizar, planificar y lanzar negocios digitales exitosos, adquiriendo habilidades clave en estrategia, marketing y gestión para destacar en el competitivo mundo en línea.",
        date: "Oct 2020",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 10,
        text: "Lenguajes",
        text2: "HTML, CSS, Javascript, TypeScript, Python, Java, C#, SQL",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 80,
        text: "Frameworks",
        text2: "React, Next.js, NestJS, Express, Spring Boot, .NET",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 220,
        text: "Bases de Datos",
        text2: "PostgreSQL, MySQL, MongoDB",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 3,
        endCounter: 30,
        text: "Herramientas",
        text2: "Git, npm, Docker, Inglés B2",
        lineRight: false,
        lineRightMobile: false,
    },
];

export const serviceData = [
    {
        icon: <Crop />,
        title: "Branding",
        description: "Desarrollo de una identidad de marca sólida y coherente, incluyendo diseño de logotipo, colores y elementos visuales",
    },
    {
        icon: <Computer />,
        title: "Diseño y desarrollo web",
        description: "Diseño creativo y profesional de interfaces web intuitivas y atractivas, centradas en la experiencia del usuario",
    },
    {
        icon: <Book />,
        title: "Copywriting",
        description: "Creación de contenido persuasivo y atractivo que capta la atención de tu audiencia",
    },
    {
        icon: <Rocket />,
        title: "SEO",
        description: "Optimización de tu presencia en línea mediante estrategias de SEO avanzadas, ",
    },
    {
    icon: <Workflow />,
    title: "Automatización con n8n",
    description:
      "Implementación de flujos de trabajo automatizados con n8n para optimizar procesos, ahorrar tiempo y mejorar la eficiencia de tu negocio",
  },
];

export const  dataPortfolio = [
    {
        id: 1,
        title: "App Web para Gestión de Gimnasio",
        image: "/image-1.jpg",
        urlGithub: "https://github.com/fitmanager0?tab=repositories",
        urlDemo: "https://fitmanager-henry.vercel.app/home",
    },
    {
        id: 2,
        title: "App Amigo Secreto",
        image: "/image-2.jpg",
        urlGithub: "https://github.com/kikecastillocolombia/challenge-amigo-secreto",
        urlDemo: "https://kikecastillocolombia.github.io/challenge-amigo-secreto/",
    },
    {
        id: 3,
        title: "App Calificación estudiantil",
        image: "/image-3.jpg",
        urlGithub: "https://github.com/kikecastillocolombia/GradebookApp",
        urlDemo: "https://github.com/kikecastillocolombia/GradebookApp",
    },
    {
        id: 4,
        title: "Dashboard Ecommerce",
        image: "/image-4.jpg",
        urlGithub: "https://github.com/kikecastillocolombia/admin-dashboard-cash-flow?tab=readme-ov-file",
        urlDemo: "https://github.com/kikecastillocolombia/admin-dashboard-cash-flow?tab=readme-ov-file",
    },
    /*{
        id: 5,
        title: "Webs Impactantes",
        image: "/image-5.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 6,
        title: "Web Dinámica",
        image: "/image-6.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 7,
        title: "Dark Web ",
        image: "/image-7.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 8,
        title: "E-commerce web",
        image: "/image-8.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    }*/
];

export const dataTestimonials = [
    {
        id: 1,
        name: "George Snow",
        description:
            "¡Increíble plataforma! Los testimonios aquí son genuinos y me han ayudado a tomar decisiones informadas. ¡Altamente recomendado!",
        imageUrl: "/profile1.png",
    },
    {
        id: 2,
        name: "Juan Pérez",
        description:
            "Me encanta la variedad de testimonios disponibles en esta página. Es inspirador ver cómo otras personas han superado desafíos similares a los míos. ¡Gracias por esta invaluable fuente de motivación!",
        imageUrl: "/profile2.png",
    },
    {
        id: 3,
        name: "María García",
        description:
            "Excelente recurso para obtener opiniones auténticas sobre diferentes productos y servicios. Me ha ayudado mucho en mis compras en línea. ¡Bravo por este sitio!",
        imageUrl: "/profile3.png",
    },
    {
        id: 4,
        name: "Laura Snow",
        description:
            "¡Qué descubrimiento tan fantástico! Los testimonios aquí son honestos y detallados. Me siento más seguro al tomar decisiones después de leer las experiencias compartidas por otros usuarios.",
        imageUrl: "/profile4.png",
    },
    {
        id: 5,
        name: "Carlos Sánchez",
        description:
            "Una joya en la web. Los testimonios son fáciles de encontrar y están bien organizados. ¡Definitivamente mi destino número uno cuando necesito referencias confiables!",
        imageUrl: "/profile5.png",
    },
    {
        id: 6,
        name: "Antonio Martínez",
        description:
            "¡Fantástico recurso para aquellos que buscan validación antes de tomar decisiones importantes! Los testimonios aquí son veraces y realmente útiles. ¡Gracias por simplificar mi proceso de toma de decisiones!",
        imageUrl: "/profile6.png",
    },
];