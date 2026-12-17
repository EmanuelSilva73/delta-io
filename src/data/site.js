/**
 * Conteúdo padrão da landing page Delta.io.
 *
 * O conteúdo editável vem do Directus (ver src/services/content.js). Este arquivo tem os
 * textos fixos e o fallback do que é editável: vale quando o Directus não está configurado,
 * está fora do ar ou o campo correspondente está vazio. Cada comentário indica a origem.
 * Os campos usam snake_case e cada item tem um `id`.
 */

// Fixo no site: marca, botão do topo, copyright e SEO. `logo`/`logo_alt` vazios = logo em
// texto (para usar uma imagem, coloque o arquivo em src/assets e importe aqui).
export const site = {
  name: 'Delta',
  tld: '.io',
  logo: null,
  logo_alt: null,
  copyright: '© 2026 Delta.io. Todos os direitos reservados.',
  cta: { label: 'Fale com a gente', href: '#contato' },
  seo: {
    title: 'Delta.io | Sistemas e soluções de tecnologia',
    description: 'Delta.io desenvolve sistemas e cria soluções tecnológicas.',
    image: null,
  },
}

// Links do menu (fixos: apontam para os blocos da página)
export const navLinks = [
  { id: 1, label: 'Sobre', href: '#sobre' },
  { id: 2, label: 'Blog', href: '#blog' },
  { id: 3, label: 'Clientes', href: '#clientes' },
  { id: 4, label: 'Projetos', href: '#projetos' },
]

// Fixo no site: Banner do topo (slides e ilustração de código)
export const hero = {
  autoplay_ms: 8000,
  tabs_label: 'Áreas da Delta.io',
  slides: [
    {
      id: 1,
      tab_title: 'delta sistemas',
      tab_subtitle: 'Desenvolvimento de sistemas',
      label: '> delta sistemas',
      title: 'Sistemas feitos para o dia a dia de quem usa',
      text: 'Desenvolvemos sistemas web e aplicações sob medida, do levantamento de requisitos à entrega em produção.',
      primary_button: { label: 'Falar sobre um projeto', href: '#contato' },
      secondary_button: { label: 'Ver projetos', href: '#projetos' },
      code_file: 'matricula.js',
      code_branch: 'main',
      code_lines: [
        '// matrícula on-line',
        'async function matricular(aluno) {',
        '  const turma = await turmas.buscar(aluno)',
        '  if (!turma.temVaga()) {',
        '    return fila.adicionar(aluno)',
        '  }',
        '  await turma.incluir(aluno)',
        "  return { status: 'confirmada' }",
        '}',
      ],
      status_text: 'Deploy concluído em produção',
      status_time: 'há 2 min',
    },
    {
      id: 2,
      tab_title: 'delta soluções',
      tab_subtitle: 'Soluções tecnológicas',
      label: '> delta soluções',
      title: 'Soluções para problemas reais',
      text: 'Criamos automações, integrações e ferramentas para problemas reais, com menos tarefas manuais e mais tempo para o que importa.',
      primary_button: { label: 'Falar sobre um projeto', href: '#contato' },
      secondary_button: { label: 'Ver projetos', href: '#projetos' },
      code_file: 'relatorio.js',
      code_branch: 'automacao',
      code_lines: [
        '// relatório diário automático',
        'async function gerarRelatorio(dia) {',
        '  const dados = await planilhas.importar(dia)',
        '  const validos = dados.filter(validar)',
        '',
        '  await relatorio.gerar(validos)',
        "  await email.enviar('equipe', relatorio)",
        "  return { status: 'enviado' }",
        '}',
      ],
      status_text: 'Automação executada com sucesso',
      status_time: 'hoje, 08:00',
    },
  ],
}

// Fixo no site: textos do bloco Sobre
// `paragraphs`: cada parágrafo é uma lista de trechos; `strong: true` exibe o trecho em negrito.
// O primeiro parágrafo é exibido em destaque (lead) e `tagline` fecha o bloco como slogan.
export const about = {
  title_lines: ['Sobre a', 'Delta.io'],
  paragraphs: [
    [
      { text: 'A ' },
      { text: 'Delta.io', strong: true },
      {
        text: ' é uma empresa de tecnologia dedicada ao desenvolvimento de sistemas e à criação de soluções tecnológicas que ajudam empresas e pessoas a transformar ideias em resultados.',
      },
    ],
    [
      { text: 'A Delta.io nasceu com o propósito de ' },
      { text: 'levar soluções inovadoras aos clientes e parceiros', strong: true },
      {
        text: ', unindo tecnologia, estratégia e, principalmente, um atendimento próximo e humanizado. Acreditamos que cada projeto possui necessidades únicas e, por isso, buscamos compreender cada desafio para desenvolver soluções personalizadas, eficientes e que realmente façam a diferença.',
      },
    ],
  ],
  tagline: 'Tecnologia, inovação e pessoas no centro de cada solução.',
}

