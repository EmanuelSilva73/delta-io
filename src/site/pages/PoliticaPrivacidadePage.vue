<script setup>
// Política de privacidade da Delta.io (LGPD - Lei nº 13.709/2018 e Marco Civil da Internet - Lei nº 12.965/2014),
// no mesmo padrão visual das outras páginas do site. Estilos de .dl-card-legal em src/site/site.css.
import { computed } from 'vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { contactValue, whatsappHref } from '../contact'

const ATUALIZADA_EM = '16 de dezembro de 2026'
const email = computed(() => contactValue('email', 'suporte.deltaio@gmail.com'))
const imprimir = () => window.print()

const AZUL = { bg: '#e6edff', fg: '#1d4ed8' }
const LARANJA = { bg: '#ffebd9', fg: '#b4530f' }
const ICON = {
  doc: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h4',
  alvo: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M12 12h.01',
  escudo: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 12l2 2 4-4',
  pessoa: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4 21a8 8 0 0 1 16 0',
  cookie:
    'M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3z M8.5 12h.01 M12 16h.01 M15.5 13.5h.01',
  grafico: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  robo: 'M7 8h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z M12 4v4 M9 13h.01 M15 13h.01',
  imprimir:
    'M7 9V3h10v6 M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M7 14h10v7H7z',
}
const CHECK = 'm5 12 5 5 9-10'

const resumo = [
  {
    titulo: 'Só o necessário',
    texto: 'Pedimos apenas os dados que precisamos para responder e atender você.',
    icon: ICON.doc,
    cor: AZUL,
  },
  {
    titulo: 'Uso com finalidade clara',
    texto: 'Usamos seus dados para responder pedidos, preparar propostas e prestar serviços.',
    icon: ICON.alvo,
    cor: LARANJA,
  },
  {
    titulo: 'Não vendemos dados',
    texto: 'Seus dados nunca são vendidos e ficam só nos serviços que fazem o site funcionar.',
    icon: ICON.escudo,
    cor: AZUL,
  },
  {
    titulo: 'Você no controle',
    texto: 'Peça acesso, correção ou exclusão dos seus dados quando quiser, sem custo.',
    icon: ICON.pessoa,
    cor: LARANJA,
  },
]

const secoes = [
  { id: 'quem-somos', titulo: 'Quem somos' },
  { id: 'lgpd', titulo: 'Sobre a LGPD' },
  { id: 'dados-coletados', titulo: 'Quais dados coletamos' },
  { id: 'finalidades', titulo: 'Para que usamos e base legal' },
  { id: 'cookies', titulo: 'Navegação e cookies' },
  { id: 'armazenamento', titulo: 'Onde guardamos e como usamos' },
  { id: 'retencao', titulo: 'Por quanto tempo guardamos' },
  { id: 'seguranca', titulo: 'Como protegemos os dados' },
  { id: 'direitos', titulo: 'Seus direitos' },
  { id: 'contato', titulo: 'Canal de privacidade' },
  { id: 'atualizacoes', titulo: 'Atualizações' },
]

const coletados = [
  {
    t: 'Dados que você nos informa',
    itens: [
      [
        'Contato e proposta:',
        'nome, empresa, prefeitura ou câmara, e-mail, telefone, serviço de interesse e a descrição do pedido.',
      ],
      [
        'Diagnóstico PNTP:',
        'instituição, município, nome, cargo, e-mail, telefone, endereço do portal e selo desejado.',
      ],
      ['WhatsApp e e-mail:', 'o que você decidir enviar à nossa equipe.'],
    ],
  },
  {
    t: 'Dados coletados automaticamente',
    itens: [
      [
        'Navegação:',
        'endereço IP, data e hora do acesso, navegador, dispositivo, páginas visitadas e origem do acesso.',
      ],
      [
        'Cookies:',
        'pequenos arquivos que ajudam o site a funcionar e a medir o uso (veja o item 5).',
      ],
    ],
  },
]

