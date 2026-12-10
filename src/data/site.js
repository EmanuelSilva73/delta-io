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
    title: 'Delta.io | Sites institucionais e transparência pública',
    description:
      'Sites institucionais para empresas, prefeituras e câmaras, e consultoria de transparência pública alinhada ao PNTP para alcançar o Selo Diamante.',
    image: null,
  },
}

// Links do menu (fixos: apontam para os blocos da página)
export const navLinks = [
  { id: 1, label: 'Sobre', href: '#sobre' },
  { id: 2, label: 'Soluções', href: '#solucoes' },
  { id: 3, label: 'Contato', href: '#contato' },
]

// Fixo no site: Banner do topo (slides e ilustração de código)
export const hero = {
  autoplay_ms: 9000,
  tabs_label: 'O que a Delta.io faz',
  slides: [
    {
      id: 1,
      tab_title: 'delta sites',
      tab_subtitle: 'Sites institucionais',
      label: '> delta sites',
      title: 'Sites institucionais para empresas e órgãos públicos',
      text: 'Desenvolvemos sites institucionais para empresas e para instituições públicas, como prefeituras e câmaras municipais: modernos, acessíveis, seguros e fáceis de atualizar.',
      primary_button: { label: 'Solicitar orçamento', href: '#contato' },
      secondary_button: { label: 'Ver soluções', href: '#solucoes' },
      code_file: 'site-institucional.js',
      code_branch: 'main',
      code_lines: [
        '// site institucional da prefeitura',
        'const site = criarSite({',
        "  orgao: 'Prefeitura Municipal',",
        "  paginas: ['serviços', 'notícias', 'ouvidoria'],",
        "  acessibilidade: 'eMAG + WCAG',",
        "  privacidade: 'LGPD',",
        '})',
        '',
        'await site.publicar()',
      ],
      status_text: 'Site publicado em produção',
      status_time: 'há 2 min',
    },
    {
      id: 2,
      tab_title: 'delta transparência',
      tab_subtitle: 'Consultoria alinhada ao PNTP',
      label: '> delta transparência',
      title: 'Transparência pública rumo ao Selo Diamante',
      text: 'Consultoria de transparência para sites institucionais de prefeituras e câmaras: diagnóstico pelos critérios do PNTP, adequação do portal e acompanhamento até a avaliação, com o objetivo de alcançar a pontuação máxima.',
      primary_button: { label: 'Agendar diagnóstico', href: '#contato' },
      secondary_button: { label: 'Como funciona', href: '#solucoes' },
      code_file: 'pntp.js',
      code_branch: 'transparencia',
      code_lines: [
        '// diagnóstico do portal pelo PNTP',
        'const portal = await avaliar(camara)',
        'for (const item of portal.pendentes) {',
        '  await adequar(item)',
        '}',
        '',
        'portal.essenciais  // 100%',
        'portal.indice      // acima de 95%',
        "const selo = 'Diamante'",
      ],
      status_text: 'Critérios essenciais atendidos',
      status_time: 'ciclo atual',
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
        text: ' é uma empresa de tecnologia que desenvolve sites institucionais para empresas e para o setor público, e ajuda prefeituras e câmaras a cumprir as exigências de transparência.',
      },
    ],
    [
      { text: 'Unimos desenvolvimento web e conhecimento da ' },
      { text: 'matriz do Programa Nacional de Transparência Pública (PNTP)', strong: true },
      {
        text: ' para entregar portais que informam o cidadão, atendem aos Tribunais de Contas e continuam fáceis de manter. Cada projeto começa entendendo o seu desafio, com um atendimento próximo e humanizado do início ao fim.',
      },
    ],
  ],
  tagline: 'Tecnologia, transparência e pessoas no centro de cada solução.',
}

// Fixo no site: diferenciais exibidos no bloco Sobre
export const services = [
  {
    id: 1,
    icon: 'mdi-wheelchair-accessibility',
    title: 'Acessibilidade de verdade',
    description: 'Sites que seguem o eMAG e as diretrizes WCAG, para todos os cidadãos.',
  },
  {
    id: 2,
    icon: 'mdi-shield-lock-outline',
    title: 'Segurança e LGPD',
    description: 'Boas práticas de segurança, política de privacidade e consentimento de cookies.',
  },
  {
    id: 3,
    icon: 'mdi-pencil-box-outline',
    title: 'Conteúdo fácil de atualizar',
    description: 'Painel de gestão para a sua equipe publicar sem depender de programador.',
  },
  {
    id: 4,
    icon: 'mdi-account-voice',
    title: 'Atendimento próximo',
    description: 'Acompanhamento humano, do levantamento das necessidades ao pós-entrega.',
  },
]

// Fixo no site: mascote da Delta.io (arquivos em src/assets/cajuina)
export const mascot = {
  label: 'Cajuína · mascote da Delta.io',
  alt: 'Cajuína, a mascote da Delta.io, acenando',
  greeting: 'Oi! Eu sou a Cajuína.',
}

