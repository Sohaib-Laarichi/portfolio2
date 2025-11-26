export const heroContent = {
  fr: {
    title: "Développeur Web Full-Stack",
    location: "Localisation",
    phone: "Téléphone",
    email: "Email",
    description:
      "Élève ingénieur en 5ème année à l'EMSI Marrakech, passionné par le développement web full-stack. Avec une expérience de plusieurs stages en développement, systèmes et réseaux, j'apporte une vision complète des architectures logicielles. Motivé, autonome et toujours prêt à relever de nouveaux défis techniques.",
  },
  en: {
    title: "Full-Stack Web Developer",
    location: "Location",
    phone: "Phone",
    email: "Email",
    description:
      "5th year engineering student at EMSI Marrakech, passionate about full-stack web development. With experience across development, systems, and networks, I bring a comprehensive understanding of software architectures. Motivated, autonomous, and always ready for new technical challenges.",
  },
}

export const aboutContent = {
  fr: {
    title: "À propos de moi",
    paragraphs: [
      "Je suis un élève ingénieur en informatique option MIAGE à l'EMSI Marrakech, en quête d'un stage PFE de 4 à 6 mois à partir du 2 février 2026. Passionné par le développement web full-stack, j'ai acquis une solide expertise à travers plusieurs projets académiques et stages en entreprise.",
      "Au cours de ma formation, j'ai développé une curiosité technique prononcée et une capacité à maîtriser rapidement de nouvelles technologies. Mes expériences variées en tant que stagiaire développeur, stagiaire systèmes et stagiaire réseaux m'ont permis d'acquérir une compréhension holistique de l'informatique : du frontend au backend, en passant par l'infrastructure et la sécurité.",
      "Je valorise le travail en équipe, la résolution de problèmes complexes et l'apprentissage continu. Je suis à la recherche d'une entreprise dynamique où je pourrai contribuer, apprendre et grandir en tant qu'ingénieur.",
    ],
  },
  en: {
    title: "About Me",
    paragraphs: [
      "I am a 5th year engineering student in Computer Science, specializing in MIAGE at EMSI Marrakech, seeking a 4-6 month internship starting February 2, 2026. Passionate about full-stack web development, I have gained solid expertise through various academic projects and internships.",
      "During my studies, I have developed strong technical curiosity and the ability to quickly master new technologies. My varied experiences as a developer intern, systems intern, and network intern have given me a holistic understanding of IT: from frontend to backend, including infrastructure and security.",
      "I value teamwork, solving complex problems, and continuous learning. I am seeking a dynamic company where I can contribute, learn, and grow as an engineer.",
    ],
  },
}

export const skillsContent = {
  fr: {
    title: "Compétences techniques",
    categories: [
      {
        name: "Frontend",
        description: "Technologies pour le développement d'interfaces utilisateur modernes et performantes.",
        skills: ["React", "Next.js 15", "TypeScript", "Tailwind CSS", "Bootstrap", "Framer Motion"],
      },
      {
        name: "Backend",
        description: "Frameworks et langages pour le développement côté serveur et APIs robustes.",
        skills: ["Node.js", "Express", "Java EE", "Spring Boot", "APIs REST"],
      },
      {
        name: "Bases de données",
        description: "Systèmes de gestion de bases de données relationnelles et non-relationnelles.",
        skills: ["MongoDB", "MySQL", "PostgreSQL", "SQL Server"],
      },
      {
        name: "Cloud & Outils",
        description: "Plateformes cloud et outils pour le développement et le déploiement.",
        skills: ["Microsoft Azure", "Docker", "Git", "GitHub", "Postman"],
      },
      {
        name: "DevOps & Sécurité",
        description: "Pratiques et outils pour l'infrastructure et la sécurité des applications.",
        skills: ["DevOps", "ISO 27001", "PowerShell", "ADDS", "GPO"],
      },
      {
        name: "Méthodologies",
        description: "Approches et frameworks pour la gestion de projets logiciels.",
        skills: ["Agile", "Scrum", "UML", "Gestion de projet SI"],
      },
    ],
  },
  en: {
    title: "Technical Skills",
    categories: [
      {
        name: "Frontend",
        description: "Technologies for modern and performant user interface development.",
        skills: ["React", "Next.js 15", "TypeScript", "Tailwind CSS", "Bootstrap", "Framer Motion"],
      },
      {
        name: "Backend",
        description: "Frameworks and languages for robust server-side development and APIs.",
        skills: ["Node.js", "Express", "Java EE", "Spring Boot", "REST APIs"],
      },
      {
        name: "Databases",
        description: "Relational and non-relational database management systems.",
        skills: ["MongoDB", "MySQL", "PostgreSQL", "SQL Server"],
      },
      {
        name: "Cloud & Tools",
        description: "Cloud platforms and development deployment tools.",
        skills: ["Microsoft Azure", "Docker", "Git", "GitHub", "Postman"],
      },
      {
        name: "DevOps & Security",
        description: "Practices and tools for infrastructure and application security.",
        skills: ["DevOps", "ISO 27001", "PowerShell", "ADDS", "GPO"],
      },
      {
        name: "Methodologies",
        description: "Approaches and frameworks for software project management.",
        skills: ["Agile", "Scrum", "UML", "IS Project Management"],
      },
    ],
  },
}

