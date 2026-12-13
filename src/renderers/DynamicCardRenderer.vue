<template>
  <component
    :is="component"
    :node="node"
    :data="data"
  />
</template>

<script setup>
import { computed } from 'vue'

import DynamicContainer from '../components/dynamic-ui/DynamicContainer.vue'
import DynamicRow from '../components/dynamic-ui/DynamicRow.vue'
import DynamicColumn from '../components/dynamic-ui/DynamicColumn.vue'
import DynamicText from '../components/dynamic-ui/DynamicText.vue'
import DynamicIcon from '../components/dynamic-ui/DynamicIcon.vue'
import DynamicValue from '../components/dynamic-ui/DynamicValue.vue'
import DynamicStatus from '../components/dynamic-ui/DynamicStatus.vue'
import DynamicDivider from '../components/dynamic-ui/DynamicDivider.vue'
import DynamicButton from '../components/dynamic-ui/DynamicButton.vue'
import DynamicChart from '../components/dynamic-ui/DynamicChart.vue'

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

const components = {
  container: DynamicContainer,
  row: DynamicRow,
  column: DynamicColumn,
  text: DynamicText,
  icon: DynamicIcon,
  value: DynamicValue,
  status: DynamicStatus,
  divider: DynamicDivider,
  button: DynamicButton,
  chart: DynamicChart
}

const component = computed(() => {
  return components[props.node.type] || DynamicText
})
</script>