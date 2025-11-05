<template>
  <div class="grid grid-cols-3 gap-3 sm:gap-4">
    <!-- Score -->
    <div class="bg-linear-to-br from-blue-400 to-blue-600 rounded-xl p-3 sm:p-4 text-white text-center shadow-lg">
      <div class="text-xs sm:text-sm font-semibold opacity-90 mb-1">Skor</div>
      <div class="text-2xl sm:text-3xl font-black">
        {{ stats.score }}
      </div>
    </div>

    <!-- Best Score -->
    <div class="bg-linear-to-br from-yellow-400 to-orange-500 rounded-xl p-3 sm:p-4 text-white text-center shadow-lg">
      <div class="text-xs sm:text-sm font-semibold opacity-90 mb-1">En İyi</div>
      <div class="text-2xl sm:text-3xl font-black">
        {{ stats.bestScore }}
      </div>
    </div>

    <!-- Moves -->
    <div class="bg-linear-to-br from-purple-400 to-purple-600 rounded-xl p-3 sm:p-4 text-white text-center shadow-lg">
      <div class="text-xs sm:text-sm font-semibold opacity-90 mb-1">Hamle</div>
      <div class="text-2xl sm:text-3xl font-black">
        {{ stats.moves }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Game2048Stats } from '~/types/game'

interface Props {
  stats: Game2048Stats
}

defineProps<Props>()
</script>
