// Páginas do site público (geradas a partir do design). Título e descrição para SEO.
import HomePage from './pages/HomePage.vue'
export const siteRoutes = [
  {
    path: '/',
    name: 'site-home',
    component: HomePage,
    meta: {
      title: 'Delta.io | Sites, Portal da Transparência e Consultoria PNTP',
      description:
        'Criamos sites institucionais para empresas, prefeituras e câmaras, e entregamos as ferramentas de transparência que a gestão pública precisa: Ouvidoria,…',
    },
  },
  {
    path: '/consultoria-pntp',
    name: 'site-consultoria',
    component: () => import('./pages/ConsultoriaPage.vue'),
    meta: {
      title: 'Consultoria PNTP para Prefeituras e Câmaras | Delta.io',
      description:
        'Ajudamos prefeituras e câmaras municipais a adequar o portal da transparência aos critérios do Programa Nacional de Transparência Pública (PNTP), coordenado…',
    },
  },
  {
    path: '/servicos',
    name: 'site-servicos',
    component: () => import('./pages/ServicosPage.vue'),
    meta: {
      title: 'Serviços: sites, sistemas e transparência pública | Delta.io',
      description:
        'Sites, sistemas e ferramentas de transparência para empresas, prefeituras e câmaras municipais. Busque pelo nome ou filtre por público para encontrar o…',
    },
  },
  {
    path: '/sobre',
    name: 'site-sobre',
    component: () => import('./pages/SobrePage.vue'),
    meta: {
      title: 'Sobre a Delta.io: tecnologia para o setor público e privado',
      description:
        'A Delta.io é uma empresa de tecnologia que cria soluções inovadoras para o setor público e privado: sistemas, sites e ferramentas de transparência para…',
    },
  },
  {
    path: '/ouvidoria',
    name: 'site-ouvidoria',
    component: () => import('./pages/OuvidoriaPage.vue'),
    meta: {
      title: 'Ouvidoria municipal | Delta.io',
      description:
        'A ouvidoria é o canal de atendimento ao cidadão. Por ela, prefeituras, câmaras e também empresas privadas se comunicam diretamente com as pessoas: recebem…',
    },
  },
  {
    path: '/e-sic',
    name: 'site-esic',
    component: () => import('./pages/ESicPage.vue'),
    meta: {
      title: 'e-SIC: Serviço de Informação ao Cidadão | Delta.io',
      description:
        'O e-SIC é o canal para o cidadão pedir informações públicas à prefeitura ou à câmara, conforme a Lei de Acesso à Informação. Diferente da ouvidoria, ele é…',
    },
  },
  {
    path: '/portal-da-transparencia',
    name: 'site-portaltransparencia',
    component: () => import('./pages/PortalTransparenciaPage.vue'),
    meta: {
      title: 'Portal da Transparência | Delta.io',
      description:
        'Um portal completo para a prefeitura ou a câmara publicar receitas, despesas, contratos, licitações, servidores e as demais informações exigidas, de forma…',
    },
  },
  {
    path: '/diario-oficial',
    name: 'site-diariooficial',
    component: () => import('./pages/DiarioOficialPage.vue'),
    meta: {
      title: 'Diário Oficial eletrônico | Delta.io',
      description:
        'Publicação eletrônica dos atos oficiais do município, como leis, decretos, portarias, editais e licitações, com edições organizadas e busca simples para o…',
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
