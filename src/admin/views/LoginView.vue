<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { VAlert, VBtn, VForm, VTextField } from 'vuetify/components'
import { isDirectusEnabled } from '../api'
import { authError } from '../authMessages'
import { session, signIn } from '../session'
import AuthShell from '../AuthShell.vue'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const otp = ref('')
const needsOtp = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const form = ref(null)

// Depois de redefinir a senha, o login mostra um aviso (?senha=redefinida).
const passwordReset = route.query.senha === 'redefinida'

const required = (label) => (v) => !!(v && v.trim()) || `Informe ${label}.`

async function submit() {
  error.value = ''
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  try {
    await signIn(email.value.trim(), password.value, needsOtp.value ? otp.value.trim() : undefined)
    const target =
      typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/deltaio')
        ? route.query.redirect
        : '/deltaio'
    router.replace(target)
  } catch (e) {
    if (e.code === 'INVALID_OTP') needsOtp.value = true
    error.value = authError(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <auth-shell title="Entrar no painel" subtitle="Entre para editar o conteúdo do site.">
    <v-alert v-if="!isDirectusEnabled" type="warning" variant="tonal" class="mb-4">
      O painel não está configurado neste ambiente.
    </v-alert>
    <v-alert v-else-if="passwordReset && !error" type="success" variant="tonal" class="mb-4">
      Senha alterada. Entre com a nova senha.
    </v-alert>
    <v-alert v-else-if="session.expired && !error" type="info" variant="tonal" class="mb-4">
      Sua sessão expirou. Entre novamente.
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
        :rules="[required('o e-mail')]"
        autofocus
      />
      <v-text-field
        v-model="password"
        label="Senha"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="current-password"
        prepend-inner-icon="mdi-lock-outline"
        :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
        variant="outlined"
        :rules="[required('a senha')]"
        class="mt-2"
        @click:append-inner="showPassword = !showPassword"
      />
      <div class="login__forgot">
        <router-link :to="{ name: 'admin-forgot' }"> Esqueceu a senha? </router-link>
      </div>
      <v-text-field
        v-if="needsOtp"
        v-model="otp"
        label="Código de verificação (2FA)"
        inputmode="numeric"
        autocomplete="one-time-code"
        variant="outlined"
        class="mt-2"
      />
      <v-btn
        type="submit"
        color="primary"
        variant="flat"
        size="large"
        block
        class="mt-4"
        :loading="loading"
        :disabled="!isDirectusEnabled"
      >
        Entrar
      </v-btn>
    </v-form>
  </auth-shell>
</template>

<style scoped>
.login__forgot {
  margin-top: -4px;
  text-align: right;
  font-size: 0.875rem;
}

.login__forgot a {
  display: inline-flex;
  align-items: center;
  min-height: 44px; /* alvo de toque */
  color: var(--delta-teal);
  font-weight: 600;
  text-decoration: none;
}

.login__forgot a:hover,
.login__forgot a:focus-visible {
  text-decoration: underline;
}
</style>
