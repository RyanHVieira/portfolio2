export interface Project {
  title: string;
  description: string;
  image: string;
  slug: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectFunction {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const webFinalFunctions: ProjectFunction[] = [
  {
    id: 1,
    title: "Tela Principal",
    description: "Substitua este placeholder pela captura de tela da página inicial do projeto.",
    image: "/projects/coplace/Canva.png"
  },
  {
    id: 2,
    title: "Funcionalidade 02",
    description: "Substitua este placeholder pela captura de tela da segunda funcionalidade do projeto.",
    image: "/projects/coplace/Canva.png"
  },
  {
    id: 3,
    title: "Funcionalidade 03",
    description: "Substitua este placeholder pela captura de tela da terceira funcionalidade do projeto.",
    image: "/projects/coplace/Canva.png"
  }
];

export const coplaceFunctions: ProjectFunction[] = [
  {
    id: 1,
    title: "Autenticação de Usuários",
    description: "Sistema seguro de login para que usuários possam acessar suas contas, gerenciar suas criações e entrar em salas de desenho com seu perfil.",
    image: "/projects/coplace/Login.png"
  },
  {
    id: 2,
    title: "Cadastro com Validação de Senha",
    description: "Formulário de cadastro intuitivo com regras de segurança em tempo real, exigindo ao menos 8 caracteres, maiúsculas, minúsculas e caracteres especiais.",
    image: "/projects/coplace/Cadastro.png"
  },
  {
    id: 3,
    title: "Lobby e Busca de Salas",
    description: "Pesquisa dinâmica de salas de canvas diretamente pela interface ou via slug na URL (ex: /canvas/bnv), integrando sessão de usuário e opção de sair.",
    image: "/projects/coplace/BuscaCanvas.png"
  },
  {
    id: 4,
    title: "Canvas Colaborativo e Paleta de Cores",
    description: "Grade de pixels interativa em tempo real com paleta de cores diversificada, permitindo múltiplos participantes criarem pixel art de forma sincronizada.",
    image: "/projects/coplace/Canva.png"
  }
];

export const projects: Project[] = [
  {
    title: "CoPlace",
    description: "Plataforma colaborativa para criação de Pixel Art em tempo real com salas personalizadas e canvas interativo.",
    image: "/projects/coplace/CoPlace_Logo.png",
    slug: "coplace",
  },
  {
    title: "ProjetoWeb2",
    description: "Sistema de gerenciamento de estoque desenvolvido com back-end em C# e front-end em React.",
    image: "/projects/coplace/Canva.png",
    slug: "projetoweb2",
    repoUrl: "https://github.com/RyanHVieira/ProjetoWeb2",
  },
  {
    title: "Ecommerce",
    description: "Projeto de e-commerce criado para praticar e aperfeiçoar o desenvolvimento back-end com Spring Boot.",
    image: "/projects/coplace/Canva.png",
    slug: "ecommerce",
    repoUrl: "https://github.com/RyanHVieira/Ecommerce",
  },
  {
    title: "CS2 Storage",
    description: "Bot de inventário para automatizar o armazenamento de skins do Counter-Strike 2.",
    image: "/projects/coplace/Canva.png",
    slug: "cs2-storage",
    repoUrl: "https://github.com/RyanHVieira/Cs2-Storage",
  },
  {
    title: "Instagram Debloater",
    description: "Extensão Chromium para reduzir conteúdo algorítmico e distrações no Instagram para desktop.",
    image: "/projects/coplace/Canva.png",
    slug: "instagram-debloater",
    repoUrl: "https://github.com/RyanHVieira/InstagramDebloater",
  },
  {
    title: "Web Final",
    description: "Aplicação web publicada na Vercel para visualização e testes interativos diretamente no navegador.",
    image: "/projects/coplace/Canva.png",
    slug: "web-final",
    liveUrl: "https://web-final-one-self.vercel.app/",
  },
];
