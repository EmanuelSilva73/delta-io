// Páginas do site público (geradas a partir do design). Título e descrição para SEO.
import { temBlog } from './blog'
import HomePage from './pages/HomePage.vue'
export const siteRoutes = [
  {
    path: '/',
    name: 'site-home',
    component: HomePage,
    meta: {
      title: 'Delta.io | Sites, Portal da Transparência e Consultoria PNTP',
      description:
        'Sites institucionais para empresas, prefeituras e câmaras, com Ouvidoria, e-SIC, Portal da Transparência, Diário Oficial e consultoria PNTP.',
    },
  },
  {
    path: '/consultoria-pntp',
    name: 'site-consultoria',
    component: () => import('./pages/ConsultoriaPage.vue'),
    meta: {
      title: 'Consultoria PNTP para Prefeituras e Câmaras | Delta.io',
      description:
        'Consultoria para prefeituras e câmaras adequarem o portal da transparência aos critérios do Programa Nacional de Transparência Pública (PNTP).',
    },
  },
  {
    path: '/servicos',
    name: 'site-servicos',
    component: () => import('./pages/ServicosPage.vue'),
    meta: {
      title: 'Serviços: sites, sistemas e transparência pública | Delta.io',
      description:
        'Sites, sistemas e ferramentas de transparência para empresas, prefeituras e câmaras. Busque pelo nome ou filtre por público.',
    },
  },
  {
    path: '/sobre',
    name: 'site-sobre',
    component: () => import('./pages/SobrePage.vue'),
    meta: {
      title: 'Sobre a Delta.io: tecnologia para o setor público e privado',
      description:
        'A Delta.io cria sistemas, sites e ferramentas de transparência para o setor público e privado, com sedes em Serra Talhada, Teresina e Araripina.',
    },
  },
  {
    path: '/ouvidoria',
    name: 'site-ouvidoria',
    component: () => import('./pages/OuvidoriaPage.vue'),
    meta: {
      title: 'Ouvidoria municipal | Delta.io',
      description:
        'Ouvidoria on-line para prefeituras, câmaras e empresas: receba manifestações, responda dentro do prazo e acompanhe tudo em relatórios.',
    },
  },
  {
    path: '/e-sic',
    name: 'site-esic',
    component: () => import('./pages/ESicPage.vue'),
    meta: {
      title: 'e-SIC: Serviço de Informação ao Cidadão | Delta.io',
      description:
        'e-SIC para prefeituras e câmaras: o cidadão pede informações públicas conforme a Lei de Acesso à Informação, com prazos e protocolo.',
    },
  },
  {
    path: '/portal-da-transparencia',
    name: 'site-portaltransparencia',
    component: () => import('./pages/PortalTransparenciaPage.vue'),
    meta: {
      title: 'Portal da Transparência | Delta.io',
      description:
        'Portal da Transparência para prefeituras e câmaras publicarem receitas, despesas, contratos, licitações e servidores, alinhado ao PNTP.',
    },
  },
  {
    path: '/diario-oficial',
    name: 'site-diariooficial',
    component: () => import('./pages/DiarioOficialPage.vue'),
    meta: {
      title: 'Diário Oficial eletrônico | Delta.io',
      description:
        'Diário Oficial eletrônico para publicar leis, decretos, portarias, editais e licitações do município, com edições organizadas e busca simples.',
    },
  },
  {
    path: '/carta-de-servicos',
    name: 'site-cartaservicos',
    component: () => import('./pages/CartaServicosPage.vue'),
    meta: {
      title: 'Carta de Serviços ao Usuário | Delta.io',
      description:
        'Todos os serviços ao cidadão em um só lugar: o que é cada serviço, quem pode pedir, documentos necessários, prazos, onde e como solicitar.',
    },
  },
  {
    path: '/solucoes-personalizadas',
    name: 'site-solucoespublico',
    component: () => import('./pages/SolucoesPublicoPage.vue'),
    meta: {
      title: 'Soluções personalizadas para o setor público | Delta.io',
      description:
        'Sistemas sob medida para processos internos da prefeitura ou da câmara, integrações entre sistemas e ferramentas para desafios específicos da gestão pública.',
    },
  },
  {
    path: '/sites-institucionais',
    name: 'site-sitesinstitucionais',
    component: () => import('./pages/SitesInstitucionaisPage.vue'),
    meta: {
      title: 'Criação de sites institucionais | Delta.io',
      description:
        'O site da sua empresa com a sua identidade: rápido, bonito no celular e pensado para ser encontrado no Google e levar o cliente até você.',
    },
  },
  {
    path: '/lojas-virtuais',
    name: 'site-lojasvirtuais',
    component: () => import('./pages/LojasVirtuaisPage.vue'),
    meta: {
      title: 'Criação de lojas virtuais | Delta.io',
      description:
        'Sua loja aberta 24 horas: catálogo, carrinho, pagamento e entrega organizados para vender pela internet.',
    },
  },
  {
    path: '/landing-pages',
    name: 'site-landingpages',
    component: () => import('./pages/LandingPagesPage.vue'),
    meta: {
      title: 'Landing pages para campanhas | Delta.io',
      description:
        'Páginas focadas em uma oferta ou campanha, feitas para transformar visitantes em contatos e clientes.',
    },
  },
  {
    path: '/sistemas-web',
    name: 'site-sistemasweb',
    component: () => import('./pages/SistemasWebPage.vue'),
    meta: {
      title: 'Sistemas web sob medida | Delta.io',
      description:
        'Sistemas e aplicações feitos para o dia a dia da sua equipe, do levantamento de requisitos à entrega em produção.',
    },
  },
  {
    path: '/automacao-e-integracoes',
    name: 'site-automacao',
    component: () => import('./pages/AutomacaoPage.vue'),
    meta: {
      title: 'Automação e integrações | Delta.io',
      description:
        'Menos tarefas manuais e sistemas conversando entre si, sem retrabalho nem dados digitados duas vezes.',
    },
  },
  {
    path: '/hospedagem-e-manutencao',
    name: 'site-hospedagem',
    component: () => import('./pages/HospedagemPage.vue'),
    meta: {
      title: 'Hospedagem e manutenção de sites | Delta.io',
      description:
        'Cuidamos do seu site depois de pronto: hospedagem, atualizações, backups e ajustes quando você precisar.',
    },
  },
  {
    path: '/blog',
    name: 'site-blog',
    component: () => import('./pages/BlogPage.vue'),
    meta: {
      title: 'Blog: transparência pública, sites e sistemas | Delta.io',
      description:
        'Artigos da Delta.io sobre transparência pública, ouvidoria, e-SIC, sites e sistemas, em linguagem simples, para prefeituras, câmaras e empresas.',
      noindex: !temBlog,
    },
  },
  {
    path: '/politica-de-privacidade',
    name: 'site-politicaprivacidade',
    component: () => import('./pages/PoliticaPrivacidadePage.vue'),
    meta: {
      title: 'Política de privacidade | Delta.io',
      description:
        'Como a Delta.io coleta, usa, compartilha e protege dados pessoais no site, conforme a LGPD, e como exercer seus direitos.',
    },
  },
  {
    path: '/mapa-do-site',
    name: 'site-mapadosite',
    component: () => import('./pages/MapaDoSitePage.vue'),
    meta: {
      title: 'Mapa do site | Delta.io',
      description:
        'Todas as páginas do site da Delta.io: serviços para prefeituras, câmaras e empresas.',
    },
  },
  {
    path: '/acessibilidade',
    name: 'site-acessibilidade',
    component: () => import('./pages/AcessibilidadePage.vue'),
    meta: {
      title: 'Acessibilidade | Delta.io',
      description:
        'Compromisso da Delta.io com a acessibilidade digital: recursos do site, atalhos de navegação e como relatar dificuldades.',
    },
  },
  {
    path: '/termos-de-uso',
    name: 'site-termosdeuso',
    component: () => import('./pages/TermosDeUsoPage.vue'),
    meta: {
      title: 'Termos de uso | Delta.io',
      description:
        'Regras de uso do site da Delta.io: uso permitido, propostas, propriedade intelectual, responsabilidade e legislação aplicável.',
    },
  },
  {
    path: '/lgpd',
    name: 'site-lgpd',
    component: () => import('./pages/LgpdPage.vue'),
    meta: {
      title: 'LGPD na Delta.io | Proteção de dados pessoais',
      description:
        'O que é a LGPD, como a Delta.io protege os dados pessoais e como exercer seus direitos de acesso, correção e exclusão.',
    },
  },
]
