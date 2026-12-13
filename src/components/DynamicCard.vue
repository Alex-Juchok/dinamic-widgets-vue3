<template>
  <div class="dynamic-card">
    <!-- Итерируемся по блокам, которые описаны в uischema -->
    <div 
      v-for="(block, index) in layout" 
      :key="index" 
      :class="['card-block', block.type, block.align || '']"
    >
      
      <!-- БЛОК 1: Иконка -->
      <div v-if="block.type === 'icon'" class="block-icon">
        {{ block.value }}
      </div>

      <!-- БЛОК 2: Текст (Заголовки, описания) -->
      <div v-if="block.type === 'text'" class="block-text">
        <span :class="block.style || 'normal'">{{ block.value }}</span>
      </div>

      <!-- БЛОК 3: Статус (с точкой) -->
      <div v-if="block.type === 'status'" class="block-status" :class="currentValue">
        <span class="status-dot"></span>
        <span class="status-text">{{ statusLabel }}</span>
      </div>

      <!-- БЛОК 4: Кнопки управления -->
      <div v-if="block.type === 'actions'" class="block-actions">
        <button 
          v-for="btn in block.buttons" 
          :key="btn.value"
          @click="updateValue(btn.value)"
        >
          {{ btn.label }}
        </button>
      </div>

      <!-- БЛОК 5: Простой мини-график/прогресс (для демонстрации) -->
      <div v-if="block.type === 'progress'" class="block-progress">
        <div class="progress-bar" :style="{ width: currentValue + '%' }"></div>
        <span class="progress-val">{{ currentValue }}%</span>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  layout: { type: Array, default: () => [] },
  currentValue: { type: [String, Number], default: '' }
})

const emit = defineEmits(['change'])

const updateValue = (val) => {
  emit('change', val)
}

// Перевод статусов для удобства
const statusLabel = computed(() => {
  const val = String(props.currentValue).toLowerCase()
  if (val === 'online' || val === 'true') return 'В сети'
  if (val === 'offline' || val === 'false') return 'Не в сети'
  if (val === 'warning') return 'Предупреждение'
  return props.currentValue || 'Неизвестно'
})
</script>

<style scoped>
.dynamic-card {
  width: 280px;
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  font-family: system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Выравнивание */
.center { justify-content: center; text-align: center; margin: 0 auto; }
.space-between { display: flex; justify-content: space-between; width: 100%; }

/* Блок Иконки */
.block-icon {
  width: 44px;
  height: 44px;
  background: #f3f4f6;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

/* Блок Текста */
.title { font-size: 18px; font-weight: 600; color: #1f2937; }
.subtitle { font-size: 13px; color: #6b7280; }

/* Блок Статуса */
.block-status { display: flex; align-items: center; gap: 8px; font-weight: 500; }
.status-dot { width: 10px; height: 10px; border-radius: 50%; background: #9ca3af; }
.online .status-dot { background: #10b981; color: #10b981; }
.offline .status-dot { background: #ef4444; color: #ef4444; }
.warning .status-dot { background: #f59e0b; color: #f59e0b; }

/* Блок Кнопок */
.block-actions { display: flex; gap: 8px; width: 100%; }
.block-actions button {
  flex: 1;
  padding: 6px 12px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}
.block-actions button:hover { background: #f9fafb; }

/* Блок Прогресс-бара */
.block-progress { width: 100%; background: #e5e7eb; height: 16px; border-radius: 8px; position: relative; overflow: hidden; }
.progress-bar { background: #3b82f6; height: 100%; transition: width 0.3s; }
.progress-val { position: absolute; right: 8px; top: 0; font-size: 11px; color: #374151; font-weight: bold; line-height: 16px; }
</style>
