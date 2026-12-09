const replacements = [
  [
    'Bir kütüphanede iki kayıt numarası 306.430 ve 360.403’tür. Bu iki numaradaki 6 rakamının basamak değerleri arasındaki fark kaçtır?',
    '54.000', ['6.000', '60.000', '66.000'],
    '306.430’da 6 binler basamağındadır ve değeri 6.000’dir. 360.403’te 6 on binler basamağındadır ve değeri 60.000’dir. Fark 60.000 − 6.000 = 54.000’dir.'
  ],
  [
    'Hangi sayı 275.000’den büyüktür ve en yakın binliğe yuvarlandığında 275.000 olur?',
    '275.499', ['274.499', '274.500', '275.500'],
    '275.001 ile 275.499 arasındaki sayılar iki koşulu da sağlar. 274.500 de 275.000’e yuvarlanır ama 275.000’den küçüktür. 275.500 ise 276.000’e yuvarlanır.'
  ],
  [
    '0, 0, 4, 5, 8 ve 9 yazılı altı kartın her biri bir kez kullanılıyor. Yazılabilecek 480.000’den büyük en küçük sayı hangisidir?',
    '480.059', ['480.095', '480.509', '485.009'],
    'En küçük uygun başlangıç 480’dir. Sondaki üç basamak için geriye 0, 5 ve 9 kalır. Bunları küçükten büyüğe dizince 480.059 elde edilir.'
  ],
  [
    'Bir sayaç 87.650’den başlıyor ve her adımda 250 artıyor. Bir öğrenci ilk beş değeri 87.650, 87.900, 88.150, 88.450, 88.650 olarak yazdı. Hangi değeri yanlış yazdı?',
    '88.450', ['87.900', '88.150', '88.650'],
    'Üçüncü değer 88.150’dir. Dördüncü değer 88.150 + 250 = 88.400 olmalıydı. Ona bir kez daha 250 eklenince beşinci değer 88.650 olur.'
  ],
  [
    '52A.4B6 sayısında A ile B’nin toplamı 10’dur. A, B’den 4 büyüktür. Bu sayı hangisidir?',
    '527.436', ['523.476', '526.446', '528.426'],
    'A’nın B’den fazla olan 4’ünü toplamdan çıkar: 10 − 4 = 6. Geriye iki eş parça kalır. B = 3 ve A = 7 olduğundan sayı 527.436’dır.'
  ],
  [
    'Bir hedef panosunun sayacı 300.000’e en yakın sayıyı arıyor. Bu dört değerden hangisini seçmelidir?',
    '300.170', ['299.820', '300.205', '299.795'],
    '300.170’in hedefe uzaklığı 170, 299.820’ninki 180’dir. 300.205 ve 299.795 hedefe 205 uzaktadır. En küçük uzaklık 170’tir.'
  ],
  [
    '404.040 sayısındaki üç tane 4 rakamının basamak değerlerini bul. Bunlardan en küçük ikisinin toplamı kaçtır?',
    '4.040', ['440', '40.040', '404.000'],
    '4’lerin basamak değerleri soldan sağa 400.000, 4.000 ve 40’tır. En küçük ikisi 4.000 ve 40 olduğundan toplam 4.040 eder.'
  ],
  [
    'Beş basamaklı bir sayaç 59.999’u gösteriyor. Sayaç bir artınca kaç basamaktaki rakam değişir?',
    '5', ['2', '3', '4'],
    '59.999’dan sonra 60.000 gelir. Dört tane 9 sıfır olur, en soldaki 5 ise 6 olur. Beş basamağın tümündeki rakam değişir.'
  ],
  [
    '386.035 < 386.0□5 < 386.065 eşitsizliğinde □ yerine yazılabilecek en büyük rakam kaçtır?',
    '5', ['3', '4', '6'],
    'Yalnızca onlar basamağı değişiyor. Soldaki koşul için rakam 3’ten büyük, sağdaki koşul için 6’dan küçük olmalı. 4 ve 5 uygundur; en büyük uygun rakam 5’tir.'
  ]
];

export function repairNaturalNumbersHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-matematik-dogal-sayilar-zor-test-2');
  replacements.forEach(([question, answer, distractors, explanation], i) => {
    const current = test?.questions[i];
    const expectedId = 'T2-G4-MATE-ZAMANÖ-' + String(i + 1).padStart(2, '0');
    if (!current || current.id !== expectedId || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Natural Numbers revision target changed: ' + expectedId);
    }
    const before = structuredClone(current);
    const choices = distractors.slice();
    choices.splice(current.correctAnswer, 0, answer);
    Object.assign(current, { question, choices, explanation });
    changes.push({ id: current.id, reasons: ['distinct_hard_natural_numbers_practice'], before, after: structuredClone(current) });
  });
}
