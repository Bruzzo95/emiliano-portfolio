import type { Metric, Project, SkillCategory, EducationItem } from "@/types/portfolio";

export type Language = "es" | "en";

type Pillar = {
  title: string;
  text: string;
};

type ExperienceCopy = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
};

export type PortfolioCopy = {
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  profile: {
    name: string;
    initials: string;
    role: string;
    headline: string;
    summary: string;
    location: string;
    email: string;
    phone: string;
    cvUrl: string;
    linkedin: string;
    coreBadges: string[];
  };
  hero: {
    availability: string;
    viewProjects: string;
    downloadCv: string;
    contactMe: string;
    productFocus: string;
    productFocusText: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: Pillar[];
  };
  metrics: {
    eyebrow: string;
    title: string;
    description: string;
    items: Metric[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceCopy[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    problem: string;
    solution: string;
    impact: string;
    privateLabel: string;
    items: Project[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: EducationItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    summary: string;
    sendEmail: string;
    linkedin: string;
    downloadCv: string;
    labels: {
      email: string;
      linkedin: string;
      location: string;
      whatsapp: string;
    };
    caseStudyNote: string;
  };
  footer: {
    builtWith: string;
  };
};

const sharedProfile = {
  name: "Emiliano Bruzzone",
  initials: "EB",
  location: "Buenos Aires, Argentina",
  email: "e.bruzzone@outlook.com",
  phone: "+5492227417803",
  cvUrl: "/cv.pdf",
  linkedin: "https://www.linkedin.com/in/emiliano-bruzzone-b0b77a152/",
  coreBadges: ["Next.js", "React", "TypeScript", "Node.js", "PHP", "SQL", "AWS", "OpenAI"],
};

const sharedSkills: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Styled Components", "HTML5", "CSS3", "Redux", "Context API"],
  },
  { title: "Backend", skills: ["Node.js", "PHP", "Express", "REST APIs", "Webhooks", "JWT"] },
  { title: "Database", skills: ["MySQL", "SQL Server", "Stored Procedures", "Redis"] },
  {
    title: "Cloud / DevOps",
    skills: ["AWS EC2", "AWS S3", "CloudFront", "Route53", "Lightsail", "PM2", "Nginx", "Linux Server Management"],
  },
  { title: "Integrations", skills: ["Mercado Pago", "Shopify", "Google Maps API", "AFIP", "SAP", "Softland ERP"] },
  { title: "AI", skills: ["OpenAI API", "ChatGPT Automation", "Support Automation"] },
  { title: "Analytics", skills: ["Mixpanel", "Google Analytics", "Custom Trackers"] },
  { title: "Mobile", skills: ["Capacitor", "Mobile-first apps"] },
];

const sharedStacks = {
  epidata: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "SQL"],
  house: ["Next.js", "React", "PHP", "Redis", "Nginx", "AWS", "OpenAI API"],
  dikter: ["Node.js", "SQL Server", "Stored Procedures", "AFIP", "Softland ERP", "C#"],
  maritime: ["ASP.NET MVC", "SQL Server", "JavaScript", "jQuery", "SAP"],
  queiroz: ["Infrastructure", "HelpDesk", "Networking", "Servers", "Process Modeling"],
};

