<script setup>
// Gerado a partir do design "Servicos" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import ContatoForm from '../components/ContatoForm.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

const props = {}

class Component extends DCLogic {
  state = { open: false, q: '', aud: 'todos' }
  componentWillUnmount() {
    clearTimeout(this.t)
  }
  renderVals() {
    const close = () => {
      clearTimeout(this.t)
      this.setState({ open: false })
    }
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
    const byText = ALL.filter((s) => !q || norm(s.title + ' ' + s.text + ' ' + s.cat).includes(q))
    const aud = this.state.aud
    const lista = byText
      .filter((s) => aud === 'todos' || s.aud.includes(aud))
      .map((s) => ({
        ...s,
        tags: s.aud.map((x) =>
          x === 'emp'
            ? { label: 'Empresas', style: 'background: #FFEBD9; color: #7A3410' }
            : { label: 'Prefeituras e Câmaras', style: 'background: #E6EDFF; color: #1E3A8A' },
        ),
      }))
    const pill =
      'display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 18px; border-radius: 999px; font: 600 15px Inter, system-ui, sans-serif; cursor: pointer; '
    const filtros = [
      ['todos', 'Todos'],
      ['emp', 'Empresas'],
      ['pub', 'Prefeituras e Câmaras'],
    ].map(([k, label]) => {
      const on = aud === k
      return {
        label,
        pressed: on ? 'true' : 'false',
        pick: () => this.setState({ aud: k }),
        count: byText.filter((s) => k === 'todos' || s.aud.includes(k)).length,
        style:
          pill +
          (on
            ? 'background: #0F1B2D; color: #fff; border: 1px solid #0F1B2D'
            : 'background: #fff; color: #0F1B2D; border: 1px solid #D5DCE6'),
        countStyle: on
          ? 'background: rgba(255,255,255,0.18); color: #fff'
          : 'background: #F1F5F9; color: #475569',
      }
    })
    const n = lista.length
    const quem =
      aud === 'emp' ? ' para empresas' : aud === 'pub' ? ' para prefeituras e câmaras' : ''
    return {
      open: this.state.open,
      openForm: () => this.setState({ open: true }),
      closeForm: close,
      onSent: () => {
        clearTimeout(this.t)
        this.t = setTimeout(close, 3500)
      },
      q: this.state.q,
      onSearch: (e) => this.setState({ q: e.target.value }),
      filtros,
      lista,
      vazio: n === 0,
      resumo:
        n === 0
          ? 'Nenhum serviço encontrado' + quem + '.'
          : (n === 1 ? '1 serviço' : n + ' serviços') +
            quem +
            (q ? ' para “' + this.state.q.trim() + '”' : '') +
            '.',
      limpar: () => this.setState({ q: '', aud: 'todos' }),
    }
  }
}

