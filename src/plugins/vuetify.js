import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { VApp, VMain, VBtn, VIcon } from 'vuetify/components'

import { createVuetify } from 'vuetify'
import { pt } from 'vuetify/locale'

const vuetify = createVuetify({
  ssr: import.meta.env.SSR,
  components: {
    VApp,
    VMain,
    VBtn,
    VIcon,
  },

  locale: {
    locale: 'pt',
    fallback: 'en',
    messages: { pt },
  },

  theme: {
    defaultTheme: 'delta',

    themes: {
      delta: {
        dark: false,
        colors: {
          background: '#FFFFFF',
          surface: '#FFFFFF',
          primary: '#01B9E0',
          'on-primary': '#0F1316',
          secondary: '#0F1316',
          'on-secondary': '#FFFFFF',
          accent: '#00708A',
          info: '#01B9E0',
        },
      },
      // Painel /deltaio: fundo Preto Delta, Ciano Delta e cores da Cajuína nos avisos.
      deltaAdmin: {
        dark: true,
        colors: {
          background: '#0B0B0B',
          surface: '#111619',
          'surface-bright': '#1A2125',
          'surface-variant': '#C9D3D8',
          'on-surface-variant': '#0B0B0B',
          primary: '#01B9E0',
          'on-primary': '#0B0B0B',
          secondary: '#8BE0F2',
          'on-secondary': '#0B0B0B',
          accent: '#00708A',
          info: '#01B9E0',
          success: '#3DD68C',
          warning: '#F7AE3A',
          error: '#FF7466',
          'on-error': '#0B0B0B',
          // Status dos itens (chips e botões de status do painel).
          'status-draft': '#BDC5CA',
          'status-archived': '#90A4AE',
        },
      },
      // Painel /deltaio no tema claro: fundo Névoa/branco, texto Preto Delta e o teal da marca
      // nos textos e botões (o Ciano Delta puro não tem contraste suficiente sobre branco).
      deltaAdminLight: {
        dark: false,
        colors: {
          background: '#F7FAFB',
          surface: '#FFFFFF',
          'surface-bright': '#FFFFFF',
          'surface-light': '#EEF3F6',
          'surface-variant': '#2C3438',
          'on-surface-variant': '#FFFFFF',
          'on-surface': '#0B0B0B',
          'on-background': '#0B0B0B',
          primary: '#00728C',
          'on-primary': '#FFFFFF',
          secondary: '#01B9E0',
          'on-secondary': '#0B0B0B',
          accent: '#00708A',
          info: '#00728C',
          success: '#1B7F4F',
          warning: '#A35F00',
          error: '#C62828',
          'on-error': '#FFFFFF',
          'status-draft': '#56626A',
          'status-archived': '#4F6873',
        },
      },
    },
  },
})

export default vuetify
