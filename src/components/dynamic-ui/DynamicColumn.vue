<template>
  <div
    class="dynamic-column"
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
.dynamic-column {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>