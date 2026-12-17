<script setup>
// Página LGPD: explica a Lei Geral de Proteção de Dados, como a Delta.io a aplica e como o titular
// exerce os seus direitos. Mesmo padrão da Política de privacidade.
import { computed } from 'vue'
import LegalLayout from '../components/LegalLayout.vue'
import { contactValue, whatsappHref } from '../contact'

const email = computed(() => contactValue('email', 'suporte.deltaio@gmail.com'))
const CHECK = 'm5 12 5 5 9-10'

const resumo = [
  {
    titulo: 'O que é a LGPD',
    texto: 'A lei que protege os dados pessoais e garante direitos a quem é dono deles.',
    icon: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h4',
  },
  {
    titulo: 'Como aplicamos',
    texto: 'No nosso site e nos sistemas que entregamos a empresas, prefeituras e câmaras.',
    icon: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 12l2 2 4-4',
  },
  {
    titulo: 'Seus direitos',
    texto: 'Acesso, correção, exclusão, portabilidade e outros, sem custo.',
    icon: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4 21a8 8 0 0 1 16 0',
  },
  {
    titulo: 'Como pedir',
    texto: 'Envie seu pedido pelo canal de privacidade. Respondemos dentro dos prazos da lei.',
    icon: 'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
  },
]

const secoes = [
  { id: 'o-que-e', titulo: 'O que é a LGPD' },
  { id: 'conceitos', titulo: 'Conceitos importantes' },
  { id: 'principios', titulo: 'Princípios da lei' },
  { id: 'como-aplicamos', titulo: 'Como a Delta.io aplica a LGPD' },
  { id: 'direitos', titulo: 'Seus direitos' },
  { id: 'como-pedir', titulo: 'Como fazer uma solicitação' },
  { id: 'incidentes', titulo: 'Incidentes de segurança' },
  { id: 'canal', titulo: 'Canal de privacidade' },
]

const conceitos = [
  [
    'Dado pessoal',
    'Qualquer informação que identifique ou possa identificar uma pessoa, como nome, CPF, e-mail ou telefone.',
  ],
  [
    'Dado pessoal sensível',
    'Dados sobre saúde, religião, origem racial, opinião política, biometria e outros que exigem cuidado maior.',
  ],
  ['Titular', 'A pessoa a quem os dados se referem.'],
  ['Controlador', 'Quem decide para que e como os dados pessoais são usados.'],
  ['Operador', 'Quem trata os dados em nome do controlador, seguindo as instruções dele.'],
  [
    'ANPD',
    'A Autoridade Nacional de Proteção de Dados, que orienta e fiscaliza o cumprimento da lei.',
  ],
]

const principios = [
  ['Finalidade', 'Usar os dados para propósitos legítimos, específicos e informados.'],
  ['Adequação', 'O uso precisa combinar com a finalidade informada.'],
  ['Necessidade', 'Coletar apenas o mínimo necessário.'],
  ['Livre acesso', 'O titular pode consultar, de forma fácil e gratuita, os seus dados.'],
  ['Qualidade dos dados', 'Manter os dados corretos, claros e atualizados.'],
  ['Transparência', 'Informar com clareza como os dados são tratados.'],
  ['Segurança', 'Proteger os dados contra acessos indevidos, perdas e vazamentos.'],
  ['Prevenção', 'Adotar medidas para evitar danos antes que aconteçam.'],
  ['Não discriminação', 'Nunca usar dados para discriminar de forma ilícita ou abusiva.'],
  ['Responsabilização', 'Demonstrar as medidas adotadas para cumprir a lei.'],
]

