<template>
  <button
    class="dynamic-button"
    :style="node.style"
    @click="handleClick"
  >
    <span v-if="node.icon">
      {{ node.icon }}
    </span>

    {{ node.text || 'Кнопка' }}
  </button>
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

function handleClick() {
  console.log('Dynamic UI button:', props.node.action)

  if (window.uibuilder) {
    window.uibuilder.send({
      topic: 'ui_action',
      payload: {
        action: props.node.action,
        data: props.data
      }
    })
  }
}
</script>

<style scoped>
.dynamic-button {
  border: none;
  border-radius: 6px;
  padding: 8px 14px;
  cursor: pointer;
  background: #4f6aff;
}

.dynamic-button:hover {
  opacity: 0.8;
}
</style>