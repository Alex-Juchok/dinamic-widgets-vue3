<template>
  <div
    class="status"
    :style="statusStyle"
  >
    <span class="status-icon">
      {{ currentState.icon }}
    </span>

    <span>
      {{ currentState.text }}
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  node: {
    type: Object,
    required: true
  },

  data: {
    type: Object,
    default: () => ({})
  }
})

const status = computed(() => {
  const value = props.node.value

  if (
    typeof value === 'string' &&
    value.startsWith('{{') &&
    value.endsWith('}}')
  ) {
    const key = value.slice(2, -2).trim()
    return props.data[key]
  }

  return value
})

const currentState = computed(() => {
  return props.node.states?.[status.value] || {
    text: status.value || 'Неизвестно',
    icon: '●'
  }
})

const statusStyle = computed(() => {
  const state = currentState.value

  return {
    ...props.node.style,
    '--status-color': state.color || 'gray'
  }
})
</script>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
  color: var(--status-color);
}

.status-icon {
  font-size: 12px;
}
</style>