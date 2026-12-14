<script setup>
// Gerado a partir do design "Main" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import ContatoForm from '../components/ContatoForm.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { emailHref, whatsappHref } from '../contact'
import cajuina from '../../assets/cajuina/cajuina-acenando-poster.webp'

const props = defineProps({
  accent: { type: null, default: undefined },
  caju: { type: null, default: undefined },
})

class Component extends DCLogic {
  state = {
    slide: 0,
    aud: 'pub',
    cookiesOpen: true,
    custom: false,
    analytics: false,
    marketing: false,
  }
  componentDidMount() {
    this.start()
  }
  componentWillUnmount() {
    clearInterval(this.timer)
  }
  start() {
    clearInterval(this.timer)
    this.timer = setInterval(() => this.setState({ slide: (this.state.slide + 1) % 3 }), 14000)
  }
  renderVals() {
    const slide = this.state.slide
    const close = () => this.setState({ cookiesOpen: false, custom: false })
    const cookieVals = {
      cookiesOpen: this.state.cookiesOpen,
      custom: this.state.custom,
      analytics: this.state.analytics,
      marketing: this.state.marketing,
      openCookies: () => this.setState({ cookiesOpen: true }),
      toggleCustom: () => this.setState({ custom: !this.state.custom }),
      toggleAnalytics: () => this.setState({ analytics: !this.state.analytics }),
      toggleMarketing: () => this.setState({ marketing: !this.state.marketing }),
      acceptAll: () => {
        this.setState({ analytics: true, marketing: true })
        close()
      },
      rejectAll: () => {
        this.setState({ analytics: false, marketing: false })
        close()
      },
      savePrefs: close,
    }
    const labels = ['Instituições públicas', 'Consultoria PNTP', 'Sites para empresas']
    const tabs = labels.map((label, i) => ({
      label: 'Banner ' + (i + 1) + ': ' + label,
      active: i === slide ? 'true' : 'false',
      style:
        'display: block; height: 12px; border-radius: 999px; transition: width .3s, background .3s; ' +
        (i === slide
          ? 'width: 32px; background: ' + (this.props.accent ?? '#1D4ED8')
          : 'width: 12px; background: #CBD5E1'),
      pick: () => {
        this.setState({ slide: i })
        this.start()
      },
    }))
    const accent = this.props.accent ?? '#1D4ED8'
    const aud = this.state.aud
    const blue = { bg: '#E6EDFF', fg: '#1D4ED8' }
    const orange = { bg: '#FFEBD9', fg: '#B4530F' }
    const publico = [
      {
        ...orange,
        title: 'Ouvidoria',
        href: '/ouvidoria',
        text: 'Canal para o cidadão registrar manifestações e acompanhar cada resposta, com prazos e protocolo.',
        icon: 'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
      },
      {
        ...blue,
        title: 'e-SIC',
        href: '/e-sic',
        text: 'Pedidos de acesso à informação conforme a Lei de Acesso à Informação, do protocolo à resposta.',
        icon: 'M6 3h9l4 4v14H6z M14 3v5h5 M9.5 13a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .7-1 1.2 M12 19h.01',
      },
      {
        ...blue,
        title: 'Portal da Transparência',
        href: '/portal-da-transparencia',
        text: 'Receitas, despesas, contratos, licitações e servidores publicados de forma clara e pesquisável.',
        icon: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
      },
      {
        ...orange,
        title: 'Diário Oficial',
        href: '/diario-oficial',
        text: 'Publicação eletrônica dos atos oficiais com busca por data, tipo e número da edição.',
        icon: 'M5 4h12v16H6a2 2 0 0 1-2-2V5 M17 8h3v10a2 2 0 0 1-2 2 M8 8h5 M8 12h5 M8 16h3',
      },
      {
        ...orange,
        title: 'Carta de Serviços',
        href: '/carta-de-servicos',
        text: 'Todos os serviços ao cidadão em um só lugar: requisitos, prazos, onde e como solicitar.',
        icon: 'M8 4h8v3H8z M6 5H5v16h14V5h-1 M8 11h8 M8 15h8 M8 19h5',
      },
      {
        ...blue,
        title: 'Soluções personalizadas',
        href: '/solucoes-personalizadas',
        text: 'Sistemas sob medida para processos internos, integrações e o que mais sua instituição precisar.',
        icon: 'M4 7h10 M18 7h2 M4 17h4 M12 17h8 M16 5v4 M10 15v4',
      },
    ]
    const empresas = [
      {
        ...blue,
        title: 'Sites institucionais',
        href: '/sites-institucionais',
        text: 'O site da sua empresa com a sua identidade: rápido, bonito no celular e pensado para ser encontrado nas buscas.',
        icon: 'M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01',
      },
      {
        ...orange,
        title: 'Lojas virtuais',
        href: '/lojas-virtuais',
        text: 'Sua loja aberta 24 horas: catálogo, carrinho, pagamento e entrega organizados para vender pela internet.',
        icon: 'M3 4h2l2.4 11h11L21 7H6.2 M9 20h.01 M18 20h.01',
      },
      {
        ...blue,
        title: 'Landing pages para campanhas',
        href: '/landing-pages',
        text: 'Páginas focadas em uma oferta ou campanha, feitas para transformar visitantes em contatos e clientes.',
        icon: 'M4 4h16v16H4z M8 8h8 M8 12h5 M8 16h3 M15 15l3 3',
      },
      {
        ...orange,
        title: 'Sistemas web sob medida',
        href: '/sistemas-web',
        text: 'Sistemas e aplicações feitos para o dia a dia da sua equipe, do levantamento de requisitos à entrega em produção.',
        icon: 'M8 8l-4 4 4 4 M16 8l4 4-4 4 M13 5l-2 14',
      },
      {
        ...blue,
        title: 'Automação e integrações',
        href: '/automacao-e-integracoes',
        text: 'Menos tarefas manuais e sistemas conversando entre si, sem retrabalho nem dados digitados duas vezes.',
        icon: 'M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4',
      },
      {
        ...orange,
        title: 'Hospedagem e manutenção',
        href: '/hospedagem-e-manutencao',
        text: 'Cuidamos do seu site depois de pronto: hospedagem, atualizações, backups e ajustes quando você precisar.',
        icon: 'M4 5h16v6H4z M4 13h16v6H4z M8 8h.01 M8 16h.01 M12 8h4 M12 16h4',
      },
    ]
    const pill =
      "display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; border-radius: 999px; text-decoration: none; font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 600; cursor: pointer; "
    const on = pill + 'background: #0F1B2D; color: #fff; border: 1px solid #0F1B2D'
    const off = pill + 'background: #fff; color: #0F1B2D; border: 1px solid #D5DCE6'
    const audVals = {
      empActive: aud === 'emp' ? 'true' : 'false',
      pubActive: aud === 'pub' ? 'true' : 'false',
      empActiveB: aud === 'emp',
      pubActiveB: aud === 'pub',
      empStyle: aud === 'emp' ? on : off,
      pubStyle: aud === 'pub' ? on : off,
      pickEmp: () => this.setState({ aud: 'emp' }),
      pickPub: () => this.setState({ aud: 'pub' }),
      servEyebrow: aud === 'emp' ? 'Soluções para empresas' : 'Soluções para prefeituras e câmaras',
    }
    const caju = this.props.caju ?? '#F59E4A'
    return {
      ...cookieVals,
      ...audVals,
      accent,
      caju,
      tabs,
      s1: slide === 0,
      s2: slide === 1,
      s3: slide === 2,
      servicos: aud === 'emp' ? empresas : publico,
    }
  }
}

