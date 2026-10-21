/**
 * Mensagens das telas sem login (entrar, esqueci a senha, redefinir senha).
 * Elas não citam o servidor de conteúdo pelo nome e não revelam se um e-mail existe.
 */
import { errorMessage } from './api'

const AUTH_MESSAGES = {
  NETWORK: 'Não foi possível conectar ao servidor do painel. Verifique se ele está rodando.',
  TIMEOUT: 'O servidor demorou demais para responder. Tente de novo.',
  SERVICE_UNAVAILABLE: 'O servidor está ocupado ou reiniciando. Tente de novo em instantes.',
  USER_SUSPENDED: 'Este usuário está suspenso.',
  DISABLED: 'O painel não está configurado neste ambiente.',
  REQUESTS_EXCEEDED: 'Muitas tentativas seguidas. Aguarde um minuto e tente de novo.',
}

export function authError(error) {
  const message = AUTH_MESSAGES[error?.code] || errorMessage(error)
  return /directus/i.test(message) ? 'Não foi possível concluir agora. Tente de novo.' : message
}
