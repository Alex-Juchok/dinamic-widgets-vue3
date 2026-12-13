<template>
  <div
    class="dynamic-row"
    :style="node.style"
  >
    <DynamicRenderer
      v-for="(child, index) in node.children"
      :key="index"
      :node="child"
      :data="data"
    />
  </div>
</template>

<script setup>
import DynamicRenderer from '../../renderers/DynamicCardRenderer.vue'

defineProps({
  node: {
    type: Object,
    required: true
  },

  data: {
    type: Object,
    default: () => ({})
  }
})
</script>

<style scoped>
.dynamic-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>