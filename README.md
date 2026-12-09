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
- FENER: karanlik ortam icin
- RESIM: ekran goruntusu / fotograf uzerinden okuma
- YAZ: elle yazip sorma (masaustunde de calisir)
- BANKA: 50 soruluk calisma listesi (dokununca cevabi gorunur)

## Nasil calisir
- OCR: Tesseract.js (CDN'den ilk acilista iner)
- Eslestirme: IDF agirlikli token + trigram icerik skoru - sayfa duzeni fark etmez, gurultulu okumaya dayanikli
- Banka: `bank.json` (uygulama acilista otomatik ceker; yoksa gomulu bankayi kullanir)

## Bankayi buyutme
Su an 50 soru var. Microsoft Learn deneme sinavindan toplanan JSON'lar merge edilip `bank.json`
guncellenir; uygulama acilista otomatik alir (BANKA > yenile dugmesi).

## Dosyalar
- `index.html` - uygulama (banka gomulu)
- `bank.json` - soru bankasi
- `extension/` - Chrome eklentisi (Learn sayfasini DOM'dan tarar, OCR gerekmez)

> Not: Egitim / kisisel calisma amaclidir.
