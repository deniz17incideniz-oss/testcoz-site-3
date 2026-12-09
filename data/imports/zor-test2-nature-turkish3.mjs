const revisions = [
  [2,
    '“Yaşasın( ) Yağmur dindi( )”\nİlk boşluk sevinç sözünü, ikinci boşluk bir haber cümlesini bitirecek. Hangi işaretler sırasıyla gelmelidir?',
    ['Ünlem ve nokta','Nokta ve soru işareti','Virgül ve ünlem'],0,
    '“Yaşasın!” sevinç bildiren bir sözdür ve ünlemle biter. “Yağmur dindi.” ise bir haber verir ve noktayla tamamlanır.'],
  [4,
    'Doğa gezisiyle ilgili hangi cümlede kesme işareti yanlış kullanılmıştır?',
    ['Ece’nin dürbünü çantasında kaldı.','İzmir’e dönerken leylekleri gördük.','Pikniğe Deniz’ler de geldi.'],2,
    'Kişi adına gelen çoğul eki -ler kesmeyle ayrılmaz. Bu nedenle “Denizler” bitişik yazılır. Ece’nin ve İzmir’e sözcüklerindeki ekler ise kesmeyle ayrılır.'],
  [5,
    'Doğa günlüğünü yazarken “kelebek” sözcüğü satıra sığmadı. Hangi seçenekte kısa çizgi doğru yerde kullanılmıştır?',
    ['kel- / ebek','kele- / bek','k- / elebek'],1,
    '“Kelebek” sözcüğünün heceleri “ke-le-bek”tir. “Kele- / bek” yazımı heceyi bölmez. Öbür seçenekler ilk ya da ikinci hecenin ortasından ayırıyor.'],
  [8,
    '“De/da” yazımına dikkat et. Doğa gözlemiyle ilgili hangi cümle doğru yazılmıştır?',
    ['Bahçe de bir serçe gördüm.','Biz de bahçedeki kuşları saydık.','Ece bahçe de çiçekleri suladı.'],1,
    '“Biz de” gözleme bizim de katıldığımızı anlatır; bağlaç ayrı yazılır. Diğer iki cümlede “bahçede” yer bildirir, bu yüzden bitişik yazılmalıdır.'],
  [9,
    'Ali, bültene hem belirli bir gözlem tarihi hem de bahçeyi gezmek için genel bir ay yazacak. Hangisi doğru yazılmıştır?',
    ['Kuş gözlemi 12 nisan günü yapılacak. Bahçe her Mayıs ayında açılır.','Kuş gözlemi 12 Nisan günü yapılacak. Bahçe her mayıs ayında açılır.','Kuş gözlemi 12 Nisan günü yapılacak. Bahçe her Mayıs ayında açılır.'],1,
    '“12 Nisan” belirli bir tarihtir; “Nisan” büyük harfle başlar. “Her mayıs” belirli bir tarih olmadığından ay adı küçük harfle yazılır.'],
];

export function repairNatureTurkishHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '3-sinif-turkce-dogayi-taniyoruz-zor-test-2');
  for (const [n,question,choices,correctAnswer,explanation] of revisions) {
    const id = 'T2-G3-TÜRK-DOĞAYI-' + String(n).padStart(2,'0');
    const current = test?.questions[n-1];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 3) {
      throw new Error('Nature Turkish revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current,{question,choices,correctAnswer,explanation});
    changes.push({id,reasons:['nature_theme_and_verified_language_answer'],before,after:structuredClone(current)});
  }
}
