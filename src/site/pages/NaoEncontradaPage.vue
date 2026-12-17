<script setup>
// Página 404: endereço que não existe no site. O servidor responde com status 404
// (dist/404.html, ver scripts/prerender.mjs e wrangler.jsonc).
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import cajuina from '../../assets/cajuina/modelos/cajuina-pensando.svg'

const atalhos = [
  { href: '/', nome: 'Página inicial' },
  { href: '/servicos', nome: 'Todos os serviços' },
  { href: '/consultoria-pntp', nome: 'Consultoria PNTP' },
  { href: '/mapa-do-site', nome: 'Mapa do site' },
]
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <section style="background: #0f1b2d; color: #ffffff">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 40px;
        "
      >
        <img
          :src="cajuina"
          alt="Cajuína, mascote da Delta.io, pensativa"
          width="180"
          height="180"
        />
        <div style="flex: 1 1 360px; display: flex; flex-direction: column; gap: 16px">
          <p
            style="
              margin: 0;
              font:
                600 13px 'JetBrains Mono',
                monospace;
              letter-spacing: 0.08em;
              color: #01b8e0;
            "
          >
            ERRO 404
          </p>
          <h1
            style="
              margin: 0;
              font:
                700 40px/1.15 'Space Grotesk',
                Inter,
                sans-serif;
            "
          >
            Página não encontrada
          </h1>
          <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #cbd5e1">
            O endereço pode ter mudado ou não existe mais. Use um dos atalhos abaixo ou fale com a
            gente.
          </p>
          <ul
            style="
              margin: 8px 0 0;
              padding: 0;
              list-style: none;
              display: flex;
              flex-wrap: wrap;
              gap: 12px;
            "
          >
            <li v-for="a in atalhos" :key="a.href">
              <a
                :href="a.href"
                style="
                  display: inline-block;
                  padding: 10px 18px;
                  border-radius: 10px;
                  border: 1px solid #334155;
                  color: #ffffff;
                  text-decoration: none;
                  font-weight: 600;
                "
                >{{ a.nome }}</a
              >
            </li>
          </ul>
        </div>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
