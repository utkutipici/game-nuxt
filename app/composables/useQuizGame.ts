import type { QuizQuestion, QuizAnswer } from '~/types/game'

/**
 * Quiz oyunu için özel logic
 */
export const useQuizGame = () => {
  const currentQuestion = ref<QuizQuestion | null>(null)
  const allAnswers = ref<QuizAnswer[]>([])
  const isAnswered = ref(false)
  const selectedAnswer = ref<string | null>(null)
  const isCorrect = ref<boolean | null>(null)
  const isLoading = ref(false)
  const timeLeft = ref(30)
  const timerInterval = ref<ReturnType<typeof setInterval> | null>(null)

  // API'den rastgele soru getir
  const fetchQuestion = async (
    category?: number,
    difficulty?: 'easy' | 'medium' | 'hard'
  ): Promise<QuizQuestion> => {
    let url = 'https://opentdb.com/api.php?amount=1'
    
    if (category) {
      url += `&category=${category}`
    }
    
    if (difficulty) {
      url += `&difficulty=${difficulty}`
    }

    const response = await fetch(url)
    const data = await response.json()
    
    if (data.results && data.results.length > 0) {
      return data.results[0]
    }
    
    throw new Error('Soru yüklenemedi')
  }

  // HTML entities decode
  const decodeHtml = (html: string): string => {
    const txt = document.createElement('textarea')
    txt.innerHTML = html
    return txt.value
  }

  // Yeni round başlat
  const startNewRound = async (
    category?: number,
    difficulty?: 'easy' | 'medium' | 'hard'
  ) => {
    isLoading.value = true
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    timeLeft.value = 30

    // Timer'ı temizle
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
      timerInterval.value = null
    }

    try {
      const question = await fetchQuestion(category, difficulty)
      currentQuestion.value = question

      // Cevapları decode et ve karıştır
      const answers: QuizAnswer[] = [
        {
          text: decodeHtml(question.correct_answer),
          isCorrect: true
        },
        ...question.incorrect_answers.map(ans => ({
          text: decodeHtml(ans),
          isCorrect: false
        }))
      ]

      // Karıştır
      allAnswers.value = answers.sort(() => Math.random() - 0.5)

      // Timer'ı başlat
      startTimer()

    } catch (error) {
      console.error('Soru yüklenirken hata:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // Timer başlat
  const startTimer = () => {
    timerInterval.value = setInterval(() => {
      if (timeLeft.value > 0 && !isAnswered.value) {
        timeLeft.value--
      } else if (timeLeft.value === 0 && !isAnswered.value) {
        // Süre doldu, otomatik yanlış cevap
        handleTimeout()
      }
    }, 1000)
  }

  // Süre doldu
  const handleTimeout = () => {
    isAnswered.value = true
    isCorrect.value = false
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
      timerInterval.value = null
    }
  }

  // Cevabı kontrol et
  const checkAnswer = (answer: string) => {
    if (isAnswered.value || !currentQuestion.value) return

    selectedAnswer.value = answer
    isAnswered.value = true

    // Timer'ı durdur
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
      timerInterval.value = null
    }

    const answerObj = allAnswers.value.find(a => a.text === answer)
    isCorrect.value = answerObj?.isCorrect ?? false

    return isCorrect.value
  }

  // Soru metnini decode et
  const getQuestionText = computed(() => {
    if (!currentQuestion.value) return ''
    return decodeHtml(currentQuestion.value.question)
  })

  // Kategori adını formatla
  const getCategoryName = computed(() => {
    if (!currentQuestion.value) return ''
    return currentQuestion.value.category.replace(/^Entertainment:\s*/, '')
  })

  // Zorluk rengi
  const getDifficultyColor = computed(() => {
    if (!currentQuestion.value) return 'gray'
    
    const colors = {
      easy: 'green',
      medium: 'yellow',
      hard: 'red'
    }
    
    return colors[currentQuestion.value.difficulty]
  })

  // Zorluk puanı
  const getDifficultyPoints = computed(() => {
    if (!currentQuestion.value) return 10
    
    const points = {
      easy: 10,
      medium: 20,
      hard: 30
    }
    
    return points[currentQuestion.value.difficulty]
  })

  // Zaman bonusu hesapla
  const getTimeBonus = computed(() => {
    return Math.floor(timeLeft.value / 3) // Her 3 saniye için 1 puan
  })

  // Reset
  const reset = () => {
    currentQuestion.value = null
    allAnswers.value = []
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    isLoading.value = false
    timeLeft.value = 30
    
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
      timerInterval.value = null
    }
  }

  // Component unmount'ta timer'ı temizle
  onUnmounted(() => {
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
    }
  })

  return {
    currentQuestion: readonly(currentQuestion),
    allAnswers: readonly(allAnswers),
    isAnswered: readonly(isAnswered),
    selectedAnswer: readonly(selectedAnswer),
    isCorrect: readonly(isCorrect),
    isLoading: readonly(isLoading),
    timeLeft: readonly(timeLeft),
    getQuestionText,
    getCategoryName,
    getDifficultyColor,
    getDifficultyPoints,
    getTimeBonus,
    startNewRound,
    checkAnswer,
    reset
  }
}
