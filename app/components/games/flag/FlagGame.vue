<template>
  <div class="min-h-screen bg-linear-to-br from-green-500 via-blue-500 to-purple-500 py-4 sm:py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
            🌍 Bayrak Tahmin Oyunu
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Bu bayrak hangi ülkeye ait?</p>
        </div>

        <!-- Stats -->
        <div class="mb-6 sm:mb-8">
          <FlagStats :stats="stats" :accuracy="getAccuracy" />
        </div>

        <!-- Difficulty Selector -->
        <div class="mb-6 sm:mb-8">
          <div class="flex flex-wrap justify-center gap-2 sm:gap-3">
            <Button
              :variant="difficulty === 'easy' ? 'primary' : 'outline'"
              size="md"
              @click="changeDifficulty('easy')"
            >
              😊 Kolay
            </Button>
            <Button
              :variant="difficulty === 'medium' ? 'primary' : 'outline'"
              size="md"
              @click="changeDifficulty('medium')"
            >
              🤔 Orta
            </Button>
            <Button
              :variant="difficulty === 'hard' ? 'primary' : 'outline'"
              size="md"
              @click="changeDifficulty('hard')"
            >
              🔥 Zor
            </Button>
          </div>
          <p class="text-center text-xs sm:text-sm text-gray-500 mt-2">
            <span v-if="difficulty === 'easy'">Popüler ve büyük ülkeler</span>
            <span v-else-if="difficulty === 'medium'">Tüm ülkeler</span>
            <span v-else>Küçük ve az bilinen ülkeler</span>
          </p>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="mb-6 bg-red-50 border-2 border-red-500 rounded-xl p-4">
          <p class="text-red-700 text-center">{{ error }}</p>
          <Button variant="danger" size="sm" class="mt-3 mx-auto" @click="loadCountry">
            🔄 Tekrar Dene
          </Button>
        </div>

        <!-- Game Area -->
        <div class="space-y-4 sm:space-y-6">
          <!-- Flag Image -->
          <FlagImage
            :flag-url="currentCountry?.flag"
            :alt="currentCountry?.name"
            :is-loading="isLoading"
          />

          <!-- Country Info (after answer) -->
          <FlagInfo
            v-if="isAnswered && currentCountry"
            :country="currentCountry"
            :format-population="formatPopulation"
          />

          <!-- Result Message -->
          <div v-if="isAnswered" class="text-center py-3 sm:py-4 bg-white rounded-xl shadow-sm">
            <div v-if="isCorrect" class="space-y-2">
              <p class="text-xl sm:text-2xl font-bold text-green-600 animate-bounce">
                🎉 Harika! Doğru Bildin!
              </p>
              <p class="text-base sm:text-lg text-gray-600">
                +{{ getDifficultyPoints() }} puan
              </p>
            </div>
            <div v-else class="space-y-2">
              <p class="text-xl sm:text-2xl font-bold text-red-600">
                😢 Yanlış Tahmin
              </p>
              <p class="text-sm sm:text-base text-gray-600 px-4">
                Doğru cevap: <span class="font-bold text-green-600">{{ currentCountry?.name }}</span>
              </p>
            </div>
          </div>

          <!-- Options -->
          <FlagOptions
            v-if="!isLoading && !error && options.length > 0"
            :options="Array.from(options)"
            :correct-answer="currentCountry?.name"
            :selected-answer="selectedAnswer"
            :is-answered="isAnswered"
            @select="handleAnswer"
          />

          <!-- Next Button -->
          <div v-if="isAnswered" class="flex gap-3 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              full-width
              @click="nextCountry"
            >
              Sonraki Bayrak ➡️
            </Button>
          </div>

          <!-- Back Button -->
          <div class="pt-3 sm:pt-4 border-t border-gray-200">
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
  currentCountry,
  options,
  isAnswered,
  selectedAnswer,
  isCorrect,
  isLoading,
  error,
  difficulty,
  setDifficulty,
  startNewRound,
  checkAnswer,
  formatPopulation
} = useFlagGame()

// İlk ülkeyi yükle
onMounted(() => {
  loadCountry()
})

// Ülke yükle
const loadCountry = async () => {
  try {
    await startNewRound()
  } catch (error) {
    console.error('Ülke yüklenemedi:', error)
  }
}

// Zorluk seviyesini değiştir
const changeDifficulty = (level: 'easy' | 'medium' | 'hard') => {
  setDifficulty(level)
  loadCountry()
}

// Zorluk puanları
const getDifficultyPoints = () => {
  switch (difficulty.value) {
    case 'easy': return 10
    case 'medium': return 20
    case 'hard': return 30
    default: return 10
  }
}

// Cevabı kontrol et
const handleAnswer = (answer: string) => {
  const correct = checkAnswer(answer)
  
  if (correct) {
    addCorrectAnswer(getDifficultyPoints())
  } else {
    addWrongAnswer()
  }
}

// Sonraki ülke
const nextCountry = () => {
  loadCountry()
}

// Ana menüye dön
const goBack = () => {
  router.push('/')
}
</script>
