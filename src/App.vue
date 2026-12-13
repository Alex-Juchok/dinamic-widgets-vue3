<template>
  <div class="app-container">
    <h1>Динамический JSON Forms</h1>
    <p>Статус: <strong>{{ status }}</strong></p>
    
    <div class="form-wrapper">
      <!-- Добавили :key="formKey", чтобы форма гарантированно перерисовывалась при новой схеме -->
      <json-forms
        :key="formKey"
        :data="formData"
        :schema="schema"
        :uischema="uischema"
        :renderers="allRenderers"
        @change="onChange"
      />
      
      <button class="send-btn" @click="sendFormData">Отправить результат</button>
    </div>

    <DynamicRenderer
      :node="card"
      :data="device"
    />

    <div v-if="lastMessage">
      <h3>Последний msg из Node-RED:</h3>
      <pre>{{ lastMessage }}</pre>
    </div>
  </div>

   <div class="dashboard">

    <StatusWidget
      title="Датчик температуры"
      device-type="Temperature Sensor"
      status="online"
      last-update="16.09.2026 11:20:35"
      icon="🌡️"
    />

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
//import uibuilder from 'uibuilder'
import { JsonForms } from '@jsonforms/vue'
import { vanillaRenderers } from '@jsonforms/vue-vanilla'
import { rankWith, optionIs } from '@jsonforms/core'

import '@jsonforms/vue-vanilla/vanilla.css'
import DynamicRenderer from './renderers/DynamicCardRenderer.vue'
import StatusWidget from './components/widgets/StatusWidget.vue'
import StatusCardRenderer from './renderers/StatusCardRenderer.vue'
//import DynamicCardRenderer from './renderers/DynamicCardRenderer.vue'

const status = ref('Disconnected')
const lastMessage = ref(null)
//const renderers = Object.freeze(vanillaRenderers)

// Ключ для принудительного обновления компонента
const formKey = ref(0)

// Стартовые схемы по умолчанию (пустые или базовые)
const formData = ref({})
const schema = ref({ type: 'object', properties: {} })
const uischema = ref({ type: 'VerticalLayout', elements: [] })

// const customRenderers = [
//   {
//     tester: rankWith(10, optionIs('widget', 'customStatusCard')),
//     renderer: DynamicCardRenderer
//   }
// ]

const allRenderers = Object.freeze([...vanillaRenderers])

var device = {
  
}

var card = {
}

const onChange = (event) => {
  formData.value = event.data
}

onMounted(() => {
  window.uibuilder.start()

  window.uibuilder.onChange('ioConnected', (isConnected) => {
    status.value = isConnected ? 'Connected ✅' : 'Disconnected ❌'
  })

  // Ловим сообщения из Node-RED
  window.uibuilder.onChange('msg', (msg) => {

    if(msg.payload.ui){
      card = JSON.parse(JSON.stringify(msg.payload.ui))
    }
    if(msg.payload.data){
      device = JSON.parse(JSON.stringify(msg.payload.data))
    }
    
    // Проверяем, пришла ли новая UI-схема расположения элементов
    if (msg.uischema || (msg.payload && msg.payload.uischema)) {
      uischema.value = JSON.parse(JSON.stringify(msg.uischema || (msg.payload && msg.payload.uischema)))
      console.log(uischema.value);
    } else if (msg.schema) {
      // Если uischema не передана, генерируем пустую вертикальную разметку,
      // JSON Forms сам автоматически сгенерирует дефолтный UI по schema
      //uischema.value = { type: 'VerticalLayout', elements: [] }
    }

    // Если прилетели новые схемы — инкрементируем ключ для полной перерисовки
    if (msg.schema || (msg.payload && msg.payload.schema) || msg.uischema || (msg.payload && msg.payload.uischema)) {
      formKey.value++
      console.log("qwe "+formKey.value);
      // Сбрасываем старые данные формы, так как поля теперь другие
      formData.value = msg.payload || {} 
    } else if (msg.payload) {
      // Если схемы старые, но пришли просто новые данные для заполнения полей
      formData.value = msg.payload
    }
  })
})

const sendFormData = () => {
  window.uibuilder.send({
    topic: 'dynamic_form_response',
    payload: JSON.parse(JSON.stringify(formData.value))
  })
}
</script>

<style scoped>
.app-container { font-family: sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; }
.form-wrapper { border: 1px solid #ccc; padding: 20px; border-radius: 8px; background: #f9f9f9; margin: 20px 0; }
.send-btn { margin-top: 15px; padding: 10px 15px; background-color: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
pre { background: #eee; padding: 10px; border-radius: 4px; overflow-x: auto; }
.dashboard {

  min-height: 100vh;

  padding: 40px;

  background: #f3f4f6;

}
</style>