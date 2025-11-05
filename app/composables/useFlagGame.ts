import type { Country } from '~/types/game'

/**
 * Bayrak tahmin oyunu için özel logic
 * REST Countries API kullanıyor (ücretsiz, API key gerektirmez)
 */
export const useFlagGame = () => {
  const currentCountry = ref<Country | null>(null)
  const options = ref<string[]>([])
  const isRevealed = ref(false)
  const isAnswered = ref(false)
  const selectedAnswer = ref<string | null>(null)
  const isCorrect = ref<boolean | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const difficulty = ref<'easy' | 'medium' | 'hard'>('medium')

  // Tüm ülkeleri cache'le
  let cachedCountries: Country[] = []

  // REST Countries API - Tüm ülkeleri getir
  const fetchAllCountries = async (): Promise<Country[]> => {
    if (cachedCountries.length > 0) {
      return cachedCountries
    }

    try {
      const response = await fetch(
        'https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,subregion'
      )
      
      if (!response.ok) {
        throw new Error(`REST Countries API Hatası: ${response.status}`)
      }
      
      const data = await response.json()
      cachedCountries = data.map((country: any) => ({
        name: country.name.common,
        nativeName: country.name.native ? Object.values(country.name.native)[0] : country.name.common,
        flag: country.flags.svg || country.flags.png,
        capital: country.capital?.[0] || 'Bilinmiyor',
        population: country.population,
        region: country.region,
        subregion: country.subregion || 'Bilinmiyor'
      }))
      
      return cachedCountries
    } catch (err) {
      console.error('REST Countries API hatası:', err)
      throw err
    }
  }

  // Zorluk seviyesine göre ülke filtrele
  const filterCountriesByDifficulty = (countries: Country[]): Country[] => {
    switch (difficulty.value) {
      case 'easy':
        // Popüler ve büyük ülkeler (nüfusu 10M+)
        return countries.filter(c => c.population > 10000000)
      
      case 'hard':
        // Küçük ve az bilinen ülkeler (nüfusu 5M-)
        return countries.filter(c => c.population < 5000000)
      
      case 'medium':
      default:
        // Orta seviye - tüm ülkeler
        return countries
    }
  }

  // Zorluk seviyesini değiştir
  const setDifficulty = (level: 'easy' | 'medium' | 'hard') => {
    difficulty.value = level
  }

  // Yeni round başlat
  const startNewRound = async () => {
    isLoading.value = true
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    error.value = null

    try {
      const allCountries = await fetchAllCountries()
      const filteredCountries = filterCountriesByDifficulty(allCountries)
      
      if (filteredCountries.length < 4) {
        throw new Error('Yeterli ülke bulunamadı')
      }

      // Rastgele 4 ülke seç
      const shuffled = [...filteredCountries].sort(() => Math.random() - 0.5)
      const selectedCountries = shuffled.slice(0, 4)
      
      if (!selectedCountries[0]) {
        throw new Error('Ülke seçilemedi')
      }
      
      // İlki doğru cevap
      currentCountry.value = selectedCountries[0]
      
      // Seçenekleri karıştır
      options.value = selectedCountries
        .map(c => c.name)
        .sort(() => Math.random() - 0.5)

    } catch (err) {
      console.error('Ülke yüklenirken hata:', err)
      error.value = err instanceof Error ? err.message : 'Ülke yüklenirken bir hata oluştu'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // Cevabı kontrol et
  const checkAnswer = (answer: string) => {
    if (isAnswered.value || !currentCountry.value) return

    selectedAnswer.value = answer
    isAnswered.value = true
    isRevealed.value = true
    isCorrect.value = answer === currentCountry.value.name

    return isCorrect.value
  }

  // Nüfus formatla (1.5M, 350K gibi)
  const formatPopulation = (population: number): string => {
    if (population >= 1000000) {
      return `${(population / 1000000).toFixed(1)}M`
    }
    if (population >= 1000) {
      return `${(population / 1000).toFixed(0)}K`
    }
    return population.toString()
  }

  // Reset
  const reset = () => {
    currentCountry.value = null
    options.value = []
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    isLoading.value = false
    error.value = null
  }

  return {
    currentCountry: readonly(currentCountry),
    options: readonly(options),
    isRevealed: readonly(isRevealed),
    isAnswered: readonly(isAnswered),
    selectedAnswer: readonly(selectedAnswer),
    isCorrect: readonly(isCorrect),
    isLoading: readonly(isLoading),
    error: readonly(error),
    difficulty: computed(() => difficulty.value),
    setDifficulty,
    startNewRound,
    checkAnswer,
    formatPopulation,
    reset
  }
}
