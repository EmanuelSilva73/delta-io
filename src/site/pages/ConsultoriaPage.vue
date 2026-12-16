<script setup>
// Gerado a partir do design "Consultoria" (Claude Design). Estilos em src/site/site.css.
import { DCLogic, useDCLogic } from '../dc'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { whatsappHref, whatsappNumber } from '../contact'
import HCaptcha from '../components/HCaptcha.vue'
import cajuComemorando from '../../assets/cajuina/modelos/cajuina-comemorando.svg'

const props = {}
const captchaOn = !!import.meta.env.VITE_WEB3FORMS_KEY

class Component extends DCLogic {
  state = { step: 0, tipo: 'pref', selo: 'diamante', sent: false, erro: '', zap: '' }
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
    const etapas = [
      {
        n: '1',
        short: 'Diagnóstico',
        title: 'Diagnóstico do portal',
        text: 'Analisamos o portal atual item a item, frente à matriz de critérios do PNTP, e identificamos o que já atende, o que precisa de ajuste e o que está faltando.',
        atividades: [
          'Levantamento de todos os critérios aplicáveis à sua prefeitura ou câmara.',
          'Verificação de cada item no portal, com registro do que foi encontrado.',
          'Destaque dos critérios essenciais, que são obrigatórios para qualquer selo.',
        ],
        entrega: [
          'Relatório de diagnóstico com a situação de cada critério',
          'Atualizações semanais sobre a evolução do portal',
        ],
      },
      {
        n: '2',
        short: 'Plano',
        title: 'Plano de adequação',
        text: 'Organizamos as correções por prioridade, começando pelos critérios essenciais, com responsáveis e prazos definidos junto com a sua equipe.',
        atividades: [
          'Priorização das correções pelo impacto no índice.',
          'Definição de quem faz o quê em cada setor.',
          'Cronograma alinhado ao calendário da avaliação.',
        ],
        entrega: ['Plano de ação com as prioridades', 'Responsáveis e prazos definidos'],
      },
      {
        n: '3',
        short: 'Implementação',
        title: 'Implementação',
        text: 'Ajustamos o portal, organizamos as informações para o cidadão encontrar e, se preciso, implantamos as ferramentas que faltam.',
        atividades: [
          'Reorganização do portal para facilitar a busca do cidadão.',
          'Publicação e correção das informações exigidas.',
          'Implantação de ferramentas ausentes, como Ouvidoria, e-SIC ou Diário Oficial.',
        ],
        entrega: ['Portal ajustado aos critérios', 'Informações publicadas no lugar certo'],
      },
      {
        n: '4',
        short: 'Capacitação',
        title: 'Capacitação da equipe',
        text: 'Orientamos os servidores responsáveis para manter as informações atualizadas no dia a dia e apoiamos a equipe na autoavaliação do PNTP, incluindo o preenchimento do formulário no sistema Avalia.',
        atividades: [
          'Orientação prática para cada setor que publica informações.',
          'Apoio no preenchimento da autoavaliação enviada ao Tribunal de Contas.',
          'Passo a passo para responder o formulário no sistema Avalia, da Atricon (avalia.atricon.org.br).',
          'Definição de uma rotina de atualização do portal.',
          'Canal de suporte para tirar dúvidas da equipe.',
        ],
        entrega: [
          'Equipe orientada para manter o portal',
          'Autoavaliação preenchida com o nosso apoio',
          'Rotina de atualização definida',
        ],
      },
      {
        n: '5',
        short: 'Acompanhamento',
        title: 'Acompanhamento da avaliação',
        text: 'Acompanhamos o ciclo de avaliação do PNTP lado a lado com a sua equipe, com um objetivo claro: levar ao seu município o tão sonhado Selo de Transparência. Depois, revisamos o resultado e apontamos os próximos passos para o portal continuar evoluindo.',
        atividades: [
          'Revisão final do portal antes da avaliação.',
          'Análise do resultado obtido em cada critério.',
          'Recomendações para o próximo ciclo.',
        ],
        entrega: [
          'Apoio completo na busca pelo Selo de Transparência',
          'Revisão do resultado da avaliação',
          'Recomendações para o próximo ciclo',
        ],
      },
    ]
    const k = this.state.step
    const btn =
      'flex: 1; min-height: 48px; border-radius: 12px; font: 600 15px Inter, system-ui, sans-serif; '
    const steps = etapas.map((e, i) => ({
      n: i < k ? '✓' : e.n,
      short: e.short,
      sel: i === k ? 'true' : 'false',
      pick: () => this.setState({ step: i }),
      dot:
        "box-sizing: border-box; width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 20px; transition: all .2s; " +
        (i === k
          ? 'background: #1D4ED8; color: #fff; box-shadow: 0 0 0 6px #DCE6FF'
          : i < k
            ? 'background: #0F1B2D; color: #fff'
            : 'background: #fff; color: #475569; border: 2px solid #D5DCE6'),
      lbl: 'font-size: 15px; font-weight: 600; color: ' + (i === k ? '#0F1B2D' : '#64748B'),
    }))
    const tipo = this.state.tipo
    const tb =
      'min-height: 48px; border-radius: 10px; font: 600 15px Inter, system-ui, sans-serif; cursor: pointer; '
    const tOn = tb + 'background: #0F1B2D; color: #fff; border: 1px solid #0F1B2D'
    const tOff = tb + 'background: #fff; color: #0F1B2D; border: 1px solid #CBD5E1'
    const seloDefs = [
      { id: 'prata', name: 'Prata', range: '75% a 84%', c: '#94A3B8', bg: '#F1F5F9' },
      { id: 'ouro', name: 'Ouro', range: '85% a 94%', c: '#C99A06', bg: '#FEF3C7' },
      { id: 'diamante', name: 'Diamante', range: '95% a 100%', c: '#0EA5E9', bg: '#E0F2FE' },
    ]
    const selos = seloDefs.map((o) => {
      const on = this.state.selo === o.id
      return {
        name: o.name,
        range: o.range,
        pressed: on ? 'true' : 'false',
        pick: () => this.setState({ selo: o.id }),
        dot: 'flex: none; width: 14px; height: 14px; border-radius: 50%; background: ' + o.c,
        style:
          'display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 16px; border-radius: 12px; cursor: pointer; font-family: Inter, system-ui, sans-serif; color: #0F1B2D; text-align: left; ' +
          (on
            ? 'background: ' + o.bg + '; border: 2px solid ' + o.c
            : 'background: #fff; border: 2px solid #E3E8F0'),
      }
    })
    const formVals = {
      formOpen: !this.state.sent,
      formSent: this.state.sent,
      prefPressed: tipo === 'pref' ? 'true' : 'false',
      camPressed: tipo === 'cam' ? 'true' : 'false',
      prefStyle: tipo === 'pref' ? tOn : tOff,
      camStyle: tipo === 'cam' ? tOn : tOff,
      pickPref: () => this.setState({ tipo: 'pref' }),
      pickCam: () => this.setState({ tipo: 'cam' }),
      ufs: [
        'AC',
        'AL',
        'AP',
        'AM',
        'BA',
        'CE',
        'DF',
        'ES',
        'GO',
        'MA',
        'MT',
        'MS',
        'MG',
        'PA',
        'PB',
        'PR',
        'PE',
        'PI',
        'RJ',
        'RN',
        'RS',
        'RO',
        'RR',
        'SC',
        'SP',
        'SE',
        'TO',
      ],
      selos,
      seloNome: (seloDefs.find((o) => o.id === this.state.selo) || seloDefs[2]).name,
      nomeOk: this.state.nome ? ', ' + this.state.nome : '',
      temErro: !!this.state.erro,
      erro: this.state.erro,
      temZap: !!this.state.zap,
      zapLink: this.state.zap || '#',
      send: (e) => {
        const form = lerForm(e)
        if (!form) return
        const d = new FormData(form)
        const v = (k) => String(d.get(k) || '').trim()
        if (!v('d-mun')) return this.setState({ erro: 'Informe o município.' })
        if (!v('d-nome')) return this.setState({ erro: 'Informe o seu nome.' })
        if (!v('d-email') && !v('d-tel'))
          return this.setState({ erro: 'Informe um e-mail ou telefone para o retorno.' })
        if (!d.get('consentimento'))
          return this.setState({ erro: 'Marque a concordância com o uso dos dados para enviar.' })
        if (
          keyOk &&
          form.querySelector('[name="h-captcha-response"]') &&
          !d.get('h-captcha-response')
        )
          return this.setState({ erro: 'Confirme a verificação "Sou humano" para enviar.' })
        const inst = this.state.tipo === 'pref' ? 'Prefeitura' : 'Câmara Municipal'
        const selo = (seloDefs.find((o) => o.id === this.state.selo) || seloDefs[2]).name
        const local = v('d-mun') + (v('uf') ? ' (' + v('uf') + ')' : '')
        const zap = enviarPedido(
          form,
          'Pedido de diagnóstico PNTP: ' + inst + ' de ' + local,
          [
            '*Pedido de diagnóstico PNTP — Delta.io*',
            'Instituição: ' + inst + ' de ' + local,
            'Nome: ' + v('d-nome'),
            v('d-cargo') && 'Cargo/setor: ' + v('d-cargo'),
            v('d-email') && 'E-mail: ' + v('d-email'),
            v('d-tel') && 'Telefone: ' + v('d-tel'),
            v('d-portal') && 'Portal: ' + v('d-portal'),
            'Selo desejado: ' + selo,
          ],
          {
            instituicao: inst,
            municipio: local,
            nome: v('d-nome'),
            cargo: v('d-cargo'),
            email: v('d-email'),
            telefone: v('d-tel'),
            portal: v('d-portal'),
            selo,
          },
        )
        this.setState({ sent: true, erro: '', zap, nome: v('d-nome').split(' ')[0] })
      },
      reset: () => this.setState({ sent: false, zap: '' }),
    }
    return {
      ...formVals,
      steps,
      cur: etapas[k],
      isFirst: k === 0,
      isLast: k === etapas.length - 1,
      prev: () => this.setState({ step: Math.max(0, k - 1) }),
      next: () => this.setState({ step: Math.min(etapas.length - 1, k + 1) }),
      prevStyle:
        btn +
        'background: #fff; color: #0F1B2D; border: 1px solid #D5DCE6; cursor: pointer; opacity: ' +
        (k === 0 ? '0.45' : '1'),
      nextStyle:
        btn +
        'background: #1D4ED8; color: #fff; border: 0; cursor: pointer; opacity: ' +
        (k === etapas.length - 1 ? '0.45' : '1'),
    }
  }
}

