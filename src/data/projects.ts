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

export const converteCambioFunctions: ProjectFunction[] = [
  {
    id: 1,
    title: "Conversão em Tempo Real e Gráfico Histórico",
    description: "Conversor de moedas construído com Svelte e Dart consumindo a API frankfurter.app, com seleção de moedas de origem/destino, inversão rápida, cotação unitária e gráfico interativo com intervalo ajustável de até 30 dias.",
    image: "/projects/ConverteCambio/ConverteCambio_Home.png"
  },
  {
    id: 2,
    title: "Suporte Bilíngue (PT / EN)",
    description: "Alternância instantânea de idioma entre Português e Inglês pelo botão no topo da tela, traduzindo títulos, campos do conversor, nomes das moedas e legendas do gráfico.",
    image: "/projects/ConverteCambio/ConverteCambio_EN.png"
  },
  {
    id: 3,
    title: "Tema Claro e Escuro",
    description: "Seletor de tema (claro/escuro) integrado à barra superior, adaptando toda a interface e o gráfico de variação cambial mantendo legibilidade e contraste.",
    image: "/projects/ConverteCambio/ConverteCambio_Light.png"
  }
];

export const pscodeFunctions: ProjectFunction[] = [
  {
    id: 1,
    title: "Tela de Login e Autenticação",
    description: "Página de acesso com layout dividido entre banner de boas-vindas e formulário de login com usuário, senha, opção de lembrar sessão e atalho para cadastro de conta.",
    image: "/projects/PsCode/image1.png"
  },
  {
    id: 2,
    title: "Cadastro de Produto com Pré-visualização",
    description: "Modal para inserção de novos produtos com preview imediato da imagem via URL, campos de nome, descrição, preço, categoria, controle de produto ativo e botões de limpar ou salvar.",
    image: "/projects/PsCode/image2.png"
  },
  {
    id: 3,
    title: "Catálogo em Tempo Real e Painel ADM (CRUDL)",
    description: "Listagem paginada de componentes de hardware com imagem, nome, descrição e preço em tempo real, integrada ao Painel ADM para inserir, editar e excluir produtos.",
    image: "/projects/PsCode/image3.png"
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
    title: "Converte Câmbio",
    description: "Conversor de moedas em tempo real construído com Svelte e Dart usando a API frankfurter.app, com gráfico histórico, tema claro/escuro e suporte PT/EN.",
    image: "/projects/ConverteCambio/ConverteCambio_Home.png",
    slug: "converte-cambio",
    liveUrl: "https://web-final-one-self.vercel.app/",
  },
  {
    title: "PSCode",
    description: "Aplicação web de loja e gerenciamento de produtos de hardware com autenticação de usuários, catálogo paginado em tempo real e painel administrativo CRUDL.",
    image: "/projects/PsCode/image1.png",
    slug: "pscode",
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
];
