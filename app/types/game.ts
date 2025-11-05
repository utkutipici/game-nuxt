// Oyun tipleri
export interface GameInfo {
  id: string
  title: string
  description: string
  icon: string
  color: string
  route: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
}

export interface GameStats {
  score: number
  correct: number
  wrong: number
  total: number
  streak: number
}

export interface Pokemon {
  id: number
  name: string
  image: string
}

export interface GameState {
  isPlaying: boolean
  isLoading: boolean
  currentRound: number
  maxRounds?: number
}

// Quiz oyunu tipleri
export interface QuizQuestion {
  question: string
  correct_answer: string
  incorrect_answers: string[]
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  type: 'multiple' | 'boolean'
}

export interface QuizAnswer {
  text: string
  isCorrect: boolean
}

// Film oyunu tipleri
export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export interface MovieHint {
  type: 'genre' | 'year' | 'rating'
  text: string
  revealed: boolean
}

// Bayrak oyunu tipleri
export interface Country {
  name: string
  nativeName: string | any
  flag: string
  capital: string
  population: number
  region: string
  subregion: string
}

// Hedef Vurma oyunu tipleri
export interface Target {
  id: number
  x: number
  y: number
  isActive: boolean
  isHit: boolean
  emoji: string
  points: number
}

export interface WhackGameStats {
  score: number
  hits: number
  misses: number
  accuracy: number
  combo: number
  maxCombo: number
  timeLeft: number
}

// 2048 Game Types
export interface Tile {
  id: number
  value: number
  row: number
  col: number
  isNew: boolean
  isMerged: boolean
}

export interface Game2048Stats {
  score: number
  bestScore: number
  moves: number
}

// Agar.io Game Types
export interface Cell {
  id: number
  x: number
  y: number
  radius: number
  color: string
  name: string
  isPlayer: boolean
  vx?: number
  vy?: number
}

export interface Food {
  id: number
  x: number
  y: number
  color: string
  radius: number
}

export interface AgarStats {
  mass: number
  cells: number
  timeAlive: number
  maxMass: number
  kills: number
}