export const experienceContent = {
  fr: {
    title: "Expériences professionnelles",
    experiences: [
      {
        position: "Stagiaire Développeur",
        company: "HA Groupe, Marrakech",
        duration: "Juillet 2025 - Septembre 2025",
        description:
          "Développement de la plateforme Mikhamdina, une plateforme de mise en relation entre freelances et entreprises.",
        tasks: [
          "Conception et développement de fonctionnalités frontend et backend",
          "Intégration des services frontend/backend",
          "Tests et optimisation des performances",
          "Gestion de la base de données MongoDB",
        ],
        stack: ["Node.js", "Next.js", "MongoDB", "Tailwind CSS", "GitHub"],
      },
      {
        position: "Stagiaire Développeur",
        company: "Phone Dreams, Marrakech",
        duration: "Juillet 2024 - Septembre 2024",
        description: "Développement d'une application desktop de gestion des clients avec authentification sécurisée.",
        tasks: [
          "Conception du module de gestion des clients",
          "Implémentation de l'authentification JWT",
          "Développement des formulaires et interfaces",
          "Connexion à la base de données MySQL",
          "Génération de rapports",
        ],
        stack: ["Java SE/EE", "MySQL", "JDBC", "JWT", "Swing"],
      },
      {
        position: "Stagiaire Systèmes",
        company: "Phone Dreams, Marrakech",
        duration: "Juillet 2023 - Août 2023",
        description: "Mise en place d'une infrastructure ADDS pour la gestion centralisée des utilisateurs.",
        tasks: [
          "Configuration et déploiement de Windows Server 2019",
          "Mise en place des services Active Directory (ADDS)",
          "Gestion des Stratégies de Groupe (GPO)",
          "Création et gestion des comptes utilisateurs",
          "Sécurisation des accès réseau",
        ],
        stack: ["Windows Server 2019", "Active Directory", "GPO", "PowerShell"],
      },
      {
        position: "Stagiaire Réseau & Systèmes",
        company: "CHU Marrakech",
        duration: "Juillet 2022 - Août 2022",
        description: "Implémentation d'un réseau VLAN sécurisé pour optimiser la segmentation réseau.",
        tasks: [
          "Segmentation du réseau en VLANs",
          "Configuration de routeurs et commutateurs Cisco",
          "Configuration DHCP et DNS",
          "Amélioration de la sécurité réseau",
          "Optimisation de la qualité de service (QoS)",
        ],
        stack: ["Cisco IOS", "VLAN", "DHCP", "DNS", "Routeurs & Switches"],
      },
    ],
  },
  en: {
    title: "Professional Experience",
    experiences: [
      {
        position: "Developer Intern",
        company: "HA Groupe, Marrakech",
        duration: "July 2025 - September 2025",
        description: "Development of the Mikhamdina platform, connecting freelancers and businesses.",
        tasks: [
          "Design and development of frontend and backend features",
          "Integration of frontend/backend services",
          "Testing and performance optimization",
          "MongoDB database management",
        ],
        stack: ["Node.js", "Next.js", "MongoDB", "Tailwind CSS", "GitHub"],
      },
      {
        position: "Developer Intern",
        company: "Phone Dreams, Marrakech",
        duration: "July 2024 - September 2024",
        description: "Development of a desktop client management application with secure authentication.",
        tasks: [
          "Design of client management module",
          "JWT authentication implementation",
          "Forms and UI development",
          "MySQL database connection",
          "Report generation",
        ],
        stack: ["Java SE/EE", "MySQL", "JDBC", "JWT", "Swing"],
      },
      {
        position: "Systems Intern",
        company: "Phone Dreams, Marrakech",
        duration: "July 2023 - August 2023",
        description: "Setup of an ADDS infrastructure for centralized user management.",
        tasks: [
          "Windows Server 2019 configuration and deployment",
          "Active Directory (ADDS) services setup",
          "Group Policy (GPO) management",
          "User account creation and management",
          "Network access security",
        ],
        stack: ["Windows Server 2019", "Active Directory", "GPO", "PowerShell"],
      },
      {
        position: "Network & Systems Intern",
        company: "CHU Marrakech",
        duration: "July 2022 - August 2022",
        description: "Implementation of a secure VLAN network for optimized network segmentation.",
        tasks: [
          "Network segmentation into VLANs",
          "Cisco routers and switches configuration",
          "DHCP and DNS setup",
          "Network security improvement",
          "Quality of Service (QoS) optimization",
        ],
        stack: ["Cisco IOS", "VLAN", "DHCP", "DNS", "Routers & Switches"],
      },
    ],
  },
}

