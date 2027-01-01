<script setup>
// Mapa do site: todas as páginas públicas, agrupadas.
import { temBlog } from '../blog'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

const grupos = [
  {
    titulo: 'Institucional',
    links: [
      { href: '/', nome: 'Início' },
      { href: '/sobre', nome: 'Sobre a Delta.io' },
      { href: '/servicos', nome: 'Todos os serviços' },
      ...(temBlog ? [{ href: '/blog', nome: 'Blog' }] : []),
      { href: '/#contato', nome: 'Contato' },
    ],
  },
  {
    titulo: 'Prefeituras e Câmaras',
    links: [
      { href: '/consultoria-pntp', nome: 'Consultoria PNTP' },
      { href: '/ouvidoria', nome: 'Ouvidoria' },
      { href: '/e-sic', nome: 'e-SIC' },
      { href: '/portal-da-transparencia', nome: 'Portal da Transparência' },
      { href: '/diario-oficial', nome: 'Diário Oficial eletrônico' },
      { href: '/carta-de-servicos', nome: 'Carta de Serviços' },
      { href: '/solucoes-personalizadas', nome: 'Soluções personalizadas' },
    ],
  },
  {
    titulo: 'Empresas',
    links: [
      { href: '/sites-institucionais', nome: 'Sites institucionais' },
      { href: '/lojas-virtuais', nome: 'Lojas virtuais' },
      { href: '/landing-pages', nome: 'Landing pages para campanhas' },
      { href: '/sistemas-web', nome: 'Sistemas web sob medida' },
      { href: '/automacao-e-integracoes', nome: 'Automação e integrações' },
      { href: '/hospedagem-e-manutencao', nome: 'Hospedagem e manutenção' },
    ],
  },
  {
    titulo: 'Acessibilidade e privacidade',
    links: [
      { href: '/acessibilidade', nome: 'Acessibilidade' },
      { href: '/politica-de-privacidade', nome: 'Política de privacidade' },
      { href: '/termos-de-uso', nome: 'Termos de uso' },
      { href: '/lgpd', nome: 'LGPD' },
      { href: '/mapa-do-site', nome: 'Mapa do site' },
    ],
  },
]
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <section style="position: relative; z-index: 1; background: #0f1b2d; color: #ffffff">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 32px 64px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        "
      >
        <nav aria-label="Você está em" style="font-size: 14px; color: #94a3b8">
          <ol
            style="
              margin: 0;
              padding: 0;
              list-style: none;
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
              align-items: center;
            "
          >
            <li>
              <a class="hv-nav" href="/" style="color: #cbd5e1; text-decoration: none">Início</a>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style="color: #ffffff; font-weight: 600">Mapa do site</li>
          </ol>
        </nav>
        <h1
          style="
            margin: 0;
            font-size: 54px;
            line-height: 1.06;
            font-weight: 700;
            letter-spacing: -0.02em;
          "
        >
          Mapa do site
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Todas as páginas do site da Delta.io em um só lugar.
        </p>
      </div>
    </section>

    <section style="position: relative; z-index: 2; background: #ffffff">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 32px 96px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
          gap: 24px;
        "
      >
        <nav
          v-for="g in grupos"
          :key="g.titulo"
          :aria-label="g.titulo"
          style="
            background: #fff;
            border: 1px solid #e3e8f0;
            border-radius: 18px;
            padding: 24px;
            box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
          "
        >
          <h2 style="margin: 0 0 14px; font-size: 19px !important; font-weight: 600">
            {{ g.titulo }}
          </h2>
          <ul
            style="
              margin: 0;
              padding: 0;
              list-style: none;
              display: flex;
              flex-direction: column;
              gap: 10px;
            "
          >
            <li v-for="l in g.links" :key="l.href">
              <a
                class="hv-more"
                :href="l.href"
                style="color: #1d4ed8; text-decoration: none; font-size: 15px; font-weight: 500"
                >{{ l.nome }}</a
              >
            </li>
          </ul>
        </nav>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
