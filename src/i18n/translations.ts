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

export interface AboutChapter {
  id: string;
  label: string;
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
    nameFirstLine: string;
    nameSecondLine: string;
    role: string;
    intro: string;
    primaryCta: string;
    contactCta: string;
    resumeCta: string;
    photoAlt: string;
    photoCaptionTitle: string;
    photoCaptionDetail: string;
  };
  marquee: string[];
  projects: {
    heading: string;
    featuredLabel: string;
    catalogHeading: string;
    prevLabel: string;
    nextLabel: string;
    viewAllBtn: string;
    backToHome: string;
    allTabLabel: string;
    allTitle: string;
    allDescription: string;
    itemsCountLabel: string;
    exercisesDividerLabel: string;
    showMoreBtn: string;
    showLessBtn: string;
    swipeHint: string;
    pauseAuto: string;
    playAuto: string;
    gridViewLabel: string;
    listViewLabel: string;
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
    heading: string;
    chapters: AboutChapter[];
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
    eventFilterAll: string;
    eventFilterHackathon: string;
    eventFilterCommunity: string;
    eventBadgeHackathon: string;
    eventBadgeCommunity: string;
    eventCertLink: string;
    events: EventEntry[];
  };
  skills: {
    heading: string;
    interactiveHint: string;
    appliedInLabel: string;
    academicFallback: string;
    clearFilter: string;
  };
  contact: {
    heading: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    linkedinLabel: string;
    githubLabel: string;
    resumeLabel: string;
    resumeAction: string;
    colophon: string;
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
      nameFirstLine: 'Sara Amabili',
      nameSecondLine: 'Castilhos',
      role: 'Técnico em Informática · CIMOL',
      intro:
        'Projetos em desenvolvimento web, APIs, protótipos no Figma e estudos da minha formação técnica.',
      primaryCta: 'Explorar projetos',
      contactCta: 'Vamos conversar',
      resumeCta: 'Currículo (PDF)',
      photoAlt: 'Foto de perfil de Sara Amabili Castilhos',
      photoCaptionTitle: 'Disponível para estágio em TI',
      photoCaptionDetail: 'Igrejinha, RS · Integral',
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
      heading: 'Projetos',
      featuredLabel: 'Em destaque',
      catalogHeading: 'Catálogo completo',
      prevLabel: 'Projeto anterior',
      nextLabel: 'Próximo projeto',
      viewAllBtn: 'Ver catálogo completo',
      backToHome: 'Voltar ao portfólio',
      allTabLabel: 'Todos',
      allTitle: 'Todos os projetos',
      allDescription:
        'Sistemas web, APIs REST, lógica em C, protótipos no Figma e estudos de front-end.',
      itemsCountLabel: 'itens',
      exercisesDividerLabel: 'Estudos & Exercícios de Front-end',
      showMoreBtn: 'Ver mais projetos',
      showLessBtn: 'Mostrar menos',
      swipeHint: 'Arraste para o lado',
      pauseAuto: 'Pausar alternância automática',
      playAuto: 'Ativar alternância automática',
      gridViewLabel: 'Visualizar em grade',
      listViewLabel: 'Visualizar em lista',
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
      detailsBtn: 'Detalhes',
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
      heading: 'Sobre mim',
      chapters: [
        { id: 'sobre-historia', label: 'História' },
        { id: 'sobre-principios', label: 'Como penso' },
        { id: 'sobre-trajetoria', label: 'Trajetória' },
        { id: 'sobre-comunidade', label: 'Comunidade' },
      ],
      bio1: 'Tenho 18 anos, moro em Igrejinha (RS) e curso o Ensino Médio Integrado ao Técnico em Informática no CIMOL (Taquara/RS). Gosto de transitar entre a lógica do código, a organização de projetos e o cuidado visual das interfaces — sempre aprendendo na prática e estruturando bem cada etapa.',
      bio2: 'Além dos projetos acadêmicos, participo de hackathons e encontros regionais de tecnologia, onde troco ideias, trabalho em equipe e acompanho como a tecnologia resolve problemas reais.',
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
          body: 'Estruturo etapas com clareza, cuido dos detalhes visuais e valido o que foi feito antes de considerar algo pronto.',
        },
        {
          index: '03',
          title: 'Criatividade & colaboração',
          body: 'Boas ideias ganham força quando construídas em equipe, ouvindo outras perspectivas e iterando com disposição para aprender.',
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
      heading: 'Tecnologias & ferramentas',
      interactiveHint: 'Selecione uma tecnologia para ver onde foi aplicada',
      appliedInLabel: 'Aplicado em',
      academicFallback: 'Praticado nas disciplinas do Técnico em Informática no CIMOL.',
      clearFilter: 'Limpar seleção',
    },
    contact: {
      heading: 'Vamos conversar?',
      subtitle:
        'Busco uma oportunidade de estágio em Tecnologia da Informação, com disponibilidade integral e vontade de aprender e contribuir em diferentes frentes.',
      emailLabel: 'E-mail direto',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      resumeLabel: 'Currículo completo',
      resumeAction: 'Abrir / baixar PDF',
      colophon: '© 2026 Sara Amabili Castilhos · Igrejinha, RS',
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
      nameFirstLine: 'Sara Amabili',
      nameSecondLine: 'Castilhos',
      role: 'IT Technician Student · CIMOL',
      intro:
        'Web systems, REST APIs, Figma prototypes, and studies built during my technical IT program.',
      primaryCta: 'Explore projects',
      contactCta: "Let's talk",
      resumeCta: 'Resume (PDF)',
      photoAlt: 'Portrait of Sara Amabili Castilhos',
      photoCaptionTitle: 'Open to IT Internships',
      photoCaptionDetail: 'Igrejinha, RS · Full-time',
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
      heading: 'Projects',
      featuredLabel: 'Featured',
      catalogHeading: 'Full catalog',
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      viewAllBtn: 'View full catalog',
      backToHome: 'Back to portfolio',
      allTabLabel: 'All',
      allTitle: 'All projects',
      allDescription:
        'Web systems, REST APIs, C logic projects, Figma prototypes, and front-end studies.',
      itemsCountLabel: 'items',
      exercisesDividerLabel: 'Front-end Studies & Exercises',
      showMoreBtn: 'Show more projects',
      showLessBtn: 'Show less',
      swipeHint: 'Swipe to explore',
      pauseAuto: 'Pause auto-advance',
      playAuto: 'Play auto-advance',
      gridViewLabel: 'Grid view',
      listViewLabel: 'List view',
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
      detailsBtn: 'Details',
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
      heading: 'About me',
      chapters: [
        { id: 'sobre-historia', label: 'Story' },
        { id: 'sobre-principios', label: 'How I think' },
        { id: 'sobre-trajetoria', label: 'Journey' },
        { id: 'sobre-comunidade', label: 'Community' },
      ],
      bio1: 'I am 18 years old, based in Igrejinha (RS, Brazil), completing my High School Integrated IT Technician program at CIMOL (Taquara/RS). I enjoy moving across software logic, structured workflows, and visual interface craft — always learning by building and organizing every step carefully.',
      bio2: 'Beyond coursework, I join hackathons and regional tech gatherings to collaborate in teams, exchange ideas, and see how technology solves real-world problems.',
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
          body: 'I structure workflows clearly, care about visual details, and validate behavior thoroughly before calling a project complete.',
        },
        {
          index: '03',
          title: 'Creativity & teamwork',
          body: 'Good ideas grow stronger through collaboration, listening to different perspectives, and staying eager to learn.',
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
      heading: 'Technologies & tools',
      interactiveHint: 'Select a technology to see where it was applied',
      appliedInLabel: 'Applied in',
      academicFallback: 'Practiced throughout coursework in the IT Technician program at CIMOL.',
      clearFilter: 'Clear selection',
    },
    contact: {
      heading: "Let's talk?",
      subtitle:
        'Looking for an IT internship opportunity with full-time availability and eagerness to learn and contribute across different areas.',
      emailLabel: 'Direct Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      resumeLabel: 'Full Resume',
      resumeAction: 'Open / download PDF',
      colophon: '© 2026 Sara Amabili Castilhos · Igrejinha, RS',
    },
  },
};
