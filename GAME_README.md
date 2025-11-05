# 🎮 Oyun Merkezi - Modüler Oyun Platformu

Tailwind 4 ve Nuxt 3 ile geliştirilmiş modüler oyun platformu. Ücretsiz API'ler kullanarak eğlenceli oyunlar içerir.

## 🚀 Özellikler

- ✅ **Modüler Mimari**: Her oyun bağımsız component yapısında
- ✅ **TypeScript Desteği**: Tam tip güvenliği
- ✅ **Tailwind 4**: Modern CSS framework
- ✅ **Responsive Tasarım**: Mobil uyumlu
- ✅ **Composables**: Yeniden kullanılabilir logic
- ✅ **Kolay Genişletilebilir**: Yeni oyun ekleme çok kolay

## 📁 Proje Yapısı

```
app/
├── components/
│   ├── games/
│   │   ├── GameCard.vue              # Oyun kartları
│   │   └── pokemon/                  # Pokemon oyunu
│   │       ├── PokemonGame.vue       # Ana component
│   │       ├── PokemonImage.vue      # Görsel
│   │       ├── PokemonOptions.vue    # Seçenekler
│   │       └── PokemonStats.vue      # İstatistikler
│   └── ui/
│       ├── Button.vue                # Reusable button
│       └── Card.vue                  # Reusable card
├── composables/
│   ├── useGame.ts                    # Genel oyun state
│   └── usePokemonGame.ts             # Pokemon logic
├── types/
│   └── game.ts                       # TypeScript types
└── pages/
    ├── index.vue                     # Ana sayfa
    └── games/
        └── pokemon.vue               # Pokemon sayfası
```

## 🎯 Mevcut Oyunlar

### ⚡ Pokemon Tahmin Oyunu
- Siluetten Pokemon'u tahmin et
- 4 seçenekli çoktan seçmeli
- Skor sistemi ve istatistikler
- İlk 150 Pokemon (Kanto bölgesi)
- API: [PokeAPI](https://pokeapi.co)

## 🛠️ Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development server'ı başlat
npm run dev

# Production build
npm run build
```

## 🎮 Yeni Oyun Ekleme Rehberi

### 1. Oyun Tipini Tanımla
`app/types/game.ts` dosyasına yeni tip ekle:

```typescript
export interface YourGameData {
  // Oyunun veri yapısı
}
```

### 2. Composable Oluştur
`app/composables/useYourGame.ts`:

```typescript
export const useYourGame = () => {
  // Oyun logic'i buraya
  return {
    // State ve metodlar
  }
}
```

### 3. Component'leri Oluştur
`app/components/games/yourgame/` klasörü oluştur:

- `YourGame.vue` - Ana oyun component'i
- `YourGameBoard.vue` - Oyun alanı
- `YourGameControls.vue` - Kontroller
- vb.

### 4. Sayfa Oluştur
`app/pages/games/yourgame.vue`:

```vue
<template>
  <YourGame />
</template>

<script setup lang="ts">
useHead({
  title: 'Your Game - Oyun Merkezi',
})
</script>
```

### 5. Ana Sayfaya Ekle
`app/pages/index.vue` içindeki `games` array'ine ekle:

```typescript
{
  id: 'yourgame',
  title: 'Your Game',
  description: 'Açıklama',
  icon: '🎯',
  color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  route: '/games/yourgame',
  difficulty: 'medium',
  category: 'Kategori'
}
```

## 🔧 Kullanılan Composables

### `useGame()`
Tüm oyunlar için ortak state yönetimi:

```typescript
const { stats, resetStats, addCorrectAnswer, addWrongAnswer, getAccuracy } = useGame()
```

### `usePokemonGame()`
Pokemon oyunu özel logic:

```typescript
const {
  currentPokemon,
  options,
  startNewRound,
  checkAnswer
} = usePokemonGame()
```

## 🎨 UI Component'leri

### Button Component
```vue
<Button variant="primary" size="lg" @click="handleClick">
  Click Me
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'success' | 'danger' | 'outline'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `fullWidth`: boolean

### Card Component
```vue
<Card padding="lg" shadow hover>
  <!-- Content -->
</Card>
```

**Props:**
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `shadow`: boolean
- `hover`: boolean

## 🌐 Ücretsiz API Önerileri

Yeni oyunlar için kullanabileceğiniz ücretsiz API'ler:

- **[OpenTriviaDB](https://opentdb.com/)** - Quiz sorularıµ
- **[Deck of Cards API](https://deckofcardsapi.com/)** - Kart oyunları
- **[Random User API](https://randomuser.me/)** - Profil tahmin oyunu
- **[JokeAPI](https://jokeapi.dev/)** - Şaka/mizah oyunları
- **[The Cat API](https://thecatapi.com/)** - Kedi oyunları

## 📝 TypeScript Types

### GameInfo
```typescript
interface GameInfo {
  id: string
  title: string
  description: string
  icon: string
  color: string
  route: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
}
```

### GameStats
```typescript
interface GameStats {
  score: number
  correct: number
  wrong: number
  total: number
  streak: number
}
```

## 🎯 Yakında Eklenecekler

- [ ] 🎯 Quiz Oyunu (OpenTriviaDB)
- [ ] 🃏 Kart Oyunu (Deck of Cards API)
- [ ] 🎲 Sayı Tahmin Oyunu
- [ ] 🧩 Kelime Bulmaca
- [ ] 🎨 Renk Tahmin Oyunu
- [ ] 🏆 Liderlik Tablosu
- [ ] 💾 Local Storage ile kayıt
- [ ] 🎵 Ses efektleri

## 📄 Lisans

MIT License - İstediğiniz gibi kullanabilirsiniz!

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-game`)
3. Commit yapın (`git commit -m 'Add amazing game'`)
4. Push yapın (`git push origin feature/amazing-game`)
5. Pull Request açın

## 📧 İletişim

Sorularınız için issue açabilirsiniz!

---

**Geliştirici:** GitHub Copilot  
**Teknolojiler:** Nuxt 3, Vue 3, TypeScript, Tailwind 4
