<script setup>
// Gerado a partir do design "PortalTransparencia" (Claude Design). Estilos em src/site/site.css.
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
              Portal da Transparência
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
          Portal da Transparência
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Um portal completo para a prefeitura ou a câmara publicar receitas, despesas, contratos,
          licitações, servidores e as demais informações exigidas, de forma clara e fácil de
          pesquisar pelo cidadão.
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
            Tudo o que o cidadão precisa encontrar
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
                <path d="M4 20V10 M10 20V4 M16 20v-7 M22 20H2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Receitas e despesas</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Execução orçamentária e financeira detalhada e atualizada, como pede a Lei da
              Transparência.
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Licitações e contratos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Editais, resultados, contratos e aditivos publicados e organizados por ano.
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
                  d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21a7 7 0 0 1 14 0 M17 4a4 4 0 0 1 0 7 M22 21a7 7 0 0 0-4-6"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Servidores e folha</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Quadro de pessoal, cargos e remuneração, com filtros por órgão e período.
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
                <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Busca e filtros</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              O cidadão encontra o que procura por palavra, data, órgão ou tipo de informação.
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
                <path d="M12 4v11 M7 10l5 5 5-5 M4 20h16"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Dados abertos</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Download das informações em formatos abertos, como planilhas, para quem quer analisar.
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Pensado para o PNTP</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Estrutura alinhada aos critérios avaliados pelos Tribunais de Contas.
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
                  d="M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9z"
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

    <!-- LEI -->
    <section
      style="
        position: relative;
        z-index: 3;
        background: #f6f8fb;
        box-shadow: 0 -14px 32px -18px rgba(15, 27, 45, 0.2);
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
              >LC nº 131/2009 · LAI</span
            >
          </div>
          <div
            style="flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 8px"
          >
            <h2 style="margin: 0; font-size: 26px; line-height: 1.2; font-weight: 700">
              Publicar em tempo real é obrigação
            </h2>
            <p style="margin: 0; font-size: 16px; line-height: 1.65; color: #475569">
              A Lei da Transparência (LC nº 131/2009) incluiu na LRF a obrigação de divulgar na
              internet, em tempo real, informações detalhadas sobre receitas e despesas. A Lei de
              Acesso à Informação também exige a divulgação ativa de informações de interesse
              coletivo.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- PARA QUEM -->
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
              Transparência da gestão municipal, com receitas, despesas, contratos e pessoal.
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
              Transparência do Legislativo: despesas, contratos, verbas e servidores da câmara.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAMADA -->
    <section
      style="
        position: relative;
        z-index: 5;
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
            Quer saber mais sobre Portal da Transparência?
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
            service="Portal da Transparência"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
