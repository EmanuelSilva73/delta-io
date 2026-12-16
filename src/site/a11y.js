import { ref, watch } from 'vue'

/**
 * Recursos de acessibilidade do site: tamanho do texto e alto contraste.
 * A escolha fica salva no navegador e vale para todas as páginas.
 * O tamanho usa "zoom" em .dl-site (as páginas usam medidas em px);
 * o contraste aplica a classe .dl-contraste no <html> (ver site.css).
 */
const NIVEIS = [1, 1.1, 1.2, 1.3]
const KEY = 'dl-a11y'

function ler() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

const salvo = typeof window !== 'undefined' ? ler() : {}
export const nivelFonte = ref(Math.min(Math.max(Number(salvo.fonte) || 0, 0), NIVEIS.length - 1))
export const contraste = ref(salvo.contraste === true)

function aplicar() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.style.setProperty('--dl-zoom', String(NIVEIS[nivelFonte.value]))
  root.classList.toggle('dl-contraste', contraste.value)
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ fonte: nivelFonte.value, contraste: contraste.value }),
    )
  } catch {
    // navegador sem armazenamento: vale só nesta visita
  }
}

watch([nivelFonte, contraste], aplicar, { immediate: true })

export const aumentarFonte = () => {
  nivelFonte.value = Math.min(nivelFonte.value + 1, NIVEIS.length - 1)
}
export const diminuirFonte = () => {
  nivelFonte.value = Math.max(nivelFonte.value - 1, 0)
}
export const fonteNormal = () => {
  nivelFonte.value = 0
}
export const alternarContraste = () => {
  contraste.value = !contraste.value
}
