<script setup>
// Gerado a partir do design "Footer" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import { contactValue, socialLink } from '../contact'

const props = defineProps({
  accent: { type: null, default: undefined },
  caju: { type: null, default: undefined },
  home: { type: null, default: undefined },
  onCookies: { type: null, default: undefined },
})

class Component extends DCLogic {
  renderVals() {
    const home = this.props.home ?? true
    const h = (a) => (home ? a : '/' + a)
    return {
      accent: this.props.accent ?? '#1D4ED8',
      caju: this.props.caju ?? '#F59E4A',
      hInicio: h('#inicio'),
      hSobre: '/sobre',
      hServicos: h('#servicos'),
      hPara: h('#para-quem'),
      hContato: h('#contato'),
      hTransp: home ? '#transparencia' : '/consultoria-pntp',
      onCookies: this.props.onCookies ?? (() => {}),
    }
  }
}

const v = useDCLogic(Component, props)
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
      <div
        style="
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
          gap: 40px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 16px">
          <span
            style="
              font-family: 'Space Grotesk', sans-serif;
              font-weight: 700;
              font-size: 22px;
              color: #fff;
            "
            >Delta<span :style="`color: ${v.caju}`">.io</span></span
          >
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #cbd5e1; max-width: 280px">
            Sites institucionais, Portal da Transparência, Ouvidoria, e-SIC, Diário Oficial e
            consultoria PNTP para empresas, prefeituras e câmaras.
          </p>
          <div style="display: flex; gap: 8px">
            <a
              class="hv-dark"
              v-bind="socialLink('Instagram')"
              aria-label="Instagram"
              style="
                width: 44px;
                height: 44px;
                border-radius: 12px;
                border: 1px solid #243247;
                color: #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
              "
              ><svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M17.5 6.5h.01"
                ></path></svg
            ></a>
            <a
              class="hv-dark"
              v-bind="socialLink('LinkedIn')"
              aria-label="LinkedIn"
              style="
                width: 44px;
                height: 44px;
                border-radius: 12px;
                border: 1px solid #243247;
                color: #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
              "
              ><svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M8 10v7 M8 7v.01 M12 17v-7 M12 13a3 3 0 0 1 6 0v4"
                ></path></svg
            ></a>
            <a
              class="hv-dark"
              v-bind="socialLink('WhatsApp')"
              aria-label="WhatsApp"
              style="
                width: 44px;
                height: 44px;
                border-radius: 12px;
                border: 1px solid #243247;
                color: #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
              "
              ><svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 20l1.3-3.9A8 8 0 1 1 8 19z M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"
                ></path></svg
            ></a>
            <a
              class="hv-dark"
              v-bind="socialLink('YouTube')"
              aria-label="YouTube"
              style="
                width: 44px;
                height: 44px;
                border-radius: 12px;
                border: 1px solid #243247;
                color: #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
              "
              ><svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M10 9l5 3-5 3z"
                ></path></svg
            ></a>
          </div>
        </div>
        <nav aria-label="Mapa do site" style="display: flex; flex-direction: column; gap: 8px">
          <h3
            style="
              margin: 0;
              font-family: 'Space Grotesk', sans-serif;
              font-size: 15px;
              font-weight: 600;
              color: #fff;
              padding-bottom: 6px;
            "
          >
            Mapa do site
          </h3>
          <a
            class="hv-flink"
            :href="v.hInicio"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Início</a
          >
          <a
            class="hv-flink"
            :href="v.hSobre"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Sobre a Delta.io</a
          >
          <a
            class="hv-flink"
            href="/servicos"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Todos os serviços</a
          >
          <a
            class="hv-flink"
            href="/consultoria-pntp"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Consultoria PNTP</a
          >
          <a
            class="hv-flink"
            :href="v.hPara"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Para quem fazemos</a
          >
          <a
            class="hv-flink"
            :href="v.hContato"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Contato</a
          >
        </nav>
        <nav aria-label="Privacidade" style="display: flex; flex-direction: column; gap: 8px">
          <h3
            style="
              margin: 0;
              font-family: 'Space Grotesk', sans-serif;
              font-size: 15px;
              font-weight: 600;
              color: #fff;
              padding-bottom: 6px;
            "
          >
            Privacidade
          </h3>
          <a
            class="hv-flink"
            href="#"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Política de privacidade</a
          >
          <a
            class="hv-flink"
            href="#"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Política de cookies</a
          >
          <a
            class="hv-flink"
            href="#"
            style="color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 4px 0"
            >Termos de uso</a
          >
          <button
            class="hv-flink"
            type="button"
            @click="v.onCookies"
            style="
              color: #cbd5e1;
              text-decoration: none;
              font-size: 14px;
              padding: 4px 0;
              background: none;
              border: 0;
              text-align: left;
              cursor: pointer;
              font-family: inherit;
            "
          >
            Preferências de cookies
          </button>
        </nav>
        <address
          style="
            font-style: normal;
            display: flex;
            flex-direction: column;
            gap: 10px;
            font-size: 14px;
            line-height: 1.55;
            color: #cbd5e1;
          "
        >
          <h3
            style="
              margin: 0;
              font-family: 'Space Grotesk', sans-serif;
              font-size: 15px;
              font-weight: 600;
              color: #fff;
              padding-bottom: 4px;
            "
          >
            Contato
          </h3>
          <span v-if="contactValue('endereco')">{{ contactValue('endereco') }}</span
          ><span v-else>[ENDEREÇO COMPLETO]<br />[CIDADE / UF] · CEP [00000-000]</span>
          <span>{{ contactValue('email', '[contato@deltaio.com.br]') }}</span>
          <span>{{ contactValue('whatsapp', '[(00) 00000-0000]') }}</span>
          <span>CNPJ [00.000.000/0000-00]</span>
        </address>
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
        <span>Delta.io · deltaio.com.br · CNPJ [00.000.000/0000-00]</span>
      </div>
    </div>
  </footer>
</template>
