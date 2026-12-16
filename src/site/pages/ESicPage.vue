<script setup>
// Gerado a partir do design "e-SIC" (Claude Design). Estilos em src/site/site.css.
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
              e-SIC: Serviço de Informação ao Cidadão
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
          e-SIC: Serviço de Informação ao Cidadão
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          O e-SIC é o canal para o cidadão pedir informações públicas à prefeitura ou à câmara,
          conforme a Lei de Acesso à Informação. Diferente da ouvidoria, ele é dedicado aos pedidos
          de informação, com protocolo individual, acompanhamento de cada etapa e relatórios.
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
            >Como funciona</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Pedido de informação simples, com prazo e protocolo
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            O cidadão pede a informação pela internet, sem precisar justificar o motivo, e acompanha
            o pedido até a resposta. A instituição organiza os atendimentos e cumpre os prazos da
            Lei de Acesso à Informação.
          </p>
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
                <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">
              Pedido de informação online
            </h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Formulário simples para o cidadão pedir qualquer informação pública ao órgão.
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
                <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z M10 7v10"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Protocolo individual</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Cada pedido recebe um número único para consulta e acompanhamento.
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Controle de prazos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Resposta em até 20 dias, prorrogáveis por mais 10 com justificativa, como define a
              LAI.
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
                <path d="M4 12h12 M12 6l6 6-6 6 M20 5v14"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Recursos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Se o pedido for negado, o cidadão pode recorrer, e o sistema registra cada instância.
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
                <path d="M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Classificação de sigilo</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Registro do grau de sigilo das informações restritas, com prazo e fundamento.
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
                <path d="M4 20V10 M10 20V4 M16 20v-7 M22 20H2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Relatórios estatísticos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Números de pedidos, respostas, prazos e negativas, prontos para publicar no portal.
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

    <!-- SIGILO -->
    <section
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
          padding: 80px 32px;
          display: flex;
          flex-direction: column;
          gap: 28px;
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
            >Classificação de sigilo</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Informações classificadas conforme a LAI
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            A regra é a publicidade. Quando uma informação precisa de restrição, o sistema registra
            o grau de sigilo e o prazo, para que tudo fique documentado e possa ser divulgado quando
            o prazo terminar.
          </p>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
            gap: 14px;
          "
        >
          <div
            style="
              border-radius: 16px;
              padding: 22px;
              background: #f1f5f9;
              display: flex;
              flex-direction: column;
              gap: 6px;
            "
          >
            <span style="font-weight: 600; font-size: 18px">Reservada</span
            ><span style="font-size: 15px; color: #475569">Sigilo de até 5 anos</span>
          </div>
          <div
            style="
              border-radius: 16px;
              padding: 22px;
              background: #ffebd9;
              display: flex;
              flex-direction: column;
              gap: 6px;
            "
          >
            <span style="font-weight: 600; font-size: 18px">Secreta</span
            ><span style="font-size: 15px; color: #7a3410">Sigilo de até 15 anos</span>
          </div>
          <div
            style="
              border-radius: 16px;
              padding: 22px;
              background: #0f1b2d;
              color: #fff;
              display: flex;
              flex-direction: column;
              gap: 6px;
            "
          >
            <span style="font-weight: 600; font-size: 18px">Ultrassecreta</span
            ><span style="font-size: 15px; color: #cbd5e1">Sigilo de até 25 anos</span>
          </div>
        </div>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #64748b">
          Prazos máximos previstos no art. 24 da Lei de Acesso à Informação. Informações pessoais
          seguem regras próprias de proteção.
        </p>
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
            e-SIC para prefeituras e câmaras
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
              Atendimento aos pedidos de informação sobre a gestão municipal.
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
              Pedidos sobre a atividade legislativa, despesas e atos da câmara.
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
            <a
              class="hv-nav"
              href="/ouvidoria"
              style="
                margin-top: auto;
                padding-top: 6px;
                font-size: 15px;
                font-weight: 600;
                color: #1d4ed8;
                text-decoration: none;
              "
              >Conhecer a Ouvidoria →</a
            >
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
            Quer saber mais sobre e-SIC?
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
            service="e-SIC"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
