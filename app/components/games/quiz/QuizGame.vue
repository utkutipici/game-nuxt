<template>
  <div class="min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 py-4 sm:py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <Card padding="lg">
        <!-- Header -->
        <div class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🧠 Bilgi Yarışması
          </h1>
          <p class="text-sm sm:text-base text-gray-600">Bilgini test et, puanını yükselt!</p>
        </div>

        <!-- Stats -->
        <div class="mb-6 sm:mb-8">
          <QuizStats 
            :stats="stats" 
            :accuracy="getAccuracy" 
            :time-bonus="timeBonus"
            :show-bonus="showBonusEffect"
          />
        </div>

        <!-- Game Area -->
        <div class="space-y-4 sm:space-y-6">
          <!-- Loading State -->
          <div v-if="isLoading" class="flex items-center justify-center py-20">
            <div class="text-center">
              <div class="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p class="mt-4 text-lg text-gray-600 animate-pulse">Soru yükleniyor...</p>
            </div>
          </div>

          <!-- Quiz Content -->
          <template v-else>
            <!-- Timer -->
            <QuizTimer :time-left="timeLeft" :max-time="30" />

            <!-- Question -->
            <QuizQuestion
              v-if="currentQuestion"
              :question-text="getQuestionText"
              :category="getCategoryName"
              :difficulty="currentQuestion.difficulty"
              :type="currentQuestion.type"
            />

            <!-- Result Message -->
            <div v-if="isAnswered" class="text-center py-4">
              <div v-if="timeLeft === 0" class="space-y-2">
                <p class="text-2xl font-bold text-red-600">
                  ⏰ Süre Doldu!
                </p>
                <p class="text-gray-600">
                  Doğru cevap: <span class="font-bold text-green-600">{{ correctAnswerText }}</span>
                </p>
              </div>
              <div v-else-if="isCorrect" class="space-y-2">
                <p class="text-2xl font-bold text-green-600 animate-bounce">
                  🎉 Harika! Doğru Cevap!
                </p>
                <p class="text-lg text-gray-600">
                  +{{ getDifficultyPoints }} puan
                  <span v-if="timeBonus > 0" class="text-yellow-600 font-bold">
                    + {{ timeBonus }} bonus ⚡
                  </span>
                </p>
              </div>
              <div v-else class="space-y-2">
                <p class="text-2xl font-bold text-red-600">
                  😢 Yanlış Cevap
                </p>
                <p class="text-gray-600">
                  Doğru cevap: <span class="font-bold text-green-600">{{ correctAnswerText }}</span>
                </p>
              </div>
            </div>

            <!-- Answers -->
            <QuizAnswers
              v-if="!isLoading && allAnswers.length > 0"
              :answers="allAnswers"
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
                @click="nextQuestion"
              >
                Sonraki Soru ➡️
              </Button>
            </div>

            <!-- Controls -->
            <div class="pt-4 border-t border-gray-200 space-y-3">
              <!-- Difficulty Selector -->
              <div class="flex items-center gap-3">
                <span class="text-sm font-semibold text-gray-600">Zorluk:</span>
                <div class="flex gap-2">
                  <button
                    v-for="level in ['easy', 'medium', 'hard']"
                    :key="level"
                    :class="[
                      'px-4 py-2 rounded-lg text-sm font-semibold transition-all',
                      selectedDifficulty === level
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    ]"
                    @click="selectedDifficulty = level as any"
                  >
                    {{ difficultyLabels[level] }}
                  </button>
                </div>
              </div>

              <!-- Back Button -->
              <Button
                variant="outline"
                full-width
                @click="goBack"
              >
                ← Ana Menüye Dön
              </Button>
            </div>
          </template>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { stats, addCorrectAnswer, addWrongAnswer, getAccuracy } = useGame()
const {
  currentQuestion,
  allAnswers,
  isAnswered,
  selectedAnswer,
  isCorrect,
  isLoading,
  timeLeft,
  getQuestionText,
  getCategoryName,
  getDifficultyPoints,
  getTimeBonus,
  startNewRound,
  checkAnswer
} = useQuizGame()

const selectedDifficulty = ref<'easy' | 'medium' | 'hard'>('medium')
const showBonusEffect = ref(false)
const timeBonus = ref(0)

const difficultyLabels: Record<string, string> = {
  easy: 'Kolay',
  medium: 'Orta',
  hard: 'Zor'
}

// İlk soruyu yükle
onMounted(() => {
  loadQuestion()
})

// Soru yükle
const loadQuestion = async () => {
  try {
    await startNewRound(undefined, selectedDifficulty.value)
  } catch (error) {
    console.error('Soru yüklenemedi:', error)
  }
}

// Cevabı kontrol et
const handleAnswer = (answer: string) => {
  const correct = checkAnswer(answer)
  
  if (correct) {
    const basePoints = getDifficultyPoints.value
    const bonus = getTimeBonus.value
    timeBonus.value = bonus
    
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
    timeBonus.value = 0
  }
}

// Sonraki soru
const nextQuestion = () => {
  timeBonus.value = 0
  loadQuestion()
}

// Doğru cevap metni
const correctAnswerText = computed(() => {
  const correctAnswer = allAnswers.value.find(a => a.isCorrect)
  return correctAnswer?.text || ''
})

// Ana menüye dön
const goBack = () => {
  router.push('/')
}
</script>