// Fixo no site: cards do bloco Sobre
export const services = [
  {
    id: 1,
    icon: 'mdi-code-tags',
    title: 'Desenvolvimento de sistemas',
    description: 'Sistemas web e aplicações sob medida, do requisito à produção.',
  },
  {
    id: 2,
    icon: 'mdi-chip',
    title: 'Soluções tecnológicas',
    description: 'Automação, integrações e ferramentas para problemas reais.',
  },
]

// Fixo no site (não editável no Directus): título, subtítulo e link do bloco Blog e de /blog
export const blogSection = {
  title: 'Blog',
  subtitle:
    'Artigos sobre desenvolvimento, automação, inteligência artificial e tecnologia no setor público.',
  link: { label: 'Ver todos os artigos', href: '/blog' },
}

// Directus: Blog (posts)
// `slug` define o endereço do artigo (/blog/<slug>); mantenha-o estável depois de publicado.
// `illustration`: network | layers | flow | shield | building | terminal
export const blogPosts = [
  {
    id: 1,
    slug: 'ia-no-dia-a-dia',
    illustration: 'network',
    category: 'Inteligência artificial',
    title: 'IA no dia a dia: por onde começar sem complicar',
    excerpt:
      'Um roteiro simples para identificar as tarefas que a inteligência artificial pode acelerar no seu negócio.',
  },
  {
    id: 2,
    slug: 'como-escolher-a-tecnologia-certa',
    illustration: 'layers',
    category: 'Desenvolvimento',
    title: 'Como escolher a tecnologia certa para o seu sistema',
    excerpt:
      'O que considerar antes de decidir: equipe, prazo, manutenção e custo ao longo do tempo.',
  },
  {
    id: 3,
    slug: 'cinco-tarefas-que-nao-precisam-ser-manuais',
    illustration: 'flow',
    category: 'Automação',
    title: 'Cinco tarefas da sua rotina que não precisam ser manuais',
    excerpt:
      'Planilhas, relatórios e conferências repetitivas: veja onde a automação traz ganho rápido.',
  },
  {
    id: 4,
    slug: 'seguranca-em-sistemas-web',
    illustration: 'shield',
    category: 'Segurança',
    title: 'Segurança em sistemas web: o básico que não pode faltar',
    excerpt:
      'Autenticação, backups e atualizações para proteger os dados e as pessoas que usam o sistema.',
  },
  {
    id: 5,
    slug: 'tecnologia-na-gestao-publica',
    illustration: 'building',
    category: 'Setor público',
    title: 'Tecnologia na gestão pública: transparência que funciona',
    excerpt:
      'Como sistemas bem pensados aproximam o poder público do cidadão e simplificam processos.',
  },
]

// Fixo no site: título e subtítulo de "Clientes e feedbacks"
export const clientsSection = {
  title: 'Clientes e feedbacks',
  subtitle: 'Empresas e instituições que já trabalharam com a Delta.io.',
}

// Directus: Clientes e feedbacks > Clientes. Sem logos estáticos: os logos só aparecem
// quando cadastrados no Directus; sem nenhum, o bloco de logos não é exibido.
export const clients = []

// Directus: Clientes e feedbacks > Depoimentos (`featured: true` = primeiro do carrossel)
export const testimonials = [
  {
    id: 1,
    featured: true,
    quote:
      '[Depoimento principal: o desafio que o cliente tinha, o que a Delta.io entregou e o resultado percebido, em até quatro linhas.]',
    author_name: '[Nome do cliente]',
    author_role: '[Cargo, empresa]',
    avatar: null,
  },
  {
    id: 2,
    featured: false,
    quote: '[Depoimento curto sobre um sistema ou uma automação entregue.]',
    author_name: '[Nome do cliente]',
    author_role: '[Cargo, empresa]',
    avatar: null,
  },
]

