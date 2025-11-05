import type { Pokemon } from '~/types/game'

/**
 * Pokemon oyunu için özel logic
 */
export const usePokemonGame = () => {
  const currentPokemon = ref<Pokemon | null>(null)
  const options = ref<string[]>([])
  const isRevealed = ref(false)
  const isAnswered = ref(false)
  const selectedAnswer = ref<string | null>(null)
  const isCorrect = ref<boolean | null>(null)
  const isLoading = ref(false)

  // Pokemon API'den rastgele pokemon getir
  const fetchRandomPokemon = async (): Promise<Pokemon> => {
    const randomId = Math.floor(Math.random() * 150) + 1 // İlk 150 pokemon
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
    const data = await response.json()
    
    return {
      id: data.id,
      name: data.name,
      image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default
    }
  }

  // Yeni round başlat
  const startNewRound = async () => {
    isLoading.value = true
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null

    try {
      // 4 farklı pokemon getir (1 doğru, 3 yanlış)
      const pokemonPromises = Array.from({ length: 4 }, () => fetchRandomPokemon())
      const pokemons = await Promise.all(pokemonPromises)
      
      // İlki doğru cevap olsun
      if (pokemons[0]) {
        currentPokemon.value = pokemons[0]
      }
      
      // İsimleri al ve karıştır
      options.value = pokemons
        .map(p => p.name)
        .sort(() => Math.random() - 0.5)

    } catch (error) {
      console.error('Pokemon yüklenirken hata:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // Cevabı kontrol et
  const checkAnswer = (answer: string) => {
    if (isAnswered.value || !currentPokemon.value) return

    selectedAnswer.value = answer
    isAnswered.value = true
    isRevealed.value = true
    isCorrect.value = answer === currentPokemon.value.name

    return isCorrect.value
  }

  // İsmi formatla (ilk harf büyük)
  const formatName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  // Reset
  const reset = () => {
    currentPokemon.value = null
    options.value = []
    isRevealed.value = false
    isAnswered.value = false
    selectedAnswer.value = null
    isCorrect.value = null
    isLoading.value = false
  }

  return {
    currentPokemon: readonly(currentPokemon),
    options: readonly(options),
    isRevealed: readonly(isRevealed),
    isAnswered: readonly(isAnswered),
    selectedAnswer: readonly(selectedAnswer),
    isCorrect: readonly(isCorrect),
    isLoading: readonly(isLoading),
    startNewRound,
    checkAnswer,
    formatName,
    reset
  }
}
