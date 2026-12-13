<template>
  <hr :style="node.style">
</template>

<script setup>
defineProps({
  node: {
    type: Object,
    required: true
  }
})
</script>