const v = useDCLogic(Component, props)
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <!-- NAV -->
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <!-- HERO -->
    <section style="position: relative; z-index: 1; background: #0f1b2d; color: #ffffff">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px 72px;
          display: flex;
          flex-wrap: wrap;
          gap: 56px;
          align-items: center;
        "
      >
        <div
          style="flex: 1 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 22px"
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
                  >Transparência pública</a
                >
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" style="color: #ffffff; font-weight: 600">Consultoria PNTP</li>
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
            >Para prefeituras e câmaras municipais</span
          >
          <h1
            style="
              margin: 0;
              font-size: 54px;
              line-height: 1.06;
              font-weight: 700;
              letter-spacing: -0.02em;
            "
          >
            Consultoria de transparência pública para o PNTP
          </h1>
          <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
            Ajudamos prefeituras e câmaras municipais a adequar o portal da transparência aos
            critérios do
            <strong style="color: #ffffff">Programa Nacional de Transparência Pública (PNTP)</strong
            >, coordenado pela Atricon com os Tribunais de Contas: do diagnóstico do portal ao
            acompanhamento da avaliação, rumo ao Selo de Qualidade em Transparência Pública.
          </p>
        </div>
        <div
          style="
            flex: 1 1 360px;
            min-width: 0;
            color: #0f1b2d;
            background: #fff;
            border: 1px solid #e3e8f0;
            border-radius: 20px;
            padding: 28px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            box-shadow: 0 36px 72px -30px rgba(15, 27, 45, 0.34);
          "
        >
          <span
            style="
              font-size: 12px;
              color: #64748b;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Selo de Qualidade em Transparência Pública</span
          >
          <div
            style="
              display: flex;
              align-items: center;
              gap: 14px;
              padding: 14px 16px;
              border-radius: 12px;
              background: #e0f2fe;
            "
          >
            <span
              style="width: 12px; height: 12px; border-radius: 50%; background: #0ea5e9; flex: none"
            ></span
            ><span style="flex: 1; font-weight: 600">Diamante</span
            ><span style="font-size: 14px; color: #075985; font-weight: 600">95% a 100%</span>
          </div>
          <div
            style="
              display: flex;
              align-items: center;
              gap: 14px;
              padding: 14px 16px;
              border-radius: 12px;
              background: #fef3c7;
            "
          >
            <span
              style="width: 12px; height: 12px; border-radius: 50%; background: #c99a06; flex: none"
            ></span
            ><span style="flex: 1; font-weight: 600">Ouro</span
            ><span style="font-size: 14px; color: #78350f; font-weight: 600">85% a 94%</span>
          </div>
          <div
            style="
              display: flex;
              align-items: center;
              gap: 14px;
              padding: 14px 16px;
              border-radius: 12px;
              background: #f1f5f9;
            "
          >
            <span
              style="width: 12px; height: 12px; border-radius: 50%; background: #94a3b8; flex: none"
            ></span
            ><span style="flex: 1; font-weight: 600">Prata</span
            ><span style="font-size: 14px; color: #334155; font-weight: 600">75% a 84%</span>
          </div>
          <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #64748b">
            Para receber qualquer selo, o portal precisa atender a 100% dos critérios essenciais.
          </p>
        </div>
      </div>
    </section>

    <!-- O QUE É -->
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
          padding: 88px 32px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
          gap: 24px 64px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 14px; grid-column: 1 / -1">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #1d4ed8;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >O que é o PNTP</span
          >
          <h2
            style="margin: 0; font-size: 38px; line-height: 1.15; font-weight: 700; text-wrap: wrap"
          >
            Uma avaliação nacional da transparência<br />dos portais públicos.
          </h2>
        </div>
        <div
          style="
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
            gap: 16px 64px;
            font-size: 17px;
            line-height: 1.7;
            color: #475569;
          "
        >
          <p style="margin: 0">
            O Programa Nacional de Transparência Pública é promovido pela Atricon junto com os
            Tribunais de Contas. Ele avalia os portais de órgãos públicos com base em uma matriz de
            critérios e gera um índice de transparência de 0 a 100%.
          </p>
          <p style="margin: 0">
            Conforme o índice e o atendimento aos critérios essenciais, o portal pode receber os
            selos <strong style="color: #0f1b2d">Prata, Ouro ou Diamante</strong>. Estar bem
            avaliado mostra ao cidadão e aos órgãos de controle que a gestão leva a transparência a
            sério.
          </p>
        </div>
      </div>
    </section>

    <!-- ETAPAS -->
    <section
      id="etapas"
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
          padding: 88px 32px;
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
            >Etapas da consultoria</span
          >
          <h2 style="margin: 0; font-size: 40px; line-height: 1.12; font-weight: 700">
            Do diagnóstico ao acompanhamento, passo a passo.
          </h2>
        </div>
        <div style="display: flex; flex-direction: column; gap: 24px">
          <div
            role="tablist"
            aria-label="Etapas da consultoria"
            style="
              position: relative;
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
              gap: 12px;
            "
          >
            <div
              aria-hidden="true"
              style="
                position: absolute;
                left: 10%;
                right: 10%;
                top: 27px;
                height: 2px;
                background: #d5dce6;
              "
            ></div>
            <template v-for="(t, tIndex) in v.steps" :key="tIndex">
              <button
                type="button"
                role="tab"
                class="hv-step"
                :aria-selected="t.sel"
                @click="t.pick"
                style="
                  position: relative;
                  background: none;
                  border: 0;
                  padding: 0;
                  cursor: pointer;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: 10px;
                  font-family: inherit;
                "
              >
                <span class="st-dot" :style="t.dot">{{ t.n }}</span>
                <span class="st-lbl" :style="t.lbl">{{ t.short }}</span>
              </button>
            </template>
          </div>
          <div
            role="tabpanel"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 20px;
              padding: 36px;
              display: flex;
              flex-wrap: wrap;
              gap: 32px 48px;
              box-shadow: 0 14px 30px -20px rgba(15, 27, 45, 0.22);
            "
          >
            <div
              style="
                flex: 1 1 460px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 14px;
              "
            >
              <span
                style="
                  font-size: 13px;
                  font-weight: 600;
                  color: #1d4ed8;
                  text-transform: uppercase;
                  letter-spacing: 0.06em;
                "
                >Etapa {{ v.cur.n }} de 5</span
              >
              <h3 style="margin: 0; font-size: 28px; font-weight: 600">{{ v.cur.title }}</h3>
              <p style="margin: 0; font-size: 17px; line-height: 1.65; color: #475569">
                {{ v.cur.text }}
              </p>
              <span style="font-size: 15px; font-weight: 600; padding-top: 6px"
                >O que fazemos nesta etapa</span
              >
              <ul
                style="
                  margin: 0;
                  padding: 0;
                  list-style: none;
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                  font-size: 15px;
                  line-height: 1.55;
                  color: #334155;
                "
              >
                <template v-for="(x, xIndex) in v.cur.atividades" :key="xIndex">
                  <li style="display: flex; gap: 10px; align-items: flex-start">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1D4ED8"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      aria-hidden="true"
                      style="flex: none; margin-top: 3px"
                    >
                      <path d="m5 12 5 5 9-10"></path></svg
                    ><span>{{ x }}</span>
                  </li>
                </template>
              </ul>
            </div>
            <div
              style="
                flex: 0 1 340px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 24px;
              "
            >
              <div
                style="
                  background: #fffbf7;
                  border: 1px solid #f3e6da;
                  border-radius: 16px;
                  padding: 20px 22px;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                "
              >
                <span
                  style="
                    font-size: 12px;
                    font-weight: 600;
                    color: #9a4a12;
                    text-transform: uppercase;
                    letter-spacing: 0.06em;
                  "
                  >Você recebe</span
                >
                <ul
                  style="
                    margin: 0;
                    padding: 0;
                    list-style: none;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                  "
                >
                  <template v-for="(d, dIndex) in v.cur.entrega" :key="dIndex">
                    <li
                      style="
                        display: flex;
                        gap: 10px;
                        align-items: flex-start;
                        font-size: 15px;
                        line-height: 1.5;
                        color: #334155;
                      "
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#C2702F"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        aria-hidden="true"
                        style="flex: none; margin-top: 3px"
                      >
                        <path d="m5 12 5 5 9-10"></path></svg
                      ><span>{{ d }}</span>
                    </li>
                  </template>
                </ul>
              </div>
              <div style="display: flex; gap: 10px">
                <button
                  type="button"
                  class="hv-soft"
                  @click="v.prev"
                  :disabled="v.isFirst"
                  :style="v.prevStyle"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  class="hv-primary"
                  @click="v.next"
                  :disabled="v.isLast"
                  :style="v.nextStyle"
                >
                  Próxima etapa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SANÇÕES -->
    <section
      style="
        position: relative;
        z-index: 4;
        background: #fff8f1;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 88px 32px;
          display: flex;
          flex-direction: column;
          gap: 48px;
        "
      >
        <div style="display: flex; flex-direction: column; gap: 14px">
          <span
            style="
              font-size: 14px;
              font-weight: 600;
              color: #b4530f;
              text-transform: uppercase;
              letter-spacing: 0.06em;
            "
            >Por que isso importa?</span
          >
          <h2 style="margin: 0; font-size: 40px; line-height: 1.12; font-weight: 700">
            Transparência é obrigação legal. Descumprir pode gerar sanções.
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            Grande parte do que o PNTP avalia não é opcional: está prevista em leis federais. Quando
            a prefeitura ou a câmara deixa de cumprir essas obrigações de transparência e de acesso
            à informação, os Tribunais de Contas e o Ministério Público podem agir.
          </p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 16px">
          <h3 style="margin: 0; font-size: 22px; font-weight: 600">
            As leis por trás das exigências
          </h3>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
              gap: 16px;
            "
          >
            <div
              style="
                background: #fff;
                border: 1px solid #f3dcc6;
                border-radius: 16px;
                padding: 22px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 12px;
                  font-weight: 700;
                  letter-spacing: 0.06em;
                  color: #7a3410;
                  background: #ffebd9;
                  padding: 5px 10px;
                  border-radius: 999px;
                "
                >Lei nº 12.527/2011</span
              >
              <h3 style="margin: 0; font-size: 19px; font-weight: 600">
                Lei de Acesso à Informação (LAI)
              </h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Garante ao cidadão o acesso às informações públicas, com divulgação ativa no portal
                e resposta aos pedidos de informação, como os feitos pelo e-SIC.
              </p>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #f3dcc6;
                border-radius: 16px;
                padding: 22px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 12px;
                  font-weight: 700;
                  letter-spacing: 0.06em;
                  color: #7a3410;
                  background: #ffebd9;
                  padding: 5px 10px;
                  border-radius: 999px;
                "
                >LC nº 101/2000</span
              >
              <h3 style="margin: 0; font-size: 19px; font-weight: 600">
                Lei de Responsabilidade Fiscal (LRF)
              </h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Exige ampla divulgação dos instrumentos de gestão fiscal, como planos, orçamentos,
                prestações de contas e relatórios.
              </p>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #f3dcc6;
                border-radius: 16px;
                padding: 22px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 12px;
                  font-weight: 700;
                  letter-spacing: 0.06em;
                  color: #7a3410;
                  background: #ffebd9;
                  padding: 5px 10px;
                  border-radius: 999px;
                "
                >LC nº 131/2009</span
              >
              <h3 style="margin: 0; font-size: 19px; font-weight: 600">Lei da Transparência</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Incluiu na LRF a obrigação de publicar na internet, em tempo real, informações
                detalhadas sobre receitas e despesas.
              </p>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #f3dcc6;
                border-radius: 16px;
                padding: 22px;
                display: flex;
                flex-direction: column;
                gap: 8px;
              "
            >
              <span
                style="
                  align-self: flex-start;
                  font-size: 12px;
                  font-weight: 700;
                  letter-spacing: 0.06em;
                  color: #7a3410;
                  background: #ffebd9;
                  padding: 5px 10px;
                  border-radius: 999px;
                "
                >Lei nº 13.460/2017</span
              >
              <h3 style="margin: 0; font-size: 19px; font-weight: 600">
                Lei das Ouvidorias Públicas
              </h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
                Protege os direitos do usuário do serviço público, com ouvidoria para receber
                manifestações e Carta de Serviços ao Usuário.
              </p>
            </div>
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 16px">
          <h3 style="margin: 0; font-size: 22px; font-weight: 600">O que pode acontecer</h3>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
              gap: 16px;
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
                gap: 14px;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <div style="display: flex; align-items: center; gap: 12px">
                <span
                  style="
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: #0f1b2d;
                    color: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex: none;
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
                      d="M3 21h18 M5 21V10 M19 21V10 M9 21V10 M15 21V10 M2 10l10-6 10 6"
                    ></path></svg
                ></span>
                <h3 style="margin: 0; font-size: 19px; font-weight: 600">Tribunais de Contas</h3>
              </div>
              <ul
                style="
                  margin: 0;
                  padding: 0;
                  list-style: none;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  font-size: 15px;
                  line-height: 1.55;
                  color: #334155;
                "
              >
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Multa aos gestores responsáveis pelas falhas.</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Determinações com prazo para corrigir o portal.</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Apontamentos que pesam na análise das contas anuais.</span>
                </li>
              </ul>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 18px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <div style="display: flex; align-items: center; gap: 12px">
                <span
                  style="
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: #0f1b2d;
                    color: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex: none;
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
                      d="M12 3v18 M5 7h14 M5 7l-3 7a3 3 0 0 0 6 0z M19 7l-3 7a3 3 0 0 0 6 0z M8 21h8"
                    ></path></svg
                ></span>
                <h3 style="margin: 0; font-size: 19px; font-weight: 600">Ministério Público</h3>
              </div>
              <ul
                style="
                  margin: 0;
                  padding: 0;
                  list-style: none;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  font-size: 15px;
                  line-height: 1.55;
                  color: #334155;
                "
              >
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Recomendações e abertura de inquérito civil.</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Termo de Ajustamento de Conduta (TAC), com prazos e obrigações.</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span>Ação civil pública e ação por improbidade administrativa.</span>
                </li>
              </ul>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e3e8f0;
                border-radius: 18px;
                padding: 26px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
              "
            >
              <div style="display: flex; align-items: center; gap: 12px">
                <span
                  style="
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: #0f1b2d;
                    color: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex: none;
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
                    <path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h6 M9 16h6"></path></svg
                ></span>
                <h3 style="margin: 0; font-size: 19px; font-weight: 600">
                  O que a própria lei prevê
                </h3>
              </div>
              <ul
                style="
                  margin: 0;
                  padding: 0;
                  list-style: none;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  font-size: 15px;
                  line-height: 1.55;
                  color: #334155;
                "
              >
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span
                    >Bloqueio de transferências voluntárias ao ente que não cumpre as exigências de
                    transparência da LRF (art. 73-C).</span
                  >
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span
                    >Responsabilização do agente que nega ou dificulta o acesso à informação (LAI,
                    art. 32), inclusive por improbidade.</span
                  >
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B4530F"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    aria-hidden="true"
                    style="flex: none; margin-top: 3px"
                  >
                    <path
                      d="M12 8v5 M12 16.5h.01 M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"
                    ></path></svg
                  ><span
                    >Qualquer cidadão, partido, associação ou sindicato pode denunciar ao Tribunal
                    de Contas e ao Ministério Público (LRF, art. 73-A).</span
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #64748b">
          Conteúdo informativo, que não substitui orientação jurídica. A aplicação de sanções
          depende de cada caso e da atuação de cada órgão de controle.
        </p>
      </div>
    </section>

    <!-- FERRAMENTAS -->
    <section
      style="
        position: relative;
        z-index: 5;
        background: #ffffff;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 88px 32px;
          display: flex;
          flex-direction: column;
          gap: 32px;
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
            >Se faltar alguma ferramenta</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Também implantamos as ferramentas de transparência que o portal precisa.
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #475569">
            Quando o diagnóstico aponta uma ferramenta ausente, a Delta.io pode implantar a solução
            completa, já alinhada aos critérios do PNTP.
          </p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <a
            class="hv-soft"
            href="/"
            style="
              background: #e6edff;
              color: #1e3a8a;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >Portal da Transparência</a
          >
          <a
            class="hv-soft"
            href="/"
            style="
              background: #ffebd9;
              color: #7a3410;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >Ouvidoria</a
          >
          <a
            class="hv-soft"
            href="/"
            style="
              background: #e6edff;
              color: #1e3a8a;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >e-SIC</a
          >
          <a
            class="hv-soft"
            href="/"
            style="
              background: #ffebd9;
              color: #7a3410;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >Diário Oficial</a
          >
          <a
            class="hv-soft"
            href="/"
            style="
              background: #e6edff;
              color: #1e3a8a;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >Carta de Serviços</a
          >
          <a
            class="hv-soft"
            href="/"
            style="
              background: #ffebd9;
              color: #7a3410;
              font-weight: 600;
              font-size: 15px;
              padding: 12px 18px;
              border-radius: 999px;
              text-decoration: none;
              border: 1px solid transparent;
            "
            >Site institucional</a
          >
        </div>
      </div>
    </section>

    <!-- CTA / FORMULÁRIO DE DIAGNÓSTICO -->
    <section
      id="solicitar"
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
          padding: 88px 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 48px;
          align-items: flex-start;
        "
      >
        <div
          style="
            flex: 1 1 380px;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 18px;
            padding-top: 8px;
          "
        >
          <h2 style="margin: 0; font-size: 40px; line-height: 1.12; font-weight: 700">
            Vamos começar pelo diagnóstico do seu portal?
          </h2>
          <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #cbd5e1">
            Preencha os dados da sua prefeitura ou câmara e diga qual selo vocês querem conquistar.
            Nossa equipe entra em contato para combinar o diagnóstico.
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
                style="
                  background: #f59e4a;
                  color: #0f1b2d;
                  text-decoration: none;
                  font-weight: 700;
                  font-size: 16px;
                  padding: 16px 24px;
                  border-radius: 12px;
                "
                >Falar no WhatsApp</a
              >
            </div>
            <span
              style="display: flex; align-items: center; gap: 8px; font-size: 14px; color: #cbd5e1"
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F59E4A"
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
        <div
          style="
            flex: 1 1 600px;
            min-width: 0;
            background: #ffffff;
            color: #0f1b2d;
            border-radius: 20px;
            padding: 32px;
            box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.6);
          "
        >
          <template v-if="v.formOpen">
            <form
              aria-label="Solicitar diagnóstico"
              style="
                margin: 0;
                position: relative;
                display: flex;
                flex-direction: column;
                gap: 20px;
              "
            >
              <input
                type="checkbox"
                name="botcheck"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
                style="position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0"
              />
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: 6px;
                  text-align: center;
                  padding-bottom: 4px;
                "
              >
                <span
                  style="
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 34px;
                    line-height: 1.1;
                    font-weight: 700;
                    letter-spacing: -0.01em;
                    color: #0f1b2d;
                  "
                  >Solicitar diagnóstico</span
                >
                <span style="font-size: 17px; font-weight: 500; color: #b4530f"
                  >Leva poucos minutos.</span
                >
              </div>
              <fieldset
                style="
                  margin: 0;
                  padding: 0;
                  border: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                "
              >
                <legend style="font-size: 13px; font-weight: 600; color: #334155; padding: 0 0 8px">
                  Instituição
                </legend>
                <div
                  style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px"
                >
                  <button
                    type="button"
                    class="hv-press"
                    :aria-pressed="v.prefPressed"
                    @click="v.pickPref"
                    :style="v.prefStyle"
                  >
                    Prefeitura
                  </button>
                  <button
                    type="button"
                    class="hv-press"
                    :aria-pressed="v.camPressed"
                    @click="v.pickCam"
                    :style="v.camStyle"
                  >
                    Câmara Municipal
                  </button>
                </div>
              </fieldset>
              <div
                style="
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
                  gap: 14px;
                "
              >
                <label for="d-mun" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155">Município</span
                  ><input
                    id="d-mun"
                    name="d-mun"
                    type="text"
                    placeholder="Nome do município"
                    autocomplete="address-level2"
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
                <label for="d-uf" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155">Estado (UF)</span
                  ><select
                    id="d-uf"
                    name="uf"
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
                    <option value="">Selecione</option>
                    <template v-for="(u, uIndex) in v.ufs" :key="uIndex"
                      ><option :value="u">{{ u }}</option></template
                    >
                  </select></label
                >
                <label for="d-nome" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155">Seu nome</span
                  ><input
                    id="d-nome"
                    name="d-nome"
                    type="text"
                    placeholder="Nome completo"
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
                <label for="d-cargo" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155"
                    >Cargo ou setor</span
                  ><input
                    id="d-cargo"
                    name="d-cargo"
                    type="text"
                    placeholder="Ex.: Controladoria"
                    autocomplete="organization-title"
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
                <label for="d-email" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155">E-mail</span
                  ><input
                    id="d-email"
                    name="d-email"
                    type="email"
                    placeholder="voce@municipio.gov.br"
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
                <label for="d-tel" style="display: flex; flex-direction: column; gap: 6px"
                  ><span style="font-size: 13px; font-weight: 600; color: #334155"
                    >Telefone ou WhatsApp</span
                  ><input
                    id="d-tel"
                    name="d-tel"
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
              <label for="d-portal" style="display: flex; flex-direction: column; gap: 6px"
                ><span style="font-size: 13px; font-weight: 600; color: #334155"
                  >Endereço do portal da transparência (opcional)</span
                ><input
                  id="d-portal"
                  name="d-portal"
                  type="url"
                  placeholder="https://"
                  autocomplete="url"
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
              <fieldset
                style="
                  margin: 0;
                  padding: 0;
                  border: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                "
              >
                <legend style="font-size: 13px; font-weight: 600; color: #334155; padding: 0 0 8px">
                  Selo que vocês querem conquistar
                </legend>
                <div
                  style="
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
                    gap: 10px;
                  "
                >
                  <template v-for="(o, oIndex) in v.selos" :key="oIndex">
                    <button
                      type="button"
                      class="hv-seal"
                      :aria-pressed="o.pressed"
                      @click="o.pick"
                      :style="o.style"
                    >
                      <span :style="o.dot"></span
                      ><span
                        style="
                          display: flex;
                          flex-direction: column;
                          align-items: flex-start;
                          gap: 2px;
                        "
                        ><span style="font-weight: 600; font-size: 15px">{{ o.name }}</span
                        ><span style="font-size: 12px; color: #64748b">{{ o.range }}</span></span
                      >
                    </button>
                  </template>
                </div>
              </fieldset>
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
                  style="width: 20px; height: 20px; margin: 0; flex: none; accent-color: #1d4ed8"
                /><span
                  >Concordo com o uso dos meus dados para receber o retorno deste contato, conforme
                  a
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
                type="button"
                class="hv-primary"
                @click="v.send"
                style="
                  min-height: 52px;
                  border: 0;
                  border-radius: 12px;
                  background: #1d4ed8;
                  color: #fff;
                  font:
                    600 16px Inter,
                    system-ui,
                    sans-serif;
                  cursor: pointer;
                "
              >
                Solicitar diagnóstico
              </button>
            </form>
          </template>
          <template v-if="v.formSent">
            <div
              role="status"
              style="
                min-height: 600px;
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
                  alt="Cajuína, a mascote da Delta.io, comemorando o pedido de diagnóstico"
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
                  max-width: 420px;
                "
                >Obrigado{{ v.nomeOk }}! Seu pedido de diagnóstico chegou até a gente.</span
              >
              <p
                style="
                  margin: 0;
                  font-size: 15px;
                  line-height: 1.6;
                  color: #475569;
                  max-width: 420px;
                "
              >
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
                  ><span style="padding-top: 3px"
                    >Analisamos o portal atual frente aos critérios do PNTP.</span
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
                    >2</span
                  ><span style="padding-top: 3px"
                    >Entramos em contato para combinar o diagnóstico.</span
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
                  ><span style="padding-top: 3px"
                    >Apresentamos o plano até o Selo {{ v.seloNome }}.</span
                  >
                </li>
              </ol>
              <span style="font-size: 13px; color: #64748b"
                >Atendimento de segunda a sexta, das 8h às 18h.</span
              >
              <template v-if="v.temZap"
                ><p
                  style="
                    margin: 0;
                    font-size: 14px;
                    line-height: 1.6;
                    color: #475569;
                    max-width: 380px;
                  "
                >
                  Abrimos o WhatsApp com a sua mensagem pronta. Se ele não abriu, use o botão
                  abaixo.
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
              <button
                type="button"
                class="hv-soft"
                @click="v.reset"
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
              </button>
            </div>
          </template>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section
      style="
        position: relative;
        z-index: 7;
        background: #f6f8fb;
        box-shadow: 0 -10px 24px -16px rgba(15, 27, 45, 0.14);
      "
    >
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 88px 32px;
          display: flex;
          flex-direction: column;
          gap: 28px;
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
            >Dúvidas frequentes</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Perguntas frequentes sobre o PNTP e a consultoria
          </h2>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              Quem coordena e avalia o PNTP?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              O Programa Nacional de Transparência Pública é coordenado pela Atricon (Associação dos
              Membros dos Tribunais de Contas do Brasil) e executado pelos Tribunais de Contas, que
              avaliam os portais de prefeituras, câmaras e demais órgãos públicos.
            </p>
          </details>
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              Quais leis exigem o portal da transparência?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              As principais são a Lei de Acesso à Informação (Lei nº 12.527/2011), a Lei de
              Responsabilidade Fiscal (LC nº 101/2000), a Lei da Transparência (LC nº 131/2009) e a
              Lei das Ouvidorias Públicas (Lei nº 13.460/2017).
            </p>
          </details>
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              A consultoria garante o selo?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              Quem avalia e concede o selo é o Tribunal de Contas. O nosso trabalho é deixar o
              portal atendendo aos critérios da matriz do PNTP, o que aumenta muito as chances de
              uma boa classificação.
            </p>
          </details>
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              Precisamos trocar o sistema que usamos hoje?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              Não necessariamente. Começamos avaliando o portal atual e indicamos o que pode ser
              ajustado. Só sugerimos uma nova ferramenta quando ela for de fato necessária.
            </p>
          </details>
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              Quanto tempo leva?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              Depende de quantos critérios precisam de ajuste. Depois do diagnóstico, apresentamos
              um plano com etapas e prazos.
            </p>
          </details>
          <details
            class="hv-faq"
            style="
              background: #fff;
              border: 1px solid #e3e8f0;
              border-radius: 14px;
              padding: 0 22px;
              box-shadow: 0 6px 16px -12px rgba(15, 27, 45, 0.14);
            "
          >
            <summary
              style="
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                cursor: pointer;
                font-weight: 600;
                font-size: 17px;
              "
            >
              A consultoria atende câmaras municipais?<span
                class="faq-ic"
                style="transition: transform 0.2s; font-size: 24px; color: #b4530f"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569">
              Sim. Atendemos prefeituras e câmaras, considerando os critérios específicos que o PNTP
              aplica a cada tipo de órgão.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
