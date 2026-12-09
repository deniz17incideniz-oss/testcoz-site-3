const replacements = [
  [3,
    '“Çizimlerimizi yağmurda ıslanmasın diye dosyaya koyduk.”\nBu cümlede dosyaya koyma işinin amacı hangisidir?',
    ['Çizimlerin yağmurdan korunması','Yağmurun başlaması','Çizimlerin tamamlanması','Dosyanın kurutulması'],0,
    'Dosyaya koyma işi yapılmıştır. “Islanmasın diye” ifadesi bu işle neyin amaçlandığını söyler: çizimleri yağmurdan korumak.'],
  [5,
    '“Kitapları rafına yerleştirirsen masada çalışacak yer açılır.”\nBu cümlede masada yer açılması neye bağlanmıştır?',
    ['Yeni bir masa alınmasına','Kitapların yeniden okunmasına','Kitapların rafa yerleştirilmesine','Rafın yerinin değiştirilmesine'],2,
    '“Yerleştirirsen” sözcüğündeki “-se” eki bir koşul bildirir. Masada yer açılması, kitapların rafa konmasına bağlanmıştır.'],
  [7,
    '“Pazar sabahı Eylül, salondaki kutuları acele etmeden taşıdı.”\nBu cümlede aşağıdaki sorulardan hangisinin cevabı yoktur?',
    ['Ne zaman taşıdı?','Neyi taşıdı?','Nasıl taşıdı?','Nereye taşıdı?'],3,
    'Pazar sabahı zamanı, salondaki kutular taşınan şeyi, acele etmeden taşıma biçimini anlatıyor. “Salondaki” kutuların bulunduğu yeri gösterir; kutuların nereye taşındığı söylenmez.'],
  [8,
    '“Melis, sergiye götürmek için yaptığı resmi tamamladı.”\nYüklemi sona getirmeden, cümlenin yargısını ve amacını koruyan seçenek hangisidir?',
    ['Tamamladı Melis, sergiye götürmek için yaptığı resmi.','Melis sergiye götürmek için yeni bir resme başladı.','Melis, sergide gördüğü resmi tamamladı.','Sergiye götürmedi Melis, tamamladığı resmi.'],0,
    'Birinci seçenekte “tamamladı” başa alınmış ama tamamlanan resim ve sergiye götürme amacı değişmemiştir. Diğer seçenekler işe, resme ya da sergiye ilişkin bilgiyi değiştirir.'],
  [9,
    '“Resim sergisine yetişmek istedim. Otobüsü kaçırdım.”\nBu iki cümleyi, istekle karşılaşılan engel arasındaki karşıtlığı koruyarak birleştiren seçenek hangisidir?',
    ['Sergiye yetişmek istediğim için otobüsü kaçırdım.','Sergiye yetişmek istedim, sonra otobüse bindim.','Sergiye yetişmek istedim ama otobüsü kaçırdım.','Sergiye yetişmek istemedim çünkü otobüsü kaçırdım.'],2,
    '“Ama” sözcüğü bir istek ile onun önündeki engeli birbirine bağlar. Diğer seçenekler, nedeni değiştiriyor, kişinin otobüse bindiğini söylüyor ya da aslında sergiye gitmek istemediğini belirtiyor.'],
  [10,
    '“Üşüyünce pencereyi kapattım.”\nAşağıdaki cümlelerden hangisi bu cümledeki nedeni değiştirir ama yapılan işi değiştirmez?',
    ['Üşüyünce battaniyeye sarıldım.','Pencereyi kapattıktan sonra üşüdüm.','Dışarıdan gürültü geldiği için pencereyi kapattım.','Üşüdüğüm için pencereyi kapattım.'],2,
    'Yapılan iş “pencereyi kapatmak”tır. Gürültüden dolayı pencereyi kapatma bu işi korur fakat üşümek yerine farklı bir neden gösterir.'],
];

export function repairSentencesHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-turkce-cumle-bilgisi-zor-test-2');
  const target = n => {
    const id = 'T2-G4-TÜRK-CÜMLEB-' + String(n).padStart(2, '0');
    const current = test?.questions[n - 1];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Sentence revision target changed: ' + id);
    }
    return current;
  };
  for (const [n, question, choices, correctAnswer, explanation] of replacements) {
    const current = target(n);
    const before = structuredClone(current);
    Object.assign(current, { question, choices, correctAnswer, explanation });
    changes.push({ id: current.id, reasons: ['sentence_topic_alignment_and_clarity'], before, after: structuredClone(current) });
  }
  const comparison = target(4);
  const before = structuredClone(comparison);
  comparison.explanation = 'İlk üç cümlede “gibi” sözcüğüyle bir benzetme kurulmuştur: melekler, kar ve buz örnek gösterilmiştir. “Kitap çok sürükleyiciydi” cümlesinde ise kitap başka bir şeye benzetilmemiştir.';
  changes.push({ id: comparison.id, reasons: ['explanation_matches_negative_question'], before, after: structuredClone(comparison) });
}
