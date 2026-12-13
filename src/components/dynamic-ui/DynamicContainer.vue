<template>
  <div
    class="dynamic-container"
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
.dynamic-container {
  box-sizing: border-box;
}
</style>