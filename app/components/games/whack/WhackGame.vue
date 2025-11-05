<template>
  <div class="min-h-screen bg-linear-to-br from-orange-500 via-red-500 to-pink-500 py-4 sm:py-8 px-4">
    <div class="max-w-6xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-4 sm:mb-6">
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
            🎯 Hedef Vurma Oyunu
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Hedefe tıkla, puanını topla! Bombalara dikkat et!</p>
        </div>

        <!-- Game Not Started -->
        <div v-if="!isPlaying && stats.timeLeft > 0" class="space-y-6">
          <!-- Difficulty Selector -->
          <div class="text-center">
            <h3 class="text-lg sm:text-xl font-bold text-gray-800 mb-4">Zorluk Seviyesi Seç</h3>
            <div class="flex flex-wrap justify-center gap-3">
              <Button
                :variant="difficulty === 'easy' ? 'primary' : 'outline'"
                size="lg"
                @click="setDifficulty('easy')"
              >
                😊 Kolay (90sn)
              </Button>
              <Button
                :variant="difficulty === 'medium' ? 'primary' : 'outline'"
                size="lg"
                @click="setDifficulty('medium')"
              >
                🤔 Orta (60sn)
              </Button>
              <Button
                :variant="difficulty === 'hard' ? 'primary' : 'outline'"
                size="lg"
                @click="setDifficulty('hard')"
              >
                🔥 Zor (45sn)
              </Button>
            </div>
          </div>

          <!-- Instructions -->
          <WhackInstructions />

          <!-- Start Button -->
          <div class="text-center">
            <Button variant="success" size="lg" @click="handleStart">
              🎮 Oyunu Başlat
            </Button>
          </div>
        </div>

        <!-- Game Playing -->
        <div v-else-if="isPlaying" class="space-y-4 sm:space-y-6">
          <!-- Stats Bar -->
          <WhackStats :stats="stats" />

          <!-- Game Board -->
          <WhackBoard
            :targets="Array.from(targets)"
            @hit="hitTarget"
            @miss="missClick"
          />

          <!-- Pause Button -->
          <div class="flex justify-center gap-3">
            <Button
              :variant="isPaused ? 'success' : 'secondary'"
              size="md"
              @click="togglePause"
            >
              {{ isPaused ? '▶️ Devam Et' : '⏸️ Duraklat' }}
            </Button>
            <Button variant="danger" size="md" @click="handleEnd">
              ⏹️ Bitir
            </Button>
          </div>
        </div>

        <!-- Game Over -->
        <div v-else class="space-y-6">
          <WhackGameOver :stats="stats" />

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row justify-center gap-3">
            <Button variant="success" size="lg" @click="handleRestart">
              🔄 Tekrar Oyna
            </Button>
            <Button variant="outline" size="lg" @click="goBack">
              ← Ana Menü
            </Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const {
  targets,
  stats,
  isPlaying,
  isPaused,
  difficulty,
  startGame,
  hitTarget,
  missClick,
  togglePause,
  endGame,
  setDifficulty,
  reset
} = useWhackGame()

const handleStart = () => {
  startGame()
}

const handleEnd = () => {
  endGame()
}

const handleRestart = () => {
  reset()
  startGame()
}

const goBack = () => {
  reset()
  router.push('/')
}
</script>
