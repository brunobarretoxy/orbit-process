import {
  Search,
  FileText,
  CalendarDays,
  Code2,
  GitPullRequest,
  FlaskConical,
  CircleCheck,
  Rocket,
  Target,
  UsersRound,
  RefreshCw,
  Compass,
  Radio,
  ShieldCheck,
  Layers3,
  Palette,
  ListTodo,
  Clock3,
  TriangleAlert,
  MessagesSquare,
} from "lucide-react";

export const steps = [
  {
    number: "01",
    title: "Levantamento e refinamento de requisitos",
    short: "Refinamento",
    icon: Search,
    description:
      "Identificar as necessidades dos stakeholders, compreender o problema e definir as funcionalidades desejadas.",
    practices: "Entrevistas, brainstorming, histórias de usuário e refinamento do Product Backlog.",
    artifacts: ["Product Backlog", "Histórias de usuário", "Lista de requisitos"],
  },
  {
    number: "02",
    title: "Documentação dos requisitos",
    short: "Documentação",
    icon: FileText,
    description:
      "Registrar os requisitos funcionais e não funcionais, regras de negócio e critérios de aceitação.",
    practices: "Documentação enxuta, critérios de aceitação e Definition of Ready.",
    artifacts: ["Documento de requisitos", "Histórias atualizadas", "Critérios de aceitação"],
  },
  {
    number: "03",
    title: "Planejamento da iteração",
    short: "Planejamento",
    icon: CalendarDays,
    description:
      "Selecionar as funcionalidades prioritárias, estimar esforços e definir o objetivo da Sprint.",
    practices: "Sprint Planning, priorização, estimativas e organização do Kanban.",
    artifacts: ["Sprint Backlog", "Objetivo da Sprint", "Quadro de tarefas"],
  },
  {
    number: "04",
    title: "Desenvolvimento de funcionalidades",
    short: "Desenvolvimento",
    icon: Code2,
    description:
      "Implementar as funcionalidades selecionadas, seguindo os requisitos e padrões definidos.",
    practices: "Pair Programming, controle de versão, commits frequentes e integração contínua.",
    artifacts: ["Código-fonte", "Branches e commits", "Funcionalidades implementadas"],
  },
  {
    number: "05",
    title: "Revisão e refatoração do código",
    short: "Revisão de código",
    icon: GitPullRequest,
    description:
      "Analisar o código desenvolvido, identificar problemas e melhorar sua estrutura sem alterar seu comportamento esperado.",
    practices: "Code Review, Clean Code e refatoração contínua.",
    artifacts: ["Pull Requests", "Código revisado", "Registros de alterações"],
  },
  {
    number: "06",
    title: "Integração e execução dos testes",
    short: "Integração e testes",
    icon: FlaskConical,
    description:
      "Integrar os componentes desenvolvidos e verificar se o software atende aos requisitos e critérios estabelecidos.",
    practices: "Integração contínua, testes unitários, de integração, funcionais e de regressão.",
    artifacts: [
      "Código integrado",
      "Casos e scripts de teste",
      "Relatórios de testes",
      "Registros de defeitos",
    ],
  },
  {
    number: "07",
    title: "Revisão e validação do incremento",
    short: "Validação",
    icon: CircleCheck,
    description:
      "Apresentar o incremento aos stakeholders, verificar os critérios de aceitação e coletar feedback.",
    practices: "Sprint Review, demonstrações e feedback dos stakeholders.",
    artifacts: ["Incremento validado", "Registro de feedback", "Melhorias identificadas"],
  },
  {
    number: "08",
    title: "Implantação e monitoramento",
    short: "Implantação",
    icon: Rocket,
    description:
      "Preparar o ambiente de produção, publicar a versão aprovada e acompanhar o funcionamento do sistema.",
    practices: "CI/CD, automação de implantação, monitoramento, logs e rollback.",
    artifacts: [
      "Versão publicada",
      "Notas de versão",
      "Registros de implantação",
      "Relatórios de monitoramento",
    ],
  },
];
export const pillars = [
  {
    icon: Target,
    title: "Planejamento inteligente",
    description:
      "Organização das necessidades, priorização de requisitos e definição de objetivos para cada iteração.",
  },
  {
    icon: UsersRound,
    title: "Desenvolvimento colaborativo",
    description:
      "Trabalho integrado entre desenvolvimento, qualidade, experiência do usuário e operações.",
  },
  {
    icon: RefreshCw,
    title: "Entrega contínua",
    description:
      "Testes, validação, implantação e monitoramento para garantir a evolução do software.",
  },
];
export const roles = [
  {
    icon: Compass,
    title: "Product Owner",
    subtitle: "Comandante da missão",
    description:
      "Define prioridades, representa os interesses dos stakeholders e maximiza o valor do produto.",
    action: "Requisitos, documentação, planejamento e validação.",
  },
  {
    icon: Radio,
    title: "Scrum Master",
    subtitle: "Diretor de voo",
    description:
      "Facilita o processo, acompanha os eventos ágeis, remove impedimentos e promove a colaboração.",
    action: "Acompanhamento transversal de todo o processo.",
  },
  {
    icon: Code2,
    title: "Desenvolvedores",
    subtitle: "Engenheiros de bordo",
    description: "Projetam, implementam, mantêm e evoluem as funcionalidades do software.",
    action: "Desenvolvimento, revisão e integração.",
  },
  {
    icon: ShieldCheck,
    title: "QA / Testers",
    subtitle: "Especialistas em qualidade",
    description:
      "Planejam e executam testes, identificam defeitos e verificam os critérios de aceitação.",
    action: "Documentação, revisão, testes e validação.",
  },
  {
    icon: Layers3,
    title: "DevOps",
    subtitle: "Equipe de operações",
    description:
      "Automatiza processos, gerencia ambientes, integra sistemas e realiza implantações.",
    action: "Integração, testes e implantação.",
  },
  {
    icon: Palette,
    title: "UX/UI Designer",
    subtitle: "Especialista em experiência",
    description:
      "Investiga necessidades dos usuários, cria fluxos, protótipos e interfaces intuitivas.",
    action: "Levantamento de requisitos, planejamento, desenvolvimento e validação.",
  },
];
export const management = [
  {
    icon: ListTodo,
    title: "Gestão de atividades",
    description:
      "Acompanhamento das tarefas, distribuição de responsabilidades e visualização do progresso.",
  },
  {
    icon: Clock3,
    title: "Gestão de tempo",
    description: "Planejamento das Sprints, acompanhamento de prazos e análise de entregas.",
  },
  {
    icon: TriangleAlert,
    title: "Gestão de riscos",
    description:
      "Identificação de impedimentos, avaliação de riscos e definição de ações preventivas.",
  },
  {
    icon: MessagesSquare,
    title: "Gestão da comunicação",
    description: "Alinhamento entre equipe, stakeholders e responsáveis pelo produto.",
  },
];
export const tests = [
  ["Testes unitários", "Verificam componentes isoladamente."],
  ["Testes de integração", "Verificam a comunicação entre módulos e serviços."],
  ["Testes de sistema", "Avaliam o comportamento do sistema completo."],
  ["Testes de aceitação", "Verificam se o software atende às necessidades e critérios do negócio."],
  [
    "Testes de regressão",
    "Verificam se novas alterações não comprometeram funcionalidades existentes.",
  ],
];
export const deployment = [
  "Preparação do ambiente",
  "Geração e identificação da versão",
  "Execução do pipeline CI/CD",
  "Verificação dos testes e critérios de qualidade",
  "Publicação em produção",
  "Verificação do funcionamento",
  "Monitoramento e tratamento de incidentes",
];
export const navigation = [
  { id: "inicio", label: "Início" },
  { id: "visao-geral", label: "Visão geral" },
  { id: "processo", label: "Processo" },
  { id: "equipe", label: "Equipe" },
  { id: "qualidade", label: "Qualidade" },
  { id: "implantacao", label: "Implantação" },
];
