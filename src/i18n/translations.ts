import type { CategoryRoute, Language } from '../types';

export interface CategoryMeta {
  id: Exclude<CategoryRoute, 'all'>;
  title: string;
  description: string;
  tags: string[];
}

export interface Translations {
  metaTitle: string;
  nav: {
    about: string;
    projects: string;
    skills: string;
    contact: string;
    resume: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    name: string;
    role: string;
    intro: string;
    primaryCta: string;
    resumeCta: string;
    photoAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    bio1: string;
    bio2: string;
    educationTitle: string;
    educationPeriod: string;
    educationCourse: string;
    educationSchool: string;
    experienceTitle: string;
    experiencePeriod: string;
    experienceRole: string;
    experienceCompany: string;
    experienceBullets: string[];
    eventsTitle: string;
    eventCertLink: string;
    events: { name: string; detail: string; certUrl?: string }[];
    languagesTitle: string;
    englishLabel: string;
    englishDetail: string;
    englishCertLink: string;
    softSkillsTitle: string;
    softSkills: string[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    openCategory: string;
    viewAllBtn: string;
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
    modal: {
      close: string;
      context: string;
      whatWasBuilt: string;
      highlights: string;
      stack: string;
      links: string;
    };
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
    emailCardTitle: string;
    emailCardAction: string;
    linkedinCardTitle: string;
    linkedinCardAction: string;
    githubCardTitle: string;
    githubCardAction: string;
    resumeCardTitle: string;
    resumeCardAction: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  pt: {
    metaTitle: 'Sara Castilhos — Portfólio',
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      skills: 'Habilidades',
      contact: 'Contato',
      resume: 'Currículo (PDF)',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    hero: {
      name: 'Sara Amabili Castilhos',
      role: 'Estudante de Técnico em Informática · CIMOL',
      intro:
        'Em busca de estágio na área de Tecnologia da Informação. Espaço dedicado a reunir trajetória, estudos e projetos desenvolvidos ao longo da formação técnica.',
      primaryCta: 'Ver projetos',
      resumeCta: 'Acessar currículo (PDF)',
      photoAlt: 'Foto de perfil de Sara Amabili Castilhos',
    },
    about: {
      eyebrow: 'Apresentação',
      heading: 'Sobre mim',
      bio1: 'Tenho 18 anos, moro em Igrejinha (RS) e curso o Ensino Médio Integrado ao Técnico em Informática no CIMOL (Taquara/RS). Tenho curiosidade e interesse por diferentes áreas da tecnologia — gosto de aprender na prática, organizar bem cada etapa dos projetos e cuidar da clareza na experiência de uso.',
      bio2: 'Além dos projetos do curso, participo de hackathons e eventos de tecnologia para trabalhar em equipe, trocar experiências e conhecer novas perspectivas dentro da área de TI.',
      educationTitle: 'Formação',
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
      eventsTitle: 'Eventos & Hackathons',
      eventCertLink: 'Ver certificado',
      events: [
        {
          name: 'Hackatime 2026',
          detail: 'Desenvolvimento e apresentação de soluções em equipe.',
          certUrl: 'https://drive.google.com/file/d/161vn5yvOeHiXw2aPDcy4jhF45Nl0NNji/view?usp=drivesdk',
        },
        {
          name: 'Ecovalor 2026',
          detail: 'Hackathon focado em resolução de problemas e trabalho colaborativo.',
          certUrl: 'https://drive.google.com/file/d/1ai1cWB4lkojtNXqSrBUwIweZ2HgJN8g-/view?usp=drivesdk',
        },
        {
          name: 'Gramado Summit 2026',
          detail: 'Evento de inovação, tecnologia e empreendedorismo.',
          certUrl: 'https://drive.google.com/file/d/1_TJ4H1PRZB5XV0APyh-VKDMvS-am1CPh/view?usp=drivesdk',
        },
        {
          name: 'Elas na TI 2026',
          detail: 'Encontro de tecnologia, networking e participação de mulheres na área.',
          certUrl: 'https://drive.google.com/file/d/1pNfuGeMWACzHyAt0l4wuGUnzPpGdbV2i/view?usp=sharing',
        },
        {
          name: 'Taquara Summit 2026',
          detail: 'Evento regional de inovação, tecnologia e empreendedorismo.',
        },
        {
          name: 'Meetup de Devs do Vale do Paranhana (9ª ed.)',
          detail: 'Encontro da comunidade de desenvolvedores na FACCAT (Taquara/RS), set. 2026.',
        },
      ],
      languagesTitle: 'Idiomas',
      englishLabel: 'Inglês — Nível B2 (Intermediário)',
      englishDetail: 'Certificado oficial EF SET',
      englishCertLink: 'Verificar certificado',
      softSkillsTitle: 'Competências',
      softSkills: ['Atenção aos detalhes', 'Organização', 'Trabalho em equipe', 'Criatividade', 'Vontade de aprender'],
    },
    projects: {
      eyebrow: 'Trabalhos & Estudos',
      heading: 'Projetos por categoria',
      subtitle:
        'Escolha uma categoria para abrir os projetos correspondentes — ou visualize todos reunidos em uma única página.',
      openCategory: 'Abrir categoria',
      viewAllBtn: 'Ver todos os projetos',
      backToHome: 'Voltar ao portfólio',
      allTabLabel: 'Todos',
      allTitle: 'Todos os projetos',
      allDescription:
        'Visão completa dos projetos em código, protótipos no Figma e estudos de front-end desenvolvidos ao longo da formação.',
      exercisesDividerLabel: 'Estudos & Exercícios de Front-end',
      categories: [
        {
          id: 'web',
          title: 'Sistemas & Web',
          description: 'Aplicações web completas, integração com bancos de dados, APIs externas e testes automatizados.',
          tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
        },
        {
          id: 'backend',
          title: 'Back-end & Lógica',
          description: 'APIs REST com autenticação e documentação, modelagem de dados e programação em linguagem C.',
          tags: ['Express', 'JWT', 'Swagger', 'MySQL', 'MongoDB', 'C'],
        },
        {
          id: 'design',
          title: 'UI/UX & Protótipos',
          description: 'Interfaces e fluxos de navegação criados no Figma e páginas com foco em experiência visual.',
          tags: ['Figma', 'UI/UX', 'Bootstrap', 'HTML & CSS'],
        },
        {
          id: 'exercises',
          title: 'Estudos & Exercícios de Front-end',
          description: 'Práticas visuais em HTML5 e CSS3 explorando CSS Grid, responsividade fluida e composição.',
          tags: ['HTML5', 'CSS3', 'CSS Grid', 'Responsividade'],
        },
      ],
      detailsBtn: 'Ver detalhes',
      liveBtn: 'Ver no ar',
      codeBtn: 'GitHub',
      figmaBtn: 'Figma',
      modal: {
        close: 'Fechar detalhes',
        context: 'Contexto',
        whatWasBuilt: 'O que foi construído',
        highlights: 'Destaques técnicos',
        stack: 'Tecnologias e ferramentas',
        links: 'Acessar projeto',
      },
    },
    skills: {
      eyebrow: 'Base Técnica',
      heading: 'Tecnologias & Ferramentas',
      subtitle:
        'Ferramentas que venho praticando em projetos acadêmicos, sistemas completos, testes automatizados e prototipação.',
    },
    contact: {
      eyebrow: 'Contato',
      heading: 'Vamos conversar?',
      subtitle:
        'Busco uma oportunidade de estágio na área de Tecnologia da Informação, com disponibilidade integral e interesse em aprender e contribuir em diferentes frentes.',
      emailCardTitle: 'E-mail direto',
      emailCardAction: 'saraamabilicastilhos@gmail.com',
      linkedinCardTitle: 'LinkedIn',
      linkedinCardAction: '/in/sara-amabili-castilhos',
      githubCardTitle: 'GitHub',
      githubCardAction: '@SaraCastilhos',
      resumeCardTitle: 'Currículo completo',
      resumeCardAction: 'Abrir / baixar PDF',
    },
  },
  en: {
    metaTitle: 'Sara Castilhos — Portfolio',
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      resume: 'Resume (PDF)',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      name: 'Sara Amabili Castilhos',
      role: 'IT Technician Student · CIMOL',
      intro:
        'Seeking an internship in Information Technology. A space dedicated to gathering background, studies, and projects built throughout the technical program.',
      primaryCta: 'View projects',
      resumeCta: 'View Resume (PDF)',
      photoAlt: 'Portrait of Sara Amabili Castilhos',
    },
    about: {
      eyebrow: 'Introduction',
      heading: 'About me',
      bio1: 'I am 18 years old, based in Igrejinha (RS, Brazil), and currently completing my High School Integrated IT Technician degree at CIMOL. I am curious about different areas across technology — I enjoy learning hands-on, keeping each step of a project well organized, and caring for clear user experiences.',
      bio2: 'Beyond coursework, I join hackathons and tech events to collaborate in teams, share ideas, and explore new perspectives in IT.',
      educationTitle: 'Education',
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
      eventsTitle: 'Events & Hackathons',
      eventCertLink: 'View certificate',
      events: [
        {
          name: 'Hackatime 2026',
          detail: 'Team-based solution development and pitching.',
          certUrl: 'https://drive.google.com/file/d/161vn5yvOeHiXw2aPDcy4jhF45Nl0NNji/view?usp=drivesdk',
        },
        {
          name: 'Ecovalor 2026',
          detail: 'Collaborative problem-solving hackathon.',
          certUrl: 'https://drive.google.com/file/d/1ai1cWB4lkojtNXqSrBUwIweZ2HgJN8g-/view?usp=drivesdk',
        },
        {
          name: 'Gramado Summit 2026',
          detail: 'Innovation, technology, and entrepreneurship conference.',
          certUrl: 'https://drive.google.com/file/d/1_TJ4H1PRZB5XV0APyh-VKDMvS-am1CPh/view?usp=drivesdk',
        },
        {
          name: 'Elas na TI 2026',
          detail: 'Technology, networking, and women-in-tech gathering.',
          certUrl: 'https://drive.google.com/file/d/1pNfuGeMWACzHyAt0l4wuGUnzPpGdbV2i/view?usp=sharing',
        },
        {
          name: 'Taquara Summit 2026',
          detail: 'Regional innovation, technology, and entrepreneurship conference.',
        },
        {
          name: 'Meetup de Devs do Vale do Paranhana (9th ed.)',
          detail: 'Local developer community meetup at FACCAT (Taquara/RS), Sep 2026.',
        },
      ],
      languagesTitle: 'Languages',
      englishLabel: 'English — B2 Upper Intermediate',
      englishDetail: 'Verified EF SET Certificate',
      englishCertLink: 'Verify certificate',
      softSkillsTitle: 'Core Strengths',
      softSkills: ['Attention to detail', 'Organization', 'Teamwork', 'Creativity', 'Eagerness to learn'],
    },
    projects: {
      eyebrow: 'Work & Studies',
      heading: 'Projects by category',
      subtitle:
        'Choose a category to open its dedicated project list — or view all projects together on a single page.',
      openCategory: 'Open category',
      viewAllBtn: 'View all projects',
      backToHome: 'Back to portfolio',
      allTabLabel: 'All',
      allTitle: 'All projects',
      allDescription:
        'Complete view of software projects, Figma prototypes, and front-end studies developed during the technical program.',
      exercisesDividerLabel: 'Front-end Studies & Exercises',
      categories: [
        {
          id: 'web',
          title: 'Systems & Web',
          description: 'Full-stack web applications, database integration, external APIs, and automated testing.',
          tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
        },
        {
          id: 'backend',
          title: 'Back-end & Logic',
          description: 'Authenticated and documented REST APIs, database modeling, and C programming.',
          tags: ['Express', 'JWT', 'Swagger', 'MySQL', 'MongoDB', 'C'],
        },
        {
          id: 'design',
          title: 'UI/UX & Prototypes',
          description: 'Interfaces and user flows crafted in Figma alongside visually focused web pages.',
          tags: ['Figma', 'UI/UX', 'Bootstrap', 'HTML & CSS'],
        },
        {
          id: 'exercises',
          title: 'Front-end Studies & Exercises',
          description: 'Visual HTML5 and CSS3 studies practicing CSS Grid, fluid responsiveness, and layout.',
          tags: ['HTML5', 'CSS3', 'CSS Grid', 'Responsive'],
        },
      ],
      detailsBtn: 'View details',
      liveBtn: 'Live demo',
      codeBtn: 'GitHub',
      figmaBtn: 'Figma',
      modal: {
        close: 'Close modal',
        context: 'Context',
        whatWasBuilt: 'What was built',
        highlights: 'Technical highlights',
        stack: 'Tech stack & tools',
        links: 'Project links',
      },
    },
    skills: {
      eyebrow: 'Technical Foundation',
      heading: 'Skills & Tooling',
      subtitle:
        'Technologies and tools practiced across academic projects, full-stack systems, automated testing, and prototyping.',
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Let's talk?",
      subtitle:
        'I am looking for an internship opportunity in Information Technology, with full-time availability and enthusiasm to learn and contribute across different areas.',
      emailCardTitle: 'Direct Email',
      emailCardAction: 'saraamabilicastilhos@gmail.com',
      linkedinCardTitle: 'LinkedIn',
      linkedinCardAction: '/in/sara-amabili-castilhos',
      githubCardTitle: 'GitHub',
      githubCardAction: '@SaraCastilhos',
      resumeCardTitle: 'Full Resume',
      resumeCardAction: 'Open / download PDF',
    },
  },
};
