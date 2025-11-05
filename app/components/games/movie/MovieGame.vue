<template>
  <div class="min-h-screen bg-linear-to-br from-pink-500 via-purple-500 to-indigo-500 py-4 sm:py-8 px-4">
    <div class="max-w-7xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🎬 Film Tahmin Oyunu
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Postere bakarak filmi tahmin et!</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <!-- Left Side - Poster & Stats -->
          <div class="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <!-- Stats -->
            <MovieStats 
              :stats="stats" 
              :accuracy="getAccuracy"
              :hint-bonus="hintBonus"
              :show-bonus="showBonusEffect"
            />

            <!-- Movie Poster -->
            <MoviePoster
              :poster-url="currentMovie ? getPosterUrl(currentMovie.poster_path) : undefined"
              :alt="currentMovie?.title"
              :revealed="isRevealed"
              :is-loading="isLoading"
              :rating="currentMovie?.vote_average"
            />
          </div>

          <!-- Right Side - Game Area -->
          <div class="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <!-- Error Message -->
            <div v-if="error" class="bg-red-50 border-2 border-red-500 rounded-xl p-4 sm:p-6">
              <div class="flex items-start gap-3">
                <span class="text-2xl sm:text-3xl">⚠️</span>
                <div class="flex-1">
                  <h3 class="text-lg sm:text-xl font-bold text-red-600 mb-2">
                    API Hatası
                  </h3>
                  <p class="text-sm sm:text-base text-red-700 mb-3">
                    {{ error }}
                  </p>
                  <div class="bg-white rounded-lg p-3 sm:p-4 text-xs sm:text-sm text-gray-700">
                    <p class="font-semibold mb-2">🔧 Nasıl Düzeltilir:</p>
                    <ol class="list-decimal list-inside space-y-1 ml-2">
                      <li>
                        <a href="https://www.themoviedb.org/signup" target="_blank" class="text-blue-600 hover:underline">
                          TMDB'de ücretsiz hesap oluştur
                        </a>
                      </li>
                      <li>
                        <a href="https://www.themoviedb.org/settings/api" target="_blank" class="text-blue-600 hover:underline">
                          API anahtarını al
                        </a>
                      </li>
                      <li>API anahtarını <code class="bg-gray-100 px-2 py-1 rounded">useMovieGame.ts</code> dosyasına ekle</li>
                    </ol>
                  </div>
                  <Button
                    variant="danger"
                    size="md"
                    class="mt-3"
                    @click="loadMovie"
                  >
                    🔄 Tekrar Dene
                  </Button>
                </div>
              </div>
            </div>

            <!-- Hints -->
            <MovieHints
              v-if="!isLoading && !error"
              :hints="Array.from(hints)"
              :revealed-count="revealedHints"
              :can-reveal-more="revealedHints < hints.length && !isAnswered"
              @reveal-hint="handleRevealHint"
            />

            <!-- Result Message -->
            <div v-if="isAnswered" class="text-center py-3 sm:py-4 bg-white rounded-xl shadow-sm">
              <div v-if="isCorrect" class="space-y-2">
                <p class="text-xl sm:text-2xl font-bold text-green-600 animate-bounce">
                  🎉 Mükemmel! Doğru Bildin!
                </p>
                <p class="text-base sm:text-lg text-gray-600">
                  +20 puan
                  <span v-if="hintBonus > 0" class="text-green-600 font-bold">
                    + {{ hintBonus }} bonus 🎯
                  </span>
                </p>
              </div>
              <div v-else class="space-y-2">
                <p class="text-xl sm:text-2xl font-bold text-red-600">
                  😢 Yanlış Tahmin
                </p>
                <p class="text-sm sm:text-base text-gray-600 px-4">
                  Doğru cevap: <span class="font-bold text-pink-600">{{ currentMovie?.title }}</span>
                </p>
              </div>
            </div>

            <!-- Options -->
            <MovieOptions
              v-if="!isLoading && !error && options.length > 0"
              :options="Array.from(options)"
              :correct-answer="currentMovie?.title"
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
                @click="nextMovie"
              >
                Sonraki Film ➡️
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
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { stats, addCorrectAnswer, addWrongAnswer, getAccuracy } = useGame()
const {
  currentMovie,
  options,
  hints,
  revealedHints,
  isRevealed,
  isAnswered,
  selectedAnswer,
  isCorrect,
  isLoading,
  error,
  getHintBonus,
  getPosterUrl,
  startNewRound,
  revealHint,
  checkAnswer
} = useMovieGame()

const showBonusEffect = ref(false)
const hintBonus = ref(0)

// İlk filmi yükle
onMounted(() => {
  loadMovie()
})

// Film yükle
const loadMovie = async () => {
  try {
    await startNewRound()
  } catch (error) {
    console.error('Film yüklenemedi:', error)
  }
}

// İpucu göster
const handleRevealHint = () => {
  revealHint()
}

// Cevabı kontrol et
const handleAnswer = (answer: string) => {
  const correct = checkAnswer(answer)
  
  if (correct) {
    const basePoints = 20
    const bonus = getHintBonus.value
    hintBonus.value = bonus
    
    // Bonus efekti göster
    if (bonus > 0) {
      showBonusEffect.value = true
      setTimeout(() => {
        showBonusEffect.value = false
      }, 2000)
    }
    
    addCorrectAnswer(basePoints + bonus)
  } else {
    addWrongAnswer()
    hintBonus.value = 0
  }
}

// Sonraki film
const nextMovie = () => {
  hintBonus.value = 0
  loadMovie()
}

// Ana menüye dön
const goBack = () => {
  router.push('/')
}
</script>
