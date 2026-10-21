<script setup>
// Endereço gerado do título (só leitura), mostrado abaixo do campo Título.
// Usado por todo campo do tipo "slug" (Blog, Projetos).
defineProps({
  prefix: { type: String, default: '/' },
  slug: { type: String, default: '' },
  locked: { type: Boolean, default: false },
  errors: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="slug-preview" aria-live="polite">
    <span class="slug-preview__url mono">{{ prefix }}{{ slug || '…' }}</span>
    <span v-if="locked" class="slug-preview__note">· fixo após salvar</span>
    <p v-for="e in errors" :key="e" class="slug-preview__error">{{ e }}</p>
  </div>
</template>

<style scoped>
.slug-preview {
  margin: -12px 0 4px 16px;
  font-size: 0.78rem;
  color: var(--dx-text-muted);
}
.slug-preview__url {
  overflow-wrap: anywhere;
}
.slug-preview__note {
  margin-left: 6px;
}
.slug-preview__error {
  margin: 2px 0 0;
  color: rgb(var(--v-theme-error));
}
</style>