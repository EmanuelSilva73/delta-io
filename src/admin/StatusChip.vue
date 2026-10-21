<script setup>
import { computed } from 'vue'
import { VChip } from 'vuetify/components'
import { STATUS } from './schema'

const props = defineProps({ status: { type: String, default: 'draft' } })
const info = computed(() => STATUS[props.status] || STATUS.draft)
</script>

<template>
  <v-chip
    class="status-chip"
    :ripple="false"
    tabindex="-1"
    aria-readonly="true"
    :color="info.color" :prepend-icon="info.icon" size="small" variant="tonal" label>
    {{ info.label }}
  </v-chip>
</template>

<style scoped>
/* Só exibe o status: sem clique, foco ou hover. */
.status-chip {
  pointer-events: none;
  user-select: none;
  cursor: default;
}
</style>
