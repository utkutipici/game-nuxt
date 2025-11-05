<template>
  <div class="space-y-6">
    <!-- Score Display -->
    <div class="text-center">
      <div class="text-sm text-gray-600 uppercase tracking-wide mb-1">Skor</div>
      <div class="text-4xl font-bold bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
        {{ stats.score }}
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-3 gap-4">
      <div class="text-center p-4 bg-linear-to-br from-green-50 to-green-100 rounded-xl">
        <div class="text-2xl font-bold text-green-600">{{ stats.correct }}</div>
        <div class="text-xs text-green-700 mt-1">Doğru</div>
      </div>
      
      <div class="text-center p-4 bg-linear-to-br from-red-50 to-red-100 rounded-xl">
        <div class="text-2xl font-bold text-red-600">{{ stats.wrong }}</div>
        <div class="text-xs text-red-700 mt-1">Yanlış</div>
      </div>
      
      <div class="text-center p-4 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl">
        <div class="text-2xl font-bold text-blue-600">{{ stats.total }}</div>
        <div class="text-xs text-blue-700 mt-1">Toplam</div>
      </div>
    </div>

    <!-- Accuracy -->
    <div v-if="accuracy !== null" class="text-center p-4 bg-linear-to-r from-purple-50 to-indigo-50 rounded-xl">
      <div class="text-sm text-gray-600 mb-2">Başarı Oranı</div>
      <div class="flex items-center justify-center gap-3">
        <div class="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
          <div 
            class="h-full bg-linear-to-r from-purple-600 to-indigo-600 transition-all duration-500"
            :style="{ width: `${accuracy}%` }"
          ></div>
        </div>
        <div class="text-lg font-bold text-purple-600 min-w-[4ch]">
          {{ accuracy }}%
        </div>
      </div>
    </div>

    <!-- Streak -->
    <div v-if="stats.streak > 1" class="text-center p-3 bg-linear-to-r from-orange-50 to-yellow-50 rounded-xl border-2 border-orange-300">
      <div class="flex items-center justify-center gap-2">
        <span class="text-2xl">🔥</span>
        <span class="font-bold text-orange-600">{{ stats.streak }} Seri!</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GameStats } from '~/types/game'

defineProps<{
  stats: GameStats
  accuracy?: number | null
}>()
</script>
