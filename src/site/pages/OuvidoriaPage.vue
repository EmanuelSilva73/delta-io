<script setup>
// Gerado a partir do design "Ouvidoria" (Claude Design). Estilos em src/site/site.css.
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
              <a class="hv-nav" href="/" style="color: #cbd5e1; text-decoration: none">Soluções</a>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style="color: #ffffff; font-weight: 600">
              Ouvidoria municipal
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
          >Para órgãos públicos e empresas</span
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
          Ouvidoria municipal
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          A ouvidoria é o canal de atendimento ao cidadão. Por ela, prefeituras, câmaras e também
          empresas privadas se comunicam diretamente com as pessoas: recebem solicitações, elogios,
          sugestões, reclamações e denúncias, com protocolo e acompanhamento em cada etapa.
        </p>
      </div>
    </section>

    <!-- TIPOS DE MANIFESTAÇÃO -->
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
            >O que o cidadão pode fazer</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Cinco tipos de manifestação em um só canal
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            Pela ouvidoria, o cidadão fala diretamente com a instituição. Cada manifestação é
            registrada, encaminhada ao setor responsável e respondida dentro do prazo.
          </p>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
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
                <path
                  d="M14 7a4 4 0 0 0-5.6 4.9L4 16.3V20h3.7l4.4-4.4A4 4 0 0 0 17 10l-2.5 2.5-2-2L15 8"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Solicitação de serviço</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Pedido de um serviço ou de uma providência, como reparo de iluminação, limpeza ou
              atendimento.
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
                  d="M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9z"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Elogio</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Reconhecimento de um bom atendimento ou de um serviço bem prestado.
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
                  d="M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Sugestão</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Ideias para melhorar serviços, processos e o atendimento à população.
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
                <path d="M4 5h16v11H9l-5 4z M8 9h8 M8 12h5"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Reclamação</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Insatisfação com um serviço ou atendimento, para que a instituição corrija o problema.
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
                  d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Denúncia</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Comunicação de irregularidades, com proteção ao denunciante.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- COMO FUNCIONA -->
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
            >Como funciona</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Transparência em cada etapa do atendimento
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
                  d="M3 9c0-2 4-3 9-3s9 1 9 3-1 7-4 7-3-2-5-2-2 2-5 2-4-5-4-7z M8 11h.01 M16 11h.01"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Anônima ou identificada</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O cidadão escolhe se quer se identificar ou registrar a manifestação de forma anônima.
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
                <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z M10 7v10"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Protocolo individual</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Cada manifestação recebe um número de protocolo único para consulta.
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
                <path d="M5 12h3l3 7 3-14 3 7h2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">
              Acompanhamento de cada etapa
            </h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Com o protocolo, o cidadão consulta o andamento até a resposta final.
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
                <path d="M4 20V10 M10 20V4 M16 20v-7 M22 20H2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Relatórios gerenciais</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              A instituição acompanha volumes, prazos, temas e setores em relatórios prontos.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- PRAZOS E OUVIDOR -->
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
            >Prazos e acompanhamento do ouvidor</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Cada manifestação tem prazo e um responsável
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            No setor público, a Lei nº 13.460/2017 define os prazos da ouvidoria. O ouvidor
            acompanha cada manifestação, do registro à resposta final, e garante que os prazos sejam
            cumpridos.
          </p>
        </div>
        <div
          role="img"
          aria-label="Prazo de resposta: 30 dias, prorrogáveis uma vez por mais 30, no máximo 60 dias"
          style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px"
        >
          <div
            style="
              background: #1d4ed8;
              color: #fff;
              border-radius: 14px 0 0 14px;
              padding: 18px 22px;
              display: flex;
              flex-direction: column;
              gap: 2px;
            "
          >
            <span
              style="font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700"
              >30 dias</span
            ><span style="font-size: 14px; color: #dce6ff">Prazo para a resposta final</span>
          </div>
          <div
            style="
              background: #e6edff;
              color: #1e3a8a;
              border-radius: 0 14px 14px 0;
              padding: 18px 22px;
              display: flex;
              flex-direction: column;
              gap: 2px;
            "
          >
            <span
              style="font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700"
              >+30 dias</span
            ><span style="font-size: 14px"
              >Prorrogação única, com justificativa · máximo de 60 dias</span
            >
          </div>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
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
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Resposta em até 30 dias</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              A decisão final chega ao cidadão em até 30 dias, prorrogáveis uma única vez por igual
              período, com justificativa.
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
                <path d="M4 7h7v10H4z M13 7h7v10h-7z M11 12h2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Prazo para os setores</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O ouvidor pode pedir informações aos setores, que têm até 20 dias para responder,
              prorrogáveis uma vez.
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
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Ouvidor acompanha tudo</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Recebe, analisa, encaminha ao setor certo, cobra as respostas e envia a resposta final
              ao cidadão.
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
                <path d="M4 5h16v14H4z M4 9h16 M8 13h3 M8 16h6"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Painel de prazos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Em um só lugar, o ouvidor vê as manifestações abertas, os setores envolvidos e quanto
              falta para cada prazo.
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
            Ouvidoria para o setor público e para empresas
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
              Atendimento ao cidadão sobre os serviços municipais, como pede a Lei nº 13.460/2017.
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
              Um canal direto entre a população e o Poder Legislativo do município.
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
                <path d="M4 3h16v18H4z M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Empresas privadas</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Ouvidoria e SAC para ouvir clientes, tratar reclamações e melhorar o atendimento.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- OUVIDORIA x E-SIC -->
    <section
      style="
        position: relative;
        z-index: 6;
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
          gap: 32px;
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
            >Ouvidoria ou e-SIC?</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Dois canais diferentes, que se completam
          </h2>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr));
            gap: 18px;
          "
        >
          <div
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 18px;
              padding: 28px;
              display: flex;
              flex-direction: column;
              gap: 14px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <h3 style="margin: 0; font-size: 24px; font-weight: 600">Ouvidoria</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Canal de atendimento e comunicação entre o cidadão e a instituição.
            </p>
            <ul
              style="
                margin: 0;
                padding: 0;
                list-style: none;
                display: flex;
                flex-direction: column;
                gap: 10px;
                font-size: 15px;
                line-height: 1.5;
                color: #334155;
              "
            >
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Solicitação de serviço, elogio, sugestão, reclamação e denúncia</span>
              </li>
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Para órgãos públicos e empresas privadas</span>
              </li>
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Base legal no setor público: Lei nº 13.460/2017</span>
              </li>
            </ul>
          </div>
          <div
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 18px;
              padding: 28px;
              display: flex;
              flex-direction: column;
              gap: 14px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <h3 style="margin: 0; font-size: 24px; font-weight: 600">e-SIC</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Canal para pedir informações públicas ao órgão.
            </p>
            <ul
              style="
                margin: 0;
                padding: 0;
                list-style: none;
                display: flex;
                flex-direction: column;
                gap: 10px;
                font-size: 15px;
                line-height: 1.5;
                color: #334155;
              "
            >
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Pedidos de acesso à informação</span>
              </li>
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Para prefeituras, câmaras e demais órgãos públicos</span>
              </li>
              <li style="display: flex; gap: 10px; align-items: flex-start">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4ED8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                  style="flex: none; margin-top: 4px"
                >
                  <path d="m5 12 5 5 9-10"></path></svg
                ><span>Base legal: Lei de Acesso à Informação (Lei nº 12.527/2011)</span>
              </li>
            </ul>
            <a
              class="hv-nav"
              href="/e-sic"
              style="
                margin-top: auto;
                padding-top: 6px;
                font-size: 15px;
                font-weight: 600;
                color: #1d4ed8;
                text-decoration: none;
              "
              >Conhecer o e-SIC →</a
            >
          </div>
        </div>
        <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
          Nos dois canais o cidadão recebe um número de protocolo individual, acompanha cada etapa
          do atendimento e a instituição conta com relatórios gerenciais.
        </p>
      </div>
    </section>

    <!-- CHAMADA -->
    <section
      style="
        position: relative;
        z-index: 7;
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
            Quer saber mais sobre Ouvidoria municipal?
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
            service="Ouvidoria"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
