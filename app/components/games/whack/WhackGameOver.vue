<template>
  <div class="text-center space-y-6">
    <!-- Game Over Title -->
    <div class="space-y-2">
      <h2 class="text-3xl sm:text-4xl font-bold text-gray-800">
        🎮 Oyun Bitti!
      </h2>
      <p class="text-base sm:text-lg text-gray-600">
        Harika performans! İşte sonuçların:
      </p>
    </div>

    <!-- Final Score -->
    <div class="bg-linear-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 sm:p-8 shadow-xl">
      <div class="text-sm sm:text-base text-white/90 mb-2">Toplam Puan</div>
      <div class="text-5xl sm:text-6xl font-bold text-white mb-2">
        {{ stats.score }}
      </div>
      <div class="text-base sm:text-lg text-white/90">
        {{ getScoreRating() }}
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      <!-- Hits -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <div class="text-3xl sm:text-4xl mb-2">✓</div>
        <div class="text-2xl sm:text-3xl font-bold text-green-600">{{ stats.hits }}</div>
        <div class="text-xs sm:text-sm text-gray-600">İsabet</div>
      </div>

      <!-- Misses -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <div class="text-3xl sm:text-4xl mb-2">✗</div>
        <div class="text-2xl sm:text-3xl font-bold text-red-600">{{ stats.misses }}</div>
        <div class="text-xs sm:text-sm text-gray-600">Kaçan</div>
      </div>

      <!-- Max Combo -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <div class="text-3xl sm:text-4xl mb-2">🔥</div>
        <div class="text-2xl sm:text-3xl font-bold text-purple-600">{{ stats.maxCombo }}</div>
        <div class="text-xs sm:text-sm text-gray-600">Max Combo</div>
      </div>

      <!-- Accuracy -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <div class="text-3xl sm:text-4xl mb-2">🎯</div>
        <div class="text-2xl sm:text-3xl font-bold text-blue-600">{{ stats.accuracy }}%</div>
        <div class="text-xs sm:text-sm text-gray-600">Doğruluk</div>
      </div>
    </div>

    <!-- Achievements -->
    <div v-if="achievements.length > 0" class="bg-purple-50 rounded-xl p-4 sm:p-6">
      <h3 class="text-lg sm:text-xl font-bold text-gray-800 mb-3">🏆 Başarılar</h3>
      <div class="flex flex-wrap justify-center gap-2">
        <span
          v-for="(achievement, index) in achievements"
          :key="index"
          class="px-3 sm:px-4 py-2 bg-white rounded-full text-sm sm:text-base font-semibold text-purple-600 shadow-sm"
        >
          {{ achievement }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WhackGameStats } from '~/types/game'

const props = defineProps<{
  stats: WhackGameStats
}>()

const getScoreRating = () => {
  const score = props.stats.score
  if (score >= 1000) return '🔥 Efsane! 🔥'
  if (score >= 700) return '⭐ Mükemmel! ⭐'
  if (score >= 500) return '✨ Harika! ✨'
  if (score >= 300) return '👍 İyi! 👍'
  return '💪 Tekrar Dene! 💪'
}

const achievements = computed(() => {
  const achievements: string[] = []
  
  if (props.stats.accuracy >= 90) {
    achievements.push('🎯 Keskin Nişancı')
  }
  if (props.stats.accuracy >= 80) {
    achievements.push('🎪 İyi Atıcı')
  }
  if (props.stats.maxCombo >= 20) {
    achievements.push('🔥 Combo Kralı')
  }
  if (props.stats.maxCombo >= 10) {
    achievements.push('⚡ Combo Ustası')
  }
  if (props.stats.hits >= 100) {
    achievements.push('💯 Yüz İsabet')
  }
  if (props.stats.hits >= 50) {
    achievements.push('🎖️ İsabet Ustası')
  }
  if (props.stats.score >= 1000) {
    achievements.push('🏆 Bin Puan Kulübü')
  }
  
  return achievements
})
</script>