const finalidades = [
  {
    t: 'Responder ao seu contato e preparar propostas',
    b: 'Consentimento e procedimentos preliminares a um contrato (art. 7º, I e V)',
  },
  {
    t: 'Prestar os serviços contratados e manter o relacionamento',
    b: 'Execução de contrato (art. 7º, V)',
  },
  { t: 'Medir o uso do site e melhorar o conteúdo', b: 'Legítimo interesse (art. 7º, IX)' },
  { t: 'Proteger o site contra spam, fraudes e ataques', b: 'Legítimo interesse (art. 7º, IX)' },
  {
    t: 'Guardar registros de acesso e atender autoridades',
    b: 'Obrigação legal (art. 7º, II, e art. 15 do Marco Civil da Internet)',
  },
]

const cookies = [
  {
    t: 'Necessários',
    d: 'Lembram que você já viu o aviso de cookies, para ele não aparecer em toda visita.',
    icon: ICON.cookie,
    cor: AZUL,
  },
  {
    t: 'Estatísticos',
    d: 'Google Analytics: conta visitas e páginas mais acessadas, de forma agregada. Não usamos para publicidade.',
    icon: ICON.grafico,
    cor: LARANJA,
  },
  {
    t: 'Segurança',
    d: 'hCaptcha: verifica nos formulários se quem envia é uma pessoa, e não um robô.',
    icon: ICON.robo,
    cor: AZUL,
  },
]

const armazenamento = [
  {
    n: 'E-mail da Delta.io',
    onde: 'Os pedidos dos formulários chegam à caixa de e-mail da empresa, enviados pelo Web3Forms.',
    uso: 'A equipe lê o pedido para responder, tirar dúvidas e preparar a proposta.',
  },
  {
    n: 'WhatsApp da Delta.io',
    onde: 'Quando você escolhe falar pelo WhatsApp, a conversa fica no aplicativo da empresa.',
    uso: 'Atendimento, acompanhamento do pedido e envio de informações que você solicitar.',
  },
  {
    n: 'Web3Forms',
    onde: 'Guarda uma cópia do envio do formulário pelo período configurado na nossa conta.',
    uso: 'Somente para entregar o pedido no nosso e-mail. Não usamos para outra finalidade.',
  },
  {
    n: 'Cloudflare',
    onde: 'Hospeda o site e registra os acessos (endereço IP, data e hora).',
    uso: 'Manter o site no ar, protegê-lo contra ataques e cumprir o Marco Civil da Internet.',
  },
  {
    n: 'Google Analytics',
    onde: 'Recebe dados de navegação, como páginas visitadas e tipo de dispositivo.',
    uso: 'Relatórios agregados de visitas para melhorar o site. Não usamos para publicidade.',
  },
  {
    n: 'hCaptcha',
    onde: 'Analisa a verificação "Sou humano" no momento do envio do formulário.',
    uso: 'Bloquear robôs e spam. A Delta.io não guarda esses dados.',
  },
]

const prazos = [
  {
    v: 'Até 12 meses',
    t: 'Pedidos de contato e proposta',
    d: 'Pelo tempo necessário para responder e negociar. Sem contratação, eliminamos em até 12 meses após o último contato.',
  },
  {
    v: 'Prazo legal',
    t: 'Dados de clientes',
    d: 'Durante o contrato e, depois dele, pelo prazo que a lei exigir, como as obrigações fiscais e contábeis.',
  },
  {
    v: '6 meses',
    t: 'Registros de acesso ao site',
    d: 'Como determina o art. 15 do Marco Civil da Internet.',
  },
]

const seguranca = [
  'Conexão segura (HTTPS) em todo o site.',
  'Acesso restrito à equipe que precisa dos dados, com senhas fortes.',
  'Fornecedores com boas práticas de segurança e proteção de dados.',
  'Em caso de incidente de segurança com risco aos titulares, comunicamos a Autoridade Nacional de Proteção de Dados (ANPD) e as pessoas afetadas.',
]

