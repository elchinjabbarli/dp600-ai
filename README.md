# DP-600 AI Asistan 🎓📷

Telefon kamerasından Microsoft DP-600 (Fabric Analytics Engineer Associate) sınav sorusunu okuyup
**Gemini AI Vision** ile anında doğru cevap + Türkçe açıklama gösteren uygulama.

> 🔑 **API anahtarı repoda yoktur** — anahtarı uygulamadaki **Ayarlar** sekmesinden kendi cihazında girersin
> (aistudio.google.com → Get API key). Anahtarlar sadece senin tarayıcının localStorage'ında saklanır,
> hiçbir yere gönderilmez.

## Nasıl çalışır
0. İlk kurulum: **Ayarlar** → anahtar kutusuna API anahtarlarını gir (her satıra bir tane, 4-5 Gmail hesabı) → **Kaydet**.
1. Çekilen fotoğraf doğrudan Gemini'ye gönderilir — model görüntüyü kendisi okur
   (ayrı OCR yok), soruyu anlar ve cevaplar. En güçlü çalışan model otomatik seçilir.
2. AI'nin okuduğu soru, gömülü **50 soruluk doğrulanmış bankayla** karşılaştırılır;
   bankada varsa banka cevabı esas alınır.
3. Yazılı sorularda önce bankaya bakılır — eşleşme varsa anında ve internetsiz cevaplar, yoksa AI'a gider.

## Özellikler
- 📷 **Kamera**: soruyu çerçeveleye al, büyük düğmeye bas → 2-5 saniyede cevap (harf + Türkçe açıklama + güven %)
- 🔴 **Canlı Okuma modu**: kamerayı açık tut, düğmeye basmaya gerek yok — uygulama soruyu kendisi fark eder,
  cevabı **harf olarak kameranın üzerine** yazar; soru değişince otomatik yeniden araştırır (Wake Lock ile ekran açık kalır)
- 🧠 **Yerel Gemma 4 E2B**: model cihazına bir kez indirilir (~2,2 GB, Wi-Fi ile) ve tamamen telefonda çalışır —
  **internet, anahtar, kota gerekmez, limitsizdir**. Gemini anahtarı bitince otomatik devralır.
  Uygulama açılırken model cihazdaysa otomatik başlar (yeniden indirme istemez).
  iPhone 17 / iOS 26+ (WebGPU) ve güncel Android Chrome destekli.
- 🔎 **OCR + banka**: canlı modda soru önce cihazda okunur (tesseract.js, aynı-origin vendor dosyaları)
  ve 50 soruluk doğrulanmış bankayla karşılaştırılır — bankada varsa **hiç API harcamadan** anında cevap.
  OCR metni ayrıca yerel Gemma'ya da gönderilir (fotoğraf yerine) — daha az bellek, daha hızlı cevap
- 🔦 Fener, 🖼️ galeriden fotoğraf, 💬 yazarak sorma
- 📚 50 soruluk doğrulanmış banka (arama + gerekçeler; internetsiz çalışır)
- 🔑 **Çoklu anahtar**: 4-5 Gmail hesabının API anahtarını gir — kredisi/kotası biten otomatik atlanır, sıradakine geçilir
- 🪜 **Otomatik model kaskadı** (Aralık 2026 güncel): en güçlü modelle başlar
  (Gemini 3.1 Pro → 3.8 Flash → 3.6 Flash → 3 Flash → 3.5 Flash-Lite), çalışmayınca bir altına iner;
  son başarılı kombinasyon hatırlanır. Yerel Gemma hazır olduğunda API tükendiğinde her zaman ona düşer.
- ⚙️ Ayarlar: **Anahtarları Test Et**, model seçimi, yerel Gemma yönetimi (indir / sil)
- 📲 PWA: ana ekrana eklenebilir, tam ekran uygulama gibi açılır

## Model kaskadı neden güncellendi? (9 Aralık 2026)
- `gemini-3-pro-preview` 9 Mart 2026'da kalıcı olarak kaldırıldı → 404 veriyordu.
- `gemini-2.5-pro` / `gemini-2.5-flash` 1 Aralık 2026'dan itibaren API'de otomatik olarak
  yeni modellere yönlendiriliyor (3.8 Flash / 3.5 Flash-Lite) — fatura yeni modele göre.
- Gemini 3+ modellerde `temperature` parametresi kaldırıldı ve düşünme tokenleri
  `maxOutputTokens` bütçesinden harcanıyor; cevap `thought: true` parçalarında dönebiliyor.
  Uygulama bu üçüne de uyum sağladı (bütçe 32768, `thinkingLevel: low`, thought-parça filtresi).

## "Krediler tükendi" (402) hatası alırsan
En kalıcı çözüm: **Ayarlar → Yerel Gemma → İndir** — model cihazına iner, bir daha asla kredi/kota harcamazsın.
Ya da: `ai.studio/projects` → Billing bölümünden ön ödeme kredisi yükle.
Flash sınıfı modeller çok ucuz — bir soru ≈ 0,1 kuruş.
Alternatif: Her Gmail hesabınla ayrı anahtar alıp hepsini Ayarlar'a gir — kaskad otomatik geçer.

## Dosyalar
- `index.html` — uygulama (banka gömülü, tek dosya)
- `bank.json` — soru bankası (toplayıcı çıktısıyla güncellenir)
- `sw.js` — çevrimdışı cache (PWA)
- `vendor/` — OCR motoru (tesseract.js worker + wasm + İngilizce dil verisi; aynı-origin servis edilir)
- `extension/` — Chrome eklentisi (Learn sayfasını DOM'dan tarar; tamamen çevrimdışı çalışır)

## Kurulum (kendi hesabına)
1. Bu repoyu fork'la veya dosyaları kendi hesabına kopyala.
2. Settings → Pages → **Deploy from a branch** → `main` / root seç.
3. Site `https://<kullanici-adi>.github.io/<repo-adi>/` adresinde canlıya çıkar.
4. Telefonda siteyi aç → Ayarlar → kendi Gemini API anahtarlarını gir → Kaydet. Hazır.

## Bankayı büyütme
`dp600_soru_toplayici.js` tarayıcı konsolunda çalıştırılır (Learn deneme sınavında), soruları toplar;
çıktı JSON bankayla birleştirilir ve uygulama yeniden derlenir.

> Not: Eğitim / kişisel çalışma amaçlıdır.