export const dictionary: Record<Language, PortfolioCopy> = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mi",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Skills",
      contact: "Contacto",
    },
    profile: {
      ...sharedProfile,
      role: "Full Stack Developer",
      headline:
        "Full Stack con foco frontend para construir eCommerce escalables, integraciones criticas y automatizaciones con IA.",
      summary:
        "Construyo productos digitales escalables, plataformas eCommerce de alto rendimiento y soluciones de negocio potenciadas con IA.",
    },
    hero: {
      availability: "Disponible para roles senior de product engineering",
      viewProjects: "Ver proyectos",
      downloadCv: "Descargar CV",
      contactMe: "Contactame",
      productFocus: "Foco de producto",
      productFocusText: "Checkouts, backoffice, migraciones eCommerce, ERP/POS y automatizacion con IA.",
      imageAlt: "Retrato de Emiliano Bruzzone",
    },
    about: {
      eyebrow: "Sobre mi",
      title: "Ingenieria senior para productos donde la UX no puede ser fragil.",
      description:
        "Combino más de cinco años de experiencia full stack en eCommerce de alto rendimiento, migraciones complejas, sistemas operativos e IA aplicada a procesos reales.",
      pillars: [
        {
          title: "Productos complejos",
          text: "Experiencia real entregando eCommerce, checkout, backoffice, ERP y POS donde la calidad del producto impacta directo en la operacion.",
        },
        {
          title: "Performance y costos",
          text: "Foco en optimizacion medible: SQL, caching, infraestructura, costos cloud y estabilidad en produccion.",
        },
        {
          title: "Automatizacion con IA",
          text: "Uso practico de OpenAI API para automatizar soporte, acelerar procesos y mejorar flujos de negocio.",
        },
        {
          title: "Integraciones criticas",
          text: "Experiencia conectando pagos, mapas, facturacion AFIP, SAP, Softland ERP y servicios internos con limites claros.",
        },
        {
          title: "UX mobile-first",
          text: "Interfaces responsive para clientes reales, compras con alta friccion y equipos internos que necesitan velocidad y claridad.",
        },
        {
          title: "Ownership full stack",
          text: "Solidez en Next.js, React, TypeScript, Node.js, PHP, SQL, Redis, Nginx y AWS.",
        },
      ],
    },
    metrics: {
      eyebrow: "Impacto",
      title: "Mejoras medibles en performance, costos y operacion.",
      description: "Metricas tomadas de resultados profesionales reales, presentadas de forma conservadora.",
      items: [
        {
          value: "70%",
          label: "Reduccion de costos AWS",
          description: "Optimizaciones de infraestructura y caching sobre cargas productivas de eCommerce.",
        },
        {
          value: "70%",
          label: "Reduccion de tickets",
          description: "Automatizacion de soporte con IA aplicada a flujos reales de atencion.",
        },
        {
          value: "50%",
          label: "Mejora SQL",
          description: "Optimizacion de consultas, reporting y stored procedures en entornos ERP/POS.",
        },
        {
          value: "5+",
          label: "Anos de experiencia",
          description: "Product engineering hands-on en frontend, backend, datos e infraestructura.",
        },
      ],
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Una trayectoria marcada por productos complejos y ownership en produccion.",
      description:
        "Desde infraestructura y sistemas internos hasta plataformas eCommerce modernas, cada rol suma profundidad en producto, backend, frontend y operacion.",
      items: [
        {
          company: "Epidata / Nilus",
          role: "Full Stack Developer",
          period: "Ene 2025 - Actualidad",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Construccion y optimizacion de un checkout end-to-end con mapas, franjas horarias, cupones, pagos y flujos mobile-first.",
            "Migracion a Tailwind CSS para reducir deuda visual y unificar el sistema UI en superficies clave de la plataforma.",
            "Mejoras de estabilidad en produccion con mejor manejo de errores, deteccion mas rapida y flujos de compra mas robustos.",
            "Optimizacion de backoffice para ordenes, clientes y estados de entrega con foco en velocidad y usabilidad.",
            "Desarrollo de flujos manager para carga de mercaderia, sincronizacion de catalogo y control de stock por tienda.",
          ],
          stack: sharedStacks.epidata,
        },
        {
          company: "House of CB",
          role: "Full Stack Developer",
          period: "Jun 2023 - Ene 2025",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Migracion de un eCommerce productivo de PHP a Next.js, llevando la plataforma hacia una arquitectura mas rapida y mantenible.",
            "Implementacion de caching con Redis y Nginx para mejorar velocidad de carga y reducir costos en AWS.",
            "Desarrollo de un asistente de soporte con ChatGPT API para automatizar casos repetitivos de atencion.",
            "Creacion de componentes reutilizables y flujos responsive pensados para conversion en mobile y desktop.",
          ],
          stack: sharedStacks.house,
        },
        {
          company: "Dikter SA",
          role: "Full Stack Developer",
          period: "Dic 2021 - May 2023",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Migracion y optimizacion de procesos Softland ERP, mejorando eficiencia SQL y tiempos de reporting.",
            "Modernizacion de flujos POS con facturacion online/offline y paneles operativos de reporting.",
            "Desarrollo de backends para tickets internos y servicios de facturacion AFIP con Node.js.",
            "Soporte a operaciones retail criticas en ERP, POS, reporting y facturacion.",
          ],
          stack: sharedStacks.dikter,
        },
        {
          company: "Maritima Heinlein SA",
          role: "Full Stack Developer",
          period: "Feb 2021 - Nov 2021",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Extension de un sistema interno conectado a SAP con nuevas funcionalidades de negocio y mejoras de confiabilidad.",
            "Construccion de modulos de RRHH y mejoras UX para procesos internos.",
            "Evolucion de workflows legacy con ASP.NET MVC, SQL Server y JavaScript/jQuery.",
          ],
          stack: sharedStacks.maritime,
        },
        {
          company: "Queiroz Galvao / UT Salado",
          role: "Tecnologia de la Informacion",
          period: "Feb 2019 - Ene 2021",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Gestion de infraestructura tecnologica completa para una operacion de obra activa, asegurando disponibilidad y continuidad.",
            "Ownership de HelpDesk, seguimiento de incidentes, reporting y coordinacion con casa matriz.",
            "Gestion de inventario, compras, proveedores y presupuesto del area de TI.",
            "Soporte a mas de 60 usuarios en PCs, servidores, redes, videovigilancia y comunicaciones.",
          ],
          stack: sharedStacks.queiroz,
        },
      ],
    },
    projects: {
      eyebrow: "Proyectos",
      title: "Casos profesionales construidos en entornos reales de producto.",
      description:
        "La mayor parte del trabajo es privado, por eso cada card enfoca problema, solucion tecnica e impacto practico.",
      problem: "Problema",
      solution: "Solucion",
      impact: "Impacto",
      privateLabel: "Proyecto privado",
      items: [
        {
          title: "Migracion eCommerce Enterprise",
          description: "Modernizacion de una plataforma eCommerce productiva desde PHP legacy hacia Next.js.",
          problem: "La plataforma necesitaba mejor performance, mantenibilidad y una base frontend lista para crecer.",
          solution: "Migracion de flujos clave a Next.js, componentes reutilizables y caching con Redis y Nginx.",
          impact: "Storefront mas rapido, menor consumo AWS y una base mas limpia para iterar producto.",
          technologies: ["Next.js", "React", "PHP", "Redis", "Nginx", "AWS"],
          status: "Professional",
        },
        {
          title: "Asistente IA de Customer Support",
          description: "Automatizacion asistida por IA para casos repetitivos de soporte eCommerce.",
          problem: "El equipo invertia demasiado tiempo en preguntas y solicitudes operativas repetidas.",
          solution: "Integracion de OpenAI API en flujos de soporte, preservando caminos de escalamiento humano.",
          impact: "Menor volumen de tickets y respuestas mas consistentes para atencion al cliente.",
          technologies: ["OpenAI API", "Node.js", "REST APIs", "Automation"],
          status: "Private",
        },
        {
          title: "Checkout Platform",
          description: "Checkout end-to-end con delivery, mapas, cupones, pagos y UX mobile-first.",
          problem: "La complejidad del checkout generaba friccion en delivery, pagos y compra mobile.",
          solution: "Pasos estructurados para direcciones, franjas horarias, cupones y pagos con manejo robusto de estado y errores.",
          impact: "Journey de compra mas estable, UX mas clara y menos casos operativos borde.",
          technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Maps API", "Payments"],
          status: "Case Study",
        },
        {
          title: "Backoffice & Stock Management",
          description: "Herramientas para ordenes, clientes, entregas, catalogo y control de stock por tienda.",
          problem: "Los equipos internos necesitaban operar datos mas rapido sin afectar la experiencia del cliente.",
          solution: "Modulos de backoffice y manager enfocados en usabilidad, consistencia de datos y tareas diarias.",
          impact: "Mayor productividad en ordenes, ingreso de mercaderia y visibilidad de stock por tienda.",
          technologies: ["React", "TypeScript", "SQL", "Backoffice", "Stock Management"],
          status: "Professional",
        },
        {
          title: "ERP / POS Optimization",
          description: "Optimizaciones de base de datos y workflows en Softland ERP y POS retail.",
          problem: "Reporting y operaciones retail dependian de procesos SQL lentos y comportamiento legacy.",
          solution: "Optimizacion de consultas, stored procedures y flujos de facturacion online/offline.",
          impact: "Mejor performance SQL y reporting operacional mas confiable.",
          technologies: ["SQL Server", "Stored Procedures", "Softland ERP", "C#", "POS"],
          status: "Professional",
        },
        {
          title: "AFIP Billing Integration",
          description: "Integraciones de facturacion para workflows criticos de negocio.",
          problem: "Los sistemas internos necesitaban flujos fiscales confiables conectados a AFIP.",
          solution: "Servicios backend y logica de integracion para conectar operaciones con requerimientos de facturacion.",
          impact: "Facturacion mas confiable con limites de integracion claros y codigo mantenible.",
          technologies: ["Node.js", "AFIP", "REST APIs", "Webhooks", "JWT"],
          status: "Private",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "Un stack practico para productos web modernos y sistemas de negocio.",
      description:
        "Combina calidad frontend con profundidad backend, optimizacion de bases de datos, cloud e integraciones.",
      categories: [
        {
          title: "Frontend",
          skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Styled Components", "HTML5", "CSS3", "Redux", "Context API"],
        },
        { title: "Backend", skills: ["Node.js", "PHP", "Express", "REST APIs", "Webhooks", "JWT"] },
        { title: "Base de datos", skills: ["MySQL", "SQL Server", "Stored Procedures", "Redis"] },
        {
          title: "Cloud / DevOps",
          skills: ["AWS EC2", "AWS S3", "CloudFront", "Route53", "Lightsail", "PM2", "Nginx", "Linux Server Management"],
        },
        { title: "Integraciones", skills: ["Mercado Pago", "Shopify", "Google Maps API", "AFIP", "SAP", "Softland ERP"] },
        { title: "IA", skills: ["OpenAI API", "ChatGPT Automation", "Support Automation"] },
        { title: "Analytics", skills: ["Mixpanel", "Google Analytics", "Custom Trackers"] },
        { title: "Mobile", skills: ["Capacitor", "Mobile-first apps"] },
      ],
    },
    education: {
      eyebrow: "Educacion",
      title: "Base academica en analisis y desarrollo de aplicaciones.",
      items: [
        {
          degree: "Grado Tecnico en Ciencias - Analisis, Desarrollo y Programacion de Aplicaciones",
          institution: "Instituto de Formacion Docente y Tecnico No. 43",
          period: "2020",
          location: "Lobos, Argentina",
        },
        {
          degree: "Bachillerato - Ciencias Naturales",
          institution: "E.E.S No. 1",
          period: "2013",
          location: "Roque Perez, Argentina",
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Construyamos algo robusto, rapido y comercialmente util.",
      description:
        "Abierto a oportunidades senior frontend, full stack y product engineering con plataformas modernas, eCommerce, integraciones e IA.",
      summary:
        "Full Stack Developer con profundidad frontend, ownership backend y experiencia fuerte en flujos criticos de negocio.",
      sendEmail: "Enviar email",
      linkedin: "LinkedIn",
      downloadCv: "Descargar CV",
      labels: { email: "Email", linkedin: "LinkedIn", location: "Ubicacion", whatsapp: "WhatsApp" },
      caseStudyNote: "El trabajo privado puede conversarse como caso profesional cuando corresponda.",
    },
    footer: {
      builtWith: "Construido con Next.js y Tailwind CSS",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    profile: {
      ...sharedProfile,
      role: "Full Stack Developer",
      headline:
        "Frontend-minded full stack developer building scalable eCommerce platforms, critical integrations and AI-powered business workflows.",
      summary:
        "I build scalable digital products, high-performance eCommerce platforms and AI-powered business solutions.",
    },
    hero: {
      availability: "Available for senior product engineering roles",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      contactMe: "Contact Me",
      productFocus: "Product focus",
      productFocusText: "Checkouts, backoffice, eCommerce migrations, ERP/POS workflows and AI automation.",
      imageAlt: "Portrait of Emiliano Bruzzone",
    },
    about: {
      eyebrow: "About",
      title: "Senior-level engineering for products that cannot afford fragile UX.",
      description:
        "Emiliano brings more than five years of full stack experience across high-performance eCommerce, complex migrations, operational systems and AI-enabled automation.",
      pillars: [
        {
          title: "Complex Product Delivery",
          text: "Hands-on experience shipping eCommerce, checkout, backoffice, ERP and POS workflows where product quality directly affects operations.",
        },
        {
          title: "Performance & Cost",
          text: "Strong focus on measurable optimization: SQL performance, caching, infrastructure cost control and stable production behavior.",
        },
        {
          title: "AI Automation",
          text: "Practical OpenAI API usage for support automation, workflow acceleration and business process improvements.",
        },
        {
          title: "Critical Integrations",
          text: "Experience connecting payments, maps, AFIP billing, SAP, Softland ERP and internal services with maintainable integration boundaries.",
        },
        {
          title: "Mobile-first UX",
          text: "Responsive interfaces designed for real customers, high-friction purchase flows and internal teams that need speed and clarity.",
        },
        {
          title: "Full Stack Ownership",
          text: "Comfortable across Next.js, React, TypeScript, Node.js, PHP, SQL, Redis, Nginx and AWS infrastructure.",
        },
      ],
    },
    metrics: {
      eyebrow: "Impact",
      title: "Measured improvements across performance, cost and operations.",
      description: "Numbers selected from real professional outcomes, framed conservatively and without public-client claims.",
      items: [
        {
          value: "70%",
          label: "AWS Cost Reduction",
          description: "Infrastructure and caching improvements across production eCommerce workloads.",
        },
        {
          value: "70%",
          label: "Support Ticket Reduction",
          description: "AI-assisted support automation built around real customer service flows.",
        },
        {
          value: "50%",
          label: "SQL Performance Improvement",
          description: "Query, reporting and stored procedure optimization in ERP/POS environments.",
        },
        {
          value: "5+",
          label: "Years of Experience",
          description: "Hands-on product engineering across frontend, backend, data and infrastructure.",
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      title: "A timeline shaped by complex products and production ownership.",
      description:
        "From infrastructure and internal systems to modern eCommerce platforms, each role adds product, backend, frontend and operational depth.",
      items: [
        {
          company: "Epidata / Nilus",
          role: "Full Stack Developer",
          period: "Jan 2025 - Present",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Built and optimized an end-to-end checkout experience with maps, delivery slots, coupons, payments and mobile-first flows.",
            "Led a Tailwind CSS migration that reduced UI debt and unified the visual system across core platform surfaces.",
            "Improved production stability through stronger error handling, faster issue detection and more resilient customer flows.",
            "Enhanced backoffice operations for orders, customers and delivery statuses with better speed and usability.",
            "Developed manager workflows for merchandise intake, catalog synchronization and store-level stock control.",
          ],
          stack: sharedStacks.epidata,
        },
        {
          company: "House of CB",
          role: "Full Stack Developer",
          period: "Jun 2023 - Jan 2025",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Migrated a production eCommerce platform from PHP to Next.js, moving the business toward a faster and more maintainable architecture.",
            "Implemented Redis and Nginx caching strategies to improve page speed and reduce AWS infrastructure costs.",
            "Built a ChatGPT API support assistant that automated repetitive customer service cases and reduced support volume.",
            "Created reusable UI components and responsive shopping flows designed to improve conversion across mobile and desktop.",
          ],
          stack: sharedStacks.house,
        },
        {
          company: "Dikter SA",
          role: "Full Stack Developer",
          period: "Dec 2021 - May 2023",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Migrated and optimized Softland ERP processes, improving SQL efficiency and reporting response times.",
            "Modernized POS workflows with online/offline billing capabilities and operational reporting panels.",
            "Developed internal ticketing backends and AFIP billing services with Node.js integrations.",
            "Supported business-critical retail operations across ERP, POS, reporting and billing workflows.",
          ],
          stack: sharedStacks.dikter,
        },
        {
          company: "Maritima Heinlein SA",
          role: "Full Stack Developer",
          period: "Feb 2021 - Nov 2021",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Extended a SAP-connected internal system with new business features and reliability improvements.",
            "Built HR modules and UX improvements for internal operational processes.",
            "Worked across ASP.NET MVC, SQL Server and JavaScript/jQuery to maintain and evolve legacy workflows.",
          ],
          stack: sharedStacks.maritime,
        },
        {
          company: "Queiroz Galvao / UT Salado",
          role: "Information Technology",
          period: "Feb 2019 - Jan 2021",
          location: "Buenos Aires, Argentina",
          bullets: [
            "Managed end-to-end technology infrastructure for an active construction operation, keeping systems available and teams productive.",
            "Owned HelpDesk operations, incident tracking, reporting and coordination with headquarters.",
            "Handled IT inventory, purchases, vendors and budget planning for the technology area.",
            "Supported 60+ users across PCs, servers, networks, video surveillance and communications.",
          ],
          stack: sharedStacks.queiroz,
        },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Professional case studies from real product environments.",
      description:
        "Most work is private by nature, so each card focuses on the business problem, engineering solution and practical impact.",
      problem: "Problem",
      solution: "Solution",
      impact: "Impact",
      privateLabel: "Private project",
      items: [
        {
          title: "Enterprise eCommerce Migration",
          description: "Modernization of a production eCommerce platform from legacy PHP to a Next.js architecture.",
          problem: "The platform needed better performance, maintainability and a frontend foundation ready for growth.",
          solution: "Migrated key customer-facing flows to Next.js, introduced reusable components and improved caching with Redis and Nginx.",
          impact: "Faster storefront experience, lower AWS consumption and a cleaner foundation for future product iterations.",
          technologies: ["Next.js", "React", "PHP", "Redis", "Nginx", "AWS"],
          status: "Professional",
        },
        {
          title: "AI Customer Support Assistant",
          description: "AI-assisted automation for repetitive support cases in a real eCommerce environment.",
          problem: "Support teams were spending too much time on repeated questions and operational requests.",
          solution: "Integrated the OpenAI API into support workflows to automate common cases while preserving escalation paths.",
          impact: "Reduced support ticket load and improved response consistency for customer service operations.",
          technologies: ["OpenAI API", "Node.js", "REST APIs", "Automation"],
          status: "Private",
        },
        {
          title: "Checkout Platform",
          description: "End-to-end checkout flow with delivery logic, maps, coupons, payments and mobile-first UX.",
          problem: "Checkout complexity was creating friction across delivery, payment and mobile purchase flows.",
          solution: "Built structured steps for addresses, delivery slots, coupons and payments with robust state and error handling.",
          impact: "More stable purchase journey with clearer UX for customers and fewer operational edge cases.",
          technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Maps API", "Payments"],
          status: "Case Study",
        },
        {
          title: "Backoffice & Stock Management",
          description: "Operational tools for orders, customers, delivery statuses, catalog sync and store stock control.",
          problem: "Internal teams needed faster tools to manage operational data without slowing customer-facing work.",
          solution: "Developed backoffice and manager modules focused on usability, data consistency and practical daily workflows.",
          impact: "Improved internal productivity across order handling, merchandise intake and store-level stock visibility.",
          technologies: ["React", "TypeScript", "SQL", "Backoffice", "Stock Management"],
          status: "Professional",
        },
        {
          title: "ERP / POS Optimization",
          description: "Database and workflow improvements across Softland ERP and POS retail systems.",
          problem: "Reporting and retail operations depended on slow SQL processes and legacy POS behavior.",
          solution: "Optimized queries, stored procedures and billing flows while supporting online/offline POS behavior.",
          impact: "Improved SQL performance and more reliable operational reporting for business teams.",
          technologies: ["SQL Server", "Stored Procedures", "Softland ERP", "C#", "POS"],
          status: "Professional",
        },
        {
          title: "AFIP Billing Integration",
          description: "Billing service integrations for business-critical invoicing workflows.",
          problem: "Internal systems required reliable fiscal billing flows connected to AFIP services.",
          solution: "Built backend services and integration logic to connect operational workflows with AFIP billing requirements.",
          impact: "More dependable invoicing operations with clearer integration boundaries and maintainable backend code.",
          technologies: ["Node.js", "AFIP", "REST APIs", "Webhooks", "JWT"],
          status: "Private",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "A practical stack for modern web products and business systems.",
      description:
        "The stack combines frontend product quality with backend depth, database optimization, cloud operations and integration work.",
      categories: sharedSkills,
    },
    education: {
      eyebrow: "Education",
      title: "Academic foundation in application analysis and development.",
      items: [
        {
          degree: "Technical Degree in Science - Application Analysis, Development and Programming",
          institution: "Instituto de Formacion Docente y Tecnico No. 43",
          period: "2020",
          location: "Lobos, Argentina",
        },
        {
          degree: "High School Diploma - Natural Sciences",
          institution: "E.E.S No. 1",
          period: "2013",
          location: "Roque Perez, Argentina",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something robust, fast and commercially useful.",
      description:
        "Open to senior frontend, full stack and product engineering opportunities involving modern web platforms, eCommerce, integrations and AI automation.",
      summary:
        "Full Stack Developer with frontend depth, backend ownership and strong experience in business-critical product flows.",
      sendEmail: "Send Email",
      linkedin: "LinkedIn",
      downloadCv: "Download CV",
      labels: { email: "Email", linkedin: "LinkedIn", location: "Location", whatsapp: "WhatsApp" },
      caseStudyNote: "Private work can be discussed as professional case studies when appropriate.",
    },
    footer: {
      builtWith: "Built with Next.js and Tailwind CSS",
    },
  },
};
