<script setup>
import { ref, watch } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import {
  VAlert,
  VBtn,
  VBtnToggle,
  VCard,
  VCardActions,
  VCardText,
  VCardTitle,
  VDialog,
  VDivider,
  VSpacer,
  VTextField,
  VTooltip,
} from 'vuetify/components'
import RichContent from '../../components/RichContent.vue'
import { DIRECTUS_URL, errorMessage, fileUrl, uploadFile } from '../api'
import { RULES } from '../schema'

// Editor de texto (Tiptap 3). Guarda HTML com imagens como `/assets/<id>` (como o editor
// do Directus); a pré-visualização e o site sanitizam o HTML com DOMPurify (RichContent).
const props = defineProps({
  modelValue: { type: String, default: '' },
  field: { type: Object, required: true },
})
const emit = defineEmits(['update:modelValue'])

const ASSETS = `${DIRECTUS_URL}/assets/`
const IMAGE_TYPES = ['image/png', 'image/webp', 'image/jpeg']
const IMAGE_MAX = 5 * 1024 * 1024

const toEditor = (html) =>
  (html || '')
    .replaceAll('src="/assets/', `src="${ASSETS}`)
    .replaceAll('href="/assets/', `href="${ASSETS}`)
const toStored = (html) => {
  // Sem parágrafos vazios no fim (o editor deixa um após Enter).
  return html.replaceAll(ASSETS, '/assets/').replace(/(?:<p><\/p>)+$/, '')
}

let lastEmitted = props.modelValue || ''
const mode = ref('edit')

const editor = useEditor({
  content: toEditor(props.modelValue),
  extensions: [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
    }),
    Image,
  ],
  editorProps: {
    attributes: { class: 'rich-editor__content', 'aria-label': props.field.label, role: 'textbox' },
  },
  onUpdate: ({ editor: instance }) => {
    lastEmitted = toStored(instance.getHTML())
    emit('update:modelValue', lastEmitted)
  },
})

watch(
  () => props.modelValue,
  (value) => {
    if ((value || '') === lastEmitted || !editor.value) return
    lastEmitted = value || ''
    editor.value.commands.setContent(toEditor(value), { emitUpdate: false })
  },
)

const chain = () => editor.value.chain().focus()

const tools = [
  { icon: 'mdi-undo', title: 'Desfazer', run: () => chain().undo().run() },
  { icon: 'mdi-redo', title: 'Refazer', run: () => chain().redo().run() },
  null,
  {
    icon: 'mdi-format-bold',
    title: 'Negrito',
    active: 'bold',
    run: () => chain().toggleBold().run(),
  },
  {
    icon: 'mdi-format-italic',
    title: 'Itálico',
    active: 'italic',
    run: () => chain().toggleItalic().run(),
  },
  {
    icon: 'mdi-format-underline',
    title: 'Sublinhado',
    active: 'underline',
    run: () => chain().toggleUnderline().run(),
  },
  null,
  {
    icon: 'mdi-format-header-2',
    title: 'Título',
    active: ['heading', { level: 2 }],
    run: () => chain().toggleHeading({ level: 2 }).run(),
  },
  {
    icon: 'mdi-format-header-3',
    title: 'Subtítulo',
    active: ['heading', { level: 3 }],
    run: () => chain().toggleHeading({ level: 3 }).run(),
  },
  {
    icon: 'mdi-format-list-bulleted',
    title: 'Lista',
    active: 'bulletList',
    run: () => chain().toggleBulletList().run(),
  },
  {
    icon: 'mdi-format-list-numbered',
    title: 'Lista numerada',
    active: 'orderedList',
    run: () => chain().toggleOrderedList().run(),
  },
  {
    icon: 'mdi-format-quote-open',
    title: 'Citação',
    active: 'blockquote',
    run: () => chain().toggleBlockquote().run(),
  },
  {
    icon: 'mdi-code-tags',
    title: 'Bloco de código',
    active: 'codeBlock',
    run: () => chain().toggleCodeBlock().run(),
  },
  { icon: 'mdi-minus', title: 'Linha divisória', run: () => chain().setHorizontalRule().run() },
  null,
  { icon: 'mdi-link-variant', title: 'Link', active: 'link', run: () => openLink() },
  { icon: 'mdi-image-plus-outline', title: 'Imagem', run: () => openImage() },
  {
    icon: 'mdi-format-clear',
    title: 'Limpar formatação',
    run: () => chain().unsetAllMarks().clearNodes().run(),
  },
]

function isActive(tool) {
  if (!tool.active || !editor.value) return false
  return Array.isArray(tool.active)
    ? editor.value.isActive(...tool.active)
    : editor.value.isActive(tool.active)
}

