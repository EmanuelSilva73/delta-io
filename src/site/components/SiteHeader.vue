<script setup>
// Gerado a partir do design "Header" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import { hasAnySocial, hasSocial, socialLink } from '../contact'
import SiteLogo from './SiteLogo.vue'
import { alternarContraste, aumentarFonte, contraste, diminuirFonte, fonteNormal } from '../a11y'

const props = defineProps({
  accent: { type: null, default: undefined },
  caju: { type: null, default: undefined },
  home: { type: null, default: undefined },
})

class Component extends DCLogic {
  state = { menuOpen: false, q: '', busca: false }
  renderVals() {
    const ALL = [
      {
        title: 'Ouvidoria',
        href: '/ouvidoria',
        cat: 'Transparência e atendimento',
        aud: ['pub', 'emp'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Canal para registrar solicitações, elogios, sugestões, reclamações e denúncias, com protocolo, prazos e acompanhamento do ouvidor.',
        icon: 'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
      },
      {
        title: 'e-SIC',
        href: '/e-sic',
        cat: 'Transparência e atendimento',
        aud: ['pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Pedidos de acesso à informação conforme a Lei de Acesso à Informação, do protocolo à resposta, com relatórios.',
        icon: 'M6 3h9l4 4v14H6z M14 3v5h5 M9.5 13a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .7-1 1.2 M12 19h.01',
      },
      {
        title: 'Portal da Transparência',
        href: '/portal-da-transparencia',
        cat: 'Transparência e atendimento',
        aud: ['pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Receitas, despesas, contratos, licitações e servidores publicados de forma clara e pesquisável.',
        icon: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
      },
      {
        title: 'Diário Oficial eletrônico',
        href: '/diario-oficial',
        cat: 'Transparência e atendimento',
        aud: ['pub'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Publicação eletrônica dos atos oficiais com busca por data, tipo e número da edição.',
        icon: 'M5 4h12v16H6a2 2 0 0 1-2-2V5 M17 8h3v10a2 2 0 0 1-2 2 M8 8h5 M8 12h5 M8 16h3',
      },
      {
        title: 'Carta de Serviços',
        href: '/carta-de-servicos',
        cat: 'Transparência e atendimento',
        aud: ['pub'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Todos os serviços ao cidadão em um só lugar, no celular, no tablet e em totens, como pede a Lei nº 13.460/2017.',
        icon: 'M8 4h8v3H8z M6 5H5v16h14V5h-1 M8 11h8 M8 15h8 M8 19h5',
      },
      {
        title: 'Consultoria PNTP',
        href: '/consultoria-pntp',
        cat: 'Consultoria',
        aud: ['pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Diagnóstico, plano de adequação, capacitação e acompanhamento rumo ao Selo de Transparência.',
        icon: 'M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9z',
      },
      {
        title: 'Soluções personalizadas',
        href: '/solucoes-personalizadas',
        cat: 'Sistemas e tecnologia',
        aud: ['pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Sistemas sob medida para processos internos, integrações e desafios específicos da gestão pública.',
        icon: 'M4 7h10 M18 7h2 M4 17h4 M12 17h8 M16 5v4 M10 15v4',
      },
      {
        title: 'Sites institucionais',
        href: '/sites-institucionais',
        cat: 'Presença digital',
        aud: ['emp', 'pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Site com a sua identidade: rápido, bonito no celular e pensado para ser encontrado nas buscas.',
        icon: 'M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01',
      },
      {
        title: 'Lojas virtuais',
        href: '/lojas-virtuais',
        cat: 'Presença digital',
        aud: ['emp'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Sua loja aberta 24 horas: catálogo, carrinho, pagamento e entrega para vender pela internet.',
        icon: 'M3 4h2l2.4 11h11L21 7H6.2 M9 20h.01 M18 20h.01',
      },
      {
        title: 'Landing pages para campanhas',
        href: '/landing-pages',
        cat: 'Presença digital',
        aud: ['emp'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Páginas focadas em uma oferta ou campanha, feitas para transformar visitantes em contatos e clientes.',
        icon: 'M4 4h16v16H4z M8 8h8 M8 12h5 M8 16h3 M15 15l3 3',
      },
      {
        title: 'Sistemas web sob medida',
        href: '/sistemas-web',
        cat: 'Sistemas e tecnologia',
        aud: ['emp'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Sistemas e aplicações para a rotina da sua equipe, do levantamento de requisitos à entrega em produção.',
        icon: 'M8 8l-4 4 4 4 M16 8l4 4-4 4 M13 5l-2 14',
      },
      {
        title: 'Automação e integrações',
        href: '/automacao-e-integracoes',
        cat: 'Sistemas e tecnologia',
        aud: ['emp', 'pub'],
        bg: '#E6EDFF',
        fg: '#1D4ED8',
        text: 'Menos tarefas manuais e sistemas conversando entre si, sem retrabalho nem dados digitados duas vezes.',
        icon: 'M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4',
      },
      {
        title: 'Hospedagem e manutenção',
        href: '/hospedagem-e-manutencao',
        cat: 'Sistemas e tecnologia',
        aud: ['emp', 'pub'],
        bg: '#FFEBD9',
        fg: '#B4530F',
        text: 'Hospedagem, atualizações, backups e ajustes depois que o site fica pronto.',
        icon: 'M4 5h16v6H4z M4 13h16v6H4z M8 8h.01 M8 16h.01 M12 8h4 M12 16h4',
      },
    ]
    const norm = (v) =>
      String(v || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
    const q = norm(this.state.q).trim()
    const res = q
      ? ALL.filter((s) => norm(s.title + ' ' + s.text + ' ' + s.cat).includes(q))
          .slice(0, 6)
          .map((s) => ({
            title: s.title,
            href: s.href,
            quem: s.aud
              .map((x) => (x === 'emp' ? 'Empresas' : 'Prefeituras e Câmaras'))
              .join(' · '),
          }))
      : []
    const home = this.props.home ?? true
    const h = (a) => (home ? a : '/' + a)
    return {
      accent: this.props.accent ?? '#1D4ED8',
      caju: this.props.caju ?? '#F59E4A',
      hInicio: h('#inicio'),
      hSobre: '/sobre',
      hServicos: '/servicos',
      hPara: h('#para-quem'),
      hContato: h('#contato'),
      hTransp: home ? '#transparencia' : '/consultoria-pntp',
      onCookies: this.props.onCookies ?? (() => {}),
      menuOpen: this.state.menuOpen ? 'true' : 'false',
      menuIcon: this.state.menuOpen ? 'M6 6l12 12 M18 6 6 18' : 'M4 7h16 M4 12h16 M4 17h16',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      onSearch: (e) => this.setState({ q: e.target.value }),
      buscaAberta: this.state.busca,
      buscaFechada: !this.state.busca,
      abrirBusca: () => {
        this.setState({ busca: true })
        setTimeout(() => {
          const i = document.getElementById('busca-topo')
          if (i) i.focus()
        }, 60)
      },
      fecharBuscaVazia: (e) => {
        if (!e.target.value) setTimeout(() => this.setState({ busca: false, q: '' }), 150)
      },
      temBusca: !!q,
      resultados: res,
      semResultado: !!q && res.length === 0,
    }
  }
}

const v = useDCLogic(Component, props)
</script>

<template>
  <header
    style="
      font-family: Inter, system-ui, sans-serif;
      color: #0f1b2d;
      position: relative;
      z-index: 10;
      background: #ffffff;
      box-shadow: 0 6px 20px -12px rgba(15, 27, 45, 0.18);
    "
  >
    <div class="dl-top" style="background: #f1f5f9; border-bottom: 1px solid #e3e8f0">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 6px 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 6px 24px;
        "
      >
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px">
          <div
            role="group"
            aria-label="Recursos de acessibilidade"
            class="dl-a11y-bar"
            style="display: flex; align-items: center; gap: 4px"
          >
            <a
              class="hv-nav"
              href="/acessibilidade"
              style="
                font-size: 13px;
                font-weight: 600;
                color: #1d4ed8;
                text-decoration: none;
                margin-right: 4px;
              "
              >Acessibilidade</a
            >
            <button
              type="button"
              class="hv-soft"
              @click="diminuirFonte"
              aria-label="Diminuir o tamanho do texto"
              title="Diminuir texto"
              style="
                min-width: 32px;
                height: 28px;
                padding: 0 6px;
                border-radius: 6px;
                border: 1px solid #d5dce6;
                background: #fff;
                color: #0f1b2d;
                font:
                  700 12px Inter,
                  system-ui,
                  sans-serif;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
              "
            >
              A−
            </button>
            <button
              type="button"
              class="hv-soft"
              @click="fonteNormal"
              aria-label="Tamanho normal do texto"
              title="Texto normal"
              style="
                min-width: 32px;
                height: 28px;
                padding: 0 6px;
                border-radius: 6px;
                border: 1px solid #d5dce6;
                background: #fff;
                color: #0f1b2d;
                font:
                  700 12px Inter,
                  system-ui,
                  sans-serif;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
              "
            >
              A
            </button>
            <button
              type="button"
              class="hv-soft"
              @click="aumentarFonte"
              aria-label="Aumentar o tamanho do texto"
              title="Aumentar texto"
              style="
                min-width: 32px;
                height: 28px;
                padding: 0 6px;
                border-radius: 6px;
                border: 1px solid #d5dce6;
                background: #fff;
                color: #0f1b2d;
                font:
                  700 12px Inter,
                  system-ui,
                  sans-serif;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
              "
            >
              A+
            </button>
            <button
              type="button"
              class="hv-soft"
              @click="alternarContraste"
              :aria-pressed="contraste ? 'true' : 'false'"
              aria-label="Alto contraste"
              title="Alto contraste"
              style="
                min-width: 32px;
                height: 28px;
                padding: 0 6px;
                border-radius: 6px;
                border: 1px solid #d5dce6;
                background: #fff;
                color: #0f1b2d;
                font:
                  700 12px Inter,
                  system-ui,
                  sans-serif;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
              "
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z"></path>
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"></path></svg
              ><span class="dl-top-txt">Contraste</span>
            </button>
          </div>
          <span class="dl-top-txt" style="font-size: 13px; color: #475569"
            >Atendimento: segunda a sexta, das 8h às 18h</span
          >
        </div>
        <div style="display: flex; align-items: center; gap: 6px">
          <span
            v-if="hasAnySocial()"
            class="dl-top-txt"
            style="font-size: 13px; color: #475569; margin-right: 6px"
            >Siga a Delta.io</span
          >
          <a
            class="hv-nav"
            v-if="hasSocial('Instagram')"
            v-bind="socialLink('Instagram')"
            aria-label="Instagram"
            style="
              width: 32px;
              height: 32px;
              border-radius: 8px;
              color: #334155;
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
              <path
                d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M17.5 6.5h.01"
              ></path></svg></a
          ><a
            class="hv-nav"
            v-if="hasSocial('Facebook')"
            v-bind="socialLink('Facebook')"
            aria-label="Facebook"
            style="
              width: 32px;
              height: 32px;
              border-radius: 8px;
              color: #334155;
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
              <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"></path></svg></a
          ><a
            class="hv-nav"
            v-if="hasSocial('LinkedIn')"
            v-bind="socialLink('LinkedIn')"
            aria-label="LinkedIn"
            style="
              width: 32px;
              height: 32px;
              border-radius: 8px;
              color: #334155;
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
              <path
                d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M8 10v7 M8 7v.01 M12 17v-7 M12 13a3 3 0 0 1 6 0v4"
              ></path></svg></a
          ><a
            class="hv-nav"
            v-if="hasSocial('YouTube')"
            v-bind="socialLink('YouTube')"
            aria-label="YouTube"
            style="
              width: 32px;
              height: 32px;
              border-radius: 8px;
              color: #334155;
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
              <path
                d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M10 9l5 3-5 3z"
              ></path></svg></a
          ><a
            class="hv-nav"
            v-if="hasSocial('WhatsApp')"
            v-bind="socialLink('WhatsApp')"
            aria-label="WhatsApp"
            style="
              width: 32px;
              height: 32px;
              border-radius: 8px;
              color: #334155;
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
              <path
                d="M4 20l1.3-3.9A8 8 0 1 1 8 19z M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"
              ></path></svg
          ></a>
        </div>
      </div>
    </div>
    <div
      class="dl-main"
      style="
        max-width: 1200px;
        margin: 0 auto;
        padding: 18px 32px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      "
    >
      <a
        :href="v.hInicio"
        aria-label="Delta.io — página inicial"
        style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #0f1b2d"
      >
        <SiteLogo variant="light" :size="40" />
      </a>
      <button
        type="button"
        class="dl-menu-btn"
        aria-label="Abrir menu"
        :aria-expanded="v.menuOpen"
        @click="v.toggleMenu"
        style="
          display: none;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          border: 1px solid #d5dce6;
          background: #fff;
          color: #0f1b2d;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        "
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path :d="v.menuIcon"></path>
        </svg>
      </button>
      <nav
        aria-label="Menu principal"
        class="dl-nav"
        :data-open="v.menuOpen"
        style="
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 28px;
          font-size: 15px;
          font-weight: 500;
        "
      >
        <a class="hv-nav" :href="v.hSobre" style="color: #334155; text-decoration: none">Sobre</a>
        <a class="hv-nav" :href="v.hServicos" style="color: #334155; text-decoration: none"
          >Serviços</a
        >
        <a class="hv-nav" :href="v.hTransp" style="color: #334155; text-decoration: none"
          >Transparência pública</a
        >
        <a class="hv-nav" :href="v.hPara" style="color: #334155; text-decoration: none"
          >Para quem</a
        >
        <div
          role="search"
          class="dl-busca"
          style="position: relative; display: flex; align-items: center"
        >
          <template v-if="v.buscaFechada"
            ><button
              type="button"
              class="hv-nav"
              aria-label="Buscar no site"
              @click="v.abrirBusca"
              style="
                width: 40px;
                height: 40px;
                border-radius: 10px;
                border: 0;
                background: transparent;
                color: #334155;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
              "
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14z M20 20l-4-4"></path>
              </svg></button
          ></template>
          <template v-if="v.buscaAberta">
            <div style="position: relative; width: 230px; max-width: 100%">
              <label
                for="busca-topo"
                style="
                  position: absolute;
                  width: 1px;
                  height: 1px;
                  overflow: hidden;
                  clip: rect(0 0 0 0);
                "
                >Buscar no site</label
              >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#64748B"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
                style="
                  position: absolute;
                  left: 12px;
                  top: 50%;
                  transform: translateY(-50%);
                  pointer-events: none;
                "
              >
                <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14z M20 20l-4-4"></path>
              </svg>
              <input
                id="busca-topo"
                type="search"
                @input="v.onSearch"
                placeholder="Buscar serviços…"
                autofocus
                autocomplete="off"
                @blur="v.fecharBuscaVazia"
                style="
                  width: 100%;
                  box-sizing: border-box;
                  min-height: 40px;
                  padding: 0 12px 0 38px;
                  border: 1px solid #e3e8f0;
                  border-radius: 999px;
                  font:
                    400 14px Inter,
                    system-ui,
                    sans-serif;
                  color: #0f1b2d;
                  background: #f8fafc;
                "
              />
              <template v-if="v.temBusca">
                <div
                  style="
                    position: absolute;
                    top: calc(100% + 6px);
                    right: 0;
                    width: 300px;
                    max-width: 86vw;
                    z-index: 50;
                    background: #fff;
                    border: 1px solid #e3e8f0;
                    border-radius: 12px;
                    box-shadow: 0 24px 48px -20px rgba(15, 27, 45, 0.35);
                    padding: 6px;
                    display: flex;
                    flex-direction: column;
                  "
                >
                  <template v-for="(r, rIndex) in v.resultados" :key="rIndex">
                    <a
                      class="hv-soft"
                      :href="r.href"
                      style="
                        display: flex;
                        flex-direction: column;
                        gap: 2px;
                        padding: 10px 12px;
                        border-radius: 8px;
                        border: 1px solid transparent;
                        text-decoration: none;
                        color: #0f1b2d;
                      "
                      ><span style="font-size: 14px; font-weight: 600">{{ r.title }}</span
                      ><span style="font-size: 12px; color: #64748b">{{ r.quem }}</span></a
                    >
                  </template>
                  <template v-if="v.semResultado"
                    ><p style="margin: 0; padding: 10px 12px; font-size: 14px; color: #475569">
                      Nenhum serviço com esse nome.
                    </p></template
                  >
                  <a
                    href="/servicos"
                    style="
                      margin-top: 4px;
                      padding: 10px 12px;
                      border-top: 1px solid #e3e8f0;
                      font-size: 13px;
                      font-weight: 600;
                      color: #1d4ed8;
                      text-decoration: none;
                    "
                    >Ver todos os serviços →</a
                  >
                </div>
              </template>
            </div>
          </template>
        </div>
        <a
          class="hv-primary"
          :href="v.hContato"
          :style="`color: #fff; background: ${v.accent}; padding: 12px 20px; border-radius: 10px; text-decoration: none`"
          >Fale conosco</a
        >
      </nav>
    </div>
  </header>
</template>