// Fixo no site: mascote (vídeo da Cajuína ao lado dos depoimentos; arquivos em
// src/assets/cajuina).
export const mascot = {
  label: 'Cajuína · mascote da Delta.io',
  alt: 'Cajuína, a mascote da Delta.io, acenando',
}

// Fixo no site: títulos e textos dos links do bloco Projetos e de /projetos
export const projectsSection = {
  title: 'Projetos',
  subtitle: 'Trabalhos entregues pela Delta.io em sistemas e automação.',
  link: { label: 'Ver todos os projetos', href: '/projetos' },
  project_link_label: 'Ver projeto',
}

// Directus: Projetos
// `slug` define o endereço do projeto (/projetos/<slug>); mantenha-o estável depois de publicado.
// `type` define a ilustração: dashboard | pipeline. `mock` guarda os textos dela.
// `dor_cliente`, `proposta` e `solucao_entregue` formam o detalhamento da página do projeto.
export const projects = [
  {
    id: 1,
    slug: 'sistema-web',
    type: 'dashboard',
    category: 'Sistema web',
    title: '[Nome do sistema]',
    meta: 'Cliente: [nome do cliente]',
    description: '[Duas frases sobre o problema do cliente e o sistema que foi entregue.]',
    highlights: ['Painel administrativo', 'Área do usuário', 'Integração com sistemas existentes'],
    dor_cliente: '[Dor do cliente a confirmar]',
    proposta: '[Nossa proposta a confirmar]',
    solucao_entregue: '[Solução entregue a confirmar]',
    mock: {
      address: '[endereço do sistema]',
      bars: [28, 40, 34, 52, 46, 60, 56, 70, 66, 82],
    },
  },
  {
    id: 2,
    slug: 'automacao',
    type: 'pipeline',
    category: 'Automação',
    title: '[Nome da solução]',
    meta: 'Cliente: [nome do cliente]',
    description:
      '[Descreva o processo que foi automatizado e o tempo ou o retrabalho que deixou de existir.]',
    highlights: [
      'Importação automática de dados',
      'Validação e correção de registros',
      'Relatórios enviados por e-mail',
    ],
    dor_cliente: '[Dor do cliente a confirmar]',
    proposta: '[Nossa proposta a confirmar]',
    solucao_entregue: '[Solução entregue a confirmar]',
    mock: {
      steps: [
        { icon: 'mdi-file-document-outline', label: 'Coleta' },
        { icon: 'mdi-shield-check-outline', label: 'Validação', active: true },
        { icon: 'mdi-send-outline', label: 'Relatório' },
      ],
      log: [
        { time: '08:00:02', text: 'importação concluída' },
        { time: '08:00:05', text: '1.248 registros lidos' },
        { time: '08:00:09', text: '3 ajustes aplicados' },
        { time: '08:00:11', text: 'relatório enviado à equipe', highlight: true },
      ],
    },
  },
]

// Fixo no site: faixa "Acompanhe a Delta.io"
export const followSection = {
  title: 'Acompanhe a Delta.io',
  text: 'Novidades, bastidores de projetos e conteúdo sobre tecnologia.',
}

// Directus: Sobre a Delta.io > Contato > Redes sociais
export const socialLinks = [
  { id: 1, label: 'LinkedIn', icon: 'mdi-briefcase-outline', url: '#' },
  { id: 2, label: 'Instagram', icon: 'mdi-camera-outline', url: '#' },
  { id: 3, label: 'X', icon: 'mdi-at', url: '#' },
  { id: 4, label: 'GitHub', icon: 'mdi-source-branch', url: '#' },
]

// Fixo no site: bloco Contato (o botão usa o e-mail de Sobre a Delta.io, se houver)
export const contact = {
  title_lines: ['Conte o que você', 'precisa'],
  text: 'Fale sobre um sistema ou uma automação. Respondemos com os próximos passos.',
  primary_button: { label: 'Falar sobre um projeto', href: '#' },
}

// Directus: Sobre a Delta.io > Contato (e-mail, WhatsApp, endereço; Instagram vem das redes)
export const contactChannels = [
  {
    id: 1,
    icon: 'mdi-email-outline',
    label: 'E-mail',
    value: 'suporte.deltaio@gmail.com',
    url: 'mailto:suporte.deltaio@gmail.com',
  },
  { id: 2, icon: 'mdi-message-outline', label: 'WhatsApp', value: '[(00) 00000-0000]', url: '#' },
  { id: 3, icon: 'mdi-at', label: 'Instagram', value: '[@perfil]', url: '#' },
]
