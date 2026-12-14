<script setup>
// Gerado a partir do design "Sobre" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import ContatoForm from '../components/ContatoForm.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import cajuina from '../../assets/cajuina/cajuina-acenando-poster.webp'

const props = {}

class Component extends DCLogic {
  state = { open: false }
  componentWillUnmount() {
    clearTimeout(this.t)
  }
  renderVals() {
    const close = () => {
      clearTimeout(this.t)
      this.setState({ open: false })
    }
    return {
      open: this.state.open,
      openForm: () => this.setState({ open: true }),
      closeForm: close,
      onSent: () => {
        clearTimeout(this.t)
        this.t = setTimeout(close, 3500)
      },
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
            <li aria-current="page" style="color: #ffffff; font-weight: 600">Sobre a Delta.io</li>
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
          >Quem somos</span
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
          Tecnologia, inovação e pessoas no centro de cada solução
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          A Delta.io é uma empresa de tecnologia que cria soluções inovadoras para o setor público e
          privado: sistemas, sites e ferramentas de transparência para empresas, prefeituras e
          câmaras municipais.
        </p>
      </div>
    </section>

    <!-- PROPÓSITO -->
    <section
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
          padding: 80px 32px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        "
      >
        <div style="display: flex; flex-wrap: wrap; gap: 48px 56px; align-items: center">
          <div
            style="flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 18px"
          >
            <span
              style="
                font-size: 14px;
                font-weight: 600;
                color: #1d4ed8;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >Nosso propósito</span
            >
            <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
              Levar soluções inovadoras a clientes e parceiros
            </h2>
            <p style="margin: 0; font-size: 20px; line-height: 1.55; color: #0f1b2d">
              A <strong>Delta.io</strong> é uma empresa de tecnologia dedicada ao desenvolvimento de
              sistemas e à criação de soluções que ajudam empresas, instituições e pessoas a
              transformar ideias em resultados.
            </p>
            <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
              Nascemos com o propósito de
              <strong style="color: #0f1b2d"
                >levar soluções inovadoras aos clientes e parceiros</strong
              >, unindo tecnologia, estratégia e um atendimento próximo e humanizado. Cada projeto
              tem necessidades únicas, por isso começamos entendendo o desafio para entregar algo
              que realmente faça a diferença.
            </p>

            <h3 style="margin: 8px 0 0; font-size: 22px; font-weight: 700">Nossa história</h3>
            <p style="margin: 0; font-size: 17px; line-height: 1.75; color: #334155">
              A Delta.io nasceu em <strong style="color: #0f1b2d">2021</strong>, fundada por
              <strong style="color: #0f1b2d">Emanuel Silva</strong>, desenvolvedor de sistemas e
              analista consultor em transparência pública, natural de Teresina, no Piauí. O nome é
              uma homenagem ao <strong style="color: #0f1b2d">Delta do Parnaíba</strong>, uma das
              belezas naturais mais marcantes do Piauí, onde o rio se abre em muitos caminhos até
              encontrar o mar. É essa a ideia que levamos para cada projeto: abrir caminhos para que
              instituições e empresas cheguem mais longe.
            </p>
            <p style="margin: 0; font-size: 17px; line-height: 1.75; color: #334155">
              Hoje a Delta.io tem sedes em
              <strong style="color: #0f1b2d">Serra Talhada (PE)</strong>,
              <strong style="color: #0f1b2d">Teresina (PI)</strong> e
              <strong style="color: #0f1b2d">Araripina (PE)</strong>, e atende clientes de
              <strong style="color: #0f1b2d">todo o território nacional</strong> de forma online e
              presencial, com a mesma proximidade de quem está ao lado.
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 12px">
              <div
                style="
                  flex: 1 1 160px;
                  min-width: 0;
                  background: #e6edff;
                  border-radius: 14px;
                  padding: 16px 18px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                "
              >
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 20px;
                    font-weight: 700;
                    color: #1d4ed8;
                  "
                  >2021</span
                ><span style="font-size: 14px; color: #475569">Ano de fundação</span>
              </div>
              <div
                style="
                  flex: 1 1 160px;
                  min-width: 0;
                  background: #ffebd9;
                  border-radius: 14px;
                  padding: 16px 18px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                "
              >
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 20px;
                    font-weight: 700;
                    color: #b4530f;
                  "
                  >Serra Talhada, Teresina e Araripina</span
                ><span style="font-size: 14px; color: #475569">Nossas sedes</span>
              </div>
              <div
                style="
                  flex: 1 1 160px;
                  min-width: 0;
                  background: #e6edff;
                  border-radius: 14px;
                  padding: 16px 18px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                "
              >
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 20px;
                    font-weight: 700;
                    color: #1d4ed8;
                  "
                  >Todo o Brasil</span
                ><span style="font-size: 14px; color: #475569"
                  >Atendimento online e presencial</span
                >
              </div>
            </div>
          </div>
          <div
            style="
              flex: 0 1 400px;
              min-width: 0;
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 24px;
              padding: 24px;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 8px;
            "
          >
            <div
              style="
                width: 100%;
                aspect-ratio: 1 / 1;
                border-radius: 16px;
                background: #fff4eb;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
              "
            >
              <img
                :src="cajuina"
                alt="Cajuína, a mascote da Delta.io, acenando"
                style="width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply"
              />
            </div>
            <span
              style="
                font-family: 'Space Grotesk', sans-serif;
                font-weight: 600;
                font-size: 18px;
                padding-top: 8px;
              "
              >Oi, eu sou a Cajuína!</span
            >
            <span style="font-size: 14px; color: #64748b">Mascote da Delta.io</span>
          </div>
        </div>
      </div>
    </section>

    <!-- O QUE FAZEMOS -->
    <section
      style="
        position: relative;
        z-index: 3;
        background: #f6f8fb;
        box-shadow: 0 -14px 32px -18px rgba(15, 27, 45, 0.2);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 20px">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <span
              style="
                font-size: 13px;
                font-weight: 600;
                color: #1e3a8a;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >O que fazemos</span
            >
            <h3 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 700">
              Quatro frentes, uma mesma equipe
            </h3>
          </div>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
              gap: 18px;
            "
          >
            <a
              href="/servicos"
              class="hv-card"
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                text-decoration: none;
                color: #0f1b2d;
                box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #e6edff;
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
                  <path d="M4 5h16v11H9l-5 4z M8 9h8 M8 12h5"></path></svg
              ></span>
              <h4
                style="
                  margin: 0;
                  font-family: 'Space Grotesk', sans-serif;
                  font-size: 20px;
                  font-weight: 600;
                "
              >
                Transparência pública
              </h4>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Ferramentas para prefeituras e câmaras cumprirem a lei e falarem com o cidadão.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Ouvidoria</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >e-SIC</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Portal da Transparência</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Diário Oficial</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Carta de Serviços</span
                >
              </div>
              <span
                class="hv-more"
                style="
                  margin-top: auto;
                  padding-top: 4px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #1d4ed8;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                "
                >Ver serviços<svg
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
            <a
              href="/servicos"
              class="hv-card"
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                text-decoration: none;
                color: #0f1b2d;
                box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #ffebd9;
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
                    d="M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9z"
                  ></path></svg
              ></span>
              <h4
                style="
                  margin: 0;
                  font-family: 'Space Grotesk', sans-serif;
                  font-size: 20px;
                  font-weight: 600;
                "
              >
                Consultoria PNTP
              </h4>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Diagnóstico, adequação e acompanhamento do portal rumo ao Selo de Transparência.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Diagnóstico</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Plano de adequação</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Capacitação</span
                >
              </div>
              <span
                class="hv-more"
                style="
                  margin-top: auto;
                  padding-top: 4px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #1d4ed8;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                "
                >Ver serviços<svg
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
            <a
              href="/servicos"
              class="hv-card"
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                text-decoration: none;
                color: #0f1b2d;
                box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #e6edff;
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
                  ></path></svg
              ></span>
              <h4
                style="
                  margin: 0;
                  font-family: 'Space Grotesk', sans-serif;
                  font-size: 20px;
                  font-weight: 600;
                "
              >
                Presença digital
              </h4>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Sites e páginas para sua empresa ou instituição ser encontrada e gerar contatos.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Sites institucionais</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Lojas virtuais</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Landing pages</span
                >
              </div>
              <span
                class="hv-more"
                style="
                  margin-top: auto;
                  padding-top: 4px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #1d4ed8;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                "
                >Ver serviços<svg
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
            <a
              href="/servicos"
              class="hv-card"
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                text-decoration: none;
                color: #0f1b2d;
                box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #ffebd9;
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
                  <path d="M8 8l-4 4 4 4 M16 8l4 4-4 4 M13 5l-2 14"></path></svg
              ></span>
              <h4
                style="
                  margin: 0;
                  font-family: 'Space Grotesk', sans-serif;
                  font-size: 20px;
                  font-weight: 600;
                "
              >
                Sistemas e tecnologia
              </h4>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Sistemas sob medida, automações e cuidado contínuo com o que já está no ar.
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Sistemas web</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Automação</span
                ><span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    background: #f1f5f9;
                    padding: 5px 10px;
                    border-radius: 999px;
                  "
                  >Hospedagem</span
                >
              </div>
              <span
                class="hv-more"
                style="
                  margin-top: auto;
                  padding-top: 4px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #1d4ed8;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                "
                >Ver serviços<svg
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
          </div>
        </div>
      </div>
    </section>

    <!-- COMO TRABALHAMOS -->
    <section
      style="
        position: relative;
        z-index: 4;
        background: #ffffff;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 20px">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <span
              style="
                font-size: 13px;
                font-weight: 600;
                color: #1e3a8a;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >Como trabalhamos</span
            >
            <h3 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 700">
              O que você pode esperar da Delta.io
            </h3>
          </div>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr));
              gap: 18px;
            "
          >
            <div
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 24px;
                display: flex;
                gap: 16px;
                align-items: flex-start;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #e6edff;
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
                    d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21a7 7 0 0 1 14 0 M17 4a4 4 0 0 1 0 7 M22 21a7 7 0 0 0-4-6"
                  ></path></svg
              ></span>
              <div style="display: flex; flex-direction: column; gap: 6px">
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-weight: 600;
                    font-size: 19px;
                  "
                  >Atendimento próximo</span
                ><span style="font-size: 15px; line-height: 1.6; color: #475569"
                  >Um atendimento humanizado, que acompanha cada etapa do projeto junto com a sua
                  equipe.</span
                >
              </div>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 24px;
                display: flex;
                gap: 16px;
                align-items: flex-start;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #e6edff;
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
                  <path d="M4 20h4L19 9l-4-4L4 16z M14 6l4 4"></path></svg
              ></span>
              <div style="display: flex; flex-direction: column; gap: 6px">
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-weight: 600;
                    font-size: 19px;
                  "
                  >Feito sob medida</span
                ><span style="font-size: 15px; line-height: 1.6; color: #475569"
                  >Entendemos o desafio antes de propor a solução, em vez de encaixar um pacote
                  pronto.</span
                >
              </div>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 20px;
                padding: 24px;
                display: flex;
                gap: 16px;
                align-items: flex-start;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #e6edff;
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
                    d="M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4"
                  ></path></svg
              ></span>
              <div style="display: flex; flex-direction: column; gap: 6px">
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-weight: 600;
                    font-size: 19px;
                  "
                  >Do requisito à produção</span
                ><span style="font-size: 15px; line-height: 1.6; color: #475569"
                  >Do levantamento das necessidades à entrega em produção, com o mesmo time.</span
                >
              </div>
            </div>
            <div
              style="
                background: #fff;
                border: 2px solid #f59e4a;
                border-radius: 20px;
                padding: 24px;
                display: flex;
                gap: 16px;
                align-items: flex-start;
              "
            >
              <span
                style="
                  flex: none;
                  width: 48px;
                  height: 48px;
                  border-radius: 12px;
                  background: #ffebd9;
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
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4"></path></svg
              ></span>
              <div style="display: flex; flex-direction: column; gap: 6px">
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-weight: 600;
                    font-size: 19px;
                  "
                  >Suporte personalizado</span
                ><span style="font-size: 15px; line-height: 1.6; color: #475569"
                  >Uma equipe capacitada e eficiente, que conhece o seu projeto e resolve rápido
                  quando você precisa.</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PARA QUEM -->
    <section
      style="
        position: relative;
        z-index: 5;
        background: #f6f8fb;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 6px">
          <span
            style="
              font-size: 13px;
              font-weight: 600;
              color: #1e3a8a;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Para quem trabalhamos</span
          >
          <h2 style="margin: 0; font-size: 32px; line-height: 1.2; font-weight: 700">
            Setor público e privado
          </h2>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));
            gap: 18px;
          "
        >
          <div
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 18px;
              padding: 26px;
              display: flex;
              flex-direction: column;
              gap: 12px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <span
              style="
                flex: none;
                width: 48px;
                height: 48px;
                border-radius: 12px;
                background: #e6edff;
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
                <path d="M3 10 12 4l9 6M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Prefeituras e Câmaras</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Ferramentas de transparência, atendimento ao cidadão, sites institucionais e
              consultoria para o PNTP.
            </p>
          </div>
          <div
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 18px;
              padding: 26px;
              display: flex;
              flex-direction: column;
              gap: 12px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <span
              style="
                flex: none;
                width: 48px;
                height: 48px;
                border-radius: 12px;
                background: #ffebd9;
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
                <path d="M4 3h16v18H4z M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Empresas</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Sites, lojas virtuais, landing pages, sistemas sob medida, automações e hospedagem.
            </p>
          </div>
        </div>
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
            Vamos conversar sobre o seu projeto?
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #cbd5e1">
            Conte o que você precisa e respondemos com uma proposta feita para você.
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
