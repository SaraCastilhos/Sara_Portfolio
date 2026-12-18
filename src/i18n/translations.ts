import type { CategoryRoute, Language } from '../types';

export interface CategoryMeta {
  id: Exclude<CategoryRoute, 'all'>;
  title: string;
  description: string;
  tags: string[];
}

export interface EventEntry {
  name: string;
  detail: string;
  kind: 'hackathon' | 'event';
  certUrl?: string;
}

export interface NarrativePillar {
  index: string;
  title: string;
  body: string;
}

export interface Translations {
  metaTitle: string;
  nav: {
    projects: string;
    about: string;
    skills: string;
    contact: string;
    resume: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
  };
  hero: {
    headlineLine1: string;
    headlineAccent: string;
    name: string;
    role: string;
    intro: string;
    primaryCta: string;
    contactCta: string;
    resumeCta: string;
    photoAlt: string;
    photoCaptionTitle: string;
    photoCaptionDetail: string;
    scrollHint: string;
  };
  marquee: string[];
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    featuredTab: string;
    viewAllBtn: string;
    openCategory: string;
    backToHome: string;
    allTabLabel: string;
    allTitle: string;
    allDescription: string;
    exercisesDividerLabel: string;
    categories: CategoryMeta[];
    detailsBtn: string;
    liveBtn: string;
    codeBtn: string;
    figmaBtn: string;
    interactiveHintRpg: string;
    interactiveHintApi: string;
    modal: {
      close: string;
      prevProject: string;
      nextProject: string;
      context: string;
      whatWasBuilt: string;
      highlights: string;
      stack: string;
      links: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    bio1: string;
    bio2: string;
    pillarsTitle: string;
    pillars: NarrativePillar[];
    journeyTitle: string;
    educationTitle: string;
    educationPeriod: string;
    educationCourse: string;
    educationSchool: string;
    experienceTitle: string;
    experiencePeriod: string;
    experienceRole: string;
    experienceCompany: string;
    experienceBullets: string[];
    languagesTitle: string;
    englishLabel: string;
    englishDetail: string;
    englishCertLink: string;
    eventsTitle: string;
    eventsSubtitle: string;
    eventFilterAll: string;
    eventFilterHackathon: string;
    eventFilterCommunity: string;
    eventBadgeHackathon: string;
    eventBadgeCommunity: string;
    eventCertLink: string;
    events: EventEntry[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    availabilityNote: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    resumeLabel: string;
    resumeAction: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  pt: {
    metaTitle: 'Sara Castilhos — Portfólio de Tecnologia & Design',
    nav: {
      projects: 'Projetos',
      about: 'Sobre mim',
      skills: 'Tecnologias',
      contact: 'Contato',
      resume: 'Currículo',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      backToTop: 'Voltar ao topo',
    },
    hero: {
      headlineLine1: 'Curiosidade para investigar,',
      headlineAccent: 'cuidado para construir.',
      name: 'Sara Amabili Castilhos',
      role: 'Estudante de Técnico em Informática · CIMOL',
      intro:
        'Aprender na prática, organizar cada etapa e transformar ideias em sistemas e interfaces claras. Reúno aqui os projetos, protótipos e estudos que venho criando ao longo da minha formação técnica em tecnologia.',
      primaryCta: 'Explorar projetos',
      contactCta: 'Vamos conversar',
      resumeCta: 'Currículo (PDF)',
      photoAlt: 'Foto de perfil de Sara Amabili Castilhos',
      photoCaptionTitle: 'Disponível para estágio em TI',
      photoCaptionDetail: 'Disponibilidade integral · Igrejinha, RS',
      scrollHint: 'Role para explorar',
    },
    marquee: [
      'Sistemas Web Full-Stack',
      'UI/UX & Protótipos no Figma',
      'APIs REST & Bancos de Dados',
      'Desenvolvimento de Software',
      'Hackathons & Comunidade Tech',
      'Lógica & Estrutura em C',
    ],
    projects: {
      eyebrow: 'Curadoria de Trabalhos',
      heading: 'Projetos selecionados',
      subtitle:
        'Do desenvolvimento web aos protótipos no Figma e lógica em C — navegue pela seleção em destaque ou filtre por categoria.',
      featuredTab: 'Destaques',
      viewAllBtn: 'Ver catálogo completo',
      openCategory: 'Explorar categoria',
      backToHome: 'Voltar ao portfólio',
      allTabLabel: 'Todos',
      allTitle: 'Todos os projetos',
      allDescription:
        'Visão completa dos sistemas web, APIs, lógica em C, protótipos no Figma e estudos de front-end desenvolvidos ao longo da formação.',
      exercisesDividerLabel: 'Estudos & Exercícios de Front-end',
      categories: [
        {
          id: 'web',
          title: 'Sistemas & Web',
          description:
            'Aplicações web completas, integração com bancos de dados, APIs externas e testes automatizados.',
          tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
        },
        {
          id: 'backend',
          title: 'Back-end & Lógica',
          description:
            'APIs REST com autenticação e documentação, modelagem de dados e programação em linguagem C.',
          tags: ['Express', 'JWT', 'Swagger', 'MySQL', 'MongoDB', 'C'],
        },
        {
          id: 'design',
          title: 'UI/UX & Protótipos',
          description:
            'Interfaces e fluxos de navegação criados no Figma e páginas com foco em experiência visual.',
          tags: ['Figma', 'UI/UX', 'Bootstrap', 'HTML & CSS'],
        },
        {
          id: 'exercises',
          title: 'Estudos de Front-end',
          description:
            'Práticas visuais em HTML5 e CSS3 explorando CSS Grid, responsividade fluida e composição.',
          tags: ['HTML5', 'CSS3', 'CSS Grid', 'Responsividade'],
        },
      ],
      detailsBtn: 'Estudo de caso',
      liveBtn: 'Ver no ar',
      codeBtn: 'GitHub',
      figmaBtn: 'Figma',
      interactiveHintRpg: 'Escolha sua ação — vida ou morte',
      interactiveHintApi: 'Clique em uma rota para inspecionar o contrato',
      modal: {
        close: 'Fechar detalhes',
        prevProject: 'Projeto anterior',
        nextProject: 'Próximo projeto',
        context: 'Contexto',
        whatWasBuilt: 'O que foi construído',
        highlights: 'Destaques técnicos',
        stack: 'Tecnologias e ferramentas',
        links: 'Acessar projeto',
      },
    },
    about: {
      eyebrow: 'Quem está por trás do código',
      heading: 'Sobre mim & trajetória',
      lead: 'Curiosidade por múltiplas frentes da tecnologia, organização no processo e atenção real à experiência de quem usa.',
      bio1: 'Tenho 18 anos, moro em Igrejinha (RS) e curso o Ensino Médio Integrado ao Técnico em Informática no CIMOL (Taquara/RS). Gosto de transitar entre a lógica do código, a organização de projetos e o cuidado visual das interfaces — sempre aprendendo na prática e estruturando bem cada etapa.',
      bio2: 'Além dos projetos acadêmicos, busco estar perto da comunidade de tecnologia em hackathons e encontros regionais, onde troco ideias, trabalho em equipe e amplio minha visão sobre como a tecnologia resolve problemas reais.',
      pillarsTitle: 'Como penso e trabalho',
      pillars: [
        {
          index: '01',
          title: 'Curiosidade prática',
          body: 'Exploro diferentes frentes — do back-end e bancos de dados ao design de interfaces — porque entender o todo ajuda a construir soluções mais coerentes.',
        },
        {
          index: '02',
          title: 'Organização & atenção aos detalhes',
          body: 'Gosto de estruturar etapas com clareza, cuidar dos pequenos detalhes visuais e validar o que foi feito antes de considerar algo pronto.',
        },
        {
          index: '03',
          title: 'Criatividade & colaboração',
          body: 'Acredito que boas ideias ganham força quando são construídas em equipe, ouvindo outras perspectivas e iterando com disposição para aprender.',
        },
      ],
      journeyTitle: 'Formação, Experiência & Idiomas',
      educationTitle: 'Formação Técnica',
      educationPeriod: '2024 – atual',
      educationCourse: 'Ensino Médio Integrado ao Técnico em Informática',
      educationSchool: 'Escola Técnica Estadual Monteiro Lobato (CIMOL) — Taquara, RS',
      experienceTitle: 'Experiência Profissional',
      experiencePeriod: '2023 – 2025 · Igrejinha, RS',
      experienceRole: 'Auxiliar de Atendimento e Administrativo',
      experienceCompany: 'Vidraçaria Futura',
      experienceBullets: [
        'Atendimento a clientes presencialmente e por telefone/WhatsApp, tirando dúvidas e registrando pedidos.',
        'Cadastro de orçamentos no sistema da empresa, emissão de notas fiscais e apoio administrativo.',
      ],
      languagesTitle: 'Idiomas',
      englishLabel: 'Inglês — Nível B2 (Intermediário)',
      englishDetail: 'Certificado oficial EF SET',
      englishCertLink: 'Verificar certificado',
      eventsTitle: 'Hackathons, Eventos & Comunidade',
      eventsSubtitle: 'Participações em desafios colaborativos e encontros de inovação e tecnologia.',
      eventFilterAll: 'Todos',
      eventFilterHackathon: 'Hackathons',
      eventFilterCommunity: 'Eventos & Comunidade',
      eventBadgeHackathon: 'Hackathon',
      eventBadgeCommunity: 'Evento',
      eventCertLink: 'Ver certificado',
      events: [
        {
          name: 'Hackatime 2026',
          detail: 'Desenvolvimento e apresentação de soluções em equipe.',
          kind: 'hackathon',
          certUrl: 'https://drive.google.com/file/d/161vn5yvOeHiXw2aPDcy4jhF45Nl0NNji/view?usp=drivesdk',
        },
        {
          name: 'Ecovalor 2026',
          detail: 'Hackathon focado em resolução de problemas e trabalho colaborativo.',
          kind: 'hackathon',
          certUrl: 'https://drive.google.com/file/d/1ai1cWB4lkojtNXqSrBUwIweZ2HgJN8g-/view?usp=drivesdk',
        },
        {
          name: 'Gramado Summit 2026',
          detail: 'Evento de inovação, tecnologia e empreendedorismo.',
          kind: 'event',
          certUrl: 'https://drive.google.com/file/d/1_TJ4H1PRZB5XV0APyh-VKDMvS-am1CPh/view?usp=drivesdk',
        },
        {
          name: 'Elas na TI 2026',
          detail: 'Encontro de tecnologia, networking e participação de mulheres na área.',
          kind: 'event',
          certUrl: 'https://drive.google.com/file/d/1pNfuGeMWACzHyAt0l4wuGUnzPpGdbV2i/view?usp=sharing',
        },
        {
          name: 'Taquara Summit 2026',
          detail: 'Evento regional de inovação, tecnologia e empreendedorismo.',
          kind: 'event',
        },
        {
          name: 'Meetup de Devs do Vale do Paranhana (9ª ed.)',
          detail: 'Encontro da comunidade de desenvolvedores na FACCAT (Taquara/RS), set. 2026.',
          kind: 'event',
        },
      ],
    },
    skills: {
      eyebrow: 'Base Técnica',
      heading: 'Tecnologias & ferramentas',
      subtitle:
        'Um panorama direto das linguagens, frameworks e ferramentas que utilizo na construção dos projetos e ao longo da formação técnica.',
    },
    contact: {
      eyebrow: 'Próximo Passo',
      heading: 'Vamos conversar?',
      subtitle:
        'Estou em busca de uma oportunidade de estágio na área de Tecnologia da Informação, com disponibilidade integral e vontade de aprender e contribuir em diferentes frentes.',
      availabilityNote: 'Igrejinha / Vale do Paranhana (RS) · Estágio em TI',
      emailLabel: 'E-mail direto',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      resumeLabel: 'Currículo completo',
      resumeAction: 'Abrir / baixar PDF',
    },
  },
  en: {
    metaTitle: 'Sara Castilhos — Technology & Design Portfolio',
    nav: {
      projects: 'Projects',
      about: 'About',
      skills: 'Skills',
      contact: 'Contact',
      resume: 'Resume',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      backToTop: 'Back to top',
    },
    hero: {
      headlineLine1: 'Curiosity to explore,',
      headlineAccent: 'craft to build.',
      name: 'Sara Amabili Castilhos',
      role: 'IT Technician Student · CIMOL',
      intro:
        'Learning hands-on, keeping every stage organized, and turning real problems into clear software and interfaces. Here I gather the projects, prototypes, and studies built throughout my technical IT journey.',
      primaryCta: 'Explore projects',
      contactCta: "Let's talk",
      resumeCta: 'Resume (PDF)',
      photoAlt: 'Portrait of Sara Amabili Castilhos',
      photoCaptionTitle: 'Open to IT Internships',
      photoCaptionDetail: 'Full-time availability · Igrejinha, RS',
      scrollHint: 'Scroll to explore',
    },
    marquee: [
      'Full-Stack Web Systems',
      'UI/UX & Figma Prototypes',
      'REST APIs & Databases',
      'Software Development',
      'Hackathons & Tech Community',
      'Logic & Algorithms in C',
    ],
    projects: {
      eyebrow: 'Curated Work',
      heading: 'Selected projects',
      subtitle:
        'From web development to Figma prototypes and C logic — browse the featured selection or filter by category.',
      featuredTab: 'Featured',
      viewAllBtn: 'View full catalog',
      openCategory: 'Explore category',
      backToHome: 'Back to portfolio',
      allTabLabel: 'All',
      allTitle: 'All projects',
      allDescription:
        'Complete catalog of web systems, REST APIs, C logic projects, Figma prototypes, and front-end studies created during my technical program.',
      exercisesDividerLabel: 'Front-end Studies & Exercises',
      categories: [
        {
          id: 'web',
          title: 'Systems & Web',
          description:
            'Full-stack web applications, database integration, external APIs, and automated testing.',
          tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
        },
        {
          id: 'backend',
          title: 'Back-end & Logic',
          description:
            'Authenticated and documented REST APIs, database modeling, and C programming.',
          tags: ['Express', 'JWT', 'Swagger', 'MySQL', 'MongoDB', 'C'],
        },
        {
          id: 'design',
          title: 'UI/UX & Prototypes',
          description:
            'Interfaces and user flows crafted in Figma alongside visually focused web pages.',
          tags: ['Figma', 'UI/UX', 'Bootstrap', 'HTML & CSS'],
        },
        {
          id: 'exercises',
          title: 'Front-end Studies',
          description:
            'Visual HTML5 and CSS3 studies practicing CSS Grid, fluid responsiveness, and layout.',
          tags: ['HTML5', 'CSS3', 'CSS Grid', 'Responsive'],
        },
      ],
      detailsBtn: 'Case study',
      liveBtn: 'Live demo',
      codeBtn: 'GitHub',
      figmaBtn: 'Figma',
      interactiveHintRpg: 'Choose your move — life or death',
      interactiveHintApi: 'Click an endpoint to inspect its contract',
      modal: {
        close: 'Close modal',
        prevProject: 'Previous project',
        nextProject: 'Next project',
        context: 'Context',
        whatWasBuilt: 'What was built',
        highlights: 'Technical highlights',
        stack: 'Tech stack & tools',
        links: 'Project links',
      },
    },
    about: {
      eyebrow: 'Behind the work',
      heading: 'About me & journey',
      lead: 'Curiosity across technology disciplines, structured execution, and genuine care for user clarity.',
      bio1: 'I am 18 years old, based in Igrejinha (RS, Brazil), completing my High School Integrated IT Technician program at CIMOL (Taquara/RS). I enjoy moving across software logic, structured workflows, and visual interface craft — always learning by building and organizing every step carefully.',
      bio2: 'Beyond coursework, I actively join hackathons and regional tech gatherings to collaborate in teams, exchange ideas, and broaden my perspective on solving real-world problems with technology.',
      pillarsTitle: 'How I think & build',
      pillars: [
        {
          index: '01',
          title: 'Hands-on curiosity',
          body: 'I explore multiple areas — from back-end and databases to interface design — because seeing the whole picture leads to more thoughtful solutions.',
        },
        {
          index: '02',
          title: 'Organization & detail',
          body: 'I care about clear workflows, visual precision, and validating behavior thoroughly before calling a project complete.',
        },
        {
          index: '03',
          title: 'Creativity & teamwork',
          body: 'Great ideas grow stronger through collaboration, listening to different perspectives, and staying eager to learn.',
        },
      ],
      journeyTitle: 'Education, Experience & Languages',
      educationTitle: 'Technical Education',
      educationPeriod: '2024 – present',
      educationCourse: 'High School Integrated IT Technician Program',
      educationSchool: 'Escola Técnica Estadual Monteiro Lobato (CIMOL) — Taquara, RS',
      experienceTitle: 'Work Experience',
      experiencePeriod: '2023 – 2025 · Igrejinha, RS',
      experienceRole: 'Customer Service & Administrative Assistant',
      experienceCompany: 'Vidraçaria Futura',
      experienceBullets: [
        'Supported customers in person, by phone, and via WhatsApp, answering questions and registering orders.',
        'Entered quotes into the company system, issued invoices, and provided daily administrative support.',
      ],
      languagesTitle: 'Languages',
      englishLabel: 'English — B2 Upper Intermediate',
      englishDetail: 'Verified EF SET Certificate',
      englishCertLink: 'Verify certificate',
      eventsTitle: 'Hackathons, Events & Community',
      eventsSubtitle: 'Hands-on participation in collaborative challenges and technology events.',
      eventFilterAll: 'All',
      eventFilterHackathon: 'Hackathons',
      eventFilterCommunity: 'Events & Community',
      eventBadgeHackathon: 'Hackathon',
      eventBadgeCommunity: 'Event',
      eventCertLink: 'View certificate',
      events: [
        {
          name: 'Hackatime 2026',
          detail: 'Team-based solution development and pitching.',
          kind: 'hackathon',
          certUrl: 'https://drive.google.com/file/d/161vn5yvOeHiXw2aPDcy4jhF45Nl0NNji/view?usp=drivesdk',
        },
        {
          name: 'Ecovalor 2026',
          detail: 'Collaborative problem-solving hackathon.',
          kind: 'hackathon',
          certUrl: 'https://drive.google.com/file/d/1ai1cWB4lkojtNXqSrBUwIweZ2HgJN8g-/view?usp=drivesdk',
        },
        {
          name: 'Gramado Summit 2026',
          detail: 'Innovation, technology, and entrepreneurship conference.',
          kind: 'event',
          certUrl: 'https://drive.google.com/file/d/1_TJ4H1PRZB5XV0APyh-VKDMvS-am1CPh/view?usp=drivesdk',
        },
        {
          name: 'Elas na TI 2026',
          detail: 'Technology, networking, and women-in-tech gathering.',
          kind: 'event',
          certUrl: 'https://drive.google.com/file/d/1pNfuGeMWACzHyAt0l4wuGUnzPpGdbV2i/view?usp=sharing',
        },
        {
          name: 'Taquara Summit 2026',
          detail: 'Regional innovation, technology, and entrepreneurship conference.',
          kind: 'event',
        },
        {
          name: 'Meetup de Devs do Vale do Paranhana (9th ed.)',
          detail: 'Local developer community meetup at FACCAT (Taquara/RS), Sep 2026.',
          kind: 'event',
        },
      ],
    },
    skills: {
      eyebrow: 'Technical Foundation',
      heading: 'Technologies & tools',
      subtitle:
        'A concise overview of the languages, frameworks, and tools I use across my projects and technical education.',
    },
    contact: {
      eyebrow: 'Next Step',
      heading: "Let's talk?",
      subtitle:
        'I am looking for an internship opportunity in Information Technology, with full-time availability and enthusiasm to learn and contribute across different areas.',
      availabilityNote: 'Igrejinha / Vale do Paranhana (RS, Brazil) · IT Internship',
      emailLabel: 'Direct Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      resumeLabel: 'Full Resume',
      resumeAction: 'Open / download PDF',
    },
  },
};
