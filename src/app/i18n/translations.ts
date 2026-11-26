export type Lang = "pt" | "en";

const pt = {
  nav: {
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    skills: "Habilidades",
    contact: "Contato",
    menu: "Abrir menu",
    language: "Idioma",
    theme: "Tema",
    light: "Tema claro",
    dark: "Tema escuro",
    system: "Tema do sistema",
  },
  hero: {
    path: "/bruno",
    role: "Desenvolvedor Backend",
    tagline: "Desenvolvo APIs, integrações e infraestrutura com Node.js, TypeScript e AWS.",
    cta: "Ver projetos",
    cv: "Baixar currículo",
    cvFile: "/cv/bruno-gomes-cv-pt.pdf",
    response: "resposta",
    json: {
      role: "Desenvolvedor Backend",
      education: "Eng. de Software · UNIFACS",
      location: "Salvador, BA",
      openTo: ["estágio", "júnior"],
    },
  },
  about: {
    path: "/bruno/sobre",
    title: "Sobre",
    paragraphs: [
      "Sou desenvolvedor backend e trabalho principalmente com Node.js e TypeScript. Gosto de projetar APIs bem estruturadas, modelar bancos de dados e cuidar do que vem depois do código: testes, deploy e monitoramento.",
      "Curso Engenharia de Software na UNIFACS e hoje estou me aprofundando em AWS e em IA aplicada a produtos, com agentes e RAG.",
    ],
    facts: [
      { label: "formação", value: "Eng. de Software · UNIFACS (2024–2027)" },
      { label: "local", value: "Salvador, Bahia" },
      { label: "foco", value: "Backend, cloud e IA aplicada" },
    ],
  },
  projects: {
    path: "/bruno/projetos",
    itemPath: "/projetos/",
    title: "Projetos",
    subtitle: "Projetos pessoais e acadêmicos, do backend à infraestrutura.",
    status: { done: "200 · concluído", wip: "202 · em andamento" },
    viewCode: "Repositório",
    viewDemo: "Ver online",
    noImage: "print em breve",
    moreOnGithub: "Ver mais no GitHub",
    items: [
      {
        title: "Movie Catalog API",
        description:
          "Catálogo de filmes e séries com login via JWT, cadastro de títulos, filtros, notas e lista de favoritos. API documentada com Swagger e front-end publicado.",
      },
      {
        title: "Marketplace AWS",
        description:
          "Marketplace serverless com cadastro e login de clientes e vendedores, catálogo com upload de imagens, carrinho e pedidos. O pagamento é processado de forma assíncrona, com notificação por e-mail e dashboard de monitoramento.",
      },
      {
        title: "Gigdesk (Chatbot)",
        description:
          "SaaS multi-tenant em que cada freelancer cadastra seus serviços e ganha um agente de IA que atende clientes em um widget web: entende o pedido, qualifica o lead, calcula o orçamento e passa a conversa para um humano quando necessário. Projeto de portfólio, sem fins comerciais.",
      },
      {
        title: "Virtualized Web Cluster",
        description:
          "Laboratório com três VMs no VirtualBox que hospeda um serviço web, gera carga HTTP contra ele e mostra no Grafana como CPU, memória, rede, requisições e latência reagem conforme a carga aumenta.",
      },
      {
        title: "Subscription Control",
        description:
          "API de assinaturas com planos, cobrança recorrente e renovações automáticas por meio de eventos assíncronos com mensageria. Documentada com OpenAPI e testada com Testcontainers.",
      },
    ],
  },
  experience: {
    path: "/bruno/experiencia",
    title: "Experiência",
    items: [
      {
        title: "Desenvolvedor Full Stack",
        company: "Juriza · SaaS jurídico",
        kind: "Projeto colaborativo",
        period: "Set/2025 — Presente",
        description:
          "Faço parte do time que desenvolve o Juriza, plataforma SaaS para a área jurídica já lançada. Principais frentes:",
        highlights: [
          "Backend: arquitetura, regras de negócio, banco de dados e integrações",
          "Frontend: telas, componentes e integração com a API",
          "Testes, segurança, implantação e monitoramento",
        ],
        badge: "Em produção",
      },
      {
        title: "Desenvolvedor Web",
        company: "Praxis · Empresa Júnior",
        period: "Set/2024 — Ago/2025",
        description:
          "Desenvolvimento de websites para clientes reais, utilizando HTML, CSS e JavaScript, com prototipação e design de interfaces no Figma, priorizando usabilidade e experiência do usuário.",
      },
      {
        title: "Trainee de Eletrônica",
        company: "Mandacaru BAJA",
        period: "Nov/2024 — Dez/2024",
        description:
          "Programação de microcontroladores e integração de sensores em soluções eletrônicas para o protótipo automotivo da equipe.",
      },
    ],
  },
  skills: {
    path: "/bruno/habilidades",
    title: "Habilidades",
    subtitle: "Tecnologias que usei nos projetos acima e no dia a dia.",
    categories: [
      "Backend",
      "Bancos de Dados",
      "Cloud (AWS)",
      "DevOps & Infra",
      "Testes & Observabilidade",
      "IA aplicada",
    ],
  },
  contact: {
    path: "/bruno/contato",
    title: "Contato",
    subtitle: "Aberto a oportunidades de estágio e vagas júnior em backend.",
  },
  footer: {
    location: "Salvador, BA",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  nav: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    menu: "Open menu",
    language: "Language",
    theme: "Theme",
    light: "Light theme",
    dark: "Dark theme",
    system: "System theme",
  },
  hero: {
    path: "/bruno",
    role: "Backend Developer",
    tagline: "I build APIs, integrations and infrastructure with Node.js, TypeScript and AWS.",
    cta: "View projects",
    cv: "Download résumé",
    cvFile: "/cv/bruno-gomes-cv-en.pdf",
    response: "response",
    json: {
      role: "Backend Developer",
      education: "Software Engineering · UNIFACS",
      location: "Salvador, Brazil",
      openTo: ["internship", "junior"],
    },
  },
  about: {
    path: "/bruno/about",
    title: "About",
    paragraphs: [
      "I'm a backend developer working mainly with Node.js and TypeScript. I enjoy designing well-structured APIs, modeling databases and taking care of what comes after the code: testing, deployment and monitoring.",
      "I study Software Engineering at UNIFACS and I'm currently going deeper into AWS and AI applied to products, with agents and RAG.",
    ],
    facts: [
      { label: "education", value: "Software Engineering · UNIFACS (2024–2027)" },
      { label: "location", value: "Salvador, Bahia, Brazil" },
      { label: "focus", value: "Backend, cloud and applied AI" },
    ],
  },
  projects: {
    path: "/bruno/projects",
    itemPath: "/projects/",
    title: "Projects",
    subtitle: "Personal and academic projects, from backend to infrastructure.",
    status: { done: "200 · completed", wip: "202 · in progress" },
    viewCode: "Repository",
    viewDemo: "Live demo",
    noImage: "screenshot coming soon",
    moreOnGithub: "See more on GitHub",
    items: [
      {
        title: "Movie Catalog API",
        description:
          "Movie and TV show catalog with JWT login, title registration, filters, ratings and a favorites list. API documented with Swagger and a deployed front end.",
      },
      {
        title: "Marketplace AWS",
        description:
          "Serverless marketplace with sign-up and login for customers and sellers, a product catalog with image upload, shopping cart and orders. Payments are processed asynchronously, with email notifications and a monitoring dashboard.",
      },
      {
        title: "Gigdesk (Chatbot)",
        description:
          "Multi-tenant SaaS where each freelancer registers their services and gets an AI agent that talks to customers in a web widget: it understands the request, qualifies the lead, calculates a quote and hands the conversation to a human when needed. Portfolio project, non-commercial.",
      },
      {
        title: "Virtualized Web Cluster",
        description:
          "A three-VM lab on VirtualBox that hosts a small web service, generates HTTP load against it and shows in Grafana how CPU, memory, network, requests and latency react as the load grows.",
      },
      {
        title: "Subscription Control",
        description:
          "Subscription API covering plans, recurring billing and automatic renewals through asynchronous, message-driven events. Documented with OpenAPI and tested with Testcontainers.",
      },
    ],
  },
  experience: {
    path: "/bruno/experience",
    title: "Experience",
    items: [
      {
        title: "Full Stack Developer",
        company: "Juriza · Legal SaaS",
        kind: "Collaborative project",
        period: "Sep 2025 — Present",
        description:
          "I'm part of the team building Juriza, a SaaS platform for the legal field that is already live. Main areas:",
        highlights: [
          "Backend: architecture, business rules, database and integrations",
          "Frontend: screens, components and API integration",
          "Testing, security, deployment and monitoring",
        ],
        badge: "Live",
      },
      {
        title: "Web Developer",
        company: "Praxis · Junior Enterprise",
        period: "Sep 2024 — Aug 2025",
        description:
          "Built websites for real clients using HTML, CSS and JavaScript, with prototyping and interface design in Figma, prioritizing usability and user experience.",
      },
      {
        title: "Electronics Trainee",
        company: "Mandacaru BAJA",
        period: "Nov 2024 — Dec 2024",
        description:
          "Programmed microcontrollers and integrated sensors into electronic solutions for the team's off-road vehicle prototype.",
      },
    ],
  },
  skills: {
    path: "/bruno/skills",
    title: "Skills",
    subtitle: "Technologies I have used in the projects above and day to day.",
    categories: [
      "Backend",
      "Databases",
      "Cloud (AWS)",
      "DevOps & Infra",
      "Testing & Observability",
      "Applied AI",
    ],
  },
  contact: {
    path: "/bruno/contact",
    title: "Contact",
    subtitle: "Open to internships and junior backend roles.",
  },
  footer: {
    location: "Salvador, BA",
  },
};

export const translations: Record<Lang, Dictionary> = { pt, en };
