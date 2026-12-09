# DP-600 Mini AI

Telefon kamerasindan Microsoft DP-600 (Fabric Analytics Engineer Associate) sorusunu okuyup aninda dogru cevabi
gosteren mini "AI" uygulamasi. Tek dosyalik HTML + gomulu soru bankasi; OCR tarayici icinde (Tesseract.js) calisir.

## Kullanim (telefon)
1. Siteyi telefondan ac: https://elchinjabbarli.github.io/dp600-ai/
2. Kamera izni ver.
3. Soruyu cerceveye al - otomatik okur ve cevabi buyuk kartla gosterir.
4. Ana ekrana eklemek icin: Android Chrome > menu > "Uygulamayi yukle" - iPhone Safari > Paylas > "Ana Ekrana Ekle".

Ozellikler:
- OTOMATIK mod: kamera acikken kendiliginden okur ve cevaplar (titresimle bildirir)
- YEREL AI MOTORU: Qwen2.5 modeli (WebGPU/WebLLM) cihazin icinde calisir - bankada olmayan
  sorulari da yanitlar, bir kez indirilir, sonra cevrimdisi calisir (~400 MB / ~1.1 GB)
- FENER: karanlik ortam icin
- RESIM: ekran goruntusu / fotograf uzerinden okuma
- YAZ: elle yazip sorma (masaustunde de calisir)
- BANKA: 50 soruluk calisma listesi (dokununca cevabi gorunur)

## Nasil calisir
- OCR: Tesseract.js (CDN'den ilk acilista iner)
- Eslestirme: IDF agirlikli token + trigram icerik skoru - sayfa duzeni fark etmez, gurultulu okumaya dayanikli
- AI: WebLLM (https://webllm.mlc.ai) - Qwen2.5 0.5B/1.5B modeli tarayicida calisir; bankadan en benzer
  3 soru ornek verilerek (RAG) cevap uretir. Banka eslesmesi her zaman onceliklidir.
- Banka: `bank.json` (uygulama acilista otomatik ceker; yoksa gomulu bankayi kullanir)

## Bankayi buyutme
Su an 50 soru var. Microsoft Learn deneme sinavindan toplanan JSON'lar merge edilip `bank.json`
guncellenir; uygulama acilista otomatik alir (BANKA > yenile dugmesi).

## Dosyalar
- `index.html` - uygulama (banka gomulu)
- `bank.json` - soru bankasi
- `extension/` - Chrome eklentisi (Learn sayfasini DOM'dan tarar, OCR gerekmez)

> Not: Egitim / kisisel calisma amaclidir.
