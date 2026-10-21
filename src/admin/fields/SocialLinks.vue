<script setup>
import { VBtn, VSelect, VTextField } from 'vuetify/components'
import { REDES, RULES } from '../schema'

// Lista de redes sociais (campo JSON `redes_sociais` de Sobre a Delta.io).
const props = defineProps({
  modelValue: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:modelValue'])

const required = (label) => (v) => !!(v && String(v).trim()) || `Preencha "${label}".`

function update(rows) {
  emit('update:modelValue', rows)
}
function setRow(index, key, value) {
  update(props.modelValue.map((row, i) => (i === index ? { ...row, [key]: value } : row)))
}
function add() {
  update([...props.modelValue, { rede: null, url: '' }])
}
function remove(index) {
  update(props.modelValue.filter((_, i) => i !== index))
}
function move(index, delta) {
  const rows = [...props.modelValue]
  const [row] = rows.splice(index, 1)
  rows.splice(index + delta, 0, row)
  update(rows)
}
</script>

<template>
  <div class="social-links">
    <p v-if="!modelValue.length" class="social-links__empty">
      Nenhuma rede cadastrada: o site mostra as redes padrão.
    </p>
    <div v-for="(row, index) in modelValue" :key="index" class="social-links__row">
      <v-select
        :model-value="row.rede"
        :items="REDES"
        label="Rede *"
        density="comfortable"
        variant="filled"
        flat
        class="social-links__rede"
        :rules="[required('Rede')]"
        @update:model-value="setRow(index, 'rede', $event)"
      />
      <v-text-field
        :model-value="row.url"
        label="Endereço do perfil *"
        placeholder="https://..."
        prepend-inner-icon="mdi-link-variant"
        density="comfortable"
        variant="filled"
        flat
        inputmode="url"
        class="social-links__url"
        :rules="[required('Endereço do perfil'), RULES.url]"
        @update:model-value="setRow(index, 'url', $event)"
      />
      <div class="social-links__tools">
        <v-btn
          icon="mdi-arrow-up"
          size="small"
          variant="text"
          :disabled="index === 0"
          aria-label="Subir"
          @click="move(index, -1)"
        />
        <v-btn
          icon="mdi-arrow-down"
          size="small"
          variant="text"
          :disabled="index === modelValue.length - 1"
          aria-label="Descer"
          @click="move(index, 1)"
        />
        <v-btn
          icon="mdi-delete-outline"
          size="small"
          variant="text"
          color="error"
          aria-label="Remover rede"
          @click="remove(index)"
        />
      </div>
    </div>
    <v-btn variant="tonal" color="primary" size="small" prepend-icon="mdi-plus" @click="add">
      Adicionar rede
    </v-btn>
  </div>
</template>

<style scoped>
.social-links__empty {
  margin: 0 0 10px;
  color: var(--dx-text-muted);
  font-size: 0.85rem;
}

.social-links__row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
}

.social-links__rede {
  flex: 0 1 190px;
  min-width: 150px;
}

.social-links__url {
  flex: 1 1 260px;
}

.social-links__tools {
  display: flex;
  padding-top: 6px;
}
</style>
