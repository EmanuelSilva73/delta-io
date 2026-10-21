<script setup>
import { computed, defineAsyncComponent } from 'vue'
import {
  VAutocomplete,
  VBtn,
  VCombobox,
  VSelect,
  VSwitch,
  VTextarea,
  VTextField,
} from 'vuetify/components'
import FileField from './fields/FileField.vue'
import SocialLinks from './fields/SocialLinks.vue'
import SlugPreview from './fields/SlugPreview.vue'
import { RULES } from './schema'

// O editor (Tiptap) só carrega nos formulários que têm texto formatado.
const RichEditor = defineAsyncComponent(() => import('./fields/RichEditor.vue'))

// Um campo do formulário, conforme o tipo definido em schema.js.
const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { type: [String, Number, Boolean, Array, Object], default: null },
  errors: { type: Array, default: () => [] },
  options: { type: Array, default: () => [] },
  slugLocked: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue'])

const value = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v),
})

const label = computed(() => (props.field.required ? `${props.field.label} *` : props.field.label))

const rules = computed(() => {
  const list = []
  if (props.field.required) {
    list.push(
      (v) =>
        (v !== null && v !== undefined && String(v).trim() !== '') ||
        `Preencha "${props.field.label}".`,
    )
  }
  if (props.field.type === 'slug') list.push(RULES.slug)
  if (props.field.rule) list.push(RULES[props.field.rule])
  return list
})

const common = computed(() => ({
  label: label.value,
  hint: props.field.help,
  persistentHint: !!props.field.help,
  placeholder: props.field.placeholder,
  variant: 'filled',
  density: 'comfortable',
  flat: true,
  rules: rules.value,
  errorMessages: props.errors,
  'aria-required': props.field.required ? 'true' : undefined,
}))

// datetime-local usa o horário local "AAAA-MM-DDTHH:mm"; o Directus guarda ISO (UTC).
const localDate = computed({
  get() {
    if (!props.modelValue) return ''
    const d = new Date(props.modelValue)
    if (Number.isNaN(d.getTime())) return ''
    const pad = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
  },
  set(v) {
    emit('update:modelValue', v ? new Date(v).toISOString() : null)
  },
})

const isBlock = computed(() => ['file', 'rich', 'social'].includes(props.field.type))
</script>

<template>
  <div class="form-field">
    <template v-if="isBlock">
      <p v-if="field.type !== 'file'" class="form-field__label">
        {{ field.label
        }}<span v-if="field.required" class="form-field__req" aria-hidden="true"> *</span>
      </p>
      <FileField v-if="field.type === 'file'" v-model="value" :field="field" />
      <RichEditor v-else-if="field.type === 'rich'" v-model="value" :field="field" />
      <SocialLinks v-else v-model="value" />
      <p v-if="field.help && field.type !== 'file'" class="form-field__help">{{ field.help }}</p>
      <p v-for="message in errors" :key="message" class="form-field__error">{{ message }}</p>
    </template>

    <v-text-field
      v-else-if="field.type === 'text'"
      v-model="value"
      v-bind="common"
      :type="field.inputType || 'text'"
      :prepend-inner-icon="field.icon"
      :counter="field.counter"
      clearable
    />

    <v-textarea
      v-else-if="field.type === 'textarea'"
      v-model="value"
      v-bind="common"
      :counter="field.counter"
      auto-grow
      rows="3"
    />

    <SlugPreview
      v-else-if="field.type === 'slug'"
      :prefix="field.prefix"
      :slug="value || ''"
      :locked="slugLocked"
      :errors="errors"
    />

    <v-select
      v-else-if="field.type === 'select'"
      v-model="value"
      v-bind="common"
      :items="field.options"
      clearable
    />

    <v-combobox
      v-else-if="field.type === 'combobox'"
      v-model="value"
      v-bind="common"
      :items="field.options"
      clearable
    />

    <v-combobox
      v-else-if="field.type === 'tags'"
      v-model="value"
      v-bind="common"
      :hint="`${field.help ? `${field.help} ` : ''}Digite e aperte Enter para adicionar.`"
      persistent-hint
      multiple
      chips
      closable-chips
      clearable
    />

    <v-text-field
      v-else-if="field.type === 'date'"
      v-model="localDate"
      v-bind="common"
      type="datetime-local"
    />

    <v-autocomplete
      v-else-if="field.type === 'relation'"
      v-model="value"
      v-bind="common"
      :items="options"
      no-data-text="Nenhum cliente cadastrado ainda."
      clearable
    />

    <v-switch
      v-else-if="field.type === 'boolean'"
      v-model="value"
      :label="field.label"
      :hint="field.help"
      :persistent-hint="!!field.help"
      color="primary"
      inset
    />
  </div>
</template>

<style scoped>
.form-field__label {
  margin: 0 0 8px;
  color: var(--dx-text-hi);
  font-size: 0.9rem;
  font-weight: 600;
}

.form-field__req {
  color: rgb(var(--v-theme-error));
}

.form-field__help {
  margin: 6px 0 0 4px;
  color: var(--dx-text-muted);
  font-size: 0.75rem;
  line-height: 1.4;
}

/* Celular: o botão "Gerar do título" vira só o ícone para o endereço caber no campo. */
@media (max-width: 599.98px) {


}

.form-field__error {
  margin: 4px 0 0 4px;
  color: rgb(var(--v-theme-error));
  font-size: 0.78rem;
}
</style>
