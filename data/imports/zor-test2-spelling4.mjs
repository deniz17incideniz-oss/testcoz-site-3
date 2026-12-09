const rows = [
  [
    '“Sergi salonu___ iki resim vardı. Seda___ sergiyi gezdi.”\nBoşlukların ikisi de doğru tamamlandığında cümleler nasıl yazılır?',
    ['Sergi salonun da iki resim vardı. Seda da sergiyi gezdi.','Sergi salonunda iki resim vardı. Seda da sergiyi gezdi.','Sergi salonunda iki resim vardı. Sedada sergiyi gezdi.','Sergi salonun da iki resim vardı. Sedada sergiyi gezdi.'],1,
    '“Salonunda” resimlerin nerede olduğunu anlatır; yer bildiren ek bitişiktir. “Seda da” ise Seda’nın başkaları gibi sergiyi gezdiğini anlatır; bağlaç ayrı yazılır.'
  ],
  [
    '“Sınıfta___ haritayı taşıdık. Duydum___ yarın coğrafya dersi varmış.”\nCümleleri doğru tamamlayan yazım hangisidir?',
    ['sınıfta ki / duydumki','sınıftaki / duydumki','sınıfta ki / duydum ki','sınıftaki / duydum ki'],3,
    '“Sınıftaki” hangi haritadan söz edildiğini belirtir; buradaki -ki ektir. “Duydum ki”deki ki iki yargıyı bağlar ve ayrı yazılır.'
  ],
  [
    '“Kalemlerini topladınmı? Defterinide çantana koydun mu?”\nHangi seçenekte yalnızca yazım yanlışları düzeltilmiştir?',
    ['Kalemlerini topladın mı? Defterini de çantana koydun mu?','Kalemlerini topladınmı? Defterini de çantana koydun mu?','Kalemlerini topladın mı? Defterinide çantana koydun mu?','Kalemlerini topladın mı? Defterini de çantana koydunmu?'],0,
    'Soru eki mı/mu önceki sözcükten ayrı yazılır. “Defterini de” ifadesinde de, defterin öteki eşyalara eklendiğini anlatan ayrı bir bağlaçtır.'
  ],
  [
    'Bir duyuruda hem törenin yapılacağı belirli gün hem okul kulübünün olağan toplanma ayı belirtiliyor. Hangi yazım doğrudur?',
    ['Tören 29 ekim günü. Kulüp her Mayıs ayında toplanır.','Tören 29 ekim günü. Kulüp her mayıs ayında toplanır.','Tören 29 Ekim günü. Kulüp her mayıs ayında toplanır.','Tören 29 Ekim günü. Kulüp her Mayıs ayında toplanır.'],2,
    '“29 Ekim” belirli bir tarihtir; ay adı büyük harfle başlar. “Her mayıs” belirli bir tarih değildir; burada ay adı küçük harfle başlar.'
  ],
  [
    '“Dayım bursa’dan bize türkçe bir kitap gönderdi.”\nBüyük harfler düzeltilince cümle nasıl yazılır?',
    ['Dayım bursa’dan bize Türkçe bir kitap gönderdi.','Dayım Bursa’dan bize Türkçe bir kitap gönderdi.','Dayım Bursa’dan bize türkçe bir kitap gönderdi.','Dayım bursa’dan bize türkçe bir kitap gönderdi.'],1,
    '“Bursa” bir şehir adı, “Türkçe” bir dil adıdır. Şehir ve dil adları büyük harfle başlar.'
  ],
  [
    '“Kutuda (bir kaç) pastel boya vardı ama çantamda (hiç bir) boya yoktu.”\nParantez içindeki sözlerin doğru yazımı sırasıyla hangisidir?',
    ['bir kaç ve hiç bir','birkaç ve hiç bir','bir kaç ve hiçbir','birkaç ve hiçbir'],3,
    '“Birkaç” ve “hiçbir” tek sözcük olarak bitişik yazılır. Bu yüzden her iki örnekte de aradaki boşluk kaldırılır.'
  ],
  [
    '“Gezide herşey yolundaydı. Fotoğrafları birazdan göndereceğim.”\nHangi değişiklik ilk cümleyi düzeltir ve ikinci cümledeki doğru yazımı korur?',
    ['her şey / birazdan','herşey / birazdan','her şey / bir azdan','herşey / bir azdan'],0,
    '“Şey” ayrı yazılır: “her şey”. “Biraz” ise bitişiktir; ek aldığında da “birazdan” biçiminde yazılır.'
  ],
  [
    '“Defteri getirecek misiniz?” sorusunun yazımıyla ilgili hangi açıklama doğrudur?',
    ['Soru eki önceki sözcüğe bitişir: getirecekmişsiniz.','Soru eki ve kişi eki ayrı ayrı yazılır: mi siniz.','Soru eki önceki sözcükten ayrı, kişi eki soru ekine bitişik yazılır.','Soru eki yalnızca cümlenin başında ayrı yazılır.'],2,
    '“Mi” soru eki “getirecek”ten ayrı yazılır. Ardından gelen “-siniz” kişi eki mi’ye bitişir. Bu yüzden doğru biçim “getirecek misiniz?” olur.'
  ],
  [
    'Puanın rakamla, yarışan takım sayısının yazıyla belirtildiği bir haber yazıyorsun. Hangi cümle doğru yazılmıştır?',
    ['Takım 24 puanla oniki takım arasında birinci oldu.','Takım 24 puanla on iki takım arasında birinci oldu.','Takım 2 4 puanla on iki takım arasında birinci oldu.','Takım 24 puanla on-iki takım arasında birinci oldu.'],1,
    'Rakamla yazılan 24’ün basamakları ayrılmaz. Yazıyla gösterilen birden fazla sözcüklü sayı ise ayrı yazılır: “on iki”.'
  ],
  [
    'Editör, “O sabah bende evdeydim.” cümlesini “O sabah ben de evdeydim.” olarak düzeltti. Hangi açıklama bu düzeltmeyi doğru anlatır?',
    ['Yer bildiren iki ek de ayrı yazılmıştır.','Her iki “de” bağlaç olduğu için ayrı yazılmıştır.','İkinci de “ev”den ayrı yazılmalıdır.','İlk de “ben de” sözüne katılma anlamı katar; ikincisi “evde” sözcüğünde yer bildirir.'],3,
    '“Ben de” başkalarına ek olarak beni belirtir; bağlaç ayrı yazılır. “Evdeydim”de -de nerede olduğumu bildirir ve sözcüğe bitişir.'
  ]
];

export function repairSpellingHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-turkce-yazim-kurallari-zor-test-2');
  for (const [i,[question,choices,correctAnswer,explanation]] of rows.entries()) {
    const id = 'T2-G4-TÜRK-YAZIMK-' + String(i+1).padStart(2,'0');
    const current = test?.questions[i];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Spelling revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current,{question,choices,correctAnswer,explanation});
    changes.push({id,reasons:['topic_alignment_spelling_rules'],before,after:structuredClone(current)});
  }
}
