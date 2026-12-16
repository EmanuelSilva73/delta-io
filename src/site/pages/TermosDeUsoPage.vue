<script setup>
// Termos de uso do site da Delta.io, no padrão da Política de privacidade.
import { computed } from 'vue'
import LegalLayout from '../components/LegalLayout.vue'
import { contactValue, whatsappHref } from '../contact'

const email = computed(() => contactValue('email', 'suporte.deltaio@gmail.com'))
const CHECK = 'm5 12 5 5 9-10'
const X = 'M6 6l12 12 M18 6 6 18'

const resumo = [
  {
    titulo: 'Site informativo',
    texto: 'O site apresenta a Delta.io e os seus serviços. Preços e prazos valem só em proposta.',
    icon: 'M4 5h16v14H4z M8 9h8 M8 13h5',
  },
  {
    titulo: 'Uso responsável',
    texto: 'Use o site e os formulários de boa-fé, com informações verdadeiras.',
    icon: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 12l2 2 4-4',
  },
  {
    titulo: 'Conteúdo protegido',
    texto: 'Marca, textos, imagens e a mascote Cajuína pertencem à Delta.io.',
    icon: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M14.5 9.5a3.5 3.5 0 1 0 0 5',
  },
  {
    titulo: 'Lei brasileira',
    texto:
      'Estes termos seguem a legislação brasileira, inclusive o Código de Defesa do Consumidor.',
    icon: 'M12 4v16 M5 8h14 M7 8l-3 6a3 3 0 0 0 6 0z M17 8l-3 6a3 3 0 0 0 6 0z M8 20h8',
  },
]

const secoes = [
  { id: 'aceitacao', titulo: 'Aceitação dos termos' },
  { id: 'quem-somos', titulo: 'Quem somos' },
  { id: 'uso', titulo: 'Como usar o site' },
  { id: 'conteudo', titulo: 'Informações e propostas' },
  { id: 'formularios', titulo: 'Formulários e contato' },
  { id: 'propriedade', titulo: 'Propriedade intelectual' },
  { id: 'links', titulo: 'Links para outros sites' },
  { id: 'responsabilidade', titulo: 'Disponibilidade e responsabilidade' },
  { id: 'privacidade', titulo: 'Privacidade e dados pessoais' },
  { id: 'alteracoes', titulo: 'Alterações dos termos' },
  { id: 'legislacao', titulo: 'Legislação e foro' },
  { id: 'contato', titulo: 'Contato' },
]

const permitido = [
  'Conhecer os serviços e as soluções da Delta.io.',
  'Pedir propostas, diagnósticos e informações pelos formulários e canais de atendimento.',
  'Compartilhar links das páginas do site.',
]
const proibido = [
  'Enviar informações falsas ou de outra pessoa sem autorização.',
  'Usar robôs, programas ou ataques para sobrecarregar, invadir ou copiar o site.',
  'Enviar spam, vírus ou conteúdo ilegal, ofensivo ou discriminatório.',
  'Copiar ou usar a marca, os textos e as imagens da Delta.io sem autorização.',
]

const botoes = computed(() => [
  { texto: 'Enviar e-mail', href: `mailto:${email.value}` },
  {
    texto: 'Falar no WhatsApp',
    href: whatsappHref('Olá! Tenho uma dúvida sobre os termos de uso do site.'),
    externo: true,
  },
])
</script>

