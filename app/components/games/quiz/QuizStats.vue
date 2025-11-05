<template>
  <div class="bg-linear-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200">
    <div class="space-y-4">
      <!-- Score with Bonus -->
      <div class="text-center">
        <div class="text-sm text-gray-600 uppercase tracking-wide mb-1">Toplam Puan</div>
        <div class="text-5xl font-bold bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          {{ stats.score }}
        </div>
      </div>

      <!-- Bonus Display -->
      <div v-if="timeBonus && timeBonus > 0 && showBonus" class="text-center animate-bounce">
        <div class="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-bold border-2 border-yellow-300">
          <span class="text-xl">⚡</span>
          <span>+{{ timeBonus }} Zaman Bonusu!</span>
        </div>
      </div>

      <!-- Mini Stats Grid -->
      <div class="grid grid-cols-3 gap-3">
        <div class="text-center p-3 bg-white rounded-lg shadow-sm">
          <div class="text-xl font-bold text-green-600">{{ stats.correct }}</div>
          <div class="text-xs text-gray-600">Doğru</div>
        </div>
        
        <div class="text-center p-3 bg-white rounded-lg shadow-sm">
          <div class="text-xl font-bold text-red-600">{{ stats.wrong }}</div>
          <div class="text-xs text-gray-600">Yanlış</div>
        </div>
        
        <div class="text-center p-3 bg-white rounded-lg shadow-sm">
          <div class="text-xl font-bold text-blue-600">{{ accuracy }}%</div>
          <div class="text-xs text-gray-600">Başarı</div>
        </div>
      </div>

      <!-- Current Streak -->
      <div v-if="stats.streak > 2" class="text-center p-3 bg-linear-to-r from-orange-100 to-yellow-100 rounded-lg border-2 border-orange-300">
        <div class="flex items-center justify-center gap-2">
          <span class="text-2xl">🔥</span>
          <span class="font-bold text-orange-600">{{ stats.streak }} Seri Doğru!</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GameStats } from '~/types/game'

const props = defineProps<{
  stats: GameStats
  accuracy?: number
  timeBonus?: number
  showBonus?: boolean
}>()
</script>
