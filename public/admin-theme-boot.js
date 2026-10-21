// Tema do painel /deltaio antes da primeira pintura (evita piscar claro/escuro ao abrir).
// Arquivo externo porque a CSP do painel não permite script inline. Só lê a chave do tema
// no localStorage (nada sensível) e só age nas telas internas do painel.
;(function () {
  var path = location.pathname
  if (path.indexOf('/deltaio') !== 0) return
  if (/^\/deltaio\/(entrar|esqueci-senha|redefinir-senha)/.test(path)) return
  var mode = 'dark'
  try {
    mode = localStorage.getItem('deltaio-admin-theme') || 'dark'
  } catch {
    // sem armazenamento: usa o tema escuro
  }
  if (mode === 'system') {
    mode = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }
  var light = mode === 'light'
  var root = document.documentElement
  root.style.backgroundColor = light ? '#f7fafb' : '#0b0b0b'
  root.style.colorScheme = light ? 'light' : 'dark'
})()
