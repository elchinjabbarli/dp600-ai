# DP-600 AI Asistan 🎓📷

Telefon kamerasından Microsoft DP-600 (Fabric Analytics Engineer Associate) sınav sorusunu okuyup
**Gemini AI Vision** ile anında doğru cevap + Türkçe açıklama gösteren uygulama.

**Canlı:** https://elchinjabbarli.github.io/dp600-ai/

## Nasıl çalışır
0. İlk kurulum: **Ayarlar** → anahtar kutusuna API anahtarlarını gir (her satıra bir tane, 4-5 Gmail hesabı) → **Kaydet**.
1. Çekilen fotoğraf doğrudan Gemini'ye gönderilir — model görüntüyü kendisi okur
   (ayrı OCR yok), soruyu anlar ve cevaplar. En güçlü çalışan model otomatik seçilir.
2. AI'nin okuduğu soru, gömülü **50 soruluk doğrulanmış bankayla** karşılaştırılır;
   bankada varsa banka cevabı esas alınır.
3. Yazılı sorularda önce bankaya bakılır — eşleşme varsa anında ve internetsiz cevaplar, yoksa AI'a gider.

## Özellikler
- 📷 **Kamera**: soruyu çerçeveleye al, büyük düğmeye bas → 2-5 saniyede cevap (harf + Türkçe açıklama + güven %)
- 🔦 Fener, 🖼️ galeriden fotoğraf, 💬 yazarak sorma
- 📚 50 soruluk doğrulanmış banka (arama + gerekçeler; internetsiz çalışır)
- 🔑 **Çoklu anahtar**: 4-5 Gmail hesabının API anahtarını gir — kredisi/kotası biten otomatik atlanır, sıradakine geçilir
- 🪜 **Otomatik model kaskadı**: en güçlü modelle başlar (Gemini 3 Pro → 2.5 Pro → 2.5 Flash → Flash-Lite), çalışmayınca bir altına iner; son başarılı kombinasyon hatırlanır
- ⚙️ Ayarlar: **Anahtarları Test Et** (her anahtarın durumunu ve en güçlü erişilebilir modelini gösterir), model seçimi
- 📲 PWA: ana ekrana eklenebilir, tam ekran uygulama gibi açılır

## "Krediler tükendi" (402) hatası alırsan
`ai.studio/projects` → Billing bölümünden ön ödeme kredisi yükle.
Gemini 2.5 Flash çok ucuz: ~0,30 $/milyon token — bir soru ≈ 0,1 kuruş.
Alternatif: Her Gmail hesabınla ayrı anahtar alıp hepsini Ayarlar'a gir — kaskad otomatik geçer.

## Dosyalar
- `index.html` — uygulama (banka gömülü, tek dosya)
- `bank.json` — soru bankası (toplayıcı çıktısıyla güncellenir)
- `sw.js` — çevrimdışı cache (PWA)
- `extension/` — Chrome eklentisi (Learn sayfasını DOM'dan tarar)

## Bankayı büyütme
`dp600_soru_toplayici.js` tarayıcı konsolunda çalıştırılır (Learn deneme sınavında), soruları toplar;
çıktı JSON bankayla birleştirilir ve uygulama yeniden derlenir.

> Not: Eğitim / kişisel çalışma amaçlıdır.
