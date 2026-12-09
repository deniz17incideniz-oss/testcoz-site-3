// Original editorial replacements for off-topic geometry and duplicated length questions.
const geometry = [
  ['Ayşe dikdörtgen bir kartın çevresini kalemle kâğıda çiziyor. Kartı çevirip yeniden çizdiğinde hangi özellik aynı kalır?', ['Uzun kenarın kâğıttaki yönü', 'Şeklin kenar ve köşe sayısı', 'Kartın kâğıt üzerindeki yeri'], 'Kartı çevirmek uzun kenarın yönünü değiştirebilir. Çizilen iki dikdörtgenin de dört kenarı ve dört köşesi vardır.'],
  ['Bir küpün bir yüzü ve yuvarlak bir kapağın düz yüzü kâğıda çiziliyor. Hangi iki şekil oluşur?', ['Kare ve çember', 'Kare ve üçgen', 'Dikdörtgen ve üçgen'], 'Küpün bir yüzünde dört eş kenar vardır ve çizilen şekil karedir. Yuvarlak kapağın çevresinden çember çizilir.'],
  ['Bir kutunun kapağı kare, ön yüzü uzun bir dikdörtgendir. Hangisi her iki düz yüzde de vardır?', ['Dört eş uzunlukta kenar', 'Dört köşe', 'Bir eğri kenar'], 'Karede ve dikdörtgende dört köşe vardır. Dikdörtgenin uzun kenarları kısa kenarlarından farklı uzunluktadır.'],
  ['Zeynep bir şekil çiziyor. Şeklin üç köşesi var ve iki kenarı aynı uzunlukta. Çizdiği şekil hangisidir?', ['Üçgen', 'Kare', 'Çember'], 'Üçgenin üç kenarı ve üç köşesi vardır. Kenarlarının ikisi eşit olsa da üç köşeli olduğu için kare olamaz.'],
  ['Mert kare bir kâğıdı bir köşesinden karşı köşesine doğru düz kesiyor. Hangi iki parça oluşur?', ['İki dikdörtgen', 'Bir kare ve bir üçgen', 'İki üçgen'], 'Kesim çizgisi, karenin karşılıklı iki köşesini birleştirir. Bu çizgi ve karenin iki kenarı her parçada üçgenin üç kenarını oluşturur.'],
  ['Ece dikdörtgen bir kâğıdı iki kısa kenarı üst üste gelecek şekilde katlıyor. Kat çizgisi kâğıdın iki uzun kenarına değiyor. Kat izinden keserse ne elde eder?', ['Bir dikdörtgen ve bir üçgen', 'Aynı boyda iki dört köşeli parça', 'Her biri üç köşeli iki parça'], 'Kısa kenarlar üst üste gelince kat çizgisi iki uzun kenarı ortadan böler. Oluşan iki parça aynı boydadır ve her birinin dört köşesi vardır.'],
  ['Bir pulun çevresi çiziliyor. Çizgide köşe yok ve merkezden çevreye olan uzaklık her yönde aynı. Çizilen şekil hangisidir?', ['Çember', 'Üçgen', 'Kare'], 'Çemberin köşesi yoktur. Merkezinden çember üzerindeki her noktaya olan uzaklık aynıdır.'],
  ['Elif bir kare ile bir eşkenar üçgeni, aynı uzunluktaki birer kenarı tam çakışacak biçimde yan yana koyuyor. Ortak kenar içeride kalıyor. Dış sınırda kaç kenar sayar?', ['7', '6', '5'], 'Karenin dört, üçgenin üç kenarı vardır. Birer kenar birleşme yerinde içeride kaldığı için dış sınırda 3 + 2 = 5 kenar sayılır.'],
  ['Öğretmen bir şekli tarif ediyor: Dört köşesi var, karşılıklı kenarları eşit ve bir kenarı komşu kenarından daha uzun. Hangi şekli tarif ediyor?', ['Kare', 'Üçgen', 'Dikdörtgen'], 'Dikdörtgenin karşılıklı kenarları eşittir. Bir kenarı komşusundan uzunsa dört kenarın eşit olması gereken kareye uymaz.'],
  ['Deniz bir karenin karşılıklı iki kenarının orta noktalarını birleştiriyor ve bu çizgiden kesiyor. Parçalar için hangisi doğrudur?', ['İki parça da üçgendir.', 'Bir parça diğerinden büyüktür.', 'İki parça da dikdörtgendir.'], 'Kesim ortadan ve karenin iki kenarına paralel geçer. Oluşan iki eş parçada karşılıklı kenarlar eşittir ve dört köşe vardır.'],
];

const length = new Map([
  [0, ['Bir sergide aynı duvara yan yana 3 pano asılacak. Her pano 65 cm genişliğinde ve komşu panolar arasında 120 mm boşluk olacak. İlk panonun sol kenarından son panonun sağ kenarına kadar kaç santimetre gerekir?', ['207', '231', '2190', '219'], '120 mm = 12 cm. Üç pano 3 × 65 = 195 cm yer kaplar. Aralarında iki boşluk vardır: 195 + 2 × 12 = 219 cm.']],
  [5, ['3 m uzunluğundaki bir masa kenarına önce 125 cm, sonra 980 mm koruyucu şerit takılıyor. Şeritler birbirine değiyor ama üst üste binmiyor. Kenarın örtülmeyen kısmı kaç santimetredir?', ['77', '223', '23', '175'], '3 m = 300 cm ve 980 mm = 98 cm. Şeritler toplam 125 + 98 = 223 cm örter. Kalan kısım 300 − 223 = 77 cm’dir.']],
]);

export function repairGeometryAndLength(bank, changes) {
  const edits = [
    ['2-sinif-matematik-nesnelerin-geometrisi-1-zor-test-2', 'T2-G2-MATE-NESNEL', geometry.entries(), 'geometry_topic_alignment'],
    ['4-sinif-matematik-uzunluk-olcme-zor-test-2', 'T2-G4-MATE-UZUNLU', length, 'cross_test_duplicate_replacement'],
  ];
  for (const [slug, prefix, rows, reason] of edits) {
    const test = bank.find((item) => item.slug === slug);
    for (const [index, [question, choices, explanation]] of rows) {
      const item = test?.questions[index];
      const expectedId = prefix + '-' + String(index + 1).padStart(2, '0');
      if (!item || item.id !== expectedId || choices.length !== item.choices.length || item.image || item.visual) {
        throw new Error('Geometry/length repair target changed: ' + expectedId);
      }
      const before = structuredClone(item);
      Object.assign(item, { question, choices, explanation });
      changes.push({ id: item.id, reasons: [reason], before, after: structuredClone(item) });
    }
  }
}