<template>
  <LegalLayout
    pagina="Termos de uso"
    etiqueta="Regras de uso do site"
    titulo="Termos de uso"
    intro="Estas são as regras para usar o site deltaio.com.br. Ao navegar ou enviar um formulário, você concorda com estes termos e com a nossa Política de privacidade."
    atualizada-em="16 de dezembro de 2026"
    resumo-titulo="O que você precisa saber"
    resumo-texto="O essencial em poucas linhas. Os detalhes de cada ponto estão logo abaixo."
    :resumo="resumo"
    :secoes="secoes"
    chamada-titulo="Ficou alguma dúvida?"
    chamada-texto="Fale com a gente. Respondemos de segunda a sexta, das 8h às 18h."
    :botoes="botoes"
  >
    <article id="aceitacao" class="dl-card-legal">
      <header>
        <span class="dl-num">1</span>
        <h2>Aceitação dos termos</h2>
      </header>
      <p>
        Ao acessar e usar o site da Delta.io, você declara que leu e concorda com estes Termos de
        uso e com a nossa <a href="/politica-de-privacidade">Política de privacidade</a>. Se não
        concordar, pedimos que não use o site.
      </p>
    </article>

    <article id="quem-somos" class="dl-card-legal">
      <header>
        <span class="dl-num">2</span>
        <h2>Quem somos</h2>
      </header>
      <p>
        A <strong>Delta.io</strong> é uma empresa de tecnologia que desenvolve sites institucionais,
        sistemas e ferramentas de transparência pública para empresas, prefeituras e câmaras, com
        sedes em Serra Talhada (PE), Teresina (PI) e Araripina (PE) e atendimento em todo o Brasil.
      </p>
    </article>

    <article id="uso" class="dl-card-legal">
      <header>
        <span class="dl-num">3</span>
        <h2>Como usar o site</h2>
      </header>
      <div class="dl-grade2">
        <div class="dl-mini">
          <strong>Você pode</strong>
          <ul class="dl-check">
            <li v-for="p in permitido" :key="p">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
              ><span>{{ p }}</span>
            </li>
          </ul>
        </div>
        <div class="dl-mini">
          <strong>Não é permitido</strong>
          <ul class="dl-check dl-check-nao">
            <li v-for="p in proibido" :key="p">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="X"></path></svg
              ><span>{{ p }}</span>
            </li>
          </ul>
        </div>
      </div>
      <p>
        Podemos bloquear o acesso de quem descumprir estas regras, sem prejuízo das medidas legais
        cabíveis.
      </p>
    </article>

    <article id="conteudo" class="dl-card-legal">
      <header>
        <span class="dl-num">4</span>
        <h2>Informações e propostas</h2>
      </header>
      <p>
        O conteúdo do site é informativo: apresenta a empresa, os serviços e como trabalhamos.
        Exemplos, telas e descrições ilustram as soluções e podem mudar conforme o projeto.
      </p>
      <p class="dl-destaque">
        Preços, prazos e condições valem apenas quando enviados em proposta comercial ou previstos
        em contrato assinado entre as partes.
      </p>
      <p>
        A consultoria para o Programa Nacional de Transparência Pública (PNTP) orienta e acompanha a
        adequação do portal. A avaliação e a concessão dos selos são feitas pelos órgãos
        responsáveis pelo programa, e não pela Delta.io.
      </p>
    </article>

    <article id="formularios" class="dl-card-legal">
      <header>
        <span class="dl-num">5</span>
        <h2>Formulários e contato</h2>
      </header>
      <ul class="dl-check">
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span>As informações enviadas devem ser verdadeiras e de sua responsabilidade.</span>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span
            >Enviar um formulário não cria contrato nem obrigação de contratar, para nenhuma das
            partes.</span
          >
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span
            >Os dados enviados são tratados conforme a
            <a href="/politica-de-privacidade">Política de privacidade</a>.</span
          >
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
          ><span>Respondemos de segunda a sexta, das 8h às 18h.</span>
        </li>
      </ul>
    </article>

    <article id="propriedade" class="dl-card-legal">
      <header>
        <span class="dl-num">6</span>
        <h2>Propriedade intelectual</h2>
      </header>
      <p>
        A marca Delta.io, o logotipo, a mascote Cajuína, os textos, as imagens, o layout e o código
        do site pertencem à Delta.io e são protegidos pela legislação de direitos autorais e de
        propriedade industrial. Não é permitido copiar, reproduzir, modificar ou usar esse conteúdo
        para fins comerciais sem autorização por escrito.
      </p>
      <p>
        Os projetos desenvolvidos para clientes seguem as regras de propriedade definidas em cada
        contrato.
      </p>
    </article>

    <article id="links" class="dl-card-legal">
      <header>
        <span class="dl-num">7</span>
        <h2>Links para outros sites</h2>
      </header>
      <p>
        O site pode ter links para páginas de terceiros, como aplicativos de mensagem, redes sociais
        e ferramentas de acessibilidade do governo. Esses sites têm regras e políticas próprias, e a
        Delta.io não responde pelo conteúdo nem pelas práticas deles.
      </p>
    </article>

    <article id="responsabilidade" class="dl-card-legal">
      <header>
        <span class="dl-num">8</span>
        <h2>Disponibilidade e responsabilidade</h2>
      </header>
      <p>
        Trabalhamos para manter o site no ar, seguro e atualizado, mas ele pode ficar indisponível
        em alguns momentos por manutenção, falhas técnicas ou motivos fora do nosso controle.
        Podemos alterar, suspender ou retirar páginas e recursos a qualquer momento.
      </p>
      <p>
        A Delta.io não se responsabiliza por danos causados pelo uso indevido do site por terceiros
        ou por problemas no equipamento e na conexão de quem acessa, observados os direitos
        previstos no Código de Defesa do Consumidor.
      </p>
    </article>

    <article id="privacidade" class="dl-card-legal">
      <header>
        <span class="dl-num">9</span>
        <h2>Privacidade e dados pessoais</h2>
      </header>
      <p>
        O tratamento de dados pessoais segue a Lei Geral de Proteção de Dados Pessoais (Lei nº
        13.709/2018) e está descrito na nossa
        <a href="/politica-de-privacidade">Política de privacidade</a>. Para saber mais sobre os
        seus direitos, veja a página <a href="/lgpd">LGPD</a>.
      </p>
    </article>

    <article id="alteracoes" class="dl-card-legal">
      <header>
        <span class="dl-num">10</span>
        <h2>Alterações dos termos</h2>
      </header>
      <p>
        Estes termos podem ser atualizados a qualquer momento. A data da última atualização fica no
        topo desta página, e a versão publicada é a que vale. Quando a mudança for relevante,
        avisaremos no próprio site.
      </p>
    </article>

    <article id="legislacao" class="dl-card-legal">
      <header>
        <span class="dl-num">11</span>
        <h2>Legislação e foro</h2>
      </header>
      <p>
        Estes termos seguem as leis brasileiras, em especial o Marco Civil da Internet (Lei nº
        12.965/2014), a LGPD e o Código de Defesa do Consumidor (Lei nº 8.078/1990).
      </p>
      <p>
        Nas relações de consumo, vale o foro do domicílio do consumidor. Nos demais casos, fica
        eleito o foro da comarca de Serra Talhada (PE).
      </p>
    </article>

    <article id="contato" class="dl-card-legal">
      <header>
        <span class="dl-num">12</span>
        <h2>Contato</h2>
      </header>
      <p>
        Dúvidas sobre estes termos? Fale com a Delta.io pelo e-mail
        <a :href="`mailto:${email}`">{{ email }}</a> ou pelo WhatsApp, de segunda a sexta, das 8h às
        18h.
      </p>
    </article>
  </LegalLayout>
</template>
