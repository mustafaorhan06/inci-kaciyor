// Otelin bütün bilgileri bu dosyada. İkili metinler [Türkçe, English] sırasındadır.
const OTEL = {
  ad: 'Kekik Koyu Otel',
  saatDilimi: 'Europe/Istanbul',
  telefon: '+90 252 555 01 10',
  wifi: { ag: 'KekikKoyu-Misafir', sifre: 'denizkekik48' },

  // Odalar: her katta 16 oda. 01-08 A Blok, 09-16 B Blok.
  katlar: [1, 2, 3],
  bloklar: { A: { x: 28, y: 124 }, B: { x: 308, y: 124 } },

  // Haritadaki yerler. d: kapının bağlandığı yol noktası, x/y: etiketin yeri.
  yerler: {
    lobi:     { ad: ['Lobi', 'Lobby'],                   d: 'lobi',     x: 200, y: 62,  not: ['Resepsiyon 24 saat açık', 'Reception open 24 hours'] },
    havuz:    { ad: ['Havuz', 'Pool'],                   d: 'havuz',    x: 200, y: 196, not: ['08.00–20.00', '08:00–20:00'] },
    restoran: { ad: ['Restoran', 'Restaurant'],          d: 'restoran', x: 151, y: 328, not: ['Kahvaltı 07.30–10.30, akşam 19.00–21.30', 'Breakfast 07:30–10:30, dinner 19:00–21:30'] },
    sahne:    { ad: ['Sahne', 'Stage'],                  d: 'sahne',    x: 246, y: 330, not: ['Akşam etkinlikleri burada', 'Evening events are held here'] },
    cocuk:    { ad: ['Çocuk', 'Kids'],                   d: 'cocuk',    x: 60,  y: 315, not: ['10.00–18.00, 4–12 yaş', '10:00–18:00, ages 4–12'] },
    spa:      { ad: ['Spa', 'Spa'],                      d: 'spa',      x: 340, y: 315, not: ['09.00–21.00, masaj randevuyla', '09:00–21:00, massage by appointment'] },
    bar:      { ad: ['Bar', 'Bar'],                      d: 'bar',      x: 70,  y: 412, not: ['10.00–00.00', '10:00–00:00'] },
    plaj:     { ad: ['Plaj', 'Beach'],                   d: 'plaj',     x: 200, y: 428, not: ['Havlu plaj görevlisinde', 'Towels from the beach attendant'] },
    iskele:   { ad: ['İskele', 'Pier'],                  d: 'iskele',   x: 300, y: 512, not: ['Tekne turları buradan kalkar', 'Boat trips leave from here'] },
  },

  // Yürüyüş yolları: noktalar ve aralarındaki bağlantılar. 1 birim = 0,4 metre.
  metre: 0.4,
  noktalar: {
    lobi: [200, 90], kuzey: [200, 110], bati1: [112, 110], dogu1: [288, 110],
    A: [60, 110], B: [340, 110], havuz: [200, 142],
    bati2: [112, 275], dogu2: [288, 275], orta: [200, 275], yemek: [200, 325],
    restoran: [186, 325], sahne: [218, 325], cocuk: [94, 302], spa: [306, 302],
    guney: [200, 388], bar: [70, 388], plaj: [200, 412], iskele1: [300, 388], iskele: [300, 490],
  },
  yollar: [
    ['lobi', 'kuzey'], ['kuzey', 'bati1'], ['kuzey', 'dogu1'], ['bati1', 'A'], ['dogu1', 'B'], ['kuzey', 'havuz'],
    ['bati1', 'bati2'], ['dogu1', 'dogu2'], ['bati2', 'orta'], ['dogu2', 'orta'], ['orta', 'yemek'],
    ['yemek', 'restoran'], ['yemek', 'sahne'], ['bati2', 'cocuk'], ['dogu2', 'spa'], ['yemek', 'guney'],
    ['guney', 'bar'], ['guney', 'plaj'], ['guney', 'iskele1'], ['iskele1', 'iskele'],
  ],

  // Haftalık program. g: günler (0 pazar, 1 pazartesi ... 6 cumartesi)
  etkinlikler: [
    { g: [1, 3, 5],       s: '08:00', b: '08:45', yer: 'iskele',   ad: ['Gün doğarken yoga', 'Morning yoga'],            not: ['Mat verilir', 'Mats provided'] },
    { g: [2, 4, 6],       s: '08:00', b: '08:45', yer: 'plaj',     ad: ['Sahil yürüyüşü', 'Beach walk'],                 not: ['Rehber eşliğinde', 'With a guide'] },
    { g: [0,1,2,3,4,5,6], s: '10:30', b: '11:30', yer: 'cocuk',    ad: ['Boyama atölyesi', 'Painting workshop'],         not: ['4–12 yaş', 'Ages 4–12'] },
    { g: [0,1,2,3,4,5,6], s: '11:30', b: '12:15', yer: 'havuz',    ad: ['Su jimnastiği', 'Water aerobics'],              not: ['Herkese açık', 'Open to everyone'] },
    { g: [2, 5, 0],       s: '14:00', b: '17:00', yer: 'iskele',   ad: ['Koylar tekne turu', 'Boat trip to the bays'],   not: ['Kayıt resepsiyonda, 24 kişi', 'Sign up at reception, 24 places'] },
    { g: [1, 4],          s: '15:00', b: '16:30', yer: 'restoran', ad: ['Ege otları mutfağı', 'Aegean herb cooking'],    not: ['Kayıt resepsiyonda, 12 kişi', 'Sign up at reception, 12 places'] },
    { g: [3, 6],          s: '16:00', b: '17:00', yer: 'plaj',     ad: ['Plaj voleybolu', 'Beach volleyball'],           not: ['Takımlar sahada kurulur', 'Teams are formed on the spot'] },
    { g: [0,1,2,3,4,5,6], s: '18:30', b: '19:30', yer: 'bar',      ad: ['Gün batımı müziği', 'Sunset music'],            not: ['Akustik', 'Acoustic'] },
    { g: [1, 3, 5, 0],    s: '21:30', b: '23:00', yer: 'sahne',    ad: ['Açık hava sineması', 'Open-air cinema'],        not: ['Türkçe altyazılı', 'Turkish subtitles'] },
    { g: [2, 4, 6],       s: '21:30', b: '23:30', yer: 'sahne',    ad: ['Canlı müzik', 'Live music'],                    not: ['Ege ve Akdeniz ezgileri', 'Aegean and Mediterranean songs'] },
  ],

  bilgiler: [
    [['Kahvaltı', 'Breakfast'], ['07.30–10.30', '07:30–10:30']],
    [['Akşam yemeği', 'Dinner'], ['19.00–21.30', '19:00–21:30']],
    [['Odadan çıkış', 'Check-out'], ['12.00', '12:00']],
  ],

  // Odadaki telefondan aranan numaralar
  dahili: [
    [['Resepsiyon', 'Reception'], '0'],
    [['Oda servisi', 'Room service'], '5'],
    [['Kat hizmetleri', 'Housekeeping'], '6'],
    [['Teknik servis', 'Maintenance'], '7'],
    [['Spa', 'Spa'], '8'],
    [['Acil durum', 'Emergency'], '112'],
  ],

  // Otel rehberi: [başlık, açıklama]
  rehber: [
    [['Çamaşır ve ütü', 'Laundry and ironing'], ['Çamaşırları dolaptaki torbaya koyun, formu doldurun ve 6’yı arayın. 10.00’dan önce verilenler aynı gün 19.00’da odanıza gelir. Fiyat listesi torbanın içindedir.', 'Put your laundry in the bag in the wardrobe, fill in the form and dial 6. Items handed in before 10:00 are returned to your room at 19:00 the same day. The price list is inside the bag.']],
    [['Oda temizliği ve havlu', 'Cleaning and towels'], ['Odalar 09.00–15.00 arasında temizlenir. Değişmesini istediğiniz havluları yere bırakın. Ek havlu veya yastık için 6’yı arayın.', 'Rooms are cleaned between 09:00 and 15:00. Leave towels you want changed on the floor. For extra towels or pillows, dial 6.']],
    [['Klima', 'Air conditioning'], ['Klima oda kartı yuvadayken çalışır, balkon kapısı açılınca durur. Çalışmazsa 7’yi arayın.', 'The air conditioning runs while your key card is in the slot and stops when the balcony door is open. If it does not work, dial 7.']],
    [['Kasa', 'Safe'], ['Kasa dolabın içindedir. Kapağı açıkken 4 haneli şifrenizi girip kilit tuşuna basın. Şifreyi unutursanız 0’ı arayın.', 'The safe is in the wardrobe. With the door open, enter a 4-digit code and press lock. If you forget the code, dial 0.']],
    [['Minibar', 'Minibar'], ['Su ücretsizdir ve her gün yenilenir. Diğer ürünler oda hesabınıza yazılır.', 'Water is free and refilled daily. Other items are charged to your room.']],
    [['Plaj havlusu', 'Beach towels'], ['Havlunuzu plaj görevlisinden oda numaranızla alın, akşam aynı yere bırakın.', 'Collect a towel from the beach attendant with your room number and return it there in the evening.']],
    [['Geç çıkış ve bavul', 'Late check-out and luggage'], ['Geç çıkış için bir gün önceden resepsiyona sorun. Çıkıştan sonra bavulunuzu lobide ücretsiz bırakabilirsiniz.', 'Ask reception a day ahead about late check-out. After check-out you can leave your luggage in the lobby free of charge.']],
    [['Transfer ve taksi', 'Transfers and taxis'], ['Havalimanı transferini en az 12 saat önceden resepsiyona bildirin. Taksi için 0’ı arayın.', 'Book airport transfers at reception at least 12 hours ahead. For a taxi, dial 0.']],
  ],
};

