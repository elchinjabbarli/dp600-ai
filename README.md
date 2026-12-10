# DP-600 AI Asistan 🎓📷

Telefon kamerasından Microsoft DP-600 (Fabric Analytics Engineer Associate) sınav sorusunu okuyup
**ücretsiz modellerin ortak oyu (konsensüs)** ile anında doğru cevabı + Türkçe açıklamayı gösteren uygulama.

> 🔑 **Repoda hiçbir API anahtarı yoktur.** Anahtarları uygulamadaki **Ayarlar** sekmesinden kendi cihazında
> girersin. Anahtarlar yalnızca tarayıcının **localStorage**'ında saklanır, hiçbir yere gönderilmez,
> repoya yazılmaz.
>
> - **Gemini anahtarı:** aistudio.google.com → Get API key (her Gmail hesabı için bir tane)
> - **OpenRouter anahtarı:** openrouter.ai/keys → Create key (ücretsiz modeller için kredi gerekmez)

**Sürüm:** v14 · **Tarih:** 10 Aralık 2026

## Nasıl çalışır
0. İlk kurulum: **Ayarlar** → 3 Gemini + 3 OpenRouter anahtarını yapıştır (her satıra bir tane) → **Kaydet**.
   Anahtar yoksa uygulama çökmez; "anahtar gir" uyarısı verir.
1. Kamera soruyu görünce **kendiliğinden** çeker (düğme yok) ya da soru yazılır. Bankada eşleşen soru
   **önce bankadan** cevaplanır — API harcanmaz.
2. Bankada yoksa soru **aynı anda tüm uygun modellere paralel** gider:
   - seçili tüm ücretsiz OpenRouter modelleri (3 OpenRouter anahtarı arasında rotasyonla),
   - Gemini modelleri (3 Gemini anahtarı arasında rotasyonla).
3. Cevaplar geldikçe sayılır: her cevap harf(ler)e indirilir (tek seçim `A`, çoklu seçim `A, C`).
4. **Hepsi aynıysa** harf kameranın üzerine büyük yazılır ve Türkçe açıklama gösterilir.
   **Aynı değilse** en çok oy alan harf, güven yüzdesi (`8/10 model aynı`), **tartışmalı** etiketi ve
   küçük bir oy tablosu (hangi model ne dedi, hangi model hata verdi) gösterilir.

## Konsensüs kuralları
- Model başına ~20 sn, toplam ~25 sn beklenir. Yavaş model diğerlerini bloklamaz; ilerleme
  `5/12 cevap` gibi gösterilir.
- 429 / kota / 401 alan anahtar o soru için işaretlenir ve atlanır; anahtar rotasyonu yapılır,
  diğerleri devam eder.
- **Çalışmayan model hafızası:** bir model 3 kez cevap veremezse (model hatası, zaman aşımı, okunamayan
  cevap) kapatılır ve bir daha denenmez. Bu liste cihazda saklanır; Ayarlar →
  **🧹 Çalışmayan modelleri sıfırla** ile temizlenir. Anahtar/kota (401/402/429) hataları modeli karalamaz.
- Hiç cevap gelmezse anlaşılır Türkçe hata gösterilir.
- Model listesi çekilemezse uygulama yine çalışır (kayıtlı liste + elle model id).

## Ücretsiz modeller
- **Ücretsiz modelleri yenile** düğmesi `GET https://openrouter.ai/api/v1/models` çağırır ve
  `pricing.prompt == "0" && pricing.completion == "0"` olan ya da id'si `:free` ile biten modelleri listeler.
- Kullanıcının elindeki 12 ücretsiz model otomatik eşlenir: Meta Muse Ember 1.1, Recursive Flint Latest,
  Recursive Flint 1.1, ScaleDown Toolcall, LiquidAI LFM3-1.7B, Particle AI Particle-1,
  NVIDIA Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, Nemotron 3 Ultra, Nemotron 3 Nano Omni,
  Google Gemma 4 26B A4B, Google Gemma 4 31B. Liste çekilemezse bunlar sessizce atlanır (hata vermez).
- Model id'leri sabit değildir: listedeki işaretler ve **elle model id ekleme** kutusu her zaman çalışır.
  Seçim `localStorage`'da saklanır.

## Özellikler
- 📷 **Kamera**: uygulama açılınca kamera ve **otomatik çekim** kendiliğinden açılır — deklanşör düğmesi yoktur,
  elle fotoğraf çekme özelliği kaldırıldı
- 🔴 **Otomatik çekim (varsayılan açık)**: uygulama görüntüyü 0,7 sn'de bir izler; kare değişince (yeni soru)
  hemen kendisi çeker, cevabı **kameranın içine** büyük harf + kısa açıklama olarak yazar
  (tartışmalıysa `tartışmalı · 8/12` notuyla). Aynı soruyu tekrar sormaz; soru değişince yeniden çeker.
  Kameranın altındaki küçük anahtarla kapatılabilir. Wake Lock ile ekran açık kalır
