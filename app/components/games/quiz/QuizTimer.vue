<template>
  <div class="relative w-full">
    <!-- Timer Circle -->
    <div class="flex justify-center mb-6">
      <div class="relative w-32 h-32">
        <!-- Background Circle -->
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <!-- Background -->
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e5e7eb"
            stroke-width="8"
          />
          <!-- Progress -->
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            :stroke="timerColor"
            stroke-width="8"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
            class="transition-all duration-1000"
          />
        </svg>
        
        <!-- Time Display -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center">
            <div :class="`text-4xl font-bold ${timerTextColor}`">
              {{ timeLeft }}
            </div>
            <div class="text-xs text-gray-500 mt-1">saniye</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Time Warning -->
    <div v-if="timeLeft <= 5 && timeLeft > 0" class="text-center mb-4">
      <p class="text-red-600 font-semibold animate-pulse">
        ⚠️ Süre dolmak üzere!
      </p>
    </div>

    <!-- Time's Up Message -->
    <div v-if="timeLeft === 0" class="text-center mb-4">
      <p class="text-red-600 font-bold text-lg">
        ⏰ Süre Doldu!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  timeLeft: number
  maxTime?: number
}>()

const maxTime = computed(() => props.maxTime || 30)
const circumference = computed(() => 2 * Math.PI * 45)

const dashOffset = computed(() => {
  const progress = props.timeLeft / maxTime.value
  return circumference.value * (1 - progress)
})

const timerColor = computed(() => {
  const percentage = (props.timeLeft / maxTime.value) * 100
  
  if (percentage > 50) return '#10b981' // green
  if (percentage > 20) return '#f59e0b' // yellow
  return '#ef4444' // red
})

const timerTextColor = computed(() => {
  const percentage = (props.timeLeft / maxTime.value) * 100
  
  if (percentage > 50) return 'text-green-600'
  if (percentage > 20) return 'text-yellow-600'
  return 'text-red-600'
})
</script>
