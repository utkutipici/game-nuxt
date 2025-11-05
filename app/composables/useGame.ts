import type { GameStats } from '~/types/game'

/**
 * Genel oyun state yönetimi
 * Tüm oyunlar için ortak fonksiyonlar
 */
export const useGame = () => {
  const stats = ref<GameStats>({
    score: 0,
    correct: 0,
    wrong: 0,
    total: 0,
    streak: 0
  })

  const resetStats = () => {
    stats.value = {
      score: 0,
      correct: 0,
      wrong: 0,
      total: 0,
      streak: 0
    }
  }

  const addCorrectAnswer = (points: number = 10) => {
    stats.value.correct++
    stats.value.total++
    stats.value.score += points
    stats.value.streak++
  }

  const addWrongAnswer = () => {
    stats.value.wrong++
    stats.value.total++
    stats.value.streak = 0
  }

  const getAccuracy = computed(() => {
    if (stats.value.total === 0) return 0
    return Math.round((stats.value.correct / stats.value.total) * 100)
  })

  return {
    stats: readonly(stats),
    resetStats,
    addCorrectAnswer,
    addWrongAnswer,
    getAccuracy
  }
}
