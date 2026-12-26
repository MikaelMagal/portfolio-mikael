import { Project } from "@/app/types/project";

export const projects: Project[] = [
  {
    slug: "moodle",
    title: "Plugins e dashboards Moodle",
    description: {
      pt: "Trabalho profissional: plugins, relatórios e dashboards personalizados para Moodle, integrações via REST/Web Services e otimização de consultas MySQL de 2–3 min para 7–20 s.",
      en: "Professional work: custom Moodle plugins, reports and dashboards, REST/Web Services integrations and MySQL query optimization from 2–3 min to 7–20 s.",
    },
    techs: ["PHP", "Moodle", "MySQL", "Web Services"],
    status: "concluido",
    featured: true,
  },
  {
    slug: "distributed-wagering-processor",
    title: "Distributed Wagering Processor",
    description: {
      pt: "Desafio técnico: processador distribuído de transações de apostas (BET, WIN, REFUND, ROLLBACK) com idempotência persistente, ledger imutável, inbox/outbox transacional, filas SQS FIFO com DLQ e testes de concorrência entre instâncias.",
      en: "Technical challenge: distributed wagering transaction processor (BET, WIN, REFUND, ROLLBACK) with persistent idempotency, immutable ledger, transactional inbox/outbox, SQS FIFO queues with DLQ and multi-instance concurrency tests.",
    },
    techs: ["TypeScript", "NestJS", "Bun", "PostgreSQL", "MikroORM", "AWS SQS", "Docker"],
    githubUrl: "https://github.com/MikaelMagal/Distributed-Wagering-Processor",
    status: "concluido",
    featured: true,
  },
  {
    slug: "gas-delivery",
    title: "Gas Delivery API",
    description: {
      pt: "API para gestão de entregas de gás: rotas do entregador, acompanhamento em tempo real, confirmação de entrega por localização e autenticação com JWT e cookie HttpOnly.",
      en: "Gas delivery management API: driver routes, real-time tracking, location-based delivery confirmation and JWT + HttpOnly cookie authentication.",
    },
    techs: ["Node.js", "Express", "Prisma", "PostgreSQL", "Socket.IO", "JWT"],
    githubUrl: "https://github.com/MikaelMagal/gas-delivery",
    status: "em-desenvolvimento",
    featured: true,
  },
  {
    slug: "study-tracker",
    title: "Study Tracker",
    description: {
      pt: "Aplicação Laravel para organizar matérias e registrar sessões de estudo (duração, dificuldade e anotações), com dashboard e calendário. Roda com Docker.",
      en: "Laravel app to organize subjects and log study sessions (duration, difficulty and notes), with dashboard and calendar. Runs with Docker.",
    },
    techs: ["PHP", "Laravel", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/MikaelMagal/study-tracker",
    status: "concluido",
  },
  {
    slug: "realtime-chat",
    title: "Realtime Chat",
    description: {
      pt: "Chat em tempo real com indicador de digitação e lista de usuários online, construído com Next.js, Node.js e Socket.IO.",
      en: "Real-time chat with typing indicator and online users list, built with Next.js, Node.js and Socket.IO.",
    },
    techs: ["Next.js", "TypeScript", "Node.js", "Socket.IO"],
    githubUrl: "https://github.com/MikaelMagal/Realtime-chat",
    status: "concluido",
  },
  {
    slug: "swf-net",
    title: "SWF-Net (TCC)",
    description: {
      pt: "Pesquisa de conclusão de curso: modelo híbrido CNN + Vision Transformer para classificação de lesões de pele em imagens médicas.",
      en: "Undergraduate thesis research: hybrid CNN + Vision Transformer model for skin lesion classification in medical images.",
    },
    techs: ["Python", "PyTorch", "Vision Transformers", "CNN"],
    status: "concluido",
  },
  {
    slug: "jm-informatica",
    title: "JM Informática",
    description: {
      pt: "Sistema de ordens de serviço para assistência técnica em PHP puro (MVC): autenticação, CRUD de serviços, cálculo de comissão e envio por e-mail.",
      en: "Service-order system for a computer repair shop in plain PHP (MVC): authentication, service CRUD, commission calculation and email notifications.",
    },
    techs: ["PHP", "MySQL", "JavaScript"],
    githubUrl: "https://github.com/MikaelMagal/jm-informatica",
    status: "concluido",
  },
];
