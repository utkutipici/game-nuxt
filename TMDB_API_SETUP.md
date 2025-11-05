# 🎬 TMDB API Kurulumu

Film Tahmin oyunu için **The Movie Database (TMDB)** API'sini kullanıyoruz. API anahtarı almak ücretsizdir!

## 📋 Adım Adım Kurulum

### 1️⃣ TMDB Hesabı Oluştur
1. [TMDB'ye git](https://www.themoviedb.org/signup)
2. Ücretsiz hesap oluştur (email ile kayıt ol)
3. Email adresini doğrula

### 2️⃣ API Anahtarı Al
1. Hesaba giriş yap
2. [API Ayarları sayfasına git](https://www.themoviedb.org/settings/api)
3. "Request an API Key" butonuna tıkla
4. **Developer** seçeneğini seç
5. Formu doldur:
   - **Application Name**: Oyun Merkezi
   - **Application URL**: http://localhost:3000
   - **Application Summary**: Film tahmin oyunu için kullanılacak
6. Kullanım şartlarını kabul et
7. API Key'ini kopyala (v3 API Key)

### 3️⃣ API Anahtarını Projeye Ekle

**Dosya**: `app/composables/useMovieGame.ts`

```typescript
// 19. satırı bul ve API_KEY değerini değiştir:
const API_KEY = 'BURAYA_API_KEYINI_YAPISTIR'
```

**Örnek**:
```typescript
const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6' // Kendi API key'in
```

### 4️⃣ Test Et
1. Development server'ı yeniden başlat:
   ```bash
   npm run dev
   ```
2. Film Tahmin oyununa git: http://localhost:3000/games/movie
3. Film seçenekleri artık görünecek! 🎉

## ⚠️ Önemli Notlar

- ✅ API tamamen **ÜCRETSİZ**
- ✅ Günde **1000 istek** limiti var (oyun için fazlasıyla yeterli)
- ✅ Kayıt için kredi kartı **GEREKMİYOR**
- ⚠️ API anahtarını **GitHub'a yükleme** (güvenlik riski)
- 💡 Production'da environment variable kullan (`.env` dosyası)

## 🔒 Güvenlik (Production İçin)

Production'a çıkarken API key'i environment variable olarak kullan:

1. `.env` dosyası oluştur:
   ```env
   NUXT_PUBLIC_TMDB_API_KEY=your_api_key_here
   ```

2. `useMovieGame.ts` dosyasında:
   ```typescript
   const API_KEY = useRuntimeConfig().public.tmdbApiKey
   ```

3. `nuxt.config.ts` dosyasına ekle:
   ```typescript
   export default defineNuxtConfig({
     runtimeConfig: {
       public: {
         tmdbApiKey: process.env.NUXT_PUBLIC_TMDB_API_KEY
       }
     }
   })
   ```

## 📚 Dokümantasyon

- [TMDB API Docs](https://developers.themoviedb.org/3)
- [TMDB API Terms](https://www.themoviedb.org/documentation/api/terms-of-use)

## 🆘 Sorun mu Yaşıyorsun?

**401 Hatası**: API anahtarı geçersiz veya yanlış
- ✅ API key'i doğru kopyaladığından emin ol
- ✅ Boşluk veya özel karakter olmadığını kontrol et

**Filmler gelmiyor**: 
- ✅ İnternet bağlantını kontrol et
- ✅ API limitini aşmamış olduğundan emin ol (günde 1000 istek)

**Diğer sorunlar**:
- Developer Console'u aç (F12) ve hata mesajlarını kontrol et