const v = useDCLogic(Component, props)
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
            <li aria-current="page" style="color: #ffffff; font-weight: 600">Serviços</li>
          </ol>
        </nav>
        <span
          style="
            align-self: flex-start;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #bfd3ff;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(191, 211, 255, 0.35);
            padding: 8px 14px;
            border-radius: 999px;
          "
          >Todos os serviços</span
        >
        <h1
          style="
            margin: 0;
            font-size: 54px;
            line-height: 1.06;
            font-weight: 700;
            letter-spacing: -0.02em;
            max-width: 1080px;
          "
        >
          Serviços de tecnologia e transparência pública
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Sites, sistemas e ferramentas de transparência para empresas, prefeituras e câmaras
          municipais. Busque pelo nome ou filtre por público para encontrar o serviço certo.
        </p>
      </div>
    </section>

    <!-- CATÁLOGO DE SERVIÇOS COM BUSCA E FILTRO -->
    <section
      id="catalogo"
      style="
        position: relative;
        z-index: 2;
        background: #ffffff;
        box-shadow: 0 -20px 44px -20px rgba(15, 27, 45, 0.3);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 32px 96px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        "
      >
        <div
          style="
            display: flex;
            flex-wrap: wrap;
            align-items: flex-end;
            justify-content: space-between;
            gap: 20px;
          "
        >
          <div
            style="flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 10px"
          >
            <label
              for="busca-servicos"
              style="
                font-size: 14px;
                font-weight: 600;
                color: #1d4ed8;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >Buscar serviço</label
            >
            <div style="position: relative">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#64748B"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
                style="
                  position: absolute;
                  left: 16px;
                  top: 50%;
                  transform: translateY(-50%);
                  pointer-events: none;
                "
              >
                <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14z M20 20l-4-4"></path>
              </svg>
              <input
                id="busca-servicos"
                type="search"
                :value="v.q"
                @input="v.onSearch"
                placeholder="Ex.: ouvidoria, loja virtual, site…"
                autocomplete="off"
                style="
                  width: 100%;
                  box-sizing: border-box;
                  min-height: 56px;
                  padding: 0 18px 0 48px;
                  border: 1px solid #cbd5e1;
                  border-radius: 14px;
                  font:
                    400 16px Inter,
                    system-ui,
                    sans-serif;
                  color: #0f1b2d;
                  background: #f8fafc;
                "
              />
            </div>
          </div>
          <div
            role="group"
            aria-label="Filtrar por público"
            style="display: flex; flex-wrap: wrap; gap: 10px"
          >
            <template v-for="(f, fIndex) in v.filtros" :key="fIndex">
              <button
                type="button"
                class="hv-press"
                :aria-pressed="f.pressed"
                @click="f.pick"
                :style="f.style"
              >
                {{ f.label
                }}<span
                  :style="`font-size: 13px; font-weight: 600; padding: 2px 8px; border-radius: 999px; ${f.countStyle}`"
                  >{{ f.count }}</span
                >
              </button>
            </template>
          </div>
        </div>
        <p role="status" style="margin: 0; font-size: 15px; color: #475569">{{ v.resumo }}</p>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
            gap: 20px;
          "
        >
          <template v-for="(s, sIndex) in v.lista" :key="sIndex">
            <a
              :href="s.href"
              class="hv-card"
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 18px;
                padding: 28px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
                text-decoration: none;
                color: #0f1b2d;
              "
            >
              <div
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  gap: 12px;
                "
              >
                <span
                  :style="`flex: none; width: 48px; height: 48px; border-radius: 12px; background: ${s.bg}; color: ${s.fg}; display: flex; align-items: center; justify-content: center`"
                  ><svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path :d="s.icon"></path></svg
                ></span>
                <span
                  style="font-size: 12px; font-weight: 600; color: #64748b; text-align: right"
                  >{{ s.cat }}</span
                >
              </div>
              <h3 style="margin: 0; font-size: 21px; font-weight: 600">{{ s.title }}</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                {{ s.text }}
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <template v-for="(t, tIndex) in s.tags" :key="tIndex"
                  ><span
                    :style="`font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; ${t.style}`"
                    >{{ t.label }}</span
                  ></template
                >
              </div>
              <span
                class="hv-more"
                style="
                  margin-top: auto;
                  padding-top: 6px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #1d4ed8;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                "
                >Saiba mais<svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14 M13 6l6 6-6 6"></path></svg
              ></span>
            </a>
          </template>
        </div>
        <template v-if="v.vazio">
          <div
            style="
              border: 1px dashed #cbd5e1;
              border-radius: 18px;
              padding: 40px 24px;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 12px;
              text-align: center;
              background: #f8fafc;
            "
          >
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Nenhum serviço encontrado</h3>
            <p style="margin: 0; font-size: 15px; color: #475569">
              Tente outra palavra ou mostre todos os serviços. Se for algo diferente, a gente cria
              uma solução sob medida.
            </p>
            <button
              type="button"
              class="hv-soft"
              @click="v.limpar"
              style="
                background: #fff;
                border: 1px solid #d5dce6;
                color: #0f1b2d;
                font:
                  600 15px Inter,
                  system-ui,
                  sans-serif;
                padding: 12px 20px;
                border-radius: 12px;
                cursor: pointer;
              "
            >
              Mostrar todos os serviços
            </button>
          </div>
        </template>
      </div>
    </section>
    <section
      style="
        position: relative;
        z-index: 6;
        background: #0f1b2d;
        color: #fff;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 24px 40px;
          align-items: center;
          justify-content: space-between;
        "
      >
        <div
          style="flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 10px"
        >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Não encontrou o que procura?
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #cbd5e1">
            Conte o seu desafio. Também criamos soluções personalizadas para empresas e
            instituições.
          </p>
        </div>
        <button
          type="button"
          class="hv-caju"
          @click="v.openForm"
          style="
            background: #f59e4a;
            color: #0f1b2d;
            text-decoration: none;
            font-weight: 700;
            font-size: 16px;
            padding: 18px 28px;
            border-radius: 12px;
            border: 0;
            cursor: pointer;
            font-family: inherit;
          "
        >
          Solicitar proposta
        </button>
      </div>
    </section>
    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
    <!-- POP-UP DO FORMULÁRIO -->
    <template v-if="v.open">
      <div
        style="
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 32px 16px;
          overflow-y: auto;
          box-sizing: border-box;
        "
      >
        <div
          aria-hidden="true"
          @click="v.closeForm"
          style="position: fixed; inset: 0; z-index: 0; background: rgba(15, 27, 45, 0.62)"
        ></div>
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar proposta"
          style="position: relative; z-index: 2; width: 100%; max-width: 640px; margin: auto 0"
        >
          <button
            type="button"
            class="hv-close"
            aria-label="Fechar formulário"
            @click="v.closeForm"
            style="
              position: absolute;
              top: 22px;
              right: 22px;
              z-index: 2;
              width: 44px;
              height: 44px;
              border-radius: 50%;
              border: 1px solid #e3e8f0;
              background: #fff;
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
              stroke-width="2.2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12 M18 6 6 18"></path>
            </svg>
          </button>
          <ContatoForm
            accent="#1D4ED8"
            aud="emp"
            service="Outro / ainda não sei"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
