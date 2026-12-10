<script setup lang="ts">
import ProgressSpinner from 'primevue/progressspinner'

withDefaults(defineProps<{ label?: string }>(), {
  label: 'Завантаження...',
})
</script>

<template>
  <div class="app-loader" role="status" :aria-label="label">
    <ProgressSpinner :stroke-width="4" />
    <span>{{ label }}</span>
  </div>
</template>

<style scoped lang="scss">
.app-loader {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 40px;
  color: #536076;
}
</style>
