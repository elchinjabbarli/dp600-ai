# DP-600 Mini AI

Telefon kamerasindan Microsoft DP-600 (Fabric Analytics Engineer Associate) sorusunu okuyup aninda dogru cevabi
gosteren uygulamasi. Tek dosyalik HTML + gomulu soru bankasi; OCR tarayici icinde (Tesseract.js) calisir.

## Kullanim (telefon)
1. Siteyi telefondan ac: https://elchinjabbarli.github.io/dp600-ai/
2. Kamera izni ver.
3. Soruyu cerceveye al - otomatik okur ve cevabi buyuk kartla gosterir.
4. Ana ekrana eklemek icin: Android Chrome > menu > "Uygulamayi yukle" - iPhone Safari > Paylas > "Ana Ekrana Ekle".

## GERCEK AI — Goren model (onemli!)
Sorulari **gercekten goren** bir AI eklemek icin (en isabetli yol):
1. https://aistudio.google.com adresine gir (Google hesabiyla) > **Get API key** > ucretsiz anahtar olustur.
2. Uygulamada **AI** sekmesi > saglayici: **Google Gemini** > anahtari yapistir > **KAYDET** (istersen TEST ET).
3. Artik bankada olmayan, OCR'in okuyamadigi, bulanik/karisik sorularda bile kamera fotoğrafina
   **bakarak** cozer - cevap + Turkce aciklama verir. Ucretsiz katman gunluk ~1500 istek.

Alternatif saglayicilar: OpenRouter (ucretsiz vision modelleri), Groq, ozel OpenAI-uyumlu sunucu.

## Ozellikler
- OTOMATIK mod: kamera acikken kendiliginden okur ve cevaplar (titresimle bildirir)
- GERCEK AI (GOREN): Gemini ile fotoğraficagi dogrudan okur - OCR gerekmez, "AI GOR" dugmesiyle aninda sor
- YEREL AI MOTORU: Qwen3.5 / Qwen2.5 modelleri (WebGPU/WebLLM) cihazin icinde calisir - internet
  yokken yedek olarak bankada olmayan sorulari da yanitlar (~650 MB - ~2.8 GB, bir kez indirilir)
- FENER: karanlik ortam icin
- RESIM: ekran goruntusu / fotograf uzerinden okuma
- YAZ: elle yazip sorma (masaustunde de calisir)
- BANKA: 50 soruluk calisma listesi (dokununca cevabi gorunur)

## Nasil calisir (oncelik sirasi)
1. OCR: Tesseract.js + bankadaki dogrulanmis sorularla IDF agirlikli eslestirme -> kesin cevap aninda.
2. Bankada yoksa **gercek AI (Gemini)** fotoğrafa bakar ve cozer - bankadan en benzer 3 soruyu baglam (RAG) olarak alir.
3. O da yoksa (cevrimdisi) **yerel Qwen** modeli devreye girer.
4. Banka cevabi her zaman onceliklidir; AI cevaplari etiketiyle gosterilir.

## Bankayi buyutme
Su an 50 soru var. Microsoft Learn deneme sinavindan toplanan JSON'lar merge edilip `bank.json`
guncellenir; uygulama acilista otomatik alir (BANKA > yenile dugmesi).

## Dosyalar
- `index.html` - uygulama (banka gomulu)
- `bank.json` - soru bankasi
- `sw.js` - cevrimdisi cache (PWA)
- `extension/` - Chrome eklentisi (Learn sayfasini DOM'dan tarar, OCR gerekmez)

> Not: Egitim / kisisel calisma amaclidir.
