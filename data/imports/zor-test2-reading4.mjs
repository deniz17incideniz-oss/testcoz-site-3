const replacements = [
  [3,
    'I. Bu karşılaştırmayı yapabilmek için ikisini de aynı pencerenin önüne koydu.\nII. Selin, ışığın fasulye fidelerini nasıl etkilediğini merak etti.\nIII. Bir hafta boyunca iki fidenin boyunu ölçüp sonuçları defterine yazdı.\nIV. Bunun için biri şeffaf, diğeri ışık geçirmeyen iki kutuya birer fide yerleştirdi.\nBu cümleler anlamlı bir paragraf oluşturacak biçimde sıralandığında doğru sıra hangisidir?',
    ['I - IV - II - III','II - I - IV - III','IV - I - III - II','II - IV - I - III'],3,
    'II, Selin’in neyi merak ettiğini tanıtır. IV, karşılaştıracağı iki kutuyu anlatır. I’deki “ikisini” sözcüğü bu kutulara gönderme yapar. III, hazırlığın ardından yapılan ölçümü verir. Sıra II - IV - I - III’tür.'],
  [4,
    '“Yarın sergide ilk kez resmimi anlatacağım ama biraz çekiniyorum,” dedi Ilgın. Deniz, “İstersen önce bana anlat, seni dinlerim,” diye karşılık verdi. Ilgın bu sıcak tekliften sonra derin bir nefes aldı ve resmini açtı.\nMetinde “sıcak” sözcüğü nasıl bir anlamda kullanılmıştır?',
    ['İlginç ve beklenmedik','İçten ve destekleyici','Aceleyle yapılmış','Yeni hazırlanmış'],1,
    'Deniz, Ilgın’ı yargılamadan dinlemeyi öneriyor. “Sıcak” burada bir sıcaklığı değil, bu içten ve destekleyici tavrı anlatıyor.'],
  [5,
    'Efe ve ablası, çantanın bir türlü açılmayan fermuarını çekiştiriyordu. Küçük kardeşleri “Önce sıkışan kumaşı geri itin,” dedi. Kumaşı geri çekince fermuar kolayca açıldı.\nBu olayın ana düşüncesi hangisidir?',
    ['Zor işler her zaman daha çok güç kullanmayı gerektirir.','Eşyaları sağlam tutmanın en iyi yolu onları az kullanmaktır.','Bir problemi çözmek için ilk akla gelen yöntemden vazgeçilmemelidir.','Bir sorunda küçük bir ayrıntıyı fark etmek çözümü kolaylaştırabilir.'],3,
    'Fermuarı çekiştirmek sorunu çözmüyor. Kardeş, fermuarın kendisinden önce araya sıkışan kumaşa bakıyor. Küçük bir ayrıntıyı fark edince çözüm kolaylaşıyor.'],
  [7,
    '“Yağmur kesildiğinde bisikletine binen Aylin, çamurlu kestirmeye dönmedi. Bugün yolu uzatmak pahasına kuru kaldırımda ilerledi ve okula ayakkabıları temiz ulaştı.”\nBu metinde “yolu uzatmak pahasına” sözü Aylin’in hangi seçimini anlatıyor?',
    ['Kestirmede ilerlemek için daha fazla zaman harcamasını','Bisiklet sürmek yerine okula yürümeyi göze almasını','Daha çabuk varmak için ayakkabısının kirlenmesini kabul etmesini','Çamurdan uzak kalmak için daha uzun bir yoldan gitmeyi kabul etmesini'],3,
    'Aylin kısa yolu kullanmayarak çamurdan kaçınıyor. “Pahasına” sözü, ayakkabılarını temiz tutmak için daha uzun yoldan gitmeyi kabul ettiğini gösteriyor.'],
  [8,
    'Mert, arkadaşına ödünç vereceği kitabı okulda ıslanmasın diye bir poşete koydu. Mina okulda Mert’i bulamadı. Öğretmen masasındaki poşete sarılı kitabın üzerinde “Bugün seni göremezsem bunu öğretmen masasına bırakacağım,” notunu gördü.\nBu metne göre Mert kitapla ilgili hangi iki durumu önceden düşünmüştür?',
    ['Mina’nın kitabı beğenmemesini ve öğretmenin kitabı istemesini','Kitabın rafta unutulmasını ve Mina’nın kitabı geri getirmemesini','Kitabın ıslanmasını ve Mina’yla karşılaşamamasını','Mina’nın notu kaybetmesini ve poşetin yırtılmasını'],2,
    'Poşet, Mert’in kitabın ıslanabileceğini düşündüğünü gösterir. Notta yazan “bugün seni göremezsem” sözü, Mina’yla karşılaşamayabileceğini de hesaba kattığını gösterir.'],
  [9,
    'İlk duyuru: “Cuma günkü kitap takası saat 14.00’te okul bahçesinde başlayacak. Katılmak isteyenler en fazla iki kitap getirebilir.”\nYeni duyuru: “Yağmur beklendiği için cuma günkü kitap takası bahçe yerine kütüphanede yapılacak. Saat ve kitap sınırı değişmedi.”\nİki duyuruyu birlikte okuyan bir öğrenci ne yapmalıdır?',
    ['Cuma günü saat 14.00’te bahçeye en fazla iki kitapla gelmelidir.','Cuma günü saat 14.00’te kütüphaneye üç kitapla gelmelidir.','Cuma günü saat 14.00’te kütüphaneye en fazla iki kitapla gelmelidir.','Yağmur durduğunda yeni bir saatin duyurulmasını beklemelidir.'],2,
    'İkinci duyuru yalnızca yeri değiştiriyor: artık bahçe değil kütüphane. İlk duyurudaki cuma günü, 14.00 saati ve en fazla iki kitap sınırı geçerli.']
];

export function repairReadingHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-turkce-okuma-anlama-zor-test-2');
  for (const [number, question, choices, correctAnswer, explanation] of replacements) {
    const current = test?.questions[number - 1];
    const id = 'T2-G4-TÜRK-OKUMAA-' + String(number).padStart(2, '0');
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Reading revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current, { question, choices, correctAnswer, explanation });
    changes.push({ id, reasons: ['evidence_based_reading_comprehension'], before, after: structuredClone(current) });
  }
}
