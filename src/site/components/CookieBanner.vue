<script setup>
import { onMounted } from 'vue'
import { acceptCookies, cookiesOpen, initConsent } from '../consent'

// Aviso de cookies em todas as páginas do site. O GA só carrega depois do "Entendi".
onMounted(initConsent)
</script>

<template>
  <div class="dl-site">
    <!-- COOKIES / LGPD: aviso simples, uma linha -->
    <template v-if="cookiesOpen">
      <div
        role="region"
        aria-label="Aviso de cookies"
        style="
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 100;
          background: #ffffff;
          border-top: 1px solid #e3e8f0;
          box-shadow: 0 -10px 30px -18px rgba(15, 27, 45, 0.35);
        "
      >
        <div
          style="
            max-width: 1200px;
            margin: 0 auto;
            padding: 10px 20px;
            box-sizing: border-box;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 8px 20px;
          "
        >
          <p style="margin: 0; flex: 1 1 200px; font-size: 14px; line-height: 1.5; color: #334155">
            Usamos cookies para o site funcionar e para melhorar sua experiência. Ao clicar em
            <strong style="color: #0f1b2d">Entendi</strong>, você concorda com o uso de cookies,
            conforme a nossa
            <a href="/politica-de-privacidade" style="color: #1d4ed8; font-weight: 600"
              >Política de privacidade</a
            >
            e a LGPD.
          </p>
          <button
            class="hv-primary"
            type="button"
            @click="acceptCookies"
            style="
              flex: none;
              min-height: 38px;
              padding: 0 22px;
              border: 0;
              border-radius: 10px;
              background: #1d4ed8;
              color: #fff;
              font:
                600 14px Inter,
                system-ui,
                sans-serif;
              cursor: pointer;
            "
          >
            Entendi
          </button>
        </div>
      </div>
    </template>
  </div>
</template>
