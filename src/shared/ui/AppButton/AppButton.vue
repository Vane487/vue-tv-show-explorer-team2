<script setup lang="ts">
import Button from 'primevue/button'

withDefaults(
  defineProps<{
    label: string
    loading?: boolean
    disabled?: boolean
    severity?: 'secondary' | 'success' | 'info' | 'warn' | 'danger'
  }>(),
  {
    loading: false,
    disabled: false,
    severity: undefined,
  },
)

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <Button
    :label="label"
    :loading="loading"
    :disabled="disabled"
    :severity="severity"
    @click="emit('click')"
  />
</template>
