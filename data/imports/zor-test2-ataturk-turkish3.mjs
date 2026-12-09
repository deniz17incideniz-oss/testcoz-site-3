// Historical dates checked against the TBMM record: https://www.tbmm.gov.tr/kutuphane-tutanaklara-erisim
// and https://www.tbmm.gov.tr/anayasa/yirmi-dort-teskilati-esasiye-kanunu
const rows = [
  [
    '“Öğretmen, öğrencilerin Atatürk’ün hayatıyla ilgili sorularını duyunca sınıfta bir okuma köşesi hazırladı.”\nKöşenin hazırlanmasının nedeni nedir?',
    ['Sınıfta yer kalmaması','Öğrencilerin Atatürk’ün hayatını merak etmesi','Öğrencilerin kitapları başka sınıfa götürmesi'],1,
    '“Sorularını duyunca” sözü öğretmenin neden harekete geçtiğini açıklar. Öğrenciler Atatürk’ün hayatını merak ettiği için bir okuma köşesi hazırlanır.'
  ],
  [
    '“Atatürk’ü tanıtan iki kitabı karşılaştırdık. İlk kitapta daha çok fotoğraf, ikincisinde daha kısa yazılar vardı.”\nİlk kitap hakkında hangisi söylenebilir?',
    ['İkinci kitaptan daha çok fotoğraf içerir.','Yazıları ikinci kitaptan daha kısadır.','İkinci kitaptan daha az fotoğraf içerir.'],0,
    '“İlk kitapta daha çok fotoğraf” ifadesi karşılaştırmanın ilk bölümüdür. Daha kısa yazılar ise ikinci kitabın özelliğidir.'
  ],
  [
    '“Selin, müzede gördüğü Atatürk fotoğrafını çok beğendi. Evde bununla ilgili bir masal yazdı.”\nMasalın hangi cümlesi hayal ürünüdür?',
    ['Fotoğrafın altında bir tarih yazıyordu.','Müze görevlisi ziyaretçilere bilgi verdi.','Fotoğraf çerçevesi konuşup Selin’e hikâye anlattı.'],2,
    'Bir çerçeve konuşamaz. Fotoğrafın altında bir tarih bulunması ve bir görevlinin bilgi vermesi ise gerçekleşebilir.'
  ],
  [
    'Ankara’da Türkiye Büyük Millet Meclisi 23 Nisan 1920’de açıldı. Cumhuriyet 29 Ekim 1923’te ilan edildi.\nZaman şeridine bu iki olay eskiden yeniye nasıl yazılır?',
    ['Cumhuriyetin ilanı → Meclisin açılması','Meclisin açılması → Cumhuriyetin ilanı','İki olay aynı yıla yazılır.'],1,
    '1920, 1923’ten önce gelir. Bu yüzden önce Meclisin açılışı, sonra Cumhuriyetin ilanı yazılır.'
  ],
  [
    '“Aslı, pazartesi sabahı okul kütüphanesinde Atatürk’ün çocukluğunu anlatan bir kitap okudu.”\nHangi sorunun cevabı cümlede yoktur?',
    ['Kitabı neden okudu?','Kitabı ne zaman okudu?','Kitabı nerede okudu?'],0,
    'Cümle zamanı “pazartesi sabahı”, yeri “okul kütüphanesinde” diye bildirir. Aslı’nın kitabı niçin okuduğu söylenmez.'
  ],
  [
    '“Cumhuriyet sergisinde Ada eski bir mektubu, Cem eski bir gazete sayfasını inceledi. İkisi de gördükleri tarihlerden birini defterlerine yazdı.”\nAda ile Cem’in yaptıkları işin ortak yanı hangisidir?',
    ['İkisi de gazete sayfası incelemiştir.','İkisi de mektubun tamamını yazmıştır.','İkisi de bir tarihi defterine kaydetmiştir.'],2,
    'İnceledikleri belgeler farklıdır. “İkisi de” ifadesi ortak davranışı gösterir: belgelerinde gördükleri bir tarihi not etmek.'
  ],
  [
    '“Mert, 23 Nisan töreninde ilk kez şiir okuyacaktı. ‘Ya dizeleri unutursam?’ diye düşündü.”\nMert’in düşüncesi hangi duyguyu gösterir?',
    ['Şaşkınlık','Kaygı','Pişmanlık'],1,
    'Mert henüz şiiri okumamıştır. Dizeleri unutma olasılığı onu kaygılandırıyor; geçmişte yaptığı bir işe pişman değildir.'
  ],
  [
    '“Sınıf, Atatürk ve Kahramanlarımız sergisine hazırlanıyordu. Ece, resim getiremeyen arkadaşına kendi resimlerinden birini verdi. Arkadaşı da iki resmin açıklamasını yazdı.”\nMetnin ana düşüncesi hangisidir?',
    ['Yardımlaşınca herkes ortak bir işe katkı verebilir.','Bir sergiye yalnızca resim çizenler katılabilir.','Bir sergide açıklama yazmak gereksizdir.'],0,
    'Ece resim paylaşır, arkadaşı açıklamaları yazar. Farklı işler üstlenerek birlikte sergiye katkıda bulunurlar.'
  ],
  [
    '“23 Nisan törenine katılan Deniz heyecanını anlatmak istedi.”\nAşağıdaki cümlelerden hangisinde duygusunu abartarak anlatır?',
    ['Tören başlamadan önce yerime oturdum.','Sahneye çıkarken heyecanlandım.','Heyecandan kalbim göğsümden fırlayacaktı.'],2,
    'Deniz’in kalbi gerçekten göğsünden çıkmaz. Bu ifade heyecanın büyüklüğünü anlatmak için abartılır.'
  ],
  [
    'Okul sergi panosuna “Atatürk’ün Çocukluğu”, “İlk Meclis” ve “Cumhuriyet Bayramı” yazıları asılacak. İlk Meclis yazısı ortada, Cumhuriyet Bayramı yazısı sağda olacak.\nEn solda hangi yazı yer alır?',
    ['Cumhuriyet Bayramı','Atatürk’ün Çocukluğu','İlk Meclis'],1,
    'Orta ve sağ yerler bellidir. Geriye sadece sol yer ve “Atatürk’ün Çocukluğu” yazısı kalır.'
  ],
];

export function repairAtaturkTurkishHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '3-sinif-turkce-ataturk-ve-kahramanlarimiz-zor-test-2');
  for (const [i,[question,choices,correctAnswer,explanation]] of rows.entries()) {
    const id = 'T2-G3-TÜRK-ATATÜR-' + String(i+1).padStart(2,'0');
    const current = test?.questions[i];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 3) {
      throw new Error('Ataturk Turkish revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current,{question,choices,correctAnswer,explanation});
    changes.push({id,reasons:['theme_alignment_and_reading_reasoning'],before,after:structuredClone(current)});
  }
}
