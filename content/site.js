const experienceEn = [
  {
    position: "Technical Lead",
    institution: "Wisiex",
    employmentType: "Independent contractor · Brasília, DF",
    startDate: "June 2026",
    endDate: "Present",
    description:
      "Since June 2026 I have combined hands-on backend work with technical leadership on financial systems.",
    highlights: [
      "Technical reference for the backend team, stakeholders, and cross-functional partners.",
      "Design and review of architecture, system design, scalability, and maintainability.",
      "Code and pull-request reviews, backlog, estimates, and delivery planning.",
      "Production releases, CI/CD, and alignment of scope and dates with business, product, and vendors.",
    ],
    technologies:
      "Technical leadership, software architecture, system design, code review, CI/CD, Jira",
  },
  {
    position: "Backend Developer",
    institution: "Wisiex",
    employmentType: "Independent contractor · Brasília, DF",
    startDate: "June 2025",
    endDate: "Present",
    description:
      "Core banking for a banking-as-a-service platform, and TypeScript microservices for a PIX participant.",
    highlights: [
      "Cash-in and cash-out with settlement through payment-infrastructure integrations.",
      "Special Return Mechanism (MED) across core banking and PIX: infraction reports, refunds, funds recovery, automatic balance blocks and releases, partner notifications, and monitoring of Central Bank deadlines, including the move from MED 1.0 to MED 2.0.",
      "Static and dynamic PIX QR Codes, cached decoding, PIX Withdraw and Change, and reconciliation of operational-cost reports.",
      "PIX key directory (DICT): registration, portability, ownership claims, status webhooks, and keys already registered at other institutions.",
      "File-based PIX batches with scheduling, cancellation, and insufficient-balance stops; end-to-end balance holds, taxpayer name lookup, and payment returns.",
      "Async processing with BullMQ, Redis, Azure Service Bus, and PM2 jobs. Redis also covers cache, idempotency, tokens, rate limiting, and short-lived payment data.",
      "BaaS and admin REST APIs with Express and Fastify, Zod, and OpenAPI. MySQL with Sequelize (read replica) and Prisma (one schema per service), synchronized to Elasticsearch.",
      "Jest and Vitest, Docker and GitHub Actions to Azure Container Apps, and OpenTelemetry for logs and traces.",
    ],
    technologies:
      "TypeScript, Node.js, Express, Fastify, NestJS, Prisma, Sequelize, MySQL, Redis, BullMQ, RabbitMQ, Azure Service Bus, Azure Container Apps, Elasticsearch, Zod, OpenAPI, Jest, Vitest, Docker, PM2, OpenTelemetry, GitHub Actions",
  },
  {
    position: "Backend Developer",
    institution: "Febracis Coaching",
    employmentType: "Independent contractor · Fortaleza, Ceará",
    startDate: "April 2022",
    endDate: "July 2025",
    highlights: [
      "Node.js APIs with a focus on security, integration, and performance.",
      "React interfaces connected to those backend services.",
      "Serverless deploys on AWS (Lambda, SNS, SQS) with infrastructure as code.",
      "REST documentation in Swagger, and event-driven checkout and payment plans.",
    ],
    technologies:
      "Node.js, React, JavaScript, AWS Lambda, Serverless Framework, CloudFormation, SNS, SQS, DynamoDB, MySQL, PostgreSQL, Swagger, Bitbucket, Jira",
  },
  {
    position: "Frontend Development Intern",
    institution: "Febracis Coaching",
    employmentType: "Fortaleza, Ceará",
    startDate: "December 2021",
    endDate: "April 2022",
    highlights: [
      "React interfaces with reusable components and Redux plus Redux-Saga.",
      "APIs, bug fixes, and unit and integration tests with the product and engineering teams.",
    ],
    technologies: "React, Redux, Redux-Saga, JavaScript, HTML, CSS",
  },
  {
    position: "Testing Intern",
    institution: "LESC — Computer Systems Engineering Laboratory",
    employmentType: "Fortaleza, Ceará",
    startDate: "December 2020",
    endDate: "October 2021",
    highlights: [
      "Exploratory testing and defect reports for an IoT system.",
      "Test plans tracked in Trello and Jira, with development and QA.",
    ],
    technologies: "Trello, Jira",
  },
  {
    position: "Military",
    institution: "Brazilian Navy",
    employmentType: "Brazil",
    startDate: "January 2006",
    endDate: "October 2008",
  },
];