const direitos = [
  'Confirmação de que tratamos seus dados',
  'Acesso aos seus dados',
  'Correção de dados incompletos, inexatos ou desatualizados',
  'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos',
  'Portabilidade dos dados a outro fornecedor',
  'Eliminação dos dados tratados com seu consentimento',
  'Informação sobre com quem compartilhamos seus dados',
  'Informação sobre a possibilidade de não dar consentimento',
  'Revogação do consentimento',
]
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
            <li aria-current="page" style="color: #ffffff; font-weight: 600">
              Política de privacidade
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
          >LGPD · Lei nº 13.709/2018</span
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
          Política de privacidade
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Como a Delta.io coleta, usa, compartilha e protege os seus dados pessoais no site
          deltaio.com.br, e como você pode exercer os seus direitos, conforme a Lei Geral de
          Proteção de Dados Pessoais.
        </p>
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px">
          <span style="font-size: 14px; color: #94a3b8"
            >Última atualização: {{ ATUALIZADA_EM }}</span
          >
          <button
            type="button"
            class="hv-soft dl-no-print"
            @click="imprimir"
            style="
              min-height: 44px;
              padding: 0 18px;
              border-radius: 12px;
              border: 1px solid rgba(255, 255, 255, 0.25);
              background: transparent;
              color: #fff;
              font:
                600 14px Inter,
                system-ui,
                sans-serif;
              cursor: pointer;
              display: flex;
              align-items: center;
              gap: 8px;
            "
          >
            <svg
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
              <path :d="ICON.imprimir"></path>
            </svg>
            Imprimir ou salvar em PDF
          </button>
        </div>
      </div>
    </section>

    <!-- RESUMO -->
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
            >Em resumo</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Seus dados tratados com transparência
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569">
            O essencial em poucas linhas. Os detalhes de cada ponto estão logo abaixo.
          </p>
        </div>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr));
            gap: 18px;
          "
        >
          <div
            v-for="r in resumo"
            :key="r.titulo"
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
              :style="`flex: none; width: 48px; height: 48px; border-radius: 12px; background: ${r.cor.bg}; color: ${r.cor.fg}; display: flex; align-items: center; justify-content: center`"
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
                <path :d="r.icon"></path></svg
            ></span>
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">{{ r.titulo }}</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">
              {{ r.texto }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- POLÍTICA COMPLETA -->
    <section
      style="
        position: relative;
        z-index: 3;
        background: #f6f8fb;
        box-shadow: 0 -16px 36px -20px rgba(15, 27, 45, 0.22);
      "
    >
      <div
        class="dl-politica"
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px 96px;
          display: grid;
          grid-template-columns: minmax(0, 280px) minmax(0, 1fr);
          gap: 40px;
          align-items: start;
        "
      >
        <nav aria-label="Nesta página" class="dl-politica-indice dl-no-print">
          <span class="dl-eyebrow">Nesta página</span>
          <ol>
            <li v-for="(s, i) in secoes" :key="s.id">
              <a class="hv-soft" :href="`#${s.id}`"
                ><span class="dl-num dl-num-sm">{{ i + 1 }}</span
                >{{ s.titulo }}</a
              >
            </li>
          </ol>
        </nav>

        <div class="dl-texto-legal">
          <article id="quem-somos" class="dl-card-legal">
            <header>
              <span class="dl-num">1</span>
              <h2>Quem somos</h2>
            </header>
            <p>
              A <strong>Delta.io</strong> é uma empresa de tecnologia que desenvolve sites
              institucionais, sistemas e ferramentas de transparência pública para empresas,
              prefeituras e câmaras. Temos sedes em Serra Talhada (PE), Teresina (PI) e Araripina
              (PE) e atendemos clientes de todo o Brasil, de forma online e presencial.
            </p>
            <div class="dl-grade2">
              <div class="dl-mini">
                <strong>Controladora</strong>
                <span
                  >Para os dados tratados neste site, a Delta.io decide como e para que eles são
                  usados.</span
                >
              </div>
              <div class="dl-mini">
                <strong>Operadora</strong>
                <span
                  >Nos sistemas que mantemos para clientes, como a ouvidoria de uma prefeitura,
                  seguimos as instruções e a política de cada cliente.</span
                >
              </div>
            </div>
          </article>

          <article id="lgpd" class="dl-card-legal">
            <header>
              <span class="dl-num">2</span>
              <h2>Sobre a Lei Geral de Proteção de Dados</h2>
            </header>
            <p>
              A Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) define regras
              para o uso de dados pessoais, isto é, de qualquer informação que identifique ou possa
              identificar uma pessoa. Ela garante direitos aos titulares dos dados e exige que as
              empresas tratem esses dados apenas para finalidades legítimas, informadas e com a
              segurança adequada.
            </p>
            <p>
              Este site também segue o Marco Civil da Internet (Lei nº 12.965/2014), que trata da
              privacidade e da guarda de registros de acesso na internet.
            </p>
          </article>

          <article id="dados-coletados" class="dl-card-legal">
            <header>
              <span class="dl-num">3</span>
              <h2>Quais dados coletamos</h2>
            </header>
            <div class="dl-grade2">
              <div v-for="g in coletados" :key="g.t" class="dl-mini">
                <strong>{{ g.t }}</strong>
                <ul class="dl-check">
                  <li v-for="it in g.itens" :key="it[0]">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
                    ><span
                      ><b>{{ it[0] }}</b> {{ it[1] }}</span
                    >
                  </li>
                </ul>
              </div>
            </div>
            <p class="dl-aviso">
              Não pedimos dados sensíveis (como saúde, religião ou biometria) nem dados de crianças
              e adolescentes. Por favor, não envie esse tipo de informação nos formulários.
            </p>
          </article>

          <article id="finalidades" class="dl-card-legal">
            <header>
              <span class="dl-num">4</span>
              <h2>Para que usamos os dados e com qual base legal</h2>
            </header>
            <p>Cada uso tem uma base legal prevista na LGPD:</p>
            <div class="dl-tabela" role="table" aria-label="Finalidades e bases legais">
              <div class="dl-tabela-cab" role="row">
                <span role="columnheader">Finalidade</span>
                <span role="columnheader">Base legal</span>
              </div>
              <div v-for="f in finalidades" :key="f.t" class="dl-tabela-lin" role="row">
                <span role="cell">{{ f.t }}</span>
                <span role="cell">{{ f.b }}</span>
              </div>
            </div>
            <p class="dl-destaque">
              Não vendemos dados pessoais e não os usamos para finalidades diferentes destas.
            </p>
          </article>

          <article id="cookies" class="dl-card-legal">
            <header>
              <span class="dl-num">5</span>
              <h2>Dados de navegação e cookies</h2>
            </header>
            <p>Cookies são pequenos arquivos guardados no seu navegador. Usamos três tipos:</p>
            <div class="dl-grade3">
              <div v-for="c in cookies" :key="c.t" class="dl-mini">
                <span
                  :style="`width: 40px; height: 40px; border-radius: 10px; background: ${c.cor.bg}; color: ${c.cor.fg}; display: flex; align-items: center; justify-content: center`"
                  ><svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path :d="c.icon"></path></svg
                ></span>
                <strong>{{ c.t }}</strong>
                <span>{{ c.d }}</span>
              </div>
            </div>
            <p>
              Você pode apagar ou bloquear cookies nas configurações do navegador. Sem os cookies de
              segurança, talvez não consiga enviar os formulários. Nesse caso, fale com a gente pelo
              WhatsApp ou pelo e-mail.
            </p>
          </article>

          <article id="armazenamento" class="dl-card-legal">
            <header>
              <span class="dl-num">6</span>
              <h2>Onde guardamos e como usamos as informações</h2>
            </header>
            <p>
              Veja onde cada informação fica guardada e para que ela é usada. Só a equipe da
              Delta.io que precisa da informação para atender você tem acesso a ela.
            </p>
            <div class="dl-grade2">
              <div v-for="a in armazenamento" :key="a.n" class="dl-mini">
                <strong>{{ a.n }}</strong>
                <span><b>Onde fica:</b> {{ a.onde }}</span>
                <span><b>Como usamos:</b> {{ a.uso }}</span>
              </div>
            </div>
            <p class="dl-destaque">
              Não vendemos nem cedemos seus dados. Os serviços acima tratam os dados apenas em nome
              da Delta.io, para as finalidades desta política.
            </p>
            <p>
              Alguns desses serviços guardam dados em servidores fora do Brasil. Nesses casos, a
              transferência internacional ocorre nas hipóteses permitidas pela LGPD (art. 33). Só
              repassamos dados a terceiros quando a lei exigir ou por ordem de autoridade judicial
              ou administrativa.
            </p>
          </article>

          <article id="retencao" class="dl-card-legal">
            <header>
              <span class="dl-num">7</span>
              <h2>Por quanto tempo guardamos</h2>
            </header>
            <div class="dl-grade3">
              <div v-for="p in prazos" :key="p.t" class="dl-mini">
                <span class="dl-valor">{{ p.v }}</span>
                <strong>{{ p.t }}</strong>
                <span>{{ p.d }}</span>
              </div>
            </div>
            <p>
              Ao fim desses prazos, os dados são eliminados ou anonimizados, salvo nas hipóteses em
              que a lei permite mantê-los (art. 16 da LGPD).
            </p>
          </article>

          <article id="seguranca" class="dl-card-legal">
            <header>
              <span class="dl-num">8</span>
              <h2>Como protegemos os dados</h2>
            </header>
            <ul class="dl-check">
              <li v-for="s in seguranca" :key="s">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
                ><span>{{ s }}</span>
              </li>
            </ul>
          </article>

          <article id="direitos" class="dl-card-legal">
            <header>
              <span class="dl-num">9</span>
              <h2>Seus direitos como titular</h2>
            </header>
            <p>Pelo art. 18 da LGPD, você pode pedir à Delta.io, a qualquer momento e sem custo:</p>
            <ul class="dl-check dl-check-2col">
              <li v-for="d in direitos" :key="d">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
                ><span>{{ d }}</span>
              </li>
            </ul>
            <p>
              Respondemos pedidos de confirmação e de acesso de forma simplificada imediatamente ou,
              se você preferir uma declaração completa, em até 15 dias (art. 19 da LGPD). Para sua
              segurança, podemos pedir informações que confirmem a sua identidade. Você também pode
              reclamar à ANPD ou aos órgãos de defesa do consumidor.
            </p>
          </article>

          <article id="contato" class="dl-card-legal">
            <header>
              <span class="dl-num">10</span>
              <h2>Canal de privacidade</h2>
            </header>
            <p>
              Para dúvidas sobre esta política ou para exercer os seus direitos, fale com a Delta.io
              pelo e-mail <a :href="`mailto:${email}`">{{ email }}</a
              >, de segunda a sexta, das 8h às 18h. Esse é o nosso canal de comunicação com os
              titulares de dados e com a ANPD.
            </p>
          </article>

          <article id="atualizacoes" class="dl-card-legal">
            <header>
              <span class="dl-num">11</span>
              <h2>Atualizações desta política</h2>
            </header>
            <p>
              Esta política pode ser atualizada para refletir mudanças no site, nos serviços ou na
              legislação. A data da última atualização fica sempre no topo desta página. Quando a
              mudança for relevante, avisaremos no próprio site.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- CHAMADA -->
    <section
      class="dl-no-print"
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
            Dúvidas sobre os seus dados?
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #cbd5e1">
            Fale com o nosso canal de privacidade. Respondemos de segunda a sexta, das 8h às 18h.
          </p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <a
            class="hv-caju"
            :href="`mailto:${email}`"
            style="
              min-height: 56px;
              padding: 0 26px;
              border-radius: 12px;
              background: #f59e4a;
              color: #0f1b2d;
              font-size: 16px;
              font-weight: 700;
              text-decoration: none;
              display: flex;
              align-items: center;
            "
            >Enviar e-mail</a
          >
          <a
            class="hv-soft"
            :href="whatsappHref('Olá! Tenho uma dúvida sobre os meus dados pessoais.')"
            target="_blank"
            rel="noopener"
            style="
              min-height: 56px;
              padding: 0 26px;
              border-radius: 12px;
              border: 1px solid rgba(255, 255, 255, 0.3);
              color: #fff;
              font-size: 16px;
              font-weight: 600;
              text-decoration: none;
              display: flex;
              align-items: center;
            "
            >Falar no WhatsApp</a
          >
        </div>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