export const projectsContent = {
  fr: {
    title: "Projets académiques",
    projects: [
      {
        name: "Portfolio - Next.js 15",
        description:
          "Portfolio moderne avec SSR, support i18n, et focus sur la performance UI et l'expérience utilisateur.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
      },
      {
        name: "Student Management API",
        description: "API REST complète avec opérations CRUD, documentation Swagger et déploiement Docker.",
        stack: ["Spring Boot 3", "JPA", "MySQL", "Swagger", "Docker"],
      },
      {
        name: "Bank Account REST API",
        description: "API pour la gestion de comptes bancaires avec logique métier et endpoints CRUD.",
        stack: ["Spring Boot", "Java", "REST API"],
      },
      {
        name: "Pharmalive",
        description: "Application métier pour la gestion de stock et des ventes d'une pharmacie.",
        stack: ["Spring Boot", "PostgreSQL", "Java"],
      },
      {
        name: "Benchmark REST",
        description: "Outil de benchmark de performances d'APIs REST avec analyse de latence.",
        stack: ["Node.js", "Postman", "Performance Analysis"],
      },
    ],
  },
  en: {
    title: "Academic Projects",
    projects: [
      {
        name: "Portfolio - Next.js 15",
        description: "Modern portfolio with SSR, i18n support, and focus on UI performance and UX.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
      },
      {
        name: "Student Management API",
        description: "Complete REST API with CRUD operations, Swagger documentation and Docker deployment.",
        stack: ["Spring Boot 3", "JPA", "MySQL", "Swagger", "Docker"],
      },
      {
        name: "Bank Account REST API",
        description: "API for managing bank accounts with business logic and CRUD endpoints.",
        stack: ["Spring Boot", "Java", "REST API"],
      },
      {
        name: "Pharmalive",
        description: "Business application for pharmacy inventory and sales management.",
        stack: ["Spring Boot", "PostgreSQL", "Java"],
      },
      {
        name: "Benchmark REST",
        description: "Benchmarking tool for REST API performance with latency analysis.",
        stack: ["Node.js", "Postman", "Performance Analysis"],
      },
    ],
  },
}

export const educationContent = {
  fr: {
    title: "Formation",
    education: [
      {
        degree: "Cycle d'ingénieur en informatique - Option MIAGE",
        institution: "EMSI Marrakech",
        period: "2024 - Présent",
        description:
          "Apprentissage orienté systèmes d'information, développement logiciel et gestion de projets informatiques avec focus sur les architectures et technologies modernes.",
      },
      {
        degree: "Licence en Informatique",
        institution: "Université Privée de Marrakech",
        period: "2023 - 2024",
        description:
          "Formation générale en informatique couvrant les fondamentaux de la programmation, des bases de données et des systèmes informatiques.",
      },
      {
        degree: "BTS en Systèmes et Réseaux Informatiques",
        institution: "Lycée Qualifiant Mohamed V, Essaouira",
        period: "2021 - 2023",
        description:
          "Formation spécialisée en systèmes informatiques, réseaux, administration de serveurs et infrastructure informatique.",
      },
      {
        degree: "Baccalauréat Sciences et Technologies Électriques",
        institution: "Lycée Qualifiant Mohamed VI, Marrakech",
        period: "2021",
        description: "Formation secondaire avec orientation sciences et technologies.",
      },
    ],
  },
  en: {
    title: "Education",
    education: [
      {
        degree: "Engineering Degree in Computer Science - MIAGE Option",
        institution: "EMSI Marrakech",
        period: "2024 - Present",
        description:
          "Learning focused on information systems, software development and IT project management with emphasis on modern architectures and technologies.",
      },
      {
        degree: "Bachelor's Degree in Computer Science",
        institution: "Private University of Marrakech",
        period: "2023 - 2024",
        description:
          "General computer science training covering programming fundamentals, databases and computer systems.",
      },
      {
        degree: "BTS in IT Systems and Networks",
        institution: "Mohamed V Qualified High School, Essaouira",
        period: "2021 - 2023",
        description: "Specialized training in IT systems, networks, server administration and IT infrastructure.",
      },
      {
        degree: "Baccalaureate in Electrical Sciences and Technologies",
        institution: "Mohamed VI Qualified High School, Marrakech",
        period: "2021",
        description: "Secondary education with science and technology focus.",
      },
    ],
  },
}

