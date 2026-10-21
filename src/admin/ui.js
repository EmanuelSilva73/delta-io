/** Avisos (snackbar) e confirmações compartilhados pelas telas do painel. */
import { reactive } from 'vue'

export const ui = reactive({
  toast: { show: false, text: '', color: 'success', timeout: 3500 },
  confirm: { show: false, title: '', text: '', confirmText: 'Confirmar', danger: false },
})

let resolveConfirm = null

export function notify(text, color = 'success') {
  ui.toast = { show: true, text, color, timeout: color === 'error' ? 7000 : 3500 }
}

/** Abre a caixa de confirmação; resolve `true` se a pessoa confirmar. */
export function confirmAction({ title, text = '', confirmText = 'Confirmar', danger = false }) {
  resolveConfirm?.(false)
  ui.confirm = { show: true, title, text, confirmText, danger }
  return new Promise((resolve) => {
    resolveConfirm = resolve
  })
}

export function answerConfirm(value) {
  ui.confirm.show = false
  resolveConfirm?.(value)
  resolveConfirm = null
}
