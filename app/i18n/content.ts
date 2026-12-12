export type Lang = "pt" | "en";

type Localized = Record<Lang, string>;

export const ui = {
  nav: {
    about: { pt: "Sobre", en: "About" },
    experience: { pt: "Experiência", en: "Experience" },
    projects: { pt: "Projetos", en: "Projects" },
    skills: { pt: "Skills", en: "Skills" },
    cv: { pt: "Baixar CV", en: "Download CV" },
  },
  hero: {
    greeting: { pt: "Olá, meu nome é", en: "Hi, my name is" },
    role: {
      pt: "Desenvolvedor Backend | PHP · Moodle · Node.js · Python",
      en: "Backend Developer | PHP · Moodle · Node.js · Python",
    },
    p1: {
      pt: "Desenvolvedor backend com 1,5 ano de experiência profissional em PHP e no ecossistema Moodle: plugins, relatórios e dashboards personalizados, APIs REST e Web Services para integrações externas.",
      en: "Backend developer with 1.5 years of professional experience in PHP and the Moodle ecosystem: custom plugins, reports and dashboards, REST APIs and Web Services for external integrations.",
    },
    p2: {
      pt: "Otimizei consultas críticas em MySQL de 2–3 minutos para 7–20 segundos e participei do desenvolvimento inicial de um chatbot corporativo com Node.js e Python na ArcelorMittal.",
      en: "I cut critical MySQL queries from 2–3 minutes to 7–20 seconds, and at ArcelorMittal I helped build the first version of an internal corporate chatbot with Node.js and Python.",
    },
    p3: {
      pt: "Formado em Sistemas de Informação pela UFOP (2026), com pesquisa em Deep Learning (CNN + Vision Transformer). Inglês avançado (C1).",
      en: "B.Sc. in Information Systems from UFOP (2026), with research in Deep Learning (CNN + Vision Transformer). Advanced English (C1).",
    },
    open: {
      pt: "Disponível para vagas remotas de Backend, PHP/Moodle ou Full Stack.",
      en: "Open to remote Backend, PHP/Moodle or Full Stack roles.",
    },
    contact: { pt: "Fale comigo", en: "Get in touch" },
  },
  sections: {
    experience: { pt: "Experiência", en: "Experience" },
    projects: { pt: "Projetos", en: "Projects" },
    skills: { pt: "Skills", en: "Skills" },
  },
  projects: {
    code: { pt: "Código →", en: "Code →" },
    demo: { pt: "Ver projeto →", en: "Live demo →" },
    private: { pt: "Código privado", en: "Private code" },
    wip: { pt: "em desenvolvimento", en: "in progress" },
  },
} satisfies Record<string, Record<string, Localized>>;

export type Experience = {
  role: Localized;
  company: string;
  period: Localized;
  location: Localized;
  bullets: Localized[];
};

export const experiences: Experience[] = [
  {
    role: {
      pt: "Desenvolvedor Full Stack (PHP e Moodle)",
      en: "Full Stack Developer (PHP & Moodle)",
    },
    company: "Café EAD",
    period: { pt: "jan/2025 – mai/2026", en: "Jan 2025 – May 2026" },
    location: { pt: "Remoto", en: "Remote" },
    bullets: [
      {
        pt: "Otimização de consultas MySQL (índices e EXPLAIN), reduzindo consultas críticas de 2–3 min para 7–20 s.",
        en: "Optimized MySQL queries (indexes and EXPLAIN), cutting critical queries from 2–3 min to 7–20 s.",
      },
      {
        pt: "Plugins, relatórios e dashboards personalizados em PHP/Moodle usados por centenas de usuários.",
        en: "Built custom PHP/Moodle plugins, reports and dashboards used by hundreds of users.",
      },
      {
        pt: "Implementação e manutenção de APIs REST e Web Services (JSON, autenticação, permissões) para integrações externas.",
        en: "Implemented and maintained REST APIs and Web Services (JSON, authentication, permissions) for external integrations.",
      },
      {
        pt: "Manutenção evolutiva, correção de bugs e documentação técnica com Git/GitHub, CI/CD e code review.",
        en: "Ongoing maintenance, bug fixing and technical documentation with Git/GitHub, CI/CD and code review.",
      },
    ],
  },
  {
    role: {
      pt: "Estagiário em Tecnologia da Informação",
      en: "IT Intern",
    },
    company: "ArcelorMittal",
    period: { pt: "jul/2024 – jan/2025", en: "Jul 2024 – Jan 2025" },
    location: { pt: "João Monlevade, MG", en: "João Monlevade, Brazil" },
    bullets: [
      {
        pt: "Participei do desenvolvimento inicial de um chatbot corporativo para atendimento interno.",
        en: "Helped build the first version of an internal corporate chatbot.",
      },
      {
        pt: "Integrações via API REST e automações de processos com Node.js e Python, reduzindo tarefas manuais.",
        en: "REST API integrations and process automation with Node.js and Python, reducing manual work.",
      },
      {
        pt: "Deploy e versionamento com Vercel, Git e GitHub, além de documentação e treinamento de usuários.",
        en: "Deployment and versioning with Vercel, Git and GitHub, plus documentation and user training.",
      },
    ],
  },
];

export const skillGroups: { title: Localized; items: string[] }[] = [
  {
    title: { pt: "Backend", en: "Backend" },
    items: ["PHP", "Laravel", "Moodle", "Node.js", "Express", "TypeScript", "Python", "APIs REST"],
  },
  {
    title: { pt: "Banco de dados", en: "Databases" },
    items: ["MySQL", "PostgreSQL", "Prisma"],
  },
  {
    title: { pt: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind"],
  },
  {
    title: { pt: "DevOps e ferramentas", en: "DevOps & tools" },
    items: ["Git/GitHub", "CI/CD", "Docker", "Vercel", "Linux"],
  },
  {
    title: { pt: "IA e dados", en: "AI & data" },
    items: ["PyTorch", "TensorFlow/Keras", "Scikit-learn", "Pandas"],
  },
];
