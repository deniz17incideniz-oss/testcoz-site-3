/* 3. sınıf Fen Bilimleri testleri. */
(function () {
  const difficulties = ["kolay", "orta", "zor"];
  const topics = {
    "bilimsel-kesif-yolculugu": { name:"Bilimsel Keşif Yolculuğu", focus:"bilimsel gözlem ve araştırma", example:"bir yaprağın değişimini gün gün kaydetmek", non:"sonucu gözlem yapmadan söylemek", observation:"Güneşte kalan buz daha hızlı eridi.", tool:"büyüteç", use:"küçük ayrıntıları daha net incelemek", first:"Araştırılacak soruyu belirlemek", action:"ölçümleri aynı koşullarda tekrarlamak", result:"daha güvenilir bilgi elde etmek", safety:"araçları öğretmen yönlendirmesiyle kullanmak", fact:"Bilimsel bilgi gözlem ve kanıtlarla desteklenir.", falseFact:"Tahminler her zaman kesin sonuçtur.", group:"gözlem sonuçları", benefit:"merak edilen sorulara kanıta dayalı cevap bulmak", compare:"ölçülen değerleri karşılaştırmak", prediction:"Yeni ölçümün önceki ölçümlere yakın çıkması" },
    "canlilar-dunyasina-yolculuk": { name:"Canlılar Dünyasına Yolculuk", focus:"canlıların ortak özellikleri", example:"bir fidanın büyüyüp yeni yaprak vermesi", non:"taşın zamanla aşınması", observation:"Fasulye tohumu su verilince çimlendi.", tool:"gözlem kabı", use:"canlının gelişimini zarar vermeden izlemek", first:"İncelenecek canlıyı belirlemek", action:"canlıya uygun su, hava ve ışık sağlamak", result:"canlının yaşamını sürdürmesi", safety:"canlılara dokunurken zarar vermemek", fact:"Canlılar büyür, beslenir ve çevrelerine tepki verir.", falseFact:"Bütün cansız varlıklar büyüyüp çoğalır.", group:"canlıların yaşam özellikleri", benefit:"canlıları tanıyıp korumak", compare:"bitki ve hayvanların ortak özelliklerini karşılaştırmak", prediction:"Uygun koşuldaki tohumun çimlenmesi" },
    "yer-bilimciler-is-basinda": { name:"Yer Bilimciler İş Başında", focus:"Dünya'nın yapısı ve kayaçlar", example:"farklı kayaç örneklerinin renk ve sertliğini incelemek", non:"bulutların hızını ölçmek", observation:"Bazı kayaçlarda farklı renklerde mineraller görüldü.", tool:"el büyüteci", use:"kayaç yüzeyindeki mineralleri incelemek", first:"Kayaç örneklerini özelliklerine göre ayırmak", action:"örneklerin renk, doku ve sertliğini karşılaştırmak", result:"kayaçlar arasındaki farkları belirlemek", safety:"kayaçları kırmadan ve keskin kenarlara dikkat ederek incelemek", fact:"Kayaçlar bir veya birden fazla mineralden oluşabilir.", falseFact:"Dünya'nın bütün kayaçları aynı özelliktedir.", group:"kayaç özellikleri", benefit:"yeryüzünü oluşturan maddeleri tanımak", compare:"iki kayaç örneğinin doku ve rengini karşılaştırmak", prediction:"Farklı kayaçların farklı sertlik göstermesi" },
    "maddeyi-taniyalim-karistirip-ayiralim": { name:"Maddeyi Tanıyalım, Karıştırıp Ayıralım", focus:"maddelerin özellikleri ve karışımlar", example:"kum ile çakılı elekle ayırmak", non:"şekerli suyu mıknatısla ayırmak", observation:"Mıknatıs, kum içindeki demir parçalarını çekti.", tool:"elek", use:"tanecik büyüklükleri farklı katıları ayırmak", first:"Karışımı oluşturan maddeleri tanımak", action:"maddelerin özelliklerine uygun ayırma yöntemi seçmek", result:"karışımın bileşenlerini ayırmak", safety:"bilinmeyen maddeleri tatmamak ve koklamamak", fact:"Karışımlar uygun yöntemlerle bileşenlerine ayrılabilir.", falseFact:"Her karışım yalnız mıknatısla ayrılır.", group:"maddelerin ayırt edici özellikleri", benefit:"maddeleri güvenli ve doğru biçimde kullanmak", compare:"maddelerin renk, sertlik ve tanecik büyüklüğünü karşılaştırmak", prediction:"Elekte iri tanelerin üstte kalması" },
    "hareketi-kesfediyorum": { name:"Hareketi Keşfediyorum", focus:"varlıkların hareket özellikleri", example:"yuvarlanan topun hızlanıp yavaşlaması", non:"masanın yerinde durması", observation:"Daha güçlü itilen oyuncak araba daha uzağa gitti.", tool:"şerit metre", use:"hareket eden cismin aldığı yolu ölçmek", first:"Başlangıç ve bitiş noktalarını belirlemek", action:"aynı cismi farklı kuvvetlerle itmek", result:"kuvvetin harekete etkisini gözlemlemek", safety:"hareketli cisimleri insanlara doğru yöneltmemek", fact:"İtme ve çekme cisimlerin hareketini değiştirebilir.", falseFact:"Kuvvet hareket eden hiçbir cismi durduramaz.", group:"hızlanma, yavaşlama ve yön değiştirme", benefit:"hareketli varlıkların davranışını açıklamak", compare:"iki arabanın aynı sürede aldığı yolu karşılaştırmak", prediction:"Daha güçlü itilen arabanın daha uzağa gitmesi" },
    "yasamimizi-kolaylastiran-elektrik": { name:"Yaşamımızı Kolaylaştıran Elektrik", focus:"elektriğin güvenli kullanımı", example:"lambanın ortamı aydınlatması", non:"ıslak elle prize dokunmak", observation:"Anahtar kapatılınca lambanın ışığı söndü.", tool:"pil", use:"düşük güçlü bir devreye enerji sağlamak", first:"Elektrikli aracın kullanım yönergesini okumak", action:"kullanılmayan cihazın düğmesini kapatmak", result:"enerji tasarrufu sağlamak", safety:"prizlere yabancı cisim sokmamak", fact:"Elektrik birçok aracın çalışmasını sağlar.", falseFact:"Elektrikli araçlar suyun yanında güvenle kullanılabilir.", group:"elektrikle çalışan araçlar", benefit:"aydınlatma, ısınma ve iletişimi kolaylaştırmak", compare:"elektrikli ve elektriksiz araçları karşılaştırmak", prediction:"Pil doğru bağlandığında ampulün yanması" },
    "topragi-taniyorum-tarimi-kesfediyorum": { name:"Toprağı Tanıyorum, Tarımı Keşfediyorum", focus:"toprak özellikleri ve tarım", example:"tohum için uygun toprağı nemli tutmak", non:"toprağı gereğinden fazla sulamak", observation:"Humuslu topraktaki fide daha iyi gelişti.", tool:"küçük bahçe küreği", use:"toprağı ve fideyi zarar vermeden yerleştirmek", first:"Yetiştirilecek bitkiye uygun toprak seçmek", action:"bitkiyi düzenli ve yeterli miktarda sulamak", result:"sağlıklı ürün yetiştirmek", safety:"tarım araçlarını yetişkin gözetiminde kullanmak", fact:"Toprak, birçok canlıya yaşam alanı ve bitkilere destek sağlar.", falseFact:"Her bitki her toprakta aynı biçimde gelişir.", group:"toprağın renk, yapı ve su tutma özellikleri", benefit:"besin üretmek ve doğal kaynakları korumak", compare:"kumlu ve humuslu toprağın su tutmasını karşılaştırmak", prediction:"Uygun topraktaki bitkinin daha iyi gelişmesi" },
    "canlilarin-yasam-alanlarina-yolculuk": { name:"Canlıların Yaşam Alanlarına Yolculuk", focus:"canlılar ve yaşam alanları", example:"balığın suda yaşaması", non:"kutup ayısının çölde yaşaması", observation:"Gölette su bitkileri, kurbağalar ve böcekler birlikte görüldü.", tool:"dürbün", use:"canlıları uzaktan ve rahatsız etmeden gözlemlemek", first:"Yaşam alanının koşullarını incelemek", action:"canlı ile ihtiyaçlarına uygun ortamı eşleştirmek", result:"canlının yaşam alanına uyumunu açıklamak", safety:"yuvalara dokunmadan uzaktan gözlem yapmak", fact:"Canlılar ihtiyaçlarına uygun yaşam alanlarında bulunur.", falseFact:"Bütün canlılar aynı yaşam alanında yaşar.", group:"kara ve su yaşam alanları", benefit:"yaşam alanlarını ve canlı çeşitliliğini korumak", compare:"orman ve göldeki canlı çeşitliliğini karşılaştırmak", prediction:"Yaşam alanı bozulan canlıların başka yere yönelmesi" }
  };

  function visual(title, data) { return { type:"cards", title:title, data:data }; }
  function q(question, choices, correct, explanation, picture) {
    return { question:question, choices:choices, correctAnswer:choices.indexOf(correct), explanation:explanation, image:null, visual:picture || null };
  }
  function easy(t) { return [
    q(t.name+" konusu en çok neyi inceler?",[t.focus,"yalnız öykü yazmayı","ritim tutmayı","harfleri sıralamayı"],t.focus,"Bu ünitenin temel inceleme alanı "+t.focus+"dır."),
    q("Hangisi bu konuya uygun bir örnektir?",[t.example,t.non,t.falseFact,"sonucu gözlem yapmadan kesinleştirmek"],t.example,"Doğru örnek: "+t.example+".",visual("Örnekleri incele",{dogru:t.example,diger:t.non})),
    q("Gözlem kartında “"+t.observation+"” yazıyor. Bu ifade nedir?",["Gözlem sonucu","Araştırma sorusu","Önceden yapılmış tahmin","Kişisel görüş"],"Gözlem sonucu","İfade, inceleme sırasında elde edilen bir gözlem sonucudur."),
    q(t.tool+" hangi amaçla kullanılır?",[t.use,"süsleme yapmak","ses çıkarmak","sonucu değiştirmek"],t.use,"Aracın uygun kullanım amacı "+t.use+"tir."),
    q("Araştırmanın ilk adımı hangisidir?",[t.first,"Sonucu baştan yazmak","Verileri silmek","Araçları rastgele seçmek"],t.first,"Planlı inceleme “"+t.first+"” adımıyla başlar.",visual("Araştırma adımları",{ilk:t.first,sonuc:t.result})),
    q("Hangisi güvenli davranıştır?",[t.safety,t.non,"koruyucu yönergeleri okumadan başlamak","araçlarla şakalaşmak"],t.safety,"Bilimsel çalışmada güvenlik kuralı uygulanmalıdır."),
    q("Aşağıdaki bilgilerden hangisi doğrudur?",[t.fact,t.falseFact,"Her tahmin doğrudur.","Gözlem yapmaya gerek yoktur."],t.fact,t.fact),
    q(t.action+" davranışının sonucu ne olur?",[t.result,"bilginin kaybolması","gözlemin yarım kalması","konunun değişmesi"],t.result,"Bu davranışın beklenen sonucu "+t.result+"tir.",visual("Neden ve sonuç",{davranis:t.action,sonuc:t.result})),
    q("Hangisi doğru sınıflandırma başlığıdır?",[t.group,"rastgele sözcükler","öykü başlıkları","müzik türleri"],t.group,"Bu konuda varlıklar "+t.group+" başlığıyla sınıflandırılabilir."),
    q("Bu konuyu öğrenmenin yararı nedir?",[t.benefit,"kanıtları gizlemek","çevreyi kirletmek","kaynakları boşa kullanmak"],t.benefit,"Öğrenme, "+t.benefit+" için yararlıdır.",visual("Bilimin yaşamımıza katkısı",{konu:t.name,yarar:t.benefit}))
  ]; }
  function medium(t) { return [
    q("“"+t.observation+"” gözleminden hangi sonuca ulaşılır?",[t.prediction,t.falseFact,"Hiçbir değişim olmaz.","Gözlem yapılamaz."],t.prediction,"Gözlem, "+t.prediction.toLocaleLowerCase("tr-TR")+" sonucunu destekler."),
    q("Planlı bir incelemede doğru sıra hangisidir?",[t.first+" → "+t.action+" → "+t.result,t.result+" → "+t.first+" → "+t.action,t.action+" → sonucu silmek → "+t.first,"tahmin → sonuç → soru"],t.first+" → "+t.action+" → "+t.result,"Soru, uygulama ve sonuç doğru sırada verilmiştir.",visual("İnceleme sırası",{ilk:t.first,uygulama:t.action,son:t.result})),
    q("Bir öğrenci “"+t.compare+"” istiyor. En uygun yaklaşım hangisidir?",["Koşulları eşit tutup ölçüm yapmak","Sonucu tahmin edip bırakmak","Yalnız bir örneğe bakmak","Verileri değiştirmek"],"Koşulları eşit tutup ölçüm yapmak","Adil karşılaştırmada koşullar eşit tutulur."),
    q(t.tool+" yerine ilgisiz bir araç seçilirse ne olur?",["Amaca uygun veri elde etmek zorlaşır",t.result,"Sonuç kesinleşir","Güvenlik kendiliğinden sağlanır"],"Amaca uygun veri elde etmek zorlaşır","Araç, araştırma amacına uygun seçilmelidir."),
    q("Hangisi kanıta dayalı bir ifadedir?",[t.observation,"Bence her şey aynıdır.","Ölçmeden kesin biliyorum.","Sonucu görmek istemiyorum."],t.observation,"Gözlemle elde edilen ifade kanıta dayanır.",visual("Kanıt kartı",{gozlem:t.observation,arac:t.tool})),
    q(t.fact+" Buna göre hangisi yanlıştır?",[t.falseFact,t.fact,t.example,t.safety],t.falseFact,"Yanlış ifade: "+t.falseFact),
    q("Araştırmada neden “"+t.safety+"” gerekir?",["Canlıları ve insanları korumak","Sonucu değiştirmek","Zamanı boşa geçirmek","Verileri azaltmak"],"Canlıları ve insanları korumak","Güvenlik kuralları zarar oluşmasını önler."),
    q("Bir modelde hangi iki bilgi birlikte gösterilmelidir?",[t.action+" ve "+t.result,t.non+" ve konu dışı söz","yalnız başlık ve renk","tahmin ve rastgele sayı"],t.action+" ve "+t.result,"Model, süreç ile sonucunu ilişkilendirmelidir.",visual("Süreç modeli",{surec:t.action,sonuc:t.result})),
    q("Yeni bir durumda en mantıklı tahmin hangisidir?",[t.prediction,"Bütün sonuçların ters çıkması","Hiçbir koşulun etkili olmaması","Kanıtsız kesin hüküm vermek"],t.prediction,"Tahmin önceki gözlem ve bilgilere dayanır."),
    q("Bu araştırmayı geliştirmek için ne yapılmalıdır?",["Gözlemi tekrarlayıp sonuçları karşılaştırmak","İlk sonucu değiştirmek","Güvenlik kuralını kaldırmak","Soruyu gizlemek"],"Gözlemi tekrarlayıp sonuçları karşılaştırmak","Tekrar ve karşılaştırma güvenilirliği artırır.",visual("Sonuçları karşılaştır",{karsilastirma:t.compare,tahmin:t.prediction}))
  ]; }
  function hard(t) { return [
    q("Bir öğrenci “"+t.observation+"” verisini elde ediyor. En güçlü çıkarım hangisidir?",[t.prediction,t.falseFact,"Tek gözlem bütün durumları kanıtlar.","Veri önemsizdir."],t.prediction,"Çıkarım doğrudan gözlem verisiyle desteklenir."),
    q("Araştırmada yalnız bir koşul değiştirilip diğerleri aynı tutulursa amaç nedir?",["Değişimin etkisini doğru belirlemek","Bütün sonuçları eşitlemek","Araçları gereksiz kılmak","Gözlemi engellemek"],"Değişimin etkisini doğru belirlemek","Adil test, değiştirilen koşulun etkisini gösterir."),
    q("Hangisi gözlem ile yorum arasındaki farkı doğru gösterir?",["Gözlem duyularla elde edilir, yorum veriye anlam verir.","İkisi de kanıtsız tahmindir.","Yorum ölçüm aracıdır.","Gözlem her zaman kişisel görüştür."],"Gözlem duyularla elde edilir, yorum veriye anlam verir.","Gözlem veri sağlar; yorum bu veriden anlam çıkarır.",visual("Gözlem ve yorum",{gozlem:t.observation,yorum:t.prediction})),
    q(t.compare+" için iki ölçüm farklı çıktı. İlk yapılması gereken nedir?",["Koşulları ve ölçüm yöntemini kontrol etmek","İstenmeyen veriyi silmek","Sonucu rastgele seçmek","Araştırmayı açıklamadan bitirmek"],"Koşulları ve ölçüm yöntemini kontrol etmek","Farkın kaynağı koşullar ve yöntem kontrol edilerek aranır."),
    q("Hangisi bilimsel açıklamayı en çok güçlendirir?",["Tekrarlanan gözlemlerin benzer sonuç vermesi","Sonucun kişiye göre değiştirilmesi","Kanıtların saklanması","Yalnız ilk tahminin yazılması"],"Tekrarlanan gözlemlerin benzer sonuç vermesi","Benzer tekrar sonuçları açıklamanın güvenilirliğini artırır."),
    q("“"+t.action+"” yapılmazsa en olası durum hangisidir?",["“"+t.result+"” sonucu yeterince desteklenemez.",t.prediction,"Bütün veriler kesinleşir.","Araç seçimi önemsizleşir."],"“"+t.result+"” sonucu yeterince desteklenemez.","Süreç uygulanmadığında sonuç için yeterli kanıt oluşmaz.",visual("Eksik adımı bul",{gerekli:t.action,beklenen:t.result})),
    q("Bir çözüm tasarlanırken hangi ölçüt birlikte düşünülmelidir?",["Amaca uygunluk ve güvenlik","Yalnız görünüş","Rastgele malzeme seçimi","En çok atık üretme"],"Amaca uygunluk ve güvenlik","Bilimsel çözüm işe yarar ve güvenli olmalıdır."),
    q(t.fact+" Bu bilgiyi günlük yaşama uygulayan davranış hangisidir?",[t.example,t.non,"kanıtları yok saymak","güvenlik uyarısını kaldırmak"],t.example,"Verilen bilgiye uygun uygulama "+t.example+"tir."),
    q("Veri tablosu “"+t.prediction+"” örüntüsünü gösteriyor. Sonraki adım ne olmalıdır?",["Yeni gözlemle örüntüyü sınamak","Verileri silmek","Sonucu ters yazmak","Ölçümü bırakmak"],"Yeni gözlemle örüntüyü sınamak","Bilimsel örüntü yeni gözlemlerle sınanır.",visual("Veriden örüntüye",{veri:t.observation,oruntu:t.prediction})),
    q(t.name+" konusunda en kapsamlı sonuç hangisidir?",[t.focus+" hakkında gözlem, karşılaştırma ve kanıt kullanmak doğru bilgiye ulaştırır.",t.falseFact,"Tek tahmin her soruyu çözer.","Güvenlik kuralları gereksizdir."],t.focus+" hakkında gözlem, karşılaştırma ve kanıt kullanmak doğru bilgiye ulaştırır.","Bilimsel süreç gözlem, karşılaştırma ve kanıtı birlikte kullanır.",visual("Bilimsel sonuç",{konu:t.focus,kanit:t.observation,yarar:t.benefit}))
  ]; }
  // Individually corrected observation questions; IDs and other questions stay unchanged.
  const observationRepairs = {
    'bilimsel-kesif-yolculugu': {
      question:'Bir öğrenci aynı büyüklükteki iki buz parçasından birini güneşe, diğerini gölgeye koyuyor. Bu denemede güneşteki buz daha önce eriyor. Hangi sonuç gözleme dayanır?',
      choices:['Bu denemede güneşteki buz gölgedekinden önce erimiştir.','Her buz parçası her yerde aynı sürede erir.','Buzlar bu denemede hiç erimemiştir.','Bütün maddeler güneşte mutlaka aynı anda erir.'],
      correctAnswer:0,
      explanation:'Bu denemede iki buz parçasının erime sırası gözlenmiştir. Tek bir deneme bütün buzlar veya bütün maddeler için kesin sonuç vermez.'
    },
    'yer-bilimciler-is-basinda': {
      question:'Öğretmenin gösterdiği bir kayaç örneğinde iki farklı mineral bulunuyor. Bu bilgi hangi sonucu destekler?',
      choices:['Bu kayaç örneği birden fazla mineral içerir.','Bütün kayaçların sertliği aynıdır.','Örnekte hiç mineral bulunmaz.','Bütün kayaçlar yalnızca bir mineral içerir.'],
      correctAnswer:0,
      explanation:'Örnekte iki farklı mineral bulunduğu için bu kayaç örneğinin birden fazla mineral içerdiği söylenebilir. Bilgi, bütün kayaçların sertliğini göstermez.'
    },
    'maddeyi-taniyalim-karistirip-ayiralim': {
      question:'Bir öğrenci mıknatısın kum içindeki demir parçalarını çektiğini gözlemliyor. Bu gözleme dayanarak ne söyleyebilir?',
      choices:['Bu denemede mıknatıs demir parçalarını çekmiştir.','Her karışım yalnız mıknatısla ayrılır.','Bu denemede kum elekle ayrılmıştır.','Mıknatıs bütün maddeleri mutlaka çeker.'],
      correctAnswer:0,
      explanation:'Gözlem, bu denemede mıknatısın demir parçalarını çektiğini gösterir. Elek kullanımına dair bilgi verilmediği için elek sonucu ya da bütün maddeler hakkında kesin sonuç çıkarılamaz.'
    },
    'yasamimizi-kolaylastiran-elektrik': {
      question:'Bir çocuk oda lambasının düğmesini kapatınca ışığın söndüğünü görüyor. Bu gözlem düğmenin hangi işlevini gösterir?',
      choices:['Lambanın ışık verme durumunu kontrol etme','Odanın büyüklüğünü değiştirme','Lambanın rengini boyama','Pil takıldığında bütün araçları çalıştırma'],
      correctAnswer:0,
      explanation:'Düğme kapatıldığında lambanın ışık verme durumu değişmiştir. Odanın boyutu, lambanın rengi veya başka araçların çalışması bu gözlemde incelenmemiştir.'
    }
  };
  // Each interpretation is grounded in the observation shown beside it.
  const observationInterpretations = {
    'bilimsel-kesif-yolculugu': {
      observation:'Güneşteki buz gölgedekinden önce eridi.',
      interpretation:'Güneş, bu denemede erimeyi hızlandırmış olabilir.',
      explanation:'Buzun hangi ortamda önce eridiği gözlemdir. Güneşin erimeyi hızlandırmış olabileceği düşüncesi, bu gözleme dayanan bir yorumdur.'
    },
    'yer-bilimciler-is-basinda': {
      observation:'Bir kayaçta farklı renkli taneler görüldü.',
      interpretation:'Taneler farklı mineraller olabilir.',
      explanation:'Kayaçta farklı renkli taneler görülmesi gözlemdir. Bunların farklı mineraller olabileceği yorumu ek incelemeyle araştırılabilir.'
    },
    'maddeyi-taniyalim-karistirip-ayiralim': {
      observation:'Mıknatıs demir parçalarını çekti.',
      interpretation:'Demir mıknatısa çekilebilen maddelere örnek olabilir.',
      explanation:'Mıknatısın demir parçalarını çekmesi gözlemdir. Demirin mıknatısa çekilebilen maddelere örnek olabileceği düşüncesi bu gözleme dayanan yorumdur.'
    },
    'yasamimizi-kolaylastiran-elektrik': {
      observation:'Düğme kapatılınca lamba söndü.',
      interpretation:'Düğme lambanın ışığını kontrol ediyor olabilir.',
      explanation:'Düğme kapatılınca lambanın sönmesi gözlemdir. Düğmenin lambanın ışığını kontrol ediyor olabileceği düşüncesi gözleme dayanan yorumdur.'
    },
    'canlilarin-yasam-alanlarina-yolculuk': {
      observation:'Gölette kurbağa, böcek ve su bitkisi görüldü.',
      interpretation:'Gölet farklı canlılara yaşam alanı sağlıyor olabilir.',
      explanation:'Gölette farklı canlıların görülmesi gözlemdir. Göletin farklı canlılara yaşam alanı sağlıyor olabileceği düşüncesi gözleme dayanan yorumdur.'
    }
  };
  // Evidence records replace misleading pairings in five question-nine visuals.
  const evidenceRecords = {
    'bilimsel-kesif-yolculugu': {
      first:'1. deneme: Güneşteki buz önce eridi.', second:'2. deneme: Güneşteki buz önce eridi.',
      question:'Eşit büyüklükteki buzlarla yapılan iki denemede güneşteki ve gölgedeki buzun erimesi karşılaştırılıyor. Kayıtları değerlendirmek için sonraki adım ne olabilir?',
      explanation:'İki denemede de güneşteki buzun önce eridiği kaydedilmiştir. Benzer koşullarda yeni denemeler yapıp sonuçları karşılaştırmak bu gözlemleri değerlendirmeye yardımcı olur.'
    },
    'yer-bilimciler-is-basinda': {
      first:'1. kayaç: çizildi.', second:'2. kayaç: çizilmedi.',
      question:'İki kayaç aynı cisimle, aynı kuvvet uygulanarak çizilmeye çalışılıyor. Kayıtları değerlendirmek için sonraki adım ne olabilir?',
      explanation:'Bu denemede birinci kayaç çizilmiş, ikinci kayaç çizilmemiştir. Aynı yöntemle yeni gözlemler yapıp kayıtları karşılaştırmak bulguları değerlendirmeye yardımcı olur.'
    },
    'maddeyi-taniyalim-karistirip-ayiralim': {
      first:'1. eleme: çakıl üstte, kum altta.', second:'2. eleme: çakıl üstte, kum altta.',
      question:'Kum ve iri çakıl karışımı iki kez eleniyor. Kayıtları değerlendirmek için sonraki adım ne olabilir?',
      explanation:'Her iki elemede de iri çakıl üstte, kum altta kalmıştır. Benzer koşullarda yeni eleme sonuçlarını karşılaştırmak bu gözlemleri değerlendirmeye yardımcı olur.'
    },
    'yasamimizi-kolaylastiran-elektrik': {
      first:'Oda lambası: düğme kapanınca söndü.', second:'Masa lambası: düğme kapanınca söndü.',
      question:'İki lambanın düğmesi kapatıldığında ne olduğu kaydediliyor. Kayıtları değerlendirmek için sonraki adım ne olabilir?',
      explanation:'Her iki lambanın düğmesi kapatılınca ışığının söndüğü kaydedilmiştir. Güvenli gözlemleri tekrar edip kayıtları karşılaştırmak bu sonuçları değerlendirmeye yardımcı olur.'
    },
    'canlilarin-yasam-alanlarina-yolculuk': {
      first:'Önce: çalıda iki kuş yuvası görüldü.', second:'Sonra: çalı kaldırılmış, aynı yerde yuva görülmedi.',
      question:'Bir alandaki iki gözlem kaydı görselde verilmiştir. Bu kayıtları daha iyi değerlendirmek için sonraki adım ne olabilir?',
      explanation:'Kayıtlar, sonraki gözlemde aynı yerde yuva görülmediğini bildirir; kuşların nereye gittiğini göstermez. Canlıları rahatsız etmeden yeniden gözlem yapıp kayıtları karşılaştırabiliriz.'
    }
  };
  const discoveryRevisions = {
    zor: {
      2: {"question": "İki ekip, aynı oyuncak arabanın rampadan sonra aldığı yolu araştırıyor. Kartlardan hangi iki deneme yalnız rampanın yüksekliğini karşılaştırmaya uygundur?", "choices": ["A ve C", "A ve B", "B ve C", "Yalnız C"], "correctAnswer": 1, "explanation": "A ve B’de araba ile zemin aynı. Rampa 10 cm’den 20 cm’ye çıkmış. C’de araba da değiştiği için farkın kaynağını ayırmak zorlaşır.", "visual": null, "image": "images/tests/g3-discovery-ramp-pair.svg", "imageAlt": "A: Mavi araba, düz zemin 10 cm rampa B: Mavi araba, düz zemin 20 cm rampa C: Kırmızı araba, düz zemin 20 cm rampa"},
      4: {"question": "Bir ekip, aynı el kantarıyla boş bir keseyi iki kez tarttı. Biri 40 g, diğeri 70 g okudu. Boş kantarın göstergesi sıfırdan başlamıyor. İlk olarak ne yapmaları gerekir?", "choices": ["70 gramı doğru kabul etmek", "İki sayıdan birini rastgele seçmek", "Kantarı sıfırlayıp aynı keseyi yeniden tartmak", "Sonuca kesenin rengini yazmak"], "correctAnswer": 2, "explanation": "Boş kantar sıfır göstermiyorsa değerler kayabilir. Önce aracı doğru başlangıca getirmek, sonra aynı keseyi yeniden tartmak farkın araçla ilgili olup olmadığını sınar.", "visual": null, "image": null, "imageAlt": null},
      5: {"question": "Sınıf, beş dakikada hangi bölmeden daha çok öğrencinin geçtiğini araştırıyor. Bir bölme 5, diğeri 10 dakika izlenmiş. Doğrudan karşılaştırma için ne yapılmalı?", "choices": ["İki bölmede de aynı uzunlukta gözlem yapılıp sayılar karşılaştırılmalı.", "On dakika izlenen bölmenin sayısı daha güvenilir diye yalnız o yazılmalı.", "İki sayı toplanıp en kalabalık bölme bulunmalı.", "Gözlem süresi kayıtlardan çıkarılmalı."], "correctAnswer": 0, "explanation": "Daha uzun izlenen yerden daha çok kişi geçmiş olabilir. İki yeri aynı süre boyunca izlemek, süre farkının karşılaştırmaya karışmasını önler.", "visual": null, "image": null, "imageAlt": null},
      6: {"question": "Sınıf, aynı saatte duvar gölgesinin kaç yer karosunu kapladığını üç ayrı gün kaydediyor. Çizelgedeki üçüncü kayıt ilk ikisinden farklı. Hangi yol daha uygun?", "choices": ["Yalnız üçüncü kaydı kullanmak", "İlk iki sonucu yazıp üçüncüyü silmek", "Üç ölçüm de eşittir diye yazmak", "Hepsini saklayıp ölçüm sırasında neyin değiştiğini kontrol etmek"], "correctAnswer": 3, "explanation": "İlk iki kayıtta 2, üçüncüde 4 karo var. Son kaydı saklamak farkı incelemeye izin verir. Kayıt silmek yerine gözlem koşullarını kontrol ederiz.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-zor-test-1-soru-6.svg", "imageAlt": "1. gözlem: Gölge 2 karoyu kapladı. 2. gözlem: Gölge 2 karoyu kapladı. 3. gözlem: Gölge 4 karoyu kapladı."},
      7: {"question": "Sınıfta bir dere modelinin kıvrımı değiştiriliyor. Gördüklerini anlatan çocuk ‘Bu model yarın gerçek derede ne kadar su olacağını kesin gösterir’ diyor. Bu çıkarım neden desteklenmez?", "choices": ["Model gerçekte hiç kullanılmadığı için", "Model akışı canlandırabilir ama yarının yağışını ve gerçek su miktarını ölçmez.", "Derenin kıvrımı değişince suyun tamamı kaybolduğu için", "Gerçek bir derenin boyu da modelle aynı olduğu için"], "correctAnswer": 1, "explanation": "Model bazı özellikleri canlandırır. Modeldeki akışa bakmak, gerçek yağışı ya da yarınki su miktarını ölçmekle aynı şey değildir.", "visual": null, "image": null, "imageAlt": null},
      8: {"question": "Araştırma ekibinden bir öğrenci diğerinden farklı sonuca ulaştı. Ekip bu farkı sınıfa anlatacak. Hangi sunum dinleyenlerin iki sonucu da kontrol etmesini sağlar?", "choices": ["Sadece çoğunluğun beğendiği sonucu yazmak", "Farklı sonucu silip tek sayı göstermek", "Yöntemi ve iki kaydı birlikte gösterip farkı belirtmek", "Sonuç yerine yalnız araçların adlarını saymak"], "correctAnswer": 2, "explanation": "Yöntem ölçümün nasıl yapıldığını, kayıtlar nelerin bulunduğunu gösterir. İkisi birlikte paylaşıldığında dinleyenler farkı inceleyebilir.", "visual": null, "image": null, "imageAlt": null},
      10: {"question": "Örnek araştırmacılar farklı sorular üzerinde çalışıyor. Kartları okuyunca davranışlarıyla ilgili hangi çıkarım destekleniyor?", "choices": ["İkisi de karşılarına çıkan yeni kanıtla ilk açıklamalarını gözden geçirmiş.", "İkisi de aynı aracı kullanmış.", "İkisi de önceki açıklamalarını her durumda doğru saymış.", "İkisi de aynı olayı araştırmış."], "correctAnswer": 0, "explanation": "Biri izlerin, diğeri gölgenin değişimini inceliyor. Konuları farklı ama ikisi de yeni gözlem yapınca ilk açıklamasına tekrar bakmış.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-zor-test-1-soru-10.svg", "imageAlt": "İzleri inceleyen araştırmacı: Yeni bir izle çizimini düzeltti. Gölgeyi inceleyen araştırmacı: Yeni ölçümle açıklamasını değiştirdi."},
    },
    kolay: {
      1: {"question": "Bir çocuk bahçedeki toprağın yağmurdan sonra ne kadar ıslak kaldığını merak ediyor. Araştırmaya başlamak için hangisini soru olarak yazabilir?", "choices": ["Yağmurdan sonraki sabah toprak hâlâ ıslak mı?", "Bahçe toprağı yarın kesinlikle kuru olur.", "Toprak ıslakken fotoğrafını çektim.", "Yağmurdan sonra bahçenin daha güzel olduğunu düşünüyorum."], "correctAnswer": 0, "explanation": "Araştırma sorusu gözlemle cevaplanabilir. Çocuk ertesi sabah toprağa bakabilir. Diğer cümleler tahmin, yapılan iş ve kişisel görüş bildiriyor.", "visual": null, "image": null, "imageAlt": null},
      2: {"question": "Gün boyunca aynı ağacı izleyen bir ekip, rüzgâr başladığında ne olduğunu kaydetmiş. Hangi not ölçmeden de görülebilen bir olayı anlatıyor?", "choices": ["A notu", "C notu", "B notu", "B ve C notları"], "correctAnswer": 2, "explanation": "B’de yaprakların hareket ettiği görülmüş. A daha önce yapılmış tahmin, C ise ekipteki bir öğrencinin görüşüdür.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-2.svg", "imageAlt": "A • İzlemeden önce: Rüzgâr birazdan başlayabilir. B • Ağaca bakarken: Yapraklar sağa sola hareket etti. C • Kişisel düşünce: Bu ağaç bahçenin en güzeli."},
      3: {"question": "Üç gün boyunca her sabah aynı noktadan bahçeye bakılmış. Görseldeki kayıtlara göre en çok serçe hangi gün görülmüş?", "choices": ["Pazartesi", "Çarşamba", "Bütün günler eşit", "Salı"], "correctAnswer": 3, "explanation": "Görselde pazartesi 3, salı 5, çarşamba 4 serçe var. Beş en büyük sayı olduğu için bu üç sabah içinde en çok serçe salı günü görülmüş.", "visual": null, "image": "images/tests/g3-discovery-sparrow-bars.svg", "imageAlt": "Eşit süreli gözlemlerde pazartesi 3, salı 5, çarşamba 4 serçe görüldü. Her kutu bir serçeyi gösteriyor."},
      4: {"question": "Bir öğrenci okul bahçesindeki bir yaprağın üzerinde çok ince çizgiler görüyor. Yaprağı koparmadan çizgileri daha ayrıntılı incelemek için hangi aracı kullanabilir?", "choices": ["Büyüteç", "Cetvel", "Termometre", "Saat"], "correctAnswer": 0, "explanation": "Büyüteç küçük ayrıntıları daha büyük gösterir. Cetvel uzunluğu, termometre sıcaklığı, saat zamanı ölçmeye yarar.", "visual": null, "image": null, "imageAlt": null},
      5: {"question": "Sınıf, okul önündeki su birikintisinin bir saat içinde küçülüp küçülmediğini araştıracak. Panodaki hangi plan bu soruyu cevaplamaya yardım eder?", "choices": ["C planı", "A planı", "B planı", "B ve C planları"], "correctAnswer": 1, "explanation": "A aynı birikintiyi iki farklı zamanda izler. Böylece önceki ve sonraki genişliği karşılaştırabiliriz. B farklı birikintilere bakıyor, C’de ilk ölçüm yok.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-5.svg", "imageAlt": "A: Aynı yere şimdi ve bir saat sonra bakıp genişliği ölçmek B: Şimdi iki farklı birikintiye bakmak C: Yalnız bir saat sonra bakmak"},
      6: {"question": "Sınıf bitkinin boyunu haftaya yeniden ölçecek. Yeni ölçümü aynı bitkiyle karşılaştırmak için bugünkü kayda hangisi yazılmalı?", "choices": ["Ölçen öğrencinin en sevdiği renk", "Sınıftaki bütün saksıların fiyatı", "Bitkinin etiketi, ölçüm günü ve boyu", "Sınıf kapısının açıldığı saat"], "correctAnswer": 2, "explanation": "Etiket hangi bitkinin ölçüldüğünü gösterir. Gün ve boy da ne zaman, ne ölçüldüğünü söyler. Bu üç not, iki ölçümü eşleştirip karşılaştırmayı sağlar.", "visual": null, "image": null, "imageAlt": null},
      7: {"question": "İki araştırmacı farklı yerlerde çalışıyor. Kartlara göre ikisinin çalışmasında ortak olan davranış hangisi?", "choices": ["İkisi de deniz kıyısında çalışıyor.", "İkisi de gökyüzünü inceliyor.", "İkisi de aynı ölçüm aracını kullanıyor.", "İkisi de gözlemlerini tarih yazarak kaydediyor."], "correctAnswer": 3, "explanation": "Biri deniz kıyısını, diğeri gökyüzünü inceliyor. Konuları farklı ama ikisi de tarihli gözlem kaydı tutuyor.", "visual": null, "image": "images/tests/g3-discovery-researcher-notes.svg", "imageAlt": "Deniz kıyısını inceleyen: Gördüğü canlıları tarih atıp yazıyor. Gökyüzünü inceleyen: Bulutları tarih atıp çiziyor."},
      8: {"question": "Bir gözlem yürüyüşünde yerdeki yaprak ölçülmüş. Cetvelde başlangıca ve bitişe bak. Yaprak kaç santimetre uzunluğunda?", "choices": ["6 cm", "7 cm", "5 cm", "9 cm"], "correctAnswer": 0, "explanation": "Sap ucu sıfırda, öteki uç altıda. Uzunluk 6−0=6 santimetredir. Cetvelin tamamı değil, yaprağın iki ucu arasındaki bölüm ölçülür.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-8.svg", "imageAlt": "Yaprağın sap ucu cetvelde 0’a, öteki ucu 6’ya hizalı. Cetvel santimetre (cm) gösteriyor."},
      9: {"question": "İki çocuk, ‘Güneşteki taş daha sıcaktır’ tahminini kontrol etmek istiyor. Kutulardaki kayıtlardan hangileri karşılaştırılmalı?", "choices": ["A ve B", "A ve C", "B ve C", "Yalnız B"], "correctAnswer": 1, "explanation": "A ve C aynı anda alınan sıcaklık ölçümleridir. B, gölgedeki taşın büyüklüğünü anlatır; sıcaklık sorusunu cevaplamaz.", "visual": null, "image": "images/tests/g3-discovery-stone-temperature.svg", "imageAlt": "A: Güneşteki taş: 23 derece B: Gölgedeki taş: 8 cm uzunluk C: Gölgedeki taş: 17 derece"},
      10: {"question": "Ölçüm bitince bir öğrenci arkadaşına sonucu anlatıyor. Kartlardan hangisi hem ne ölçüldüğünü hem sonucu söylüyor?", "choices": ["A kartı", "C kartı", "B kartı", "Kartların hepsi ölçüm sonucunu veriyor."], "correctAnswer": 2, "explanation": "B hem neyin ölçüldüğünü hem sayıyı ve birimi veriyor. Böylece arkadaşları 7 santimetrenin neye ait olduğunu anlar.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-10.svg", "imageAlt": "A: 7 santimetre. B: Masadaki tüy 7 santimetre. C: Masadaki tüyü ölçtüm."},
    },
    orta: {
      1: {"question": "Sınıf, rüzgârın karton şeritleri hangi yöne çevirdiğini iki noktada gözlemliyor. Kartlardan hangi karşılaştırma yapılabilir?", "choices": ["İki şerit de aynı yöne döndü.", "A şeridi doğuya, B şeridi batıya döndü.", "İkisi de batıya döndü.", "B hiç hareket etmedi."], "correctAnswer": 1, "explanation": "A’da yön oku doğuyu, B’de batıyı gösteriyor. Bu yüzden iki şerit, gözlem anında farklı yönlere dönmüş.", "visual": null, "image": "images/tests/g3-discovery-wind-sample.svg", "imageAlt": "A • Oyun alanı: Şerit doğuya döndü: → B • Bahçe girişi: Şerit batıya döndü: ←"},
      2: {"question": "Ece ‘Çizgili kumaşın suyu daha hızlı emeceğini düşünüyorum’ diyor. Sonra kumaşlara eşit miktarda su damlatıp süre tutuyor. Kartlardan hangisi deneyden SONRA elde edilen kayıttır?", "choices": ["A kartı", "B kartı", "C kartı", "A ve B kartları"], "correctAnswer": 2, "explanation": "A soruyu, B deneyden önceki tahmini verir. C ölçülmüş süreleri gösterdiği için deneyin sonucudur.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-2.svg", "imageAlt": "A • Soru: Hangi kumaş suyu daha hızlı emer? B • Beklenti: Çizgili kumaş daha hızlı olabilir. C • Kronometre kaydı: Çizgili 8 sn, düz 5 sn."},
      3: {"question": "Aynı boyda iki kâğıtla yapılan köprüler aynı aralığı kapatıyor; küpler eşit ağırlıkta. Karttaki denemede hangi sonuç destekleniyor?", "choices": ["Düz kâğıt daha çok küp taşıdı.", "İki köprü aynı sayıda küp taşıdı.", "Her katlı kâğıt her ağırlığı taşır.", "Katlı kâğıt, bu denemede 2 küp daha çok taşıdı."], "correctAnswer": 3, "explanation": "Katlı kâğıt 4, düz kâğıt 2 küp taşıdı. Fark 4−2=2 küptür. Bu sonuç denenen iki köprü için geçerlidir.", "visual": null, "image": "images/tests/g3-discovery-paper-bridges.svg", "imageAlt": "Düz kâğıt köprü 2 küp, katlı kâğıt köprü 4 küp taşıdı. İki köprü de eşit aralıklı desteklerin üzerinde."},
      4: {"question": "Bir öğrenci üç gün aynı saatte toprak sıcaklığını izliyor. Ölçüm tablosunda boş kalan yere hangisini yazarsa kesin olmayan bir sayı vermemiş olur?", "choices": ["Ölçüm kaydı yok.", "17 °C", "19 °C", "0 °C"], "correctAnswer": 0, "explanation": "İkinci günün değeri tabloda yok. İlk ve son günün sayılarına bakıp eksik değeri kesin bilemeyiz. ‘Kayıt yok’ notu, bilinmeyen bir değeri sıfırdan ve tahminden ayırır.", "visual": null, "image": "images/tests/g3-discovery-missing-entry.svg", "imageAlt": "1. gün • 09.00: 17 °C 2. gün • 09.00: … 3. gün • 09.00: 19 °C"},
      5: {"question": "Bir sınıf model su yolundan geçen suyun döküldüğü yeri araştırıyor. Görseldeki hangi iki kayıt, kanal eğimi değişmeden su miktarının etkisini karşılaştırmaya uygundur?", "choices": ["A ve C", "A ve B", "B ve C", "Yalnız C"], "correctAnswer": 1, "explanation": "A ve B’de kanal düz; verilen su 1 bardaktan 2 bardağa çıkmış. C’de eğim de farklı olduğu için eğimle su miktarının etkisi birbirine karışabilir.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-5.svg", "imageAlt": "A: Düz kanal, 1 bardak su B: Düz kanal, 2 bardak su C: Eğimli kanal, 2 bardak su"},
      6: {"question": "Sınıf, ‘Bu kâğıt uçak en uzağa gider’ tahminini kontrol ediyor. Uçakların aynı çizgiden atılmasını neden ister?", "choices": ["Ölçülen yolun hepsi sıfır olsun diye", "Her uçak aynı uzaklığa gitsin diye", "Başlangıç yerinin karşılaştırmayı değiştirmemesi için", "Uçakların nasıl katlandığının önemi kalmasın diye"], "correctAnswer": 2, "explanation": "Bir uçak daha ileriden başlarsa daha uzağa gitmiş gibi görünebilir. Aynı başlangıç, atış uzaklıklarını daha adil karşılaştırmaya yardım eder.", "visual": null, "image": null, "imageAlt": null},
      7: {"question": "İki öğrenci bir modelin neden devrildiği konusunda farklı düşünüyor. Biri ‘arkadaşım farklı düşünüyor diye onun notuna bakmayalım’ diyor. Bilimsel çalışmaya hangi tepki daha uygundur?", "choices": ["İlk fikri en yüksek sesle savunmak", "Yalnız kendi fikrini destekleyen notları seçmek", "İki fikri de kaydetmeden bırakmak", "İki fikri dinleyip gözlemle ayrı ayrı sınamak"], "correctAnswer": 3, "explanation": "Farklı düşünceler araştırılabilir. Önce fikirleri dinleyip her birini gözlemle sınamak, hangisinin daha iyi desteklendiğini görmeye yardım eder.", "visual": null, "image": null, "imageAlt": null},
      8: {"question": "Sınıfta hazırlanan bir model okul bahçesindeki suyun hangi yöne akabileceğini gösteriyor. İki kartı karşılaştırınca modelin hangi sınırı anlaşılır?", "choices": ["Akış yönünü gösterebilir ama gerçek bahçedeki su miktarını söylemez.", "Gerçek bahçedeki su miktarını ve yönünü kesin gösterir.", "Yağmurun ne zaman başlayacağını gösterir.", "Gerçek bahçedeki her taşı ve bitkiyi gösterir."], "correctAnswer": 0, "explanation": "Maket, eğimi ve yönü gösteriyor. Fakat içinde gerçek yağışın miktarı ölçülmemiş. Model bazı özellikleri canlandırır, her ayrıntıyı vermez.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-8.svg", "imageAlt": "Gerçek bahçe: Yağmur miktarı ölçülmedi. Küçük model: Eğim ve akış yönü gösterildi."},
      9: {"question": "İki öğrenci aynı kitabın kalınlığını ölçüyor. Birinin cetvelinde başlangıç 0’da, diğerinde 1 cm çizgisinde. Ölçüleri birleştirmeden önce ne yapmaları gerekir?", "choices": ["Daha büyük sayıyı doğru kabul etmeleri", "Ölçme biçimlerini kontrol edip aynı başlangıçla ölçmeyi tekrarlamaları", "Daha eski cetveli doğru saymaları", "Sonuçları aradaki farkı yazmadan silmeleri"], "correctAnswer": 1, "explanation": "Başlangıç farklı olursa son çizgiyi doğrudan okumak sonuçları değiştirir. Aynı yerden başlayarak yeniden ölçmek, farkın yöntemden gelip gelmediğini kontrol eder.", "visual": null, "image": null, "imageAlt": null},
      10: {"question": "Görselde iki araştırma grubunun notları var. İki grubun kayıtları birlikte okununca bilimsel çalışmayla ilgili hangi çıkarım destekleniyor?", "choices": ["Bilimsel araştırmada herkes aynı aracı kullanır.", "Sonuçlar aynı değilse kayıt tutulmaz.", "Farklı konularda çalışan kişiler sonuçlarını yeniden kontrol edebilir.", "Ölçüm tekrarlanınca sonuç her zaman ilkinden farklı olur."], "correctAnswer": 2, "explanation": "Biri boyu, diğeri zamanı ölçüyor. Araçları ve konuları farklı ama her ikisi de ölçümü tekrarlayıp kontrol etmiş. Kartlar, yöntemin farklı konularda kullanılabildiğini gösterir.", "visual": null, "image": "images/tests/3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-10.svg", "imageAlt": "Fidan grubu: Boyu cetvelle yeniden ölçtü. Parkur grubu: Süreyi saatle yeniden ölçtü."},
    },
  };
  const builders={kolay:easy,orta:medium,zor:hard}, tests=[];
  Object.keys(topics).forEach(function(topic){ const t=topics[topic]; difficulties.forEach(function(difficulty){
    const slug="3-sinif-fen-bilimleri-"+topic+"-"+difficulty+"-test-1";
    const questions=builders[difficulty](t).map(function(question,index){ question.id=index+1; question.question="3. sınıf Fen "+difficulty+" — "+t.name+": "+question.question; if(question.visual){question.image="images/tests/"+slug+"-soru-"+(index+1)+".svg";question.imageAlt=question.visual.title;} return question; });
    if(difficulty==='zor' && observationRepairs[topic]) Object.assign(questions[0], observationRepairs[topic]);
    if(difficulty==='zor' && observationInterpretations[topic]) {
      const item=observationInterpretations[topic];
      Object.assign(questions[2], {
        explanation:item.explanation,
        visual:{type:'observationInterpretation',title:'Gözlem ve yorum',data:{first:item.observation,second:item.interpretation}},
        imageAlt:'Gözlem: '+item.observation+' Yorum: '+item.interpretation
      });
    }
    if(difficulty==='zor' && evidenceRecords[topic]) {
      const record=evidenceRecords[topic];
      const correct=topic==='canlilarin-yasam-alanlarina-yolculuk'
        ? 'Canlıları rahatsız etmeden yeni gözlemler yapıp kayıtlarla karşılaştırmak'
        : 'Benzer koşullarda yeni gözlemler yapıp kayıtlarla karşılaştırmak';
      Object.assign(questions[8], {
        question:record.question,
        choices:[correct,'Kayıtları silmek','Sonuçları ters yazmak','Gözlem yapmayı bırakmak'],
        correctAnswer:0,explanation:record.explanation,
        visual:{type:'observationRecords',title:'Gözlem kayıtları',data:{first:record.first,second:record.second}},
        imageAlt:'Gözlem kayıtları. '+record.first+' '+record.second
      });
    }
    if(topic==='canlilarin-yasam-alanlarina-yolculuk' && difficulty==='zor') {
      Object.assign(questions[0], {
        question:'Bir öğrenci bir gölette su bitkileri, kurbağalar ve böcekler gözlemliyor. Bu gözleme dayanarak hangi sonuca ulaşabilir?',
        choices:['Aynı yaşam alanında farklı canlılar bulunabilir.','Bütün kurbağalar bu gölette yaşar.','Göletteki bütün bitkiler aynı türdendir.','Göletteki canlılar yaşam alanlarını terk etmiştir.'],
        correctAnswer:0,
        explanation:'Gözlemde su bitkileri, kurbağalar ve böcekler aynı gölette görülmüştür. Bu, aynı yaşam alanında farklı canlıların bulunabileceğini gösterir.'
      });
    }
    if(topic==='bilimsel-kesif-yolculugu' && discoveryRevisions[difficulty]) {
      for(const [n,revision] of Object.entries(discoveryRevisions[difficulty])) Object.assign(questions[Number(n)-1],revision);
    }
    tests.push({classLevel:3,subject:"fen-bilimleri",subjectName:"Fen Bilimleri",topic:topic,topicName:t.name,difficulty:difficulty,testNumber:1,slug:slug,pageUrl:"tests/"+slug+".html",questions:questions});
  }); });
  window.TESTCOZ_TESTS=(window.TESTCOZ_TESTS||[]).concat(tests);
})();