const aplicacao = [
  {
    t: 'No nosso site',
    d: 'Somos a controladora dos dados enviados pelos formulários e canais de atendimento. Coletamos só o necessário para responder, preparar propostas e prestar os serviços, como explica a Política de privacidade.',
  },
  {
    t: 'Nos projetos para clientes',
    d: 'Quando desenvolvemos ou mantemos sites e sistemas de empresas, prefeituras e câmaras, atuamos como operadora: tratamos os dados conforme as instruções e a política de cada cliente.',
  },
  {
    t: 'Na gestão pública',
    d: 'Ouvidoria, e-SIC, Portal da Transparência e Carta de Serviços são pensados para equilibrar a transparência exigida por lei com a proteção dos dados pessoais dos cidadãos.',
  },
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

const passos = [
  [
    'Envie o pedido',
    'Mande um e-mail para o canal de privacidade dizendo qual direito quer exercer.',
  ],
  [
    'Confirme sua identidade',
    'Para sua segurança, podemos pedir informações que confirmem que você é o titular.',
  ],
  [
    'Receba a resposta',
    'Confirmação e acesso de forma simplificada imediatamente, ou declaração completa em até 15 dias.',
  ],
]

const botoes = computed(() => [
  { texto: 'Enviar e-mail', href: `mailto:${email.value}` },
  {
    texto: 'Falar no WhatsApp',
    href: whatsappHref('Olá! Quero fazer uma solicitação sobre os meus dados pessoais (LGPD).'),
    externo: true,
  },
])
</script>

<template>
  <LegalLayout
    pagina="LGPD"
    etiqueta="Lei nº 13.709/2018"
    titulo="LGPD na Delta.io"
    intro="Entenda o que é a Lei Geral de Proteção de Dados Pessoais, como a Delta.io cuida dos dados que recebe e como você pode exercer os seus direitos."
    atualizada-em="16 de dezembro de 2026"
    resumo-titulo="Proteção de dados, sem complicação"
    resumo-texto="O essencial em poucas linhas. Os detalhes de cada ponto estão logo abaixo."
    :resumo="resumo"
    :secoes="secoes"
    chamada-titulo="Quer exercer seus direitos?"
    chamada-texto="Fale com o nosso canal de privacidade. Respondemos de segunda a sexta, das 8h às 18h."
    :botoes="botoes"
  >
    <article id="o-que-e" class="dl-card-legal">
      <header>
        <span class="dl-num">1</span>
        <h2>O que é a LGPD</h2>
      </header>
      <p>
        A Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) define regras para
        coletar, usar, guardar e compartilhar dados pessoais no Brasil, tanto em meio digital quanto
        em papel. Ela vale para empresas e órgãos públicos e tem como objetivo proteger a
        privacidade e a liberdade das pessoas.
      </p>
    </article>

    <article id="conceitos" class="dl-card-legal">
      <header>
        <span class="dl-num">2</span>
        <h2>Conceitos importantes</h2>
      </header>
      <div class="dl-grade3">
        <div v-for="c in conceitos" :key="c[0]" class="dl-mini">
          <strong>{{ c[0] }}</strong>
          <span>{{ c[1] }}</span>
        </div>
      </div>
    </article>

    <article id="principios" class="dl-card-legal">
      <header>
        <span class="dl-num">3</span>
        <h2>Princípios da lei</h2>
      </header>
      <p>Todo uso de dados pessoais deve seguir a boa-fé e estes princípios (art. 6º da LGPD):</p>
      <ul class="dl-check dl-check-2col">
        <li v-for="p in principios" :key="p[0]">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span
            ><b>{{ p[0] }}:</b> {{ p[1] }}</span
          >
        </li>
      </ul>
    </article>

    <article id="como-aplicamos" class="dl-card-legal">
      <header>
        <span class="dl-num">4</span>
        <h2>Como a Delta.io aplica a LGPD</h2>
      </header>
      <div class="dl-grade3">
        <div v-for="a in aplicacao" :key="a.t" class="dl-mini">
          <strong>{{ a.t }}</strong>
          <span>{{ a.d }}</span>
        </div>
      </div>
      <p class="dl-destaque">
        Não vendemos dados pessoais e adotamos medidas técnicas e administrativas para protegê-los.
      </p>
    </article>

    <article id="direitos" class="dl-card-legal">
      <header>
        <span class="dl-num">5</span>
        <h2>Seus direitos</h2>
      </header>
      <p>Pelo art. 18 da LGPD, você pode pedir, a qualquer momento e sem custo:</p>
      <ul class="dl-check dl-check-2col">
        <li v-for="d in direitos" :key="d">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span>{{ d }}</span>
        </li>
      </ul>
      <p>
        Se não ficar satisfeito com a resposta, você também pode reclamar à Autoridade Nacional de
        Proteção de Dados (ANPD) ou aos órgãos de defesa do consumidor.
      </p>
    </article>

    <article id="como-pedir" class="dl-card-legal">
      <header>
        <span class="dl-num">6</span>
        <h2>Como fazer uma solicitação</h2>
      </header>
      <div class="dl-grade3">
        <div v-for="(p, i) in passos" :key="p[0]" class="dl-mini">
          <span class="dl-valor">{{ i + 1 }}</span>
          <strong>{{ p[0] }}</strong>
          <span>{{ p[1] }}</span>
        </div>
      </div>
    </article>

    <article id="incidentes" class="dl-card-legal">
      <header>
        <span class="dl-num">7</span>
        <h2>Incidentes de segurança</h2>
      </header>
      <p>
        Se acontecer um incidente de segurança que possa trazer risco ou dano relevante aos
        titulares, como um vazamento de dados, a Delta.io vai comunicar a ANPD e as pessoas
        afetadas, informando o que aconteceu e as medidas adotadas, como determina a LGPD.
      </p>
    </article>

    <article id="canal" class="dl-card-legal">
      <header>
        <span class="dl-num">8</span>
        <h2>Canal de privacidade</h2>
      </header>
      <p>
        Para dúvidas sobre a LGPD ou para exercer os seus direitos, fale com a Delta.io pelo e-mail
        <a :href="`mailto:${email}`">{{ email }}</a
        >, de segunda a sexta, das 8h às 18h. Esse é o nosso canal de comunicação com os titulares
        de dados e com a ANPD.
      </p>
      <p>
        Veja também a nossa <a href="/politica-de-privacidade">Política de privacidade</a> e os
        <a href="/termos-de-uso">Termos de uso</a>.
      </p>
    </article>
  </LegalLayout>
</template>
