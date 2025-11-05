import type { Movie, MovieHint } from '~/types/game'

/**
 * Film tahmin oyunu için özel logic
 * TMDB API kullanıyor (API Key gerekmez - public endpoint)
 */
export const useMovieGame = () => {
  const currentMovie = ref<Movie | null>(null)
  const options = ref<string[]>([])
  const hints = ref<MovieHint[]>([])
  const revealedHints = ref(0)
  const isRevealed = ref(false)
  const isAnswered = ref(false)
  const selectedAnswer = ref<string | null>(null)
  const isCorrect = ref<boolean | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // TMDB API - Popüler filmleri getir
  const fetchPopularMovies = async (page: number = 1): Promise<Movie[]> => {
    try {
      // TMDB API Key - Ücretsiz hesap ile alınabilir: https://www.themoviedb.org/settings/api
      const API_KEY = '544c9d70428f8516b9f3da8cbd1992e4'
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=tr-TR&page=${page}`
      )
      
      if (!response.ok) {
        throw new Error(`TMDB API Hatası: ${response.status} - API anahtarı geçersiz olabilir`)
      }
      
      const data = await response.json()
      return data.results || []
    } catch (error) {
      console.error('TMDB API hatası:', error)
      throw error
    }
  }

  // Genre ID'den isim
  const getGenreName = (genreIds: number[]): string => {
    const genres: Record<number, string> = {
      28: 'Aksiyon',
      12: 'Macera',
      16: 'Animasyon',
      35: 'Komedi',
      80: 'Suç',
      99: 'Belgesel',
      18: 'Drama',
      10751: 'Aile',
      14: 'Fantastik',
      36: 'Tarih',
      27: 'Korku',
      10402: 'Müzik',
      9648: 'Gizem',
      10749: 'Romantik',
      878: 'Bilim Kurgu',
      10770: 'TV Film',
      53: 'Gerilim',
      10752: 'Savaş',
      37: 'Western'
    }
    
    return genreIds
      .slice(0, 2)
      .map(id => genres[id] || 'Bilinmeyen')
      .join(', ')
  }

  // Poster URL oluştur
  const getPosterUrl = (path: string | null): string => {
    if (!path) return ''
    return `https://image.tmdb.org/t/p/w500${path}`
  }

  // İpuçlarını oluştur
  const createHints = (movie: Movie): MovieHint[] => {
    const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'Bilinmeyen'
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'
    const genre = getGenreName(movie.genre_ids)

    return [
      {
        type: 'genre',
        text: `Tür: ${genre}`,
        revealed: false
      },
      {
        type: 'year',
        text: `Yıl: ${year}`,
        revealed: false
      },
      {
        type: 'rating',
        text: `IMDB: ${rating}/10`,
        revealed: false
      }
    ]
  }

  // Yeni round başlat
  const startNewRound = async () => {
    isLoading.value = true
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    revealedHints.value = 0
    error.value = null

    try {
      // Rastgele sayfa (1-5 arası popüler filmler)
      const randomPage = Math.floor(Math.random() * 5) + 1
      const movies = await fetchPopularMovies(randomPage)
      
      if (movies.length < 4) {
        throw new Error('TMDB API\'dan yeterli film alınamadı. API anahtarı geçersiz olabilir.')
      }

      // Rastgele 4 film seç
      const shuffled = movies.sort(() => Math.random() - 0.5)
      const selectedMovies = shuffled.slice(0, 4)
      
      // İlki doğru cevap
      if (selectedMovies[0]) {
        currentMovie.value = selectedMovies[0]
        
        // İpuçlarını oluştur
        hints.value = createHints(selectedMovies[0])
      }
      
      // Seçenekleri karıştır
      options.value = selectedMovies
        .map(m => m.title)
        .sort(() => Math.random() - 0.5)

    } catch (err) {
      console.error('Film yüklenirken hata:', err)
      error.value = err instanceof Error ? err.message : 'Film yüklenirken bir hata oluştu'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // İpucu göster
  const revealHint = () => {
    if (revealedHints.value < hints.value.length && !isAnswered.value) {
      const hint = hints.value[revealedHints.value]
      if (hint) {
        hint.revealed = true
        revealedHints.value++
        return true
      }
    }
    return false
  }

  // Cevabı kontrol et
  const checkAnswer = (answer: string) => {
    if (isAnswered.value || !currentMovie.value) return

    selectedAnswer.value = answer
    isAnswered.value = true
    isRevealed.value = true
    isCorrect.value = answer === currentMovie.value.title

    // Tüm ipuçlarını göster
    hints.value.forEach(hint => hint.revealed = true)

    return isCorrect.value
  }

  // Bonus puan hesapla (az ipucu = yüksek bonus)
  const getHintBonus = computed(() => {
    const basePoints = 20
    const penalty = revealedHints.value * 5 // Her ipucu -5 puan
    return Math.max(0, basePoints - penalty)
  })

  // Reset
  const reset = () => {
    currentMovie.value = null
    options.value = []
    hints.value = []
    revealedHints.value = 0
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    isLoading.value = false
  }

  return {
    currentMovie: readonly(currentMovie),
    options: readonly(options),
    hints: readonly(hints),
    revealedHints: readonly(revealedHints),
    isRevealed: readonly(isRevealed),
    isAnswered: readonly(isAnswered),
    selectedAnswer: readonly(selectedAnswer),
    isCorrect: readonly(isCorrect),
    isLoading: readonly(isLoading),
    error: readonly(error),
    getHintBonus,
    getPosterUrl,
    startNewRound,
    revealHint,
    checkAnswer,
    reset
  }
}
