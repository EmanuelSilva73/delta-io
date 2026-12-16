<script setup>
// Rodapé do site: 4 colunas (Delta.io · Serviços e consultoria · Acessibilidade e privacidade ·
// Contato e suporte). Contatos e redes vêm de "Sobre a Delta.io" no painel (src/site/contact.js).
import { computed } from 'vue'
import { contactValue, hasSocial, socialLink, whatsappHref } from '../contact'
import SiteLogo from './SiteLogo.vue'

const props = defineProps({
  accent: { type: null, default: undefined },
  caju: { type: null, default: undefined },
  home: { type: null, default: undefined },
  onCookies: { type: null, default: undefined },
})

const home = computed(() => props.home ?? true)
const h = (ancora) => (home.value ? ancora : '/' + ancora)

const colunas = computed(() => [
  {
    titulo: 'Serviços e consultoria',
    links: [
      { nome: 'Todos os serviços', href: '/servicos' },
      { nome: 'Consultoria PNTP', href: '/consultoria-pntp' },
      { nome: 'Portal da Transparência', href: '/portal-da-transparencia' },
      { nome: 'Ouvidoria e e-SIC', href: '/ouvidoria' },
      { nome: 'Diário Oficial eletrônico', href: '/diario-oficial' },
      { nome: 'Sites institucionais', href: '/sites-institucionais' },
      { nome: 'Sistemas web sob medida', href: '/sistemas-web' },
    ],
  },
  {
    titulo: 'Acessibilidade e privacidade',
    links: [
      { nome: 'Acessibilidade', href: '/acessibilidade' },
      { nome: 'Política de privacidade', href: '/politica-de-privacidade' },
      { nome: 'Mapa do site', href: '/mapa-do-site' },
    ],
  },
])

const REDES = [
  {
    nome: 'Instagram',
    d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M17.5 6.5h.01',
  },
  { nome: 'Facebook', d: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z' },
  {
    nome: 'LinkedIn',
    d: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M8 10v7 M8 7v.01 M12 17v-7 M12 13a3 3 0 0 1 6 0v4',
  },
  {
    nome: 'YouTube',
    d: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M10 9l5 3-5 3z',
  },
  {
    nome: 'WhatsApp',
    d: 'M4 20l1.3-3.9A8 8 0 1 1 8 19z M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z',
  },
]
const redes = computed(() => REDES.filter((r) => hasSocial(r.nome)))

const linkStyle = 'color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0'
const tituloStyle =
  "margin: 0 0 6px; font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 600; color: #fff"
</script>

<template>
  <footer
    style="
      font-family: Inter, system-ui, sans-serif;
      position: relative;
      z-index: 8;
      background: #0b1422;
      color: #94a3b8;
      box-shadow: 0 -14px 32px -18px rgba(0, 0, 0, 0.5);
    "
  >
    <div
      style="
        max-width: 1200px;
        margin: 0 auto;
        padding: 64px 32px 32px;
        display: flex;
        flex-direction: column;
        gap: 48px;
      "
    >
      <div class="dl-footer-grid">
        <!-- 1. Delta.io -->
        <div style="display: flex; flex-direction: column; gap: 16px">
          <SiteLogo variant="dark" :size="40" />
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #cbd5e1">
            Empresa de tecnologia que aproxima instituições das pessoas. Sedes em Serra Talhada
            (PE), Teresina (PI) e Araripina (PE), com atendimento em todo o Brasil.
          </p>
          <nav aria-label="Delta.io" style="display: flex; flex-direction: column; gap: 4px">
            <a class="hv-flink" :href="h('#inicio')" :style="linkStyle">Início</a>
            <a class="hv-flink" href="/sobre" :style="linkStyle">Sobre a Delta.io</a>
            <a class="hv-flink" :href="h('#para-quem')" :style="linkStyle">Para quem fazemos</a>
          </nav>
          <div v-if="redes.length" style="display: flex; flex-wrap: wrap; gap: 8px">
            <a
              v-for="r in redes"
              :key="r.nome"
              class="hv-dark"
              v-bind="socialLink(r.nome)"
              :aria-label="r.nome"
              style="
                width: 40px;
                height: 40px;
                border-radius: 12px;
                border: 1px solid #243247;
                color: #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
              "
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="r.d"></path></svg
            ></a>
          </div>
        </div>

        <!-- 2. Serviços e consultoria  ·  3. Acessibilidade e privacidade -->
        <nav
          v-for="col in colunas"
          :key="col.titulo"
          :aria-label="col.titulo"
          style="display: flex; flex-direction: column; gap: 4px"
        >
          <h3 :style="tituloStyle">{{ col.titulo }}</h3>
          <a
            v-for="l in col.links"
            :key="l.href"
            class="hv-flink"
            :href="l.href"
            :style="linkStyle"
            >{{ l.nome }}</a
          >
        </nav>

        <!-- 4. Contato e suporte -->
        <div style="display: flex; flex-direction: column; gap: 8px">
          <h3 :style="tituloStyle">Contato e suporte</h3>
          <address
            style="
              font-style: normal;
              display: flex;
              flex-direction: column;
              gap: 8px;
              font-size: 14px;
              line-height: 1.55;
              color: #cbd5e1;
            "
          >
            <span v-if="contactValue('endereco')">{{ contactValue('endereco') }}</span
            ><span v-else>[ENDEREÇO COMPLETO]<br />[CIDADE / UF] · CEP [00000-000]</span>
            <span>{{ contactValue('email', '[contato@deltaio.com.br]') }}</span>
            <span>{{ contactValue('whatsapp', '[(00) 00000-0000]') }}</span>
            <span>Segunda a sexta, das 8h às 18h</span>
            <span>CNPJ [00.000.000/0000-00]</span>
          </address>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px">
            <a
              class="hv-caju"
              :href="whatsappHref('Olá! Preciso de suporte da Delta.io.')"
              target="_blank"
              rel="noopener"
              style="
                min-height: 40px;
                padding: 0 16px;
                border-radius: 10px;
                background: #f59e4a;
                color: #0f1b2d;
                font-size: 14px;
                font-weight: 700;
                text-decoration: none;
                display: flex;
                align-items: center;
              "
              >Falar com o suporte</a
            >
            <a
              class="hv-dark"
              :href="h('#contato')"
              style="
                min-height: 40px;
                padding: 0 16px;
                border-radius: 10px;
                border: 1px solid #243247;
                color: #e2e8f0;
                font-size: 14px;
                font-weight: 600;
                text-decoration: none;
                display: flex;
                align-items: center;
              "
              >Fale conosco</a
            >
          </div>
        </div>
      </div>

      <div
        style="
          border-top: 1px solid #1e293b;
          padding-top: 24px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px 24px;
          justify-content: space-between;
          font-size: 13px;
          color: #94a3b8;
        "
      >
        <span>© 2026 Delta.io. Todos os direitos reservados.</span>
        <span>Delta.io · deltaio.com.br</span>
      </div>
    </div>
  </footer>
</template>
