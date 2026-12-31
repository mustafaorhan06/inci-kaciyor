# Otel NFC kartı

- `oda.html`: misafirin telefonunda açılan sayfa. Konum adresin sonundaki koddan gelir: `oda.html#304`, `oda.html#havuz`.
- `index.html`: kart paneli. Kart ve telefon önizlemesi, etiketlere yazılacak adres listesi.
- `veri.js`: otelin bütün bilgileri (Wi-Fi, yerler, yollar, etkinlikler, dahili telefonlar, otel rehberi, saatler). Başka bir otel için bu dosya, harita çizimi için `oda.html` içindeki SVG değişir.
- `qrcode.js`: karekod kütüphanesi (qrcode-generator 1.4.4, MIT lisansı).

Buradaki otel, şifre ve telefonlar örnektir. Sayfa herkese açık olduğundan yalnızca misafir ağının şifresi yazılmalıdır.