export const certificatesContent = {
  fr: {
    title: "Certifications",
    certificates: [
      {
        name: "Introduction to Java and Object-Oriented Programming",
        description: "Maîtrise des fondamentaux de Java et des concepts de programmation orientée objet pour le développement d'applications robustes.",
        link: "https://coursera.org/share/0a31c9c6a10d188100397acacada0cea",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Cloud Computing",
        description: "Compréhension approfondie des concepts du cloud computing, architectures et services cloud modernes.",
        link: "https://coursera.org/share/256cacb1ee40d7ee191d30a0c1c7f763",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Cybersecurity Careers",
        description: "Exploration des carrières en cybersécurité, bonnes pratiques et compétences essentielles pour la sécurité informatique.",
        link: "https://coursera.org/share/c0b09d863307b7d6510149b0bbe4d819",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "React Basics",
        description: "Maîtrise des fondamentaux de React pour le développement d'interfaces utilisateur modernes et interactives.",
        link: "https://coursera.org/share/ecd3690e5151be1bb40d937274789a62",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
        description: "Expertise en conteneurisation avec Docker et orchestration avec Kubernetes pour des déploiements modernes.",
        link: "https://coursera.org/share/49a44a92143bd7995ba08893bdeaf58b",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Virtual Networks in Azure",
        description: "Configuration et gestion avancée des réseaux virtuels sur la plateforme cloud Microsoft Azure.",
        link: "https://www.coursera.org/account/accomplishments/verify/HDWI0W2VAOQ4",
        issuer: "Coursera",
        year: "2024"
      }
    ],
  },
  en: {
    title: "Certificates",
    certificates: [
      {
        name: "Introduction to Java and Object-Oriented Programming",
        description: "Mastery of Java fundamentals and object-oriented programming concepts for robust application development.",
        link: "https://coursera.org/share/0a31c9c6a10d188100397acacada0cea",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Cloud Computing",
        description: "Deep understanding of cloud computing concepts, modern cloud architectures and services.",
        link: "https://coursera.org/share/256cacb1ee40d7ee191d30a0c1c7f763",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Cybersecurity Careers",
        description: "Exploration of cybersecurity careers, best practices and essential skills for IT security.",
        link: "https://coursera.org/share/c0b09d863307b7d6510149b0bbe4d819",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "React Basics",
        description: "Mastery of React fundamentals for developing modern and interactive user interfaces.",
        link: "https://coursera.org/share/ecd3690e5151be1bb40d937274789a62",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
        description: "Expertise in containerization with Docker and orchestration with Kubernetes for modern deployments.",
        link: "https://coursera.org/share/49a44a92143bd7995ba08893bdeaf58b",
        issuer: "Coursera",
        year: "2024"
      },
      {
        name: "Virtual Networks in Azure",
        description: "Advanced configuration and management of virtual networks on Microsoft Azure cloud platform.",
        link: "https://www.coursera.org/account/accomplishments/verify/HDWI0W2VAOQ4",
        issuer: "Coursera",
        year: "2024"
      }
    ],
  },
}

export const volunteeringContent = {
  fr: {
    title: "Bénévolat & Engagement",
    activities: [
      {
        title: "Aide aux victimes du tremblement de terre du 12 septembre 2023",
        description:
          "Participation active aux opérations de secours et d'assistance aux sinistrés, illustrant mon engagement citoyen et mon sens des responsabilités envers la communauté.",
      },
      {
        title: "Recensement de la Population et de l'Habitat du Royaume (2024)",
        description:
          "Contribution au recensement national, travail sur le terrain pour collecter des données démographiques essentielles, démontrant mon engagement civique et ma disponibilité pour des missions d'intérêt public.",
      },
    ],
  },
  en: {
    title: "Volunteering & Engagement",
    activities: [
      {
        title: "Support for victims of September 12, 2023 earthquake",
        description:
          "Active participation in rescue and assistance operations, demonstrating my civic commitment and sense of responsibility to the community.",
      },
      {
        title: "Kingdom Population and Housing Census (2024)",
        description:
          "Contribution to the national census, fieldwork to collect essential demographic data, demonstrating my civic engagement and availability for public interest missions.",
      },
    ],
  },
}

export const contactContent = {
  fr: {
    title: "Prendre contact",
    message:
      "Vous cherchez un développeur web full-stack motivé et autonome pour rejoindre votre équipe ? Je serais enchanté de discuter de comment je peux contribuer à vos projets. N'hésitez pas à me contacter pour un stage PFE ou une simple conversation.",
    cta: "M'envoyer un email",
    socials: "Connectez-vous avec moi sur les réseaux:",
  },
  en: {
    title: "Get in Touch",
    message:
      "Looking for a motivated and autonomous full-stack web developer to join your team? I would be delighted to discuss how I can contribute to your projects. Feel free to contact me for an internship or a simple conversation.",
    cta: "Send me an email",
    socials: "Connect with me on social networks:",
  },
}