- 🔎 **OCR + banka**: canlı modda soru önce cihazda okunur (tesseract.js, aynı-origin vendor dosyaları)
  ve 50 soruluk doğrulanmış bankayla karşılaştırılır — bankada varsa **hiç API harcamadan** anında cevap
- 🔦 Fener, 🖼️ galeriden fotoğraf, 💬 yazarak sorma
- 📚 50 soruluk doğrulanmış banka (arama + gerekçeler; internetsiz çalışır)
- 🧩 **Çoklu model konsensüsü**: 3 OpenRouter + 3 Gemini anahtarı, ücretsiz model havuzu, oy tablosu
- ⚙️ Ayarlar: **Anahtarları Test Et** (Gemini ve OpenRouter birlikte), model kaskadı, ücretsiz model listesi
- 📲 PWA: ana ekrana eklenebilir, tam ekran uygulama gibi açılır

## Değişiklikler (v14 — 10 Aralık 2026)
- **Elle çekme kaldırıldı**: büyük deklanşör düğmesi ve elle çekim kodu silindi. Fotoğrafı yalnızca
  otomatik mod çeker; kamera görüntüsü artık hiç durdurulmuyor.
- **Çalışmayan model hafızası**: 3 kez üst üste cevap veremeyen model kapatılır ve bir daha denenmez.
  Liste kalıcıdır; Ayarlar'dan sıfırlanabilir.
- **Kamera donma hatası giderildi**: cevap beklerken soru değişince eski işlem "meşgul" bayrağını açık
  bırakıyor, otomatik okuma bir daha çalışmıyordu. Bayrak artık nesle bağlı, 45 sn emniyet zaman aşımı,
  video duraklarsa kendiliğinden devam ediyor ve kaybolan zamanlayıcı yeniden kuruluyor.

## Değişiklikler (v13 — 10 Aralık 2026)
- **Otomatik çekim**: kamera açılınca otomatik mod kendiliğinden açılır. Görüntü 0,7 sn'de bir
  karşılaştırılır; kare değişip sabitlenince fotoğraf **kendiliğinden** çekilir. Büyük düğmeye basmak
  artık gerekmez (düğme isteğe bağlı duruyor).
- **Cevap kameranın içinde**: büyük harf, model sayısı ve kısa açıklama kamera görüntüsünün üzerinde
  gösterilir. Sonuç kartı detay için altta kalır.
- Elle çekimden sonra otomatik mod kendiliğinden devam eder.

## Değişiklikler (v12 — 9 Aralık 2026)
- **Yerel model tamamen kaldırıldı**: cihazda çalışan model, WebGPU motoru, model indirme/silme,
  motor modu ve uçuş kayıtçısı kodları ile arayüzü silindi. Uygulama artık yalnızca API ile çalışır.
  Bu, telefonlarda sekmeyi kapatan çökmelerin kaynağıydı.
- **OpenRouter desteği** eklendi: çok satırlı anahtar kutusu (her satıra bir anahtar), ücretsiz model
  listesi, yenileme, elle model id ekleme.
- **Konsensüs (oylama) akışı** eklendi: paralel istekler, harf oyları, güven yüzdesi, oy tablosu,
  model/anahtar bazında 20 sn zaman aşımı ve 25 sn toplam bekleme.
- Anahtarlar hâlâ repoda değil; sadece localStorage'da.

## Dosyalar
- `index.html` — uygulama (banka gömülü, tek dosya, vanilla JS, build yok)
- `bank.json` — soru bankası
- `sw.js` — çevrimdışı cache (PWA)
- `vendor/` — OCR motoru (tesseract.js worker + wasm + İngilizce dil verisi; aynı-origin servis edilir)
- `extension/` — Chrome eklentisi: aktif sekmedeki sayfayı tarar, 50 soruluk bankayla **çevrimdışı**
  eşleştirir (API ve anahtar kullanmaz; bu yüzden konsensüs akışı yoktur)

## Kurulum (kendi hesabına)
1. Bu repoyu fork'la veya dosyaları kendi hesabına kopyala.
2. Settings → Pages → **Deploy from a branch** → `main` / root seç.
3. Site `https://<kullanici-adi>.github.io/<repo-adi>/` adresinde canlıya çıkar.
4. Telefonda siteyi aç → Ayarlar → 3 Gemini + 3 OpenRouter anahtarını gir → Kaydet →
   **Ücretsiz modelleri yenile** → birkaç modeli işaretle. Hazır.

## Bankayı büyütme
`dp600_soru_toplayici.js` tarayıcı konsolunda çalıştırılır (Learn deneme sınavında), soruları toplar;
çıktı JSON bankayla birleştirilir ve uygulama yeniden derlenir.

> Not: Eğitim / kişisel çalışma amaçlıdır.
