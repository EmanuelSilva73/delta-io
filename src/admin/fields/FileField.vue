<script setup>
import { computed, ref, watch } from 'vue'
import { VAlert, VBtn, VIcon, VProgressLinear } from 'vuetify/components'
import { errorMessage, fileUrl, getFileInfo, uploadFile } from '../api'
import { notify } from '../ui'

// Campo de arquivo: mostra o arquivo atual (via /assets), envia um novo para a pasta
// Site/<pasta> do Directus e checa tipo e tamanho antes de enviar.
const props = defineProps({
  modelValue: { type: String, default: null },
  field: { type: Object, required: true },
})
const emit = defineEmits(['update:modelValue'])

const input = ref(null)
const info = ref(null)
const missing = ref(false)
const uploading = ref(false)
const error = ref('')
const dragging = ref(false)

const TYPE_NAMES = {
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/jpeg': 'JPG',
  'image/svg+xml': 'SVG',
  'video/webm': 'WebM',
}
const typeNames = computed(() => props.field.accept.map((t) => TYPE_NAMES[t] || t).join(', '))
const limitText = computed(() => formatBytes(props.field.maxBytes))
const isVideo = computed(() => props.field.kind === 'video')
const previewUrl = computed(() =>
  props.modelValue ? fileUrl(props.modelValue, isVideo.value ? null : props.field.preset) : '',
)

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',').replace(',0', '')} MB`
}

const details = computed(() => {
  if (!info.value) return ''
  const parts = [info.value.filename_download, formatBytes(info.value.filesize)]
  if (info.value.width && info.value.height)
    parts.push(`${info.value.width} × ${info.value.height} px`)
  return parts.filter(Boolean).join(' · ')
})

watch(
  () => props.modelValue,
  async (id) => {
    info.value = null
    missing.value = false
    if (!id) return
    try {
      info.value = await getFileInfo(id)
    } catch {
      missing.value = true
    }
  },
  { immediate: true },
)

function pick() {
  input.value?.click()
}

async function handleFiles(files) {
  const file = files?.[0]
  if (!file) return
  error.value = ''
  if (!props.field.accept.includes(file.type)) {
    error.value = `Tipo não aceito (${file.type || 'desconhecido'}). Use ${typeNames.value}.`
    return
  }
  if (file.size > props.field.maxBytes) {
    error.value = `O arquivo tem ${formatBytes(file.size)}; o limite é ${limitText.value}.`
    return
  }
  uploading.value = true
  try {
    const uploaded = await uploadFile(file, props.field.folder)
    emit('update:modelValue', uploaded.id)
    notify('Arquivo enviado. Salve para aplicar.')
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    uploading.value = false
    if (input.value) input.value.value = ''
  }
}

function onDrop(event) {
  dragging.value = false
  handleFiles(event.dataTransfer?.files)
}
</script>

<template>
  <div
    class="file-field"
    :class="{ 'file-field--drag': dragging }"
    @dragover.prevent="dragging = true"
    @dragleave.prevent="dragging = false"
    @drop.prevent="onDrop"
  >
    <div class="file-field__preview" :class="{ 'file-field__preview--dark': field.dark }">
      <template v-if="modelValue && !missing">
        <video
          v-if="isVideo"
          :src="previewUrl"
          muted
          loop
          autoplay
          playsinline
          controls
          class="file-field__media"
        />
        <img v-else :src="previewUrl" :alt="`Prévia: ${field.label}`" class="file-field__media">
      </template>
      <button
        v-else
        type="button"
        class="file-field__empty"
        :disabled="uploading"
        :aria-label="`Escolher arquivo para ${field.label}`"
        @click="pick"
      >
        <v-icon :icon="isVideo ? 'mdi-movie-open-outline' : 'mdi-image-outline'" size="32" />
        <span>{{ missing ? 'Arquivo não encontrado no servidor' : 'Nenhum arquivo' }}</span>
        <span class="file-field__tap">Toque para escolher</span>
      </button>
    </div>

    <div class="file-field__body">
      <p class="file-field__title">
        {{ field.label }}<span v-if="field.required" aria-hidden="true"> *</span>
      </p>
      <p v-if="details" class="file-field__details">{{ details }}</p>
      <p class="file-field__limits">
        {{ typeNames }} · até {{ limitText }} · pasta Site/{{ field.folder }}
      </p>
      <p v-if="field.help" class="file-field__help">{{ field.help }}</p>
      <p class="file-field__hint">Ou arraste o arquivo para cá.</p>
      <v-progress-linear v-if="uploading" indeterminate color="primary" class="mt-2" />
      <v-alert v-if="error" type="error" variant="tonal" density="compact" class="mt-2">
        {{ error }}
      </v-alert>
      <div class="file-field__actions">
        <v-btn
          color="primary"
          variant="flat"
          size="small"
          :prepend-icon="modelValue ? 'mdi-swap-horizontal' : 'mdi-upload'"
          :loading="uploading"
          @click="pick"
        >
          {{ modelValue ? 'Trocar arquivo' : 'Enviar arquivo' }}
        </v-btn>
        <v-btn
          v-if="modelValue"
          variant="text"
          size="small"
          prepend-icon="mdi-open-in-new"
          :href="fileUrl(modelValue)"
          target="_blank"
          rel="noopener"
        >
          Abrir
        </v-btn>
        <v-btn
          v-if="modelValue"
          variant="text"
          size="small"
          color="error"
          prepend-icon="mdi-close"
          @click="emit('update:modelValue', null)"
        >
          Remover
        </v-btn>
      </div>
    </div>

    <input
      ref="input"
      type="file"
      class="d-none"
      :accept="field.accept.join(',')"
      :aria-label="`Escolher arquivo: ${field.label}`"
      @change="handleFiles($event.target.files)"
    >
  </div>
</template>

<style scoped>
.file-field {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 14px;
  border: 1px dashed var(--dx-line-strong);
  border-radius: 14px;
  background: var(--dx-field-bg);
  box-shadow: var(--dx-field-shadow);
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}

.file-field:focus-within {
  border-color: var(--dx-accent);
  box-shadow: 0 0 0 4px var(--dx-ring);
}

.file-field--drag {
  border-color: rgb(var(--v-theme-primary));
  background: var(--dx-drop-active);
}

.file-field__preview {
  display: grid;
  place-items: center;
  width: 200px;
  max-width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 10px;
  background: repeating-conic-gradient(var(--dx-checker-a) 0% 25%, var(--dx-checker-b) 0% 50%) 50% / 16px 16px;
}

.file-field__preview--dark {
  background: #000000;
  color: var(--dx-text-muted);
}

.file-field__media {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.file-field__empty {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
  padding: 8px;
  border: 0;
  background: transparent;
  color: var(--dx-text-muted);
  font: inherit;
  font-size: 0.8rem;
  text-align: center;
  cursor: pointer;
}

.file-field__empty:hover,
.file-field__empty:focus-visible {
  color: var(--dx-link);
}

.file-field__empty:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: -2px;
  border-radius: 10px;
}

.file-field__tap {
  display: none;
  color: var(--dx-link);
  font-weight: 600;
}

.file-field__body {
  display: flex;
  flex-direction: column;
  flex: 1 1 220px;
  min-width: 0;
}

.file-field__title {
  margin: 0 0 4px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--dx-text-hi);
}

.file-field__help {
  margin: 0 0 4px;
  color: var(--dx-text-muted);
  font-size: 0.78rem;
}

.file-field__details {
  margin: 0 0 2px;
  font-size: 0.85rem;
  font-weight: 600;
  word-break: break-all;
}

.file-field__limits,
.file-field__hint {
  margin: 0 0 8px;
  color: var(--dx-text-muted);
  font-size: 0.78rem;
}

.file-field__hint {
  margin: 6px 0 0;
}

/* Botão de envio sempre no fim do cartão. */
.file-field__actions {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

/* Toque: sem arrastar-e-soltar; a prévia vira um botão grande "Toque para escolher". */
@media (pointer: coarse), (max-width: 599.98px) {
  .file-field__hint {
    display: none;
  }

  .file-field__tap {
    display: block;
  }
}

@media (max-width: 599.98px) {
  .file-field {
    gap: 12px;
    padding: 12px;
  }

  .file-field__preview {
    width: 100%;
    aspect-ratio: 16 / 8;
  }

  .file-field__body {
    flex-basis: 100%;
  }

  .file-field__actions .v-btn {
    flex: 1 1 auto;
  }
}
</style>