const experiencePt = [
  {
    position: "Líder técnico",
    institution: "Wisiex",
    employmentType: "Prestador de serviços · Brasília, DF",
    startDate: "Junho de 2026",
    endDate: "Atual",
    description:
      "Desde junho de 2026 concilio desenvolvimento backend com liderança técnica em sistemas financeiros.",
    highlights: [
      "Referência técnica da equipe de backend, de stakeholders e de times multidisciplinares.",
      "Desenho e acompanhamento de arquitetura, system design, escalabilidade e manutenibilidade.",
      "Revisão de código e de pull requests, backlog, estimativas e planejamento de entregas.",
      "Implantações em produção, CI/CD e alinhamento de escopo e prazo com negócio, produto e fornecedores.",
    ],
    technologies:
      "Liderança técnica, arquitetura de software, system design, code review, CI/CD, Jira",
  },
  {
    position: "Desenvolvedor backend",
    institution: "Wisiex",
    employmentType: "Prestador de serviços · Brasília, DF",
    startDate: "Junho de 2025",
    endDate: "Atual",
    description:
      "Core banking de uma plataforma de banking as a service e microsserviços em TypeScript para um participante do PIX.",
    highlights: [
      "Cash-in e cash-out com liquidação por integrações com a infraestrutura de pagamentos.",
      "Mecanismo Especial de Devolução (MED) no core banking e no PIX: notificações de infração, devoluções, recuperação de valores, bloqueio e desbloqueio automático de saldo, avisos a parceiros e monitoramento de prazos do Banco Central, incluindo a transição do MED 1.0 para o MED 2.0.",
      "QR Codes PIX estáticos e dinâmicos, decodificação com cache, PIX Saque e Troco, e conciliação de custos operacionais entre instituições.",
      "Diretório de chaves (DICT): registro, portabilidade, reivindicação de posse, webhooks de status e chaves já registradas em outras instituições.",
      "Lotes PIX a partir de arquivos, com agendamento, cancelamento e interrupção por saldo insuficiente; retenção de saldo pelo identificador ponta a ponta, consulta de nome do contribuinte e devoluções.",
      "Processamento assíncrono com BullMQ, Redis, Azure Service Bus e tarefas no PM2. Redis também cobre cache, idempotência, tokens, rate limiting e dados de pagamento de curta duração.",
      "APIs REST de BaaS e de administração com Express e Fastify, Zod e OpenAPI. MySQL com Sequelize (réplica de leitura) e Prisma (um schema por serviço), com sincronização para o Elasticsearch.",
      "Jest e Vitest, Docker e GitHub Actions para o Azure Container Apps, e OpenTelemetry para logs e traces.",
    ],
    technologies:
      "TypeScript, Node.js, Express, Fastify, NestJS, Prisma, Sequelize, MySQL, Redis, BullMQ, RabbitMQ, Azure Service Bus, Azure Container Apps, Elasticsearch, Zod, OpenAPI, Jest, Vitest, Docker, PM2, OpenTelemetry, GitHub Actions",
  },
  {
    position: "Desenvolvedor backend",
    institution: "Febracis Coaching",
    employmentType: "Prestador de serviços · Fortaleza, Ceará",
    startDate: "Abril de 2022",
    endDate: "Julho de 2025",
    highlights: [
      "APIs em Node.js com foco em segurança, integração e desempenho.",
      "Interfaces em React ligadas a esses serviços de backend.",
      "Deploy serverless na AWS (Lambda, SNS, SQS) com infraestrutura como código.",
      "Documentação REST no Swagger e checkout e planos de pagamento orientados a eventos.",
    ],
    technologies:
      "Node.js, React, JavaScript, AWS Lambda, Serverless Framework, CloudFormation, SNS, SQS, DynamoDB, MySQL, PostgreSQL, Swagger, Bitbucket, Jira",
  },
  {
    position: "Estagiário de desenvolvimento frontend",
    institution: "Febracis Coaching",
    employmentType: "Fortaleza, Ceará",
    startDate: "Dezembro de 2021",
    endDate: "Abril de 2022",
    highlights: [
      "Interfaces em React com componentes reutilizáveis, Redux e Redux-Saga.",
      "APIs, correção de bugs e testes unitários e de integração com os times de produto e engenharia.",
    ],
    technologies: "React, Redux, Redux-Saga, JavaScript, HTML, CSS",
  },
  {
    position: "Estagiário de testes",
    institution: "LESC — Laboratório de Engenharia de Sistemas de Computação",
    employmentType: "Fortaleza, Ceará",
    startDate: "Dezembro de 2020",
    endDate: "Outubro de 2021",
    highlights: [
      "Testes exploratórios e reporte de defeitos em um sistema de IoT.",
      "Plano de testes acompanhado no Trello e no Jira, com desenvolvimento e QA.",
    ],
    technologies: "Trello, Jira",
  },
  {
    position: "Militar",
    institution: "Marinha do Brasil",
    employmentType: "Brasil",
    startDate: "Janeiro de 2006",
    endDate: "Outubro de 2008",
  },
];

