<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { VAlert, VBtn, VForm, VIcon, VProgressLinear, VTextField } from 'vuetify/components'
import { isDirectusEnabled, resetPassword } from '../api'
import { authError } from '../authMessages'
import { takeResetToken } from '../resetToken'
import AuthShell from '../AuthShell.vue'

const router = useRouter()

const MIN_LENGTH = 8

// O token vem do link do e-mail; o router já o tirou da URL e o guardou só em memória.
let token = takeResetToken()

/** Lê (sem validar) o prazo do token, só para avisar antes de a pessoa digitar a senha. */
function looksUsable(value) {
  try {
    const part = value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(part))
    return payload.scope === 'password-reset' && (!payload.exp || payload.exp * 1000 > Date.now())
  } catch {
    return false
  }
}

// 'form' | 'invalid' | 'done'
const state = ref(token && looksUsable(token) ? 'form' : 'invalid')
if (state.value === 'invalid') token = ''

const password = ref('')
const confirm = ref('')
const show = ref(false)
const loading = ref(false)
const error = ref('')
const form = ref(null)

const checks = computed(() => {
  const v = password.value
  return [
    { label: `Pelo menos ${MIN_LENGTH} caracteres`, ok: v.length >= MIN_LENGTH, required: true },
    { label: 'Letras maiúsculas e minúsculas', ok: /[a-z]/.test(v) && /[A-Z]/.test(v) },
    { label: 'Pelo menos um número', ok: /\d/.test(v) },
    { label: 'Pelo menos um símbolo (ex.: ! @ # ?)', ok: /[^A-Za-z0-9]/.test(v) },
  ]
})

const strength = computed(() => {
  if (!password.value) return null
  let score = checks.value.filter((c) => c.ok).length
  if (password.value.length >= 12) score += 1
  if (password.value.length < MIN_LENGTH) score = Math.min(score, 1)
  if (score <= 2) return { label: 'Fraca', value: 33, color: 'error' }
  if (score <= 3) return { label: 'Razoável', value: 66, color: 'warning' }
  return { label: 'Forte', value: 100, color: 'success' }
})

const rules = {
  password: [
    (v) => !!v || 'Informe a nova senha.',
    (v) => (v || '').length >= MIN_LENGTH || `Use pelo menos ${MIN_LENGTH} caracteres.`,
  ],
  confirm: [
    (v) => !!v || 'Repita a nova senha.',
    (v) => v === password.value || 'As senhas não são iguais.',
  ],
}

async function submit() {
  error.value = ''
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  try {
    await resetPassword(token, password.value)
    token = ''
    password.value = ''
    confirm.value = ''
    state.value = 'done'
  } catch (e) {
    if (['INVALID_TOKEN', 'TOKEN_EXPIRED', 'FORBIDDEN'].includes(e.code)) {
      token = ''
      state.value = 'invalid'
    } else if (['FAILED_VALIDATION', 'INVALID_PAYLOAD'].includes(e.code)) {
      error.value =
        'Esta senha não atende às regras de senha do painel. Tente uma senha mais forte.'
    } else {
      error.value = authError(e)
    }
  } finally {
    loading.value = false
  }
}

const goToLogin = () => router.push({ name: 'admin-login', query: { senha: 'redefinida' } })
</script>

<template>
  <auth-shell
    :title="state === 'done' ? 'Senha alterada' : 'Criar nova senha'"
    :subtitle="state === 'form' ? 'Escolha uma senha nova para entrar no painel.' : ''"
  >
    <v-alert v-if="!isDirectusEnabled" type="warning" variant="tonal" class="mb-4">
      O painel não está configurado neste ambiente.
    </v-alert>

    <template v-if="state === 'invalid'">
      <v-alert type="error" variant="tonal" class="mb-4" role="alert">
        Este link de redefinição é inválido ou expirou. Abra o link mais recente do e-mail ou peça
        um novo.
      </v-alert>
      <v-btn :to="{ name: 'admin-forgot' }" color="primary" variant="flat" size="large" block>
        Pedir um novo link
      </v-btn>
    </template>

    <template v-else-if="state === 'done'">
      <v-alert type="success" variant="tonal" class="mb-4" role="status">
        Pronto! Sua senha foi alterada. Entre com a nova senha.
      </v-alert>
      <v-btn color="primary" variant="flat" size="large" block @click="goToLogin">
        Ir para o login
      </v-btn>
    </template>

    <template v-else>
      <v-alert v-if="error" type="error" variant="tonal" class="mb-4" role="alert">
        {{ error }}
      </v-alert>

      <v-form ref="form" @submit.prevent="submit">
        <v-text-field
          v-model="password"
          label="Nova senha"
          :type="show ? 'text' : 'password'"
          autocomplete="new-password"
          prepend-inner-icon="mdi-lock-outline"
          :append-inner-icon="show ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
          variant="outlined"
          :rules="rules.password"
          autofocus
          @click:append-inner="show = !show"
        />

        <div class="strength" aria-live="polite">
          <template v-if="strength">
            <v-progress-linear
              :model-value="strength.value"
              :color="strength.color"
              height="6"
              rounded
              aria-hidden="true"
            />
            <span class="strength__label">Força da senha: {{ strength.label }}</span>
          </template>
          <ul class="strength__checks">
            <li v-for="check in checks" :key="check.label" :class="{ ok: check.ok }">
              <v-icon
                :icon="check.ok ? 'mdi-check-circle' : 'mdi-circle-outline'"
                size="16"
                aria-hidden="true"
              />
              {{ check.label }}{{ check.required ? ' (obrigatório)' : '' }}
            </li>
          </ul>
        </div>

        <v-text-field
          v-model="confirm"
          label="Confirmar nova senha"
          :type="show ? 'text' : 'password'"
          autocomplete="new-password"
          prepend-inner-icon="mdi-lock-check-outline"
          :append-inner-icon="show ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
          variant="outlined"
          :rules="rules.confirm"
          class="mt-3"
          @click:append-inner="show = !show"
        />

        <v-btn
          type="submit"
          color="primary"
          variant="flat"
          size="large"
          block
          class="mt-3"
          :loading="loading"
          :disabled="!isDirectusEnabled"
        >
          Salvar nova senha
        </v-btn>
      </v-form>
    </template>

    <div v-if="state !== 'done'" class="auth-back">
      <router-link :to="{ name: 'admin-login' }">
        <v-icon icon="mdi-arrow-left" size="16" />
        Voltar para o login
      </router-link>
    </div>
  </auth-shell>
</template>

<style scoped>
.strength {
  margin: 6px 0 4px;
}

.strength__label {
  display: block;
  margin-top: 6px;
  color: var(--delta-text-muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.strength__checks {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: var(--delta-text-muted);
  font-size: 0.82rem;
}

.strength__checks li {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 0;
}

.strength__checks li.ok {
  color: #1b7f3b;
}

.auth-back {
  margin-top: 24px;
  text-align: center;
  font-size: 0.9rem;
}

.auth-back a {
  display: inline-flex;
  align-items: center;
  min-height: 44px; /* alvo de toque */
  gap: 6px;
  color: var(--delta-teal);
  font-weight: 600;
  text-decoration: none;
}

.auth-back a:hover,
.auth-back a:focus-visible {
  text-decoration: underline;
}
</style>