// Kart kodunu (ör. "304" veya "havuz") bir konuma çevirir; tanımıyorsa null döner.
function konumBul(kod) {
  if (Object.hasOwn(OTEL.yerler, kod)) return { kod, yer: OTEL.yerler[kod] };
  const m = /^(\d)(\d\d)$/.exec(kod);
  if (!m || !OTEL.katlar.includes(+m[1]) || +m[2] < 1 || +m[2] > 16) return null;
  const no = +m[2], blok = no <= 8 ? 'A' : 'B', i = (no - 1) % 8, b = OTEL.bloklar[blok];
  return { kod, oda: kod, kat: +m[1], blok, i, x: b.x + (i % 2 ? 48 : 16), y: b.y + 20 + (i >> 1) * 33 };
}
function tumKartlar() {
  const odalar = OTEL.katlar.flatMap(k => Array.from({ length: 16 }, (_, i) => String(k * 100 + i + 1)));
  return [...odalar, ...Object.keys(OTEL.yerler)];
}
function wifiMetni({ ag, sifre }) {
  const k = s => s.replace(/([\\;,":])/g, '\\$1');
  return `WIFI:T:WPA;S:${k(ag)};P:${k(sifre)};;`;
}
function qrSvg(metin) {
  const q = qrcode(0, 'M'); q.addData(metin); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  return `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="QR" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#08313a" d="${d}"/></svg>`;
}
