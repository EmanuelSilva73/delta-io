<script setup>
// Gerado a partir do design "ContatoForm" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import { whatsappNumber } from '../contact'
import HCaptcha from './HCaptcha.vue'
import cajuComemorando from '../../assets/cajuina/modelos/cajuina-comemorando.svg'

const props = defineProps({
  accent: { type: null, default: undefined },
  aud: { type: null, default: undefined },
  service: { type: null, default: undefined },
  modal: { type: null, default: undefined },
  onSent: { type: null, default: undefined },
})
const captchaOn = !!import.meta.env.VITE_WEB3FORMS_KEY

class Component extends DCLogic {
  state = { fAud: null, fService: '', sent: false, erro: '', zap: '' }
  renderVals() {
    // ===== Envio dos pedidos: Web3Forms (e-mail) + WhatsApp =====
    const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''
    const WHATSAPP = whatsappNumber() // VITE_WHATSAPP ou o WhatsApp de Sobre a Delta.io (painel)
    const keyOk = !!WEB3FORMS_KEY
    const zapOk = /^\d{12,13}$/.test(WHATSAPP)
    const enviarPedido = (form, assunto, linhas, extra) => {
      const texto = linhas.filter(Boolean).join('\n')
      const zap = zapOk ? 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto) : ''
      if (zap) {
        try {
          window.open(zap, '_blank', 'noopener')
        } catch {
          // navegador bloqueou a janela: a tela de confirmação mostra o botão do WhatsApp
        }
      }
      if (keyOk) {
        const dados = new FormData(form)
        const corpo = {
          access_key: WEB3FORMS_KEY,
          subject: assunto,
          from_name: 'Site Delta.io',
          botcheck: dados.get('botcheck') || '',
          ...extra,
        }
        const cap = dados.get('h-captcha-response')
        if (cap) corpo['h-captcha-response'] = cap
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(corpo),
        }).catch(() => {})
      }
      return zap
    }
    const lerForm = (e) => {
      const t = e && (e.currentTarget || e.target)
      return t && t.closest ? t.closest('form') : null
    }
    const accent = this.props.accent ?? '#1D4ED8'
    const fAud = this.state.fAud || this.props.aud || 'emp'
    const emp = [
      'Sites institucionais',
      'Lojas virtuais',
      'Landing pages para campanhas',
      'Sistemas web sob medida',
      'Automação e integrações',
      'Hospedagem e manutenção',
      'Ouvidoria',
    ]
    const pub = [
      'Ouvidoria',
      'e-SIC',
      'Portal da Transparência',
      'Diário Oficial',
      'Carta de Serviços',
      'Soluções personalizadas',
      'Site institucional',
      'Consultoria PNTP',
    ]
    const fServices = (fAud === 'emp' ? emp : pub).concat(['Outro / ainda não sei'])
    const preset =
      !this.state.fAud && this.props.service && fServices.includes(this.props.service)
        ? this.props.service
        : ''
    const fBtn =
      'min-height: 48px; border-radius: 10px; font: 600 15px Inter, system-ui, sans-serif; cursor: pointer; '
    const fOn = fBtn + 'background: #0F1B2D; color: #fff; border: 1px solid #0F1B2D'
    const fOff = fBtn + 'background: #fff; color: #0F1B2D; border: 1px solid #CBD5E1'
    const inModal = !!this.props.modal
    return {
      accent,
      inModal,
      inPage: !inModal,
      formOpen: !this.state.sent,
      formSent: this.state.sent,
      fEmpPressed: fAud === 'emp' ? 'true' : 'false',
      fPubPressed: fAud === 'pub' ? 'true' : 'false',
      fEmpStyle: fAud === 'emp' ? fOn : fOff,
      fPubStyle: fAud === 'pub' ? fOn : fOff,
      fPickEmp: () => this.setState({ fAud: 'emp', fService: '' }),
      fPickPub: () => this.setState({ fAud: 'pub', fService: '' }),
      fServices,
      fService: this.state.fService || preset || fServices[0],
      fPickService: (e) => this.setState({ fService: e.target.value }),
      fOrgLabel: fAud === 'emp' ? 'Empresa' : 'Prefeitura ou Câmara',
      fOrgPh: fAud === 'emp' ? 'Nome da empresa' : 'Ex.: Prefeitura de [cidade]',
      fechaSozinho: inModal && !this.state.zap,
      nomeOk: this.state.nome ? ', ' + this.state.nome : '',
      temErro: !!this.state.erro,
      erro: this.state.erro,
      temZap: !!this.state.zap,
      zapLink: this.state.zap || '#',
      fSubmit: (e) => {
        const form = lerForm(e)
        if (!form) return
        const d = new FormData(form)
        const v = (k) => String(d.get(k) || '').trim()
        if (!v('f-nome')) return this.setState({ erro: 'Informe o seu nome.' })
        if (!v('f-email') && !v('f-tel'))
          return this.setState({ erro: 'Informe um e-mail ou telefone para o retorno.' })
        if (!d.get('consentimento'))
          return this.setState({ erro: 'Marque a concordância com o uso dos dados para enviar.' })
        if (
          keyOk &&
          form.querySelector('[name="h-captcha-response"]') &&
          !d.get('h-captcha-response')
        )
          return this.setState({ erro: 'Confirme a verificação "Sou humano" para enviar.' })
        const quem = fAud === 'emp' ? 'Empresa' : 'Prefeitura ou Câmara'
        const servico = this.state.fService || preset || fServices[0]
        const zap = enviarPedido(
          form,
          'Nova solicitação de proposta: ' + servico + ' — ' + (v('f-org') || v('f-nome')),
          [
            '*Nova solicitação de proposta — Delta.io*',
            'Nome: ' + v('f-nome'),
            v('f-org') && quem + ': ' + v('f-org'),
            'Serviço: ' + servico,
            v('f-email') && 'E-mail: ' + v('f-email'),
            v('f-tel') && 'Telefone: ' + v('f-tel'),
            v('descricao') && 'Mensagem: ' + v('descricao'),
          ],
          {
            nome: v('f-nome'),
            publico: quem,
            organizacao: v('f-org'),
            servico,
            email: v('f-email'),
            telefone: v('f-tel'),
            mensagem: v('descricao'),
          },
        )
        this.setState({ sent: true, erro: '', zap, nome: v('f-nome').split(' ')[0] })
        if (!zap && this.props.onSent) this.props.onSent()
      },
      fReset: () => this.setState({ sent: false, zap: '' }),
    }
  }
}