const v = useDCLogic(Component, props)
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <!-- NAV -->
    <SiteHeader :accent="v.accent" :caju="v.caju" :home="true" />

    <!-- HERO -->
    <section id="inicio" style="position: relative; z-index: 1; background: #edf2fc">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 32px 40px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        "
      >
        <template v-if="v.s1">
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 56px;
              min-height: 600px;
            "
          >
            <div
              style="
                flex: 1 1 460px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 24px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 13px;
                  font-weight: 600;
                  letter-spacing: 0.06em;
                  text-transform: uppercase;
                  color: #1e3a8a;
                  background: #ffffff;
                  border: 1px solid #c9d6f2;
                  padding: 8px 14px;
                  border-radius: 999px;
                "
                >Sites institucionais, transparência pública e consultoria PNTP</span
              >
              <h1
                style="
                  margin: 0;
                  font-size: 58px;
                  line-height: 1.05;
                  font-weight: 700;
                  letter-spacing: -0.02em;
                "
              >
                Soluções que aproximam instituições das pessoas.
              </h1>
              <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #475569">
                Criamos sites institucionais para empresas, prefeituras e câmaras, e entregamos as
                ferramentas de transparência que a gestão pública precisa: Ouvidoria, e-SIC, Portal
                da Transparência, Diário Oficial e Carta de Serviços.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px">
                <a
                  class="hv-primary"
                  href="#contato"
                  :style="`background: ${v.accent}; color: #fff; text-decoration: none; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px`"
                  >Solicitar proposta</a
                >
                <a
                  class="hv-soft"
                  href="#servicos"
                  style="
                    background: #fff;
                    color: #0f1b2d;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 16px;
                    padding: 16px 26px;
                    border-radius: 12px;
                    border: 1px solid #d5dce6;
                  "
                  >Ver serviços</a
                >
              </div>
            </div>
            <!-- mock portal -->
            <div
              role="img"
              aria-label="Exemplo de portal municipal com Portal da Transparência, Ouvidoria, e-SIC e Diário Oficial"
              style="flex: 1 1 420px; min-width: 0; position: relative"
            >
              <div
                style="
                  background: #fff;
                  border: 1px solid #e3e8f0;
                  border-radius: 18px;
                  box-shadow: 0 36px 72px -30px rgba(15, 27, 45, 0.34);
                  overflow: hidden;
                "
              >
                <div
                  style="
                    display: flex;
                    gap: 6px;
                    padding: 14px 16px;
                    border-bottom: 1px solid #eef2f7;
                  "
                >
                  <span
                    style="width: 10px; height: 10px; border-radius: 50%; background: #e3e8f0"
                  ></span
                  ><span
                    style="width: 10px; height: 10px; border-radius: 50%; background: #e3e8f0"
                  ></span
                  ><span
                    style="width: 10px; height: 10px; border-radius: 50%; background: #e3e8f0"
                  ></span>
                </div>
                <div style="padding: 24px; display: flex; flex-direction: column; gap: 18px">
                  <div style="display: flex; flex-direction: column; gap: 4px">
                    <span
                      style="
                        font-size: 12px;
                        color: #64748b;
                        font-weight: 600;
                        text-transform: uppercase;
                        letter-spacing: 0.06em;
                      "
                      >Portal do Município</span
                    >
                    <span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-size: 22px;
                        font-weight: 600;
                      "
                      >Como podemos ajudar?</span
                    >
                  </div>
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      gap: 10px;
                      border: 1px solid #d5dce6;
                      border-radius: 10px;
                      padding: 12px 14px;
                      color: #64748b;
                      font-size: 14px;
                    "
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7"></circle>
                      <path d="m20 20-4-4"></path></svg
                    >Buscar serviço, lei ou documento
                  </div>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: repeat(2, minmax(0, 1fr));
                      gap: 12px;
                    "
                  >
                    <div
                      style="
                        background: #f1f5ff;
                        border-radius: 12px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                      "
                    >
                      <span
                        :style="`width: 32px; height: 6px; border-radius: 3px; background: ${v.accent}`"
                      ></span
                      ><span style="font-weight: 600; font-size: 15px">Transparência</span
                      ><span style="font-size: 12px; color: #64748b"
                        >Receitas, despesas e contratos</span
                      >
                    </div>
                    <div
                      style="
                        background: #fff4eb;
                        border-radius: 12px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                      "
                    >
                      <span
                        :style="`width: 32px; height: 6px; border-radius: 3px; background: ${v.caju}`"
                      ></span
                      ><span style="font-weight: 600; font-size: 15px">Ouvidoria</span
                      ><span style="font-size: 12px; color: #64748b">Sugestões e reclamações</span>
                    </div>
                    <div
                      style="
                        background: #fff4eb;
                        border-radius: 12px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                      "
                    >
                      <span
                        :style="`width: 32px; height: 6px; border-radius: 3px; background: ${v.caju}`"
                      ></span
                      ><span style="font-weight: 600; font-size: 15px">e-SIC</span
                      ><span style="font-size: 12px; color: #64748b">Pedidos de informação</span>
                    </div>
                    <div
                      style="
                        background: #f1f5ff;
                        border-radius: 12px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        gap: 8px;
                      "
                    >
                      <span
                        :style="`width: 32px; height: 6px; border-radius: 3px; background: ${v.accent}`"
                      ></span
                      ><span style="font-weight: 600; font-size: 15px">Diário Oficial</span
                      ><span style="font-size: 12px; color: #64748b">Publicações e atos</span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  left: -20px;
                  bottom: -22px;
                  background: #0f1b2d;
                  color: #fff;
                  border-radius: 12px;
                  padding: 12px 16px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  font-size: 14px;
                  font-weight: 600;
                  box-shadow: 0 16px 30px -14px rgba(15, 27, 45, 0.5);
                "
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  :stroke="v.caju"
                  stroke-width="2.4"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                >Alinhado ao PNTP
              </div>
            </div>
          </div>
        </template>
        <template v-if="v.s2">
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 56px;
              min-height: 600px;
            "
          >
            <div
              style="
                flex: 1 1 460px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 24px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 13px;
                  font-weight: 600;
                  letter-spacing: 0.06em;
                  text-transform: uppercase;
                  color: #7a3410;
                  background: #ffffff;
                  border: 1px solid #f1d2b4;
                  padding: 8px 14px;
                  border-radius: 999px;
                "
                >Consultoria em transparência · PNTP</span
              >
              <h2
                class="dl-h1"
                style="
                  margin: 0;
                  font-size: 58px;
                  line-height: 1.05;
                  font-weight: 700;
                  letter-spacing: -0.02em;
                "
              >
                Seu portal pronto para a avaliação do PNTP.
              </h2>
              <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #475569">
                Fazemos o diagnóstico do portal da transparência da sua prefeitura ou câmara,
                mostramos o que falta frente aos critérios do Programa Nacional de Transparência
                Pública e acompanhamos as correções até a próxima avaliação.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px">
                <a
                  class="hv-primary"
                  href="#contato"
                  :style="`background: ${v.accent}; color: #fff; text-decoration: none; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px`"
                  >Solicitar diagnóstico</a
                >
                <a
                  class="hv-soft"
                  href="/consultoria-pntp"
                  style="
                    background: #fff;
                    color: #0f1b2d;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 16px;
                    padding: 16px 26px;
                    border-radius: 12px;
                    border: 1px solid #d5dce6;
                  "
                  >Como funciona</a
                >
              </div>
            </div>
            <div style="flex: 1 1 420px; min-width: 0; position: relative">
              <div
                role="img"
                aria-label="Selos de Qualidade em Transparência Pública do PNTP: Prata, Ouro e Diamante"
                style="
                  background: #fff;
                  border: 1px solid #e3e8f0;
                  border-radius: 18px;
                  box-shadow: 0 36px 72px -30px rgba(15, 27, 45, 0.34);
                  padding: 28px;
                  display: flex;
                  flex-direction: column;
                  gap: 20px;
                "
              >
                <div style="display: flex; flex-direction: column; gap: 4px">
                  <span
                    style="
                      font-size: 12px;
                      color: #64748b;
                      font-weight: 600;
                      text-transform: uppercase;
                      letter-spacing: 0.06em;
                    "
                    >Programa Nacional de Transparência Pública</span
                  >
                  <span
                    style="
                      font-family: 'Space Grotesk', sans-serif;
                      font-size: 24px;
                      font-weight: 600;
                      color: #0f1b2d;
                    "
                    >Selos de Qualidade em Transparência</span
                  >
                </div>
                <div style="display: flex; gap: 12px; align-items: flex-end">
                  <div
                    style="
                      flex: 1 1 0;
                      min-width: 0;
                      background: #ffffff;
                      border: 1px solid #e3e8f0;
                      border-radius: 16px;
                      padding: 18px 10px;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 10px;
                      text-align: center;
                    "
                  >
                    <svg width="78" height="93" viewBox="-50 -50 100 120" aria-hidden="true">
                      <path d="M-22 30 L-30 68 L-14 58 L-6 72 L2 36 Z" fill="#64748B"></path>
                      <path d="M22 30 L30 68 L14 58 L6 72 L-2 36 Z" fill="#64748B"></path>
                      <circle r="44" fill="#94A3B8"></circle>
                      <circle r="35" fill="#E2E8F0"></circle>
                      <circle
                        r="35"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-opacity="0.6"
                        stroke-width="2"
                      ></circle>
                      <g>
                        <path
                          d="M0 -15 L4.4 -5.6 L14.6 -4.6 L7 2.4 L9.2 12.6 L0 7.4 L-9.2 12.6 L-7 2.4 L-14.6 -4.6 L-4.4 -5.6 Z"
                          fill="#64748B"
                        ></path>
                      </g>
                    </svg>
                    <span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        font-size: 18px;
                        color: #0f1b2d;
                      "
                      >Selo Prata</span
                    >
                    <span style="font-size: 13px; color: #475569">Índice de 75% a 84%</span>
                  </div>
                  <div
                    style="
                      flex: 1 1 0;
                      min-width: 0;
                      background: #ffffff;
                      border: 1px solid #e3e8f0;
                      border-radius: 16px;
                      padding: 18px 10px;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 10px;
                      text-align: center;
                    "
                  >
                    <svg width="86" height="103" viewBox="-50 -50 100 120" aria-hidden="true">
                      <path d="M-22 30 L-30 68 L-14 58 L-6 72 L2 36 Z" fill="#B45309"></path>
                      <path d="M22 30 L30 68 L14 58 L6 72 L-2 36 Z" fill="#B45309"></path>
                      <circle r="44" fill="#C99A06"></circle>
                      <circle r="35" fill="#FDE68A"></circle>
                      <circle
                        r="35"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-opacity="0.6"
                        stroke-width="2"
                      ></circle>
                      <g>
                        <path
                          d="M0 -15 L4.4 -5.6 L14.6 -4.6 L7 2.4 L9.2 12.6 L0 7.4 L-9.2 12.6 L-7 2.4 L-14.6 -4.6 L-4.4 -5.6 Z"
                          fill="#A16207"
                        ></path>
                      </g>
                    </svg>
                    <span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        font-size: 18px;
                        color: #0f1b2d;
                      "
                      >Selo Ouro</span
                    >
                    <span style="font-size: 13px; color: #475569">Índice de 85% a 94%</span>
                  </div>
                  <div
                    style="
                      flex: 1 1 0;
                      min-width: 0;
                      background: #f0f9ff;
                      border: 2px solid #0ea5e9;
                      border-radius: 16px;
                      padding: 18px 10px;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 10px;
                      text-align: center;
                    "
                  >
                    <svg width="100" height="120" viewBox="-50 -50 100 120" aria-hidden="true">
                      <path d="M-22 30 L-30 68 L-14 58 L-6 72 L2 36 Z" fill="#0369A1"></path>
                      <path d="M22 30 L30 68 L14 58 L6 72 L-2 36 Z" fill="#0369A1"></path>
                      <circle r="44" fill="#0EA5E9"></circle>
                      <circle r="35" fill="#BAE6FD"></circle>
                      <circle
                        r="35"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-opacity="0.6"
                        stroke-width="2"
                      ></circle>
                      <g>
                        <path
                          d="M-14 -6 L-8 -14 L8 -14 L14 -6 L0 14 Z"
                          fill="#E0F2FE"
                          stroke="#0369A1"
                          stroke-width="2"
                          stroke-linejoin="round"
                        ></path>
                        <path
                          d="M-14 -6 H14 M0 14 L-5 -6 L0 -14 L5 -6 Z"
                          fill="none"
                          stroke="#0369A1"
                          stroke-width="1.6"
                          stroke-linejoin="round"
                        ></path>
                      </g>
                    </svg>
                    <span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        font-size: 18px;
                        color: #0f1b2d;
                      "
                      >Selo Diamante</span
                    >
                    <span style="font-size: 13px; color: #475569">Índice de 95% a 100%</span>
                  </div>
                </div>
                <p
                  style="
                    margin: 0;
                    font-size: 13px;
                    line-height: 1.5;
                    color: #64748b;
                    border-top: 1px solid #eef2f7;
                    padding-top: 14px;
                  "
                >
                  Para qualquer selo, o portal precisa atender a 100% dos critérios essenciais.
                </p>
              </div>
              <div
                style="
                  position: absolute;
                  left: -20px;
                  bottom: -22px;
                  background: #0f1b2d;
                  color: #fff;
                  border-radius: 12px;
                  padding: 12px 16px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  font-size: 14px;
                  font-weight: 600;
                  box-shadow: 0 16px 30px -14px rgba(15, 27, 45, 0.5);
                "
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  :stroke="v.caju"
                  stroke-width="2.4"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                >Diagnóstico com o que corrigir
              </div>
            </div>
          </div>
        </template>
        <template v-if="v.s3">
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 56px;
              min-height: 600px;
            "
          >
            <div
              style="
                flex: 1 1 460px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 24px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 13px;
                  font-weight: 600;
                  letter-spacing: 0.06em;
                  text-transform: uppercase;
                  color: #1e3a8a;
                  background: #ffffff;
                  border: 1px solid #c9d6f2;
                  padding: 8px 14px;
                  border-radius: 999px;
                "
                >Sites para empresas</span
              >
              <h2
                class="dl-h1"
                style="
                  margin: 0;
                  font-size: 58px;
                  line-height: 1.05;
                  font-weight: 700;
                  letter-spacing: -0.02em;
                "
              >
                Coloque sua empresa em evidência para quem procura seus serviços.
              </h2>
              <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #475569">
                Criamos o site institucional da sua empresa: com a sua identidade, rápido, bonito no
                celular e pensado para ser encontrado nas buscas e levar o cliente até você.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px">
                <a
                  class="hv-primary"
                  href="#contato"
                  :style="`background: ${v.accent}; color: #fff; text-decoration: none; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px`"
                  >Solicitar orçamento</a
                >
                <a
                  class="hv-soft"
                  href="#servicos"
                  style="
                    background: #fff;
                    color: #0f1b2d;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 16px;
                    padding: 16px 26px;
                    border-radius: 12px;
                    border: 1px solid #d5dce6;
                  "
                  >Ver serviços</a
                >
              </div>
            </div>
            <div
              role="img"
              aria-label="Soluções para empresas: site oficial, serviços online, automação interna e controle de estoque"
              style="flex: 1 1 420px; min-width: 0; position: relative"
            >
              <div
                style="
                  background: #fff;
                  border: 1px solid #e3e8f0;
                  border-radius: 18px;
                  box-shadow: 0 36px 72px -30px rgba(15, 27, 45, 0.34);
                  padding: 28px;
                  display: flex;
                  flex-direction: column;
                  gap: 18px;
                "
              >
                <div style="display: flex; flex-direction: column; gap: 4px">
                  <span
                    style="
                      font-size: 12px;
                      color: #64748b;
                      font-weight: 600;
                      text-transform: uppercase;
                      letter-spacing: 0.06em;
                    "
                    >Serviços para empresas</span
                  >
                  <span
                    style="
                      font-family: 'Space Grotesk', sans-serif;
                      font-size: 24px;
                      font-weight: 600;
                      color: #0f1b2d;
                    "
                    >O que a Delta.io faz pelo seu negócio</span
                  >
                </div>
                <div
                  style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px"
                >
                  <div
                    style="
                      background: #f1f5ff;
                      border-radius: 14px;
                      padding: 18px;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                    "
                  >
                    <span
                      style="
                        flex: none;
                        width: 48px;
                        height: 48px;
                        border-radius: 12px;
                        background: #ffffff;
                        color: #1d4ed8;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      "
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
                        <path
                          d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18"
                        ></path></svg></span
                    ><span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 600;
                        font-size: 17px;
                        color: #0f1b2d;
                      "
                      >Site oficial</span
                    ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                      >Sua empresa encontrada no Google e nas redes sociais.</span
                    >
                  </div>
                  <div
                    style="
                      background: #fff4eb;
                      border-radius: 14px;
                      padding: 18px;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                    "
                  >
                    <span
                      style="
                        flex: none;
                        width: 48px;
                        height: 48px;
                        border-radius: 12px;
                        background: #ffffff;
                        color: #b4530f;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      "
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
                        <path d="M3 4h2l2.4 11h11L21 7H6.2 M9 20h.01 M18 20h.01"></path></svg></span
                    ><span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 600;
                        font-size: 17px;
                        color: #0f1b2d;
                      "
                      >Serviços online</span
                    ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                      >Vendas, agendamentos e pedidos pela internet.</span
                    >
                  </div>
                  <div
                    style="
                      background: #fff4eb;
                      border-radius: 14px;
                      padding: 18px;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                    "
                  >
                    <span
                      style="
                        flex: none;
                        width: 48px;
                        height: 48px;
                        border-radius: 12px;
                        background: #ffffff;
                        color: #b4530f;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      "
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
                        <path
                          d="M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4"
                        ></path></svg></span
                    ><span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 600;
                        font-size: 17px;
                        color: #0f1b2d;
                      "
                      >Automação interna</span
                    ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                      >Menos tarefas manuais e processos integrados.</span
                    >
                  </div>
                  <div
                    style="
                      background: #f1f5ff;
                      border-radius: 14px;
                      padding: 18px;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                    "
                  >
                    <span
                      style="
                        flex: none;
                        width: 48px;
                        height: 48px;
                        border-radius: 12px;
                        background: #ffffff;
                        color: #1d4ed8;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      "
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
                        <path d="M4 4h16v16H4z M4 10h16 M10 4v16"></path></svg></span
                    ><span
                      style="
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 600;
                        font-size: 17px;
                        color: #0f1b2d;
                      "
                      >Controle de estoque</span
                    ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                      >Entradas, saídas e saldo sempre atualizados.</span
                    >
                  </div>
                </div>
              </div>
              <div
                style="
                  position: absolute;
                  left: -20px;
                  bottom: -22px;
                  background: #0f1b2d;
                  color: #fff;
                  border-radius: 12px;
                  padding: 12px 16px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  font-size: 14px;
                  font-weight: 600;
                  box-shadow: 0 16px 30px -14px rgba(15, 27, 45, 0.5);
                "
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  :stroke="v.caju"
                  stroke-width="2.4"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                >Pronto para o celular
              </div>
            </div>
          </div>
        </template>
        <div
          role="tablist"
          aria-label="Banners"
          style="display: flex; justify-content: center; align-items: center; gap: 4px"
        >
          <template v-for="(t, tIndex) in v.tabs" :key="tIndex">
            <button
              class="hv-dot"
              type="button"
              role="tab"
              :aria-label="t.label"
              :aria-selected="t.active"
              @click="t.pick"
              style="
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
              "
            >
              <span :style="t.style"></span>
            </button>
          </template>
        </div>
      </div>
    </section>
    <!-- SOLUÇÕES PARA -->
    <section
      id="para-quem"
      style="
        position: relative;
        z-index: 20;
        background: #ffffff;
        box-shadow: 0 0 40px -16px rgba(15, 27, 45, 0.28);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 20px 40px;
        "
      >
        <span
          style="
            font-size: 14px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.06em;
          "
          >Soluções para</span
        >
        <div
          role="tablist"
          aria-label="Soluções para"
          style="display: flex; flex-wrap: wrap; gap: 12px"
        >
          <a
            class="hv-tab"
            href="#servicos"
            role="tab"
            :aria-selected="v.empActive"
            @click="v.pickEmp"
            :style="v.empStyle"
            ><svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <rect x="4" y="3" width="16" height="18" rx="1.5"></rect>
              <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"></path></svg
            >Empresas</a
          >
          <a
            class="hv-tab"
            href="#servicos"
            role="tab"
            :aria-selected="v.pubActive"
            @click="v.pickPub"
            :style="v.pubStyle"
            ><svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M3 10 12 4l9 6M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18"></path></svg
            >Prefeituras e Câmaras</a
          >
        </div>
      </div>
    </section>

    <!-- SERVIÇOS -->
    <section
      id="servicos"
      style="
        position: relative;
        z-index: 4;
        background: #ffffff;
        box-shadow: 0 -14px 32px -18px rgba(15, 27, 45, 0.2);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 96px 32px 40px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 14px">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #1d4ed8;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >{{ v.servEyebrow }}</span
          >
          <template v-if="v.pubActiveB"
            ><h2
              style="
                margin: 0;
                font-size: 40px;
                line-height: 1.15;
                font-weight: 700;
                letter-spacing: -0.01em;
                text-wrap: wrap;
              "
            >
              Tudo o que sua instituição precisa<br />para estar presente e transparente na
              internet.
            </h2></template
          >
          <template v-if="v.empActiveB"
            ><h2
              style="
                margin: 0;
                font-size: 40px;
                line-height: 1.15;
                font-weight: 700;
                letter-spacing: -0.01em;
                text-wrap: wrap;
              "
            >
              Tudo o que sua empresa precisa<br />para crescer e ser vista na internet.
            </h2></template
          >
        </div>

        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));
            gap: 20px;
          "
        >
          <template v-for="(s, sIndex) in v.servicos" :key="sIndex">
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
              <span
                :style="`width: 48px; height: 48px; border-radius: 12px; background: ${s.bg}; color: ${s.fg}; display: flex; align-items: center; justify-content: center`"
              >
                <svg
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
                  <path :d="s.icon"></path>
                </svg>
              </span>
              <h3 style="margin: 0; font-size: 21px; font-weight: 600">{{ s.title }}</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                {{ s.text }}
              </p>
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
        <a
          class="hv-soft"
          href="/servicos"
          style="
            align-self: center;
            display: flex;
            align-items: center;
            gap: 8px;
            background: #fff;
            color: #0f1b2d;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
            padding: 14px 24px;
            border-radius: 12px;
            border: 1px solid #d5dce6;
          "
          >Ver todos os serviços<svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14 M13 6l6 6-6 6"></path></svg
        ></a>
      </div>
    </section>

    <!-- SOBRE -->
    <section
      id="sobre"
      style="
        position: relative;
        z-index: 5;
        background-color: #cbd5e1;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div style="max-width: 1200px; margin: 0 auto; padding: 88px 32px">
        <a
          href="/sobre"
          class="hv-card"
          style="
            background: #fff;
            border: 1px solid #e3e8f0;
            border-radius: 24px;
            padding: 40px;
            display: flex;
            flex-wrap: wrap;
            gap: 32px 48px;
            align-items: center;
            text-decoration: none;
            color: #0f1b2d;
            box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
          "
        >
          <div
            style="
              flex: 0 0 168px;
              height: 168px;
              border-radius: 20px;
              background: #fff4eb;
              overflow: hidden;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <img
              :src="cajuina"
              alt="Cajuína, a mascote da Delta.io"
              style="width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply"
            />
          </div>
          <div
            style="flex: 1 1 480px; min-width: 0; display: flex; flex-direction: column; gap: 12px"
          >
            <span
              style="
                font-size: 14px;
                font-weight: 600;
                color: #1d4ed8;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >Sobre a Delta.io</span
            >
            <h2
              style="
                margin: 0;
                font-size: 34px;
                line-height: 1.15;
                font-weight: 700;
                letter-spacing: -0.01em;
              "
            >
              Empresa de tecnologia e soluções inovadoras para o setor público e privado
            </h2>
            <p style="margin: 0; font-size: 17px; line-height: 1.65; color: #475569">
              Desenvolvemos sistemas, sites e ferramentas de transparência que ajudam empresas,
              prefeituras e câmaras a transformar ideias em resultados, com atendimento próximo do
              começo ao fim.
            </p>
            <span
              class="hv-more"
              style="
                padding-top: 4px;
                font-size: 16px;
                font-weight: 600;
                color: #1d4ed8;
                display: flex;
                align-items: center;
                gap: 8px;
              "
              >Conheça a Delta.io<svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M5 12h14 M13 6l6 6-6 6"></path></svg
            ></span>
          </div>
        </a>
      </div>
    </section>

    <!-- TRANSPARÊNCIA / PNTP -->
    <section
      id="transparencia"
      style="
        position: relative;
        z-index: 6;
        background: #f6f8fb;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div style="max-width: 1200px; margin: 0 auto; padding: 56px 32px 96px">
        <div
          style="
            background: #e6edff;
            border-radius: 24px;
            padding: 56px 48px;
            display: flex;
            flex-wrap: wrap;
            gap: 48px;
          "
        >
          <div
            style="flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 16px"
          >
            <span
              style="
                font-size: 14px;
                font-weight: 600;
                color: #1e3a8a;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >Consultoria de transparência pública · PNTP</span
            >
            <h2 style="margin: 0; font-size: 38px; line-height: 1.12; font-weight: 700">
              Seu portal em dia com o PNTP, sem dor de cabeça.
            </h2>
            <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #334155">
              Acompanhamos prefeituras e câmaras para que o portal atenda aos critérios do Programa
              Nacional de Transparência Pública, do diagnóstico às correções.
            </p>
          </div>
          <div
            style="flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 14px"
          >
            <div
              style="
                background: #fff;
                border-radius: 16px;
                padding: 22px 24px;
                display: flex;
                gap: 18px;
                align-items: flex-start;
              "
            >
              <span
                :style="`flex: none; width: 40px; height: 40px; border-radius: 50%; background: ${v.accent}; color: #fff; font-family: 'Space Grotesk', sans-serif; font-weight: 700; display: flex; align-items: center; justify-content: center`"
                >1</span
              >
              <div style="display: flex; flex-direction: column; gap: 4px">
                <span style="font-weight: 600; font-size: 17px">Diagnóstico</span
                ><span style="font-size: 15px; line-height: 1.5; color: #475569"
                  >Avaliamos o portal atual item a item frente aos critérios do PNTP.</span
                >
              </div>
            </div>
            <div
              style="
                background: #fff;
                border-radius: 16px;
                padding: 22px 24px;
                display: flex;
                gap: 18px;
                align-items: flex-start;
              "
            >
              <span
                :style="`flex: none; width: 40px; height: 40px; border-radius: 50%; background: ${v.accent}; color: #fff; font-family: 'Space Grotesk', sans-serif; font-weight: 700; display: flex; align-items: center; justify-content: center`"
                >2</span
              >
              <div style="display: flex; flex-direction: column; gap: 4px">
                <span style="font-weight: 600; font-size: 17px">Adequação</span
                ><span style="font-size: 15px; line-height: 1.5; color: #475569"
                  >Implantamos o que falta e organizamos as informações para o cidadão
                  encontrar.</span
                >
              </div>
            </div>
            <div
              style="
                background: #fff;
                border-radius: 16px;
                padding: 22px 24px;
                display: flex;
                gap: 18px;
                align-items: flex-start;
              "
            >
              <span
                :style="`flex: none; width: 40px; height: 40px; border-radius: 50%; background: ${v.accent}; color: #fff; font-family: 'Space Grotesk', sans-serif; font-weight: 700; display: flex; align-items: center; justify-content: center`"
                >3</span
              >
              <div style="display: flex; flex-direction: column; gap: 4px">
                <span style="font-weight: 600; font-size: 17px">Acompanhamento</span
                ><span style="font-size: 15px; line-height: 1.5; color: #475569"
                  >Orientamos a equipe para manter tudo atualizado nas próximas avaliações.</span
                >
              </div>
            </div>
          </div>
        </div>
        <div
          style="
            margin-top: 20px;
            background: #0f1b2d;
            color: #fff;
            border-radius: 24px;
            padding: 32px 40px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 20px 40px;
          "
        >
          <div
            style="flex: 1 1 480px; min-width: 0; display: flex; flex-direction: column; gap: 6px"
          >
            <span
              style="font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 600"
              >Quer entender cada etapa da consultoria?</span
            >
            <span style="font-size: 16px; line-height: 1.6; color: #cbd5e1"
              >Veja como trabalhamos, o que sua prefeitura ou câmara recebe e como funciona a
              avaliação do PNTP.</span
            >
          </div>
          <a
            class="hv-caju"
            href="/consultoria-pntp"
            :style="`display: flex; align-items: center; gap: 10px; background: ${v.caju}; color: #0F1B2D; text-decoration: none; font-weight: 700; font-size: 16px; padding: 16px 24px; border-radius: 12px`"
            >Ver como funciona a consultoria PNTP<svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M5 12h14 M13 6l6 6-6 6"></path></svg
          ></a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section
      id="contato"
      style="
        position: relative;
        z-index: 7;
        background: #0f1b2d;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
        color: #fff;
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 88px 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 48px;
          align-items: flex-start;
        "
      >
        <div
          style="
            flex: 1 1 400px;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 18px;
            padding-top: 8px;
          "
        >
          <h2 style="margin: 0; font-size: 42px; line-height: 1.1; font-weight: 700">
            Sua ideia merece sair do papel. Vamos construir juntos?
          </h2>
          <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #cbd5e1">
            Seja um site para a sua empresa, um portal para a sua prefeitura ou câmara ou uma
            solução sob medida, conte o que você precisa e respondemos com uma proposta feita para
            você.
          </p>
          <div
            style="
              display: flex;
              flex-direction: column;
              gap: 12px;
              padding-top: 16px;
              border-top: 1px solid #243247;
              margin-top: 8px;
            "
          >
            <span style="font-size: 15px; color: #cbd5e1">Prefere conversar agora?</span>
            <div style="display: flex; flex-wrap: wrap; gap: 12px">
              <a
                class="hv-caju"
                :href="whatsappHref('Olá! Vim pelo site da Delta.io.')"
                target="_blank"
                rel="noopener"
                :style="`background: ${v.caju}; color: #0F1B2D; text-decoration: none; font-weight: 700; font-size: 16px; padding: 16px 24px; border-radius: 12px`"
                >Falar no WhatsApp</a
              >
              <a
                class="hv-dark"
                :href="emailHref()"
                style="
                  color: #fff;
                  text-decoration: none;
                  font-weight: 600;
                  font-size: 16px;
                  padding: 16px 24px;
                  border-radius: 12px;
                  border: 1px solid #475569;
                "
                >Enviar e-mail</a
              >
            </div>
            <span
              style="display: flex; align-items: center; gap: 8px; font-size: 14px; color: #cbd5e1"
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                :stroke="v.caju"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path></svg
              >Atendimento de segunda a sexta, das 8h às 18h</span
            >
          </div>
        </div>
        <div style="flex: 1 1 560px; min-width: 0">
          <ContatoForm :accent="v.accent" aud="emp" />
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <SiteFooter :accent="v.accent" :caju="v.caju" :home="true" :on-cookies="v.openCookies" />

    <!-- COOKIES / LGPD -->
    <template v-if="v.cookiesOpen">
      <div
        role="dialog"
        aria-label="Aviso de cookies e privacidade"
        style="
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 100;
          background: #ffffff;
          border-top: 1px solid #e3e8f0;
          box-shadow: 0 -16px 40px -16px rgba(15, 27, 45, 0.35);
        "
      >
        <div
          style="
            max-width: 1200px;
            margin: 0 auto;
            padding: 24px 32px;
            display: flex;
            flex-direction: column;
            gap: 20px;
          "
        >
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 20px 40px">
            <div
              style="
                flex: 1 1 520px;
                min-width: 0;
                display: flex;
                gap: 16px;
                align-items: flex-start;
              "
            >
              <span
                style="
                  flex: none;
                  width: 44px;
                  height: 44px;
                  border-radius: 12px;
                  background: #ffebd9;
                  color: #b4530f;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
                ><svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3z M8.5 11.5h.01 M12 16h.01 M15.5 13.5h.01 M9 15.5h.01"
                  ></path></svg
              ></span>
              <div style="display: flex; flex-direction: column; gap: 4px">
                <span style="font-weight: 600; font-size: 16px; color: #0f1b2d"
                  >Sua privacidade importa</span
                >
                <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #475569">
                  Usamos cookies para o site funcionar, entender como ele é usado e melhorar sua
                  experiência, em conformidade com a Lei Geral de Proteção de Dados (Lei nº
                  13.709/2018). Você pode aceitar todos, recusar os opcionais ou escolher o que
                  permitir. Saiba mais na nossa <a href="#">Política de privacidade</a>.
                </p>
              </div>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px">
              <button
                class="hv-soft"
                type="button"
                @click="v.toggleCustom"
                style="
                  min-height: 44px;
                  padding: 0 18px;
                  border-radius: 10px;
                  border: 1px solid #d5dce6;
                  background: #fff;
                  color: #0f1b2d;
                  font:
                    600 14px Inter,
                    system-ui,
                    sans-serif;
                  cursor: pointer;
                "
              >
                Personalizar
              </button>
              <button
                class="hv-soft"
                type="button"
                @click="v.rejectAll"
                style="
                  min-height: 44px;
                  padding: 0 18px;
                  border-radius: 10px;
                  border: 1px solid #d5dce6;
                  background: #fff;
                  color: #0f1b2d;
                  font:
                    600 14px Inter,
                    system-ui,
                    sans-serif;
                  cursor: pointer;
                "
              >
                Recusar opcionais
              </button>
              <button
                class="hv-primary"
                type="button"
                @click="v.acceptAll"
                :style="`min-height: 44px; padding: 0 22px; border-radius: 10px; border: 0; background: ${v.accent}; color: #fff; font: 600 14px Inter, system-ui, sans-serif; cursor: pointer`"
              >
                Aceitar todos
              </button>
            </div>
          </div>
          <template v-if="v.custom">
            <div
              style="
                border-top: 1px solid #eef2f7;
                padding-top: 16px;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
                gap: 12px;
              "
            >
              <label
                style="
                  display: flex;
                  gap: 12px;
                  align-items: flex-start;
                  background: #f6f8fb;
                  border-radius: 12px;
                  padding: 14px 16px;
                "
                ><input
                  type="checkbox"
                  :checked="true"
                  :disabled="true"
                  :style="`width: 20px; height: 20px; margin: 2px 0 0; accent-color: ${v.accent}`"
                /><span style="display: flex; flex-direction: column; gap: 2px"
                  ><span style="font-weight: 600; font-size: 14px; color: #0f1b2d"
                    >Necessários · sempre ativos</span
                  ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                    >Garantem o funcionamento e a segurança do site.</span
                  ></span
                ></label
              >
              <label
                style="
                  display: flex;
                  gap: 12px;
                  align-items: flex-start;
                  background: #f6f8fb;
                  border-radius: 12px;
                  padding: 14px 16px;
                  cursor: pointer;
                "
                ><input
                  type="checkbox"
                  :checked="v.analytics"
                  @change="v.toggleAnalytics"
                  :style="`width: 20px; height: 20px; margin: 2px 0 0; accent-color: ${v.accent}`"
                /><span style="display: flex; flex-direction: column; gap: 2px"
                  ><span style="font-weight: 600; font-size: 14px; color: #0f1b2d"
                    >Estatísticas</span
                  ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                    >Medem visitas de forma agregada para melhorarmos o conteúdo.</span
                  ></span
                ></label
              >
              <label
                style="
                  display: flex;
                  gap: 12px;
                  align-items: flex-start;
                  background: #f6f8fb;
                  border-radius: 12px;
                  padding: 14px 16px;
                  cursor: pointer;
                "
                ><input
                  type="checkbox"
                  :checked="v.marketing"
                  @change="v.toggleMarketing"
                  :style="`width: 20px; height: 20px; margin: 2px 0 0; accent-color: ${v.accent}`"
                /><span style="display: flex; flex-direction: column; gap: 2px"
                  ><span style="font-weight: 600; font-size: 14px; color: #0f1b2d">Marketing</span
                  ><span style="font-size: 13px; line-height: 1.5; color: #475569"
                    >Permitem mostrar conteúdos e anúncios mais relevantes para você.</span
                  ></span
                ></label
              >
              <div style="display: flex; align-items: center; justify-content: flex-end">
                <button
                  type="button"
                  class="hv-primary"
                  @click="v.savePrefs"
                  style="
                    min-height: 44px;
                    padding: 0 22px;
                    border-radius: 10px;
                    border: 0;
                    background: #0f1b2d;
                    color: #fff;
                    font:
                      600 14px Inter,
                      system-ui,
                      sans-serif;
                    cursor: pointer;
                  "
                >
                  Salvar preferências
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>