// Link
const linkDialog = ref(false)
const linkUrl = ref('')
const linkError = ref('')
function openLink() {
  linkUrl.value = editor.value.getAttributes('link').href || ''
  linkError.value = ''
  linkDialog.value = true
}
function applyLink() {
  const href = linkUrl.value.trim()
  const valid = RULES.link(href)
  if (!href || valid !== true) {
    linkError.value = href ? valid : 'Informe o endereço do link.'
    return
  }
  if (editor.value.state.selection.empty && !editor.value.isActive('link')) {
    chain()
      .insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] })
      .run()
  } else {
    chain().extendMarkRange('link').setLink({ href }).run()
  }
  linkDialog.value = false
}
function removeLink() {
  chain().extendMarkRange('link').unsetLink().run()
  linkDialog.value = false
}

// Imagem
const imageDialog = ref(false)
const imageFile = ref(null)
const imageAlt = ref('')
const imageError = ref('')
const imageUploading = ref(false)
function openImage() {
  imageFile.value = null
  imageAlt.value = ''
  imageError.value = ''
  imageDialog.value = true
}
function onImagePicked(event) {
  imageFile.value = event.target.files?.[0] ?? null
  imageError.value = ''
  if (imageFile.value && !imageAlt.value)
    imageAlt.value = imageFile.value.name.replace(/\.[^.]+$/, '')
}
async function insertImage() {
  const file = imageFile.value
  if (!file) {
    imageError.value = 'Escolha uma imagem.'
    return
  }
  if (!IMAGE_TYPES.includes(file.type)) {
    imageError.value = 'Use PNG, JPG ou WebP.'
    return
  }
  if (file.size > IMAGE_MAX) {
    imageError.value = 'A imagem passa de 5 MB. Reduza antes de enviar.'
    return
  }
  imageUploading.value = true
  try {
    const uploaded = await uploadFile(file, props.field.folder)
    chain()
      .setImage({ src: fileUrl(uploaded.id), alt: imageAlt.value.trim() })
      .run()
    imageDialog.value = false
  } catch (e) {
    imageError.value = errorMessage(e)
  } finally {
    imageUploading.value = false
  }
}
</script>

<template>
  <div class="rich-editor">
    <div class="rich-editor__bar">
      <div v-if="mode === 'edit'" class="rich-editor__tools" role="group" aria-label="Formatação">
        <template v-for="(tool, index) in tools" :key="index">
          <v-divider v-if="!tool" vertical class="mx-1 my-1" />
          <v-tooltip v-else :text="tool.title" location="top">
            <template #activator="{ props: tip }">
              <v-btn
                v-bind="tip"
                :icon="tool.icon"
                size="small"
                variant="text"
                density="comfortable"
                :aria-label="tool.title"
                :aria-pressed="tool.active ? isActive(tool) : undefined"
                :class="{ 'rich-editor__tool--active': isActive(tool) }"
                @click="tool.run"
              />
            </template>
          </v-tooltip>
        </template>
      </div>
      <v-spacer v-else />
      <v-btn-toggle
        v-model="mode"
        mandatory
        density="compact"
        variant="outlined"
        divided
        class="rich-editor__mode"
      >
        <v-btn value="edit" size="small" prepend-icon="mdi-pencil-outline" aria-label="Editar">
          Editar
        </v-btn>
        <v-btn value="preview" size="small" prepend-icon="mdi-eye-outline" aria-label="Prévia">
          Prévia
        </v-btn>
      </v-btn-toggle>
    </div>

    <EditorContent v-show="mode === 'edit'" :editor="editor" class="rich-editor__area" />
    <div v-if="mode === 'preview'" class="rich-editor__preview">
      <RichContent v-if="modelValue" :html="modelValue" />
      <p v-else class="rich-editor__empty">Nada escrito ainda.</p>
    </div>

    <v-dialog v-model="linkDialog" max-width="460">
      <v-card>
        <v-card-title>Link</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="linkUrl"
            label="Endereço"
            placeholder="https://... , /blog ou #contato"
            variant="outlined"
            autofocus
            :error-messages="linkError"
            @keyup.enter="applyLink"
          />
        </v-card-text>
        <v-card-actions>
          <v-btn v-if="editor?.isActive('link')" color="error" @click="removeLink"
            >Remover link</v-btn
          >
          <v-spacer />
          <v-btn @click="linkDialog = false">Cancelar</v-btn>
          <v-btn color="primary" variant="flat" @click="applyLink">Aplicar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="imageDialog" max-width="480">
      <v-card>
        <v-card-title>Inserir imagem</v-card-title>
        <v-card-text>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            aria-label="Escolher imagem"
            class="rich-editor__file"
            @change="onImagePicked"
          >
          <p class="rich-editor__hint">PNG, JPG ou WebP até 5 MB · pasta Site/{{ field.folder }}</p>
          <v-text-field
            v-model="imageAlt"
            label="Texto alternativo"
            hint="Descreva a imagem para quem usa leitor de tela."
            persistent-hint
            variant="outlined"
            class="mt-3"
          />
          <v-alert v-if="imageError" type="error" variant="tonal" density="compact" class="mt-3">
            {{ imageError }}
          </v-alert>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="imageDialog = false">Cancelar</v-btn>
          <v-btn color="primary" variant="flat" :loading="imageUploading" @click="insertImage">
            Enviar e inserir
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.rich-editor {
  overflow: hidden;
  border-radius: 14px;
  background: var(--dx-field-bg);
  box-shadow:
    0 0 0 1px var(--dx-field-border),
    var(--dx-field-shadow);
  transition: box-shadow 0.2s ease;
}

