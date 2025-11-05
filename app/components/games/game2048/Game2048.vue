<template>
  <div class="min-h-screen bg-linear-to-br from-yellow-400 via-orange-400 to-red-400 py-4 sm:py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-4 sm:mb-6">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold bg-linear-to-r from-yellow-600 to-red-600 bg-clip-text text-transparent mb-2">
            🎲 2048
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Sayıları birleştir ve 2048'e ulaş!</p>
        </div>

        <!-- Game Not Started -->
        <div v-if="!isPlaying" class="space-y-6">
          <!-- Instructions -->
          <Game2048Instructions />

          <!-- Start Button -->
          <div class="text-center">
            <Button variant="success" size="lg" @click="handleStart">
              🎮 Oyunu Başlat
            </Button>
          </div>
        </div>

        <!-- Game Playing -->
        <div v-else class="space-y-4 sm:space-y-6">
          <!-- Stats -->
          <Game2048Stats :stats="stats" />

          <!-- Game Board -->
          <Game2048Board
            :tiles="Array.from(tiles)"
            :grid-size="gridSize"
          />

          <!-- Controls Info -->
          <div class="bg-blue-50 rounded-lg p-3 text-center">
            <p class="text-sm text-gray-700">
              💻 <span class="font-semibold">PC:</span> Ok tuşlarını kullan
              <span class="mx-2">•</span>
              📱 <span class="font-semibold">Mobil:</span> Kaydırarak oyna
            </p>
          </div>

          <!-- Win Message -->
          <div v-if="isWon && !isGameOver" class="bg-green-50 border-2 border-green-500 rounded-xl p-4 text-center animate-bounce">
            <p class="text-2xl font-bold text-green-600 mb-2">
              🎉 Tebrikler! 2048'e Ulaştın! 🎉
            </p>
            <p class="text-sm text-gray-600">
              Devam edebilir veya yeni oyun başlatabilirsin
            </p>
          </div>

          <!-- Game Over Message -->
          <div v-if="isGameOver" class="space-y-4">
            <div class="bg-red-50 border-2 border-red-500 rounded-xl p-4 text-center">
              <p class="text-2xl font-bold text-red-600 mb-2">
                😢 Oyun Bitti!
              </p>
              <p class="text-sm text-gray-600">
                Daha fazla hamle yok. Tekrar dene!
              </p>
            </div>

            <!-- Restart Button -->
            <Button variant="success" size="lg" full-width @click="handleRestart">
              🔄 Yeni Oyun
            </Button>
          </div>

          <!-- Action Buttons -->
          <div v-if="!isGameOver" class="flex flex-col sm:flex-row gap-3">
            <Button variant="secondary" size="md" full-width @click="handleRestart">
              🔄 Yeniden Başlat
            </Button>
            <Button variant="outline" size="md" full-width @click="goBack">
              ← Ana Menü
            </Button>
          </div>
          <div v-else>
            <Button variant="outline" size="md" full-width @click="goBack">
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
  tiles,
  stats,
  isPlaying,
  isGameOver,
  isWon,
  gridSize,
  startGame,
  reset
} = use2048Game()

const handleStart = () => {
  startGame()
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
