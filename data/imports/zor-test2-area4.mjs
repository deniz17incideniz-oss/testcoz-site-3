const rows = [
  ['8 m × 6 m ölçülerindeki bir bahçenin ortasına 4 m × 2 m ölçülerinde bir havuz yapılıyor. Havuzun kaplamadığı alan kaç metrekaredir?', '40', ['8','44','56'], 'Bahçenin alanı 8 × 6 = 48, havuzun alanı 4 × 2 = 8 metrekaredir. Kalan alan 48 − 8 = 40 metrekaredir.'],
  ['Kenarları 9 m ve 4 m olan bir sebze yatağı genişletiliyor. Uzun kenar değişmeden kısa kenar 2 m artırılırsa alan ne kadar artar?', '18 metrekare', ['8 metrekare','11 metrekare','54 metrekare'], 'Eklenen bölüm 9 m uzunluğunda ve 2 m genişliğinde bir şerittir. Alanı 9 × 2 = 18 metrekaredir.'],
  ['6 sıra ve her sırada 8 eş kareden oluşan bir panoda 15 kare yeşil, 11 kare sarı, kalanlar beyazdır. Kaç beyaz kare vardır?', '22', ['18','26','32'], 'Panoda 6 × 8 = 48 kare vardır. 15 + 11 = 26 kare renklidir. Beyaz karelerin sayısı 48 − 26 = 22’dir.'],
  ['Bir dikdörtgen 6 cm × 8 cm’dir. Onunla aynı alana sahip başka bir dikdörtgenin bir kenarı 4 cm ise diğer kenarı kaç santimetredir?', '12', ['8','10','16'], 'İki dikdörtgenin alanı da 6 × 8 = 48 santimetrekaredir. İkinci dikdörtgenin bilinmeyen kenarı 48 ÷ 4 = 12 santimetredir.'],
  ['12 cm × 10 cm ölçülerindeki kartonun bir köşesinden 4 cm × 6 cm ölçülerinde bir dikdörtgen kesilip çıkarılıyor. Kalan karton, alanları eşit dört etikete ayrılıyor. Her etiket kaç santimetrekaredir?', '24', ['20','26','30'], 'Başlangıçta 12 × 10 = 120 santimetrekare, kesilen parçada 4 × 6 = 24 santimetrekare vardır. Kalan 120 − 24 = 96 santimetrekare dört etikete bölününce her biri 96 ÷ 4 = 24 santimetrekare olur.'],
  ['Bir sahnenin önü 7 m × 3 m, arkası 5 m × 4 m ölçülerindeki örtüşmeyen iki dikdörtgenden oluşuyor. Her 1 metrekare için bir koruyucu mat gerekiyorsa sahnenin tamamı için kaç mat gerekir?', '41', ['19','35','48'], 'Ön bölüm 7 × 3 = 21, arka bölüm 5 × 4 = 20 metrekaredir. Bölümler örtüşmediği için 21 + 20 = 41 mat gerekir.'],
  ['Oyun odasında 5 m × 5 m’lik kare bir alan ve 9 m × 3 m’lik dikdörtgen bir alan var. Hangi alan daha büyüktür ve aradaki fark nedir?', 'Dikdörtgen alan 2 metrekare daha büyüktür.', ['Kare alan 2 metrekare daha büyüktür.','Dikdörtgen alan 4 metrekare daha büyüktür.','İki alan eşittir.'], 'Kare alan 5 × 5 = 25, dikdörtgen alan 9 × 3 = 27 metrekaredir. Dikdörtgen alanın farkı 27 − 25 = 2 metrekaredir.'],
  ['6 × 6 eş kareye bölünmüş bir kâğıdın her kenarındaki dış sıra boyanıyor. Köşedeki kareler yalnızca bir kez boyandığına göre boyasız alan kaç birimkaredir? Her küçük kare 1 birimkaredir.', '16', ['12','20','24'], 'Her yandan dıştaki bir sıra çıkarılınca ortada 4 × 4 kare kalır. Boyasız alan 16 birimkaredir.'],
  ['Bir dikdörtgenin kısa kenarı 3 birim, uzun kenarı 8 birimdir. İki kenar uzunluğu da iki katına çıkarılırsa yeni alan eski alanın kaç katı olur?', '4', ['2','3','8'], 'Eski alan 3 × 8 = 24, yeni alan 6 × 16 = 96 birimkaredir. 96 ÷ 24 = 4. İki kenar da iki katına çıktığında alan dört katına çıkar.'],
  ['Bir sınıfın iki dikdörtgen panosunda kare biçimli eş kâğıtlar kullanılacak. Birinci panoda 5 sıra ve her sırada 7 kâğıt, ikinci panoda 4 sıra ve her sırada 6 kâğıt gerekiyor. Toplam 64 kâğıt varsa iki pano dolduğunda kaç kâğıt artar?', '5', ['4','6','9'], 'Birinci pano için 5 × 7 = 35, ikinci pano için 4 × 6 = 24 kâğıt gerekir. Toplam 59 kâğıt kullanılır, 64 − 59 = 5 kâğıt artar.'],
];

export function repairAreaHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-matematik-alan-olcme-zor-test-2');
  for (const [index,[question, answer, distractors, explanation]] of rows.entries()) {
    const current = test?.questions[index];
    const id = 'T2-G4-MATE-GEOMET-' + String(index + 1).padStart(2, '0');
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Area revision target changed: ' + id);
    }
    const before = structuredClone(current);
    const choices = distractors.slice();
    choices.splice(current.correctAnswer, 0, answer);
    Object.assign(current, { question, choices, explanation });
    changes.push({ id, reasons: ['distinct_area_measurement_practice'], before, after: structuredClone(current) });
  }
}
