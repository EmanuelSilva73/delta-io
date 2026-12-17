<script setup>
// Gerado a partir do design "Hospedagem" (Claude Design). Estilos em src/site/site.css.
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
              <a class="hv-nav" href="/" style="color: #cbd5e1; text-decoration: none">Empresas</a>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style="color: #ffffff; font-weight: 600">
              Hospedagem e manutenção de sites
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
            color: #bfd3ff;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(191, 211, 255, 0.35);
            padding: 8px 14px;
            border-radius: 999px;
          "
          >Solução para empresas</span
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
          Hospedagem e manutenção de sites
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Cuidamos do seu site depois de pronto: hospedagem, atualizações, backups e ajustes quando
          você precisar.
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
            >O que está incluso</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Seu site sempre no ar e atualizado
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
                <path
                  d="M4 5h16v6H4z M4 13h16v6H4z M8 8h.01 M8 16h.01 M12 8h4 M12 16h4"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Hospedagem</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Servidores confiáveis para o site carregar rápido.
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
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Certificado de segurança</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              HTTPS ativo para proteger os visitantes.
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
                <path d="M12 3a9 9 0 1 0 9 9 M21 3v6h-6 M12 8v4l3 2"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Backups</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Cópias de segurança para recuperar o site se algo der errado.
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
                  d="M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Atualizações</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Sistema e componentes do site sempre em dia.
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
                  d="M14 7a4 4 0 0 0-5.6 4.9L4 16.3V20h3.7l4.4-4.4A4 4 0 0 0 17 10l-2.5 2.5-2-2L15 8"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Ajustes e mudanças</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Pequenas alterações de conteúdo e layout quando você precisar.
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
                <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Monitoramento</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Acompanhamos se o site está no ar e agimos rápido.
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
                  d="M14 7a4 4 0 0 0-5.6 4.9L4 16.3V20h3.7l4.4-4.4A4 4 0 0 0 17 10l-2.5 2.5-2-2L15 8"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Sem preocupação técnica</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Você cuida do seu negócio enquanto a Delta.io cuida da parte técnica do site.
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

    <!-- PARA QUEM -->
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Sites feitos pela Delta.io</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Continuidade e cuidado depois da entrega.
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
                <path
                  d="M4 5h16v6H4z M4 13h16v6H4z M8 8h.01 M8 16h.01 M12 8h4 M12 16h4"
                ></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">Sites que você já tem</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              Assumimos a hospedagem e a manutenção do seu site atual.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAMADA -->
    <section
      style="
        position: relative;
        z-index: 4;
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
            Quer saber mais sobre Hospedagem e manutenção de sites?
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
            service="Hospedagem e manutenção"
            :modal="true"
            :on-sent="v.onSent"
          />
        </div>
      </div>
    </template>
  </div>
</template>
