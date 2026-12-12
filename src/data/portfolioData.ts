import prumoScreenshot from '../assets/projects/prumo.jpg'
import emDiaScreenshot from '../assets/projects/em-dia.jpg'
import atlasScreenshot from '../assets/projects/atlas-de-bolso.jpg'

export const navigation = [
  { to: '/', label: 'Início' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/contato', label: 'Contato' },
] as const

export const projectCategories = ['Front-End & UX', 'Python & Engenharia'] as const

export type ProjectCategory = (typeof projectCategories)[number]
export type Visual = 'design' | 'python' | 'react' | 'interactive' | 'calculator'

interface Project {
  id: string
  title: string
  category: ProjectCategory
  context?: string
  description: string
  details?: string[]
  tags: string[]
  visual: Visual
  screenshot?: { src: string; alt: string }
  links: { label: string; url: string }[]
}

interface PortfolioData {
  profile: {
    name: string
    headline: string
    location: string
    summary: string
    socials: { kind: 'github' | 'linkedin' | 'email' | 'instagram' | 'coding'; label: string; url: string }[]
  }
  skills: { kind: 'frontend' | 'backend' | 'methods'; title: string; items: string[] }[]
  projects: Project[]
  events: { title: string; year: string; location: string; description: string }[]
  education: { title: string; institution?: string; status?: string; description?: string }[]
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Matheus de Carvalho Nunes',
    headline: 'Estudante de Engenharia de Software | Desenvolvedor Full-Stack & UI/UX Designer',
    location: 'São Luís, Maranhão — Brasil',
    summary: 'Estudante de Engenharia de Software apaixonado por unir lógica de programação, arquitetura limpa e design de interfaces intuitivas. Experiência prática no desenvolvimento de aplicações web modulares com React, sistemas back-end orientados a objetos em Python e prototipagem centrada no usuário no Figma.',
    socials: [
      { kind: 'github', label: 'GitHub', url: '' },
      { kind: 'linkedin', label: 'LinkedIn', url: '' },
      { kind: 'email', label: 'matheusdecarvalhon@gmail.com', url: 'mailto:matheusdecarvalhon@gmail.com' },
      { kind: 'instagram', label: '@mathesdecarvalhonun', url: 'https://instagram.com/mathesdecarvalhonun' },
      { kind: 'coding', label: 'beecrowd / LeetCode', url: '' },
    ],
  },
  skills: [
    {
      kind: 'frontend',
      title: 'Front-End & UI/UX',
      items: ['React', 'Vite', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Fetch API & Promises', 'Manipulação de DOM', 'Figma (Prototipagem & Design Systems)'],
    },
    {
      kind: 'backend',
      title: 'Back-End & Engenharia de Software',
      items: ['Python', 'Programação Orientada a Objetos (POO)', 'Estruturas de Dados', 'Análise de Complexidade (Big O)', 'Expressões Regulares (Regex)', 'Manipulação de Arquivos (CSV/TXT)', 'Modelagem UML / Diagramas Mermaid'],
    },
    {
      kind: 'methods',
      title: 'Metodologias & Ferramentas',
      items: ['Design Thinking (5 Porquês, Mapa de Stakeholders, Mapa de Empatia)', 'Git & GitHub', 'VS Code', 'Resolução de Problemas Algorítmicos (beecrowd e LeetCode)'],
    },
  ],
  projects: [
    {
      id: 'ioa-itc',
      title: 'IOA / ITC São Luís — Design da landing page para a unidade do renascença',
      category: 'Front-End & UX',
      context: 'Projeto Integrador · 60 horas',
      description: 'Design da landing page institucional para pós-graduações em odontologia, com destaque para a qualificação do corpo docente.',
      details: [
        'A solução contempla Dentística, Endodontia, Harmonização Orofacial, Implantodontia e Ortodontia.',
        'O processo reuniu análise de causa raiz com os 5 Porquês, Mapa de Stakeholders, Mapa de Empatia TechX e prototipagem de alta fidelidade no Figma.',
      ],
      tags: ['UX/UI Design', 'Figma', 'Design Thinking', 'Landing Page', 'HTML/CSS/JS'],
      visual: 'design',
      links: [{ label: 'Repositório', url: '' }, { label: 'Protótipo', url: '' }],
    },
    {
      id: 'engenharia-python',
      title: 'Ecossistema de Engenharia de Software em Python',
      category: 'Python & Engenharia',
      description: 'Três módulos práticos em Python que cobrem gestão de inventário, validação de arquivos e modelagem orientada a objetos.',
      details: [
        'Inventário com coleções nativas (list, tuple e set).',
        'Leitura e validação de arquivos CSV/TXT com Regex e exceções personalizadas.',
        'Modelagem com Mermaid, classes abstratas (ABC), encapsulamento via @property e polimorfismo.',
      ],
      tags: ['Python', 'POO', 'Regex', 'Estruturas de Dados', 'Mermaid'],
      visual: 'python',
      links: [{ label: 'Repositório', url: '' }],
    },
    {
      id: 'react-vite',
      title: 'Aplicações Web Modulares em React + Vite',
      category: 'Front-End & UX',
      description: 'Interfaces estruturadas em componentes funcionais reutilizáveis (Header, Footer, Card e Lista), com gerenciamento de estado, renderização dinâmica de listas e consumo assíncrono de APIs REST.',
      tags: ['React', 'Vite', 'JavaScript ES6+', 'Fetch API', 'Componentização'],
      visual: 'react',
      links: [{ label: 'Repositório', url: '' }],
    },
    {
      id: 'experiencias-web',
      title: 'Portfólio Single-Page & Experiências Web Interativas',
      category: 'Front-End & UX',
      description: 'Aplicações de página única (SPA/Single-File) com design responsivo, manipulação avançada de DOM, partículas animadas e renderização multilíngue, com foco em desempenho e compatibilidade com dispositivos móveis.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM', 'Animações'],
      visual: 'interactive',
      links: [{ label: 'Repositório', url: '' }],
    },
    {
      id: 'prumo-carrinho',
      title: 'Prumo — Carrinho de compras',
      category: 'Front-End & UX',
      context: 'Projeto acadêmico',
      description: 'Loja fictícia de acessórios de mesa com catálogo, ajuste de quantidades, cálculo do total em reais e finalização simulada de pedidos.',
      tags: ['React', 'Vite', 'Tailwind CSS', 'Gerenciamento de estado'],
      visual: 'react',
      screenshot: { src: prumoScreenshot, alt: 'Página inicial do Prumo, com catálogo de acessórios e painel do carrinho.' },
      links: [{ label: 'Repositório', url: 'https://github.com/MatheusCarvalhon/entregavel-03' }],
    },
    {
      id: 'em-dia-tarefas',
      title: 'Em Dia — Gerenciador de tarefas',
      category: 'Front-End & UX',
      context: 'Projeto acadêmico',
      description: 'Aplicação para adicionar, concluir, reabrir e excluir tarefas, com filtros por status e atualização imediata da lista.',
      tags: ['React', 'Vite', 'Tailwind CSS', 'Formulários'],
      visual: 'react',
      screenshot: { src: emDiaScreenshot, alt: 'Painel do Em Dia, com filtros laterais, formulário e lista de tarefas.' },
      links: [{ label: 'Repositório', url: 'https://github.com/MatheusCarvalhon/entregavel-04' }],
    },
    {
      id: 'atlas-de-bolso',
      title: 'Atlas de Bolso — Buscador de Pokémon',
      category: 'Front-End & UX',
      context: 'Projeto acadêmico',
      description: 'Aplicação que consulta a PokéAPI por nome ou número e exibe uma ficha com imagem, tipos e atributos do Pokémon.',
      details: ['A interface apresenta estados de carregamento, Pokémon não encontrado e erro de rede, com opção de tentar novamente.'],
      tags: ['React', 'Vite', 'Tailwind CSS', 'PokéAPI', 'Fetch API'],
      visual: 'react',
      screenshot: { src: atlasScreenshot, alt: 'Busca do Atlas de Bolso com a ficha de Bulbasaur.' },
      links: [{ label: 'Repositório', url: 'https://github.com/MatheusCarvalhon/entregavel-06' }],
    },
    {
      id: 'calculadora-cientifica',
      title: 'Calculadora científica em Python',
      category: 'Python & Engenharia',
      description: 'Calculadora de terminal com menu interativo para operações básicas, potências, raízes, fatoriais, logaritmos e trigonometria. Exibe mensagens de erro para operações inválidas, como divisão por zero.',
      tags: ['Python', 'Terminal', 'Biblioteca math', 'Validação de entradas'],
      visual: 'calculator',
      links: [],
    },
  ],
  events: [
    {
      title: 'Hackathon do Porto do Itaqui',
      year: '2026',
      location: 'São Luís, MA',
      description: 'Participação no desenvolvimento colaborativo de uma solução tecnológica sob prazo curto, da ideação à prototipação e ao pitch.',
    },
  ],
  education: [
    { title: 'Bacharelado em Engenharia de Software', institution: 'Nome da instituição', status: 'Em andamento' },
    { title: 'Formação em Desenvolvimento Web Full-Stack', description: 'HTML5, CSS3, JavaScript moderno (ES6+), programação assíncrona e React com Vite.' },
    { title: 'Formação em Python, Algoritmos & Estruturas de Dados', description: 'Fundamentos, POO, análise de complexidade Big O e prática contínua de lógica competitiva no beecrowd e LeetCode.' },
    { title: 'Certificações em Design de UX/UI e Prototipagem', description: 'Experiência do usuário, arquitetura de informação e prototipagem interativa no Figma.' },
  ],
}
