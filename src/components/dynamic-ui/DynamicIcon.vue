<template>
  <span
    class="dynamic-icon"
    :style="node.style"
  >
    {{ node.value }}
  </span>
</template>

<script setup>
defineProps({
  node: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.dynamic-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>