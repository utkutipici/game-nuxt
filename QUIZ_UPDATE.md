# 🎮 Quiz Oyunu Eklendi!

## ✨ Yeni Özellikler

### 🧠 Bilgi Yarışması Oyunu
İkinci oyunumuz başarıyla eklendi! OpenTriviaDB API'sini kullanarak gerçek bilgi yarışması soruları ile oynanabilen tam özellikli bir quiz oyunu.

## 🎯 Quiz Oyunu Özellikleri

### ✅ Temel Özellikler
- **30 Saniyelik Timer**: Her soru için geri sayım
- **Zorluk Seviyeleri**: Kolay, Orta, Zor
- **Dinamik Puanlama**:
  - Kolay: 10 puan
  - Orta: 20 puan
  - Zor: 30 puan
- **Zaman Bonusu**: Hızlı cevap verene ekstra puan
- **Seri Sistemi**: Ardışık doğru cevaplar için bonus
- **Kategori Gösterimi**: Her sorunun kategorisi görünür
- **Canlı İstatistikler**: Anlık başarı oranı

### 🎨 UI Componentleri
1. **QuizGame.vue** - Ana oyun container'ı
2. **QuizTimer.vue** - Circular progress timer
3. **QuizQuestion.vue** - Soru gösterimi
4. **QuizAnswers.vue** - Cevap seçenekleri
5. **QuizStats.vue** - Gelişmiş istatistik paneli

### 🔧 Teknik Detaylar

#### Composable: `useQuizGame()`
```typescript
const {
  currentQuestion,
  allAnswers,
  isAnswered,
  timeLeft,
  getQuestionText,
  getDifficultyPoints,
  getTimeBonus,
  startNewRound,
  checkAnswer
} = useQuizGame()
```

#### Özellikler:
- ✅ HTML entities decode (API'den gelen özel karakterler)
- ✅ Otomatik cevap karıştırma
- ✅ Timer yönetimi (cleanup ile)
- ✅ Zaman dolunca otomatik yanlış işaretleme
- ✅ Reactive state management
- ✅ TypeScript tip güvenliği

## 📁 Eklenen Dosyalar

```
app/
├── types/game.ts                     # ✅ Quiz tipleri eklendi
├── composables/
│   └── useQuizGame.ts               # ✅ Quiz logic
└── components/games/quiz/
    ├── QuizGame.vue                 # ✅ Ana component
    ├── QuizTimer.vue                # ✅ Timer
    ├── QuizQuestion.vue             # ✅ Soru gösterimi
    ├── QuizAnswers.vue              # ✅ Cevap butonları
    └── QuizStats.vue                # ✅ İstatistikler
└── pages/games/
    └── quiz.vue                     # ✅ Quiz sayfası
```

## 🎮 Modüler Mimari Başarısı

Her iki oyun da **tamamen bağımsız** çalışıyor:

### Pokemon Oyunu
```
components/games/pokemon/
├── PokemonGame.vue
├── PokemonImage.vue
├── PokemonOptions.vue
└── PokemonStats.vue
```

### Quiz Oyunu
```
components/games/quiz/
├── QuizGame.vue
├── QuizTimer.vue
├── QuizQuestion.vue
├── QuizAnswers.vue
└── QuizStats.vue
```

### Paylaşılan Kaynaklar
```
components/ui/         → Button & Card (her iki oyun kullanıyor)
composables/useGame.ts → Ortak skor sistemi
types/game.ts          → Merkezi tip tanımlamaları
```

## 🚀 Üçüncü Oyun İçin Hazır Şablon

Yeni bir oyun eklemek için:

```bash
# 1. Type tanımla (types/game.ts)
export interface YourGameData { }

# 2. Composable oluştur
app/composables/useYourGame.ts

# 3. Component'ler
app/components/games/yourgame/
  ├── YourGame.vue
  └── ...

# 4. Sayfa oluştur
app/pages/games/yourgame.vue

# 5. Ana sayfaya ekle (index.vue)
{
  id: 'yourgame',
  title: 'Your Game',
  route: '/games/yourgame',
  ...
}
```

## 📊 Mevcut Durum

✅ **2 Oyun Aktif**
- Pokemon Tahmin (PokeAPI)
- Bilgi Yarışması (OpenTriviaDB)

✅ **Modüler Yapı**
- Bağımsız component'ler
- Reusable composables
- TypeScript desteği

✅ **UI Kütüphanesi**
- Button component
- Card component
- Responsive tasarım

## 🎯 Sonraki Oyun Önerileri

### 🃏 Kart Oyunu (Deck of Cards API)
- Hafıza kartları
- Sıralama oyunu
- 21 / Blackjack

### 🎲 Sayı Tahmin Oyunu
- API gerektirmez
- 1-100 arası tahmin
- Minimum deneme sayısı

### 🎨 Renk Tahmin Oyunu
- Hex kod tahmini
- RGB değerleri
- Renk karıştırma

### 🌍 Coğrafya Oyunu (REST Countries API)
- Bayrak tahmini
- Başkent soruları
- Nüfus tahminleri

## 💡 İyileştirme Fikirleri

- [ ] LocalStorage ile puan kaydetme
- [ ] Liderlik tablosu
- [ ] Ses efektleri
- [ ] Dark mode
- [ ] Sosyal paylaşım
- [ ] Çoklu dil desteği
- [ ] Oyun içi başarılar (achievements)

---

**Son Güncelleme**: Quiz oyunu eklendi (2. oyun)  
**Teknolojiler**: Nuxt 3, Vue 3, TypeScript, Tailwind 4  
**API'ler**: PokeAPI, OpenTriviaDB
