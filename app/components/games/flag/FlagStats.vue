<template>
  <div class="bg-white rounded-xl shadow-sm p-4 sm:p-6">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
      <!-- Score -->
      <div class="text-center sm:text-left">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">Toplam Puan</div>
        <div class="text-3xl sm:text-4xl font-bold bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          {{ stats.score }}
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="flex gap-4 sm:gap-6">
        <!-- Correct -->
        <div class="text-center">
          <div class="text-xs sm:text-sm text-gray-600 mb-1">Doğru</div>
          <div class="text-xl sm:text-2xl font-bold text-green-600">
            {{ stats.correct }}
          </div>
        </div>

        <!-- Wrong -->
        <div class="text-center">
          <div class="text-xs sm:text-sm text-gray-600 mb-1">Yanlış</div>
          <div class="text-xl sm:text-2xl font-bold text-red-600">
            {{ stats.wrong }}
          </div>
        </div>

        <!-- Accuracy -->
        <div class="text-center">
          <div class="text-xs sm:text-sm text-gray-600 mb-1">Başarı</div>
          <div class="text-xl sm:text-2xl font-bold text-blue-600">
            {{ accuracy }}%
          </div>
        </div>
      </div>
    </div>

    <!-- Accuracy Bar -->
    <div class="mt-4 bg-gray-200 rounded-full h-2 overflow-hidden">
      <div
        class="h-full bg-linear-to-r from-green-500 to-blue-500 transition-all duration-500"
        :style="{ width: `${accuracy}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GameStats } from '~/types/game'

defineProps<{
  stats: GameStats
  accuracy: number
}>()
</script>