const v = useDCLogic(Component, props)
</script>

<template>
  <div
    style="
      box-sizing: border-box;
      width: 100%;
      font-family: Inter, system-ui, sans-serif;
      background: #ffffff;
      color: #0f1b2d;
      border-radius: 20px;
      padding: 32px;
      box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.6);
    "
  >
    <template v-if="v.formOpen">
      <form
        aria-label="Formulário de contato"
        style="margin: 0; position: relative; display: flex; flex-direction: column; gap: 18px"
      >
        <input
          type="checkbox"
          name="botcheck"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
          style="position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0"
        />
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span
            style="
              font-family: 'Space Grotesk', sans-serif;
              font-size: 22px;
              font-weight: 600;
              padding-right: 56px;
            "
            >Conte o que você precisa</span
          >
          <span style="font-size: 14px; color: #64748b"
            >Respondemos de segunda a sexta, das 8h às 18h.</span
          >
        </div>
        <fieldset
          style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: 8px"
        >
          <legend style="font-size: 13px; font-weight: 600; color: #334155; padding: 0 0 8px">
            A solução é para
          </legend>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
              gap: 10px;
            "
          >
            <button
              class="hv-press"
              type="button"
              :aria-pressed="v.fEmpPressed"
              @click="v.fPickEmp"
              :style="v.fEmpStyle"
            >
              Empresa
            </button>
            <button
              class="hv-press"
              type="button"
              :aria-pressed="v.fPubPressed"
              @click="v.fPickPub"
              :style="v.fPubStyle"
            >
              Prefeitura ou Câmara
            </button>
          </div>
        </fieldset>
        <label for="f-servico" style="display: flex; flex-direction: column; gap: 6px"
          ><span style="font-size: 13px; font-weight: 600; color: #334155"
            >Serviço de interesse</span
          >
          <select
            id="f-servico"
            name="servico"
            :value="v.fService"
            @change="v.fPickService"
            style="
              min-height: 48px;
              box-sizing: border-box;
              width: 100%;
              padding: 0 14px;
              border: 1px solid #cbd5e1;
              border-radius: 10px;
              font:
                400 15px Inter,
                system-ui,
                sans-serif;
              color: #0f1b2d;
              background: #fff;
              cursor: pointer;
            "
          >
            <template v-for="(o, oIndex) in v.fServices" :key="oIndex"
              ><option :value="o">{{ o }}</option></template
            >
          </select></label
        >
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
            gap: 14px;
          "
        >
          <label for="f-nome" style="display: flex; flex-direction: column; gap: 6px"
            ><span style="font-size: 13px; font-weight: 600; color: #334155">Nome</span
            ><input
              id="f-nome"
              name="f-nome"
              type="text"
              placeholder="Seu nome"
              autocomplete="name"
              style="
                min-height: 48px;
                box-sizing: border-box;
                width: 100%;
                padding: 0 14px;
                border: 1px solid #cbd5e1;
                border-radius: 10px;
                font:
                  400 15px Inter,
                  system-ui,
                  sans-serif;
                color: #0f1b2d;
                background: #fff;
              "
          /></label>
          <label for="f-org" style="display: flex; flex-direction: column; gap: 6px"
            ><span style="font-size: 13px; font-weight: 600; color: #334155">{{ v.fOrgLabel }}</span
            ><input
              id="f-org"
              name="f-org"
              type="text"
              :placeholder="v.fOrgPh"
              autocomplete="organization"
              style="
                min-height: 48px;
                box-sizing: border-box;
                width: 100%;
                padding: 0 14px;
                border: 1px solid #cbd5e1;
                border-radius: 10px;
                font:
                  400 15px Inter,
                  system-ui,
                  sans-serif;
                color: #0f1b2d;
                background: #fff;
              "
          /></label>
          <label for="f-email" style="display: flex; flex-direction: column; gap: 6px"
            ><span style="font-size: 13px; font-weight: 600; color: #334155">E-mail</span
            ><input
              id="f-email"
              name="f-email"
              type="email"
              placeholder="voce@exemplo.com.br"
              autocomplete="email"
              style="
                min-height: 48px;
                box-sizing: border-box;
                width: 100%;
                padding: 0 14px;
                border: 1px solid #cbd5e1;
                border-radius: 10px;
                font:
                  400 15px Inter,
                  system-ui,
                  sans-serif;
                color: #0f1b2d;
                background: #fff;
              "
          /></label>
          <label for="f-tel" style="display: flex; flex-direction: column; gap: 6px"
            ><span style="font-size: 13px; font-weight: 600; color: #334155"
              >Telefone ou WhatsApp</span
            ><input
              id="f-tel"
              name="f-tel"
              type="tel"
              placeholder="(00) 00000-0000"
              autocomplete="tel"
              style="
                min-height: 48px;
                box-sizing: border-box;
                width: 100%;
                padding: 0 14px;
                border: 1px solid #cbd5e1;
                border-radius: 10px;
                font:
                  400 15px Inter,
                  system-ui,
                  sans-serif;
                color: #0f1b2d;
                background: #fff;
              "
          /></label>
        </div>
        <label for="f-desc" style="display: flex; flex-direction: column; gap: 6px"
          ><span style="font-size: 13px; font-weight: 600; color: #334155"
            >Descreva brevemente o que você precisa</span
          >
          <textarea
            id="f-desc"
            name="descricao"
            rows="4"
            maxlength="600"
            placeholder="Ex.: queremos um site novo com área de notícias e integração com o WhatsApp."
            style="
              min-height: 48px;
              box-sizing: border-box;
              width: 100%;
              padding: 0 14px;
              border: 1px solid #cbd5e1;
              border-radius: 10px;
              font:
                400 15px Inter,
                system-ui,
                sans-serif;
              color: #0f1b2d;
              background: #fff;
              padding: 12px 14px;
              min-height: 112px;
              resize: vertical;
              line-height: 1.5;
            "
          ></textarea>
        </label>
        <label
          style="
            display: flex;
            gap: 10px;
            align-items: flex-start;
            font-size: 13px;
            line-height: 1.5;
            color: #475569;
            cursor: pointer;
          "
          ><input
            type="checkbox"
            name="consentimento"
            :style="`width: 20px; height: 20px; margin: 0; flex: none; accent-color: ${v.accent}`"
          /><span
            >Concordo com o uso dos meus dados para receber o retorno deste contato, conforme a
            <a href="/politica-de-privacidade" target="_blank" rel="noopener"
              >Política de privacidade</a
            >
            e a LGPD.</span
          ></label
        >
        <HCaptcha v-if="captchaOn" />
        <template v-if="v.temErro"
          ><p
            role="alert"
            style="
              margin: 0;
              font-size: 14px;
              color: #b42318;
              background: #fef3f2;
              border: 1px solid #fecdca;
              border-radius: 10px;
              padding: 10px 14px;
            "
          >
            {{ v.erro }}
          </p></template
        >
        <button
          class="hv-primary"
          type="button"
          @click="v.fSubmit"
          :style="`min-height: 52px; border: 0; border-radius: 12px; background: ${v.accent}; color: #fff; font: 600 16px Inter, system-ui, sans-serif; cursor: pointer`"
        >
          Enviar solicitação
        </button>
      </form>
    </template>
    <template v-if="v.formSent">
      <div
        role="status"
        style="
          min-height: 560px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          text-align: center;
        "
      >
        <div
          style="
            position: relative;
            width: 172px;
            height: 172px;
            border-radius: 50%;
            background: radial-gradient(
              circle at 50% 58%,
              #ffebd9 0%,
              #fff6ee 58%,
              rgba(255, 246, 238, 0) 71%
            );
            display: flex;
            align-items: center;
            justify-content: center;
          "
        >
          <img
            :src="cajuComemorando"
            alt="Cajuína, a mascote da Delta.io, comemorando o envio do pedido"
            width="150"
            height="150"
            style="width: 150px; height: 150px"
          />
          <span
            aria-hidden="true"
            style="
              position: absolute;
              right: 14px;
              bottom: 16px;
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: #16a34a;
              border: 3px solid #fff;
              color: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 6px 16px -6px rgba(22, 163, 74, 0.6);
            "
            ><svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m5 12 5 5 9-10"></path></svg
          ></span>
        </div>
        <span
          style="
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #16a34a;
          "
          >Pedido enviado</span
        >
        <span
          style="
            font-family: 'Space Grotesk', sans-serif;
            font-size: 24px;
            font-weight: 600;
            line-height: 1.25;
            max-width: 400px;
          "
          >Obrigado{{ v.nomeOk }}! Seu pedido chegou até a gente.</span
        >
        <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569; max-width: 400px">
          A Cajuína já entregou tudo para a nossa equipe. Veja o que acontece agora:
        </p>
        <ol
          aria-label="O que acontece agora"
          style="
            list-style: none;
            margin: 4px 0 0;
            padding: 16px 18px;
            width: 100%;
            max-width: 380px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 10px;
            text-align: left;
            font-size: 14px;
            line-height: 1.5;
            color: #334155;
            background: #f8fafc;
            border: 1px solid #e3e8f0;
            border-radius: 14px;
          "
        >
          <li style="display: flex; align-items: flex-start; gap: 12px">
            <span
              style="
                flex: none;
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: #e6edff;
                color: #1d4ed8;
                font-size: 13px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              >1</span
            ><span style="padding-top: 3px">Analisamos o que você precisa.</span>
          </li>
          <li style="display: flex; align-items: flex-start; gap: 12px">
            <span
              style="
                flex: none;
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: #e6edff;
                color: #1d4ed8;
                font-size: 13px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              >2</span
            ><span style="padding-top: 3px"
              >Entramos em contato pelo e-mail ou telefone informado.</span
            >
          </li>
          <li style="display: flex; align-items: flex-start; gap: 12px">
            <span
              style="
                flex: none;
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: #e6edff;
                color: #1d4ed8;
                font-size: 13px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              >3</span
            ><span style="padding-top: 3px">Enviamos a proposta com prazos e valores.</span>
          </li>
        </ol>
        <span style="font-size: 13px; color: #64748b"
          >Atendimento de segunda a sexta, das 8h às 18h.</span
        >
        <template v-if="v.temZap"
          ><p
            style="margin: 0; font-size: 14px; line-height: 1.6; color: #475569; max-width: 360px"
          >
            Abrimos o WhatsApp com a sua mensagem pronta. Se ele não abriu, use o botão abaixo.
          </p></template
        >
        <template v-if="v.temZap"
          ><a
            class="hv-primary"
            :href="v.zapLink"
            target="_blank"
            rel="noopener"
            style="
              min-height: 48px;
              padding: 0 20px;
              border-radius: 12px;
              background: #16a34a;
              color: #fff;
              font:
                600 15px Inter,
                system-ui,
                sans-serif;
              text-decoration: none;
              display: flex;
              align-items: center;
              gap: 8px;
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
              <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"></path></svg
            >Abrir o WhatsApp</a
          ></template
        >
        <template v-if="v.inPage"
          ><button
            class="hv-soft"
            type="button"
            @click="v.fReset"
            style="
              min-height: 44px;
              padding: 0 20px;
              border-radius: 10px;
              border: 1px solid #cbd5e1;
              background: #fff;
              color: #0f1b2d;
              font:
                600 14px Inter,
                system-ui,
                sans-serif;
              cursor: pointer;
            "
          >
            Enviar outra solicitação
          </button></template
        >
        <template v-if="v.fechaSozinho"
          ><span style="font-size: 14px; color: #64748b"
            >Esta janela vai fechar em instantes.</span
          ></template
        >
      </div>
    </template>
  </div>
</template>
