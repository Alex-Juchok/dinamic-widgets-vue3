<template>
  <!-- Передаем данные из JSON Forms в ваш готовый компонент -->
  <StatusCard
    :title="control.label"
    :device-type="control.schema.options?.deviceType || 'Датчик'"
    :icon="control.schema.options?.icon || '⚙️'"
    :status="control.data"
    :last-update="control.schema.options?.lastUpdate || 'Только что'"
  />
</template>

<script>
import { useJsonFormsControl } from '@jsonforms/vue'
import StatusCard from '../components/widgets/StatusWidget.vue'

export default {
  name: 'StatusCardRenderer',
  components: { StatusCard },
  props: ['uischema', 'schema', 'path', 'enabled', 'renderers'],
  setup(props) {
    // Подключаем реактивную связь с ядром JSON Forms
    const { control } = useJsonFormsControl(props)
    return { control }
  }
}
</script>
