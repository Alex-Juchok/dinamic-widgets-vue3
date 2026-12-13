<template>
  <div class="status-card">

    <!-- Заголовок -->
    <div class="card-header">
      <div class="device-icon">
        {{ icon }}
      </div>

      <div class="device-info">
        <div class="device-name">
          {{ title }}
        </div>

        <div class="device-type">
          {{ deviceType }}
        </div>
      </div>
    </div>


    <!-- Состояние -->
    <div class="status-section">

      <div
        class="status-indicator"
        :class="statusClass"
      >
        <span class="status-dot"></span>

        <span class="status-text">
          {{ statusText }}
        </span>
      </div>

    </div>


    <!-- Дополнительная информация -->
    <div class="card-footer">

      <div class="info-row">
        <span>Последнее обновление</span>
        <strong>{{ lastUpdate }}</strong>
      </div>

    </div>

  </div>
</template>


<script setup>

import { computed } from 'vue'


const props = defineProps({

  title: {
    type: String,
    default: 'Устройство'
  },

  deviceType: {
    type: String,
    default: 'Устройство'
  },

  status: {
    type: String,
    default: 'offline'
  },

  lastUpdate: {
    type: String,
    default: '—'
  },

  icon: {
    type: String,
    default: '⚙️'
  }

})


/*
 * Текст состояния
 */
const statusText = computed(() => {

  switch (props.status) {

    case 'online':
      return 'В сети'

    case 'offline':
      return 'Не в сети'

    case 'warning':
      return 'Предупреждение'

    case 'error':
      return 'Ошибка'

    default:
      return 'Неизвестно'

  }

})


/*
 * CSS-класс состояния
 */
const statusClass = computed(() => {

  switch (props.status) {

    case 'online':
      return 'online'

    case 'offline':
      return 'offline'

    case 'warning':
      return 'warning'

    case 'error':
      return 'error'

    default:
      return 'unknown'

  }

})

</script>


<style scoped>

.status-card {

  width: 320px;

  padding: 20px;

  border-radius: 16px;

  background: #ffffff;

  border: 1px solid #e5e7eb;

  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.08);

  font-family: Arial, sans-serif;

}


/* =========================
   Header
   ========================= */

.card-header {

  display: flex;

  align-items: center;

  gap: 14px;

  margin-bottom: 24px;

}


.device-icon {

  width: 48px;

  height: 48px;

  display: flex;

  align-items: center;

  justify-content: center;

  border-radius: 12px;

  background: #f3f4f6;

  font-size: 25px;

}


.device-name {

  font-size: 18px;

  font-weight: 600;

}


.device-type {

  margin-top: 4px;

  font-size: 13px;

  color: #6b7280;

}


/* =========================
   Status
   ========================= */

.status-section {

  margin-bottom: 24px;

}


.status-indicator {

  display: flex;

  align-items: center;

  gap: 10px;

  font-size: 16px;

  font-weight: 500;

}


.status-dot {

  width: 12px;

  height: 12px;

  border-radius: 50%;

}


/* Online */

.status-indicator.online {

  color: #15803d;

}

.status-indicator.online .status-dot {

  background: #22c55e;

}


/* Offline */

.status-indicator.offline {

  color: #6b7280;

}

.status-indicator.offline .status-dot {

  background: #9ca3af;

}


/* Warning */

.status-indicator.warning {

  color: #b45309;

}

.status-indicator.warning .status-dot {

  background: #f59e0b;

}


/* Error */

.status-indicator.error {

  color: #b91c1c;

}

.status-indicator.error .status-dot {

  background: #ef4444;

}


/* =========================
   Footer
   ========================= */

.card-footer {

  padding-top: 15px;

  border-top: 1px solid #e5e7eb;

}


.info-row {

  display: flex;

  justify-content: space-between;

  gap: 15px;

  font-size: 12px;

  color: #6b7280;

}


.info-row strong {

  color: #374151;

  font-weight: 500;

}

</style>