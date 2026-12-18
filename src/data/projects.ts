import type { Project, SkillGroup, StudyExercise } from '../types';

export const PROFILE = {
  name: 'Sara Amabili Castilhos',
  shortName: 'Sara Castilhos',
  photo: '/images/sara-perfil.jpg',
  email: 'saraamabilicastilhos@gmail.com',
  github: 'https://github.com/SaraCastilhos',
  linkedin: 'https://www.linkedin.com/in/sara-amabili-castilhos/',
  resumePdf: '/Curriculo_Sara_Castilhos.pdf',
  efsetCert: 'https://cert.efset.org/45fUQn',
};

export const PROJECTS: Project[] = [
  // 1. Sistemas & Web
  {
    id: 'inova',
    title: {
      pt: 'INOVA — Orientação Profissional',
      en: 'INOVA — Career Guidance Platform',
    },
    category: 'web',
    featured: true,
    badge: {
      pt: 'TCC · Destaque',
      en: 'Capstone · Featured',
    },
    formatLabel: {
      pt: 'Plataforma Full-Stack',
      en: 'Full-Stack Platform',
    },
    summary: {
      pt: 'Plataforma com teste vocacional RIASEC sem cadastro obrigatório, guia de profissões (CBO/Novo CAGED), cursos regionais e comunidade.',
      en: 'Career guidance platform featuring an open RIASEC vocational test, an occupation guide (CBO/Novo CAGED data), regional courses, and community.',
    },
    context: {
      pt: 'Trabalho de Conclusão de Curso (TCC) no Técnico em Informática do CIMOL, pensado para ajudar estudantes do Vale do Paranhana a explorar carreiras com clareza.',
      en: 'Capstone project for the IT Technician program at CIMOL, designed to help students explore career paths clearly without an upfront sign-up barrier.',
    },
    whatWasBuilt: {
      pt: 'Aplicação full-stack com fluxo RIASEC de resultados imediatos, catálogo pesquisável de profissões, rotas de cursos técnicos/superiores, espaço de comunidade e área administrativa com moderação.',
      en: 'Full-stack web app with immediate RIASEC test scoring, a searchable catalog of professions, regional course listings, a community space, and an admin moderation area.',
    },
    highlights: {
      pt: [
        'Teste vocacional RIASEC (modelo O*NET) acessível sem barreira de cadastro',
        'Guia estruturado de ocupações com dados oficiais da CBO e Novo CAGED',
        'Arquitetura em Next.js + TypeScript integrada ao Supabase (PostgreSQL e Auth)',
      ],
      en: [
        'RIASEC vocational test (O*NET model) accessible with zero sign-up friction',
        'Structured occupation guide backed by official Brazilian CBO & Novo CAGED data',
        'Next.js + TypeScript architecture integrated with Supabase (PostgreSQL & Auth)',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: {
      live: 'https://inovav2.vercel.app',
      github: 'https://github.com/SaraCastilhos/INOVA_v2',
    },
    preview: 'inova',
    presentation: 'spotlight',
    image: '/images/projects/inova.png',
  },
  {
    id: 'fhdod',
    title: {
      pt: 'Pesquisa de Satisfação — Hospital FHDOD',
      en: 'Satisfaction Survey System — FHDOD Hospital',
    },
    category: 'web',
    featured: true,
    badge: {
      pt: 'Projeto Integrador · QA',
      en: 'Integrative Project · QA',
    },
    formatLabel: {
      pt: 'Sistema Web & QA',
      en: 'Web System & QA',
    },
    summary: {
      pt: 'Sistema hospitalar com pesquisa por QR Code, ouvidoria, tela pública e painel de indicadores, validado com testes automatizados.',
      en: 'Hospital feedback system featuring QR Code surveys, ombudsman channel, public display, and KPI dashboard, backed by automated tests.',
    },
    context: {
      pt: 'Projeto Integrador (em dupla) desenvolvido para o contexto real da Fundação Hospitalar Dr. Oswaldo Diesel, em Três Coroas/RS.',
      en: 'Pair-developed Integrative Project built for the real-world context of Dr. Oswaldo Diesel Hospital Foundation in Três Coroas, RS.',
    },
    whatWasBuilt: {
      pt: 'Interface em React conectada a uma API Node.js/Express e banco PostgreSQL, cobrindo coleta rápida via QR Code, registro de ouvidoria, painel gerencial e suíte de testes automatizados.',
      en: 'React front-end connected to a Node.js/Express API and PostgreSQL database, covering quick QR Code surveys, ombudsman submissions, KPI analytics, and an automated test suite.',
    },
    highlights: {
      pt: [
        'Testes automatizados de integração e front-end com Jest, Supertest e Vitest',
        'Elaboração de plano e relatório formal de testes (QA)',
        'Fluxo acessível por QR Code para pacientes e painel de indicadores para gestão',
      ],
      en: [
        'Automated integration and front-end tests written with Jest, Supertest, and Vitest',
        'Formal QA test plan and test execution report documentation',
        'QR Code patient survey flow paired with an administrative KPI dashboard',
      ],
    },
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Jest', 'Supertest', 'Vitest'],
    links: {
      live: 'https://sistema-de-pesquisa-de-satisfacao-b.vercel.app',
      github: 'https://github.com/SaraCastilhos/Sistema-de-Pesquisa-de-Satisfacao',
    },
    preview: 'fhdod',
    presentation: 'wide',
    image: '/images/projects/fhdod.png',
    imageLabel: {
      pt: 'Painel de Experiência',
      en: 'Experience Panel',
    },
    secondaryImage: '/images/projects/fhdod-survey.png',
    secondaryImageLabel: {
      pt: 'Pesquisa do Paciente',
      en: 'Patient Survey',
    },
  },
  {
    id: 'tmdb-movies',
    title: {
      pt: 'Catálogo de Filmes (TMDB)',
      en: 'Movie Catalog (TMDB)',
    },
    category: 'web',
    formatLabel: {
      pt: 'Front-end · API Externa',
      en: 'Front-end · External API',
    },
    summary: {
      pt: 'Aplicação React integrada à API do TMDB com busca em tempo real, filtro por categorias, favoritos e comentários.',
      en: 'React application consuming the TMDB API with real-time search, category filtering, favorites list, and user comments.',
    },
    context: {
      pt: 'Projeto focado em consumo de API externa, gerenciamento de estado no front-end e experiência fluida de navegação.',
      en: 'Front-end project focused on external API integration, client-side state management, and smooth browsing UX.',
    },
    whatWasBuilt: {
      pt: 'Catálogo responsivo com página de detalhes de cada título, salvamento de favoritos e área interativa de comentários.',
      en: 'Responsive movie catalog with individual detail views, persistent favorites, and an interactive comment section.',
    },
    highlights: {
      pt: [
        'Consumo assíncrono da API REST do TMDB com tratamento de carregamento',
        'Busca dinâmica, filtros por gênero e gerenciamento de favoritos',
        'Publicação contínua na Vercel',
      ],
      en: [
        'Asynchronous TMDB REST API integration with clean loading states',
        'Dynamic search, genre filters, and favorites management',
        'Deployed live on Vercel',
      ],
    },
    stack: ['React', 'JavaScript', 'CSS3', 'TMDB API'],
    links: {
      live: 'https://api-filme-react-rust.vercel.app',
      github: 'https://github.com/SaraCastilhos/api-filme-react',
    },
    preview: 'movies',
    presentation: 'standard',
    image: '/images/projects/movies.png',
  },
  {
    id: 'mvc-completo',
    title: {
      pt: 'Sistema MVC com Autenticação',
      en: 'MVC Product System with Auth',
    },
    category: 'web',
    formatLabel: {
      pt: 'Arquitetura MVC · SSR',
      en: 'MVC Architecture · SSR',
    },
    summary: {
      pt: 'CRUD completo de produtos com login por sessão e controle de acesso estruturado na arquitetura MVC.',
      en: 'Full product CRUD with session-based authentication and role/access control structured in MVC architecture.',
    },
    context: {
      pt: 'Consolidação dos estudos de arquitetura server-side renderizada (SSR) e persistência relacional em PostgreSQL.',
      en: 'Consolidation of server-side rendered (SSR) architecture and relational persistence using PostgreSQL.',
    },
    whatWasBuilt: {
      pt: 'Aplicação Node.js + Express com templates EJS, rotas protegidas por sessão e operações completas de cadastro, edição e listagem.',
      en: 'Node.js + Express application with EJS templates, session-protected routes, and full create, read, update, and delete workflows.',
    },
    highlights: {
      pt: [
        'Separação clara entre Models, Views (EJS) e Controllers',
        'Autenticação baseada em sessão e proteção de rotas privadas',
        'Persistência em PostgreSQL com deploy funcional na Vercel',
      ],
      en: [
        'Clean separation across Models, Views (EJS), and Controllers',
        'Session-based authentication and protected private routes',
        'PostgreSQL persistence deployed live on Vercel',
      ],
    },
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'JavaScript'],
    links: {
      live: 'https://mvc-projeto-completo.vercel.app',
      github: 'https://github.com/SaraCastilhos/mvc-projeto-completo',
    },
    preview: 'mvc',
    presentation: 'standard',
    image: '/images/projects/mvc.png',
  },
  {
    id: 'eventhub',
    title: {
      pt: 'Eventhub — Gestão de Eventos',
      en: 'Eventhub — Event Management',
    },
    category: 'web',
    formatLabel: {
      pt: 'Aplicação Web · Regras de Negócio',
      en: 'Web App · Business Rules',
    },
    summary: {
      pt: 'Aplicação para organização de eventos e inscrições com autenticação de usuários e controle automático de vagas.',
      en: 'Web application for event organization and registrations featuring user login and automated capacity control.',
    },
    context: {
      pt: 'Projeto voltado a regras de negócio práticas: evitar superlotação e gerenciar inscrições por usuário autenticado.',
      en: 'Project centered on practical business rules: preventing overbooking and managing registrations per authenticated user.',
    },
    whatWasBuilt: {
      pt: 'Fluxo de criação de eventos, autenticação e controle de disponibilidade de vagas em tempo de inscrição.',
      en: 'Event creation workflow, authentication, and real-time seat availability checks upon registration.',
    },
    highlights: {
      pt: [
        'Controle de limite de vagas e validação de inscrições duplicadas',
        'Autenticação de usuários para gerenciamento de eventos',
        'Estrutura modular em JavaScript e Node.js',
      ],
      en: [
        'Capacity limit enforcement and duplicate registration prevention',
        'User authentication for managing events and sign-ups',
        'Modular JavaScript and Node.js codebase',
      ],
    },
    stack: ['JavaScript', 'Node.js', 'HTML5', 'CSS3'],
    links: {
      github: 'https://github.com/SaraCastilhos/Eventhub',
    },
    preview: 'eventhub',
    presentation: 'standard',
  },

  // 2. Back-end & Lógica
  {
    id: 'rpg-masmorra',
    title: {
      pt: 'A Fuga da Masmorra — RPG em C',
      en: 'Dungeon Escape — Text RPG in C',
    },
    category: 'backend',
    featured: true,
    badge: {
      pt: 'Lógica & Algoritmos',
      en: 'Logic & Algorithms',
    },
    formatLabel: {
      pt: 'Terminal Interativo · C',
      en: 'Interactive Terminal · C',
    },
    summary: {
      pt: 'Jogo de aventura em texto no terminal com exploração de salas, sistema de inventário, enigmas com validação de strings e múltiplos finais.',
      en: 'Terminal text-adventure game with room exploration, inventory system, string-validated puzzles, and multiple endings.',
    },
    context: {
      pt: 'Desenvolvido em linguagem C para exercitar lógica estruturada, controle de fluxo, manipulação de strings e gerenciamento de estado em memória.',
      en: 'Built in C to practice structured programming logic, control flow, string manipulation, and in-memory state management.',
    },
    whatWasBuilt: {
      pt: 'Motor interativo de narrativa no terminal onde cada decisão altera o inventário, desbloqueia salas e conduz a diferentes desfechos.',
      en: 'Interactive terminal narrative engine where player choices update inventory items, unlock rooms, and branch toward distinct endings.',
    },
    highlights: {
      pt: [
        'Exploração de salas interligadas e sistema completo de inventário',
        'Enigmas com validação rigorosa de entradas e tratamento de strings em C',
        'Múltiplos finais baseados nas escolhas e itens coletados',
      ],
      en: [
        'Connected room exploration paired with an item inventory system',
        'Puzzles with strict input and string validation in C',
        'Multiple endings driven by player decisions and collected items',
      ],
    },
    stack: {
      pt: ['C', 'Terminal UI', 'Estruturas de Dados'],
      en: ['C', 'Terminal UI', 'Data Structures'],
    },
    links: {
      github: 'https://github.com/SaraCastilhos/RPG-fuga-da-masmorra',
    },
    preview: 'rpg',
    presentation: 'terminal',
  },
  {
    id: 'api-redesocial',
    title: {
      pt: 'API REST — Rede Social',
      en: 'REST API — Social Network',
    },
    category: 'backend',
    formatLabel: {
      pt: 'Back-end · MongoDB + JWT',
      en: 'Back-end · MongoDB + JWT',
    },
    summary: {
      pt: 'API RESTful para rede social com autenticação via JWT, documentação interativa em Swagger e persistência em MongoDB.',
      en: 'RESTful social network API featuring JWT authentication, interactive Swagger documentation, and MongoDB persistence.',
    },
    context: {
      pt: 'Projeto de back-end focado em segurança de rotas, modelagem NoSQL e padronização de contratos de API.',
      en: 'Back-end project focused on route security, NoSQL document modeling, and standardized API contracts.',
    },
    whatWasBuilt: {
      pt: 'Endpoints de usuários, autenticação com tokens JWT e documentação completa via Swagger UI para facilitar testes e integração.',
      en: 'User and social endpoints protected by JWT tokens alongside full Swagger UI documentation for testing and client integration.',
    },
    highlights: {
      pt: [
        'Autenticação stateless com JSON Web Tokens (JWT)',
        'Documentação interativa de rotas e schemas no Swagger',
        'Modelagem orientada a documentos com MongoDB',
      ],
      en: [
        'Stateless authentication with JSON Web Tokens (JWT)',
        'Interactive endpoint and schema documentation in Swagger',
        'Document-oriented data modeling with MongoDB',
      ],
    },
    stack: ['Node.js', 'Express', 'JWT', 'Swagger', 'MongoDB'],
    links: {
      github: 'https://github.com/SaraCastilhos/api_redesocial',
    },
    preview: 'api-social',
    presentation: 'api',
  },
  {
    id: 'api-loja-mysql',
    title: {
      pt: 'API REST — Loja (MySQL)',
      en: 'REST API — E-commerce Store (MySQL)',
    },
    category: 'backend',
    formatLabel: {
      pt: 'Back-end · Migração SQL',
      en: 'Back-end · SQL Migration',
    },
    summary: {
      pt: 'API de e-commerce com autenticação JWT e Swagger, migrada de MongoDB para banco relacional MySQL.',
      en: 'E-commerce REST API with JWT authentication and Swagger, migrated from MongoDB to a relational MySQL database.',
    },
    context: {
      pt: 'Exercício prático de refatoração e migração de persistência, adaptando regras de negócio de NoSQL para SQL relacional.',
      en: 'Hands-on persistence refactoring project adapting business rules and queries from NoSQL to relational SQL.',
    },
    whatWasBuilt: {
      pt: 'Camada de serviços e rotas para gerenciamento de produtos e pedidos com integridade relacional em MySQL e documentação Swagger.',
      en: 'Service and route layer managing store products and orders with relational integrity in MySQL and Swagger docs.',
    },
    highlights: {
      pt: [
        'Migração completa de camada de dados de MongoDB para MySQL',
        'Autenticação JWT e controle de acesso nos endpoints da loja',
        'Documentação padronizada com Swagger',
      ],
      en: [
        'End-to-end data layer migration from MongoDB to MySQL',
        'JWT authentication and access control across store endpoints',
        'Standardized API documentation with Swagger',
      ],
    },
    stack: ['Node.js', 'Express', 'JWT', 'Swagger', 'MySQL'],
    links: {
      github: 'https://github.com/SaraCastilhos/api-loja-mysql',
    },
    preview: 'api-store',
    presentation: 'api',
  },

  // 3. UI/UX & Protótipos
  {
    id: 'morary',
    title: {
      pt: 'Morary — Bem-Estar Emocional',
      en: 'Morary — Emotional Well-being',
    },
    category: 'design',
    featured: true,
    badge: {
      pt: 'Em evolução · Futura Extensão',
      en: 'Evolving · Upcoming Extension',
    },
    formatLabel: {
      pt: 'UI/UX & Landing Page',
      en: 'UI/UX & Landing Page',
    },
    summary: {
      pt: 'Landing page e protótipo no Figma para projeto de Empreendedorismo com identidade acolhedora — próximo passo: transformar em extensão de navegador.',
      en: 'Landing page and Figma prototype for an Entrepreneurship project with a welcoming visual identity — next step: building a browser extension.',
    },
    context: {
      pt: 'Criado na disciplina de Empreendedorismo, unindo concepção visual no Figma e implementação responsiva em HTML, CSS e Bootstrap.',
      en: 'Created for an Entrepreneurship course, combining visual design in Figma with a responsive HTML, CSS, and Bootstrap landing page.',
    },
    whatWasBuilt: {
      pt: 'Protótipo de alta fidelidade no Figma e landing page responsiva apresentando a proposta do companheiro de bem-estar emocional.',
      en: 'High-fidelity Figma prototype and responsive landing page presenting the emotional well-being companion concept.',
    },
    highlights: {
      pt: [
        'Identidade visual pensada para transmitir calma e acolhimento',
        'Protótipo completo no Figma integrado à versão web em Bootstrap 5',
        'Em evolução ativa para se tornar uma extensão real de navegador',
      ],
      en: [
        'Visual identity crafted to convey calm and emotional warmth',
        'Complete Figma design paired with a responsive Bootstrap 5 web page',
        'Actively evolving into a real browser extension',
      ],
    },
    note: {
      pt: 'Projeto em evolução: estou planejando transformar o Morary em uma extensão real de navegador.',
      en: 'Actively evolving: I am planning to turn Morary into a real browser extension.',
    },
    stack: ['Figma', 'HTML5', 'CSS3', 'Bootstrap 5'],
    links: {
      live: 'https://saracastilhos.github.io/Morary_Projeto-de-Empreendedorismo/',
      github: 'https://github.com/SaraCastilhos/Morary_Projeto-de-Empreendedorismo',
      figma: 'https://www.figma.com/design/JLa9DFsmveB3YivEtI7zUt/Morary?t=TRY0P1ZoOsCxVlT7-0',
    },
    preview: 'morary',
    presentation: 'wide',
    image: '/images/projects/morary.png',
  },
  {
    id: 'roammates',
    title: {
      pt: 'RoamMates — Companhia de Viagem',
      en: 'RoamMates — Travel Companion App',
    },
    category: 'design',
    featured: true,
    formatLabel: {
      pt: 'UI/UX Mobile · Figma',
      en: 'Mobile UI/UX · Figma',
    },
    summary: {
      pt: 'Design completo de aplicativo mobile no Figma para conectar viajantes, acompanhado de protótipo em HTML e CSS.',
      en: 'Comprehensive mobile app UI design in Figma connecting fellow travelers, paired with an HTML/CSS prototype.',
    },
    context: {
      pt: 'Estudo aprofundado de UX/UI mobile cobrindo toda a jornada do usuário: da entrada na plataforma até conversas e perfis.',
      en: 'In-depth mobile UX/UI study covering the full user journey from onboarding to travel feeds, chat, and user profiles.',
    },
    whatWasBuilt: {
      pt: 'Fluxo completo de telas mobile no Figma (onboarding, login/cadastro, feed de destinos, chat e perfil) com componentes reutilizáveis e versão web inicial.',
      en: 'Full mobile screen flow in Figma (onboarding, auth, destination feeds, chat, and profiles) with reusable assets and an initial web prototype.',
    },
    highlights: {
      pt: [
        'Fluxo completo de telas mobile organizadas no Figma',
        'Arquitetura de informação clara para descoberta de destinos e conexões',
        'Biblioteca própria de ícones e componentes reutilizáveis',
      ],
      en: [
        'Full mobile user flow organized in Figma',
        'Clear information architecture for destination discovery and matching',
        'Custom reusable component and UI asset set',
      ],
    },
    stack: ['Figma', 'UI/UX Mobile', 'HTML5', 'CSS3'],
    links: {
      figma: 'https://www.figma.com/design/liUQH7MLGg0XppKgco3I5h/RoamMates?t=pD5oYItR0DrVSBY8-0',
      github: 'https://github.com/SaraCastilhos/RoamMates',
    },
    preview: 'roammates',
    presentation: 'mobile',
    image: '/images/projects/roammates.png',
    imageFit: 'contain',
  },
  {
    id: 'infocast',
    title: {
      pt: 'InfoCast — Podcast de Tecnologia',
      en: 'InfoCast — Tech Podcast Interface',
    },
    category: 'design',
    formatLabel: {
      pt: 'Design Editorial · Figma',
      en: 'Editorial UI · Figma',
    },
    summary: {
      pt: 'Interface web completa em tema dark-navy no Figma para um projeto de podcast voltado à tecnologia e inovação.',
      en: 'Complete dark-navy website UI design in Figma for a technology and innovation podcast platform.',
    },
    context: {
      pt: 'Projeto de design de interface focado em hierarquia editorial, contraste em tema escuro e apresentação de episódios e equipe.',
      en: 'UI design project focused on editorial hierarchy, dark-theme contrast, and presenting episodes, goals, and team members.',
    },
    whatWasBuilt: {
      pt: 'Landing page vertical completa no Figma com seção hero, visão geral do projeto, cards de episódios, objetivos, equipe e contato.',
      en: 'Full vertical landing page in Figma featuring a hero illustration section, episode cards, project goals, team grid, and contact form.',
    },
    highlights: {
      pt: [
        'Paleta dark-navy com alto contraste e pontos focais em amarelo',
        'Sistema consistente de cards e filtros de episódios',
        'Layout estruturado pensando em leitura e escaneabilidade',
      ],
      en: [
        'High-contrast dark-navy palette with crisp yellow focal accents',
        'Consistent episode card system and category filter labels',
        'Structured layout designed for fast scanning and readability',
      ],
    },
    stack: ['Figma', 'UI Design', 'Design Editorial'],
    links: {
      figma: 'https://www.figma.com/design/XMr8bTC32TtzaJFURPvoeD/InfoCast?t=3VbtsJ1ztH6UsZk3-0',
    },
    preview: 'infocast',
    presentation: 'standard',
    image: '/images/projects/infocast.png',
  },
  {
    id: 'vidracaria-futura',
    title: {
      pt: 'Vidraçaria Futura',
      en: 'Vidraçaria Futura',
    },
    category: 'design',
    badge: {
      pt: 'Projeto Acadêmico',
      en: 'Academic Project',
    },
    formatLabel: {
      pt: 'Protótipo & Site Web',
      en: 'Prototype & Website',
    },
    summary: {
      pt: 'Protótipo multi-página no Figma e site em HTML e CSS desenvolvido como trabalho de curso.',
      en: 'Multi-page Figma prototype and HTML/CSS website developed as a coursework project.',
    },
    context: {
      pt: 'Trabalho acadêmico desenvolvido para praticar arquitetura de e-commerce, organização de catálogo de serviços e prototipagem multi-página.',
      en: 'Coursework project built to practice e-commerce information architecture, service catalog layout, and multi-page prototyping.',
    },
    whatWasBuilt: {
      pt: 'Protótipo completo no Figma (catálogo de produtos e serviços, galerias, formulários de contato e localização) além da implementação em HTML5 e CSS3.',
      en: 'Complete desktop prototype in Figma (product and service catalog, galleries, inquiry forms, and location) plus an HTML5 and CSS3 implementation.',
    },
    highlights: {
      pt: [
        'Estrutura completa de catálogo e páginas institucionais no Figma',
        'Implementação fiel em HTML5 e CSS3 publicada na Vercel',
        'Foco em organização visual e clareza na apresentação de serviços',
      ],
      en: [
        'Comprehensive catalog and institutional page architecture in Figma',
        'Clean HTML5 and CSS3 front-end implementation hosted on Vercel',
        'Focus on visual organization and clear service presentation',
      ],
    },
    stack: ['Figma', 'HTML5', 'CSS3'],
    links: {
      live: 'https://vidracaria-futura.vercel.app',
      github: 'https://github.com/SaraCastilhos/Vidracaria-Futura',
      figma: 'https://www.figma.com/design/0pdB8iPDw0EGIbwIwz8JW1/Site-da-Vidra%C3%A7aria?t=5UFIWYFN3Yp0gtJ5-0',
    },
    preview: 'vidracaria',
    presentation: 'standard',
    image: '/images/projects/vidracaria.png',
  },
];

export const STUDY_EXERCISES: StudyExercise[] = [
  {
    id: 'mundo-natureza',
    title: {
      pt: 'Mundo da Natureza',
      en: 'World of Nature',
    },
    description: {
      pt: 'Página temática com vídeo de fundo, composição visual limpa e formulário em HTML e CSS.',
      en: 'Themed web page featuring embedded video, clean visual layout, and a custom HTML/CSS form.',
    },
    tags: ['HTML5', 'CSS3'],
    github: 'https://github.com/SaraCastilhos/Mundo-da-Natureza',
    live: 'https://mundo-da-natureza-eight.vercel.app',
    image: '/images/projects/mundo-natureza.png',
  },
  {
    id: 'explorando-mundo',
    title: {
      pt: 'Explorando o Mundo — Blog',
      en: 'Exploring the World — Travel Blog',
    },
    description: {
      pt: 'Layout editorial de blog de viagens praticando hierarquia tipográfica e cards.',
      en: 'Editorial travel blog layout practicing typographic hierarchy and card composition.',
    },
    tags: ['HTML5', 'CSS3'],
    github: 'https://github.com/SaraCastilhos/Explorando-o-Mundo-Blog',
  },
  {
    id: 'grid-layout',
    title: {
      pt: 'Grid Layout — Copa de Clubes',
      en: 'CSS Grid Layout — Club World Cup',
    },
    description: {
      pt: 'Estudo dedicado ao posicionamento avançado com CSS Grid em layout esportivo.',
      en: 'Focused CSS Grid positioning study built around a sports tournament layout.',
    },
    tags: ['CSS Grid', 'HTML5'],
    github: 'https://github.com/SaraCastilhos/Grid-Layout',
  },
  {
    id: 'north-lake',
    title: {
      pt: 'North Lake',
      en: 'North Lake',
    },
    description: {
      pt: 'Prática de responsividade fluida utilizando unidades de viewport (vw, vh, vmin, vmax).',
      en: 'Fluid responsiveness practice exploring CSS viewport units (vw, vh, vmin, vmax).',
    },
    tags: ['CSS3', 'Responsividade'],
    github: 'https://github.com/SaraCastilhos/North-Lake',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { pt: 'Linguagens', en: 'Languages' },
    summary: {
      pt: 'Lógica estruturada, tipagem no front-end e base sólida de programação.',
      en: 'Structured programming logic, typed front-end code, and solid language fundamentals.',
    },
    accent: 'blue',
    items: {
      pt: ['C', 'Java', 'JavaScript', 'TypeScript', 'Python (básico)'],
      en: ['C', 'Java', 'JavaScript', 'TypeScript', 'Python (basic)'],
    },
  },
  {
    id: 'web',
    title: { pt: 'Desenvolvimento Web', en: 'Web Development' },
    summary: {
      pt: 'Construção de aplicações completas, interfaces responsivas e APIs integradas.',
      en: 'Building full-stack web apps, responsive interfaces, and integrated APIs.',
    },
    accent: 'pink',
    items: {
      pt: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React', 'Next.js', 'Node.js', 'Express', 'APIs REST'],
      en: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React', 'Next.js', 'Node.js', 'Express', 'REST APIs'],
    },
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de Dados', en: 'Databases' },
    summary: {
      pt: 'Modelagem relacional e orientada a documentos, persistência e migração de dados.',
      en: 'Relational and document modeling, persistence, and database migrations.',
    },
    accent: 'blue',
    items: {
      pt: ['PostgreSQL', 'MySQL', 'MongoDB'],
      en: ['PostgreSQL', 'MySQL', 'MongoDB'],
    },
  },
  {
    id: 'design',
    title: { pt: 'Design', en: 'Design' },
    summary: {
      pt: 'Prototipação de interfaces, fluxos de navegação e materiais visuais.',
      en: 'Interface prototyping, user flows, and visual communication assets.',
    },
    accent: 'pink',
    items: {
      pt: ['Figma (interfaces e protótipos)', 'Canva'],
      en: ['Figma (interfaces & prototypes)', 'Canva'],
    },
  },
  {
    id: 'tools',
    title: { pt: 'Ferramentas', en: 'Tools' },
    summary: {
      pt: 'Versionamento de código, documentação de APIs, organização e produtividade.',
      en: 'Version control, API documentation, workflow organization, and productivity tooling.',
    },
    accent: 'blue',
    items: {
      pt: ['Git', 'GitHub', 'VS Code', 'Trello', 'Swagger', 'Google Colab', 'Assistentes de IA'],
      en: ['Git', 'GitHub', 'VS Code', 'Trello', 'Swagger', 'Google Colab', 'AI Assistants'],
    },
  },
  {
    id: 'infra',
    title: { pt: 'Redes e Hardware', en: 'Networking & Hardware' },
    summary: {
      pt: 'Base prática de infraestrutura aprendida ao longo da formação técnica no CIMOL.',
      en: 'Practical infrastructure foundations studied throughout the IT Technician program at CIMOL.',
    },
    accent: 'pink',
    items: {
      pt: ['Fundamentos de redes', 'Manutenção de microcomputadores'],
      en: ['Networking fundamentals', 'PC hardware maintenance'],
    },
  },
];
