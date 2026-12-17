<script setup>
// Layout das páginas institucionais de texto (Termos de uso, LGPD...), no mesmo padrão da
// Política de privacidade: topo escuro, resumo em cards, índice lateral, seções numeradas
// (.dl-card-legal em src/site/site.css) e chamada final.
import SiteFooter from './SiteFooter.vue'
import SiteHeader from './SiteHeader.vue'

defineProps({
  pagina: { type: String, required: true },
  etiqueta: { type: String, default: '' },
  titulo: { type: String, required: true },
  intro: { type: String, default: '' },
  atualizadaEm: { type: String, default: '' },
  resumoEtiqueta: { type: String, default: 'Em resumo' },
  resumoTitulo: { type: String, default: '' },
  resumoTexto: { type: String, default: '' },
  resumo: { type: Array, default: () => [] },
  secoes: { type: Array, default: () => [] },
  chamadaTitulo: { type: String, default: '' },
  chamadaTexto: { type: String, default: '' },
  botoes: { type: Array, default: () => [] },
})

const imprimir = () => window.print()
const ICON_IMPRIMIR =
  'M7 9V3h10v6 M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M7 14h10v7H7z'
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
            <li aria-current="page" style="color: #ffffff; font-weight: 600">{{ pagina }}</li>
          </ol>
        </nav>
        <span
          v-if="etiqueta"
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
          >{{ etiqueta }}</span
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
          {{ titulo }}
        </h1>
        <p v-if="intro" style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          {{ intro }}
        </p>
        <div
          v-if="atualizadaEm"
          style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px"
        >
          <span style="font-size: 14px; color: #94a3b8"
            >Última atualização: {{ atualizadaEm }}</span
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
              <path :d="ICON_IMPRIMIR"></path>
            </svg>
            Imprimir ou salvar em PDF
          </button>
        </div>
      </div>
    </section>

    <!-- RESUMO -->
    <section
      v-if="resumo.length"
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
            >{{ resumoEtiqueta }}</span
          >
          <h2 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700">
            {{ resumoTitulo }}
          </h2>
          <p
            v-if="resumoTexto"
            style="margin: 0; font-size: 17px; line-height: 1.7; color: #475569"
          >
            {{ resumoTexto }}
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
            v-for="(r, i) in resumo"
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
              :style="`flex: none; width: 48px; height: 48px; border-radius: 12px; background: ${i % 2 ? '#ffebd9' : '#e6edff'}; color: ${i % 2 ? '#b4530f' : '#1d4ed8'}; display: flex; align-items: center; justify-content: center`"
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

    <!-- CONTEÚDO -->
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
          <slot />
        </div>
      </div>
    </section>

    <!-- CHAMADA -->
    <section
      v-if="chamadaTitulo"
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
            {{ chamadaTitulo }}
          </h2>
          <p style="margin: 0; font-size: 17px; line-height: 1.6; color: #cbd5e1">
            {{ chamadaTexto }}
          </p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <a
            v-for="(b, i) in botoes"
            :key="b.texto"
            :class="i === 0 ? 'hv-caju' : 'hv-soft'"
            :href="b.href"
            :target="b.externo ? '_blank' : null"
            :rel="b.externo ? 'noopener' : null"
            :style="
              i === 0
                ? 'min-height: 56px; padding: 0 26px; border-radius: 12px; background: #f59e4a; color: #0f1b2d; font-size: 16px; font-weight: 700; text-decoration: none; display: flex; align-items: center'
                : 'min-height: 56px; padding: 0 26px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.3); color: #fff; font-size: 16px; font-weight: 600; text-decoration: none; display: flex; align-items: center'
            "
            >{{ b.texto }}</a
          >
        </div>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
