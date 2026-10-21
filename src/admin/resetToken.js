/**
 * Guarda em memória o token do link "redefinir senha" (nunca em localStorage,
 * sessionStorage ou na URL). O router tira o token da barra de endereço logo na chegada
 * e a tela de nova senha o lê uma única vez.
 */
let pending = ''

export function stashResetToken(token) {
  pending = token
}

export function takeResetToken() {
  const token = pending
  pending = ''
  return token
}
