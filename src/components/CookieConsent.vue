<script setup>
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useCookieConsent } from '../composables/useCookieConsent'
import avatarSrc from '../assets/cajuina/modelos/cajuina-avatar.svg'

// Banner de consentimento (LGPD): aparece na primeira visita e pelo link
// "Preferências de cookies" do rodapé. Regras e armazenamento em useCookieConsent.js.
const {
  consent,
  bannerOpen,
  customizing,
  acceptAll,
  rejectOptional,
  savePreferences,
  close,
} = useCookieConsent()

const analytics = ref(false)

// Ao abrir as preferências, os interruptores mostram a escolha atual.
watch(
  bannerOpen,
  (open) => {
    if (open) analytics.value = consent.value?.analytics === true
  },
  { immediate: true },
)
</script>

<template>
  <Transition name="consent">
    <div
      v-if="bannerOpen"
      class="consent"
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
    >
      <div class="consent-head">
        <img :src="avatarSrc" alt="" class="consent-avatar" width="44" height="44">
        <div>
          <p class="consent-label mono">&gt; cookies</p>
          <h2 id="consent-title" class="consent-title">Sua privacidade importa</h2>
        </div>
        <button
          v-if="consent"
          type="button"
          class="consent-close"
          aria-label="Fechar"
          @click="close"
        >
          <v-icon icon="mdi-close" size="20" />
        </button>
      </div>

      <p id="consent-text" class="consent-text">
        Usamos cookies necessários para o site funcionar e, com a sua autorização, cookies de
        estatística para entender como ele é usado. Você pode mudar a sua escolha quando quiser.
        Saiba mais na
        <RouterLink to="/politica-de-cookies" class="consent-link">Política de Cookies</RouterLink>
        e na
        <RouterLink to="/politica-de-privacidade" class="consent-link">Política de Privacidade</RouterLink>.
      </p>

      <div v-if="customizing" class="consent-options">
        <label class="consent-option">
          <span>
            <span class="option-title">Necessários</span>
            <span class="option-text">Funcionamento, segurança e a sua escolha de cookies.</span>
          </span>
          <span class="switch">
            <input type="checkbox" checked disabled aria-describedby="always-on">
            <span class="switch-ui" aria-hidden="true" />
          </span>
          <span id="always-on" class="option-state mono">sempre ativos</span>
        </label>

        <label class="consent-option">
          <span>
            <span class="option-title">Estatística</span>
            <span class="option-text">Google Analytics: páginas visitadas e origem das visitas, de forma agregada.</span>
          </span>
          <span class="switch">
            <input v-model="analytics" type="checkbox">
            <span class="switch-ui" aria-hidden="true" />
          </span>
          <span class="option-state mono">{{ analytics ? 'ativado' : 'desativado' }}</span>
        </label>
      </div>

      <div class="consent-actions">
        <template v-if="customizing">
          <button type="button" class="c-btn c-btn--primary" @click="savePreferences(analytics)">
            Salvar preferências
          </button>
          <button type="button" class="c-btn c-btn--outline" @click="acceptAll">
            Aceitar todos
          </button>
        </template>
        <template v-else>
          <button type="button" class="c-btn c-btn--primary" @click="acceptAll">
            Aceitar todos
          </button>
          <button type="button" class="c-btn c-btn--outline" @click="rejectOptional">
            Rejeitar opcionais
          </button>
          <button type="button" class="c-btn c-btn--ghost" @click="customizing = true">
            Personalizar
          </button>
        </template>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.consent {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 200;
  width: min(480px, calc(100vw - 32px));
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  padding: 24px;
  border: 1px solid var(--delta-border);
  border-radius: 20px;
  background: var(--delta-card);
  color: #ffffff;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
}

.consent-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.consent-avatar {
  flex: 0 0 44px;
  border-radius: 50%;
  background: var(--delta-card-2);
}

.consent-label {
  margin: 0;
  color: var(--delta-cyan);
  font-size: 0.78rem;
}

.consent-title {
  margin: 2px 0 0;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.consent-close {
  display: inline-flex;
  margin-left: auto;
  padding: 6px;
  color: #a9b0b5;
  background: none;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}

.consent-close:hover {
  color: #ffffff;
}

.consent-text {
  margin: 16px 0 0;
  color: #c3c9cd;
  font-size: 0.9rem;
  line-height: 1.6;
}

.consent-link {
  color: var(--delta-cyan-light);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.consent-options {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.consent-option {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 16px;
  padding: 14px 16px;
  border: 1px solid var(--delta-border);
  border-radius: 12px;
  background: var(--delta-card-2);
  cursor: pointer;
}

.consent-option > span:first-child {
  grid-row: 1 / 3;
}

.option-title {
  display: block;
  font-size: 0.95rem;
  font-weight: 600;
}

.option-text {
  display: block;
  margin-top: 4px;
  color: #a9b0b5;
  font-size: 0.82rem;
  line-height: 1.5;
}

.option-state {
  justify-self: end;
  margin-top: 6px;
  color: #7d858a;
  font-size: 0.72rem;
}

/* Interruptor */
.switch {
  position: relative;
  display: inline-flex;
  justify-self: end;
}

.switch input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.switch input:disabled {
  cursor: not-allowed;
}

.switch-ui {
  position: relative;
  display: inline-block;
  width: 42px;
  height: 24px;
  border: 1px solid #2c3337;
  border-radius: 999px;
  background: #22282c;
  transition: background 0.2s ease;
}

.switch-ui::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #7d858a;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.switch input:checked + .switch-ui {
  border-color: var(--delta-cyan);
  background: rgba(1, 185, 224, 0.25);
}

.switch input:checked + .switch-ui::after {
  background: var(--delta-cyan);
  transform: translateX(18px);
}

.switch input:disabled + .switch-ui {
  opacity: 0.6;
}

.switch input:focus-visible + .switch-ui {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 2px;
}

/* Botões no padrão do site */
.consent-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.c-btn {
  flex: 1 1 auto;
  height: 44px;
  padding: 0 18px;
  border-radius: 6px;
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.c-btn:focus-visible {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 2px;
}

.c-btn--primary {
  border: 0;
  background: var(--delta-cyan);
  color: var(--delta-ink);
}

.c-btn--primary:hover {
  background: #22c6ea;
}

.c-btn--outline {
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: transparent;
  color: #ffffff;
}

.c-btn--outline:hover {
  border-color: rgba(255, 255, 255, 0.6);
}

.c-btn--ghost {
  flex: 0 1 auto;
  border: 0;
  background: transparent;
  color: var(--delta-cyan-light);
}

.c-btn--ghost:hover {
  color: #ffffff;
}

.consent-enter-active,
.consent-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.consent-enter-from,
.consent-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (max-width: 600px) {
  .consent {
    right: 16px;
    bottom: 16px;
    padding: 20px;
  }

  .c-btn {
    flex-basis: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .consent-enter-active,
  .consent-leave-active {
    transition: none;
  }
}
</style>
