const replacements = [
  [1,
    'Bir feribot 00.25’te limana yanaştı. Yolculuk, mola vermeden 1 saat 50 dakika sürdü. Feribot ne zaman yola çıktı?',
    'Bir önceki gün 22.35’te',
    ['Bir önceki gün 22.25’te','Bir önceki gün 23.35’te','Aynı gün 02.15’te'],
    '00.25’ten 25 dakika geri gidince gece yarısına geliriz. 1 saat 50 dakikadan 1 saat 25 dakika kalır. Gece yarısından 1 saat 25 dakika geri gidince önceki gün 22.35 olur.'],
  [2,
    'Bir okuma yarışması 27 Şubat 2025 günü başladı. Başlangıçtan tam 10 gün sonra sonuçlar açıklandı. Şubatın 28 gün çektiği biliniyor. Sonuçlar hangi tarihte açıklandı?',
    '9 Mart 2025',
    ['8 Mart 2025','10 Mart 2025','11 Mart 2025'],
    '27 Şubat’tan 1 Mart’a 2 gün geçer. 10 − 2 = 8 gün daha ilerleyince 9 Mart’a ulaşılır. Başlangıç günü, üzerinden bir gün geçmiş gibi sayılmaz.'],
  [3,
    'Bir gösteride arka arkaya 2 dakika 45 saniyelik, 1 dakika 38 saniyelik ve 50 saniyelik üç video oynatıldı. Videolar arasında bekleme olmadı. Üç video toplam ne kadar sürdü?',
    '5 dakika 13 saniye',
    ['4 dakika 13 saniye','5 dakika 3 saniye','6 dakika 13 saniye'],
    'Saniyeleri toplayalım: 45 + 38 + 50 = 133 saniye, yani 2 dakika 13 saniye. Videolarda yazılı 2 + 1 = 3 dakikayı da ekleyince 5 dakika 13 saniye olur.'],
  [6,
    'Saat 08.50’de başlayan bir atölyede iki etkinlik yapıldı. İlk etkinlik 35 dakika, ara 15 dakika sürdü. Atölye 10.30’da bitti. İkinci etkinlik kaç dakika sürdü?',
    '50 dakika',
    ['45 dakika','60 dakika','65 dakika'],
    '08.50’den 10.30’a 100 dakika geçer. Bu süreden ilk etkinliğin 35 ve aranın 15 dakikasını çıkarınca 100 − 35 − 15 = 50 dakika kalır.'],
  [7,
    'Kasaba otobüsü 09.10’dan başlayarak her 25 dakikada bir kalkıyor. Ece durağa 10.07’de geliyor. Bir sonraki otobüsü kaç dakika bekler?',
    '18 dakika',
    ['7 dakika','15 dakika','25 dakika'],
    'Kalkış saatleri 09.10, 09.35, 10.00 ve 10.25’tir. Ece 10.00’daki otobüsü kaçırır. 10.07’den 10.25’e 18 dakika kalmıştır.'],
  [8,
    'Bir müzede tadilat 15 Eylül 2022’de başladı. Müze tam 2 yıl 5 ay sonra açıldı. Açılış hangi tarihte oldu?',
    '15 Şubat 2025',
    ['15 Ocak 2025','15 Şubat 2024','15 Mart 2025'],
    '15 Eylül 2022’den 2 yıl sonrası 15 Eylül 2024’tür. Ekim, kasım, aralık, ocak ve şubat olmak üzere 5 ay ilerlersek 15 Şubat 2025’e geliriz.'],
  [9,
    'Öğleden önce bir duvar saatinin kısa kolu 10 ile 11 arasında, uzun kolu 7’nin üzerindedir. Bu saat gerçek zamandan 20 dakika ileridedir. Gerçek saat kaçtır?',
    '10.15',
    ['09.55','10.35','10.55'],
    'Uzun kolun 7’yi göstermesi 7 × 5 = 35 dakika demektir. Kısa kol 10’u geçtiği için gösterilen saat 10.35’tir. Saat 20 dakika ileri olduğundan gerçek saat 10.15’tir.'],
];

export function repairTimeHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-matematik-zaman-olcme-zor-test-2');
  for (const [number, question, answer, distractors, explanation] of replacements) {
    const current = test?.questions[number - 1];
    const id = 'T2-G4-MATE-BÖLME-' + String(number).padStart(2, '0');
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Time revision target changed: ' + id);
    }
    const before = structuredClone(current);
    const choices = distractors.slice();
    choices.splice(current.correctAnswer, 0, answer);
    Object.assign(current, { question, choices, explanation });
    changes.push({ id, reasons: ['distinct_hard_time_measurement_practice'], before, after: structuredClone(current) });
  }
}
