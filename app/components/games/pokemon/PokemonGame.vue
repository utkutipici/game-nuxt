<template>
  <div class="min-h-screen bg-linear-to-br from-purple-500 via-indigo-500 to-blue-500 py-4 sm:py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            🎮 Pokemon Tahmin Oyunu
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Bu Pokemon'u tanıyabilir misin?</p>
        </div>

        <!-- Stats -->
        <div class="mb-6 sm:mb-8">
          <PokemonStats :stats="stats" :accuracy="getAccuracy" />
        </div>

        <!-- Game Area -->
        <div class="space-y-4 sm:space-y-6">
          <!-- Pokemon Image -->
          <PokemonImage
            :image-url="currentPokemon?.image"
            :alt="currentPokemon?.name"
            :revealed="isRevealed"
            :is-loading="isLoading"
          />

          <!-- Message -->
          <div v-if="isAnswered" class="text-center py-4">
            <p v-if="isCorrect" class="text-2xl font-bold text-green-600 animate-bounce">
              🎉 Harika! Bu {{ formatName(currentPokemon?.name || '') }}!
            </p>
            <p v-else class="text-2xl font-bold text-red-600">
              😢 Yanlış! Doğru cevap: {{ formatName(currentPokemon?.name || '') }}
            </p>
          </div>

          <!-- Options -->
          <PokemonOptions
            v-if="!isLoading"
            :options="options"
            :correct-answer="currentPokemon?.name"
            :selected-answer="selectedAnswer"
            :is-answered="isAnswered"
            @select="handleAnswer"
          />

          <!-- Next Button -->
          <div v-if="isAnswered" class="flex gap-4">
            <Button
              variant="primary"
              size="lg"
              full-width
              @click="nextRound"
            >
              Sonraki Pokemon ➡️
            </Button>
          </div>

          <!-- Back Button -->
          <div class="pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              full-width
              @click="goBack"
            >
              ← Ana Menüye Dön
            </Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { stats, addCorrectAnswer, addWrongAnswer, getAccuracy } = useGame()
const {
  currentPokemon,
  options,
  isRevealed,
  isAnswered,
  selectedAnswer,
  isCorrect,
  isLoading,
  startNewRound,
  checkAnswer,
  formatName
} = usePokemonGame()

// İlk round'u başlat
onMounted(() => {
  startNewRound()
})

// Cevabı kontrol et
const handleAnswer = (answer: string) => {
  const correct = checkAnswer(answer)
  
  if (correct) {
    addCorrectAnswer(10)
  } else {
    addWrongAnswer()
  }
}

// Sonraki round
const nextRound = async () => {
  try {
    await startNewRound()
  } catch (error) {
    console.error('Yeni round başlatılamadı:', error)
  }
}

// Ana menüye dön
const goBack = () => {
  router.push('/')
}
</script>