.rich-editor:focus-within {
  box-shadow:
    0 0 0 1px var(--dx-accent),
    0 0 0 4px var(--dx-ring);
}

.rich-editor__bar {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--dx-line-strong);
  background: var(--dx-toolbar);
}

.rich-editor__tools {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.rich-editor__mode {
  flex: none;
}

/* Toque: ferramentas numa linha só com rolagem lateral (dedo arrasta), botões de 44px e
   Editar/Prévia sempre visíveis à direita. */
@media (max-width: 1023.98px), (pointer: coarse) {
  .rich-editor__bar {
    flex-wrap: nowrap;
    gap: 6px;
    padding: 4px 6px;
  }

  .rich-editor__tools {
    flex-wrap: nowrap;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
    mask-image: linear-gradient(90deg, #000 85%, transparent);
  }

  .rich-editor__tools::-webkit-scrollbar {
    display: none;
  }

  .rich-editor__tools .v-btn {
    flex: none;
  }

  .rich-editor__mode {
    height: 40px !important;
  }
}

@media (max-width: 599.98px) {
  .rich-editor__mode :deep(.v-btn__prepend) {
    margin-inline: 0;
  }

  .rich-editor__mode :deep(.v-btn__content) {
    display: none;
  }

  .rich-editor__mode :deep(.v-btn) {
    min-width: 44px;
    padding: 0 10px;
  }

  .rich-editor__area :deep(.rich-editor__content) {
    min-height: 200px;
    padding: 14px;
  }
}

.rich-editor__tool--active {
  background: var(--dx-tool-active-bg);
  color: var(--dx-link);
}

.rich-editor__area :deep(.rich-editor__content) {
  min-height: 260px;
  padding: 16px 18px;
  outline: none;
  font-size: 1rem;
  line-height: 1.7;
}

.rich-editor__area :deep(.rich-editor__content:focus-visible) {
  box-shadow: none; /* o anel de foco fica no contorno do editor */
}

.rich-editor__area :deep(h2) {
  margin: 1.2em 0 0.4em;
  font-size: 1.45rem;
}

.rich-editor__area :deep(h3) {
  margin: 1em 0 0.4em;
  font-size: 1.2rem;
}

.rich-editor__area :deep(p),
.rich-editor__area :deep(ul),
.rich-editor__area :deep(ol),
.rich-editor__area :deep(blockquote),
.rich-editor__area :deep(pre) {
  margin: 0 0 0.9em;
}

.rich-editor__area :deep(ul),
.rich-editor__area :deep(ol) {
  padding-left: 1.4em;
}

.rich-editor__area :deep(blockquote) {
  padding-left: 14px;
  border-left: 3px solid var(--dx-accent);
  font-style: italic;
}

.rich-editor__area :deep(pre) {
  padding: 12px 14px;
  border-radius: 8px;
  background: #000000;
  color: #e6eaed;
}

.rich-editor__area :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 1em 0;
  border-radius: 8px;
}

.rich-editor__area :deep(img.ProseMirror-selectednode) {
  outline: 3px solid var(--dx-accent);
}

.rich-editor__area :deep(a) {
  color: var(--dx-link);
  text-decoration: underline;
}

.rich-editor__preview {
  min-height: 260px;
  padding: 16px 18px;
}

.rich-editor__empty,
.rich-editor__hint {
  margin: 6px 0 0;
  color: var(--dx-text-muted);
  font-size: 0.85rem;
}

.rich-editor__file {
  width: 100%;
  font-size: 0.9rem;
}
</style>
