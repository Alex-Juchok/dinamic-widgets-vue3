<template>
  <div
    class="dynamic-value"
    :style="node.style"
  >
    <span class="value">
      {{ resolveValue(node.value) }}
    </span>

    <span
      v-if="node.unit"
      class="unit"
    >
      {{ node.unit }}
    </span>
  </div>
</template>

<script setup>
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

function resolveValue(value) {
  if (typeof value !== 'string') {
    return value
  }

  const match = value.match(/^{{(.+)}}$/)

  if (match) {
    return props.data[match[1].trim()] ?? ''
  }

  return value
}
</script>

<style scoped>
.dynamic-value {
  display: flex;
  align-items: baseline;
  gap: 5px;
}

.value {
  font-size: 28px;
  font-weight: 600;
}

.unit {
  font-size: 14px;
}
</style>