const skills = [
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "Fastify",
  "NestJS",
  "Prisma",
  "Sequelize",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "BullMQ",
  "RabbitMQ",
  "Azure",
  "AWS",
  "Elasticsearch",
  "Docker",
  "Jest",
  "Vitest",
  "OpenTelemetry",
  "Zod",
  "OpenAPI",
];

export const copy = {
  en: {
    metaTitle: "Joir Neto — Backend Developer",
    greeting: "HI! I'M JOIR NETO",
    role: "BACKEND DEVELOPER",
    focus: "Fintech · Payment systems · PIX · Core banking",
    location: "Brasília – DF, Brasil",
    mapsLabel: "Open Brasília in Google Maps",
    contact: "Contact me",
    mailSubject: "Let's work together?",
    whatIDo: "What I do",
    about: [
      "Hands-on technical lead and backend developer focused on fintech, core banking, banking as a service, and PIX. I build REST APIs and event-driven microservices with TypeScript, JavaScript, Node.js, Express, Fastify, and NestJS.",
      "Day to day I use MySQL, Prisma, Sequelize, Redis, BullMQ, Azure Service Bus, RabbitMQ, and Elasticsearch, and I deploy on Azure and AWS.",
      "I care about payment reliability, automated tests, API documentation, observability, and working across engineering, product, and partners.",
      "Portuguese — native. English — intermediate.",
    ],
    experienceTitle: "My experience",
    educationTitle: "My education",
    degrees: [
      {
        degree: "Postgraduate specialization",
        subject: "Artificial Intelligence",
        institution: "Alura",
        dates: "2025",
      },
      {
        degree: "Bachelor's degree",
        subject: "Computer Engineering",
        institution: "Universidade Federal do Ceará",
        dates: "2021",
      },
      {
        degree: "MBA",
        subject: "Information Security",
        institution: "Descomplica Faculdade Digital",
        dates: "2021",
      },
      {
        degree: "Postgraduate specialization",
        subject: "Data Systems Projects",
        institution: "Descomplica Faculdade Digital",
        dates: "2021",
      },
      {
        degree: "Licentiate degree",
        subject: "Pedagogy and Education",
        institution: "Universidade Estadual Vale do Acaraú — UVA",
        dates: "2010 – 2014",
      },
    ],
    skillsTitle: "Skills",
    skills,
    certificationsTitle: "Certifications",
    certifications: [
      {
        name: "HTTP: Understanding the Web Under the Hood; NGINX: Web Server, Reverse Proxy, and API Gateway; NGINX Part 2: Performance, FastCGI, and HTTPS",
        authority: "Alura",
      },
      {
        name: "Linux: directories, files, permissions, and processes; Linux onboarding for the CLI and for finding files",
        authority: "Alura",
      },
      {
        name: "Docker: creating and managing containers; Git and GitHub collaboration; Infrastructure as code on AWS with Ansible and Terraform",
        authority: "Alura",
      },
      {
        name: "TypeScript: advanced techniques; Node.js unit and integration testing; Computer architecture",
        authority: "Alura",
      },
      {
        name: "Python for data science: first steps, functions, data structures, and exceptions",
        authority: "Alura",
      },
      {
        name: "Digital transformation: cultural pillars; Leadership: mission and purpose",
        authority: "Alura",
      },
      {
        name: "AI Fundamentals; AI Lab for Experts",
        authority: "Pareto",
      },
    ],
    projectTitle: "Featured project",
    projectName: "Depósito da Moda Íntima",
    projectDates: "August 2020 – December 2020",
    projectBody:
      "Store and customer apps for a clothing retailer that had no inventory control. The project covered stock, in-store sales, and online sales.",
    reposTitle: "Tech contributions",
    reposStats: "GitHub stats",
    footer: "You can find the source code of this website:",
    positions: experienceEn,
  },
  pt: {
    metaTitle: "Joir Neto — Desenvolvedor backend",
    greeting: "OLÁ, EU SOU JOIR NETO",
    role: "DESENVOLVEDOR BACKEND",
    focus: "Fintech · Sistemas de pagamento · PIX · Core banking",
    location: "Brasília – DF, Brasil",
    mapsLabel: "Abrir Brasília no Google Maps",
    contact: "Fale comigo",
    mailSubject: "Vamos trabalhar juntos?",
    whatIDo: "O que eu faço",
    about: [
      "Líder técnico hands-on e desenvolvedor backend, com foco em fintech, core banking, banking as a service e PIX. Construo APIs REST e microsserviços orientados a eventos com TypeScript, JavaScript, Node.js, Express, Fastify e NestJS.",
      "No dia a dia uso MySQL, Prisma, Sequelize, Redis, BullMQ, Azure Service Bus, RabbitMQ e Elasticsearch, e publico aplicações na Azure e na AWS.",
      "Cuido da confiabilidade dos pagamentos, de testes automatizados, da documentação de APIs, de observabilidade e do trabalho com engenharia, produto e parceiros.",
      "Português — nativo. Inglês — intermediário.",
    ],
    experienceTitle: "Experiência",
    educationTitle: "Formação",
    degrees: [
      {
        degree: "Pós-graduação",
        subject: "Inteligência Artificial",
        institution: "Alura",
        dates: "2025",
      },
      {
        degree: "Bacharelado",
        subject: "Engenharia de Computação",
        institution: "Universidade Federal do Ceará",
        dates: "2021",
      },
      {
        degree: "MBA",
        subject: "Segurança da Informação",
        institution: "Descomplica Faculdade Digital",
        dates: "2021",
      },
      {
        degree: "Pós-graduação",
        subject: "Projetos de Sistemas de Dados",
        institution: "Descomplica Faculdade Digital",
        dates: "2021",
      },
      {
        degree: "Licenciatura",
        subject: "Pedagogia e Educação",
        institution: "Universidade Estadual Vale do Acaraú — UVA",
        dates: "2010 – 2014",
      },
    ],
    skillsTitle: "Competências",
    skills,
    certificationsTitle: "Certificações",
    certifications: [
      {
        name: "HTTP: entendendo a web por baixo dos panos; NGINX: servidor web, proxy reverso e API gateway; NGINX parte 2: performance, FastCGI e HTTPS",
        authority: "Alura",
      },
      {
        name: "Linux: diretórios, arquivos, permissões e processos; Linux onboarding da CLI e da localização de arquivos",
        authority: "Alura",
      },
      {
        name: "Docker: criação e gerenciamento de containers; Git e GitHub em colaboração; infraestrutura como código na AWS com Ansible e Terraform",
        authority: "Alura",
      },
      {
        name: "TypeScript: técnicas avançadas; Node.js, testes unitários e de integração; arquitetura de computadores",
        authority: "Alura",
      },
      {
        name: "Python para data science: primeiros passos, funções, estruturas de dados e exceções",
        authority: "Alura",
      },
      {
        name: "Transformação digital: pilares culturais; liderança, missão e propósito",
        authority: "Alura",
      },
      {
        name: "Fundamentos de inteligência artificial; AI Lab for Experts",
        authority: "Pareto",
      },
    ],
    projectTitle: "Projeto em destaque",
    projectName: "Depósito da Moda Íntima",
    projectDates: "Agosto de 2020 – Dezembro de 2020",
    projectBody:
      "Aplicativos de loja e de cliente para uma varejista de moda sem controle de estoque. O projeto cobriu estoque, venda em loja e venda online.",
    reposTitle: "Contribuições",
    reposStats: "Números do GitHub",
    footer: "O código-fonte deste site está em:",
    positions: experiencePt,
  },
};
