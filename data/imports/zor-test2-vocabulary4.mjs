const revisions = [
  [1,
    '“Ağır” sözcüğü hangi cümlede bir şeyin ağırlığını değil, kırıcı ve incitici olduğunu anlatır?',
    ['Öfkelenince arkadaşına ağır sözler söyledi.','İşçiler ağır kutuları sırayla depoya taşıdı.','Dolu sepet boş sepetten daha ağırdı.','Mutfaktaki ağır masayı iki kişi kaldırdı.'],0,
    '“Ağır sözler” bir tartıyla ölçülemez. Burada “ağır”, sözlerin karşıdaki kişiyi incitecek kadar sert olduğunu anlatır.'],
  [2,
    '“Hücre” sözcüğü hangi cümlede fen bilimlerine ait bir terim olarak kullanılmıştır?',
    ['Tablodaki boş hücreye bir sayı yazdım.','Mikroskopla soğan zarındaki hücreleri gördük.','Bulmacanın ilk hücresine bir harf yazdık.','Müzedeki eski hapishane hücresini gezdik.'],1,
    'Soğan zarındaki hücreler canlının yapı birimleridir. Tabloda ve bulmacada “hücre” bir kutuyu, hapishanede ise küçük bir odayı anlatır.'],
  [3,
    '“Gemiler kıyıyı görünce karaya yaklaştı.” cümlesindeki “kara” ile eş sesli olan “kara” hangi cümlede kullanılmıştır?',
    ['Fırtınadan önce kıyıya çıkan balıkçılar karada bekledi.','Deniz kaplumbağası yumurtalarını bırakmak için karaya çıktı.','Kara mürekkeple çizilen çizgiler sayfada hemen belli oldu.','Yüzücüler yarışın sonunda karaya döndü.'],2,
    'Örnek cümlede ve diğer seçeneklerde “kara”, denizin karşıtı olan toprak parçasıdır. “Kara mürekkep”te ise “siyah” demektir. Yazılışları aynı, anlamları birbirinden farklıdır.'],
  [5,
    'Aslı, Defne’nin sürprizini saklamaya söz verdi ama daha ilk teneffüste arkadaşlarına anlattı.\nAslı’nın bu davranışını hangi deyim anlatır?',
    ['Ağzı kulaklarına varmak','Ağzını bıçak açmamak','Ağzında bakla ıslanmamak','Ağzından bal damlamak'],2,
    '“Ağzında bakla ıslanmamak” sır saklayamamak demektir. Aslı daha ilk teneffüste sırrı paylaşmıştır; hiç konuşmadığını anlatan “ağzını bıçak açmamak” bu duruma uymaz.'],
  [7,
    '“Sonbaharın soğuk nefesi yüzüme çarptı.” cümlesi aşağıdakilerden hangisiyle aynı durumu mecaz kullanmadan anlatır?',
    ['Soğuk sonbahar rüzgârı yüzüme vurdu.','Sonbaharda ağaçların yaprakları döküldü.','Rüzgâr kesilince yüzüm ısındı.','Sonbaharda nefesim soğuk havada buhar oldu.'],0,
    'Sonbahar bir canlı gibi nefes almaz. “Soğuk nefes” burada sonbahar rüzgârını anlatır. Birinci seçenek aynı durumu mevsime canlı özelliği vermeden söyler.'],
  [8,
    '“Kesmek” hangi cümlede “biriyle görüşmeye son vermek” anlamında kullanılmıştır?',
    ['Tartışmadan sonra eski arkadaşıyla görüşmeyi kesti.','Rüzgâr aniden esmeyi kesti.','Annem pastayı eşit dilimlere kesti.','Yolumuzu kesen adam bize adres sordu.'],0,
    'Birinci cümlede biten şey iki kişinin görüşmesidir. Rüzgârın kesilmesi esintinin durması, pastayı kesmek bölmek, yol kesmek ise geçişi engellemek anlamına gelir.'],
  [10,
    'Kedi, kitap, kıta ve kutu sözcüklerini Türk alfabesine göre sözlük sırasına koyduğunda üçüncü sözcük hangisi olur?',
    ['Kedi','Kıta','Kutu','Kitap'],3,
    'İlk harfleri “k” olduğu için ikinci harfleri karşılaştırırız. Türk alfabesinde bunlar e, ı, i, u sırasındadır. Bu yüzden sıra “kedi, kıta, kitap, kutu” olur.'],
];

export function repairVocabularyHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-turkce-soz-varligi-zor-test-2');
  for (const [n, question, choices, correctAnswer, explanation] of revisions) {
    const id = 'T2-G4-TÜRK-SÖZVAR-' + String(n).padStart(2,'0');
    const current = test?.questions[n - 1];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Vocabulary revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current,{question, choices, correctAnswer, explanation});
    changes.push({id, reasons:['vocabulary_meaning_in_context_and_explanation'], before, after:structuredClone(current)});
  }
}
