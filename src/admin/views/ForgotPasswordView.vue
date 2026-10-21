<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { VAlert, VBtn, VForm, VTextField } from 'vuetify/components'
import { isDirectusEnabled, requestPasswordReset } from '../api'
import { authError } from '../authMessages'
import { RULES } from '../schema'
import AuthShell from '../AuthShell.vue'

// Espera entre um envio e outro, para não estourar o limite de requisições.
const RESEND_WAIT_S = 60

const email = ref('')
const loading = ref(false)
const sent = ref(false)
const error = ref('')
const wait = ref(0)
const form = ref(null)

let timer = null
function startWait() {
  wait.value = RESEND_WAIT_S
  clearInterval(timer)
  timer = setInterval(() => {
    wait.value -= 1
    if (wait.value <= 0) clearInterval(timer)
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))

const required = (v) => !!(v && v.trim()) || 'Informe o e-mail.'

async function submit() {
  error.value = ''
  const { valid } = await form.value.validate()
  if (!valid || wait.value > 0) return
  loading.value = true
  try {
    await requestPasswordReset(email.value.trim())
    // Mesma resposta para qualquer e-mail: a tela não diz se ele está cadastrado.
    sent.value = true
    startWait()
  } catch (e) {
    error.value =
      e.code === 'INVALID_PAYLOAD'
        ? 'Não foi possível enviar o link agora. Tente de novo mais tarde.'
        : authError(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <auth-shell
    title="Esqueceu a senha?"
    subtitle="Informe o e-mail da sua conta para receber um link de redefinição."
  >
    <v-alert v-if="!isDirectusEnabled" type="warning" variant="tonal" class="mb-4">
      O painel não está configurado neste ambiente.
    </v-alert>
    <v-alert v-if="sent" type="success" variant="tonal" class="mb-4" role="status">
      Se o e-mail estiver cadastrado, enviaremos um link para redefinir a senha. Confira também a
      caixa de spam. O link vale por 24 horas.
    </v-alert>
    <v-alert v-if="error" type="error" variant="tonal" class="mb-4" role="alert">
      {{ error }}
    </v-alert>

    <v-form ref="form" @submit.prevent="submit">
      <v-text-field
        v-model="email"
        label="E-mail"
        type="email"
        autocomplete="username"
        prepend-inner-icon="mdi-email-outline"
        variant="outlined"
        :rules="[required, RULES.email]"
        autofocus
      />
      <v-btn
        type="submit"
        color="primary"
        variant="flat"
        size="large"
        block
        class="mt-2"
        :loading="loading"
        :disabled="!isDirectusEnabled || wait > 0"
      >
        {{ wait > 0 ? `Enviar de novo em ${wait}s` : sent ? 'Enviar de novo' : 'Enviar link' }}
      </v-btn>
    </v-form>

    <div class="auth-back">
      <router-link :to="{ name: 'admin-login' }">
        <v-icon icon="mdi-arrow-left" size="16" />
        Voltar para o login
      </router-link>
    </div>
  </auth-shell>
</template>

<style scoped>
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
