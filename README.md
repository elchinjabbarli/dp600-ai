# DP-600 AI Asistan 🎓📷

Telefon kamerasından Microsoft DP-600 (Fabric Analytics Engineer Associate) sınav sorusunu okuyup
**Gemini AI Vision** ile anında doğru cevap + Türkçe açıklama gösteren uygulama.

**Canlı:** https://elchinjabbarli.github.io/dp600-ai/

## Nasıl çalışır
1. Çekilen fotoğraf doğrudan **Gemini 2.5 Flash**'a gönderilir — model görüntüyü kendisi okur
   (ayrı OCR yok), soruyu anlar ve cevaplar.
2. AI'nin okuduğu soru, gömülü **50 soruluk doğrulanmış bankayla** karşılaştırılır;
   bankada varsa banka cevabı esas alınır.
3. Yazılı sorularda önce bankaya bakılır — eşleşme varsa anında ve internetsiz cevaplar, yoksa AI'a gider.

## Özellikler
- 📷 **Kamera**: soruyu çerçeveleye al, büyük düğmeye bas → 2-5 saniyede cevap (harf + Türkçe açıklama + güven %)
- 🔦 Fener, 🖼️ galeriden fotoğraf, 💬 yazarak sorma
- 📚 50 soruluk doğrulanmış banka (arama + gerekçeler; internetsiz çalışır)
- ⚙️ Ayarlar: API anahtarı / model değiştirme + **Anahtarı Test Et** düğmesi
- 📲 PWA: ana ekrana eklenebilir, tam ekran uygulama gibi açılır

## "Krediler tükendi" (402) hatası alırsan
`ai.studio/projects` → Billing bölümünden ön ödeme kredisi yükle.
Gemini 2.5 Flash çok ucuz: ~0,30 $/milyon token — bir soru ≈ 0,1 kuruş.
Alternatif: Google AI Studio'dan ücretsiz katmanlı yeni bir anahtar oluşturup Ayarlar'a gir.

## Dosyalar
- `index.html` — uygulama (banka gömülü, tek dosya)
- `bank.json` — soru bankası (toplayıcı çıktısıyla güncellenir)
- `sw.js` — çevrimdışı cache (PWA)
- `extension/` — Chrome eklentisi (Learn sayfasını DOM'dan tarar)

## Bankayı büyütme
`dp600_soru_toplayici.js` tarayıcı konsolunda çalıştırılır (Learn deneme sınavında), soruları toplar;
çıktı JSON bankayla birleştirilir ve uygulama yeniden derlenir.

> Not: Eğitim / kişisel çalışma amaçlıdır.
