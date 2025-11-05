<template>
  <div class="bg-white rounded-xl shadow-sm p-4 sm:p-6">
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
      <!-- Time Left -->
      <div class="text-center p-3 bg-linear-to-br from-blue-50 to-blue-100 rounded-lg">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">⏱️ Süre</div>
        <div class="text-xl sm:text-2xl font-bold" :class="timeColorClass">
          {{ stats.timeLeft }}s
        </div>
      </div>

      <!-- Score -->
      <div class="text-center p-3 bg-linear-to-br from-yellow-50 to-yellow-100 rounded-lg">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">⭐ Puan</div>
        <div class="text-xl sm:text-2xl font-bold text-yellow-600">
          {{ stats.score }}
        </div>
      </div>

      <!-- Hits -->
      <div class="text-center p-3 bg-linear-to-br from-green-50 to-green-100 rounded-lg">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">✓ İsabet</div>
        <div class="text-xl sm:text-2xl font-bold text-green-600">
          {{ stats.hits }}
        </div>
      </div>

      <!-- Combo -->
      <div class="text-center p-3 bg-linear-to-br from-purple-50 to-purple-100 rounded-lg">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">🔥 Combo</div>
        <div class="text-xl sm:text-2xl font-bold text-purple-600">
          {{ stats.combo }}x
        </div>
      </div>

      <!-- Accuracy -->
      <div class="text-center p-3 bg-linear-to-br from-pink-50 to-pink-100 rounded-lg col-span-2 sm:col-span-1">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">🎯 Doğruluk</div>
        <div class="text-xl sm:text-2xl font-bold text-pink-600">
          {{ stats.accuracy }}%
        </div>
      </div>
    </div>

    <!-- Combo Bonus Info -->
    <div v-if="stats.combo >= 5" class="mt-3 text-center">
      <span class="inline-block px-4 py-2 bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full text-sm animate-pulse">
        🔥 {{ comboMultiplier }}x BONUS! 🔥
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WhackGameStats } from '~/types/game'

const props = defineProps<{
  stats: WhackGameStats
}>()

const timeColorClass = computed(() => {
  if (props.stats.timeLeft > 20) return 'text-blue-600'
  if (props.stats.timeLeft > 10) return 'text-orange-600'
  return 'text-red-600 animate-pulse'
})

const comboMultiplier = computed(() => {
  return Math.min(Math.floor(props.stats.combo / 5) + 1, 3)
})
</script>
