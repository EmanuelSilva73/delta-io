<script setup>
// Página de acessibilidade da Delta.io, no mesmo padrão da política de privacidade
// (estilos .dl-card-legal em src/site/site.css).
import { computed } from 'vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { contactValue, whatsappHref } from '../contact'

const email = computed(() => contactValue('email', 'suporte.deltaio@gmail.com'))
const CHECK = 'm5 12 5 5 9-10'

const recursos = [
  {
    t: 'Funciona em qualquer tela',
    d: 'O site se adapta a celulares, tablets e computadores, sem perder conteúdo.',
    icon: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M11 18h2',
    cor: { bg: '#e6edff', fg: '#1d4ed8' },
  },
  {
    t: 'Navegação pelo teclado',
    d: 'Links, botões e formulários podem ser usados com a tecla Tab, com o foco sempre visível.',
    icon: 'M3 7h18v10H3z M7 11h.01 M11 11h.01 M15 11h.01 M8 14h8',
    cor: { bg: '#ffebd9', fg: '#b4530f' },
  },
  {
    t: 'Leitores de tela',
    d: 'Títulos organizados, textos alternativos em imagens e descrições em ícones e menus.',
    icon: 'M3 10v4 M7 7v10 M11 4v16 M15 8v8 M19 11v2',
    cor: { bg: '#e6edff', fg: '#1d4ed8' },
  },
  {
    t: 'Tradução para Libras',
    d: 'O VLibras, tradutor oficial do governo federal, traduz o conteúdo do site para a Língua Brasileira de Sinais. Use o botão azul no canto da tela.',
    icon: 'M8 13V5a1.5 1.5 0 0 1 3 0v6 M11 10V4a1.5 1.5 0 0 1 3 0v6 M14 10V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3 14a1.5 1.5 0 0 1 2.5-1.6L8 15',
    cor: { bg: '#e6edff', fg: '#1d4ed8' },
  },
  {
    t: 'Texto maior e alto contraste',
    d: 'No topo de todas as páginas, use A+ e A− para mudar o tamanho do texto e Contraste para fundo preto com letras claras. Sua escolha fica salva.',
    icon: 'M4 18 9 6l5 12 M6 14h6 M17 9v6 M14 12h6',
    cor: { bg: '#ffebd9', fg: '#b4530f' },
  },
  {
    t: 'Leitura confortável',
    d: 'Bom contraste entre texto e fundo, fontes legíveis e a página pode ser ampliada sem quebrar.',
    icon: 'M12 5c-5 0-9 7-9 7s4 7 9 7 9-7 9-7-4-7-9-7z M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
    cor: { bg: '#ffebd9', fg: '#b4530f' },
  },
]

const atalhos = [
  ['Ampliar a página', 'Ctrl e + (no Mac, Cmd e +)'],
  ['Reduzir a página', 'Ctrl e − (no Mac, Cmd e −)'],
  ['Voltar ao tamanho normal', 'Ctrl e 0 (no Mac, Cmd e 0)'],
  ['Ir para o próximo link ou campo', 'Tab'],
  ['Voltar ao link ou campo anterior', 'Shift e Tab'],
  ['Abrir um link ou acionar um botão', 'Enter'],
]

const boasPraticas = [
  'Estrutura de títulos em ordem, para quem navega por leitores de tela.',
  'Caminho da página ("Início › página atual") no topo das páginas internas.',
  'Formulários com rótulos em todos os campos e mensagens de erro claras.',
  'Ícones sem texto com descrição para leitores de tela.',
  'Nenhuma informação transmitida apenas por cor.',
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
            <li aria-current="page" style="color: #ffffff; font-weight: 600">Acessibilidade</li>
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
          >Site para todas as pessoas</span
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
          Acessibilidade
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Queremos que todas as pessoas consigam usar o site da Delta.io, inclusive quem tem
          deficiência visual, auditiva, motora ou cognitiva. Veja os recursos disponíveis e como nos
          avisar se encontrar alguma dificuldade.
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
            >Recursos do site</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            Pensado para ser usado por todos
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
            v-for="r in recursos"
            :key="r.t"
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
            <h3 style="margin: 0; font-size: 20px; font-weight: 600">{{ r.t }}</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #475569">{{ r.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- DETALHES -->
    <section
      style="
        position: relative;
        z-index: 3;
        background: #f6f8fb;
        box-shadow: 0 -16px 36px -20px rgba(15, 27, 45, 0.22);
      "
    >
      <div
        class="dl-texto-legal"
        style="max-width: 1200px; margin: 0 auto; padding: 80px 32px 96px; box-sizing: border-box"
      >
        <article class="dl-card-legal">
          <header>
            <span class="dl-num">1</span>
            <h2>Atalhos do navegador</h2>
          </header>
          <p>
            Estes atalhos funcionam na maioria dos navegadores e ajudam a ler e navegar no site:
          </p>
          <div class="dl-tabela" role="table" aria-label="Atalhos do navegador">
            <div class="dl-tabela-cab" role="row">
              <span role="columnheader">O que você quer fazer</span>
              <span role="columnheader">Atalho</span>
            </div>
            <div v-for="a in atalhos" :key="a[0]" class="dl-tabela-lin" role="row">
              <span role="cell">{{ a[0] }}</span>
              <span role="cell">{{ a[1] }}</span>
            </div>
          </div>
        </article>

        <article class="dl-card-legal">
          <header>
            <span class="dl-num">2</span>
            <h2>Boas práticas que seguimos</h2>
          </header>
          <p>
            Usamos como referência as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) e o
            Modelo de Acessibilidade em Governo Eletrônico (eMAG), o mesmo cuidado que levamos aos
            portais das prefeituras e câmaras que atendemos.
          </p>
          <ul class="dl-check">
            <li v-for="b in boasPraticas" :key="b">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="CHECK"></path></svg
              ><span>{{ b }}</span>
            </li>
          </ul>
        </article>

        <article class="dl-card-legal">
          <header>
            <span class="dl-num">3</span>
            <h2>Encontrou alguma dificuldade?</h2>
          </header>
          <p>
            A acessibilidade é um trabalho contínuo. Se alguma parte do site estiver difícil de
            usar, conte para a gente pelo e-mail <a :href="`mailto:${email}`">{{ email }}</a> ou
            pelo WhatsApp, informando a página e o que aconteceu. Vamos analisar e corrigir o quanto
            antes.
          </p>
          <p class="dl-destaque">Atendimento de segunda a sexta, das 8h às 18h.</p>
        </article>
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
            Seu portal também precisa ser acessível?
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #cbd5e1">
            Acessibilidade é um dos critérios do PNTP. Ajudamos prefeituras e câmaras a deixar o
            portal em dia.
          </p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <a
            class="hv-caju"
            href="/consultoria-pntp"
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
            >Conhecer a consultoria PNTP</a
          >
          <a
            class="hv-soft"
            :href="whatsappHref('Olá! Encontrei uma dificuldade de acessibilidade no site.')"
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
            >Relatar uma dificuldade</a
          >
        </div>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
