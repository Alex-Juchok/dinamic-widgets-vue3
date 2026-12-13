<template>
  <div
    :style="node.style"
  >
    {{ resolveValue(node.value) }}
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
    const path = match[1].trim()

    return props.data[path] ?? ''
  }

  return value
}
</script>