// Fixo no site: bloco Soluções (#solucoes)
// `featured: true` destaca o cartão (fundo escuro). `badge` aparece no topo do cartão.
export const solutionsSection = {
  title: 'Soluções',
  subtitle:
    'Do site da sua empresa ao portal da transparência da sua prefeitura ou câmara: escolha por onde começar.',
}

export const solutions = [
  {
    id: 1,
    icon: 'mdi-web',
    tag: '01 · sites',
    title: 'Sites institucionais',
    audience: 'Para empresas e instituições públicas',
    description:
      'Sites que apresentam a sua organização com clareza e credibilidade, prontos para celular, buscadores e atualização pela própria equipe.',
    highlights: [
      'Design alinhado à sua identidade visual',
      'Acessibilidade (eMAG e WCAG)',
      'Painel para gerenciar páginas e notícias',
      'SEO, desempenho e segurança',
      'Adequação à LGPD',
    ],
    cta: { label: 'Solicitar orçamento', href: '#contato' },
  },
  {
    id: 2,
    featured: true,
    icon: 'mdi-scale-balance',
    tag: '02 · transparência',
    badge: 'Meta: Selo Diamante',
    title: 'Consultoria de transparência pública',
    audience: 'Para prefeituras e câmaras municipais',
    description:
      'Consultoria alinhada ao PNTP para que o site institucional e o portal da transparência atendam aos critérios avaliados pelos Tribunais de Contas.',
    highlights: [
      'Diagnóstico pela matriz do PNTP',
      'Plano de adequação começando pelos critérios essenciais',
      'Ajustes no site e no portal da transparência',
      'Capacitação da equipe responsável',
      'Acompanhamento durante o ciclo de avaliação',
    ],
    note: 'Selo Diamante: índice entre 95% e 100% com todos os critérios essenciais atendidos.',
    cta: { label: 'Agendar diagnóstico', href: '#contato' },
  },
  {
    id: 3,
    icon: 'mdi-puzzle-outline',
    tag: '03 · sob medida',
    title: 'Soluções personalizadas',
    audience: 'Para o desafio da sua organização',
    description:
      'Seu problema não cabe em um pacote pronto? Entendemos o processo e construímos a solução certa para ele.',
    highlights: [
      'Imersão no problema e nos processos',
      'Sistemas web e automações sob medida',
      'Integração com sistemas existentes',
      'Suporte e evolução contínua',
    ],
    cta: { label: 'Contar meu desafio', href: '#contato' },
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
  text: 'Novidades, bastidores de projetos e conteúdo sobre tecnologia e transparência pública.',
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
  text: 'Fale sobre o site da sua empresa, o portal da sua prefeitura ou câmara, ou o desafio que você quer resolver. Respondemos com os próximos passos.',
  primary_button: { label: 'Falar sobre um projeto', href: '#' },
}

// Directus: Sobre a Delta.io > Contato (e-mail, WhatsApp, endereço; Instagram vem das redes)
export const contactChannels = [
  { id: 1, icon: 'mdi-email-outline', label: 'E-mail', value: '[contato@seudominio.com.br]', url: '#' },
  { id: 2, icon: 'mdi-message-outline', label: 'WhatsApp', value: '[(00) 00000-0000]', url: '#' },
  { id: 3, icon: 'mdi-at', label: 'Instagram', value: '[@perfil]', url: '#' },
]

// Fixo no site: rodapé
export const footer = {
  description:
    'Sites institucionais para empresas e para o setor público, e consultoria de transparência alinhada ao PNTP.',
  sitemap_title: 'Mapa do site',
  sitemap: [
    { id: 1, label: 'Início', href: '#inicio' },
    { id: 2, label: 'Sobre', href: '#sobre' },
    { id: 3, label: 'Soluções', href: '#solucoes' },
    { id: 4, label: 'Contato', href: '#contato' },
  ],
  solutions_title: 'Soluções',
  legal_title: 'Privacidade',
  legal: [
    { id: 1, label: 'Política de Privacidade', to: '/politica-de-privacidade' },
    { id: 2, label: 'LGPD: seus direitos', to: '/lgpd' },
    { id: 3, label: 'Política de Cookies', to: '/politica-de-cookies' },
  ],
  cookie_settings_label: 'Preferências de cookies',
  contact_title: 'Contato',
}

// Fixo no site: dados do controlador usados nas páginas legais. Campos vazios (null) não
// aparecem. `email`: se vazio, usa o e-mail de contato cadastrado no Directus.
export const legalInfo = {
  company_name: 'Delta.io',
  legal_name: null, // razão social
  cnpj: null,
  dpo_name: null, // encarregado pelo tratamento de dados (art. 41 da LGPD)
  email: null,
  updated_at: '9 de dezembro de 2026',
}
