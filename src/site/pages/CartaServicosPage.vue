<script setup>
// Gerado a partir do design "CartaServicos" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import ContatoForm from '../components/ContatoForm.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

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

    <!-- TOPO DA PÁGINA -->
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
            <li>
              <a class="hv-nav" href="/" style="color: #cbd5e1; text-decoration: none"
                >Prefeituras e Câmaras</a
              >
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style="color: #ffffff; font-weight: 600">
              Carta de Serviços ao Usuário
            </li>
          </ol>
        </nav>
        <span
          style="
            align-self: flex-start;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #fed7aa;
            background: rgba(245, 158, 74, 0.12);
            border: 1px solid rgba(245, 158, 74, 0.45);
            padding: 8px 14px;
            border-radius: 999px;
          "
          >Solução para prefeituras e câmaras</span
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
          Carta de Serviços ao Usuário
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Todos os serviços ao cidadão em um só lugar: o que é cada serviço, quem pode pedir,
          documentos necessários, prazos, onde e como solicitar.
        </p>
      </div>
    </section>

    <!-- RECURSOS -->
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
          gap: 36px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 12px">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #1d4ed8;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Recursos</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Cada serviço explicado de forma simples
          </h2>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Catálogo de serviços</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Todos os serviços da instituição organizados por tema e secretaria.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Requisitos e documentos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O que o cidadão precisa levar ou enviar para pedir cada serviço.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Prazos e etapas</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Quanto tempo leva e quais são as etapas até a conclusão.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Onde e como solicitar</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Locais, horários e canais de atendimento, presenciais e online.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Busca por tema</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O cidadão encontra o serviço pelo nome ou pelo assunto.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                <path d="M4 20h4L19 9l-4-4L4 16z M14 6l4 4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Atualização fácil</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              A equipe atualiza as informações sem depender de programador.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                  d="M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M5 9l7 2 7-2 M12 11v4 M9 21l3-6 3 6"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Acessível para todos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Funciona no celular e segue boas práticas de acessibilidade: contraste, leitura de
              tela e navegação pelo teclado.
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
              box-shadow: 0 22px 44px -24px rgba(15, 27, 45, 0.34);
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
                  d="M4 14v-2a8 8 0 0 1 16 0v2 M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2z M20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2z M17 16v1a3 3 0 0 1-3 3h-2"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Suporte da Delta.io</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Equipe capacitada para tirar dúvidas, orientar e resolver problemas, de segunda a
              sexta, das 8h às 18h.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- NA PALMA DA MÃO -->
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
          gap: 36px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 12px">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #1d4ed8;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Serviços na palma da mão</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            A prefeitura mais perto do cidadão
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            Com a Carta de Serviços da Delta.io, a prefeitura disponibiliza seus serviços na palma
            da mão do cidadão. O mesmo conteúdo funciona em celulares, tablets e totens de
            autoatendimento, sempre atualizado em um só lugar.
          </p>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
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
                <path d="M8 3h8v18H8z M11 18h2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">No celular</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O cidadão consulta os serviços e como solicitá-los de onde estiver, sem precisar ir
              até a prefeitura.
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
                <path d="M5 3h14v18H5z M11 18h2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Em tablets</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Atendentes e agentes usam tablets para orientar o cidadão no balcão ou em ações nos
              bairros.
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
                <path d="M7 3h10v12H7z M10 15v4 M14 15v4 M6 21h12 M10 7h4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">
              Em totens de autoatendimento
            </h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Totens em prédios públicos para o cidadão encontrar o serviço e as informações
              sozinho.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- LEI -->
    <section
      style="
        position: relative;
        z-index: 4;
        background: #ffffff;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div style="max-width: 1200px; margin: 0 auto; padding: 64px 32px">
        <div
          style="
            background: #fff8f1;
            border: 1px solid #f3e6da;
            border-radius: 20px;
            padding: 32px 36px;
            display: flex;
            flex-wrap: wrap;
            gap: 16px 40px;
            align-items: center;
          "
        >
          <div style="flex: 0 0 auto; display: flex; flex-direction: column; gap: 6px">
            <span
              style="
                font-size: 13px;
                font-weight: 600;
                color: #b4530f;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              "
              >O que a lei exige</span
            >
            <span
              style="
                align-self: flex-start;
                font-size: 13px;
                font-weight: 700;
                color: #7a3410;
                background: #ffebd9;
                padding: 6px 12px;
                border-radius: 999px;
              "
              >Lei nº 13.460/2017 · art. 7º</span
            >
          </div>
          <div
            style="flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 8px"
          >
            <h2 style="margin: 0; font-size: 26px; line-height: 1.2; font-weight: 700">
              A Carta de Serviços é obrigatória
            </h2>
            <p style="margin: 0; font-size: 16px; line-height: 1.65; color: #475569">
              A Lei nº 13.460/2017, que vale também para os municípios, determina em seu art. 7º que
              os órgãos e entidades divulguem a Carta de Serviços ao Usuário, informando os serviços
              prestados, as formas de acesso e os compromissos de atendimento. Além de obrigatória,
              a Carta de Serviços também é avaliada no PNTP e conta pontos para o índice de
              transparência do portal.
            </p>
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
          gap: 36px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 12px">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #1d4ed8;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Para quem é</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Para quem é esta solução
          </h2>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Prefeituras</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Todos os serviços das secretarias municipais em um só lugar.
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
                <path d="M4 21h16M6 21V11h12v10M12 3v4M8 11V8h8v3"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Câmaras Municipais</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Serviços e atendimentos oferecidos pela câmara à população.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAMADA -->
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
            Quer saber mais sobre Carta de Serviços ao Usuário?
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
            aud="pub"
            service="Carta de Serviços"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
