<template>
  <div class="dynamic-chart" :style="node.style">
    <!-- Для чистого Chart.js нам нужен обычный тег canvas сref-ссылкой -->
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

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

// Ссылка на HTML-элемент canvas и сам экземпляр графика
const chartCanvas = ref(null)
let chartInstance = null

// ХАРДКОД ДАННЫХ ДЛЯ ТЕСТИРОВАНИЯ
const fallbackTestData = [
  { "label": "14:00", "value": 25.2 },
  { "label": "14:10", "value": 25.8 },
  { "label": "14:20", "value": 26.1 },
  { "label": "14:30", "value": 26.8 },
  { "label": "14:40", "value": 27.1 },
  { "label": "14:50", "value": 23.5 }
]

// Подготовка чистых массивов данных для Chart.js
const formattedData = computed(() => {
    let source
    if(props.node.property)
        source = props.node.value

  
//   if (!source || source.length === 0) {
//     source = fallbackTestData
//   }
    console.log(source);

  return {
    labels: source.map(item => item.label),
    values: source.map(item => item.value)
  }
})

// Функция создания/пересоздания графика с нуля
const initChart = () => {
  // Защита: если скрипт библиотеки не загрузился из CDN или canvas недоступен
  if (!window.Chart || !chartCanvas.value) return

  // Если график уже существовал, принудительно уничтожаем его перед созданием нового
  if (chartInstance) {
    chartInstance.destroy()
  }

  const ctx = chartCanvas.value.getContext('2d')
  
  // Создаем инстанс через ванильный класс window.Chart
  chartInstance = new window.Chart(ctx, {
    // Тип графика ('line' или 'bar') берем прямо из параметров Node-RED
    type: props.node.chartType || 'line', 
    data: {
      labels: formattedData.value.labels,
      datasets: [{
        label: props.node.label || 'Датчик Температуры',
        data: formattedData.value.values,
        borderColor: '#3b82f6',
        backgroundColor: props.node.chartType === 'bar' ? '#3b82f6' : 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        tension: 0.3,
        fill: props.node.chartType !== 'bar' // заливка под линией
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true }
      }
    }
  })
}

// Следим за изменениями данных из Node-RED для динамического обновления
watch(
  () => [formattedData.value, props.node.chartType], 
  () => {
    // Если поменялся тип (line -> bar), пересоздаем график полностью
    initChart()
  }, 
  { deep: true }
)

onMounted(() => {
  initChart()
})

// Уничтожаем график при удалении компонента, чтобы не было утечек памяти
onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
</script>

<style scoped>
.dynamic-chart {
  width: 100%;
  height: 200px;
  position: relative; /* Важно для корректного масштабирования canvas внутри */
}
</style>
