/**
 * Tema do painel /deltaio: escuro (padrão), claro ou "sistema" (segue prefers-color-scheme).
 * Só o painel muda: ele usa um v-theme-provider próprio (vuetifyjs.com/en/features/theme/),
 * então o tema global do site ("delta") não é tocado. A escolha fica no localStorage, numa
 * única chave sem dados sensíveis. public/admin-theme-boot.js aplica o fundo antes do app.
 */
import { computed, reactive } from 'vue'

const KEY = 'deltaio-admin-theme'
const MODES = ['dark', 'light', 'system']

function readMode() {
  try {
    const saved = localStorage.getItem(KEY)
    return MODES.includes(saved) ? saved : 'dark'
  } catch {
    return 'dark'
  }
}

const query = window.matchMedia('(prefers-color-scheme: light)')
const state = reactive({ mode: readMode(), systemLight: query.matches })
query.addEventListener('change', (e) => (state.systemLight = e.matches))

/** 'dark' | 'light' de fato aplicado (resolve "sistema"). */
export const resolvedTheme = computed(() =>
  state.mode === 'system' ? (state.systemLight ? 'light' : 'dark') : state.mode,
)
/** Nome do tema Vuetify (plugins/vuetify.js). */
export const vuetifyTheme = computed(() =>
  resolvedTheme.value === 'light' ? 'deltaAdminLight' : 'deltaAdmin',
)
export const themeMode = computed(() => state.mode)

export function setThemeMode(mode) {
  if (!MODES.includes(mode)) return
  state.mode = mode
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    // Navegação privada sem armazenamento: vale só nesta aba.
  }
  const root = document.documentElement
  root.style.backgroundColor = resolvedTheme.value === 'light' ? '#f7fafb' : '#0b0b0b'
  root.style.colorScheme = resolvedTheme.value
}

/** Botão do topo: alterna entre claro e escuro (sai do modo "sistema"). */
export function toggleTheme() {
  setThemeMode(resolvedTheme.value === 'light' ? 'dark' : 'light')
}
