/* 4. sınıf ders testleri — genişletilebilir ortak veri üreticisi. */
(function () {
  const levels=["kolay","orta","zor"], tests=[];
  function q(text,choices,correct,explanation){
    // Sabit soru metni aynı sırayı üretir; doğru şık sürekli ilk sırada kalmaz.
    const offset=Array.from(text).reduce((sum,c)=>sum+c.codePointAt(0),0)%choices.length;
    const ordered=choices.slice(offset).concat(choices.slice(0,offset));
    return {question:text,choices:ordered,correctAnswer:ordered.indexOf(correct),explanation,image:null};
  }
  function add(subject,subjectName,topic,topicName,difficulty,questions){
    const slug="4-sinif-"+subject+"-"+topic+"-"+difficulty+"-test-1";
    questions.forEach((x,i)=>{x.id=i+1;x.question="4. sınıf "+subjectName+" "+difficulty+" — "+topicName+": "+x.question;});
    tests.push({classLevel:4,subject,subjectName,topic,topicName,difficulty,testNumber:1,slug,pageUrl:"tests/"+slug+".html",questions});
  }
  function verbal(c,difficulty){
    const e=c.example, f=c.fact, w=c.wrong, a=c.action, r=c.result, term=c.term, meaning=c.meaning;
    const sets={
      kolay:[
        q("“"+term+"” ne demektir?",[meaning,f,e,r],meaning,"Doğru anlam: "+meaning+"."),
        q("Hangisi doğru bir örnektir?",[e,w,"Kuralı yok saymak","Konuyu değiştirmek"],e,"Doğru örnek “"+e+"” ifadesidir."),
        q("Aşağıdaki bilgilerden hangisi doğrudur?",[f,w,"Her durum aynıdır.","Kanıta gerek yoktur."],f,f),
        q("Hangisi yanlış bir uygulamadır?",[w,e,a,"Kurala uygun davranmak"],w,"Yanlış uygulama “"+w+"” ifadesidir."),
        q("“"+a+"” davranışının sonucu hangisidir?",[r,"Bilginin kaybolması","Konunun değişmesi","Çalışmanın yarım kalması"],r,"Beklenen sonuç: "+r+"."),
        q("Bu konuyla ilgili anahtar kavram hangisidir?",[term,"rastlantı","ilgisizlik","belirsizlik"],term,"Anahtar kavram “"+term+"”dir."),
        q("Doğru bilgi ile örnek hangi seçenekte birlikte verilmiştir?",[f+" — "+e,w+" — "+e,f+" — "+w,meaning+" — "+w],f+" — "+e,"Bilgi ve uygun örnek doğru eşleştirilmiştir."),
        q("Bu konuda yapılması gereken davranış hangisidir?",[a,w,"Bilgiyi gizlemek","Kuralları önemsememek"],a,"Uygun davranış “"+a+"”dır."),
        q("Hangi sonuç olumlu ve konuya uygundur?",[r,"Sorunun büyümesi","Kaynakların boşa kullanılması","Yanlış bilginin yayılması"],r,"Olumlu sonuç “"+r+"”dır."),
        q("Konuyu en iyi özetleyen ifade hangisidir?",[f,w,"Yalnız ayrıntılar önemlidir.","Her cevap tahminle bulunur."],f,"Ana düşünce doğru bilgide verilmiştir.")],
      orta:[
        q("“"+e+"” örneğinden hangi sonuca ulaşılır?",[f,w,"Konu hakkında sonuç çıkarılamaz.","Bütün kurallar geçersizdir."],f,"Örnek, doğru bilgiyi destekler."),
        q("Bir öğrenci “"+w+"” diyor. Bu ifade nasıl düzeltilmelidir?",[f,w+" ifadesini doğru kabul ederek",e+" örneğini yanlış sayarak",a+" davranışından vazgeçerek"],f,"Yanlış ifade doğru bilgiyle düzeltilir."),
        q("“"+term+"” kavramı ile “"+meaning+"” arasında nasıl bir ilişki vardır?",["Kavram ve anlam ilişkisi","Neden ve ilgisiz sonuç","İki zıt yanlış","Başlık ve sayfa numarası"],"Kavram ve anlam ilişkisi","İkinci ifade kavramın anlamını verir."),
        q("Doğru uygulama sırası hangisidir?",[a+" → "+r,w+" → "+r,r+" → "+a,w+" → "+f],a+" → "+r,"Doğru davranış uygun sonucu doğurur."),
        q("Hangisi verilen kurala uygun değildir?",[w,e,a,f],w,"Kurala uymayan seçenek “"+w+"”dır."),
        q("Bir açıklamayı güçlendiren kanıt hangisidir?",[e,w,"Kişisel ve ilgisiz görüş","Ölçülmemiş tahmin"],e,"Konuya uygun örnek açıklamayı destekler."),
        q("“"+a+"” neden yapılmalıdır?",[r,"Yanlış bilgiyi artırmak","Sorunu gizlemek","Konuyu dağıtmak"],r,"Davranışın amacı olumlu sonuca ulaşmaktır."),
        q("Hangi karşılaştırma doğrudur?",[e+" doğrudur; "+w+" yanlıştır.",w+" doğrudur; "+e+" yanlıştır.","İki ifade de yanlıştır.","İki ifade de doğrudur."],e+" doğrudur; "+w+" yanlıştır.","İlk örnek konuya uygundur; karşıt uygulama temel bilgiyle çelişir."),
        q("Bu konuda karar verirken önce neye bakılmalıdır?",[f,w,term+" kavramını yok saymaya",e+" örneğinin tersini yapmaya"],f,"Karar doğru bilgiye dayanmalıdır."),
        q("En uygun çıkarım hangisidir?",[a+" yapıldığında "+r+".",w+" her zaman yararlıdır.","Kuralların etkisi yoktur.","Örnekler bilgi vermez."],a+" yapıldığında "+r+".","Davranış ile sonucu doğru ilişkilendirir.")],
      zor:[
        q("Bir durum hem “"+e+"” hem “"+a+"” içeriyor. En kapsamlı sonuç hangisidir?",[f+" Böylece "+r+".",w,"Konu değişmiştir.","Hiçbir sonuç çıkarılamaz."],f+" Böylece "+r+".","Bilgi, örnek ve sonuç birlikte değerlendirilmiştir."),
        q("Hangisi gerekçesiyle birlikte doğrudur?",[a+"; çünkü "+r+".",w+"; çünkü doğrudur.","Kural yoktur; çünkü örnek vardır.","Kanıt gereksizdir; çünkü tahmin yeterlidir."],a+"; çünkü "+r+".","Davranış ve gerekçesi uyumludur."),
        q("“"+w+"” görüşünün hatası nedir?",[f+" bilgisiyle çelişmesi","Çok fazla kanıt içermesi","Doğru örnek vermesi","Olumlu sonuç göstermesi"],f+" bilgisiyle çelişmesi","Yanlış görüş temel bilgiyle çelişir."),
        q("Yeni bir durumda uygulanabilecek en iyi ilke hangisidir?",[f,w,"Her koşulda rastgele davranmak","Sonucu kanıtsız değiştirmek"],f,"Doğru bilgi yeni durumlara aktarılabilir."),
        q("Bir sorun “"+a+"” yoluyla çözülüyor. Çözümün başarılı olduğunu ne gösterir?",[r,w,"Sorunun büyümesi","Bilginin azalması"],r,"Başarı uygun sonuçla anlaşılır."),
        q("Hangi seçenek neden-sonuç ilişkisini ters kurmuştur?",[r+" olduğu için "+a,w+" olduğu için sorun büyüdü",a+" yapıldığı için "+r,f+" olduğu için doğru karar verildi"],r+" olduğu için "+a,"Bu seçenekte sonuç nedenmiş gibi verilmiştir."),
        q("Kavram haritasının merkezine hangisi yazılmalıdır?",[term,w,e,r],term,"Bütün bilgiler anahtar kavramla ilişkilidir."),
        q("İki görüşten hangisi kanıta daha uygundur?",["“"+f+"” diyen öğrenci","“"+w+"” diyen öğrenci","Kanıt kullanmayan öğrenci","Konuyu değiştiren öğrenci"],"“"+f+"” diyen öğrenci","Doğru bilgi kanıtlarla uyumludur."),
        q("Uygulama geliştirilmek istenirse ne yapılmalıdır?",[a+" ve sonucu değerlendirmek",w,"Kuralları kaldırmak","Yanlış bilgiyi çoğaltmak"],a+" ve sonucu değerlendirmek","Uygulama sonuçları değerlendirilerek geliştirilir."),
        q("Konuyla ilgili genel yargı hangisidir?",[f+" Uygun davranış "+r+".",w,"Örnekler gereksizdir.","Her yanlış sonuç doğrudur."],f+" Uygun davranış "+r+".","Bilgi ve sonuç birlikte doğru bir genel yargı oluşturur.")]
    };
    return sets[difficulty];
  }

  const verbalSubjects={
    turkce:{name:"Türkçe",topics:{
      "okuma-anlama":{name:"Okuma Anlama",term:"ana fikir",meaning:"metnin vermek istediği temel düşünce",fact:"Başlık, konu ve ana fikir metinle uyumlu olmalıdır.",example:"Metindeki olayları oluş sırasına göre anlatmak",wrong:"Metinde olmayan bilgiyi varmış gibi söylemek",action:"metni dikkatle okuyup önemli ayrıntıları belirlemek",result:"metni doğru anlamak"},
      "soz-varligi":{name:"Söz Varlığı",term:"eş anlamlı",meaning:"yazılışları farklı, anlamları aynı veya yakın sözcükler",fact:"Sözcüğün anlamı cümledeki kullanımına göre belirlenebilir.",example:"cevap — yanıt",wrong:"uzun — kısa sözcüklerini eş anlamlı saymak",action:"bilinmeyen sözcüğün anlamını sözlükten kontrol etmek",result:"sözcükleri doğru anlamda kullanmak"},
      "cumle-bilgisi":{name:"Cümle Bilgisi",term:"cümle",meaning:"duygu, düşünce veya yargı bildiren söz dizisi",fact:"Kurallı cümlede yüklem genellikle sondadır.",example:"Çocuklar bahçede neşeyle oynadı.",wrong:"Bahçede neşeyle çocuklar.",action:"sözcükleri anlamlı ve kurallı sıraya koymak",result:"açık ve anlaşılır cümle kurmak"},
      "yazim-kurallari":{name:"Yazım Kuralları",term:"özel ad",meaning:"tek bir varlığı karşılayan ad",fact:"Kişi ve yer adları büyük harfle başlar.",example:"Ankara Türkiye'nin başkentidir.",wrong:"ayşe pazartesi günü izmire gitti.",action:"özel adları ve cümle başlangıçlarını büyük harfle yazmak",result:"yazım yanlışlarını önlemek"},
      "noktalama-isaretleri":{name:"Noktalama İşaretleri",term:"soru işareti",meaning:"soru bildiren cümlelerin sonuna konan işaret",fact:"Tamamlanmış cümlelerin sonunda uygun noktalama işareti bulunur.",example:"Bugün bizimle gelir misin?",wrong:"Eyvah, otobüsü kaçırdık.",action:"cümlenin anlamına uygun noktalama işaretini seçmek",result:"metnin doğru ve kolay okunmasını sağlamak"}}},
    "hayat-bilgisi":{name:"Hayat Bilgisi",topics:{
      "birey-ve-toplum":{name:"Birey ve Toplum",term:"sorumluluk",meaning:"kişinin üzerine düşen görevi yerine getirmesi",fact:"Farklılıklara saygı toplumsal uyumu güçlendirir.",example:"Grup çalışmasında görevini zamanında tamamlamak",wrong:"Arkadaşının düşüncesiyle alay etmek",action:"hakları kullanırken başkalarının haklarına saygı göstermek",result:"adil ve huzurlu bir ortam oluşturmak"},
      "saglikli-yasam":{name:"Sağlıklı Yaşam",term:"dengeli beslenme",meaning:"farklı besin gruplarından yeterli miktarda tüketme",fact:"Uyku, hareket, temizlik ve beslenme sağlığı birlikte etkiler.",example:"Kahvaltıda yumurta, peynir, sebze ve ekmek tüketmek",wrong:"Her öğünde yalnız şekerli yiyecek yemek",action:"düzenli hareket edip kişisel temizliğe dikkat etmek",result:"beden ve zihin sağlığını korumak"},
      "guvenli-yasam":{name:"Güvenli Yaşam",term:"acil durum",meaning:"hızlı ve doğru davranmayı gerektiren tehlikeli durum",fact:"Tehlike anında sakin kalıp güvenilir yetişkinden yardım istenir.",example:"Yaya geçidinde ışıkları kontrol ederek karşıya geçmek",wrong:"Tanımadığı kişinin aracına binmek",action:"riskleri önceden fark edip güvenlik kurallarına uymak",result:"kazaları ve zararları azaltmak"},
      "doga-ve-cevre":{name:"Doğa ve Çevre",term:"geri dönüşüm",meaning:"atıkların yeniden kullanılabilir maddeye dönüştürülmesi",fact:"Doğal kaynakları ölçülü kullanmak çevreyi korur.",example:"Kâğıt, cam ve plastiği ayrı kutulara atmak",wrong:"Atıkları dereye bırakmak",action:"su ve elektriği gereksiz yere kullanmamak",result:"kaynakları gelecek kuşaklara aktarmak"}}},
    "fen-bilimleri":{name:"Fen Bilimleri",topics:{
      "yer-kabugu-ve-dunyanin-hareketleri":{name:"Yer Kabuğu ve Dünya'nın Hareketleri",term:"dönme",meaning:"Dünya'nın kendi ekseni çevresindeki hareketi",fact:"Dünya'nın kendi ekseni etrafında dönmesi gece ve gündüzü oluşturur.",example:"Güneş'in gün içinde farklı konumlarda görünmesi",wrong:"Mevsimlerin Dünya'nın günlük dönüşüyle oluştuğunu söylemek",action:"Dünya'nın hareketlerini model üzerinde incelemek",result:"günlük ve yıllık değişimleri açıklamak"},
      "besinlerimiz":{name:"Besinlerimiz",term:"besin içeriği",meaning:"besinlerde bulunan protein, karbonhidrat, yağ, vitamin, su ve mineraller",fact:"Farklı besin içerikleri vücutta farklı görevler üstlenir.",example:"Büyüme için protein içeren besinler tüketmek",wrong:"Sağlık için yalnız tek tür besin yemek",action:"taze ve çeşitli besinleri uygun miktarda seçmek",result:"dengeli ve sağlıklı beslenmek"},
      "kuvvetin-etkileri":{name:"Kuvvetin Etkileri",term:"kuvvet",meaning:"cisimlere uygulanan itme veya çekme",fact:"Kuvvet cismin hızını, yönünü veya şeklini değiştirebilir.",example:"Frene basınca bisikletin yavaşlaması",wrong:"Kuvvetin hareket üzerinde etkisi olmadığını söylemek",action:"itme ve çekmenin etkilerini güvenli deneyle gözlemek",result:"hareket değişikliklerini açıklamak"},
      "maddenin-ozellikleri":{name:"Maddenin Özellikleri",term:"madde",meaning:"kütlesi ve hacmi olan varlık",fact:"Maddeler hâl, sertlik, esneklik ve suda yüzme gibi özelliklerle tanınabilir.",example:"Suyun bulunduğu kabın şeklini alması",wrong:"Bütün maddelerin aynı özellikte olduğunu söylemek",action:"maddeleri gözlenebilir özelliklerine göre sınıflandırmak",result:"uygun kullanım alanını belirlemek"},
      "aydinlatma-ve-ses-teknolojileri":{name:"Aydınlatma ve Ses Teknolojileri",term:"ışık kirliliği",meaning:"gereksiz ve yanlış yönlendirilmiş yapay ışık",fact:"Uygun aydınlatma göz sağlığını korur ve enerji tasarrufu sağlar.",example:"Çalışma masasını yeterli ve doğru yönden aydınlatmak",wrong:"Gereksiz lambaları gece boyunca açık bırakmak",action:"ışık ve ses araçlarını amacına uygun kullanmak",result:"sağlığı ve çevreyi korumak"},
      "insan-ve-cevre":{name:"İnsan ve Çevre",term:"çevre kirliliği",meaning:"doğal ortamın zararlı atık ve etkilerle bozulması",fact:"İnsan faaliyetleri çevreyi olumlu veya olumsuz etkileyebilir.",example:"Ağaçlandırma çalışmasına katılmak",wrong:"Pilleri evsel atıklarla birlikte çöpe atmak",action:"atıkları azaltıp canlıların yaşam alanlarını korumak",result:"sürdürülebilir bir çevre oluşturmak"},
      "basit-elektrik-devreleri":{name:"Basit Elektrik Devreleri",term:"kapalı devre",meaning:"elektrik akımının kesintisiz dolaşabildiği devre",fact:"Pil, ampul, kablo ve anahtar basit devrenin elemanlarıdır.",example:"Kablolar doğru bağlanınca ampulün yanması",wrong:"Devrede bağlantı olmadan ampulün yanacağını söylemek",action:"devre elemanlarını doğru ve güvenli biçimde bağlamak",result:"çalışan bir elektrik devresi kurmak"}}},
    "sosyal-bilgiler":{name:"Sosyal Bilgiler",topics:{
      "birey-ve-toplum":{name:"Birey ve Toplum",term:"kimlik",meaning:"kişiyi tanımlayan özelliklerin bütünü",fact:"İlgi, yetenek ve özellikler bireyden bireye farklılık gösterebilir.",example:"Farklı düşünceleri saygıyla dinlemek",wrong:"Herkesin aynı yeteneğe sahip olduğunu düşünmek",action:"kendi özelliklerini tanıyıp farklılıklara saygı göstermek",result:"öz güveni ve toplumsal uyumu geliştirmek"},
      "kultur-ve-miras":{name:"Kültür ve Miras",term:"kültürel miras",meaning:"geçmiş kuşaklardan kalan ortak değerler",fact:"Sözlü tarih geçmişle ilgili bilgi edinme yollarından biridir.",example:"Aile büyüğünden geçmiş bayramları dinleyip kaydetmek",wrong:"Tarihî eserleri korumamak",action:"kültürel değerleri araştırıp özenle korumak",result:"geçmiş ile gelecek arasında bağ kurmak"},
      "insanlar-yerler-ve-cevreler":{name:"İnsanlar, Yerler ve Çevreler",term:"kroki",meaning:"bir yerin kuş bakışı ve kabataslak çizimi",fact:"Yönler ve semboller çevremizdeki yerleri tarif etmeyi kolaylaştırır.",example:"Okulun yerini krokide sembolle göstermek",wrong:"Kuzey ile güneyi aynı yön saymak",action:"yön ve konum bilgilerini doğru kullanmak",result:"çevrede güvenli biçimde yol bulmak"},
      "bilim-teknoloji-ve-toplum":{name:"Bilim, Teknoloji ve Toplum",term:"teknoloji",meaning:"insan ihtiyaçlarına çözüm üreten araç ve yöntemler",fact:"Teknolojik ürünler zaman içinde ihtiyaçlara göre değişir.",example:"İnternette kişisel bilgileri paylaşmamak",wrong:"Her internet bilgisini doğru kabul etmek",action:"teknolojiyi güvenli, bilinçli ve ölçülü kullanmak",result:"yarar sağlarken risklerden korunmak"},
      "uretim-dagitim-ve-tuketim":{name:"Üretim, Dağıtım ve Tüketim",term:"ihtiyaç",meaning:"yaşamı sürdürmek için gerekli olan şey",fact:"Bilinçli tüketici ihtiyaçlarını önceliklendirip bütçesini planlar.",example:"Alışverişten önce ihtiyaç listesi hazırlamak",wrong:"Son kullanma tarihine bakmadan ürün almak",action:"ürünün fiyatını, kalitesini ve etiketini incelemek",result:"kaynakları bilinçli kullanmak"},
      "etkin-vatandaslik":{name:"Etkin Vatandaşlık",term:"katılım",meaning:"ortak karar ve çalışmalara sorumlulukla dahil olma",fact:"Çocukların hakları yanında sorumlulukları da vardır.",example:"Sınıf başkanlığı seçiminde oy kullanmak",wrong:"Ortak kuralları yalnız başkalarının görevi saymak",action:"görüşünü saygıyla paylaşarak ortak kararlara katılmak",result:"demokratik yaşamı güçlendirmek"},
      "kuresel-baglantilar":{name:"Küresel Bağlantılar",term:"ülke",meaning:"sınırları ve yönetimi olan bağımsız toprak bütünü",fact:"Ülkeler kültür, ürün ve bilgi alışverişi yapar.",example:"Farklı ülkelerin çocuk oyunlarını karşılaştırmak",wrong:"Bütün kültürlerin tamamen aynı olduğunu söylemek",action:"farklı kültürleri merak edip saygıyla tanımak",result:"dünya kültürleriyle olumlu bağ kurmak"}}},
    ingilizce:{name:"İngilizce",topics:{
      "classroom-rules":{name:"Classroom Rules",term:"Be quiet, please.",meaning:"Lütfen sessiz ol.",fact:"We use classroom rules to learn safely and respectfully.",example:"Raise your hand before speaking.",wrong:"Run and shout during the lesson.",action:"follow the teacher's instructions",result:"create a safe classroom"},
      nationality:{name:"Nationality",term:"nationality",meaning:"milliyet",fact:"We ask “Where are you from?” to learn someone's country.",example:"I am from Türkiye. I am Turkish.",wrong:"I am Türkiye years old.",action:"use country and nationality words correctly",result:"introduce people clearly"},
      "cartoon-characters":{name:"Cartoon Characters",term:"can",meaning:"-ebilmek, yapabilmek",fact:"We use “can” and “can't” to talk about abilities.",example:"The hero can fly but can't swim.",wrong:"She can to jump high.",action:"describe a character's abilities",result:"make correct ability sentences"},
      "free-time":{name:"Free Time",term:"free time",meaning:"boş zaman",fact:"We use like and dislike to talk about favourite activities.",example:"I like riding my bike after school.",wrong:"I likes play chess.",action:"tell friends about favourite activities",result:"communicate likes and dislikes"},
      "my-day":{name:"My Day",term:"quarter past",meaning:"çeyrek geçiyor",fact:"Daily routines are often told with clock times.",example:"I get up at seven o'clock.",wrong:"I breakfast at eight o'clock.",action:"put daily activities in time order",result:"describe a daily routine clearly"},
      "fun-with-science":{name:"Fun with Science",term:"experiment",meaning:"deney",fact:"Simple science instructions use action words such as mix, pour and observe.",example:"Pour the water and observe the colour.",wrong:"Drink the experiment mixture.",action:"follow safe experiment instructions",result:"observe changes safely"}}}
  };
  // Each item supplies its own passage, so it remains usable in mixed and review modes.
  const readingEasy=[
    q("“Duru teneffüste bahçeye çıktı. Tahta sıranın altında mavi bir suluk buldu. Suluğu nöbetçi öğretmene verdi.”\nDuru suluğu nerede buldu?",
      ["Tahta sıranın altında","Nöbetçi öğretmenin yanında","Sınıf kapısının önünde","Bahçe duvarının üstünde"],
      "Tahta sıranın altında","İkinci cümlede suluğun yeri açıkça söylenir. Duru suluğu öğretmene verdi ama öğretmenin yanında bulmadı."),
    q("“Berk önce iki dilim ekmek çıkardı. Ardından ekmeğin arasına peynir koydu. Son olarak sandviçi beslenme çantasına yerleştirdi.”\nBerk en son ne yaptı?",
      ["Sandviçi beslenme çantasına yerleştirdi.","Ekmek dilimlerini çıkardı.","Peyniri ekmeğin arasına koydu.","Sandviçi ikiye böldü."],
      "Sandviçi beslenme çantasına yerleştirdi.","“Son olarak” sözü en son yapılan işi bildirir. Bu sözden sonra sandviçin çantaya yerleştirildiği yazıyor."),
    q("“Öğretmen, yağmur nedeniyle okul bahçesinde yapılacak okuma etkinliğini sınıfa taşıdı. Öğrenciler kitaplarını yanlarına alıp sınıftaki minderlere oturdu.”\nOkuma neden sınıfta yapıldı?",
      ["Yağmur yağdığı için","Öğrenciler kitap getirmediği için","Bahçede okuma bitmiş olduğu için","Öğrenciler minderleri dışarı taşıdığı için"],
      "Yağmur yağdığı için","“Yağmur nedeniyle” ifadesi yerin neden değiştiğini açıklar. Minderler sınıfta oturmak için kullanıldı; yer değişikliğinin nedeni değildi."),
    q("“Pelin, odasını toplamaya masadan başladı. Kalemlerini kutuya koydu, defterlerini rafa dizdi. Masasında resim yapmak için yer açıldı.”\nPelin masasını toplayınca ne oldu?",
      ["Resim yapabileceği boş bir yer açıldı.","Kalem kutusunda hiç yer kalmadı.","Defterlerini bulamaz oldu.","Yaptığı resmi duvara astı."],
      "Resim yapabileceği boş bir yer açıldı.","Son cümle toplamanın sonucunu söylüyor: Pelin’in masasında resim yapacak yeri oldu."),
    q("“Akşam olunca Ela, balkonundaki yemliğin yanına bir kap su koydu. Ertesi sabah iki serçe yemlikten yem yedi, ardından kaptan su içti.”\nBu metin için en uygun başlık hangisidir?",
      ["Balkondaki Kuş Misafirleri","Serçenin Yuva Yapması","Yağmurla Dolan Su Kabı","Kuş Seslerinin Anlamı"],
      "Balkondaki Kuş Misafirleri","Metin balkona gelen iki serçenin yem yiyip su içmesini anlatıyor. Yuva, yağmur veya kuş seslerinden söz edilmiyor."),
    q("“Babası eve dönünce Kerem kapıya koştu. Elinde kendi hazırladığı kart vardı. Kartı uzatıp ‘İyi ki doğdun!’ dedi.”\nKerem’in kartı hazırlamasının amacı nedir?",
      ["Babasının doğum gününü kutlamak","Babasını oyuna çağırmak","Babasına okuldan haber vermek","Babasına bir geziyi hatırlatmak"],
      "Babasının doğum gününü kutlamak","Kerem kartı verirken ‘İyi ki doğdun!’ diyor. Bu söz, kartı doğum gününü kutlamak için hazırladığını gösterir."),
    q("“Kulüp duyurusu: Çarşamba günü resim kulübü saat üçte başlayacak. Çalışma okulun sanat odasında yapılacak. Öğrenciler yanlarında boya kalemlerini getirecek.”\nDuyuruya göre öğrenciler yanlarında ne getirmelidir?",
      ["Boya kalemlerini","Resim defterlerini","Sulu boyalarını","Makaslarını"],
      "Boya kalemlerini","Son cümlede getirilecek eşya boya kalemleri olarak belirtilir. Diğer malzemeler duyuruda istenmiyor."),
    q("“Annesi ‘Biraz portakal alalım mı?’ diye sordu. Nehir gülümsedi ve çantasını açıp içinden üç portakal çıkardı. ‘Bunları sabah yanıma koymuştum,’ dedi.”\nNehir’in çantasını açmasının nedeni nedir?",
      ["Yanında zaten portakal olduğunu göstermek","Alışveriş listesini bulmak","Portakalları taşımak için yer açmak","Annesinden daha fazla portakal istemek"],
      "Yanında zaten portakal olduğunu göstermek","Nehir çantasından portakalları çıkarıyor ve onları sabah yanına aldığını söylüyor. Böylece annesi, yeniden portakal almalarına gerek olmadığını anlıyor."),
    q("“Bir öğrenci su şişesini okulda unuttu. Öğretmeni sınıfa dönüp sırasına bakmasını söyledi. Öğrenci şişeyi sıranın yanında buldu.”\nMetinde hangi bilgi verilmemiştir?",
      ["Su şişesinin rengi","Su şişesinin nerede bulunduğu","Öğrenciye kimin yol gösterdiği","Öğrencinin neyi unuttuğu"],
      "Su şişesinin rengi","Sıranın yanı, öğretmen ve unutulan su şişesi metinde geçiyor. Şişenin rengi söylenmiyor."),
    q("“Melis, uçurtmayı tek başına havalandıramadı. Arkadaşı rüzgâr çıkınca uçurtmayı kaldırdı, Melis de ipi tutup koştu. Uçurtma sonunda havalandı.”\nBu metni en iyi özetleyen cümle hangisidir?",
      ["Melis ve arkadaşı birlikte çalışarak uçurtmayı uçurdu.","Melis uçurtmayı onarmak için eve döndü.","Arkadaşı, Melis’e yeni bir uçurtma yaptı.","Melis rüzgâr kesilince uçurtmayı tek başına uçurdu."],
      "Melis ve arkadaşı birlikte çalışarak uçurtmayı uçurdu.","Melis önce tek başına başaramıyor. Arkadaşı uçurtmayı kaldırırken Melis ipi tutup koşuyor. Özet hem birlikte çalışmalarını hem de sonucu anlatmalıdır.")
  ];
  const readingMedium=[
    q("“Ada, apartmanın girişine bir kitap kutusu koydu. Kutuda ilk gün yalnızca üç kitap vardı. Bir hafta sonra komşular çocuk kitapları ve dergiler getirdi. Artık herkes bir kitap alıp yerine başka bir kitap bırakabiliyordu.”\nBu metnin ana düşüncesi hangisidir?",
      ["Kitap paylaşmak, bir mahallede okuma seçeneklerini çoğaltır.","Kitap kutusuna yalnızca çocuk kitapları konulmalıdır.","Okumak isteyenler önce kendi kitaplarını bitirmelidir.","Paylaşılan kitapların aynı gün geri getirilmesi gerekir."],
      "Kitap paylaşmak, bir mahallede okuma seçeneklerini çoğaltır.","Başta üç kitap olan kutuya komşular yeni kitaplar ve dergiler ekliyor. Metnin bütünü, komşuların paylaşarak daha çok okuma seçeneği oluşturduğunu anlatıyor."),
    q("“Otobüsten iner inmez yağmur başladı. Yağmur hafifleyince Eren duraktan çıktı ve fırına uğradı. Eve vardığında aldığı ekmeği masaya bıraktı.”\nEren fırına uğramadan hemen önce ne yaptı?",
      ["Duraktan çıktı.","Otobüsten indi.","Eve vardı.","Ekmeği masaya bıraktı."],
      "Duraktan çıktı.","İkinci cümlede Eren önce duraktan çıkıyor, ardından fırına uğruyor. Otobüsten inmesi daha önce, eve varması ise daha sonra gerçekleşiyor."),
    q("“Mina her gün suladığı saksıda bir türlü filiz göremiyordu. Öğretmeni saksının taş gibi sert toprağına dokundu ve ‘Önce toprağı biraz gevşetelim,’ dedi. Birkaç gün sonra saksıda küçük yeşil yapraklar belirdi.”\nÖğretmen saksıyla ilgili hangi sorunu fark etmiştir?",
      ["Toprağın çok sıkışmış olduğunu","Mina’nın sulamayı unuttuğunu","Saksının içinde çok sayıda filiz olduğunu","Saksının yerinin her gün değiştiğini"],
      "Toprağın çok sıkışmış olduğunu","Metin toprağı ‘taş gibi sert’ diye anlatıyor. Öğretmenin toprağı gevşetmeyi önermesi, sorunu toprağın sertliğinde gördüğünü gösteriyor."),
    q("“Defne, göl kenarına her gidişinde bir çizim yapıyordu. İlk çiziminde kıyıda çıplak dallar vardı. İkincisinde tomurcuklar açmıştı. Son çiziminde dallar yeşil yapraklarla doluydu.”\nBu metne en uygun başlık hangisidir?",
      ["Bir Göl Kıyısında Baharın İzleri","Defne’nin İlk Göl Yolculuğu","Göldeki Hayvanların Yuvaları","Bir Çizim Defteri Nasıl Hazırlanır?"],
      "Bir Göl Kıyısında Baharın İzleri","Çıplak dalların önce tomurcuklanıp sonra yapraklanması baharın ilerleyişini gösteriyor. Başlık hem göl kıyısını hem de üç çizimdeki değişimi kapsıyor."),
    q("“Geziye çıkmadan önce sınıf, müze broşürünü inceledi. Broşürde biletlerin girişte alındığı, çantaların dolaplara bırakıldığı ve pazartesi günleri müzenin kapalı olduğu yazıyordu.”\nAşağıdaki sorulardan hangisinin cevabı metinde yoktur?",
      ["Müzede fotoğraf çekilebilir mi?","Biletler nereden alınır?","Çantalar nereye bırakılır?","Müze hangi gün kapalıdır?"],
      "Müzede fotoğraf çekilebilir mi?","Broşürde bilet, çanta ve kapanış günü hakkında bilgi var. Fotoğraf çekmeye izin verilip verilmediğinden söz edilmiyor."),
    q("“Okulun bahar şenliğinde koro bahçede şarkı söyleyecekti. Rüzgâr o kadar kuvvetlendi ki nota kâğıtları havaya uçtu. Öğretmen koroyu salona aldı; gösteri orada devam etti.”\nKoronun salona alınmasının nedeni nedir?",
      ["Rüzgârın nota kâğıtlarını uçurması","Bahçedeki gösterinin sona ermesi","Koronun başka bir şarkı söylemek istemesi","Salondaki dinleyicilerin şarkıya katılması"],
      "Rüzgârın nota kâğıtlarını uçurması","Önce rüzgâr nota kâğıtlarını uçuruyor. Ardından öğretmen koroyu içeri alıyor. Salon bir sonuç, bahçedeki kuvvetli rüzgâr ise bu kararın nedeni."),
    q("“Sınıf, gezi için iki rota hazırladı. Kısa rota dere boyunca ilerliyordu ama orada dinlenmek için bank yoktu. Uzun rota çamlığın içinden geçiyor, iki ayrı bankın önünden devam ediyordu.”\nİki rota arasındaki farkı doğru anlatan seçenek hangisidir?",
      ["Dere rotası daha kısa, çamlık rotasında ise oturacak yer var.","Çamlık rotası daha kısa ama üzerinde bank yok.","İki rota da dereyi izliyor; yalnızca biri daha uzun.","İki rota da çamlıktan geçiyor; birinde daha çok bank var."],
      "Dere rotası daha kısa, çamlık rotasında ise oturacak yer var.","İkinci cümle kısa rotanın dere boyunca gittiğini, son cümle uzun rotada iki bank olduğunu söylüyor."),
    q("“Can sınıfın panosuna kendi yaptığı resmi asmak istedi. Panodaki boş yer küçüktü. Resmi katlamak yerine, küçük bir kâğıda aynı manzarayı yeniden çizdi.”\nCan’ın çözümünü en iyi anlatan cümle hangisidir?",
      ["Manzarayı, boş yere sığacak boyutta yeniden çizdi.","Resmi panoya asabilmek için ikiye katladı.","Panoda yer açmak için başka bir resmi çıkardı.","Manzara yerine daha önce çizdiği küçük bir resmi astı."],
      "Manzarayı, boş yere sığacak boyutta yeniden çizdi.","Sorun panodaki boş yerin küçük olmasıydı. Can eski resmi katlamadı; aynı manzarayı daha küçük bir kâğıda çizdi."),
    q("“Kütüphaneye giren Bora, kitabı arkadaşına göstermek için seslendi. Yakındaki iki kişi başını kaldırdı. Bora bundan sonra konuşmak yerine kitaptaki resmi parmağıyla gösterdi.”\nBora’nın başkalarını rahatsız etmemeye çalıştığını en iyi hangi ayrıntı gösterir?",
      ["Konuşmak yerine resmi parmağıyla göstermesi","Kütüphaneye arkadaşıyla gelmesi","Yakında oturan iki kişinin başını kaldırması","Kitabın içinde bir resim bulunması"],
      "Konuşmak yerine resmi parmağıyla göstermesi","İki kişinin başını kaldırması bir ipucu verir, ancak Bora’nın buna nasıl karşılık verdiğini gösteren kanıt, sesini kullanmak yerine resmi işaret etmesidir."),
    q("“Ekin, kuş gözlemi için her sabah pencerenin önüne oturuyordu. Pazartesi bir serçe gördü. Salı günü hiçbir kuş görmedi. Çarşamba günü iki güvercin gördü Her sabah ne gördüğünü ya da hiç kuş görmediğini defterine yazdı.”\nBu gözlemin en uygun özeti hangisidir?",
      ["Ekin üç sabah gözlem yaptı ve kuş görmediği günü de kaydetti.","Ekin bir sabah serçe ve güvercinleri birlikte gördü.","Ekin yalnızca kuş gördüğü sabahları defterine yazdı.","Ekin üç sabah boyunca sadece güvercinleri gözlemledi."],
      "Ekin üç sabah gözlem yaptı ve kuş görmediği günü de kaydetti.","Metin pazartesi, salı ve çarşambayı anlatıyor. Salı hiç kuş görülmese de not alındığı için özet bu günü dışarıda bırakmamalı.")
  ];
  const readingHard=[
    q("“Sınıfın fideleri pazartesi günü pencerenin önündeydi. Salı sabahı yapraklar sarkınca Umut onları sulamayı önerdi. Aslı toprağa dokunup hâlâ nemli olduğunu fark etti. Öğleden sonra güneş doğrudan fidelerin üzerine düşünce ikisi saksıları daha gölgeli bir yere aldı.”\nUmut’un önerisini uygulamadan önce durmak için eldeki en güçlü kanıt hangisidir?",
      ["Aslı’nın toprağın hâlâ nemli olduğunu fark etmesi","Yaprakların salı günü sarkması","Saksıların pazartesi günü pencerenin önünde olması","Öğrencilerin öğleden sonra saksıları taşıması"],
      "Aslı’nın toprağın hâlâ nemli olduğunu fark etmesi","Sarkan yapraklar tek başına toprağın kuru olduğunu göstermez. Aslı’nın toprağa dokunarak nemi fark etmesi, hemen daha fazla su eklememek için doğrudan bir gözlem sağlar."),
    q("“Arda: Sınıfın duvar gazetesi büyük olursa aynı anda daha çok çalışma sergileriz.”\n“İpek: Küçük bir gazete yapıp yazıları her hafta değiştirirsek herkesin çalışmasına zamanla yer açarız.”\nArda ile İpek’in önerileri hangi noktada birbirinden ayrılıyor?",
      ["Arda çalışmaları aynı anda, İpek ise farklı haftalarda sergilemek istiyor.","Arda yazıları evde, İpek ise okulda hazırlamak istiyor.","Arda gazeteyi sınıfa, İpek ise koridora asmak istiyor.","Arda bütün öğrencilerin, İpek ise yalnızca bir grubun yazmasını istiyor."],
      "Arda çalışmaları aynı anda, İpek ise farklı haftalarda sergilemek istiyor.","Arda’nın ‘aynı anda’ sözü geniş yer açmayı anlatıyor. İpek’in ‘her hafta değiştirirsek’ sözü ise çalışmaları sırayla paylaşmayı öneriyor."),
    q("“Parktaki çeşme üç gündür kapalıydı. Yanındaki levhada bir borunun onarıldığı yazıyordu. Cuma günü levha kaldırıldı, ancak çeşmeye giden yolun önünde hâlâ bir engel vardı.”\nMetinden kesin olarak çıkarılabilecek sonuç hangisidir?",
      ["Levha kaldırılmış olsa da çeşmeye giden yol henüz açılmamıştır.","Boru onarımı cuma sabahı tamamlanmıştır.","Çeşmeden cuma günü yeniden su akmaya başlamıştır.","Parktaki diğer çeşmeler de aynı nedenle kapanmıştır."],
      "Levha kaldırılmış olsa da çeşmeye giden yol henüz açılmamıştır.","Son cümle engelin durduğunu açıkça söylüyor. Levhanın kaldırılması, suyun akmaya başladığını veya onarımın hangi saatte bittiğini kanıtlamaz."),
    q("“Eski feneri evde saklamak isteyen Seda onu rafa koydu. Dedesi, fenerin bir zamanlar balıkçılara karanlıkta kıyıyı işaret ettiğini anlattı. Ertesi gün Seda onu okul sergisine götürdü ve yanına dedesinden duyduğu hikâyeyi yazdı.”\nBu metni en iyi özetleyen cümle hangisidir?",
      ["Seda, dedesinden geçmişini öğrendiği feneri hikâyesiyle birlikte sergiledi.","Seda, okul sergisi için dedesiyle birlikte yeni bir fener yaptı.","Balıkçılar kıyıyı bulabilmek için Seda’nın sergisini ziyaret etti.","Seda, dedesinin anlattıklarını okulda paylaşmak yerine feneri evde tuttu."],
      "Seda, dedesinden geçmişini öğrendiği feneri hikâyesiyle birlikte sergiledi.","Özet iki ana olayın bağını koruyor: Seda önce dedesinden fenerin geçmişini öğreniyor, sonra bu hikâyeyi fenerle birlikte sergiye taşıyor."),
    q("“Yürüyüş boyunca çantasını omzundan indirmeyen Ozan, yanındaki arkadaşına yetişmek için adımlarını hızlandırdı. Zirvede çantayı yere bırakınca ‘Nihayet omuzlarım bayram etti!’ dedi.”\nOzan’ın son sözü hangi anlamı taşır?",
      ["Çantayı bırakınca omuzlarındaki yükten kurtulup rahatladı.","Zirvede bir bayram kutlamasına yetişti.","Arkadaşı da aynı ağırlıkta bir çanta taşıyordu.","Çantasını yeniden omzuna almak istedi."],
      "Çantayı bırakınca omuzlarındaki yükten kurtulup rahatladı.","Ozan bu sözü çantayı yere bırakır bırakmaz söylüyor. “Omuzlarım bayram etti” gerçek bir kutlama değil, ağrının veya ağırlığın hafiflemesini anlatan bir ifadedir."),
    q("“Birinci metin: Zeynep evindeki kavanozları yıkayıp kapaklarını ayırdı. Bazılarını kalemlik, bazılarını düğme kutusu yaptı.”\n“İkinci metin: Mahalle kütüphanesi zarar görmüş kitapların sağlam sayfalarını ve kapaklarını kullanarak küçük not defterleri hazırladı.”\nİki metnin ortak düşüncesi hangisidir?",
      ["Kullanılmayan eşyalar farklı bir amaçla yeniden işe yarayabilir.","Eski eşyaları saklamanın tek yolu onları kutulara koymaktır.","Bir ürünü yeniden kullanmak için önce bütün parçalarını değiştirmek gerekir.","Yeni eşyalar hazırlarken yalnızca kâğıttan yararlanılır."],
      "Kullanılmayan eşyalar farklı bir amaçla yeniden işe yarayabilir.","İlk metinde kavanozlar, ikincide sağlam kitap parçaları yeni bir iş görüyor. Ortak nokta aynı malzeme değil, malzemelere yeni bir kullanım kazandırmak."),
    q("“Yazdığım ilk hikâyeyi arkadaşım okudu. ‘Kahramanın nereye gittiğini anladım ama oraya neden gittiğini anlayamadım,’ dedi. Ertesi gün hikâyeye kahramanın yolculuktan önce bulduğu bir mektup ekledim.”\nAnlatıcı mektubu ekleyerek okurun en çok hangi sorusuna cevap vermek istemiştir?",
      ["Kahramanı yola çıkmaya ne yöneltti?","Hikâyeyi ilk kim okudu?","Kahraman yolculuğun sonunda nereye vardı?","Anlatıcı hikâyeyi hangi gün bitirdi?"],
      "Kahramanı yola çıkmaya ne yöneltti?","Arkadaş, varış yerini anladığını ama yolculuğun nedenini bilmediğini söylüyor. Yolculuktan önce eklenen mektup bu nedeni açıklamak için kullanılmıştır."),
    q("“I. Deniz, bu yüzden iki kutunun kapağına da büyük harflerle ne için kullanılacağını yazdı.\nII. Sınıf, kullanılabilecek kâğıtlarla geri dönüşüme ayrılan kâğıtlar için iki ayrı kutu koymuştu.\nIII. Yine de bazı öğrenciler iki kutuyu sık sık karıştırıyordu.\nIV. Sonraki hafta öğrenciler kâğıtları daha kolay ayırdı.”\nCümleler hangi sırayla yazılırsa sorun, çözüm ve sonuç anlaşılır olur?",
      ["II - III - I - IV","I - II - III - IV","II - I - IV - III","III - IV - II - I"],
      "II - III - I - IV","II kutuları tanıtıyor, III karışıklığı söylüyor. I’deki “bu yüzden” bu karışıklığa bağlanıyor. IV, etiketlerin eklenmesinden sonraki sonucu veriyor."),
    q("“Elif, öneri kutusuna ‘Teneffüste biri de sessiz oyun oynamak isteyebilir,’ diye yazdı. Ertesi hafta okul, bahçenin bir köşesine masa oyunları koydu. Top sahası ve koşu alanı ise eskisi gibi açık kaldı.”\nOkulun yaklaşımını en iyi anlatan cümle hangisidir?",
      ["Var olan oyun alanlarını koruyup farklı bir seçeneğe yer verdi.","Gürültüyü azaltmak için bahçedeki hareketli oyunları kaldırdı.","Masa oyunlarını sadece öneri yazan öğrencilere ayırdı.","Sessiz oyun oynayan öğrencilerden kendi oyunlarını getirmelerini istedi."],
      "Var olan oyun alanlarını koruyup farklı bir seçeneğe yer verdi.","Metin hem masa oyunlarının eklendiğini hem de top sahasının ve koşu alanının açık kaldığını söylüyor. Okul bir seçeneği başka bir seçenekle değiştirmedi."),
    q("“Sergide birbirinin aynısı iki çizim vardı. Birinin altında ‘Park’ yazıyordu. Diğerinin altında ‘Yağmurdan sonra boşalan parkta tek kalan salıncak’ yazıyordu. Gelenler ikinci çizimde hemen salıncağa bakarken ilkine bakanlar farklı ayrıntılar fark etti.”\nBu örnek, bir resmin altına yazılan metinle ilgili neyi gösterir?",
      ["Verilen açıklama, izleyicinin dikkatini belli bir ayrıntıya yöneltebilir.","Bir çizimi anlamak için her zaman uzun bir açıklama gerekir.","Aynı çizime bakan herkes ilk önce aynı ayrıntıyı görür.","Bir resmin değeri, altındaki yazının kelime sayısına bağlıdır."],
      "Verilen açıklama, izleyicinin dikkatini belli bir ayrıntıya yöneltebilir.","Çizimler aynı olmasına rağmen yalnızca salıncağın anlatıldığı açıklamayı okuyanlar hemen salıncağa bakıyor. Değişen şey çizim değil, dikkati yönlendiren yazı.")
  ];
  const sentenceEasy=[
    q("Aşağıdakilerden hangisi tamamlanmış bir cümledir?",
      ["Rafın üstündeki mavi kutu yere düştü.","Rafın üstündeki mavi kutu","Kutunun içindeki renkli kalemler","Kapının hemen yanındaki raf"],
      "Rafın üstündeki mavi kutu yere düştü.","“Yere düştü” sözü kutuya ne olduğunu bildirir. Diğer seçenekler bir varlığı tanıtır ama onunla ilgili bir olay ya da yargı bildirmez."),
    q("“Selin her sabah köpeğini gezdirir.”\nBu cümlede Selin’in yaptığı işi bildiren sözcük hangisidir?",
      ["gezdirir","köpeğini","sabah","Selin"],
      "gezdirir","Selin’in yaptığı iş köpeğini gezdirmektir. Bu işi söyleyen “gezdirir” sözcüğüdür."),
    q("“Çocuklar okulun arka bahçesinde voleybol oynadı.”\nBu cümlede “Nerede?” sorusunun cevabı hangisidir?",
      ["Okulun arka bahçesinde","Voleybol","Çocuklar","Oynadı"],
      "Okulun arka bahçesinde","“Okulun arka bahçesinde” sözü oyunun oynandığı yeri bildirir."),
    q("“Bora, ablasına bir bardak su getirdi.”\nBu cümlede suyu getiren kimdir?",
      ["Bora","Bora’nın ablası","Bora’nın annesi","Suyu getiren kişi belirtilmemiştir."],
      "Bora","“Kim getirdi?” diye sorarsak cevap Bora’dır. Ablası suyu getiren değil, suyun getirildiği kişidir."),
    q("Aşağıdaki cümlelerden hangisi bir bilgi istemektedir?",
      ["Yeni kitabını ne zaman okuyacaksın?","Yeni kitabımı bu akşam okuyacağım.","Lütfen kitabını rafa koy.","Ne güzel bir kitap seçmişsin!"],
      "Yeni kitabını ne zaman okuyacaksın?","“Ne zaman?” sözüyle karşıdakinden bir zaman bilgisi isteniyor. Diğer seçenekler haber, rica veya beğeni bildiriyor."),
    q("Aşağıdaki cümlelerden hangisinde bir işin yapılmadığı anlatılıyor?",
      ["Seda bugün resim yapmadı.","Seda boyalarını kutuya koydu.","Seda yeni bir resme başladı.","Seda resmini duvara astı."],
      "Seda bugün resim yapmadı.","“Yapmadı” sözcüğü resim yapma işinin gerçekleşmediğini bildirir. Diğer seçeneklerde bir işin yapıldığı söyleniyor."),
    q("“Parkta oynadık / arkadaşlarımla / dün” sözleriyle, işi bildiren söz sonda olacak şekilde hangi cümle kurulabilir?",
      ["Dün arkadaşlarımla parkta oynadık.","Parkta oynadık dün arkadaşlarımla.","Arkadaşlarımla oynadık dün parkta.","Oynadık parkta dün arkadaşlarımla."],
      "Dün arkadaşlarımla parkta oynadık.","İşi bildiren sözcük “oynadık”tır. Yalnızca birinci seçenekte bu sözcük cümlenin sonundadır."),
    q("“Gözlüğünü bulamayınca kitabı okumaya başlamadı.”\nBu cümlede okumaya başlamamasının nedeni nedir?",
      ["Gözlüğünü bulamaması","Kitabını kaybetmesi","Kitabı bitirmiş olması","Odanın ışığını kapatması"],
      "Gözlüğünü bulamaması","“Gözlüğünü bulamayınca” sözü bir neden bildirir. Bu nedenle okuma işi başlamamıştır."),
    q("Aşağıdaki cümlelerden hangisi iki meyveyi büyüklüklerine göre karşılaştırıyor?",
      ["Bu elma, tabaktaki armuttan daha büyüktür.","Sepete iki elma ve bir armut koydum.","Elmanın kabuğunu soymaya başladım.","Armut büyüyünce dalından düştü."],
      "Bu elma, tabaktaki armuttan daha büyüktür.","“Daha büyük” sözüyle elmanın büyüklüğü armudunkiyle karşılaştırılıyor."),
    q("“Kalemimi kutuma koydum.”\nBu cümledeki işi değiştirmeden, işin kimin tarafından yapıldığını değiştiren seçenek hangisidir?",
      ["Ece kalemimi kutuma koydu.","Kalemimi çantama koydum.","Silgimi kutuma koydum.","Kalemimi kutumdan aldım."],
      "Ece kalemimi kutuma koydu.","Kalem yine aynı kutuya konur ama bu kez işi Ece yapar. Diğer seçeneklerde kutu, eşya ya da yapılan iş değişir.")
  ];
  const sentenceMedium=[
    q("“Küçük köpek, kapının önünde sahibini bekledi.”\nBu cümlede yapılan işi bildiren sözcük hangisidir?",
      ["bekledi","köpek","önünde","sahibini"],"bekledi","Cümlede köpeğin yaptığı iş beklemektir. Bu yargıyı bildiren “bekledi” sözcüğü yüklemdir."),
    q("“Dün akşam kardeşimle izledik yeni oyunu.”\nAnlamı değiştirmeden yüklemi sona alan cümle hangisidir?",
      ["Dün akşam kardeşimle yeni oyunu izledik.","Kardeşim dün akşam yeni oyunu yalnız izledi.","Yeni oyunu bugün kardeşimle izledik.","Dün akşam kardeşimle yeni oyunu bekledik."],"Dün akşam kardeşimle yeni oyunu izledik.","“İzledik” sözcüğü sona gelince cümle kurallı olur. İzleyenler, zaman ve izlenen oyun aynı kalır."),
    q("“Ders başlamadan önce Zeynep çantasını sıranın altına koydu.”\nBu cümlede “Ders başlamadan önce” sözü hangi soruyu cevaplar?",
      ["Ne zaman?","Nereye?","Kim?","Neyi?"],"Ne zaman?","“Ders başlamadan önce” işin zamanını bildirir. Çantanın nereye konduğu ise “sıranın altına” sözüyle açıklanır."),
    q("“Fırtına çıkınca gezi ertelendi.”\nBu cümleyle aynı tür anlam ilişkisini taşıyan cümle hangisidir?",
      ["Yol buz tuttuğu için servis geç geldi.","Servise yetişmek için erkenden kalktı.","Servis gelirse okula birlikte gideriz.","Bizim servis, diğer servisten daha büyüktür."],"Yol buz tuttuğu için servis geç geldi.","İlk cümlede fırtına gezinin ertelenmesine neden olur. Doğru seçenekte de yolun buz tutması, servisin geç gelmesinin nedenidir."),
    q("“Berk, çiçeklerin kurumaması için onları suladı.”\nÇiçeklerin kurumaması, cümledeki işin nesidir?",
      ["Amacıdır.","Yapıldığı yerdir.","Yapıldığı zamandır.","Gerçekleştiği kesin olan sonucudur."],"Amacıdır.","Sulama gerçekleşmiştir. “Kurumaması için” sözü, Berk’in sulamayla neyi sağlamak istediğini anlatır; çiçeklerin daha sonra ne durumda olduğunu söylemez."),
    q("Bahçedeki iki sırayı karşılaştırmak isteyen biri aşağıdakilerden hangisini söylemelidir?",
      ["Tahta sıra, metal sıradan daha uzundur.","Bahçedeki tahta sırayı dün boyadık.","Metal sıranın boyası dökülmüş.","İki sırayı da bahçenin girişine koyduk."],"Tahta sıra, metal sıradan daha uzundur.","“Daha uzun” sözü iki sırayı aynı özellik, yani uzunluk üzerinden karşılaştırır. Diğer cümlelerde iki sıra arasında bir karşılaştırma yapılmıyor."),
    q("“Mina bugün okul bahçesinde ip atladı.”\nKişi, yer ve zamanı değiştirmeden bu cümleyi olumsuz yapan seçenek hangisidir?",
      ["Mina bugün okul bahçesinde ip atlamadı.","Mina dün okul bahçesinde ip atlamadı.","Mina bugün evinin bahçesinde ip atlamadı.","Mina bugün okul bahçesinde top oynamadı."],"Mina bugün okul bahçesinde ip atlamadı.","“Atladı” yerine “atlamadı” yazınca aynı işin yapılmadığını söyleriz. Kişi Mina, yer okul bahçesi, zaman bugündür."),
    q("Aşağıdaki cümlelerden hangisinin doğruluğu kişisel beğeniye göre değişmez?",
      ["Sergide altı resim vardır.","Sergideki en güzel resim denizi gösteriyor.","Sergi salonunun en hoş bölümü giriştir.","Resim sergisi gezilecek en eğlenceli yerdir."],"Sergide altı resim vardır.","Resimler sayılıp altı olup olmadığı denetlenebilir. “En güzel”, “en hoş” ve “en eğlenceli” ifadeleri kişisel değerlendirmedir."),
    q("“Kedimiz sabah pencerenin önünde uyudu.”\nAşağıdaki sorulardan hangisinin cevabı cümlede verilmemiştir?",
      ["Kedimiz neden uyudu?","Kedimiz nerede uyudu?","Kedimiz ne zaman uyudu?","Pencerenin önünde kim uyudu?"],"Kedimiz neden uyudu?","Yer pencerenin önü, zaman sabah, uyuyan ise kedidir. Kedinin neden uyuduğuna dair bir bilgi yoktur."),
    q("“hava güzel olursa / parkta / uçurtma uçuracağız”\nBu söz grupları yargısı tamamlanmış ve koşul anlamı korunmuş bir cümleye nasıl dönüşür?",
      ["Hava güzel olursa parkta uçurtma uçuracağız.","Hava güzeldi, parkta uçurtma uçurduk.","Parkta uçurtma uçuracağız çünkü hava güzel.","Hava güzelleşince parkta uçurtma uçurduk."],"Hava güzel olursa parkta uçurtma uçuracağız.","“Olursa” bu planı havanın güzel olması koşuluna bağlıyor. “Uçuracağız” ise yapılacak işi bildirip yargıyı tamamlıyor.")
  ];
  const sentenceHard=[
    q("“Fotoğrafı çerçevelemek için karton kestim.”\nAşağıdaki cümlelerden hangisinde de henüz gerçekleşip gerçekleşmediği belirtilmeyen bir amaç vardır?",
      ["Daha çok tohum ekebilmek için bahçedeki taşları topladık.","Toprak çok kuru olduğu için tohumlar filizlenmedi.","Toprağı sularsan tohumlar daha kolay filizlenir.","Yeni fideler eskilerden daha çabuk büyüdü."],
      "Daha çok tohum ekebilmek için bahçedeki taşları topladık.","İlk cümlede karton kesilmiştir ama fotoğrafın çerçevelendiği söylenmez. Doğru seçenekte de taşlar toplanmıştır, daha çok tohum ekmek ise amaçtır."),
    q("“Bütün sınıf geziye katılmadı.” cümlesi iki türlü anlaşılabilir. Anlatılmak istenen, bazı öğrencilerin geziye gittiği ve bazılarının gitmediğidir. Hangi cümle bu anlamı açıkça verir?",
      ["Sınıftaki öğrencilerin bir bölümü geziye katıldı, bir bölümü katılmadı.","Sınıftaki öğrencilerin hiçbiri geziye katılmadı.","Geziye katılan herkes aynı sınıftaydı.","Sınıftaki öğrencilerin tamamı geziye katıldı."],
      "Sınıftaki öğrencilerin bir bölümü geziye katıldı, bir bölümü katılmadı.","“Bir bölümü” sözü sınıfın iki grubunu açıkça ayırır. “Hiçbiri” kullanılırsa geziye giden öğrenci olmadığı anlaşılır."),
    q("“Müzik çalışmasında Zeynep notaları okudu, Arda da aynı notaları çaldı.”\nBu cümlede iki ayrı yargıyı bildiren sözcükler hangileridir?",
      ["okudu ve çaldı","Zeynep ve Arda","notaları ve aynı","çalışmasında ve notaları"],
      "okudu ve çaldı","Zeynep için bildirilen iş okumak, Arda için bildirilen iş çalmaktır. “Okudu” ve “çaldı” bu iki işi ayrı ayrı bildirir."),
    q("“I. Bahçeye çiçek dikmek istiyorduk. II. Fidanlık bugün kapalıydı. III. Yarın tekrar uğrayacağız.”\nSadece II. ve III. cümle birleştirilirse hangi seçenek bir neden-sonuç ilişkisi kurarak iki cümlenin de anlamını korur?",
      ["Fidanlık bugün kapalı olduğu için yarın tekrar uğrayacağız.","Yarın uğrayacağımız için fidanlık bugün kapalıydı.","Fidanlık bugün açık olursa yarın tekrar uğrayacağız.","Fidanlığa yarın uğramak için bugün kapattık."],
      "Fidanlık bugün kapalı olduğu için yarın tekrar uğrayacağız.","Bugünkü kapanış, yarın yeniden gitme kararının nedenidir. Doğru cümle bu yönü ve iki zamanı birden koruyor."),
    q("“Başvuru formunu cuma gününe dek gönderirsen yarışmaya katılabilirsin.”\nAşağıdaki cümlelerden hangisi aynı koşulu anlamı değiştirmeden verir?",
      ["Formu en geç cuma günü gönderirsen yarışmaya katılma hakkın olur.","Cuma günü yarışmaya katılırsan daha sonra formu gönderebilirsin.","Yarışmaya katılmak için cuma gününden sonra formu göndermen yeterli.","Formunu cuma gününe dek gönderdiğin için yarışmaya katıldın."],
      "Formu en geç cuma günü gönderirsen yarışmaya katılma hakkın olur.","Cümle, yarışmaya katılmayı formun belirtilen tarihe dek gönderilmesine bağlıyor. Formun gönderildiğini veya yarışmaya katılımın gerçekleştiğini söylemiyor."),
    q("“Nisa dün yalnızca matematik defterini eve götürdü.”\nAşağıdaki cümlelerin hangisinde “yalnızca” sözcüğü götürülen eşyayı değil, işi yapan kişiyi sınırlandırır?",
      ["Dün matematik defterini eve yalnızca Nisa götürdü.","Nisa dün eve yalnızca matematik defterini götürdü.","Nisa matematik defterini yalnızca dün eve götürdü.","Nisa dün matematik defterini yalnızca eve götürdü."],
      "Dün matematik defterini eve yalnızca Nisa götürdü.","“Yalnızca” bu seçenekte Nisa’nın önündedir; işi yapan başka kimse olmadığı anlaşılır. Diğer seçenekler eşya, zaman ya da yer bilgisini sınırlar."),
    q("“Enes, çizimini Elif’e gösterdi. Elif onu panoya astı.”\nİkinci cümle, “onu” sözcüğünün neyi gösterdiğini açıklığa kavuşturmak için nasıl yazılabilir?",
      ["Elif, Enes’in çizimini panoya astı.","Enes, Elif’in çizimini panoya astı.","Elif, panoyu Enes’e gösterdi.","Enes, çizimini panodan indirdi."],
      "Elif, Enes’in çizimini panoya astı.","“Onu” sözcüğü önceki cümledeki çizime gönderme yapar. “Enes’in çizimini” yazınca nesne açıkça belirtilir, işi yapan Elif olarak kalır."),
    q("“Merdiveni dikkatlice çıktı.”\nAşağıdaki eklemelerden hangisi hem işi yapan kişiyi hem de işin zamanını açıkça belirtir?",
      ["Can, öğle arasında merdiveni dikkatlice çıktı.","Uzun merdiveni dikkatlice çıktı.","Karanlıkta merdiveni sessizce çıktı.","Can, dar merdiveni dikkatlice çıktı."],
      "Can, öğle arasında merdiveni dikkatlice çıktı.","“Can” merdiveni kimin çıktığını, “öğle arasında” bunu ne zaman yaptığını açıklar. “Dar” ve “uzun” yalnızca merdiveni niteler."),
    q("“Bora, ‘Bu çorba fazla tuzlu,’ dedi. Mutfak görevlisi ise tencereye iki çay kaşığı tuz koyduğunu söyledi.”\nİki cümledeki bilgiler karşılaştırıldığında hangisi doğrudur?",
      ["Bora tadı değerlendiriyor, görevli kullanılan miktarı bildiriyor.","Bora kullanılan miktarı bildiriyor, görevli tadı değerlendiriyor.","Her ikisi de kullanılan tuz miktarını bildiriyor.","Her ikisi de yalnızca çorbanın tadıyla ilgili görüş belirtiyor."],
      "Bora tadı değerlendiriyor, görevli kullanılan miktarı bildiriyor.","“Fazla tuzlu” Bora’nın tat değerlendirmesidir. İki çay kaşığı ise ölçülebilen bir miktardır."),
    q("“Dün kütüphanede Selin’e kitabı verdim.”\nBu cümleyi kurallı bir soruya dönüştürüp yalnızca kitabın kime verildiğini sormak için hangisi kullanılır?",
      ["Dün kütüphanede kitabı kime verdim?","Kitabı Selin’e nerede verdim?","Kütüphanede Selin’e ne verdim?","Kütüphanede kitabı Selin’e ne zaman verdim?"],
      "Dün kütüphanede kitabı kime verdim?","Aranan bilgi Selin’dir. “Kime” bu kişinin yerini alır, bulunulan yer ve zaman değişmez, yüklem “verdim” sonda durur.")
  ];
  const vocabularyHard=[
    q("I. Elif kapağı bir türlü açamadı.\nII. Sınıfta bu konuyu ilk kez Elif açtı.\n“Açmak” fiili iki cümlede sırasıyla hangi anlamlardadır?",
      ["Kapalı durumdan çıkarmak / konuşmaya başlamak","Konuşmaya başlamak / kapalı durumdan çıkarmak","Kapalı durumdan çıkarmak / aydınlatmak","Genişletmek / bir konuşmayı bitirmek"],
      "Kapalı durumdan çıkarmak / konuşmaya başlamak","İlk cümlede kapak fiziksel olarak açılır. İkinci cümlede açılan bir nesne yoktur; Elif bir konudan söz etmeye başlamıştır."),
    q("“Mert, arızanın kaynağını bulmak için bütün kabloları inceledi.”\n“Arızanın kaynağını” yerine hangi ifade yazılırsa cümlenin anlamı korunur?",
      ["Arızanın nedenini","Arızanın ne zaman başladığını","Arızanın yol açtığı zararı","Arızayı gidermenin yolunu"],
      "Arızanın nedenini","Mert kabloları arızanın neden oluştuğunu anlamak için inceliyor. Cümle arızanın ne zaman başladığını veya nasıl giderileceğini söylemiyor."),
    q("“Pazarın çıkışındaki dar sokak arabalara kapatıldı.”\n“Dar” sözcüğünün karşıt anlamlısı, bu cümledeki gibi fiziksel bir genişliği anlatacak biçimde nerede kullanılmıştır?",
      ["Toplantıda geniş bir konu seçtiler.","Ekip, geniş salona yan yana üç masa yerleştirdi.","Annem bu konuda geniş bilgiye sahip.","Yeni geziyi düzenlemek için geniş bir zamanımız var."],
      "Ekip, geniş salona yan yana üç masa yerleştirdi.","Sokağın darlığı ve salonun genişliği ölçülebilen bir boyuttur. Diğer seçeneklerde “geniş”; konunun kapsamını, bilginin kapsamını ya da zamanın uzunluğunu anlatır."),
    q("“Bardağın dışında yüz küçük çizgi vardı.”\nBu cümledeki “yüz” ile eş sesli olan bir sözcük, hangi cümlede “çehre” anlamında kullanılmıştır?",
      ["Havuzun öbür ucuna kadar yüz.","Kasada yüz lira kalmıştı.","Güneşte kaldığı için yüzü kızarmıştı.","Bu yarışa yüz kişi kaydolmuş."],
      "Güneşte kaldığı için yüzü kızarmıştı.","Çizgileri sayan “yüz” sayıdır. “Yüzü kızardı” sözündeki “yüz” çehre demektir. Havuz cümlesindeki “yüz” de ayrı bir anlam taşır, ancak yüzme eylemini bildirir."),
    q("Fen dersinde öğretmen “Fasulyenin kökü suyu emer.” dedi.\n“Kök” hangi cümlede Türkçe dersine özgü bir terimdir?",
      ["Kökleri derine uzanan ağaç kuraklığa dayandı.","Bahçıvan söktüğü bitkinin kökünü inceledi.","Ağacın kökü taşların arasına sıkışmıştı.","Öğretmen, “gözlük” sözcüğünün kökünü sordu."],
      "Öğretmen, “gözlük” sözcüğünün kökünü sordu.","Türkçe dersinde kök, sözcüğün anlamlı en küçük parçasıdır. “Gözlük” sözcüğünde kök “göz”dür. Diğer cümlelerde bitkinin kökünden söz edilir."),
    q("Sözlükte “böcek, börülce, böğürtlen, bozkır” sözcüklerini arıyorsun. Hangisi üçüncü sıradadır?",
      ["böğürtlen","bozkır","börülce","böcek"],
      "böğürtlen","İlk harfler aynı. İkinci harfte “o”, “ö”den önce gelir; bu yüzden bozkır ilk sıradadır. Diğerlerinde üçüncü harflere bakarız: c, ğ, r. Tam sıra bozkır, böcek, böğürtlen, börülce olur."),
    q("“Köye giden ana yol kapanınca çantalarımızı sırtlanıp patikaya girdik. Yan yana yürümek mümkün değildi; ayağımızın dibindeki taşlara dikkat ederek tek sıra ilerledik.”\nMetindeki hangi ipucu, patikanın dar bir yol olduğunu en iyi gösterir?",
      ["Yolcuların köye gitmesi","Çantalarını sırtlarına takmaları","Yolda taşlar bulunması","Yan yana değil, tek sıra yürümeleri"],
      "Yan yana değil, tek sıra yürümeleri","Taşlar geniş bir yolda da bulunabilir. Yolcuların yan yana yürüyememesi ise patikanın darlığını doğrudan gösterir."),
    q("Grupta kimse sunumu hazırlamak istemeyince Ece metni yazdı, görselleri seçti ve provayı da düzenledi.\nHangi deyim Ece’nin bu sorumluluğu üstlenmesini anlatır?",
      ["Elini taşın altına koymak","Elini eteğini çekmek","El üstünde tutmak","Eli ayağına dolaşmak"],
      "Elini taşın altına koymak","“Elini taşın altına koymak” zor bir işin sorumluluğunu almak demektir. Ece, herkesin kaçındığı sunum işini üstlenmiştir."),
    q("Toprak bisiklet almak istiyor. Harçlığından her hafta az bir miktar ayırırsa zamanla yeterli parayı biriktirebileceğini düşünüyor.\nHangi atasözü Toprak’ın izlediği yolu en iyi anlatır?",
      ["Ayağını yorganına göre uzat.","Damlaya damlaya göl olur.","Bir elin nesi var, iki elin sesi var.","Ak akçe kara gün içindir."],
      "Damlaya damlaya göl olur.","Bu atasözü küçük miktarların zamanla birikerek büyümesini anlatır. “Ak akçe kara gün içindir” de biriktirmeyle ilgilidir ama beklenmedik bir sıkıntıya hazırlığı vurgular."),
    q("“Kapı açıktı.” ve “Ece düşüncesini açık bir dille anlattı.” cümlelerine bak.\nAşağıdaki cümlelerden hangisinde “açık”, ikinci cümledekiyle aynı anlamdadır?",
      ["Bu dükkân pazar günleri de açıktır.","Açık mavi kalemi masanın üstünde bıraktı.","Yönergeler açık olunca herkes görevi anladı.","Pencere açık kalınca içeriye soğuk hava girdi."],
      "Yönergeler açık olunca herkes görevi anladı.","Ece’nin dili ve yönergeler kolayca anlaşılır. Açık renk, rengin tonunu; açık pencere ve dükkân ise farklı durumları anlatır.")
  ];
  const vocabularyMedium=[
    q("“Öğretmenimiz sınıf kitaplığı için bir öneri sundu.”\nBu cümlede “öneri” yerine hangisi yazılırsa anlam korunur?",
      ["Tavsiye","Karar","Uyarı","Duyuru"],"Tavsiye",
      "“Öneri” ve “tavsiye” yapılması uygun görülen bir şeyi dile getirir. Karar ise bir seçimin yapıldığını bildirir."),
    q("“Sabahki sunumda hepimiz tedirgindik.”\n“Tedirgin” sözcüğünün karşıt anlamıyla yazılan cümle hangisidir?",
      ["Sabahki sunumda hepimiz dalgındık.","Sabahki sunumda hepimiz rahattık.","Sabahki sunumda hepimiz şaşkındık.","Sabahki sunumda hepimiz yorgunduk."],"Sabahki sunumda hepimiz rahattık.",
      "Tedirgin olmak bir kaygı veya huzursuzluk duymaktır. “Rahattık” bu kaygıyı duymadığımızı anlatır."),
    q("“Geçen hafta avludaki iki gül açtı.”\nBu cümledeki “gül” ile yazılışı aynı, anlamı farklı olan sözcük hangi cümlede vardır?",
      ["Bahçeye kırmızı bir gül diktik.","Gül kokulu sabunu rafa koydu.","Bu komik fotoğrafa istediğin kadar gül.","Masada bir demet gül vardı."],"Bu komik fotoğrafa istediğin kadar gül.",
      "İlk cümlede gül çiçeğin adıdır. Fotoğrafla ilgili cümlede ise “gül” bir eylemi, yani gülmeyi bildirir."),
    q("“Yeni okula alışmaya çalışan Selin’e sınıf arkadaşları sıcak davrandı.”\nBuradaki “sıcak” sözcüğünün anlamı nedir?",
      ["Aceleci","Saygısız","Heyecanlı","İçten"],"İçten",
      "Arkadaşlarının davranışının sıcak olması bir sıcaklık ölçüsü değildir. Selin’e içten ve yakın davrandıklarını anlatır."),
    q("“Komşumuz bu yıl hatırı sayılır miktarda erik topladı.”\n“Hatırı sayılır miktarda” yerine hangisi yazılabilir?",
      ["Oldukça çok","Tam kararında","Eskisinden az","Beklenenden geç"],"Oldukça çok",
      "“Hatırı sayılır” azımsanmayacak kadar çok demektir. Söz, eriklerin ne zaman toplandığına değil, miktarına ilişkin bilgi verir."),
    q("“Ayşe yeni okulunun açılması için gün sayıyordu.”\nBuradaki deyim Ayşe hakkında neyi anlatır?",
      ["Her gün ödevlerini kaydettiğini","Yeni okulunun açılmasını sabırsızlıkla beklediğini","Okula kaç gün gittiğini hesapladığını","Okula gitmeyi ertelediğini"],"Yeni okulunun açılmasını sabırsızlıkla beklediğini",
      "“Gün saymak” burada takvim hesabı yapmak değil, bir olayın gerçekleşmesini sabırsızlıkla beklemek anlamındadır."),
    q("“Annem anahtarı çekmeceye koydu. Öğretmenimiz cevap anahtarını tahtaya astı.”\nİkinci cümledeki “anahtar” neyi gösterir?",
      ["Tahtanın hangi duvarda olduğunu","Soruların nasıl sıralandığını","Soruların doğru cevaplarını","Çekmecenin nasıl açıldığını"],"Soruların doğru cevaplarını",
      "İlk anahtar fiziksel bir araçtır. “Cevap anahtarı” ise öğrencilerin cevaplarını kontrol etmesine yarayan doğru cevap listesidir."),
    q("“Deniz bisikletini kendisi onarmaya çalıştı. Başaramayınca daha önce bisiklet tamir etmiş olan komşusundan yardım istedi.”\nBu davranışa en uygun atasözü hangisidir?",
      ["Bugünün işini yarına bırakma.","Bir pire için yorgan yakılmaz.","Ne ekersen onu biçersin.","Akıl akıldan üstündür."],"Akıl akıldan üstündür.",
      "Deniz, bir başkasının deneyiminden ve bilgisinden yararlanmıştır. “Akıl akıldan üstündür” aynı soruna başka bir kişinin daha iyi çözüm bulabileceğini anlatır."),
    q("“Çamura basınca iz kaldı.” cümlesinde “iz” kalmış bir işareti anlatır. Hangi cümlede de aynı anlamdadır?",
      ["Masada bardağın yuvarlak izi vardı.","Gezgin, kayıp geminin izini sürdü.","O günkü karşılaşma hayatında derin iz bıraktı.","Polis, kayıp çantanın izini aradı."],"Masada bardağın yuvarlak izi vardı.",
      "Çamurdaki ayak izi ve masadaki bardak izi gözle görülen işaretlerdir. Diğer cümlelerde “iz”; ipucu ya da bir olayın kalıcı etkisi anlamında kullanılmıştır."),
    q("“Elif sahilde deniz kabuklarını incelemek için kıyıya indi.”\nSözlükte “kıyı” için aşağıdakilerden hangisine bakması gerekir?",
      ["Bir yapının girişindeki basamak","Karayla suyun birleştiği kenar","İki tepe arasında kalan alçak yer","Denizin içindeki derin bölge"],"Karayla suyun birleştiği kenar",
      "“Sahilde” ve “deniz kabukları” sözleri ortamın deniz kenarı olduğunu gösterir. Kıyı, su ile karanın birleştiği kenardır.")
  ];
  const vocabularyEasy=[
    q("“Bu hikâyeyi dün okudum.”\nBu cümlede “hikâye” yerine hangi sözcük yazılabilir?",
      ["Öykü","Şiir","Haber","Mektup"],"Öykü","Hikâye ve öykü eş anlamlıdır. “Bu öyküyü dün okudum.” dediğimizde cümlenin anlamı değişmez."),
    q("“Yarış pazar sabahı başlayacak.”\n“Başlamak” sözcüğünün karşıtı hangisidir?",
      ["Sürmek","Bitmek","Beklemek","Yavaşlamak"],"Bitmek","Başlamak bir işin ilk anını, bitmek ise sonunu anlatır."),
    q("“Bu yaz köyde kaldık.”\nBu cümlede “yaz” ne anlama geliyor?",
      ["Bir yere not alma işi","Günün erken saatleri","Yılın sıcak mevsimi","Bir yazının son bölümü"],"Yılın sıcak mevsimi","“Bu yaz” kaldığımız zamanı bildirir. Burada “yaz”, yazma eylemi değil, bir mevsimin adıdır."),
    q("“Elif fırından taze ekmek aldı.”\nBu cümledeki “taze” ne demektir?",
      ["İnce dilimlenmiş","Çok sıcak","Sert kabuklu","Yeni pişmiş"],"Yeni pişmiş","Bir ekmek soğusa da taze olabilir. “Taze ekmek” yeni pişirilmiş, henüz bayatlamamış ekmektir."),
    q("“Kitabın kapağı yırtıldı.”\nAşağıdaki cümlelerin hangisinde de “kapak”, bir kitabın dış bölümünü anlatır?",
      ["Defter yerine getirdiğim romanın kapağı maviydi.","Cam kavanozun kapağı sıkışmıştı.","Tencerenin kapağını kenara koyduk.","Kalemin kapağını çantamda unuttum."],"Defter yerine getirdiğim romanın kapağı maviydi.",
      "Roman bir kitaptır; romanın kapağı da kitabın dış bölümüdür. Öteki kapaklar kavanozu, tencereyi veya kalemi kapatır."),
    q("“Sınıfın tabanı ıslandı.” ve “Üçgenin tabanı 6 santimetre.” cümlelerine bak.\n“Taban” hangi cümlede bir geometri terimidir?",
      ["Yalnız birinci cümlede","Yalnız ikinci cümlede","Her iki cümlede","Hiçbirinde"],"Yalnız ikinci cümlede",
      "İlk cümlede taban sınıfın zemini demektir. İkincisinde geometrik bir şeklin kenarlarından birini adlandırır."),
    q("“Suna güzel haberi duyunca ağzı kulaklarına vardı.”\nSuna ne hissetmiştir?",
      ["Çok şaşırmıştır.","Çok korkmuştur.","Çok sevinmiştir.","Çok yorulmuştur."],"Çok sevinmiştir.",
      "“Ağzı kulaklarına varmak” çok sevinmek anlamına gelir. Suna’nın gülümsediğini gözümüzde canlandırabiliriz."),
    q("Sözlükte “muz”dan önce hangi sözcük bulunur?",
      ["Nar","Portakal","Üzüm","Limon"],"Limon",
      "İlk harflere bakarız. Türk alfabesinde l, m’den önce gelir. n, p ve ü ise m’den sonra gelir."),
    q("“Yağmur kesilince dışarı çıkabildik.”\nBu cümlede “kesilmek” ne demektir?",
      ["Durmak","Hızlanmak","Başlamak","Yön değiştirmek"],"Durmak",
      "Yağmur kesildiğinde artık yağmaz. “Kesilmek” burada makasla kesilmek değil, durmak anlamındadır."),
    q("“Ege, okuduğu masaldaki ‘çınar’ sözcüğünü bilmiyor. Masalda, dallarına kuşların konduğu yazıyor.”\nEge sözlükte hangi açıklamayı seçmelidir?",
      ["Küçük bir kuş türü","Geniş yapraklı bir ağaç","İnce dallardan yapılan bir sepet","Kuşların su içtiği bir kap"],"Geniş yapraklı bir ağaç",
      "Kuşlar çınarın dallarına konuyor. Dal ipucu, çınarın bir ağaç olduğunu anlamaya yardım eder.")
  ];
  const vocabularyByLevel={kolay:vocabularyEasy,orta:vocabularyMedium,zor:vocabularyHard};
  const readingByLevel={kolay:readingEasy,orta:readingMedium,zor:readingHard};
  const sentencesByLevel={kolay:sentenceEasy,orta:sentenceMedium,zor:sentenceHard};
  function mapVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-map-" + name + ".svg", imageAlt: alt };
  }
  const placeVisuals = {
    kolay: {
      1: mapVisual("direction", "Kuzey oku yukarıyı gösteriyor. Park ortada, okul üstünde, spor alanı altında, market solunda, kütüphane sağında.", "Krokiye göre parkın batısındaki yer hangisidir?", ["Okul", "Spor alanı", "Market", "Kütüphane"], "Market", "Kuzey oku yukarıyı gösteriyorsa krokinin solu batıdır. Parkın solundaki yer markettir. Kütüphane ise doğudadır."),
      3: mapVisual("legend", "A ve D işaretlerinde üçgen, B’de artı, C’de daire var. İşaretler bölümünde daire parkı, artı sağlık ocağını, üçgen okulu gösteriyor.", "Krokideki işaretler bölümüne göre sağlık ocağı hangi harfle gösterilmiş?", ["A", "B", "C", "D"], "B", "Önce işaretler bölümüne bakarız. Sağlık ocağı artı işaretiyle gösterilir. Kroki üzerinde artı işaretinin yanındaki harf B’dir."),
      5: mapVisual("natural", "Görselde kıvrımlı bir dere, derenin üzerinden geçen köprü, okul binası ve yol gösteriliyor.", "Bu krokideki hangi unsur insanlar tarafından yapılmamıştır?", ["Okul", "Yol", "Köprü", "Dere"], "Dere", "Dere doğada oluşur, bu yüzden doğal unsurdur. İnsanların yaptığı köprü, okul ve yol ise beşerî unsurlardır.")
    },
    orta: {
      1: mapVisual("rotated", "Kuzey oku sayfanın sağına dönük. Park ortada; fırın görselde üstünde, eczane altında, okul solunda, kütüphane sağında.", "Kuzey oku bu krokide sağa dönük. Buna göre parkın doğusunda hangi yer bulunur?", ["Fırın", "Eczane", "Okul", "Kütüphane"], "Eczane", "Önce kuzey okunu buluruz; burada kuzey krokinin sağıdır. Kuzeye bakarken sağ kolumuz doğuyu gösterir. Bu yüzden doğu krokide aşağıya denk gelir. Parkın aşağısındaki yer eczanedir."),
      4: mapVisual("walk", "Kuzey oku yukarıyı gösteriyor. Oklar başlangıçtan sağa, köşeden yukarı, son köşeden sola gidip bitişe ulaşıyor.", "Başlangıçtan bitişe doğru oklarla çizilen yolun yönleri hangi sırayla izlenir?", ["Doğu, güney, batı", "Batı, kuzey, doğu", "Doğu, kuzey, batı", "Kuzey, doğu, güney"], "Doğu, kuzey, batı", "Kuzey oku yukarı olduğu için sağ doğu, sol batıdır. Başlangıçtan sağa gidilir, ilk köşede kuzeye dönülür ve son bölümde sola, yani batıya gidilir."),
      7: mapVisual("classroom", "Kuzey oku yukarı. Pencere kuzey duvarının ortasında, kapı güney duvarında solda. A kuzeybatı, B kuzeydoğu köşesinde ve ikisi de kuzey duvarının yanında. C güneyde kapının sağında; D güneydoğu köşesinde.", "Okuma köşesi, pencerenin doğusunda ve pencereyle aynı duvarın yanında olacak. Hangi yer uygundur?", ["A", "B", "C", "D"], "B", "Pencerenin olduğu duvar kuzey duvarıdır. A ve B bu duvarın yanında, fakat pencerenin doğusunda yalnız B vardır. D de doğuda kalır ama aynı duvarın yanında değildir.")
    },
    zor: {
      4: mapVisual("routes", "E ev, O okul. Göletin üstünden giden kesintisiz A yolunun parçaları 2, 4 ve 2 birim. Göletin altından giden kesikli B yolunun parçaları 3, 4 ve 3 birim.", "Evden (E) okula (O) göletin çevresinden yalnız çizili yollardan gidiliyor. Hangi yol kaç birim daha kısadır?", ["A yolu 1 birim", "A yolu 2 birim", "B yolu 1 birim", "B yolu 2 birim"], "A yolu 2 birim", "Her yolun üç parçasını toplarız. A yolu 2 + 4 + 2 = 8, B yolu 3 + 4 + 3 = 10 birimdir. 10 − 8 = 2, yani A yolu 2 birim daha kısadır."),
      8: mapVisual("elevation", "Yükselti anahtarında açık yeşil 0–200 m, sarı 201–600 m, kahverengi 601–1.000 m. A açık yeşilde, B sarıda, C kahverengi alanda.", "Fiziki haritadaki yükselti anahtarına göre durakları alçaktan yükseğe nasıl sıralarız?", ["A, C, B", "B, A, C", "C, B, A", "A, B, C"], "A, B, C", "Anahtar renklerin anlamını verir. A’nın aralığı 0–200 m, B’ninki 201–600 m, C’ninki 601–1.000 m. Bu aralıklar küçükten büyüğe A, B, C sıralanır; harita durakların tam yüksekliğini vermez.")
    }
  };
  function forceVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-force-" + name + ".svg", imageAlt: alt };
  }
  const forceVisuals = {
    kolay: {
      1: forceVisual("pull", "Sol tarafta oyuncak araba, sağ tarafta ipi tutan el var. İp arabaya bağlı. Elin hareket oku sağa, arabadan uzağa bakıyor.", "El, ipi ok yönünde hareket ettiriyor. İp oyuncak arabaya nasıl bir kuvvet uygular?", ["Çekme kuvveti", "İtme kuvveti", "Mıknatıs kuvveti", "Arabaya kuvvet uygulamaz."], "Çekme kuvveti", "El sağa gidince ip gerilir. Gergin ip de arabayı ele doğru çeker; araba elle itilmez."),
      3: forceVisual("clay", "Aynı oyun hamuru önce yuvarlak top, elle bastırıldıktan sonra yassı bir parça olarak çizilmiş.", "Oyun hamuruna elle bastırıldığında, görselde kuvvetin hangi etkisi görülüyor?", ["Yön değiştirme", "Yavaşlatma", "Şekil değiştirme", "Hızlandırma"], "Şekil değiştirme", "Hamur önce top biçimindeydi. Bastırılınca yassılaştı. Değişen şey cismin biçimi, yani şeklidir."),
      5: forceVisual("stop", "İlk çizimde oyuncak araba sağa doğru süngere yaklaşıyor. İkinci ve üçüncü çizimlerde araba süngere değiyor ve ikisinde de aynı yerde.", "Sünger, kendisine doğru ilerleyen oyuncak arabanın hareketini nasıl etkilemiştir?", ["Hızlandırmıştır.", "Yönünü tersine çevirmiştir.", "Aynı süratle ilerletmiştir.", "Durdurmuştur."], "Durdurmuştur.", "Araba ilk anda hareket ediyor. Süngere değdiği ikinci anda ve üçüncü anda yeri aynı. Süngerin uyguladığı kuvvet arabayı durdurmuştur.")
    },
    orta: {
      1: forceVisual("surfaces", "Aynı başlangıç çizgisinden ölçülen durma uzaklıkları: tahta zeminde 80 cm, halıda 30 cm.", "Aynı oyuncak araba tahta ve halıda eşit başlangıç süratiyle bırakılıyor. Sonuçlara göre hangi yorum yapılabilir?", ["Halıda araba daha kısa yolda durmuştur.", "Tahtada araba daha kısa yolda durmuştur.", "İki zeminde sürtünme aynı etkiyi göstermiştir.", "Araba halıda daha uzun yol almıştır."], "Halıda araba daha kısa yolda durmuştur.", "Başlangıç sürati ve araba aynı. Halıda 30 cm, tahtada 80 cm yol almıştır. Araba halıda daha kısa yolda durmuş; halı hareketi daha çok zorlaştırmıştır."),
      4: forceVisual("restore", "Sünger ve hamur başlangıçta kabarık. İkisi de bastırılınca yassı. Bırakılınca sünger kabarık, hamur yassı kalıyor.", "Kuvvet kaldırıldıktan sonra eski şekline dönen cisim hangisidir?", ["Yalnız sünger", "Yalnız oyun hamuru", "Sünger ve oyun hamuru", "İkisi de dönmez."], "Yalnız sünger", "Son sütunu ilk sütunla karşılaştır: sünger yeniden ilk kalınlığına gelir. Hamur yassı kalır. Süngerde şekil değişimi geçicidir."),
      7: forceVisual("through-glass", "Mıknatıs solda, ataş sağda. Aralarında dik duran cam var. Ataşın hareket oku camın üzerinden mıknatıs tarafını, yani solu gösteriyor.", "Görselde cam, mıknatısla ataşın birbirine değmesini engelliyor. Okla gösterilen hareket bize neyi gösterir?", ["Mıknatıs yalnızca değdiği cisimleri çeker.", "Ataşın hareketi için önce cama değmesi gerekir.", "Mıknatıs temas etmeden çekme kuvveti uygulayabilir.", "Camın kendisi ataşı çekmiştir."], "Mıknatıs temas etmeden çekme kuvveti uygulayabilir.", "Mıknatıs camın öte tarafında, ataşa değmiyor. Ataş yine de mıknatıs yönünde hareket ediyor; bu, çekmenin temas etmeden gerçekleşebildiğini gösterir.")
    },
    zor: {
      4: forceVisual("direction", "İlk anda topun hareket oku sağa, ikinci anda yukarı bakıyor. İki okun uzunluğu tam olarak eşit.", "Okun yönü topun hareket yönünü, uzunluğu süratini gösteriyor. Topa uygulanan kuvvetten önce ve sonraki çizime göre ne değişmiştir?", ["Yalnız hareket yönü", "Yalnız sürati", "Hem sürati hem hareket yönü", "Hiçbiri"], "Yalnız hareket yönü", "Top önce sağa, sonra yukarı gidiyor; yön değişti. İki ok eşit uzunlukta olduğundan gösterilen iki anda topun sürati aynıdır."),
      8: forceVisual("magnet-distance", "A ve B’de kullanılan mıknatıs ve ataş türü aynı. A’da başlangıçta araları 2 cm ve ataş hareket etti. B’de 8 cm ve ataş kıpırdamadı.", "İki denemede yüzey ve kullanılan araçlar aynı. Yalnız görseldeki gözleme dayanarak hangisi söylenebilir?", ["Bu düzenekte ataş 2 cm’de hareket etti, 8 cm’de etmedi.", "Mıknatıs 8 cm uzaktaki hiçbir cisme kuvvet uygulayamaz.", "Ataşı hareket ettiren şey mıknatısa değmesidir.", "Bütün mıknatıslar ataşı en fazla 2 cm’den hareket ettirir."], "Bu düzenekte ataş 2 cm’de hareket etti, 8 cm’de etmedi.", "Görsel yalnız bu iki denemenin sonucunu gösteriyor. 8 cm’de ataşın hareket etmemesi, mıknatısın orada hiç çekim uygulamadığını kanıtlamaz.")
    }
  };
  function lightSoundVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-light-sound-" + name + ".svg", imageAlt: alt };
  }
  const lightSoundVisuals = {
    kolay: {
      1: lightSoundVisual("desk", "A’da masa lambasının ışığı sola doğru masanın dışına yöneliyor. B’de ışık aşağı doğru defterin üzerine düşüyor.", "Deftere yazmak isteyen öğrenci, görseldeki hangi düzeni neden seçmelidir?", ["A’yı; lamba ışığı defterin üzerine düşüyor.", "A’yı; lambanın yönü aydınlatmayı etkilemez.", "B’yi; ışık doğrudan deftere yöneltilmiş.", "B’yi; defteri lambadan uzaklaştırmak gerekir."], "B’yi; ışık doğrudan deftere yöneltilmiş.", "B’de ışık defterin bulunduğu yere düşer. A’da ışık yana gider, defteri aydınlatmaz. Işığı ihtiyaç duyulan yere yöneltmek uygun aydınlatmadır."),
      3: lightSoundVisual("speaker", "Konuşan bir kişi A mikrofonuna doğru konuşuyor. A, B ses sistemine; B, C hoparlörüne bağlı. Sesin yayıldığını anlatan çizgiler C’nin sağında.", "Okul etkinliğinde C ile gösterilen hoparlör ne işe yarar?", ["Konuşmacının sesini sisteme alır.", "Konuşmayı daha sonra dinlemek için kaydeder.", "Sistemden gelen sesi salona yayar.", "Salondaki sesi bütünüyle keser."], "Sistemden gelen sesi salona yayar.", "Mikrofon konuşmayı alır. Sistemden gelen sesi salona yayan araç C’deki hoparlördür."),
      5: lightSoundVisual("empty-room", "İki boş sınıfta da perdeler açık ve pencereden gün ışığı geliyor. A’da lamba açık, B’de kapalı.", "Gün ışığı yeterliyken boş sınıfta hangi uygulama gereksiz elektrik tüketimini önler?", ["A’daki lambayı açık bırakmak", "B’deki gibi lambayı kapalı tutmak", "Perdeyi çekip lambayı açmak", "İkinci bir lamba daha açmak"], "B’deki gibi lambayı kapalı tutmak", "Her iki sınıf da boş ve gün ışığı alıyor. B’de lambanın kapalı olması bu durumda gereksiz elektrik tüketimini önler.")
    },
    orta: {
      1: lightSoundVisual("street", "A lambasının çizgileri yürüyüş yoluna ve yukarıya doğru yayılıyor. B lambasının üstünde bir kapak var ve ışığı yalnızca aşağıdaki yürüyüş yoluna düşüyor.", "İki lambanın da yürüyüş yolunu yeterince aydınlattığı ölçülmüş. Hangisi gökyüzüne daha az gereksiz ışık gönderir ve neden?", ["A, çünkü yukarıya da ışık gönderir.", "B, çünkü kapağı ışığı yola yönlendirir.", "A, çünkü lambanın çevresi açıktır.", "İkisi eşittir, çünkü ikisi de yolu aydınlatır."], "B, çünkü kapağı ışığı yola yönlendirir.", "Yolun aydınlanması ile gökyüzüne ışık saçılması farklıdır. B’de üstteki kapak ışığın yukarı yayılmasını engeller ve ışığı yola yönlendirir."),
      4: lightSoundVisual("door", "İki düzende hoparlör solda, ölçer aynı uzaklıkta sağda. Kapı açıkken ses ölçerin göstergesi 4 birim, kapalıyken 2 birim.", "Hoparlörün ayarı ve ölçerin yeri aynı tutuluyor. Bu ölçümlere dayanarak ne söylenebilir?", ["Kapı kapatılınca ölçere daha az ses ulaştı.", "Kapı açılınca ölçere daha az ses ulaştı.", "Kapalı kapı sesi tamamen kesti.", "Kapının açık veya kapalı olması sonucu değiştirmedi."], "Kapı kapatılınca ölçere daha az ses ulaştı.", "Değiştirilen koşul kapının durumudur. Gösterge 4’ten 2’ye düşmüştür. Ses azalmıştır ama gösterge sıfır olmadığı için tamamen kesilmemiştir."),
      7: lightSoundVisual("power", "A ampulünün gücü 40 W, B’nin 9 W. İkisi de aynı parlaklıkta ışık verir.", "İki ampul eşit süreyle kullanılacak ve ikisi de masayı yeterince aydınlatıyor. Hangisi daha az elektrik enerjisi tüketir?", ["A, çünkü gücü daha büyük.", "A, çünkü 40 W daha parlak demektir.", "B, çünkü aynı süre boyunca daha düşük güç kullanır.", "İkisi eşit, çünkü parlaklıkları aynı."], "B, çünkü aynı süre boyunca daha düşük güç kullanır.", "B, 9 W; A ise 40 W güç kullanır. Süre aynı olduğunda daha düşük güçlü ampul daha az enerji tüketir. Aynı parlaklık, aynı enerji tüketimi demek değildir.")
    },
    zor: {
      4: lightSoundVisual("sky", "A’da lambanın üstü açık ve ışık yana ve yukarıya da yayılıyor; gözlemde 2 yıldız sayılmış. B’de lamba kapaklı, ışık aşağıya yönelmiş; 5 yıldız sayılmış.", "Aynı bahçede art arda yapılan iki gözlemde de hava açık, lamba ve gözlem yeri aynı. Yalnız lambanın üstüne kapak eklenmiş. Bu gözlem hangi görüşü destekler?", ["Kapak eklenince gökyüzünde yeni yıldızlar oluşur.", "Gökyüzüne giden yapay ışığı azaltmak yıldızların görülmesini kolaylaştırabilir.", "İlk gözlemde gökyüzünde yalnız iki yıldız vardı.", "Kapak, lambanın daha fazla ışık üretmesini sağlamıştır."], "Gökyüzüne giden yapay ışığı azaltmak yıldızların görülmesini kolaylaştırabilir.", "Kapaklı düzende ışık aşağıya yöneliyor ve aynı noktadan 2 yerine 5 yıldız seçilebiliyor. Değişen yıldız sayısı değil, gözlemcinin görebildiği yıldız sayısıdır."),
      8: lightSoundVisual("noise", "Ses göstergesi önce ve sonra: girişte 6 ve 4, teneffüste 8 ve 3, çıkışta 5 ve 4 birim.", "Okulda bir düzenleme yapılmadan önce ve yapıldıktan sonra, ölçer koridorun aynı yerinde kullanıldı. Grafiğe göre ses göstergesi en çok hangi zaman diliminde ve kaç birim azalmıştır?", ["Girişte 3 birim", "Teneffüste 5 birim", "Teneffüste 8 birim", "Çıkışta 4 birim"], "Teneffüste 5 birim", "Azalmayı bulmak için önceki değerden sonraki değeri çıkarırız. Giriş 6 − 4 = 2, teneffüs 8 − 3 = 5, çıkış 5 − 4 = 1 birim. En büyük azalma teneffüstedir.")
    }
  };
  function earthVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-earth-" + name + ".svg", imageAlt: alt };
  }
  const earthVisuals = {
    kolay: {
      1: earthVisual("day-night", "Güneş solda. Işık okları Dünya’nın açık renkli sol yarısına doğru. A bu yarıda, B sağdaki koyu yarıda.", "Dünya’nın bu çiziminde A ve B’de sırasıyla gündüz mü, gece mi yaşanır?", ["Gece, gündüz", "Gündüz, gece", "Her ikisinde gündüz", "Her ikisinde gece"], "Gündüz, gece", "Güneş’e bakan A ışık aldığı için gündüz, ışığın ulaşmadığı taraftaki B ise gece yaşar. Dünya döndükçe aydınlık ve karanlıkta kalan yerler değişir."),
      3: earthVisual("crust", "İç içe üç katmanlı Dünya kesiti. A oku en dıştaki ince katmanı, B onun altındaki kalın katmanı, C merkezdeki katmanı gösteriyor.", "Bu basitleştirilmiş Dünya modelinde yer kabuğu hangi harfle gösterilmiştir?", ["A", "B", "C", "Üçü de"], "A", "Yer kabuğu Dünya’nın en dıştaki katmanıdır. A bu ince dış katmanı, B ve C daha derindeki katmanları gösterir."),
      5: earthVisual("weathering", "İlk çizimde çatlağı bulunan tek bir kayaç, sonraki çizimde ise farklı büyüklükte birkaç kayaç parçası var.", "Zamanla su ve sıcaklık değişimlerinden etkilenen kayaçta hangi değişim çizilmiştir?", ["Birden fazla parça birleşmiş.", "Kayaç eriyip su olmuş.", "Kayaç daha küçük parçalara ayrılmış.", "Kayaç toprağın altında büyümüş."], "Kayaç daha küçük parçalara ayrılmış.", "Önce çatlaklı tek kayaç, sonra birden fazla küçük parça görüyoruz. Çatlaklar zamanla büyüyebilir ve kayaç parçalanabilir.")
    },
    orta: {
      1: earthVisual("shadows", "Aynı dik çubuk, aynı yerde iki kez gözleniyor. İlk çizimde Güneş ufka daha yakın ve gölge daha uzun. İkinci çizimde Güneş daha yüksekte ve gölge daha kısa.", "Çubuğun boyu ve konumu değişmedi. Bu iki gözleme göre gölge neden kısalmış olabilir?", ["Güneş gökyüzünde daha yüksekte göründü.", "Çubuğun boyu uzadı.", "Güneş gökyüzünde ufka yaklaştı.", "Çubuğun bulunduğu yer değişti."], "Güneş gökyüzünde daha yüksekte göründü.", "İkinci çizimde ışık daha dik bir açıyla geliyor. Çubuk aynı olmasına rağmen gölge kısalıyor. Dünya döndükçe Güneş gün içinde gökyüzünde farklı yüksekliklerde görünür."),
      4: earthVisual("orbit", "Güneş ortada, Dünya yörüngesi üzerinde eşit süre aralıklı K, L, M ve N noktaları var. K ve M yörüngenin karşılıklı noktalarıdır. Oklar yörünge boyunca ilerlemeyi gösterir.", "Modelde Dünya her iki komşu konum arasında yaklaşık 3 ay ilerliyor. K’den başlayıp ok yönünde M’ye ulaşması yaklaşık kaç ay sürer?", ["3 ay", "6 ay", "9 ay", "12 ay"], "6 ay", "K’den M’ye yörüngenin yarısı kadar yol alınır. İki komşu konum aralığı geçilir: 3 + 3 = 6 ay. K’ye tekrar dönmek ise dört aralık, yaklaşık bir yıl sürer."),
      7: earthVisual("fossil-model", "Solda bir yaprak killi yüzeye bastırılmış. Sağda yaprak kaldırılmış ve yaprağın biçiminde bir iz kalmış.", "Bu çalışma gerçek bir fosil üretmez. Model, fosiller hakkında hangi düşünceyi örnekler?", ["Bir canlının kendisi olmasa da geride bıraktığı iz bulunabilir.", "Bütün fosiller yalnız yapraklardan oluşur.", "Toprakta görülen her iz mutlaka bir fosildir.", "Fosiller birkaç dakika içinde oluşur."], "Bir canlının kendisi olmasa da geride bıraktığı iz bulunabilir.", "Yaprak kaldırılınca kendisi gitmiş, biçiminin izi kalmıştır. Geçmişte yaşamış bir canlının korunmuş izi de onun hakkında bilgi verebilir. Gerçek fosilleşme bu sınıf modeli kadar hızlı değildir.")
    },
    zor: {
      4: earthVisual("tilt", "Güneş, iki Dünya konumunun ortasında. Her iki yerde eksen aynı yöne eğik; K kuzey, G güney ucunu gösteriyor. A’da kuzey ucu Güneş’e doğru, B’de Güneş’ten uzağa eğik.", "Modelde A ve B, Dünya’nın Güneş’e eşit uzaklıktaki iki konumudur. Kuzey Yarım Küre hangi konumda yaz koşullarına daha yakındır ve neden?", ["A’da; kuzey ucu Güneş’e doğru eğiktir.", "B’de; kuzey ucu Güneş’ten uzağa eğiktir.", "A’da; Dünya’nın Güneş’e daha yakın olmasından dolayı.", "İkisinde aynı; Dünya’nın eksen eğikliği önemli değildir."], "A’da; kuzey ucu Güneş’e doğru eğiktir.", "A’da Kuzey Yarım Küre Güneş’e doğru eğildiği için Güneş ışınlarını daha dik alır ve gündüzler uzar. Çizimde uzaklıklar eşit; bu fark eksenin eğikliği ile ilgilidir."),
      8: earthVisual("rock-test", "Başlangıçta aynı koşullardaki su dolu iki kapta ikişer kayaç parçası vardı. Bekletilen A kabında sonunda 2 parça, hareket ettirilen B kabında 7 parça sayıldı.", "Eş kayaç parçaları ve eş miktarda su kullanılan iki kap aynı süre gözlendi. Görselde yalnız B kabı hareket ettirildi. Gözleme dayanarak hangi sonuca varılabilir?", ["Su her kayaç türünü aynı sürede yedi parçaya ayırır.", "Hareket ettirilen kapta daha çok parçalanma gözlenmiştir.", "A kabında hareket olmadan bütün kayaçlar erimiştir.", "B kabındaki taşların sayısı deney başlamadan önce daha fazlaydı."], "Hareket ettirilen kapta daha çok parçalanma gözlenmiştir.", "Başlangıçta iki kapta da parça sayısı 2’dir. A’da sayı değişmemiş, B’de 7 olmuştur. Bu sonuç B’de parçalanma gözlendiğini destekler; bütün kayaçların aynı şekilde parçalanacağını göstermez.")
    }
  };
  function matterVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-matter-" + name + ".svg", imageAlt: alt };
  }
  const matterVisuals = {
    kolay: {
      1: matterVisual("states", "K kabında buz küpleri, L kabında su, M balonunda hava var.", "Görseldeki K, L ve M maddeleri sırasıyla hangi hâldedir?", ["Sıvı, katı, gaz", "Katı, gaz, sıvı", "Katı, sıvı, gaz", "Gaz, sıvı, katı"], "Katı, sıvı, gaz", "K’deki buz küpleri kendi şeklini korur ve katıdır. L’deki su kabın şeklini alır ve sıvıdır. M’deki hava balonun içini doldurur ve gazdır."),
      3: matterVisual("pour", "A dar bir kap, B geniş bir kap. A’daki suyun tamamı B’ye aktarılmış. B’de su seviyesi daha alçak.", "Taşma veya dökülme olmadığına göre kap değişince su için ne değişmiştir?", ["Yalnızca miktarı", "Kabın içinde aldığı şekil", "Miktarı ve hâli", "Ne miktarı ne şekli"], "Kabın içinde aldığı şekil", "Suyun tamamı B’ye geçtiği için miktar aynıdır. Geniş kapta aynı miktar su daha alçak seviyeye kadar yükselir. Sıvı su yeni kabın şeklini almıştır."),
      5: matterVisual("surface", "A kapağı suyun üstünde. B bilyesi suyun dibinde.", "Görselde suya bırakılan iki cisim için doğru gözlem hangisidir?", ["İkisi de suda yüzer.", "A batar, B yüzer.", "İkisi de suda batar.", "A yüzer, B batar."], "A yüzer, B batar.", "A kapağı suyun yüzeyinde kaldığı için yüzer. B bilyesi dibe indiği için batar. Bu çizim yalnızca deneyde kullanılan cisimlerin davranışını gösterir."),
    },
    orta: {
      1: matterVisual("elastic", "A ve B şeritleri başlangıçta 6 cm. Çekilince ikisi de 9 cm. Bırakılınca A 6 cm, B 8 cm.", "Hangi şerit çekme etkisi kalktığında başlangıçtaki uzunluğuna dönmüştür?", ["Yalnız A", "Yalnız B", "A ve B", "Hiçbiri"], "Yalnız A", "A, çekme bittikten sonra 6 cm’ye döner. B ise 8 cm kalır. Esnekliğe kanıt olan, yalnızca uzamak değil, etki kalkınca eski biçimine dönmektir."),
      4: matterVisual("air", "Kuru kâğıt ters çevrilmiş bardağın iç tabanında. Bardak dik tutulunca kâğıt kuru. Eğilince kabarcıklar çıkıyor, su yükseliyor ve kâğıt ıslanıyor.", "Ters bardak dik tutulduğunda su neden kâğıda kadar yükselmemiştir?", ["Kâğıt suyu hiç emmez.", "Bardaktaki hava yer kaplar.", "Bardağın içindeki su buharlaşır.", "Su, açık ağızdan hiçbir koşulda içeri giremez."], "Bardaktaki hava yer kaplar.", "Dik tutulduğunda bardağın içinde hava kalır ve suyun kâğıda ulaşacağı bölgeyi doldurur. Bardak eğilince bir miktar hava kabarcık olarak çıkar, su yükselir ve kâğıda ulaşır."),
      7: matterVisual("melt-freeze", "K’de buz küpleri gösteriliyor. Isı alan K, su bulunan L’ye dönüşüyor. Isı veren L, buz bulunan M’ye dönüşüyor.", "Görseldeki K → L ve L → M değişimlerinin sırası nedir?", ["Donma, erime", "Buharlaşma, donma", "Erime, donma", "Erime, buharlaşma"], "Erime, donma", "Buz ısı aldığında sıvı suya dönüşür: erime. Sıvı su yeterince ısı verdiğinde yeniden katılaşır: donma. Her iki değişimde de madde sudur; hâli değişir."),
    },
    zor: {
      4: matterVisual("displace", "Önce ölçü kabında 50 mL su var. Taş tamamen su altında kalınca seviye 80 mL. Su taşmamış.", "Kabın üzerindeki değer, taşın hacmini bulmak için nasıl kullanılmalıdır?", ["80 − 50 = 30 mL", "80 + 50 = 130 mL", "Yalnızca ilk değer: 50 mL", "Yalnızca son değer: 80 mL"], "80 − 50 = 30 mL", "Taş tamamen battığı için kendi hacmi kadar suyun yerini kaplar. Su seviyesi 50 mL’den 80 mL’ye yükselmiş. Taşın hacmi son değer ile ilk değerin farkıdır: 30 mL."),
      8: matterVisual("absorb", "Her malzemeye 20 mL su verilmiş. Kapta 1 dakika sonra kalan su: A 12 mL, B 5 mL, C 18 mL.", "Eş büyüklükteki malzemelere aynı miktarda su verildi. Su kaybı olmadı; kapta kalan su malzemenin emmediği kısımdır. En çok suyu hangisi, ne kadar emmiştir?", ["A, 12 mL", "B, 5 mL", "B, 15 mL", "C, 18 mL"], "B, 15 mL", "Emilen miktarı bulmak için kalan suyu 20 mL’den çıkar. A: 8 mL, B: 15 mL, C: 2 mL. Kapta en az su bırakan B, en çok suyu emmiştir."),
    },
  };
  function circuitVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-circuit-" + name + ".svg", imageAlt: alt };
  }
  const circuitVisuals = {
    kolay: {
      1: circuitVisual("parts", "Pil devrenin üstünde, anahtar sağda, ampul altta. A oku pile, B oku anahtara, C oku ampule, D oku bir kabloya gidiyor.", "Devrede ışık veren parça hangi harfle gösterilmiştir?", ["A", "B", "C", "D"], "C", "C, ampulü gösterir. Pil enerji sağlar, anahtar yolu açıp kapatır ve kablolar parçaları birbirine bağlar. Işık veren parça ampuldür."),
      3: circuitVisual("switch", "İki devrede de bir pil, bir ampul ve bir anahtar var. A’da anahtarın iki ucu arasında boşluk var. B’de iki uç birbirine değiyor.", "Çizimde tüm parçalar sağlamdır. Hangi devrede ampul yanar?", ["Yalnız A", "Yalnız B", "A ve B", "Hiçbiri"], "Yalnız B", "B’de anahtar kapalıdır ve pilin iki ucu arasında ampulden geçen kesintisiz bir yol vardır. A’da anahtar açık olduğundan bu yol kesilir."),
      5: circuitVisual("gap", "Soldaki pilin artı ve eksi uçları ayrı kablolarla bağlanmış. Üst kablo ampulün A ucuna bağlı. Alt kablo P’de bitiyor; ampulün B ucu ile P arasında bir boşluk var.", "Pil ve ampul sağlamdır. Ampulün iki ucundan da geçen yolu tamamlamak için hangi iki nokta birleştirilmeli?", ["A ile B", "P ile A", "P ile B", "P ile pilin eksi ucu"], "P ile B", "Üstteki yol pilin artı ucundan ampulün A ucuna ulaşıyor. Akımın ampulden geçip pilin eksi ucuna dönebilmesi için ampulün B ucu boşta kalan P’ye bağlanmalıdır."),
    },
    orta: {
      1: circuitVisual("source", "A’da ampul ve pil bir kapalı yol üzerinde. B’de aynı ampul var ama pil yok; bağlantı kablosu kapalı bir halka oluşturuyor.", "İki çizimde de kapalı bir yol var. Buna rağmen neden yalnız A’daki ampul yanar?", ["A’daki kablo daha uzun olduğu için.", "B’de ampulün uçları hiç bağlı olmadığı için.", "A’da ampule elektrik enerjisi sağlayan pil bulunduğu için.", "B’de anahtar kapalı olduğu için."], "A’da ampule elektrik enerjisi sağlayan pil bulunduğu için.", "Kapalı yol tek başına yetmez. A’daki pil devreye enerji sağlar. B’de iki ucu bağlı bir ampul olsa da devrede enerji kaynağı olmadığı için ampul yanmaz."),
      4: circuitVisual("materials", "Aynı pilli devrede Q ve R uçları arasına ayrı ayrı iki şerit yerleştirilmiş. Alüminyum şeritle ampul yanmış, kuru plastik şeritle yanmamış.", "Şeritler aynı boyutta, bağlantılar sağlam ve değişen tek şey şeridin malzemesidir. Bu gözlemler hangi sonucu destekler?", ["İki şerit de akımı geçirir.", "Kuru plastik akımı geçirir, alüminyum geçirmez.", "Şeritler eşit boyutta olduğu için aynı sonucu verir.", "Alüminyum akımı geçirir, kuru plastik geçirmez."], "Alüminyum akımı geçirir, kuru plastik geçirmez.", "Şerit, devrenin Q ile R arasındaki boşluğuna yerleştirilmiştir. Ampul alüminyumla yanıyorsa o şeritten akım geçmiştir. Plastik şerit takılınca ampulün sönük kalması, bu koşullarda plastiğin akımı iletmediğini gösterir."),
      7: circuitVisual("two-switches", "Pil ve ampul aynı yol üzerinde. Üst yoldaki K anahtarı açık. Alt yoldaki L anahtarı kapalı. Başka yol yok.", "Tüm parçalar sağlamdır. Ampulü yakmak için hangi işlem yeterlidir?", ["Yalnız K’yi kapatmak", "Yalnız L’yi açmak", "K’yi kapatıp L’yi açmak", "K’yi açık bırakmak"], "Yalnız K’yi kapatmak", "Akımın dolaşabileceği tek yol hem K’den hem L’den geçer. L zaten kapalıdır. K kapanınca yol tamamlanır. Birini kapatıp ötekini açmak, yolu yeniden keser."),
    },
    zor: {
      4: circuitVisual("diagnose", "Aynı devrede üç deneme yapılmış: P pili ve A ampulü ile yandı; Q pili ve A ampulü ile yanmadı; Q pili ve B ampulü ile yanmadı.", "Kablolar ile ampul yuvası sağlam, anahtar üç denemede de kapalı. Tablodaki sonuçların tümü hangi yorumu destekler?", ["Anahtar üç denemede de açık kalmıştır.", "Q pili bu devre için yeterli enerji veremiyor olabilir.", "A ampulü hiçbir pille çalışmıyor.", "Sorun kesinlikle B ampulündedir."], "Q pili bu devre için yeterli enerji veremiyor olabilir.", "İlk iki denemede yalnızca pil değişiyor. A ampulü P ile yanarken Q ile yanmıyor. Q, B ampulüyle de ışık vermiyor. Bu sonuçlar sorunun Q piliyle ilişkili olabileceğini gösterir; B ampulünün sağlam olup olmadığını tek başına söylemez."),
      8: circuitVisual("fair", "Deneme kartları malzeme, şerit boyu ve kullanılan pil bilgilerini gösteriyor. K: Alüminyum, 4 cm, P. L: Plastik, 4 cm, P. M: Plastik, 8 cm, P. N: Alüminyum, 4 cm, Q.", "Bu denemelerde ampul, anahtar ve şerit kalınlığı hep aynı. Ampulün yanmasında yalnızca şerit malzemesinin etkisini karşılaştırmak için hangi iki deneme seçilmeli?", ["K ve M", "K ve N", "K ve L", "L ve N"], "K ve L", "K ve L aynı P pilini ve 4 cm’lik şeritleri kullanır. K’de alüminyum, L’de plastik vardır. Yalnız malzeme değiştiği için sonuçtaki farkı bu değişkenle ilişkilendirebiliriz. K ve M’de boy, L ve N’de pil de değişir."),
    },
  };
  function environmentVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-environment-" + name + ".svg", imageAlt: alt };
  }
  const environmentVisuals = {
    kolay: {
      1: environmentVisual("sorting", "Masada kullanılmış bir kalem pili var. K kutusunda Kâğıt, L kutusunda Atık Pil, M kutusunda Cam yazıyor.", "Kullanılmış pil okulda hangi kutuya bırakılmalıdır?", ["K", "L", "M", "K ve M’den herhangi birine"], "L", "L, atık piller için ayrılmış kutudur. Pil, kâğıt ya da cam değildir. Ayrı toplandığında bu atık, diğer atıklara karışmadan uygun şekilde işlenebilir."),
      3: environmentVisual("tap", "K’de musluk açık ve su akıyor. L’de musluk kapalı ve su akmıyor.", "İki öğrenci de dişlerini aynı süreyle fırçalıyor. Fırçalama sırasında hangi tercih su tasarrufu sağlar?", ["K, çünkü su sürekli akıyor.", "İkisi aynı, çünkü süre eşit.", "L, çünkü kullanılmayan su akmıyor.", "K, çünkü su lavaboya gidiyor."], "L, çünkü kullanılmayan su akmıyor.", "Diş fırçası kullanılırken musluğun açık kalması gerekmez. L’de musluk kapalı olduğu için o süre boyunca kullanılmayan su boşa akmaz."),
      5: environmentVisual("habitat", "Gölet krokisinde kuş yuvaları sazlığın içinde. A yolu sazlıktan geçiyor. B yolu sazlığın dışından dolaşıyor.", "Ziyaretçiler kuşların yuvalarını daha az rahatsız etmek için hangi yolu seçmeli?", ["A; yuvaların yanından geçer.", "A; sazlığın içinden geçer.", "İkisi de sazlığın içinden geçer.", "B; sazlığın dışında kalır."], "B; sazlığın dışında kalır.", "B, sazlıktaki yuvaların arasından geçmez. İşaretli yolda kalıp yuvalardan uzak durmak, kuşların yaşam alanını daha az rahatsız eder."),
    },
    orta: {
      1: environmentVisual("refill", "A planı: her gün bir yeni tek kullanımlık şişe. Beş güne beş şişe çizilmiş. B planı: beş gün boyunca aynı matara yeniden dolduruluyor.", "Her iki planda ekip aynı miktarda su içiyor. B planı neden daha az ambalaj atığı oluşturur?", ["Boş şişeleri daha küçük hacme sıkıştırır.", "Her gün yeni bir ambalaj kullanmadan aynı matarayı doldurur.", "Yalnızca içme suyu miktarını azaltır.", "A’daki şişeleri çöpe atmadan ayrı bir kutuya taşır."], "Her gün yeni bir ambalaj kullanmadan aynı matarayı doldurur.", "A’da beş günde beş yeni şişe kullanılır. B’de aynı matara tekrar doldurulur ve her gün yeni şişe atığı çıkmaz. Bu, atık oluştuktan sonra ayrıştırmak değil, oluşmasını önlemektir."),
      4: environmentVisual("soil", "A tepsisi bitki örtülü, B tepsisi çıplak topraklı. A’dan akan su açık renkli ve az topraklı, B’den akan su koyu ve daha çok topraklı.", "Eş eğimdeki iki tepsiye aynı miktarda su dökülüyor. Modeldeki gözlem hangi çıkarımı destekler?", ["Bitki örtüsü suyla taşınan toprak miktarını azaltabilir.", "Bitki örtüsü toprağın suyla taşınmasını hızlandırır.", "Eğimler eşit olduğundan iki tepsiden de aynı miktarda toprak taşınır.", "B’deki su daha koyu olduğundan B tepsisine daha fazla su dökülmüştür."], "Bitki örtüsü suyla taşınan toprak miktarını azaltabilir.", "Tepsilere verilen su ve eğim aynı. Buna rağmen A’dan akan suda daha az toprak var. Bu modelde bitki örtüsü toprağın taşınmasını azaltmıştır."),
      7: environmentVisual("litter", "Aynı avluda iki gün ölçülmüş: Öğle çıkışında salı 12, çarşamba 8 parça; gün sonunda salı 16, çarşamba 10 parça atık sayılmış.", "Salıdan çarşambaya atık sayısı hangi ölçüm saatinde daha çok azalmıştır?", ["Öğle çıkışında, 4 parça", "Gün sonunda, 6 parça", "İki saatte de 4 parça", "Gün sonunda, 10 parça"], "Gün sonunda, 6 parça", "Aynı saatleri karşılaştır. Öğle çıkışında 12 − 8 = 4, gün sonunda 16 − 10 = 6 parça azalma var. 10, son ölçümdeki atık sayısıdır; azalma değildir."),
    },
    zor: {
      4: environmentVisual("visitors", "Park A: 20 ziyaretçi, 6 parça atık. Park B: 40 ziyaretçi, 8 parça atık.", "İki benzer parkta bir saatlik sayım yapılıyor. Ziyaretçi sayıları farklı. 20 ziyaretçi başına hangi parkta daha az yerde atık gözlenmiştir?", ["A’da; toplamda 6 parça, B’de 8 parça.", "B’de; 20 ziyaretçi başına 4 parça, A’da 6 parça.", "İkisinde eşit; sayım birer saat sürmüş.", "A’da; 20 ziyaretçi başına 3 parça, B’de 8 parça."], "B’de; 20 ziyaretçi başına 4 parça, A’da 6 parça.", "B’de 40 ziyaretçi, iki tane 20 kişilik gruba karşılık gelir. 8 ÷ 2 = 4 parça düşer. A’da 20 ziyaretçiye 6 parça düşer. Ziyaretçi sayısı eşitlenince B’nin değeri daha küçüktür."),
      8: environmentVisual("campaign", "İki benzer okul bahçesinde önce ve sonra yerdeki atık sayısı verilmiş. A: 18’den 10’a, B: 17’den 9’a. Hatırlatma afişi yalnız A’ya asılmış.", "Sayımlar eş süreyle ve benzer okul günlerinde yapıldı. Afişin etkisi hakkında bu iki bahçenin verisine dayanarak hangisi söylenebilir?", ["Afiş, azalışın tek nedenidir; A’da sayı düştü.", "Yalnızca afiş olan A’da atık sayısı azaldı.", "İki bahçede de 8 parça azalma olduğu için azalış yalnız afişe bağlanamaz.", "Afiş işe yaramaz; A’da hiç azalma yoktur."], "İki bahçede de 8 parça azalma olduğu için azalış yalnız afişe bağlanamaz.", "A’daki azalma 18 − 10 = 8, B’deki azalma 17 − 9 = 8’dir. Afiş olmayan bahçede de aynı büyüklükte azalma görülmesi başka etkenlerin de olabileceğini gösterir."),
    },
  };
  function foodVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-food-" + name + ".svg", imageAlt: alt };
  }
  const foodVisuals = {
    kolay: {
      1: foodVisual("plate", "A tabağında bulgur, mercimek ve salatalık var. B tabağında üç dilim ekmek var.", "Görselde hangi tabakta daha fazla farklı yiyecek çeşidi vardır?", ["A, çünkü üç farklı yiyecek var.", "B, çünkü üç dilim ekmek üç farklı çeşittir.", "İki tabakta da bir çeşit var.", "Çeşitleri bulmak için yalnız tabakların boyuna bakılır."], "A, çünkü üç farklı yiyecek var.", "A’da bulgur, mercimek ve salatalık olmak üzere üç farklı yiyecek vardır. B’de üç dilim olsa da hepsi ekmektir. Parça sayısı ile yiyecek çeşidi aynı şey değildir."),
      3: foodVisual("water", "Eşit kütlede iki örnek karşılaştırılıyor. A salatalık, B kraker. Yüz eş parçalı çubuğun A’da 95, B’de 4 parçası su olarak işaretlenmiş.", "Görseldeki örneklerden hangisinin eşit kütledeki miktarı daha fazla su içerir?", ["A örneği", "B örneği", "İkisi eşit", "İkisinde de su yoktur."], "A örneği", "İki çubuk da 100 eş parçayı temsil ediyor. Su bölümü A’da 95, B’de 4 parça. Bu örnekte daha fazla su içeren yiyecek salatalıktır. Kraker kuru görünse de su miktarı sıfır değildir."),
      5: foodVisual("date", "Ürün kartında Üretim tarihi: 6 Mayıs, Son tüketim tarihi: 12 Mayıs, Paket ağırlığı: 200 g yazıyor.", "Bu örnek paketin son tüketim tarihi hangisidir?", ["6 Mayıs", "12 Mayıs", "6 ve 12 Mayıs", "Etikette tarih yok."], "12 Mayıs", "Etikette 6 Mayıs, üretim tarihi olarak yazılmıştır. 12 Mayıs ise ayrı satırda son tüketim tarihi olarak belirtilmiştir. Tarihlere bakarken satırın başlığını da okumak gerekir."),
    },
    orta: {
      1: foodVisual("protein", "100 gram başına protein miktarları: örnek A 8 g, örnek B 3 g, örnek C 5 g.", "Örneklerin her birinden 100 g alınıyor. En çok protein içeren örnek ve bunu gösteren değer hangisidir?", ["A: 8 g protein", "B: 3 g protein", "C: 5 g protein", "İçerikleri eşit: hepsi 100 g protein"], "A: 8 g protein", "Tablo, yiyeceklerin aynı miktarı için protein değerlerini verir. 8 > 5 > 3 olduğundan A en çok proteini içerir. Yiyeceklerin kütlesinin eşit olması içeriklerinin eşit olduğu anlamına gelmez."),
      4: foodVisual("menu", "Dört tepsi kartı: K’de sade yoğurt ve peynir; L’de bulgur ve ekmek; M’de sade yoğurt, bulgur ve elma; N’de bulgur, ekmek ve elma.", "Yiyecekleri tahıl, süt ürünü ve meyve gruplarına ayıran bir öğrenci, üç grubun da bulunduğu tek tepsiyi arıyor. Hangisini seçmeli?", ["K", "L", "M", "N"], "M", "M’de bulgur tahıl, sade yoğurt süt ürünü, elma meyvedir. N’de üç yiyecek adı görülse de bulgur ve ekmek aynı gruptadır; N’de süt ürünü yoktur."),
      7: foodVisual("parts", "Etikette 100 g için karbonhidrat 14 g, protein 6 g, yağ 4 g yazıyor.", "Bu etiket, aynı yiyecekte birden fazla besin içeriği bulunabileceğini nasıl gösterir?", ["Yalnız en yüksek değer olan karbonhidrat bulunur.", "Ölçülen 100 g, tek bir besin içeriğinin miktarıdır.", "Karbonhidrat, protein ve yağın her biri için sıfırdan büyük bir miktar yazıyor.", "Yağ en az olduğu için yiyecekte hiç yağ yoktur."], "Karbonhidrat, protein ve yağın her biri için sıfırdan büyük bir miktar yazıyor.", "100 g, yiyeceğin karşılaştırma miktarıdır. Aynı 100 g içinde 14 g karbonhidrat, 6 g protein ve 4 g yağ bulunur. Bir içeriğin miktarının küçük olması o içeriğin bulunmadığını göstermez."),
    },
    zor: {
      4: foodVisual("serving", "Örnek A etiketinde 50 g porsiyonda 4 g protein; örnek B etiketinde 100 g porsiyonda 6 g protein yazıyor.", "A ve B’nin etiketleri farklı porsiyon büyüklükleri kullanıyor. Her birinden 100 g alınırsa hangisi daha çok protein içerir?", ["B; 6 g, etiketteki 4 g’dan büyüktür.", "İkisi eşit; her birinden 100 g alınmıştır.", "A; 100 g’da 8 g, B’de 6 g protein vardır.", "A; 100 g’da 4 g, B’de 3 g protein vardır."], "A; 100 g’da 8 g, B’de 6 g protein vardır.", "A’da 50 g için 4 g protein var. 100 g, iki tane 50 g olduğundan A’nın değeri 4 + 4 = 8 g olur. B zaten 100 g için 6 g veriyor. Adil karşılaştırma için önce yiyecek miktarlarını eşitle."),
      8: foodVisual("drying", "Örnek meyvenin sütunu kurutmadan önce 100 g: 80 g su ve 20 g diğer kısım. Kurutmadan sonra 40 g: 20 g su ve 20 g diğer kısım.", "Bu basitleştirilmiş modele göre kurutma sırasında kütledeki azalma hangi değişimden kaynaklanır?", ["Diğer kısım 60 g azaldı, su değişmedi.", "Su 60 g azaldı, diğer kısım aynı kaldı.", "Su ve diğer kısım otuzar gram azaldı.", "Su 20 g arttı, diğer kısım arttı."], "Su 60 g azaldı, diğer kısım aynı kaldı.", "Su, modelde 80 g’dan 20 g’a düşüyor: 80 − 20 = 60 g azalma. Diğer kısım her iki sütunda da 20 g. Toplamdaki 100 − 40 = 60 g azalma bu modelde su kaybından gelir."),
    },
  };
  function economyVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-economy-" + name + ".svg", imageAlt: alt };
  }
  const economyVisuals = {
    kolay: {
      1: economyVisual("chain", "Domatesin yolculuğu: 1. serada yetiştirme, 2. kamyonla pazara taşıma, 3. evde salata yapıp yeme.", "Domatesin üretildiği yerden satış yerine ulaştırıldığı aşama hangisidir?", ["2. aşama: dağıtım", "1. aşama: dağıtım", "3. aşama: üretim", "3. aşama: dağıtım"], "2. aşama: dağıtım", "Serada domates yetiştirmek üretimdir. Kamyon, domatesi seradan pazara ulaştırır; buna dağıtım denir. Evde domatesi yeme ise tüketimdir."),
      3: economyVisual("needs", "Yarınki ders için boş bir defter gerekiyor; Duru’nun boya kalemi var. Defter 45 TL, yeni boya 40 TL, çıkartma 20 TL. Bütçe 50 TL.", "Duru, yarınki derse hazırlık için bütçesinde önce neye yer vermeli?", ["Deftere", "Yeni boyaya", "Çıkartmaya", "Yeni boya ve çıkartmaya"], "Deftere", "Önce yarın için gerekli olup evde bulunmayan eşyayı belirle: defter. 45 TL, 50 TL’lik bütçeyi aşmaz. Boyası zaten var; çıkartma ise ders için gerekli değil."),
      5: economyVisual("receipt", "Örnek fişte bir defter ve iki silgi yazıyor. Alışveriş çantasında bir defter ve bir silgi var.", "Alışverişi kontrol eden öğrenci önce hangi farkı görevliye göstermeli?", ["Fişte iki silgi, çantada bir silgi var.", "Fişte iki defter, çantada bir defter var.", "Çantada fişte yazmayan bir defter var.", "Fiş ve çantadaki ürün sayıları aynı."], "Fişte iki silgi, çantada bir silgi var.", "Defter iki kayıtta da bir tane. Silgiyi karşılaştır: fişte iki adet, çantada bir adet. Ürün adının yanı sıra adedine de bakınca fark görülür."),
    },
    orta: {
      1: economyVisual("notebook", "Geri dönüştürülmüş kâğıttan defterin yolu: K’de atölye defter yapıyor, L’de araç kutuları okula taşıyor, M’de öğrenciler deftere yazıyor.", "Okula götüren araç gelmezse hangi aşama doğrudan aksar?", ["Dağıtım; hazır defterler okula ulaşmaz.", "Üretim; atölye henüz defter yapmamıştır.", "Tüketim; öğrenciler daha önce defter kullanmıştır.", "Üretim; araçta yeni defterler yapılmaktadır."], "Dağıtım; hazır defterler okula ulaşmaz.", "Atölye defterleri çoktan üretmiştir. Aracın görevi yapılmış ürünü okula taşımak, yani dağıtmaktır. Öğrenciler ürünü daha sonra kullanır; aksayan ilk iş taşımadır."),
      4: economyVisual("offer", "Üç paket kartı: A’da 6 kalem 60 TL, B’de 4 kalem 45 TL, C’de 6 kalem 55 TL. Alışveriş notu: En az 6 kalem, en çok 58 TL.", "Bir paket alınacak. Hem gereken kalem sayısına hem de bütçeye uyan seçenek hangisidir?", ["Yalnız C paketi", "Yalnız A paketi", "Yalnız B paketi", "A ve C paketleri"], "Yalnız C paketi", "A’da yeterli kalem var ama 60 TL bütçeyi aşar. B bütçeye uyar ama kalemleri yetmez. C, 6 kalemi 55 TL’ye verdiği için iki koşulu da karşılar."),
      7: economyVisual("leftover", "Piknik kaydı: A planında 24 ayran götürüldü, 20 içildi, 4 kaldı. B planında 22 götürüldü, 20 içildi, 2 kaldı. Kalanlar kullanılamadı.", "Hangi kayıt, aynı sayıda ayran tüketilirken daha az israf olduğunu gösterir?", ["B planı; içilen sayı aynı, artan daha az.", "A planı; daha çok ayran götürüldü.", "A planı; içilen ayran sayısı daha fazla.", "İki plan eşit; götürülen ayran sayısı aynı."], "B planı; içilen sayı aynı, artan daha az.", "İki planda da 20 ayran içilmiş. Fark, kullanılmadan kalanlarda: A’da 4, B’de 2. İhtiyaç aynı ölçüde karşılanırken B’de daha az ayran boşa gitmiş."),
    },
    zor: {
      4: economyVisual("route", "Dağıtım çizelgesi: A köprüden 25 dakika, köprü kapalı. B ana yoldan 40 dakika, açık. C tünelden 35 dakika, açık. Çıkış 08.10, son teslim 08.48.", "Sebzeler zamanında yetişmeli. Çizelgeye göre hangi rota seçilmeli?", ["C; açık ve 08.45’te varır.", "A; en kısa süreli rota.", "B; açık ve 08.40’ta varır.", "B; açık olan her rota zamanında yetişir."], "C; açık ve 08.45’te varır.", "A köprü kapalı olduğu için seçilemez. B açık ama 08.10’dan 40 dakika sonra saat 08.50 olur; geç kalır. C açık ve varış 08.45 olduğundan son teslim saatinden öncedir."),
      8: economyVisual("reuse", "İki haftalık kantin tablosu: 1. hafta 80 içecek, 80 tek kullanımlık bardak. 2. hafta 100 içecek, 50 tek kullanımlık bardak. 2. hafta kupa seçeneği var.", "Yalnız tablodaki verilere dayanarak hangi sonuca ulaşabiliriz?", ["Daha çok içecek verilmesine rağmen tek kullanımlık bardak sayısı azalmıştır.", "İkinci hafta daha az içecek verildiği için bardak kullanımı azalmıştır.", "Azalmayı yalnızca kupa seçeneğinin sağladığı kesin olarak kanıtlanmıştır.", "Kupa seçeneği açılınca tek kullanımlık bardak kullanımı tamamen bitmiştir."], "Daha çok içecek verilmesine rağmen tek kullanımlık bardak sayısı azalmıştır.", "İçecek sayısı 80’den 100’e çıkarken tek kullanımlık bardak 80’den 50’ye inmiş; 50 sıfır değildir. Tabloda kupa seçeneği görülüyor ama tek başına bu değişimin yalnızca kupadan kaynaklandığını kanıtlamaz."),
    },
  };
  function heritageVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-heritage-" + name + ".svg", imageAlt: alt };
  }
  const heritageVisuals = {
    kolay: {
      1: heritageVisual("weaving", "Sergi kartı A’da yan yana renkli iplik ruloları ve baklava desenli bir kilim var. Kart B’de bir tepsi ve hamur parçaları var.", "Hangi kart dokumacılıkla ilgili bir kültürel miras örneğini gösterir?", ["A; iplik ve kilim birlikte gösterilmiş.", "B; hamur parçaları dokumayı gösterir.", "A; kilim pişirme aracı olarak kullanılır.", "İkisi de; her el işi dokumadır."], "A; iplik ve kilim birlikte gösterilmiş.", "Önce görseldeki malzemelere bak: A’da iplik var. Kilim dokumak için iplikler tezgâhta birbirinin altından ve üstünden geçirilir. B’deki hamur ve tepsi yemek hazırlamayla ilgilidir."),
      3: heritageVisual("timeline", "Üç örnek aile kaydı karışık verilmiş: A, 1995 okul fotoğrafı; B, 1972 mektup; C, 1984 bayram defteri.", "Aile sergisinde kayıtlar en eskiden en yeniye dizilecek. Doğru sıra hangisidir?", ["B, C, A", "A, C, B", "C, B, A", "B, A, C"], "B, C, A", "En küçük yıl 1972, o kayıt B’dir. Sonra 1984 tarihli C gelir. En yeni kayıt 1995 tarihli A’dır. Tarihleri karşılaştırarak B, C, A sırasını buluruz."),
      5: heritageVisual("rule", "Sergi tabelasında “Camın içindeki eski deftere dokunma. Okumak için masadaki kopyayı kullan.” yazıyor.", "Öğrenci, defterin ilk sayfasını okumak istiyor. Hangi davranış hem okumasını sağlar hem asıl defteri korur?", ["Masadaki kopyayı açmak", "Camı açıp asıl deftere dokunmak", "Asıl defteri masaya taşımak", "Asıl defterin sayfasına işaret koymak"], "Masadaki kopyayı açmak", "Tabeladaki iki ipucunu birleştir: asıl deftere dokunulmaz; kopya okumak için bırakılmıştır. Kopyayı açarsak bilgiye ulaşır, eski sayfalara zarar vermeyiz."),
    },
    orta: {
      1: heritageVisual("source", "İki örnek kaynak: 1982 tarihli davetiyede “Cumartesi halk oyunu gösterisi” yazıyor. 2020’de kaydedilen bir anlatıda “Gösteri pazar günü yapıldı” deniyor.", "Gösterinin hangi gün yapıldığını araştıran öğrenci nasıl ilerlemeli?", ["O günden bir fotoğraf veya etkinlik haberi bulup iki kaynakla karşılaştırmalı.", "Davetiyeyi tek başına yeterli saymalı; plan hiç değişmez.", "Anlatıyı tek başına yeterli saymalı; hatıralar hep aynı kalır.", "İki kayıt farklıysa gösterinin hiç yapılmadığını yazmalı."], "O günden bir fotoğraf veya etkinlik haberi bulup iki kaynakla karşılaştırmalı.", "Davetiye planı, anlatı bir kişinin sonradan hatırladığını gösterir. İkisi farklı günler söylüyor. O günden tarihli bir fotoğraf veya haber, gösterinin gerçekte hangi gün yapıldığını sınamaya yardım eder."),
      4: heritageVisual("practice", "Üç aktarım kartı: A’da oyunun kuralları yazılıyor; B’de aile büyüğü oyunu gösteriyor; C’de öğrenciler oyunu arkadaşlarına oynatıyor.", "Bu çalışmada geleneksel oyun bilgisinin çocuklara uygulamalı olarak aktarıldığını en açık hangi iki kart gösterir?", ["B ve C", "A ve B", "A ve C", "Yalnız A"], "B ve C", "B’de bir aile büyüğü oyunun nasıl oynandığını gösterir. C’de öğrenciler öğrendikleri oyunu başkalarına oynatır. A kuralları saklar; uygulamalı aktarımı tek başına göstermez."),
      7: heritageVisual("damage", "Eski kumaş çiziminde yırtık sağ kenarda; bir ok doğrudan kumaşın üzerine güneş ışığı geldiğini gösteriyor.", "Kumaşı inceleyen öğrenci gördüklerini koruma görevlisine nasıl bildirmeli?", ["Yırtığın yerini ve güneş ışığını not etmeli; kumaşa dokunmamalı.", "Güneş izini silmek için kumaşı ıslatmalı.", "Yırtık büyümesin diye üstüne bant yapıştırmalı.", "Yırtığı daha iyi görmek için bezi kenarından çekmeli."], "Yırtığın yerini ve güneş ışığını not etmeli; kumaşa dokunmamalı.", "Çizimde iki durum var: sağ kenarda yırtık ve kumaşın üzerinde doğrudan güneş ışığı. Yerini ve koşulu yazılı bildirmek görevliye yardımcı olur. Islatmak, bantlamak veya çekmek esere zarar verebilir."),
    },
    zor: {
      4: heritageVisual("accounts", "İki örnek aile anlatısı: 1980’de “Bayram sabahı büyüklerimize gider, sonra komşuları ziyaret ederdik.” 2020’de “Önce büyüklerimizi görüntülü arar, sonra komşularımıza uğrarız.”", "Yalnız bu ailenin iki anlatısına dayanarak 1980’den 2020’ye neyin değişmediği söylenebilir?", ["Komşularla yüz yüze bayramlaşmak", "Büyüklerle yüz yüze bayramlaşmak", "Bütün ailelerin aynı şekilde bayramlaşması", "Büyüklerle görüntülü görüşmek"], "Komşularla yüz yüze bayramlaşmak", "Her iki anlatıda da komşulara gidildiği söylenir. Büyüklerle görüşme biçimi değişmiştir: eskiden ziyaret, sonra görüntülü arama. Bu iki kayıt yalnız bir aileye aittir; bütün aileler için sonuç çıkaramayız."),
      8: heritageVisual("evidence", "Örnek sergi kayıtları: K, 1962 tarihli fotoğrafta dükkân önünde çömlekler; L, 1965 tarihli fişte çömlek satışı; M, 2021 tarihli görüşmede dükkânın kapanışını hatırlayan bir komşu.", "“Bu dükkânda 1965 yılında çömlek satılıyordu.” iddiasını doğrudan destekleyen kaynak hangisidir?", ["L; hem yıl hem satış kayıtta var.", "K; çömlek resmi 1965’te satışı kanıtlar.", "M; görüşmenin tarihi satışın da o yıl olduğunu gösterir.", "K ve M; iki kaynak varsa tarih kesinleşir."], "L; hem yıl hem satış kayıtta var.", "İddia hem 1965 yılını hem satış yapıldığını içerir. K yalnız 1962’de çömlek görüldüğünü gösterir; M kapanışla ilgili bir anlatıdır. L’de ise 1965 tarihi ve satış birlikte yer alır."),
    },
  };
  function classroomVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-classroom-" + name + ".svg", imageAlt: alt };
  }
  const classroomVisuals = {
    kolay: {
      2: classroomVisual("hand", "Sınıfta oturan bir öğrenci bir elini başının üstüne kaldırmış. Önündeki kitap kapalı, öğretmen karşısında.", "Which classroom instruction matches the picture?", ["Close your book.", "Raise your hand.", "Clean the board.", "Stand up."], "Raise your hand.", "Görselde öğrenci oturmaya devam ediyor ama bir elini yukarı kaldırıyor. ‘Raise’ kaldırmak, ‘your hand’ elin demektir. ‘Stand up’ ise ayağa kalk demektir."),
      3: classroomVisual("window", "İlk karede pencere açık. İkinci karede öğrenci pencereyi çerçeveye doğru itmiş ve pencere kapanmış.", "What does the teacher say before the second picture?", ["Open the door, please.", "Clean the window, please.", "Open the window, please.", "Close the window, please."], "Close the window, please.", "Önce açık olan nesneyi bul: bu pencere, yani ‘window’. İkinci karede pencere kapanmış. ‘Close the window’ pencereyi kapat, ‘please’ lütfen demektir."),
      4: classroomVisual("door", "Sınıf kapısının dışında bir öğrenci bekliyor. Öğrencinin konuşma balonu boş; öğretmen açık kapının iç tarafında.", "The pupil wants to enter. What should the pupil ask?", ["May I come in?", "May I go out?", "May I open my book?", "May I sit here?"], "May I come in?", "Öğrenci sınıfın dışında ve içeri girmek istiyor. ‘May I …?’ izin ister; ‘come in’ içeri girmek demektir. ‘Go out’ bunun tersidir: dışarı çıkmak."),
      5: classroomVisual("board", "Tahtada silinmemiş yazı ve yanında mıknatıslı bir silgi var. Öğrenci elini tahtadaki silgiye uzatıyor.", "Which instruction fits this scene?", ["Open your notebook.", "Look at the window.", "Clean the board, please.", "Put the eraser in your bag."], "Clean the board, please.", "El silgiye uzanıyor ve tahtada silinecek yazı var. ‘Clean’ temizlemek, ‘board’ tahta demektir. Diğer seçeneklerde ya nesne ya da yapılacak iş farklıdır."),
      7: classroomVisual("queue", "Sınıf kapısının önünde üç öğrenci arka arkaya ve aralarında boşluk bırakarak duruyor. Kapıyı ilk öğrenciye doğru gösteren ok var.", "Which instruction matches what the pupils are doing?", ["Talk to your partner.", "Line up at the door.", "Sit down at your desks.", "Run to the board."], "Line up at the door.", "Öğrenciler masada oturmuyor veya tahtaya koşmuyor. Kapıda arka arkaya duruyorlar. ‘Line up’ sıraya girin, ‘at the door’ kapıda demektir."),
    },
    orta: {
      4: classroomVisual("order", "Sınıf panosunda şu sıra yazıyor: 1. Open your notebook. 2. Write your name. 3. Close your notebook. İlk adımın yanında tamam işareti var.", "Ada has opened her notebook. What should she do next?", ["Close her notebook.", "Open it again.", "Put it in her bag.", "Write her name."], "Write her name.", "‘Next’ bir sonraki adımı sorar. Ada defterini açmış, yani ilk adım tamam. İkinci adım ‘Write your name.’, adını yaz demektir. Defteri kapatmak üçüncü adımdır."),
      5: classroomVisual("signs", "İki sınıf işareti var. İlkinde konuşma balonunun üstünde yasak çizgisi, ikincisinde kaldırılmış el var. Yazılı İngilizce kural yok.", "Which pair of rules fits both signs, from left to right?", ["Don’t talk. / Raise your hand.", "Raise your hand. / Don’t talk.", "Don’t run. / Open your book.", "Talk to your friend. / Stand up."], "Don’t talk. / Raise your hand.", "‘From left to right’ soldan sağa bak demektir. Solda konuşma balonu yasaklanmış: ‘Don’t talk.’ Sağda el yukarıda: ‘Raise your hand.’ İkinci seçenek işaretlerin sırasını ters çeviriyor."),
      8: classroomVisual("borrow", "İki karelik konuşma. Deniz kalemini gösteriyor ama silgisi yok; Ada’nın masasında bir silgi var. Deniz’in sözü boş, Ada “Sure. Here you are.” diyor.", "What does Deniz say to ask for the object he needs?", ["Can I borrow your pencil?", "May I clean the board?", "Can I borrow your eraser?", "May I close the door?"], "Can I borrow your eraser?", "Deniz’in kalemi var, eksik nesne silgi. ‘Can I borrow …?’ ödünç isteğidir; ‘eraser’ silgi demektir. Ada’nın ‘Sure. Here you are.’ cevabı, ‘Tabii, buyur.’ anlamıyla bu isteğe uyar."),
    },
  };
  // Read a clue first, then choose the country, nationality or question that fits.
  function nationalityVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-nationality-" + name + ".svg", imageAlt: alt };
  }
  const nationalityByLevel = {
    kolay: [
      q("Hi, I'm Ece. I'm from Türkiye. What is the name of Ece's country?", ["Türkiye", "Turkish", "English", "Ece"], "Türkiye", "‘I'm from …’ nereli olduğunu bildirir. Bu cümlede ‘from’dan sonra Türkiye var. ‘Turkish’ ülke adı değil, burada milliyet bildiren sözcüktür."),
      nationalityVisual("badge", "Tanışma kartı: Name: Mia; Age: 10; Country: Italy.", "Read Mia's badge. What does she say about her country?", ["I'm from Italy.", "I'm from Spain.", "I'm Italian years old.", "I'm from Mia."], "I'm from Italy.", "Kartta ‘Country’ ülke satırıdır ve karşısında ‘Italy’ yazar. Mia kendinden söz ettiği için ‘I'm from Italy.’ der. ‘Age’ satırı ise nereli olduğunu değil, yaşını gösterir."),
      nationalityVisual("pair", "Küçük kelime panosu. Country ve Nationality sütunlarında iki satır: Japan / Japanese, Spain / Spanish.", "The class is making word cards. Which word goes with ‘Japan’ in the Nationality column?", ["Japanese", "Japan", "Spain", "Spanish"], "Japanese", "Önce ‘Japan’ satırını bul, sonra aynı satırdaki ‘Nationality’ sütununa geç. Orada ‘Japanese’ yazıyor. ‘Spanish’ ise başka bir satırda, Spain ile eşleşiyor."),
      q("You want to learn Sam's country. What do you ask?", ["Where are you from?", "How old are you?", "What is your name?", "How are you?"], "Where are you from?", "‘Where’ yer sorar. ‘Where are you from?’ birine nereli olduğunu sormanın yoludur. ‘How old are you?’ ise ülkeyi değil, yaşı sorar."),
      nationalityVisual("chat", "İki konuşma balonu. İlkinde ‘Where are you from, Leo?’ yazıyor. Leo’nun cevap balonu boş. Leo’nun kartında ‘Country: Germany’ yazıyor.", "Look at the conversation and Leo's card. What is Leo's answer?", ["I'm from Germany.", "I'm eleven.", "I'm from Japan.", "My name is Leo."], "I'm from Germany.", "Soru Leo'nun ülkesini istiyor. Kartın ‘Country’ bölümünde ‘Germany’ yazıyor. Bu bilgiyi ‘I'm from …’ ile birleştiririz; yaş veya isim söylemek soruyu cevaplamaz."),
      q("‘I'm from France. I'm French.’ Which word tells us the nationality?", ["French", "France", "from", "I'm"], "French", "İlk cümlede ‘France’ ülkeyi, ikinci cümlede ‘French’ milliyeti belirtir. ‘From’ ise bu örnekte ülke adından önce gelen sözcüktür."),
      nationalityVisual("club", "Bir tanışma panosunda kişi ve ülke eşleşmeleri var: Lena — Germany; Ana — Spain; Ken — Japan.", "Who is from Spain? Read the club board.", ["Ana", "Lena", "Ken", "All three pupils"], "Ana", "Panoda ‘Spain’ yazısını bulup aynı satırdaki ada bak. Orada Ana yazıyor. Lena ve Ken’in ülke bilgileri başka satırlarda."),
      q("‘I'm from Spain.’ Which sentence states the same country?", ["My country is Spain.", "My country is Italy.", "My name is Spain.", "I am ten years old."], "My country is Spain.", "‘Country’ ülke demektir. İlk cümlede ‘from’dan sonra Spain geldiği için ülke değişmeden ‘My country is Spain.’ diyebiliriz."),
      q("A friend asks ‘Where are you from?’ You want to say you are from Italy. Fill the gap: ‘I'm ___ Italy.’", ["from", "old", "years", "you"], "from", "Ülke adından önce ‘from’ kullanılır: ‘I'm from Italy.’ Yaşı söylemek için kullanılan ‘years old’ bu cümleye uymaz."),
      q("Ada says ‘I'm Turkish.’ What is she telling us?", ["Her nationality", "Her age", "Her name", "Her school"], "Her nationality", "‘Turkish’ burada Ada’nın milliyetini bildirir. Yaşı için sayı, adı için ‘Ada’ gibi bir özel ad kullanırdı."),
    ],
    orta: [
      q("Nina says ‘I'm from Germany. I'm German.’ How can you introduce her?", ["She is from Germany. She is German.", "She is from German. She is Germany.", "He is from Germany. He is German.", "She are from Germany. She are German."], "She is from Germany. She is German.", "Nina kendisi konuşurken ‘I am’ der. Başkası Nina’yı tanıtırken burada ‘she is’ kullanır. ‘Germany’ ülke adı olarak ‘from’dan sonra, ‘German’ ise milliyet olarak gelir."),
      nationalityVisual("two", "İki tanışma kartı: Luca, Country: Italy, Age: 10; Sara, Country: Italy, Age: 11.", "Which sentence is true for both children?", ["They are from Italy.", "They are both ten.", "They is from Italy.", "They are from Spain."], "They are from Italy.", "İki karttaki ‘Country’ satırı da Italy diyor; yaşlar ise 10 ve 11. İki kişiden birlikte söz ederken ‘they are’ kullanılır, ‘they is’ kullanılmaz."),
      q("Omar tells you he is from France. Someone asks, ‘Is Omar from Spain?’ Which short answer fits?", ["No, he isn't.", "Yes, he is.", "No, she isn't.", "Yes, they are."], "No, he isn't.", "Soru Spain hakkında, fakat Omar France’tan. Bu yüzden ‘No’ gerekir. İlk cümlede Omar’dan ‘he’ diye söz ediliyor. Soru ‘is’ ile başlayıp cevap olumsuz olduğu için ‘isn't’ kullanılır."),
      nationalityVisual("swap", "Nora’nın kartında ‘Country: France’ ve ‘Nationality: French’ yazıyor. Konuşma balonunda Nora ‘I’m from French.’ diyor.", "Nora wants to say where she is from. How can she fix her sentence?", ["I'm from France.", "I'm French from.", "I am France.", "I'm from Spain."], "I'm from France.", "Nora ülkesini söylemek istiyor. Kartta ülke ‘France’, milliyet ‘French’. ‘From’dan sonra ülke adı kullanıldığı için ‘I'm from France.’ doğru olur."),
      q("The answer is ‘I'm Spanish.’ Which question asks directly for that information?", ["What nationality are you?", "How old are you?", "What's your name?", "How do you spell Spain?"], "What nationality are you?", "‘Spanish’ bir milliyet sözcüğüdür. ‘What nationality are you?’ doğrudan milliyeti sorar. ‘How do you spell Spain?’ ise ülke adının harflerini ister."),
      nationalityVisual("match", "Kulüp çizelgesi: May / Japan / 10; Pablo / Spain / 10; Aya / Japan / 11. Sütunlar Name, Country, Age.", "Which two pupils are from the same country but are not the same age?", ["May and Aya", "May and Pablo", "Pablo and Aya", "All three pupils"], "May and Aya", "İlk koşul aynı ülkeden olmak: ‘Country’ sütununda May ve Aya için Japan yazıyor. İkinci koşul farklı yaşta olmak: ‘Age’ sütunundaki 10 ve 11 bunu sağlıyor. May ve Pablo ise yaşı paylaşır, ülkeyi değil."),
      q("Ece asks Ben, ‘Where are you from?’ Ben says, ‘I'm from Spain.’ Ece tells the class: ‘Ben ___ from Spain.’ What fills the gap?", ["is", "am", "are", "be"], "is", "Ben kendi ülkesini söylerken ‘I am’ kullanır. Ece, tek bir kişiyi adıyla tanıtırken ‘Ben is’ der. ‘Are’ ise örneğin ‘you’ veya ‘they’ ile kullanılır."),
      nationalityVisual("missing", "Bir soru-cevap kartında ‘Question’ alanı boş. ‘Answer’ alanında ‘We’re from Japan.’ yazıyor; cevap iki çocuğa ait.", "You are talking to both children. Which question fits their reply?", ["Where are you from?", "Where is she from?", "Are you from Spain?", "What are your names?"], "Where are you from?", "‘We're from Japan.’ iki kişinin kendi ülkesini söylediğini gösterir. Konuşurken ikisine de ‘you’ diye hitap edebilirsin. ‘Where are you from?’ ülke sorar; isim sorusu bu cevaba uymaz."),
      q("‘I live in Italy, but I'm from Spain.’ Where is the speaker from?", ["Spain", "Italy", "Both countries", "The sentence doesn't say"], "Spain", "‘I live in Italy’ yaşadığı yeri söyler. ‘I'm from Spain’ ise nereli olduğunu söyler. Soru ‘from’ ile kurulduğu için Spain’i seçeriz."),
      q("Which pair correctly completes ‘I'm from ___. I'm ___.’?", ["Japan / Japanese", "Japanese / Japan", "Italy / French", "Spain / Germany"], "Japan / Japanese", "İlk boşluk ‘from’dan sonra gelir ve ülke adı ister: Japan. İkinci boşluk aynı ülkeyle eşleşen milliyet sözcüğünü ister: Japanese. ‘Italy / French’ ülke ve milliyet sırasına uysa da aynı ülkeyi anlatmaz."),
    ],
    zor: [
      nationalityVisual("visitor-pairs", "İngilizce ziyaretçi tablosu. Ana: From Spain, Lives in France. Mei: From Japan, Lives in France. Jules: From France, Lives in Spain.", "Which two visitors live in the same country but are from different countries?", ["Ana and Mei", "Ana and Jules", "Mei and Jules", "All three visitors"], "Ana and Mei", "Önce ‘Lives in’ sütununa bak: Ana ve Mei France’ta yaşıyor. Sonra ‘From’ sütununu karşılaştır: Ana Spain’den, Mei Japan’dan. Jules’un geldiği ülke France olsa da yaşadığı yer Spain."),
      q("At the club, Duru says, ‘My friend Isa is Spanish. We both live in France.’ What do we know about Isa?", ["Isa is Spanish and lives in France.", "Isa is French and lives in Spain.", "Isa is Spanish and lives in Spain.", "Isa is French and lives in France."], "Isa is Spanish and lives in France.", "İlk cümlede ‘Spanish’ Isa’nın milliyeti. İkinci cümlede ‘both’ iki kişiyi, yani Duru ve Isa’yı kapsar. Demek ki ikisi de France’ta yaşıyor; yaşadıkları ülke milliyetin yerine geçmez."),
      nationalityVisual("pair-intro", "Ortak tanışma kartı: Mila ve Enzo. Country satırında Italy, Nationality satırında Italian yazıyor. İki isim aynı karta oklarla bağlanıyor.", "Mila and Enzo are speaking together. Which introduction matches their card?", ["We're from Italy. We're Italian.", "We're from Italian. We're Italy.", "I'm from Italy. I'm Italian.", "We're from Spain. We're Spanish."], "We're from Italy. We're Italian.", "İkisi birlikte konuştuğu için ‘we’re’ (we are) kullanır. ‘From’ sonrasına ülke adı Italy, ikinci cümleye milliyet Italian gelir. ‘I’m’ ile başlayan seçenek sadece tek kişiyi anlatır."),
      nationalityVisual("interview-check", "Deniz’in röportaj kartında iki cevap var. Answer 1: ‘I’m from Türkiye.’ Answer 2: ‘I’m Turkish.’ İki soru birer boşlukla gösteriliyor.", "Which two questions match Deniz's answers in order?", ["Where are you from? / What nationality are you?", "What nationality are you? / Where are you from?", "Where are you from? / How old are you?", "What is your name? / What nationality are you?"], "Where are you from? / What nationality are you?", "İlk cevapta ‘from Türkiye’ ülkeyi bildirir; bu, ‘Where are you from?’ sorusuna uyar. İkinci cevapta ‘Turkish’ bir milliyettir; bu da ‘What nationality are you?’ sorusuna uyar. Soruların sırasını değiştirince eşleşme bozulur."),
      q("‘Are Lila and Max from Germany?’ ‘Lila is from Germany, but Max is from France.’ Which answer is correct?", ["Only Lila is from Germany.", "Both are from Germany.", "Only Max is from Germany.", "Neither is from Germany."], "Only Lila is from Germany.", "İlk bilgi Lila’nın Germany’den, ikinci bilgi Max’in France’tan olduğunu söylüyor. Bu nedenle iki kişiden yalnız Lila Germany’den. ‘Both’ ikisi, ‘neither’ ikisi de değil demektir."),
      nationalityVisual("join-clubs", "İngilizce iki takım listesi. Art: Ece (Türkiye), Hugo (France). Music: Lina (Spain), Noah (France). Parantezlerde öğrencilerin geldikleri ülkeler var.", "Choose two pupils from different clubs who are from the same country.", ["Hugo and Noah", "Ece and Lina", "Hugo and Ece", "Lina and Noah"], "Hugo and Noah", "Birini Art, diğerini Music listesinden seçmeliyiz. Art grubundaki Hugo ile Music grubundaki Noah’ın yanında France yazıyor. Ece ile Lina farklı kulüplerde ama ülkeleri farklı."),
      q("‘I'm from Japan,’ says Hana. Jae says, ‘I'm from Japan, too.’ Which note keeps the meaning of both replies?", ["Hana and Jae are both from Japan.", "Only Hana is from Japan.", "Hana and Jae live in Japan now.", "Only Jae is from Japan."], "Hana and Jae are both from Japan.", "Hana ‘from Japan’ diyerek ülkesini söyler. Jae’nin ‘too’ sözcüğü ‘ben de’ anlamına gelir; Jae de Japan’dan. Konuşmada şu anda nerede yaşadıkları söylenmiyor."),
      nationalityVisual("only-known", "Alba’nın kartında Name: Alba, Lives in: Spain, From satırında ‘—’ işareti var. From alanına ülke girilmemiş.", "Read Alba's card. Which sentence can you check from the card?", ["Alba lives in Spain.", "Alba is Spanish.", "Alba is from Spain.", "Alba is not from Spain."], "Alba lives in Spain.", "‘Lives in’ satırında Spain var, yani kart Alba’nın nerede yaşadığını gösteriyor. ‘From’ satırı boş; Alba’nın Spain’den olup olmadığını karttan söyleyemeyiz. Milliyeti de verilmemiş."),
      nationalityVisual("editor", "Okul radyosu notunda konuşmacı Leo için Country: Germany ve Nationality: German yazıyor. Altında taslak cümle ‘Leo is from German.’ yer alıyor.", "The first sentence must give Leo's country. Which edit fixes the radio note without changing the meaning?", ["Leo is from Germany.", "Leo is German.", "Leo is from France.", "Leo is Germany."], "Leo is from Germany.", "İstenen bilgi ‘Country’ satırındaki Germany. ‘From’dan sonra Germany yazınca cümle ülke bildirmeye devam eder. ‘Leo is German.’ dilbilgisi açısından doğru olsa da milliyeti bildirir, istenen ülke kalıbını kullanmaz."),
      q("Nina asks Mert, ‘Are you from Spain?’ Mert wants to say he is from Türkiye, not Spain. Which reply would he use?", ["No, I'm not. I'm from Türkiye.", "Yes, I am. I'm from Türkiye.", "No, he isn't. He is from Türkiye.", "No, I'm not. I'm from Turkish."], "No, I'm not. I'm from Türkiye.", "Spain doğru olmadığı için cevap ‘No’ ile başlar. Mert kendisi hakkında konuştuğundan ‘I’m’ kullanır. Son olarak ‘from’ sonrasına milliyet sözcüğü Turkish değil, ülke adı Türkiye gelir."),
    ],
  };
  function freeTimeVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-freetime-" + name + ".svg", imageAlt: alt };
  }
  const freeTimeByLevel = {
    kolay: [
      freeTimeVisual("bike", "Bir çocuk kask takmış, bisikletin selesinde oturuyor; bir ayağı pedala uzanıyor.", "Which activity is in the picture?", ["Riding a bike", "Driving a car", "Playing football", "Flying a kite"], "Riding a bike", "Görselde çocuk pedallı iki tekerlekli bir bisikletin üzerinde. ‘Bike’ bisiklet, ‘riding a bike’ bisiklete binmek demektir. ‘Driving a car’ ise araba kullanmaktır."),
      q("I use my voice to make music. I sing songs with my friends. What do I like doing?", ["Singing", "Drawing pictures", "Reading comics", "Playing chess"], "Singing", "‘Voice’ ses demektir. ‘Sing songs’ şarkı söylemektir; burada müziği yalnız dinlemiyor, sesinle söylüyorsun. Etkinliğin adı ‘singing’ olur."),
      freeTimeVisual("kite", "Çocuk, ipini tuttuğu kuyruklu bir uçurtmayı açık havada uçuruyor.", "Which sentence matches the picture?", ["I fly a kite.", "I play tennis.", "I ride a horse.", "I read a book."], "I fly a kite.", "Kuyruklu nesne bir uçurtma. Çocuk ipi tutuyor ve uçurtma havada. ‘Fly a kite’ uçurtma uçurmak demektir; ‘ride a horse’ ata binmektir."),
      q("Mina says, ‘I like drawing pictures.’ What does she enjoy?", ["Drawing", "Dancing", "Running", "Swimming"], "Drawing", "‘I like’ bir şeyi sevdiğini söyler. ‘Drawing pictures’ resim yapmak demektir. ‘Dancing’ benzer başlasa da dans etmek anlamına gelir."),
      freeTimeVisual("liked", "Ece’nin tercih kartı: satranç tahtası ve taşının yanında ‘Like’, tenis raketi ve topunun yanında ‘Don’t like’ yazıyor.", "Which sentence can Ece say about her free time?", ["I like playing chess.", "I like playing tennis.", "I don't like playing chess.", "I like riding a bike."], "I like playing chess.", "Satranç tahtalı resim ‘Like’ yani ‘Seviyorum’ ile eşleşmiş. Ece bu etkinlik için ‘I like playing chess.’ diyebilir. Tenis ise ‘Don’t like’ ile işaretli."),
      q("Bora says, ‘I don't like reading comics.’ What can you say about him?", ["He doesn't like reading comics.", "He likes reading comics.", "He reads comics every day.", "His favourite hobby is reading comics."], "He doesn't like reading comics.", "‘Don't like’ sevmemek demektir. Bora kendisi için ‘I don't like’ der. Ondan ‘he’ diye söz ederken olumsuz kalıp ‘he doesn't like’ olur."),
      q("You want to learn if your friend likes swimming. What do you ask?", ["Do you like swimming?", "Do you like singing?", "Can you spell ‘swim’?", "What time do you swim?"], "Do you like swimming?", "Sevip sevmediğini sorduğumuz kalıp ‘Do you like …?’ biçimindedir. ‘Swimming’ yüzmek demektir. ‘What time …?’ ne zaman yüzdüğünü sorar."),
      freeTimeVisual("music", "Bir çocuk kulaklık takıyor. Kulaklığın kablosu müzik çalara bağlı ve ekranda müzik notası işareti var.", "What is the child doing?", ["Listening to music", "Playing the guitar", "Reading a book", "Watching a film"], "Listening to music", "Kulaklık bir müzik çalara bağlı; ekrandaki nota da müziği gösteriyor. Çocuk müzik dinliyor, gitar çalmıyor. ‘Listening to music’ bu etkinliği anlatır."),
      q("Ali asks, ‘Do you like dancing?’ You enjoy dancing. What do you say?", ["Yes, I do.", "No, I don't.", "Yes, I am.", "No, I can't."], "Yes, I do.", "Dans etmeyi sevdiğin için cevaba ‘Yes’ ile başlarsın. Soru ‘Do you …?’ diye başladığı için kısa cevap ‘Yes, I do.’ olur; ‘I am’ bu soruya uymaz."),
      q("Choose the activity that completes: ‘I use a ball and my feet. I like playing ___.’", ["football", "chess", "the guitar", "computer games"], "football", "İki ipucu var: ‘ball’ top, ‘feet’ ayaklar. Bu seçeneklerde topun ayaklarla kullanıldığı etkinlik football, yani futbol. Satranç ise taş ve tahta ile oynanır."),
    ],
    orta: [
      q("Mina says, ‘I like swimming, but I don't like running.’ How can you tell the class about Mina?", ["She likes swimming but doesn't like running.", "She likes running but doesn't like swimming.", "She likes swimming and running.", "She doesn't like swimming or running."], "She likes swimming but doesn't like running.", "‘But’ farklı iki tercihi birbirine bağlar. Mina swimming’i (yüzmeyi) seviyor, running’i (koşmayı) sevmiyor. Ondan söz ederken ‘she likes’ ve ‘she doesn't like’ kullanılır."),
      freeTimeVisual("votes", "Sınıf anketinde biri kitap, diğeri futbol topu simgeli iki etkinlik var. Tablo tercihleri ‘Yes’ ve ‘No’ ile gösteriyor. Ece: kitap Yes, futbol No. Can: kitap Yes, futbol Yes. Duru: kitap No, futbol Yes.", "Which two pupils like reading books?", ["Ece and Can", "Can and Duru", "Ece and Duru", "All three pupils"], "Ece and Can", "Önce kitap simgeli sütunu bul. Bu sütunda yalnız Ece ve Can için ‘Yes’ yazıyor. Duru’nun ‘Yes’ işareti futbol sütununda, kitap sütununda değil."),
      q("Efe says, ‘I like playing chess. I do not like playing tennis.’ Ada says, ‘I like playing chess, too.’ What can they both enjoy?", ["Playing chess", "Playing tennis", "Drawing pictures", "Both chess and tennis"], "Playing chess", "Efe satranç sevdiğini söylüyor. Ada’nın ‘too’ sözcüğü ‘ben de’ anlamında ve cümlesinde yine satranç var. Tenis ortak tercih olamaz çünkü Efe onu sevmiyor."),
      freeTimeVisual("after-school", "İki seçenekli etkinlik panosu. ‘Art club’ kartında 4 p.m., çizim kalemleri ve kâğıt var. ‘Football club’ kartında 4 p.m. ve futbol topu var.", "Ece likes drawing but doesn't like football. Both clubs meet at 4. Which suggestion fits her?", ["Let's go to the art club.", "Let's go to the football club.", "Let's go to both clubs.", "Let's play football at 4."], "Let's go to the art club.", "İki kartta da aynı saat var, bu yüzden seçimi ilgi alanı belirliyor. Kalem ve kâğıt çizimi Art club’da gösteriyor; Ece resim yapmayı seviyor. ‘Let's …’ birlikte bir şey yapmayı önerir."),
      q("‘Let's ride our bikes.’ You want to accept the suggestion. What do you say?", ["Great idea!", "Sorry, I can't.", "No, thanks.", "I don't like riding bikes."], "Great idea!", "‘Let's ride our bikes.’ birlikte bisiklete binme önerisidir. ‘Great idea!’ bu öneriyi kabul eder. ‘No, thanks.’ ve ‘Sorry, I can't.’ ise öneriye katılmadığını bildirir."),
      freeTimeVisual("comic-bench", "Çizgi roman kulübünde bir konuşma. Ada’nın balonunda ‘I like reading comics.’ yazıyor. Kerem’in balonunda ‘Me too!’ yazıyor. Öndeki açık kitapta resimli konuşma kareleri var.", "What do Ada and Kerem both like?", ["Reading comics", "Drawing on the board", "Writing stories", "Watching cartoons"], "Reading comics", "Ada ‘I like reading comics.’ diyerek çizgi roman okumayı sevdiğini söyler. Kerem’in ‘Me too!’ cevabı ‘Ben de!’ demektir. Resimdeki kitap da çizgi roman; çizgi film izlediklerine dair bir ipucu yok."),
      q("Select a question for this answer: ‘No, I don't. I like skating, not swimming.’", ["Do you like swimming?", "Do you like skating?", "Where do you skate?", "Let's go skating."], "Do you like swimming?", "Cevap ‘No, I don't.’ diye başlayıp hangi etkinliği sevmediğini açıklar: ‘not swimming’. Bu yüzden soru yüzmeyi sevip sevmediğini sorar. Paten için cevabı olumludur."),
      freeTimeVisual("profiles", "İki profil kartı: Efe’nin ‘Likes’ satırında futbol topu ve bisiklet; Lara’nın ‘Likes’ satırında bisiklet ve satranç tahtası var.", "Which activity do both pupils like?", ["Riding a bike", "Playing chess", "Playing football", "Flying a kite"], "Riding a bike", "İki karttaki ‘Likes’ satırlarını karşılaştır. Bisiklet her iki kartta da var; satranç yalnız Lara’da, futbol yalnız Efe’de. Bisiklete binmek ‘riding a bike’ demektir."),
      q("Complete the suggestion: ‘I like reading comics. Let's ___ a comic together.’", ["read", "reading", "reads", "to read"], "read", "İlk cümlede ‘like reading’ okumayı sevmek demektir. Öneri kurarken ‘Let's’ sonrasında fiilin yalın biçimi gelir. Bu nedenle ‘Let's read …’ deriz, ‘Let's reading …’ demeyiz."),
      q("A classmate writes, ‘She doesn't likes dancing.’ Which edit keeps the same meaning and fixes the sentence?", ["She doesn't like dancing.", "She likes dancing.", "She don't like dancing.", "She doesn't like swimming."], "She doesn't like dancing.", "Olumsuz anlamı ‘doesn't’ taşır; sonraki fiil ‘like’ biçiminde kalır. ‘She likes dancing.’ dilbilgisi açısından doğru ama anlamı olumluya çevirir. Etkinlik de ‘dancing’ olarak kalmalıdır."),
    ],
    zor: [
      freeTimeVisual("club-schedule", "Kulüp programı: Monday, 4 p.m., Chess; Tuesday, 4 p.m., Art; Wednesday, 4 p.m., Football. Her etkinliğin yanında kendi simgesi var.", "Deniz is free on Monday and Wednesday. He likes chess but doesn't like football. Which club should he choose?", ["Chess on Monday", "Art on Tuesday", "Football on Wednesday", "Chess on Wednesday"], "Chess on Monday", "Önce uygun günlere bak: Monday (pazartesi) ve Wednesday (çarşamba). Bu günlerde satranç ve futbol var. Deniz futbolu sevmiyor, satrancı seviyor. Satranç tablonun Monday satırında."),
      q("Mina says, ‘I love drawing, but I don't like painting.’ Sude says, ‘I like drawing, too. I also like painting.’ Which is true?", ["They both like drawing.", "They both like painting.", "Neither of them likes drawing.", "Only Mina likes drawing."], "They both like drawing.", "Mina çizim yapmayı çok seviyor. Sude’nin ‘too’ ifadesi onun da çizimi sevdiğini gösterir. Boyama ise ortak tercih değil: Mina sevmiyor, Sude seviyor."),
      freeTimeVisual("choice-grid", "Tercih tablosu. Sırasıyla Chess, Art, Football sütunları: Ece Yes / Yes / No; Ali No / Yes / Yes; Mina Yes / Yes / Yes.", "They want one activity that all three pupils like. Which suggestion works?", ["Let's draw pictures.", "Let's play chess.", "Let's play football.", "Let's play chess and football."], "Let's draw pictures.", "Her sütuna üç kişi için ayrı ayrı bak. Satrançta Ali, futbolda Ece ‘No’ demiş. ‘Art’ sütununda üç ‘Yes’ var. Bu nedenle resim yapma önerisi grubun tamamına uyuyor."),
      q("Ada: ‘Let's play tennis.’ Can: ‘Sorry, I don't like tennis. But I like playing basketball.’ Ada likes basketball too. What can Ada say next?", ["Let's play basketball, then.", "Let's play tennis, then.", "I don't like basketball either.", "You like tennis, too."], "Let's play basketball, then.", "Can tenisi reddediyor ama basketbolu sevdiğini söylüyor. Ada da basketbolu sevdiği için ikisine uyan öneri ‘Let's play basketball, then.’ olur. ‘Then’ burada ‘o hâlde’ demektir."),
      freeTimeVisual("park-plan", "Park etkinlik kartları. Today: Windy. ‘Fly a kite’ kartında ‘Good in the wind’ yazıyor. ‘Play football’ kartında ‘Field closed’ yazıyor.", "Arda likes both activities. He wants an activity he can do today. What can you suggest?", ["Let's fly a kite.", "Let's play football.", "Let's do both activities.", "Let's go swimming."], "Let's fly a kite.", "İki etkinliği de sevmesi ilk ipucu. Bugün rüzgâr var; kartta uçurtmanın rüzgâra uygun olduğu yazıyor. Futbol sahası ise ‘closed’, yani kapalı. Bugün yapılabilecek seçenek uçurtma uçurmak."),
      freeTimeVisual("two-replies", "İki mesaj. Efe: ‘I like riding my bike, not skating.’ Lara: ‘I like skating, not riding my bike.’", "Which report keeps both pupils' preferences correct?", ["Efe likes cycling, but Lara likes skating.", "Efe likes skating, but Lara likes cycling.", "They both like cycling.", "They both like skating."], "Efe likes cycling, but Lara likes skating.", "Efe’nin ‘riding my bike’ sözü bisiklete binmeyi, yani ‘cycling’i anlatır. Lara ‘skating’ sevdiğini söylüyor. İki tercih farklı; ‘both’ ile ikisine birden aynı tercihi veremeyiz."),
      q("Ayşe writes, ‘I like playing chess. Let's playing chess after school.’ Which change fixes the suggestion only?", ["Let's play chess after school.", "Let's to play chess after school.", "Let's plays chess after school.", "I don't like playing chess."], "Let's play chess after school.", "‘Like playing chess’ bir tercihi, ‘Let's …’ ise öneriyi anlatır. ‘Let's’ten sonra ‘playing’ yerine yalın fiil ‘play’ gelir. Son seçenek öneriyi düzeltmek yerine satrancı sevmediğini söyler."),
      freeTimeVisual("hobby-tally", "Sınıf oylaması, her dolu kare bir oy. Chess: 4 kare; Drawing: 6 kare; Cycling: 6 kare. Altta ‘Choose two clubs with the most votes’ yazıyor.", "Which two clubs should the class choose?", ["Drawing and Cycling", "Chess and Drawing", "Chess and Cycling", "Chess only"], "Drawing and Cycling", "‘Most votes’ en çok oy demektir. Satranç dört, resim ve bisiklet altışar oy aldı. Altı en yüksek sayı ve bu sayıya ulaşan iki kulüp Drawing ile Cycling."),
      freeTimeVisual("reply-cards", "Konuşma panosu. Zeynep: ‘Do you like reading comics?’ Ada: ‘Yes, I do.’ Kerem: ‘No, I don’t. I like drawing.’", "Which statement follows from both replies?", ["Ada likes reading comics, but Kerem doesn't.", "Both Ada and Kerem like reading comics.", "Kerem likes comics, but Ada doesn't.", "Ada and Kerem both dislike drawing."], "Ada likes reading comics, but Kerem doesn't.", "Ada’nın ‘Yes, I do.’ cevabı sorudaki ‘reading comics’e döner. Kerem aynı soruya ‘No, I don’t.’ diye cevap verir ve çizim sevdiğini ekler. Ada’nın çizim tercihi hakkında bilgi yok."),
      q("‘Do you like playing computer games?’ ‘No, I don't, but I like playing chess.’ Which follow-up uses the reply to make a suitable suggestion?", ["Then let's play chess.", "Then let's play computer games.", "Then let's watch cartoons.", "Then you don't like chess."], "Then let's play chess.", "‘No, I don't’ bilgisayar oyunu sorusuna olumsuz cevaptır. ‘But I like playing chess’ kişinin neyi sevdiğini açıklar. Bu bilgiye dayanan öneri ‘Then let's play chess.’ olur."),
    ],
  };
  function myDayVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-myday-" + name + ".svg", imageAlt: alt };
  }
  const myDayVisuals = {
    kolay: {
      1: myDayVisual("past", "Analog saatte uzun kol 3’ü gösteriyor. Kısa kol 8’i biraz geçmiş.", "What time is it?", ["It’s quarter past eight.", "It’s quarter to eight.", "It’s half past eight.", "It’s quarter past three."], "It’s quarter past eight.", "Uzun kol 3’teyse 15 dakika geçmiştir. Kısa kol 8’i yeni geçtiğine göre saat 08.15’tir. İngilizcede ‘quarter past eight’, sekizi çeyrek geçiyor demektir."),
      3: myDayVisual("breakfast", "Pencereden güneşin doğduğu görülüyor. Çocuk masada, üzerinde yumurta ve ekmek duran bir tabağın önünde oturuyor.", "What is the child doing?", ["Having breakfast.", "Packing a school bag.", "Doing homework.", "Going to bed."], "Having breakfast.", "Güneş doğuyor ve çocuğun önünde yumurta ile ekmek var. Bu görsel sabah öğününü gösteriyor. İngilizcede kahvaltı yapmak ‘have breakfast’; soruyu yanıtlarken ‘Having breakfast.’ deriz."),
      5: myDayVisual("bag", "Bir el açık okul çantasının içine bir kitap koyuyor. Yanında bir kalem kutusu duruyor.", "Which sentence matches the picture?", ["I pack my school bag.", "I clean my room.", "I have lunch.", "I read a book in bed."], "I pack my school bag.", "Kitap açık çantaya giriyor; çocuk kitabı yatakta okumuyor. ‘Pack my school bag’ okul çantamı hazırlamak demektir."),
    },
    orta: {
      1: myDayVisual("timetable", "Ece’nin sabah programı: 07.10 giyinir, 07.30 kahvaltı yapar, 08.00 okula gider. Görselde etkinlikler İngilizce yazılı.", "What does Ece do after breakfast?", ["She goes to school.", "She gets dressed.", "She has breakfast.", "She goes to bed."], "She goes to school.", "‘After’ bir olaydan sonrasını sorar. Ece 07.30’da kahvaltı yapar ve sonraki satırda, 08.00’de okula gider. Giyinmek ise 07.10’da, kahvaltıdan öncedir."),
      4: myDayVisual("dialogue", "Arda’nın akşam programı: 18.00 akşam yemeği, 19.15 ödev, 20.45 kitap. İngilizce tabloda 19.15 satırında ‘Do homework’ yazıyor.", "Mina: What time do you do your homework? Arda: ______", ["I do my homework at quarter past seven.", "I do my homework at quarter to seven.", "I do my homework at quarter past eight.", "I do my homework at half past seven."], "I do my homework at quarter past seven.", "Sorudaki ‘what time’ saati sorar. Ödev satırında 7:15 p.m. yazar. 15 dakika ‘quarter past’ olur; ‘quarter past seven’ yediyi çeyrek geçiyor demektir."),
      7: myDayVisual("cards", "Karışık üç kart: A’da 07.45 ve okul binası; B’de 07.00 ve yatak; C’de 07.20 ve kahvaltı tabağı.", "Which sentence goes with the second card in time order?", ["I have breakfast.", "I go to school.", "I get up.", "I go to bed."], "I have breakfast.", "‘Second’ ikinci demektir. Saatleri sırala: 07.00, 07.20, 07.45. İkinci kart C’dir ve kahvaltıyı gösterir. İngilizce karşılığı ‘I have breakfast.’ olur."),
    },
    zor: {
      4: myDayVisual("compare", "Günlük programda Deniz: kahvaltı 07.15, okul 08.00, öğle yemeği 12.00. Ada: kahvaltı 07.30, okul 08.00, öğle yemeği 12.15.", "Which sentence is true for both Deniz and Ada?", ["They go to school at eight o’clock.", "They have breakfast at quarter past seven.", "They have lunch at twelve o’clock.", "They have breakfast at half past seven."], "They go to school at eight o’clock.", "‘Both’ ikisi için de doğru olan bilgiyi aratır. Kahvaltı ve öğle yemeği saatleri farklıdır. Okul satırında iki kişi için de 08.00 yazıyor; ‘at eight o’clock’ saat sekizde demektir."),
      8: myDayVisual("change", "Mert’in pazartesi ve salı çizelgesi. İki gün de 07.00’de kalkar ve 08.00’de okula gider. Akşam yemeği pazartesi 18.30, salı 19.00.", "On Monday, Mert has dinner at half past six. What time does he have dinner on Tuesday?", ["He has dinner at seven o’clock.", "He has dinner at six o’clock.", "He has dinner at half past seven.", "He has dinner at half past six."], "He has dinner at seven o’clock.", "‘On Tuesday’ salı sütununa, ‘has dinner’ akşam yemeği satırına bakmamız gerektiğini gösterir. İkisinin kesiştiği yerde 7:00 p.m. yazıyor. ‘Seven o’clock’ tam yedidir; ‘half past six’ pazartesiye aittir."),
    },
  };
  function technologySocietyVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-tech-society-" + name + ".svg", imageAlt: alt };
  }
  const technologySocietyVisuals = {
    kolay: {
      1: technologySocietyVisual("tools", "Dört araç çizilmiş: A büyüteç, B metre, C kum saati, D terazi.", "Çok küçük yazılmış bir etiketi daha büyük görmek isteyen Eylül hangi aracı seçmeli?", ["A • Büyüteç", "B • Metre", "C • Kum saati", "D • Terazi"], "A • Büyüteç", "Önce ihtiyacı belirle: yazıyı daha büyük görmek. A’daki büyüteç küçük yazıyı daha büyük gösterir. Metre uzunluğu, kum saati süreyi, terazi kütleyi ölçmek için kullanılır."),
      3: technologySocietyVisual("request", "Örnek oyun mesajında tanımadığın bir oyuncu, ödül için ev adresini ve telefon numaranı istiyor. Mesajın altında Yanıtla ve Bildir düğmeleri var.", "Bu mesajı alan öğrenci ne yapmalı?", ["Bilgi vermeden güvenilir bir yetişkine göstermeli.", "Ödülü denemek için yalnız telefonunu yazmalı.", "Ev adresini yazıp telefonunu gizlemeli.", "Aynı bilgileri bir arkadaşından isteyip göndermeli."], "Bilgi vermeden güvenilir bir yetişkine göstermeli.", "Mesaj kişisel bilgiler istiyor ve gönderen tanınmıyor. Ödül vaadi bilgileri paylaşmayı güvenli yapmaz. Yanıt vermeden mesajı güvenilir bir yetişkine göstermek, gerekirse birlikte bildirmek doğru adımdır."),
      5: technologySocietyVisual("caption", "A ekranında konuşan bir kişi var; konuşma yazı olarak gösterilmiyor. B ekranında aynı görüntünün altında konuşmayı yazan altyazı bulunuyor.", "Bir öğrenci videonun sesini duyamıyor. Konuşmayı takip etmesi için hangi özellik yardımcı olur?", ["B’deki altyazı", "A’daki daha boş ekran", "Videoyu daha hızlı oynatma", "Ekranın rengini değiştirme"], "B’deki altyazı", "Öğrencinin ihtiyacı konuşulanları ses olmadan anlamak. B’de altyazı, konuşmayı ekranda yazıya dönüştürüyor. Renk veya oynatma hızı konuşmanın sözcüklerini göstermez."),
    },
    orta: {
      1: technologySocietyVisual("notice", "Örnek okul duyuruları: 3 Mayıs tarihli paylaşım “Etkinlik 10 Mayıs, bahçe” diyor. 8 Mayıs tarihli okul duyurusu “Yeni bilgi: Etkinlik 12 Mayıs, salon” diyor.", "Etkinliğe gidecek öğrenci hangi bilgiyi kullanmalı ve neden?", ["12 Mayıs, salon; okulun daha yeni duyurusu.", "10 Mayıs, bahçe; ilk bilgiyi sonradan değiştiremezler.", "10 Mayıs, salon; iki duyurunun parçaları birleştirilmeli.", "12 Mayıs, bahçe; yalnız tarih değişmiş sayılır."], "12 Mayıs, salon; okulun daha yeni duyurusu.", "Önce kaynağı, sonra duyuru tarihini karşılaştır. 8 Mayıs tarihli okul duyurusu daha yeni ve güncellendiğini belirtiyor. Hem tarihi hem yeri aynı duyurudan al: 12 Mayıs, salon."),
      4: technologySocietyVisual("trial", "A aracı sabit tekerlekli, B aracı dönen tekerlekli. Aynı koridorda, aynı yükle A’nın köşeyi dönmesi için üç, B’nin dönmesi için bir deneme gerekmiş.", "Dar köşeyi dönmek için hangisi daha uygun görünüyor?", ["A; üç deneme gerekti.", "B; aynı koşullarda daha az deneme gerekti.", "A; iki aracın tekerlekleri aynı.", "B; daha çok yük taşıdığı ölçüldü."], "B; aynı koşullarda daha az deneme gerekti.", "İki araç aynı koridorda aynı yükle denenmiş. A üç, B bir denemede dönmüş. Bu gözlem, bu köşeyi dönmek için B’yi destekler. Araçların ne kadar yük taşıyabildiği ölçülmedi."),
      7: technologySocietyVisual("reuse", "Okul panosunda A seçeneğinde çalışan tabletin ekranı onarılıyor ve aynı tablet yeniden kullanılıyor. B’de tablet yenisiyle değiştiriliyor, eski tablet kullanılmıyor.", "Okul, tabletin kullanım ömrünü uzatmak istiyor. Hangi plan amaca uyar?", ["A; aynı tablet onarılıp kullanılmaya devam eder.", "B; yeni tablet almak eski tabletin ömrünü uzatır.", "A; onarım tabletin artık kullanılamaması demektir.", "B; eski tabletin kullanılmaması ömrünü uzatır."], "A; aynı tablet onarılıp kullanılmaya devam eder.", "Kullanım ömrünü uzatmak, eldeki ürünü daha uzun süre kullanmak demektir. A planında onarılan tablet kullanılmaya devam eder. B’de yeni cihaz işe yarasa da eski cihazın kullanım süresi uzamaz."),
    },
    zor: {
      4: technologySocietyVisual("devices", "Kütüphane cihazları: A internet olmadan çalışır, metni sesli okuyamaz. B internet ister, metni sesli okur. C internet olmadan çalışır ve metni sesli okur.", "İnterneti olmayan sınıfta öğrenci metni dinlemek istiyor. Hangi cihaz iki gereksinimi de karşılar?", ["Yalnız C", "A ve C", "B ve C", "Yalnız B"], "Yalnız C", "İlk koşul internet olmadan çalışmasıdır: A ve C uygun. İkinci koşul metni sesli okumasıdır: A elenir. B sesli okur ama internet ister; iki koşulu yalnız C karşılar."),
      8: technologySocietyVisual("balance", "Örnek teslim çizelgesi: aynı 20 öğrenci. Pazartesi ödev duyurusu panodan yapıldı, 12 öğrenci ödevi zamanında verdi. Perşembe panoya sınıf uygulaması da eklendi, 17 öğrenci zamanında verdi. Ödevler farklıydı.", "Tabloya göre kanıtla desteklenen sonuç hangisidir?", ["Perşembe günü daha çok öğrenci zamanında teslim etti; tek nedeni tablodan bilinemez.", "Uygulama tek başına beş öğrencinin daha zamanında teslim etmesini sağladı.", "Pazartesi günü sınıfta daha az öğrenci vardı.", "Perşembe günü bütün öğrenciler zamanında teslim etti."], "Perşembe günü daha çok öğrenci zamanında teslim etti; tek nedeni tablodan bilinemez.", "12 ile 17’yi karşılaştır: perşembe zamanında teslim edenler daha çoktur ama 17, 20’nin tamamı değildir. Ödevler farklı olduğu için artışı yalnız uygulamaya bağlayamayız."),
    },
  };
  function civicVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-civic-" + name + ".svg", imageAlt: alt };
  }
  const civicVisuals = {
    kolay: {
      1: civicVisual("turn", "Konuşma sırası panosunda 1. sırada Ece, 2. sırada Ali, 3. sırada Duru var. ‘Şu an’ oku Ece’yi gösteriyor.", "Ece konuşmasını bitirince sıradaki kim olmalıdır?", ["Ali", "Duru", "Yeniden Ece", "İlk el kaldıran"], "Ali", "Ok Ece’nin konuştuğunu gösterir. Sırayı izlersek Ece’den hemen sonra Ali gelir, Duru ise üçüncüdür. Bu düzen, öğrencilerin birbirinin sözünü kesmeden görüş bildirmesine yardım eder."),
      3: civicVisual("duties", "Sergi hazırlığı panosu: Can kartları yazar, Selin resimleri asar, Bora masayı düzenler. Masayı düzenleme kutusu boş bırakılmış; öteki iki iş tamamlandı.", "Panoya göre tamamlanmayan görevi kimin üstlenmesi gerekiyor?", ["Bora’nın", "Can’ın", "Selin’in", "Panoda bu görev için kimse yok."], "Bora’nın", "Önce tamamlanmadığı belirtilen işe bak: masayı düzenlemek. Bu işin yanında Bora yazıyor. Can ile Selin’in görevleri ise tamamlanmış olarak işaretlenmiş."),
      5: civicVisual("library", "Ödünç panosunda ‘Kitap alırken adını görevliye bildir. Kitabı kartındaki günde geri getir.’ yazıyor. Defne’nin kartında iade günü cuma.", "Ortak kütüphanede Defne kitabı aldıktan sonra hangi sorumluluğunu yerine getirmeli?", ["Kitabı cuma günü geri getirmeli.", "Yeni bir kitap almadan önce kartı atmalı.", "Kitabı başkaları almasın diye saklamalı.", "Kitabı istediği kadar tutmalı."], "Kitabı cuma günü geri getirmeli.", "Panoda geri getirme günü için karta bakılması isteniyor. Defne’nin kartında cuma yazdığına göre kitap o gün teslim edilmeli. Böylece sıradaki öğrenci de aynı kitaptan yararlanabilir."),
    },
    orta: {
      1: civicVisual("suggest", "Okul panosunda öneri kutusu süreci oklarla gösteriliyor: 1. Sorunu ve çözüm önerini yaz; 2. Kutunun içine bırak; 3. Sınıf toplantısında görüşülsün.", "Bahçedeki bir bankın kırık olduğunu gören Efe, bu sürece göre önerisine ne yazabilir?", ["Bahçedeki bank kırık; onarılmasını öneriyorum.", "Bahçedeki bankın oturma yeri kırık.", "Bahçeye yeni bir şey koyalım.", "Bankı kimin kırdığını bilmeden bir arkadaşımı suçluyorum."], "Bahçedeki bank kırık; onarılmasını öneriyorum.", "İlk adım iki bilgi ister: gözlenen sorun ve çözüm önerisi. Kırık bank gözlemdir, onarım da öneridir. Yalnız kırığı belirtmek çözümü söylemez. Bahçeye yeni bir şey koymayı önermek ise kırık bankla ilgili sorunu açıkça belirtmez."),
      4: civicVisual("accessible", "A girişinde yalnız basamak var. B girişinde kaldırım seviyesinden kapıya çıkan bir rampa var ama rampa üzerine kutular konmuş. Kutular taşınabiliyor.", "Tekerlekli sandalye kullanan bir öğrencinin salona girişini sağlamak için ilk hangi değişiklik yapılmalı?", ["B girişindeki kutuları uygun bir depoya almak", "A girişindeki merdiveni daha koyu renge boyamak", "B girişinin kapısını kapalı tutmak", "A girişinin yanına ‘Rampa burada’ yazmak"], "B girişindeki kutuları uygun bir depoya almak", "A’da yalnız basamak bulunduğu için geçiş sorunu devam eder. B’de rampa var; engel, rampanın üzerindeki kutular. Onları uygun bir yere taşımak mevcut geçişi açar."),
      7: civicVisual("vote", "Sınıfın oyun günü oylaması: mendil kapmaca 10 oy, seksek 8 oy, ip atlama 6 oy. Kural: en çok oy alan oyun seçilir.", "Sonuç açıklandığında hangi ifade hem doğru hem de farklı tercihlere saygılıdır?", ["Mendil kapmaca seçildi; diğer iki oyun da oy aldı.", "Mendil kapmaca seçildi; herkes onu istedi.", "Seksek seçildi; ikinci olan da birinci sayılır.", "İp atlama seçildi; en az oyu almak kazanmak demektir."], "Mendil kapmaca seçildi; diğer iki oyun da oy aldı.", "10, 8 ve 6’yı karşılaştır. En çok oyu 10 ile mendil kapmaca almıştır. Seksek ve ip atlama için de oy kullanıldığı için ‘herkes aynı oyunu istedi’ denemez."),
    },
    zor: {
      4: civicVisual("fair", "İki grup etkinlik planı: A’da konuşmak isteyenler sözlü anlatır; yazılı öneri alınmaz. B’de isteyen konuşur, isteyen yazabilir; tüm öneriler birlikte okunur.", "Sınıfta bazı öğrenciler topluluk önünde konuşmak istemiyor. Hangi plan onların da karara katılmasına olanak verir?", ["B; yazılı ve sözlü görüşler birlikte değerlendirilir.", "A; yalnız hızlı konuşanlar fikir verebilir.", "B; yalnız yazabilen öğrenciler oylamaya katılır.", "A; konuşmayanların görüşü zaten bilinir."], "B; yazılı ve sözlü görüşler birlikte değerlendirilir.", "Sorun, tek bir katılım yolunun bazı öğrencileri dışarıda bırakmasıdır. B planında yazmak da konuşmak da mümkündür. Tüm öneriler birlikte okunduğu için iki gruptan da görüş alınır."),
      8: civicVisual("follow", "Bahçe kulübü izleme panosu: 1. hafta su birikintisi üç gün görüldü. 2. hafta bahçe görevlisi suyun akış yolunu temizledi, birikinti bir gün görüldü. Yağmur verisi kaydedilmedi.", "Panodaki kayıtlara göre hangi sonuç kesin olarak söylenebilir?", ["İkinci hafta birikinti görülen gün sayısı azaldı.", "Temizleme, azalmanın tek nedeniydi.", "İkinci hafta hiç su birikmedi.", "İlk hafta daha çok yağmur yağdığı ölçüldü."], "İkinci hafta birikinti görülen gün sayısı azaldı.", "İlk hafta üç, ikinci hafta bir gün kaydedilmiş. Bu yüzden azalma görüldüğünü söyleyebiliriz. Yağış bilgisi verilmediği için bunun yalnızca temizleme sayesinde olduğunu söyleyemeyiz."),
    },
  };
  function peopleVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-people-" + name + ".svg", imageAlt: alt };
  }
  const peopleVisuals = {
    kolay: {
      1: peopleVisual("interests", "İki kesişen daire var. Ada’nın dairesinin yalnız kendisine ait bölümünde resim, Efe’nin bölümünde basketbol, ortak bölümde kitap okuma yazıyor.", "Ada ve Efe’nin ortak ilgi alanı hangisidir?", ["Kitap okuma", "Resim", "Basketbol", "Hem resim hem basketbol"], "Kitap okuma", "İki dairenin ortadaki kesişimi, iki öğrencinin de sevdiği etkinliği gösterir. Kitap okuma bu bölümde. Resim ve basketbol ise yalnız birer öğrencinin bölümünde."),
      3: peopleVisual("portfolio", "Lina’nın kartında okuma için “önce heceleyerek, şimdi akıcı” yazıyor. Öykü anlatmayı seviyor ve saz çalmayı öğrenmek istiyor.", "Lina’nın zaman içinde gelişen becerisi hangisidir?", ["Akıcı okuma", "Saz çalma", "Öykü yazma", "Resim çizme"], "Akıcı okuma", "Kartın önce ve şimdi bölümünü karşılaştır. Lina önce heceleyerek, şimdi akıcı okuyor. Öykü anlatmak sevdiği bir etkinlik, saz çalmak ise gelecekte öğrenmek istediği bir beceridir."),
      5: peopleVisual("milestones", "Yılları karışık olan üç kartta 2025: ilk kez koroda şarkı söyledi; 2023: okula başladı; 2024: ilk sınıf sunumunu yaptı yazıyor.", "Arda’nın okula başlamasından sonra gerçekleşen ilk olay hangisidir?", ["İlk sınıf sunumunu yaptı.", "Koroda şarkı söyledi.", "Okula başladı.", "Önce koro, sonra okul oldu."], "İlk sınıf sunumunu yaptı.", "Başlangıç yılı 2023. Bundan sonraki en küçük yıl 2024 ve o kartta ilk sınıf sunumu var. Koroya katıldığı 2025 ise daha sonra gelir."),
    },
    orta: {
      1: peopleVisual("listen", "Birinci konuşma kutusunda Ozan “Sunumda ilk konuşmak beni heyecanlandırıyor.” diyor. İkinci kutuda arkadaşının yanıtı için soru işareti var.", "Arkadaşı, Ozan’ın neye ihtiyacı olduğunu anlamak için ne söyleyebilir?", ["İstersen birlikte prova yapalım. Nasıl yardımcı olayım?", "Ben heyecanlanmıyorum, sen de heyecanlanma.", "Sen hiç konuşma, bütün sunumu ben yaparım.", "Sunum bittikten sonra bu konuyu açarsın."], "İstersen birlikte prova yapalım. Nasıl yardımcı olayım?", "Ozan sunum yapmak istemediğini söylemiyor; ilk konuşmanın onu heyecanlandırdığını söylüyor. Prova önermek duygusunu dikkate alır, nasıl yardım edileceğini sormak da kararını onun yerine vermez."),
      4: peopleVisual("groups", "Görev panosunda maket, yazı ve sunum görevleri var. Selin maket veya resim, Mert yazı veya maket, Zeynep sunum veya yazı tercih ediyor.", "Herkese tercih ettiği bir görev verilecek ve üç görev de paylaşılacak. Hangi plan bu koşulları karşılar?", ["Selin maket, Mert yazı, Zeynep sunum", "Selin yazı, Mert maket, Zeynep sunum", "Selin maket, Mert sunum, Zeynep yazı", "Selin maket, Mert maket, Zeynep sunum"], "Selin maket, Mert yazı, Zeynep sunum", "Önce görevlerin her birinin bir kez verilip verilmediğine bak. Sonra kartlardaki tercihlerle eşleştir: Selin maketi, Mert yazıyı, Zeynep sunumu seçebiliyor. Böylece görevler eksiksiz ve tercihlere uygun paylaşılır."),
      7: peopleVisual("context", "Etkinlik notunda Naz “Kendim okumak istiyorum ama yazı küçük.”, Cem “Yönergeyi okumadan da dinlemek istiyorum.” diyor.", "Aynı yönergeyi Naz ve Cem için daha kullanışlı yapmak isteyen ekip ne hazırlamalı?", ["Büyük yazılı ve dinlenebilir bir yönerge", "Daha küçük yazılı, kısa bir yönerge", "Yalnız renkli başlıklardan oluşan bir yönerge", "Yalnız sesli bir yönerge"], "Büyük yazılı ve dinlenebilir bir yönerge", "Naz metni okumak istiyor ama yazının boyutu engel oluyor. Cem’in isteği yönergeyi dinlemek. Büyük yazı Naz’a okumayı, sesli anlatım Cem’e dinlemeyi sağlar."),
    },
    zor: {
      4: peopleVisual("feedback", "Birinci deneyimde Asya tek başına uzun metin okuyup özet yazdı; “Zorlandım” dedi. İkinci deneyimde arkadaşıyla görseli inceleyip özet yazdı; “Daha rahat ettim” dedi. Etkinlikler farklıydı.", "Bu iki kayıttan Asya hakkında hangi sonuç çıkarılabilir?", ["Asya ikinci etkinlikte daha rahat ettiğini söyledi; tek nedeni belli değil.", "Asya hiçbir metni tek başına okuyamaz.", "Asya’nın tek başına çalışmaktan her zaman hoşlanmadığı kanıtlandı.", "Asya’nın iyi anlamasının tek nedeni görsel kullanılmasıdır."], "Asya ikinci etkinlikte daha rahat ettiğini söyledi; tek nedeni belli değil.", "Asya’nın söylediği şey, ikinci çalışmada daha rahat oluşudur. Hem kullanılan malzeme hem çalışma biçimi değişti. Bu yüzden tek bir neden seçemeyiz veya her etkinlikte aynı duyguyu yaşayacağını söyleyemeyiz."),
      8: peopleVisual("interview", "İki tanışma kartı var. Irmak okulda sessiz, arkadaşlarıyla bahçede oyun kurmayı seviyor. Umut sınıfta fikrini kolayca söylüyor, yeni bir grupta önce dinlemeyi seçiyor.", "Bu iki kart hangi düşünceyi destekler?", ["Bir kişinin davranışı bulunduğu ortama göre değişebilir.", "Sınıfta sessiz olan biri hiçbir ortamda oyun kuramaz.", "Sınıfta konuşkan olan biri yeni grupta da hep önce konuşur.", "İki öğrencinin her ortamdaki davranışları aynıdır."], "Bir kişinin davranışı bulunduğu ortama göre değişebilir.", "Irmak’ın sınıftaki davranışı ile bahçedeki davranışı aynı değil. Umut da tanıdığı sınıfta konuşurken yeni grupta önce dinliyor. İkisi de bir kişinin tek bir ortamda görülen davranışla tanımlanamayacağını gösterir."),
    },
  };
  function spellingVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-spelling-" + name + ".svg", imageAlt: alt };
  }
  const spellingVisuals = {
    kolay: {
      1: spellingVisual("map", "Krokinin anahtarında A parkın tam adını, B bir çeşmeyi gösteriyor. Kroki üzerindeki A tabelasında “güneş parkı” yazıyor.", "A tabelası parkın tam adını gösterecek. Hangi yazım kullanılmalı?", ["Güneş Parkı", "Güneş parkı", "güneş Parkı", "güneş parkı"], "Güneş Parkı", "Anahtar, A’nın belirli bir yerin adı olduğunu gösteriyor. Burada ‘Parkı’ da yer adının bir parçası. Bu yüzden iki kelimenin de ilk harfi büyük yazılır: Güneş Parkı."),
      3: spellingVisual("start", "İki satırlık günlükte ilk satır “Sabah çantamı hazırladım.”, ikinci satır “sonra okula yürüdüm.” şeklinde. İkinci satırdaki ilk harf çerçeveli.", "Çerçeveli harf nasıl düzeltilmeli?", ["s yerine S yazılmalı.", "S yerine s yazılmalı.", "İlk harf silinmeli.", "İkinci cümlede bütün harfler büyük yazılmalı."], "s yerine S yazılmalı.", "İlk satırdaki nokta bir cümleyi bitirir. ‘Sonra’ yeni cümlenin ilk kelimesidir. Bu yüzden yalnız ilk harf büyük yazılır: ‘Sonra okula yürüdüm.’"),
      5: spellingVisual("holiday", "Okul panosundaki afişte “cumhuriyet bayramı” yazıyor. Afişin altındaki not, bunun bayramın tam adı olduğunu söylüyor.", "Afişteki bayram adı nasıl yazılmalı?", ["Cumhuriyet Bayramı", "Cumhuriyet bayramı", "cumhuriyet Bayramı", "cumhuriyet bayramı"], "Cumhuriyet Bayramı", "Afiş genel olarak bir bayramdan değil, adı belli bir bayramdan söz ediyor. Bu tam adda ‘Cumhuriyet’ ve ‘Bayramı’ büyük harfle başlar: Cumhuriyet Bayramı."),
    },
    orta: {
      1: spellingVisual("destination", "Gezi biletinde Nereye? kutusunda Edirne yazıyor. Duyuru taslağında “Sınıfımız [boşluk] gidiyor.” cümlesi var.", "Taslakta boşluk nasıl doldurulmalı?", ["Edirne’ye", "Edirneye", "edirne’ye", "Edirne de"], "Edirne’ye", "Bilette gidilen şehir Edirne, yani özel ad. ‘Nereye?’ sorusuna yanıt veren ‘-ye’ eki şehir adından kesme işaretiyle ayrılır. Şehir adının ilk harfi de büyük kalır: Edirne’ye."),
      4: spellingVisual("time", "Örnek programda Film: 14.30, Sergi: 15.00 yazıyor. Duyuru taslağı “Film saat [boşluk] başlayacak.”", "Filmin saatini taslağa hangi biçimde yazmalıyız?", ["14.30’da", "14:30 da", "14.30’te", "15.00’te"], "14.30’da", "Programdaki film saati 14.30’dur; 15.00 sergiye aittir. Saat ve dakika noktayla ayrılır. ‘Otuz’ sesine uygun ek ‘-da’dır ve kesme işaretiyle yazılır: 14.30’da."),
      7: spellingVisual("ordinal", "Yarışma çizelgesinde Elif 1., Deniz 2., Sarp 3. Yazı alanında “Deniz yarışmayı [boşluk] sırada bitirdi.” yazıyor.", "Sıra sayısını rakam ve ekle göstereceğiz. Boşluğa ne yazılmalı?", ["2’nci", "2.’nci", "2nci", "2’inci"], "2’nci", "Tabloda Deniz ikinci sıradadır. ‘İkinci’ sözcüğünün sıra eki rakama yazılırken kesme işaretiyle ayrılır: 2’nci. Eki yazdığımız için ayrıca sıra noktası koymayız."),
    },
    zor: {
      4: spellingVisual("two-edits", "Editör tablosunda A satırında “İzmirden” yerine “İzmir’den”, B satırında “Yağmur İlkokulu’na” yerine “Yağmur İlkokuluna” yazılmış.", "A ve B satırlarında kesme işaretinin farklı kullanılmasının nedeni nedir?", ["A şehir adı, B kurum adıdır.", "A şehir adı, B özel ad değildir.", "İki adda da ek kesmeyle ayrılmalıydı.", "İki adda da kesme işareti kaldırılmalıydı."], "A şehir adı, B kurum adıdır.", "İzmir bir şehir adıdır ve ayrılma eki kesmeyle ayrılır: İzmir’den. Yağmur İlkokulu bir kurum adıdır; kurum adlarına gelen ekler kesmeyle ayrılmaz. Bu nedenle iki editör düzeltmesi de doğrudur."),
      8: spellingVisual("poster", "Afiş taslağı: “kulübümüz geziye çıkıyor.”, “Hedef: eskişehir”, “Hareket: 09.00”. Paylaşım notu, ilk cümleyi düzeltmeyi ve hedefi “nereye?” sorusuna yanıt olacak şekilde yazmayı istiyor.", "Hem yazımı hem afişteki hedefi ve saati koruyan paylaşım hangisidir?", ["Kulübümüz saat 09.00’da Eskişehir’e gidiyor.", "Kulübümüz saat 09.00’da eskişehir’e gidiyor.", "Kulübümüz saat 09.00’da Eskişehirde buluşuyor.", "Kulübümüz saat 10.00’da Eskişehir’e gidiyor."], "Kulübümüz saat 09.00’da Eskişehir’e gidiyor.", "Cümle büyük harfle başlar. Hedef Eskişehir’dir; şehir adı büyük yazılır ve yönelme eki kesmeyle ayrılır: Eskişehir’e. Taslaktaki 09.00 saati korunur; ‘dokuz’a gelen ek ‘-da’dır."),
    },
  };
  function contextWordVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-vocab-" + name + ".svg", imageAlt: alt };
  }
  const contextWordVisuals = {
    kolay: {
      3: contextWordVisual("summer", "Takvimde haziran, temmuz ve ağustos işaretli. Yanındaki notta “Bu yaz köyde kaldık.” yazıyor.", "Takvimdeki ipucuna göre nottaki “yaz” sözcüğü ne anlama geliyor?", ["Bir mevsim", "Yazı yazma isteği", "Bir yer adı", "Bir hafta günü"], "Bir mevsim", "İşaretli aylar haziran, temmuz ve ağustostur. Notta bu aylarda köyde kalındığı anlatılıyor. Dolayısıyla “yaz”, yazı yazma işi değil bir mevsimdir."),
      5: contextWordVisual("cover", "A’da kapalı bir kitap var; ok, resimli dış yüzüne bakıyor. B’de bir tencere var; ok, üstündeki tutacaklı parçayı gösteriyor.", "“Kitabın kapağı yırtıldı.” cümlesindeki “kapak”, görseldeki hangi parçayla aynı anlamdadır?", ["A’da okun gösterdiği parça", "B’de okun gösterdiği parça", "A’daki kitabın iç sayfaları", "B’deki tencerenin kulpu"], "A’da okun gösterdiği parça", "Cümledeki “kitabın” sözcüğü neye bakacağımızı belirtir. A’daki ok kitabın dış yüzünü gösterir. B’deki parça da “kapak” diye adlandırılır, ama o tencerenin ağzını kapatır."),
      6: contextWordVisual("base", "A’da bir sınıf zemini ve üstünde su birikintisi var. B’de bir üçgenin alt kenarı kalın çizilmiş ve 6 cm olarak belirtilmiş.", "A için “Sınıfın tabanı ıslandı.”, B için “Üçgenin tabanı 6 santimetre.” deniyor. “Taban” hangi görselde geometri terimi olarak kullanılmıştır?", ["Yalnız B’de", "Yalnız A’da", "Her ikisinde", "Hiçbirinde"], "Yalnız B’de", "A’daki “taban” yürüdüğümüz zemindir. B’de kalın çizgiyle belirtilen ve ölçüsü verilen kenar kastedilir. Sözcük bir geometrik şeklin kenarını adlandırdığı için B’de terim anlamındadır."),
    },
    orta: {
      4: contextWordVisual("warm", "A çiziminde fincandan buhar çıkıyor. B’de yeni öğrenciye iki sınıf arkadaşı “Hoş geldin!” ve “Yanımıza oturabilirsin.” diyor.", "A için “Çay sıcak.”, B için “Arkadaşları Selin’e sıcak davrandı.” deniyor. B’de “sıcak” ne anlatıyor?", ["İçten ve samimi bir davranışı", "Çok yüksek hava sıcaklığını", "Isınmış çayın sıcaklığını", "Kızgın ve kırıcı bir davranışı"], "İçten ve samimi bir davranışı", "A’da fincanın buharı çayın sıcaklığıyla ilgilidir. B’de selam ve davet, Selin’e içten davranıldığını gösterir. “Sıcak” burada dereceyle ölçülen bir ısıyı değil, arkadaşların tutumunu anlatır."),
      7: contextWordVisual("key", "A’da metal bir anahtar ve kilit var. B’de sınav kontrol kartında 1–C, 2–A, 3–D, 4–B işaretli.", "Öğretmen “Cevap anahtarını kullanarak kâğıdınızı kontrol edin.” diyor. Görseldeki hangi bilgi bu işe yarar?", ["B’deki doğru seçeneklerin listesi", "A’daki anahtarın dişlerinin biçimi", "B’deki soruların konularının listesi", "A’daki kilidin açıldığı yön"], "B’deki doğru seçeneklerin listesi", "“Cevap” sözcüğü burada kapı açan aracı değil, doğru seçenekleri gösteren listeyi aradığımızı belirtir. B’de soru numaraları doğru seçenek harfleriyle eşleştirilmiş. Bu eşleştirme kendi yanıtlarımızı denetlememizi sağlar."),
      10: contextWordVisual("shore", "Krokide kesik noktalı yol, toprakta başlıyor. Yol suya girmeden, su ile toprağın birleştiği çizgide sona eriyor.", "“Elif kıyıya indi.” cümlesini krokideki yol anlatıyor. “Kıyı” için sözlükte hangi açıklamaya bakmalıyız?", ["Kara ile suyun birleştiği yer", "Denizin kıyıdan uzak açık bölümü", "Yokuşun en yüksek noktası", "Toprağın altındaki katman"], "Kara ile suyun birleştiği yer", "Kesik işaretleri sonuna kadar izle. Yol suyun ortasında veya yamacın tepesinde değil, kara ile suyun buluştuğu kenarda bitiyor. “Kıyı” bu kenarı anlatır."),
    },
    zor: {
      1: contextWordVisual("open", "I’de bir kutunun kapağı yukarı kaldırılmış. II’de toplantı notunda “Yeni konu: Sınıf kitaplığı” başlığı ve altında ilk öneri yer alıyor.", "“Elif kapağı açtı.” ve “Elif bu konuyu açtı.” cümlelerinde “açmak” fiili, görsellerle birlikte düşünüldüğünde sırasıyla hangi anlamlardadır?", ["Kapalı olanı kaldırmak; bir konuyu konuşmaya başlamak", "Bir konuyu konuşmaya başlamak; kapalı olanı kaldırmak", "Her ikisinde de kapalı olanı kaldırmak", "Her ikisinde de bir konuyu konuşmaya başlamak"], "Kapalı olanı kaldırmak; bir konuyu konuşmaya başlamak", "I’de kapağın kalktığını görüyoruz: kapalı kutu açılıyor. II’de kapak yok; toplantıda yeni bir konu başlatılıyor. Aynı fiilin anlamını neyin açıldığı ve olayın geçtiği durum belirler."),
      7: contextWordVisual("trail", "Krokide geniş ana yol kapanmış. Yanındaki taşlı patikada yürüyen üç kişi yan yana değil, peş peşe gösterilmiş.", "Hangi görsel ipucu, “patika”nın burada dar bir yol anlamına geldiğini en iyi destekler?", ["Yürüyenlerin patikada peş peşe ilerlemesi", "Ana yolun kapalı olduğunu gösteren işaret", "Yürüyüşçülerin çanta taşıması", "Patikanın yanında taşların bulunması"], "Yürüyenlerin patikada peş peşe ilerlemesi", "Kapalı ana yol neden başka yola girildiğini, çanta ve taşlar ise ortamı gösterir. Patikada kişilerin yan yana değil tek sıra ilerlemesi, yolun genişliğiyle ilgili en doğrudan ipucudur."),
    },
  };
  function sentenceVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-sentence-" + name + ".svg", imageAlt: alt };
  }
  const sentenceVisuals = {
    kolay: {
      3: sentenceVisual("where", "Krokide okul binasının arkasında voleybol sahası, önünde küçük bir bahçe ve sağında spor salonu var.", "“Çocuklar okulun arka bahçesinde voleybol oynadı.” cümlesindeki hangi söz, krokideki sahanın yerini belirtir?", ["Okulun arka bahçesinde", "Çocuklar", "Voleybol", "Oynadı"], "Okulun arka bahçesinde", "Krokide saha okulun arkasında. Cümlede “Nerede oynadı?” diye sorunca “okulun arka bahçesinde” yanıtını alırız. Bu söz grubu yapılan işin yerini bildirir."),
      4: sentenceVisual("who", "Aynı sahnede Bora, masanın yanındaki ablasına su bardağını uzatıyor. Kişiler “Bora” ve “Ablası” olarak etiketli.", "Görseli anlatan “Bora, ablasına bir bardak su getirdi.” cümlesinde işi yapan kimdir?", ["Bora", "Ablası", "Bardak", "Su"], "Bora", "Görselde bardağı uzatan Bora, alan ablasıdır. Cümlede de “Kim getirdi?” sorusunun yanıtı Bora’dır. “Ablasına” suyun kime getirildiğini bildirir."),
      9: sentenceVisual("fruit", "Çizimde armut, portakaldan daha büyük; portakal, erikten daha büyük gösterilmiş.", "Hangi cümle iki meyveyi büyüklüklerine göre karşılaştırıyor ve çizimle uyuşuyor?", ["Portakal erikten daha büyüktür.", "Erik armuttan daha büyüktür.", "Armut masanın üzerindedir.", "Portakal yuvarlaktır."], "Portakal erikten daha büyüktür.", "Portakal çizimde erikten büyük. “Daha büyüktür” sözü iki meyveyi karşılaştırır. Diğer seçenekler ya büyüklük sırasını ters söyler ya da iki meyveyi karşılaştırmaz."),
    },
    orta: {
      3: sentenceVisual("when", "Zaman şeridinde 08.50: Zeynep çantasını sıranın altına koyar; ardından 09.00: Ders başlar yazıyor.", "“Ders başlamadan önce Zeynep çantasını sıranın altına koydu.” cümlesindeki hangi söz, iki olayın zaman sırasını anlatır?", ["Ders başlamadan önce", "Zeynep", "Sıranın altına", "Çantasını koydu"], "Ders başlamadan önce", "Şeritte çanta 08.50’de konuyor, ders 09.00’da başlıyor. “Ders başlamadan önce” bu sırayı anlatır ve “Ne zaman?” sorusuna yanıt verir. “Sıranın altına” ise yeri gösterir."),
      6: sentenceVisual("bench", "Bahçe krokisinde A sırası okul kapısına yakın, B sırası bahçenin uzak tarafında. A ile kapı arasında 2 adım, B ile kapı arasında 8 adım yazıyor.", "Krokiye göre iki sırayı okul kapısına yakınlığı bakımından doğru karşılaştıran cümle hangisidir?", ["A sırası, okul kapısına B sırasından daha yakındır.", "B sırası, okul kapısına A sırasından daha yakındır.", "A ile B sıraları okul kapısına eşit uzaklıktadır.", "Her iki sıra da bahçededir."], "A sırası, okul kapısına B sırasından daha yakındır.", "A ile kapı arasında 2, B ile kapı arasında 8 adım var. İki uzaklığı karşılaştırınca A’nın kapıya yakın olduğu görülür. “Her iki sıra da bahçededir.” cümlesi uzaklıkları karşılaştırmaz."),
      7: sentenceVisual("negative", "Bugünkü etkinlik kartında kişi Mina, yer okul bahçesi, etkinlik ip atlama ve sonuç “Yapılmadı” olarak işaretli.", "Hangi olumsuz cümle görseldeki kişi, yer ve zaman bilgilerini olduğu gibi korur?", ["Mina bugün okul bahçesinde ip atlamadı.", "Mina dün okul bahçesinde ip atlamadı.", "Mina bugün parkta ip atlamadı.", "Ece bugün okul bahçesinde ip atlamadı."], "Mina bugün okul bahçesinde ip atlamadı.", "Kartta kişi Mina, zaman bugün, yer okul bahçesidir. “Yapılmadı” bilgisi için “atladı” yerine “atlamadı” deriz. Doğru cümlede kişi, yer ve zaman aynen kalır."),
    },
    zor: {
      2: sentenceVisual("roster", "Gezi listesinde Elif ve Baran “Katıldı”, Deniz ve Mina “Katılmadı” sütununda.", "“Bütün sınıf geziye katılmadı.” cümlesi yanlış anlaşılabilir. Listedeki durumu kesin olarak anlatan cümle hangisidir?", ["Bazı öğrenciler geziye katıldı, bazıları katılmadı.", "Sınıftan kimse geziye katılmadı.", "Sınıftaki herkes geziye katıldı.", "Yalnızca bir öğrenci geziye katılmadı."], "Bazı öğrenciler geziye katıldı, bazıları katılmadı.", "Kayıtta iki öğrenci katılmış, iki öğrenci katılmamıştır. “Bütün sınıf geziye katılmadı.” ifadesi “kimse katılmadı” diye de anlaşılabilir. “Bazıları” sözü iki grubu açıkça ayırır."),
      7: sentenceVisual("referent", "İlk karede Enes bir çizimi Elif’e gösteriyor. İkinci karede Elif aynı çizimi duvardaki panoya iliştiriyor.", "“Enes çizimini Elif’e gösterdi. Elif onu panoya astı.” İkinci cümlede “onu” yerine hangi söz yazılırsa anlatılan nesne daha açık olur?", ["Enes’in çizimini", "Elif’in çantasını", "Sınıfın panosunu", "Enes’in kendisini"], "Enes’in çizimini", "İlk karede gösterilen bir çizim var. İkinci karede Elif bu çizimi panoya asıyor. “Onu” yerine “Enes’in çizimini” yazmak neyin asıldığını açıkça bildirir."),
    },
  };
  Object.entries(verbalSubjects).forEach(([subject,{name,topics}])=>{
    Object.entries(topics).forEach(([topic,config])=>{
      levels.forEach(d=>{
        const authored=topic==="okuma-anlama"?readingByLevel[d]:topic==="cumle-bilgisi"?sentencesByLevel[d]:topic==="soz-varligi"?vocabularyByLevel[d]:subject==="ingilizce"&&topic==="nationality"?nationalityByLevel[d]:subject==="ingilizce"&&topic==="free-time"?freeTimeByLevel[d]:null;
        const questionSet = authored || verbal(config,d);
        const illustrated = topic === "insanlar-yerler-ve-cevreler" ? placeVisuals[d]
          : topic === "kuvvetin-etkileri" ? forceVisuals[d]
          : topic === "aydinlatma-ve-ses-teknolojileri" ? lightSoundVisuals[d]
          : topic === "yer-kabugu-ve-dunyanin-hareketleri" ? earthVisuals[d]
          : topic === "maddenin-ozellikleri" ? matterVisuals[d]
          : topic === "basit-elektrik-devreleri" ? circuitVisuals[d]
          : topic === "insan-ve-cevre" ? environmentVisuals[d]
          : topic === "besinlerimiz" ? foodVisuals[d]
          : subject === "sosyal-bilgiler" && topic === "uretim-dagitim-ve-tuketim" ? economyVisuals[d]
          : subject === "sosyal-bilgiler" && topic === "kultur-ve-miras" ? heritageVisuals[d]
          : subject === "ingilizce" && topic === "classroom-rules" ? classroomVisuals[d]
          : subject === "ingilizce" && topic === "my-day" ? myDayVisuals[d]
          : subject === "sosyal-bilgiler" && topic === "bilim-teknoloji-ve-toplum" ? technologySocietyVisuals[d]
          : subject === "sosyal-bilgiler" && topic === "etkin-vatandaslik" ? civicVisuals[d]
          : subject === "sosyal-bilgiler" && topic === "birey-ve-toplum" ? peopleVisuals[d]
          : subject === "turkce" && topic === "yazim-kurallari" ? spellingVisuals[d]
          : subject === "turkce" && topic === "soz-varligi" ? contextWordVisuals[d]
          : subject === "turkce" && topic === "cumle-bilgisi" ? sentenceVisuals[d] : null;
        if (illustrated) {
          for (const [index, question] of Object.entries(illustrated)) questionSet[Number(index)-1] = question;
        }
        add(subject,name,topic,config.name,d,questionSet);
      });
    });
  });

  function numQ(text,answer,step,explanation){const a=Number(answer), choices=[a,a+step,a-step,a+2*step].map(String);return q(text,choices,String(a),explanation||("Doğru sonuç "+a+"dır."));}
  const mathNames={"dogal-sayilar":"Doğal Sayılar",toplama:"Toplama",cikarma:"Çıkarma",carpma:"Çarpma",bolme:"Bölme",kesirler:"Kesirler","geometrik-cisimler":"Geometrik Cisimler","uzunluk-olcme":"Uzunluk Ölçme","cevre-olcme":"Çevre Ölçme","alan-olcme":"Alan Ölçme",tartma:"Tartma","sivi-olcme":"Sıvı Ölçme",veri:"Veri"};
  function solidVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-solid-" + name + ".svg", imageAlt: alt };
  }
  // Her düzeyde farklı beceri: tanıma, özellikleri kullanma ve çok adımlı çıkarım.
  const geometry={
    kolay:[
      solidVisual("equal-edges", "Kutunun bir köşesinde buluşan yatay, dikey ve derinlik ayrıtlarının üçü de 4 cm.", "Görselde kutunun bir köşesinden çıkan üç ayrıt ölçülmüştür. Bu kutu hangi cisimdir?", ["Küp", "Üçgen prizma", "Küre", "Silindir"], "Küp", "Üç yöndeki ayrıt da 4 cm. Kutunun her yüzü 4 cm’ye 4 cm’lik bir karedir. Altı eş kare yüzlü bu cisim küptür."),
      q("Bir küpün kaç köşesi vardır?",["6","8","10","12"],"8","Küpün üst yüzünde 4, alt yüzünde 4 köşe vardır: 4 + 4 = 8."),
      q("Bir küpün kaç ayrıtı vardır?",["6","8","12","16"],"12","Üstte 4, altta 4 ve bu yüzleri birleştiren 4 ayrıt vardır: 4 + 4 + 4 = 12."),
      solidVisual("triangular-end", "Kutunun öndeki yüzü mavi bir üçgendir. Arkada ona eş bir üçgen ve aralarında üç dikdörtgen yüz vardır.", "Kutunun mavi yüzünü ve onun karşısındaki eş yüzü incele. Bu kutu hangi cisimdir?", ["Kare prizma", "Üçgen prizma", "Küp", "Dikdörtgenler prizması"], "Üçgen prizma", "Mavi yüzün üç kenarı var. Karşıdaki eş yüz de üçgendir. İki üçgen yüz, üç dikdörtgenle birleştiğinde üçgen prizma oluşur."),
      q("Bir üçgen prizmanın toplam kaç yüzü vardır?",["3","5","6","8"],"5","İki üçgen yüz ile üç dikdörtgen yüzü toplarız: 2 + 3 = 5."),
      q("Bir dikdörtgenler prizmasının kaç köşesi vardır?",["6","8","12","4"],"8","Karşılıklı iki dikdörtgen yüzün her birinde dört köşe vardır; toplam 8 köşedir."),
      q("Üçgen prizmanın bir üçgen yüzünde kaç köşe vardır?",["2","3","5","6"],"3","Üçgenin üç köşesi vardır. Yalnız bir yüz sorulduğu için diğer yüzün köşelerini eklemeyiz."),
      q("Kare prizmanın kare olan karşılıklı iki yüzü dışında kaç yan yüzü vardır?",["2","3","4","6"],"4","Kare tabanın dört kenarının her birine bir yan yüz bağlıdır; dört yan yüz vardır."),
      q("Dikdörtgen biçimindeki kitap kutusu hangi cisme benzer?",["Küre","Koni","Üçgen prizma","Dikdörtgenler prizması"],"Dikdörtgenler prizması","Kitap kutusunun düz dikdörtgen yüzleri, köşeleri ve ayrıtları vardır."),
      q("Bir küpün bir yüzüne bakıldığında hangi düzlemsel şekil görülür?",["Daire","Üçgen","Kare","Beşgen"],"Kare","Küp bir cisimdir; onu sınırlayan altı yüzün her biri kare biçimindedir.")
    ],
    orta:[
      numQ("Bir küpün her yüzüne bir çıkartma yapıştırılıyor. İki küp için kaç çıkartma gerekir?",12,2,"Bir küpte 6 yüz vardır. İki küp için 2 × 6 = 12 çıkartma gerekir."),
      solidVisual("prism-net", "Yan yana üç dikdörtgen vardır. Ortadaki dikdörtgenin üst kenarına ve alt kenarına birer eş üçgen bağlıdır.", "Kesikli çizgilerden katlandığında görseldeki açınım kapalı bir kutu oluyor. Hangi cisim oluşur?", ["Küp", "Dikdörtgenler prizması", "Üçgen prizma", "Silindir"], "Üçgen prizma", "İki üçgen, kutunun karşılıklı uçlarını kapatır. Yan yana üç dikdörtgen de yan yüzleri oluşturur. Bu beş yüz bir üçgen prizma oluşturur."),
      numQ("Bir küpün 12 ayrıtının her biri 4 cm telden yapılıyor. Toplam kaç cm tel gerekir?",48,4,"Her ayrıt için 4 cm tel kullanılır: 12 × 4 = 48 cm."),
      q("Bir modelin 6 köşesi ve 5 yüzü var. Model hangisidir?",["Küp","Kare prizma","Üçgen prizma","Dikdörtgenler prizması"],"Üçgen prizma","Üçgen prizmanın iki üçgen yüzünde toplam 6 köşe; iki üçgen ve üç dikdörtgen olmak üzere 5 yüz vardır."),
      numQ("Bir üçgen prizmanın her köşesine bir boncuk konuyor. 10 boncuktan kaçı artar?",4,1,"Üçgen prizmanın 6 köşesi vardır. Artan boncuk: 10 − 6 = 4."),
      numQ("Bir küpün 6 yüzünden 2'si boyandı. Kaç yüzü henüz boyanmadı?",4,1,"Toplam 6 yüzden boyanan 2 yüzü çıkarırız: 6 − 2 = 4."),
      q("Küp ve üçgen prizma için hangi karşılaştırma doğrudur?",["Küpün köşesi daha fazladır.","Üçgen prizmanın yüzü daha fazladır.","Ayrıt sayıları eşittir.","Küpün yüzü daha azdır."],"Küpün köşesi daha fazladır.","Küpün 8, üçgen prizmanın 6 köşesi vardır. Bu yüzden küpün köşe sayısı daha fazladır."),
      numQ("Bir küp ile bir üçgen prizmanın toplam yüz sayısı kaçtır?",11,1,"Küpün 6 ve üçgen prizmanın 5 yüzü vardır: 6 + 5 = 11."),
      solidVisual("square-ends", "Kutunun ön ve arka yüzü 3 cm’ye 3 cm karedir. Önden arkaya bağlayan ayrıt 7 cm’dir.", "Görseldeki kutunun ölçülerine göre cismin en özel adı hangisidir?", ["Küp", "Kare prizma", "Üçgen prizma", "Küre"], "Kare prizma", "3 cm’ye 3 cm olan iki uç karedir. Yan yüzler 3 cm’ye 7 cm olduğundan kare değildir. İki kare tabanlı bu kutu kare prizmadır, küp değildir."),
      numQ("Bir dikdörtgenler prizmasının 8 köşesinin yarısına etiket kondu. Etiketsiz kaç köşe kaldı?",4,1,"8'in yarısı 4'tür. Etiketlenen 4 köşeyi çıkarırız: 8 − 4 = 4.")
    ],
    zor:[
      numQ("Bir küp iskeleti için 60 cm telin tamamı kullanılıyor. On iki eş ayrıtın her biri kaç cm olur?",5,1,"Küpün 12 eş ayrıtı vardır. 60 cm teli 12 eş parçaya böleriz: 60 ÷ 12 = 5 cm."),
      solidVisual("joined-cubes", "İki eş küp yan yana durur. Her küpün komşusuna değen bir kare yüzü tamamen yapışıktır.", "Görseldeki iki küp birer yüzünden yapıştırılmıştır. Arkada ve altta kalanlar da sayılırsa kaç küçük kare yüz dışarıda kalır?", ["6", "8", "10", "12"], "10", "İki ayrı küpte 2 × 6 = 12 kare yüz vardır. Yapışan yerde her küpün bir yüzü içeride kalır. Dışta 12 − 2 = 10 küçük kare yüz kalır."),
      numQ("Üç küp düz bir sıra halinde birer yüzlerinden yapıştırılıyor. Dışarıda kaç küçük kare yüz kalır?",14,2,"Başta 3 × 6 = 18 yüz vardır. İki birleşme yerinde toplam 4 yüz kapanır: 18 − 4 = 14."),
      numQ("Küp iskeleti yapmak için 12 çubuk ve 8 bağlantı parçası gerekiyor. 30 çubuk ve 20 bağlantı parçasıyla en fazla kaç tam küp yapılır?",2,1,"İki küp 24 çubuk ve 16 bağlantı ister. Üç küp için 36 çubuk ve 24 bağlantı gerekir; malzeme yetmez. En fazla 2 küp yapılır."),
      numQ("Bir küpün ayrıtları 3 cm'dir. 40 cm telden iskeleti yapıldığında kaç cm tel artar?",4,1,"12 ayrıt için 12 × 3 = 36 cm tel kullanılır. 40 − 36 = 4 cm tel artar."),
      q("Ece '6 yüzü olan her cisim küptür.' diyor. Hangi örnek bu yargının her zaman doğru olmadığını gösterir?",["Ayrıtları 2, 3 ve 4 cm olan dikdörtgenler prizması","Bir oyun zarı","Ayrıtları eşit bir küp","Kare biçimindeki tek bir kâğıt"],"Ayrıtları 2, 3 ve 4 cm olan dikdörtgenler prizması","Dikdörtgenler prizmasının da 6 yüzü vardır; verilen uzunluklar farklı olduğu için yüzlerinin tümü eş kare değildir ve cisim küp değildir."),
      solidVisual("wire-prism", "İki eş üçgenin her ayrıtı 4 cm. Karşılıklı köşeleri birleştiren üç ayrıtın her biri 7 cm; gizli olanı kesikli çizilmiştir.", "İskelette görünen ve kesikli ayrıtların her biri için bir tel kesilecek. Görseldeki ölçülere göre kaç santimetre tel gerekir?", ["24 cm", "38 cm", "45 cm", "51 cm"], "45 cm", "İki üçgenin 6 ayrıtı 6 × 4 = 24 cm tel ister. Kesikli çizgi de dahil üç birleştiren ayrıt 3 × 7 = 21 cm ister. Toplam 24 + 21 = 45 cm gerekir."),
      numQ("İki küp ile bir üçgen prizmanın ayrı ayrı duran modellerinde toplam kaç köşe vardır?",22,2,"İki küpte 2 × 8 = 16 köşe, üçgen prizmada 6 köşe bulunur: 16 + 6 = 22."),
      q("Bir modelin yüzleri sayılırken 2 üçgen ve 3 dikdörtgen bulunuyor. Model için hangisi doğrudur?",["6 köşesi ve 9 ayrıtı vardır.","8 köşesi ve 12 ayrıtı vardır.","5 köşesi ve 6 ayrıtı vardır.","9 köşesi ve 6 ayrıtı vardır."],"6 köşesi ve 9 ayrıtı vardır.","Model üçgen prizmadır. İki üçgende 6 köşe ve 6 ayrıt, aralarında da 3 ayrıt vardır; toplam 9 ayrıt eder."),
      numQ("Bir küpün her yüzüne 2, bir üçgen prizmanın her yüzüne 3 çıkartma konuyor. Toplam kaç çıkartma kullanılır?",27,3,"Küp için 6 × 2 = 12, üçgen prizma için 5 × 3 = 15 çıkartma gerekir. Toplam 12 + 15 = 27.")
    ]
  };
  // The medium set practices distinct natural-number skills, not ten variants of one prompt.
  const naturalNumbersMedium = [
    q("407.062 sayısındaki 7’nin basamak değeri kaçtır?",
      ["7.000","70.000","700","7"],"7.000",
      "Sağdan sola birler, onlar, yüzler ve binler basamaklarını say. 7 binler basamağındadır; 7 × 1.000 = 7.000."),
    q("300.000 + 2.000 + 50 + 4 olarak çözümlenen sayı hangisidir?",
      ["302.054","320.054","302.504","300.254"],"302.054",
      "2 binler, 5 onlar basamağındadır. On binler ve yüzler basamakları sıfır kalır. Sayı 302.054 olur."),
    q("Hangisi küçükten büyüğe doğru sıralanmıştır?",
      ["203.480 < 230.408 < 230.480 < 234.080","203.480 < 230.480 < 230.408 < 234.080","230.408 < 203.480 < 230.480 < 234.080","203.480 < 230.408 < 234.080 < 230.480"],
      "203.480 < 230.408 < 230.480 < 234.080",
      "Önce binler bölüğüne bak: 203 < 230 < 234. Binler bölüğü 230 olan iki sayı için 408 < 480."),
    q("158.476 sayısı en yakın binliğe yuvarlanınca hangi sayı olur?",
      ["158.000","159.000","158.500","160.000"],"158.000",
      "Son üç basamak 476’dır. 476, 500’den küçük olduğu için sayı 159.000’e çıkmaz; 158.000’e yuvarlanır."),
    q("‘Altı yüz on bin kırk iki’ hangi sayının okunuşudur?",
      ["610.042","601.042","610.420","610.402"],"610.042",
      "‘Altı yüz on bin’ 610.000, ‘kırk iki’ 42 demektir. İkisini birleştirince 610.042 olur."),
    q("47.625 sayısına 1.000 ekleniyor. Yeni sayıda binler basamağındaki rakam kaçtır?",
      ["8","7","5","9"],"8",
      "47.625 + 1.000 = 48.625. Binler basamağındaki 7, bir artarak 8 olur."),
    q("5, 0, 6, 3, 9 ve 1 rakamlarını birer kez kullanarak yazılabilen en küçük altı basamaklı sayı hangisidir?",
      ["103.569","013.569","130.569","103.596"],"103.569",
      "İlk rakam 0 olamaz. En küçük sıfır dışı rakam olan 1’le başla. Kalan rakamları 0, 3, 5, 6, 9 olarak küçükten büyüğe diz."),
    q("25.150, 25.400, 25.650, __, 26.150 örüntüsünde boşluğa hangi sayı gelmelidir?",
      ["25.900","25.750","25.850","26.000"],"25.900",
      "25.400 − 25.150 = 250. Ardışık terimler 250 artar; 25.650 + 250 = 25.900."),
    q("86.247 sayısının yüzler ve birler basamaklarındaki rakamlar yer değiştiriyor. Yeni sayı hangisidir?",
      ["86.742","86.724","86.472","82.647"],"86.742",
      "Yüzler basamağında 2, birler basamağında 7 var. Bunları değiştir ve diğer basamakları sabit tut: 86.742."),
    q("Bir fuarda sabah 39.680, öğleden sonra 42.105 ziyaretçi sayıldı. Hangi ifade bu iki sayıyı doğru karşılaştırır?",
      ["39.680 < 42.105, çünkü on binler basamağında 3 < 4.","39.680 > 42.105, çünkü yüzler basamağında 6 > 1.","39.680 = 42.105, çünkü ikisi de beş basamaklıdır.","39.680 > 42.105, çünkü binler basamağında 9 > 2."],
      "39.680 < 42.105, çünkü on binler basamağında 3 < 4.",
      "Basamak sayıları eşitse soldan başla. İlk farklı basamak olan on binler basamağında 3 < 4 olduğundan 39.680 daha küçüktür.")
  ];
  const perimeterHard=[
    q("Bir dikdörtgenin kısa kenarı 9 cm, uzun kenarı kısa kenarının iki katından 3 cm fazladır. Çevresi kaç santimetredir?",
      ["60","48","54","66"],"60","Uzun kenar 2 × 9 + 3 = 21 cm’dir. Çevre iki uzun ve iki kısa kenardan oluşur: 2 × (21 + 9) = 60 cm."),
    q("Alanı 36 santimetrekare olan ve kenar uzunlukları doğal sayı olan dikdörtgenlerin en büyük ve en küçük çevreleri arasındaki fark kaç santimetredir?",
      ["42","45","50","55"],"50","36’yı veren kenar çiftleri 1 ve 36, 2 ve 18, 3 ve 12, 4 ve 9, 6 ve 6’dır. Çevreleri 74, 40, 30, 26 ve 24 cm’dir. En büyük ile en küçük arasındaki fark 74 − 24 = 50 cm’dir."),
    q("Çevresi 60 cm olan bir kare çerçevenin üç kenarına ikişer sıra şerit yapıştırılıyor. Dördüncü kenara şerit yapıştırılmıyor. Kaç santimetre şerit kullanılır?",
      ["90","45","60","120"],"90","Karenin bir kenarı 60 ÷ 4 = 15 cm’dir. Üç kenarın her birine iki sıra gerekir: 3 × 2 × 15 = 90 cm."),
    q("Bir kenarı 7 cm olan iki eş kare, birer kenarları tamamen çakışacak biçimde yan yana konuyor. Oluşan dikdörtgenin çevresi, iki karenin ayrı ayrı çevrelerinin toplamından kaç santimetre daha kısadır?",
      ["14","7","21","28"],"14","Ortak kenarı iki karenin çevrelerini toplarken iki kez sayarız. Kareler birleşince o kenar dış sınırda kalmaz; toplamdan 2 × 7 = 14 cm çıkarılır."),
    q("12 m × 8 m boyutlarındaki bahçenin etrafına iki sıra ip çekiliyor. Girişte 3 m genişliğindeki boşluğa iki sırada da ip çekilmiyor. Kaç metre ip kullanılır?",
      ["74","37","77","80"],"74","Bahçenin çevresi 2 × (12 + 8) = 40 m’dir. Bir sırada 40 − 3 = 37 m ip kullanılır. İki sıra için 2 × 37 = 74 m gerekir."),
    q("Kısa kenarı 8 cm olan bir dikdörtgenin çevresi 50 cm’dir. Uzun kenarından 3 cm kısaltılır, kısa kenarı aynı kalırsa yeni çevresi kaç santimetre olur?",
      ["44","47","46","56"],"44","Uzun kenarlar karşılıklıdır. İkisi de 3’er cm kısalınca çevre 6 cm azalır: 50 − 2 × 3 = 44 cm."),
    q("Bir üçgen çerçevenin kenarları 12 cm, 14 cm ve 18 cm’dir. Çerçeveyi çevreleyen tel açılıp dört eş parçaya bölünüyor. Bu dört parçayla kurulan karenin bir kenarı kaç santimetredir?",
      ["11","10","12","14"],"11","Üçgenin çevresi 12 + 14 + 18 = 44 cm’dir. Tel dört eş parçaya ayrılırsa her parça 44 ÷ 4 = 11 cm olur."),
    q("Biri 16 m × 9 m, diğeri 12 m × 11 m ölçüsünde iki dikdörtgen bahçe var. İlk bahçenin etrafında 2 tur atmak, ikinci bahçenin etrafında 2 tur atmaktan kaç metre daha uzundur?",
      ["8","4","12","16"],"8","Çevreler 2 × (16 + 9) = 50 m ve 2 × (12 + 11) = 46 m’dir. Bir turda fark 4 m, iki turda 2 × 4 = 8 m olur."),
    q("Kenarı 10 cm olan bir karenin bir köşesinden 3 cm × 3 cm’lik küçük bir kare kesiliyor. Kalan şeklin çevresi nasıl değişir?",
      ["Değişmez.","6 cm azalır.","6 cm artar.","12 cm azalır."],"Değişmez.","Köşede dış sınırdaki 3’er cm’lik iki parça çıkar. Kesilen yerde yine 3’er cm uzunluğunda iki yeni kenar oluşur. Çevre aynı kalır."),
    q("Bir dikdörtgen çerçevenin uzun kenarı 15 cm’dir. Kısa kenarın uzunluğu tam sayı olacak ve çevre 48 cm’yi geçmeyecektir. Kısa kenar en çok kaç santimetre olabilir?",
      ["9","8","10","12"],"9","İki uzun kenar 30 cm tutar. İki kısa kenara en çok 48 − 30 = 18 cm kalır. Bir kısa kenarın alabileceği en büyük değer 18 ÷ 2 = 9 cm’dir.")
  ];
  // The first four entries are populated by 4-z-gemini-vetted.js.
  const areaHardTail=[
    q("Birim karelerle çizilen bir merdivenin dört sırasında yukarıdan aşağıya 2, 4, 6 ve 8 kare var. İki aynı merdiven örtüşmeden yan yana konursa toplam alan kaç birimkare olur?",
      ["40","20","32","48"],"40","Bir merdivenin alanı 2 + 4 + 6 + 8 = 20 birimkaredir. Örtüşme olmadığı için iki merdivenin alanı 2 × 20 = 40 birimkaredir."),
    q("Bir sergi panosunda 9 sıra ve her sırada 7 eş kare bölme vardır. Ortadaki 3 sıra boş bırakılıyor. Kalan sıraların her birinde en baştaki ve en sondaki bölme de boş. Sergi için kaç bölme kalır?",
      ["30","35","42","45"],"30","9 sıradan 3’ü boş kalınca 6 sıra kullanılır. Her sırada 7 − 2 = 5 bölme kullanılır. Toplam 6 × 5 = 30 bölme kalır."),
    q("İki eş 8 cm × 3 cm kâğıt masaya konuyor. Biri diğerinin üzerine kaydırılıyor ve ortak bölüm 2 cm × 3 cm oluyor. İki kâğıdın birlikte kapladığı alan kaç santimetrekaredir?",
      ["42","36","48","54"],"42","Her kâğıt 8 × 3 = 24 santimetrekaredir. Alanları toplarsak ortak 2 × 3 = 6 santimetrekareyi iki kez saymış oluruz. Ortak alanı bir kez çıkar: 24 + 24 − 6 = 42."),
    q("Uzunluğu 9 m, genişliği 4 m olan bir bahçenin 4 m’lik kenarlarından birinin tamamı boyunca, dışa doğru 2 m genişliğinde bir şerit ekleniyor. Yeni alan kaç metrekaredir?",
      ["44","38","54","66"],"44","Şerit 4 metrelik kenara eklendiğinden 4 m × 2 m ölçülerindedir. Yeni alan 9 × 4 + 4 × 2 = 36 + 8 = 44 metrekaredir."),
    q("Bir kare pano 6 × 6 eş kare bölmeden oluşuyor. Sol yarısı maviye, kalan bölümün üst yarısı sarıya boyanıyor. Kaç bölme boyanmadan kalır?",
      ["9","6","12","18"],"9","Sol yarıda 3 × 6 = 18 bölme boyanır. Sağda 3 sütun kalır; üstteki 3 sırada 3 × 3 = 9 bölme sarıdır. Sağ alt bölümdeki 3 × 3 = 9 bölme boyasızdır."),
    q("Bir mutfağın zemini 8 sıra, her sırada 6 eş kare karoyla kaplanacak. Dörder karoluk 10 paket var. Mutfağın tamamını kaplamak için kaç paket daha gerekir?",
      ["2","1","4","8"],"2","Zemin için 8 × 6 = 48 karo gerekir. Eldeki 10 × 4 = 40 karo yetmez; 8 karo daha gerekir. 8 ÷ 4 = 2 paket alınmalıdır.")
  ];
  function fractionVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-fraction-" + name + ".svg", imageAlt: alt };
  }
  const fractionVisuals = {
    kolay: {
      1: fractionVisual("read-strip", "Şerit sekiz eş parçaya ayrılmış. Soldaki üç parça taralı.", "Şeridin taralı kısmı bütünün kaçta kaçıdır?", ["3/8", "5/8", "3/5", "8/3"], "3/8", "Bütün şerit 8 eş parçadan oluşur; 8 paydaya yazılır. Bu parçaların 3’ü taralıdır; 3 paya yazılır: 3/8."),
      2: fractionVisual("beads", "Yan yana altı kutu var. Her kutuda üç boncuk var. Soldaki iki kutu taralı.", "Bir bileklik için boncukların 2/6’sı ayrılıyor. Görselde taranan kutulardaki toplam kaç boncuk bileklik için ayrılmıştır?", ["2 boncuk", "3 boncuk", "6 boncuk", "9 boncuk"], "6 boncuk", "Payda 6, bütün boncukların 6 eş kutuya ayrıldığını gösterir. Pay 2 olduğu için iki kutu alınır. Her kutuda 3 boncuk olduğundan 2 × 3 = 6 boncuk ayrılır."),
      4: fractionVisual("equal-parts", "A: dört eş bölüm, ilki taralı. B: üç eş bölüm, ilki taralı. C: soldan sağa genişleyen dört farklı bölüm, en dar olan ilki taralı. D: dört eş bölüm, ilk ikisi taralı.", "Hangi şerit taralı kısmıyla 1/4’ü gösterir?", ["A", "B", "C", "D"], "A", "1/4 için bütün, dört eş parçaya ayrılmalı ve bir parçası taranmalı. A bunu gösterir. C’de de dört parça var ama bunlar eş değil; bu yüzden C’deki ilk parça 1/4 değildir."),
      6: fractionVisual("unit-line", "0 ile 1 arası beş eş aralığa ayrılmış. P, 0’dan sonraki üçüncü işarette.", "Sayı doğrusunda P noktasına karşılık gelen kesir hangisidir?", ["2/5", "3/4", "3/5", "4/5"], "3/5", "0 ile 1 arasında beş eş aralık var. Her aralık 1/5’tir. 0’dan P’ye üç aralık ilerlediğimiz için P, 3/5’tir. Burada çizgileri değil aralıkları sayarız.")
    },
    orta: {
      1: fractionVisual("compare-strips", "A ve B şeritleri aynı uzunlukta. A dört, B altı eş bölüme ayrılmış. İkisinde de soldaki ilk üç bölüm taralı.", "A ve B şeritlerinin taralı kısımları karşılaştırılıyor. Hangisi doğrudur?", ["A’nın taralı kısmı daha uzundur.", "B’nin taralı kısmı daha uzundur.", "Taralı uzunluklar eşittir.", "Şeritlerin boyları karşılaştırmaya yetmez."], "A’nın taralı kısmı daha uzundur.", "İki bütün eş uzunlukta. A’da bütün dört, B’de altı parçaya bölündüğü için A’nın her parçası daha büyüktür. İkisinden de üç parça alındığında 3/4, 3/6’dan büyük olur."),
      3: fractionVisual("find-whole", "Şerit beş eş kutudan oluşuyor. Soldaki üç kutu taralı ve bunların altında 12 pul yazıyor.", "Pul koleksiyonunun taralı kısmında 12 pul var. Kutuların her birinde aynı sayıda pul olduğuna göre koleksiyonda toplam kaç pul var?", ["15 pul", "16 pul", "20 pul", "24 pul"], "20 pul", "12 pul üç eş kutuya dağılmıştır: her kutuda 12 ÷ 3 = 4 pul bulunur. Beş kutunun tamamı 5 × 4 = 20 pul eder."),
      6: fractionVisual("mixed-strips", "Aynı boydaki iki şeridin her biri beş eş bölüme ayrılmıştır. Üst şeridin tüm bölümleri, alt şeridin soldan üç bölümü taralıdır.", "Her şerit bir bütündür. İki şeritteki taralı toplam miktar hangi tam sayılı kesirle gösterilir?", ["1 tam 2/5", "1 tam 3/5", "1 tam 3/10", "2 tam 3/5"], "1 tam 3/5", "Üst şeridin tamamı taralı: 1 tam. Alt şeritte 5 eş parçanın 3’ü taralı: 3/5. Birleştirince 1 tam 3/5 olur. Bir bütün 5 parçadır, iki şeritteki toplam 10 parça değildir.")
    }
  };
  function areaVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-area-" + name + ".svg", imageAlt: alt };
  }
  const areaVisuals = {
    kolay: {
      1: areaVisual("count", "Dikdörtgen üç yatay sıradan oluşuyor. Her sırada altı taralı birim kare var.", "Taralı dikdörtgenin alanı kaç birimkaredir?", ["9 birimkare", "15 birimkare", "18 birimkare", "24 birimkare"], "18 birimkare", "Alan, şeklin kapladığı birim kare sayısıdır. Üç sıranın her birinde 6 kare var: 6 + 6 + 6 = 18 birimkare."),
      2: areaVisual("compare", "A dikdörtgeninde iki sıra ve her sırada altı birim kare var. B dikdörtgeninde üç sıra ve her sırada dört birim kare var.", "Birim karelerden oluşan A ve B dikdörtgenlerinin alanları için hangisi doğrudur?", ["A’nın alanı 2 birimkare daha büyüktür.", "B’nin alanı 2 birimkare daha büyüktür.", "A’nın alanı B’nin alanının iki katıdır.", "İkisinin alanı eşittir."], "İkisinin alanı eşittir.", "A’da 2 × 6 = 12, B’de 3 × 4 = 12 birim kare var. Şekiller farklı görünse de eşit alan kaplar."),
      4: areaVisual("tiles", "Panoda dört sıra ve her sırada beş birim kare var. Üst sırada soldaki üç kare, ikinci ve üçüncü sıralarda yalnızca soldaki kare işaretli.", "Panodaki taralı karelerin her birine bir çıkartma yapıştırıldı. Boş bırakılan alan kaç birimkaredir?", ["5 birimkare", "13 birimkare", "15 birimkare", "20 birimkare"], "15 birimkare", "Panoda 4 × 5 = 20 kare var. Taralı kareleri sayarsak 3 + 1 + 1 = 5 eder. Boş bölüm 20 − 5 = 15 birimkaredir.")
    },
    orta: {
      1: areaVisual("l-shape", "L biçiminde birim karelerden oluşan şekil. Üst iki sırada altışar, sol alttaki üç sırada üçer taralı kare var.", "Görseldeki L biçimli zeminin taralı alanı kaç birimkaredir?", ["18 birimkare", "21 birimkare", "24 birimkare", "30 birimkare"], "21 birimkare", "Şekli örtüşmeyen iki dikdörtgene ayır: üstte 2 × 6 = 12 kare ve altta 3 × 3 = 9 kare. Toplam 12 + 9 = 21 birimkaredir. 5 × 6 hesabı, sağ alttaki eksik kareleri de sayardı."),
      3: areaVisual("tile-scale", "Dikdörtgende iki sıra, her sırada dört eş kare karo var. Bir karonun üst kenarı 2 cm olarak işaretlenmiş.", "Görseldeki dikdörtgen eş kare karolarla kaplıdır. Kaplanan alan kaç santimetrekaredir?", ["8 cm²", "16 cm²", "24 cm²", "32 cm²"], "32 cm²", "Bir karonun bir kenarı 2 cm olduğundan kapladığı alan 2 × 2 = 4 cm²’dir. Dikdörtgende 2 × 4 = 8 karo var. Toplam alan 8 × 4 = 32 cm² olur."),
      5: areaVisual("missing-width", "Dikdörtgenin içinde 42 m², alt kenarında 7 m yazıyor. Sol kenarında soru işareti var.", "Bahçenin görselde soru işaretiyle gösterilen kenarı kaç metredir?", ["5 m", "6 m", "7 m", "35 m"], "6 m", "Dikdörtgenin alanı iki komşu kenarın çarpımıdır. Bir kenar 7 m olduğuna göre 7 × ? = 42 olur. Eksik kenar 42 ÷ 7 = 6 metredir.")
    },
    zor: {
      7: areaVisual("overlap", "Eş iki dikdörtgen kâğıt yatay olarak birbirinin üstüne geliyor. İlk kâğıdın yatay kenarı 8 cm, yükseklik 3 cm. Taralı ortak şeridin yatay kenarı 2 cm.", "Eş iki kâğıt masaya görseldeki gibi kondu. İki kâğıdın masada birlikte kapladığı toplam alan kaç santimetrekaredir?", ["36 cm²", "42 cm²", "46 cm²", "48 cm²"], "42 cm²", "Her kâğıt 8 × 3 = 24 cm²’dir. 24 + 24 toplamında ortak şerit iki kez sayılır. Ortak şerit 2 × 3 = 6 cm² olduğundan gerçek alan 48 − 6 = 42 cm²’dir."),
      9: areaVisual("paint", "Altı sıra ve her sırada altı birim kare var. Sol üç sütunun tamamı çizgili. Sağ üç sütunun yalnız üst üç sırası noktalı. Diğer kareler beyaz.", "Panoda çizgili ve noktalı bölümler boyanıyor. Boyasız kalan alan kaç birimkaredir?", ["6 birimkare", "9 birimkare", "12 birimkare", "18 birimkare"], "9 birimkare", "Sol yarı bütünden 18 kareyi kaplar. Sağ yarının üstünde 3 × 3 = 9 kare daha boyalıdır. Geriye sağ alttaki 3 × 3 = 9 boyasız kare kalır.")
    }
  };
  function perimeterVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-perimeter-" + name + ".svg", imageAlt: alt };
  }
  const perimeterVisuals = {
    kolay: {
      1: perimeterVisual("square-grid", "Dikdörtgende üç sıra ve her sırada dört birim kare var. Dış sınır kalın çizgiyle işaretlenmiş.", "Her küçük karenin bir kenarı 1 birimdir. Dikdörtgenin kalın çizgiyle gösterilen çevresi kaç birimdir?", ["7 birim", "12 birim", "14 birim", "16 birim"], "14 birim", "Yalnız dış kenarları izleriz. Üst ve alt dörder, sol ve sağ üçer birimdir. 4 + 3 + 4 + 3 = 14 birim. İçerideki 12 kareyi saymak alanı verir, çevreyi vermez."),
      3: perimeterVisual("triangle", "Üçgen çerçevenin iki eğik kenarı 5’er cm, yatay kenarı 6 cm olarak etiketlenmiş.", "Üçgen çerçevenin tüm kenarlarını bir kez dolaşan bir ipin uzunluğu kaç santimetredir?", ["11 cm", "15 cm", "16 cm", "18 cm"], "16 cm", "İp üç kenarın tamamını dolaşır. Uzunlukları 5 + 5 + 6 = 16 cm’dir."),
      5: perimeterVisual("compare", "A, iki sıra ve her sırada altı birim kareden; B, üç sıra ve her sırada dört birim kareden oluşuyor.", "Her küçük karenin bir kenarı 1 birimdir. A ve B’nin dış sınırları karşılaştırıldığında hangisi doğrudur?", ["Çevreleri eşittir.", "A’nın çevresi 2 birim daha uzundur.", "B’nin çevresi 2 birim daha uzundur.", "A’nın çevresi 4 birim daha uzundur."], "A’nın çevresi 2 birim daha uzundur.", "A’nın çevresi 2 × (6 + 2) = 16, B’nin çevresi 2 × (4 + 3) = 14 birimdir. İkisi de 12 kare kaplasa da çevreleri eşit değildir. Fark 16 − 14 = 2 birimdir.")
    },
    orta: {
      1: perimeterVisual("missing-turns", "Basamak biçimli bahçede üst kenar 8 m, sol kenar 6 m. Sağ üstteki dikey kenar 3 m ve iç yatay kenar 3 m. İç dikey kenar ile en alttaki yatay kenar etiketsiz.", "Bahçenin çizilen dış sınırının tamamına bir sıra çit çekilecek. Kaç metre çit gerekir?", ["20 m", "25 m", "28 m", "34 m"], "28 m", "Üstteki 8 m, alttaki yatay parçaların toplamıdır: eksik yatay kenar 8 − 3 = 5 m. Sol kenar 6 m olduğundan eksik dikey kenar 6 − 3 = 3 m’dir. Dış kenarların toplamı 8 + 3 + 3 + 3 + 5 + 6 = 28 m."),
      4: perimeterVisual("plus", "Ortada bir kare, bu karenin dört kenarına da birer eş kare bitişik. Her karenin kenarı 2 cm. İçteki ortak kenarlar ince, dış sınır kalın çizilmiş.", "Beş eş kareyle yapılan şeklin kalın çizilen dış sınırına ip geçirilecek. Kaç santimetre ip gerekir?", ["16 cm", "20 cm", "24 cm", "40 cm"], "24 cm", "Ortadaki karenin hiçbir kenarı dışarıda değildir. Dört yan karenin de ortadaki kareye değen birer kenarı içeride kalır; her birinin 3 kenarı dışarıdadır. 4 × 3 × 2 = 24 cm."),
      6: perimeterVisual("missing-side", "Dikdörtgenin üst kenarı 11 cm. İçinde çevre 34 cm yazıyor. Sol kenarda soru işareti var.", "Dikdörtgen çerçevenin soru işaretiyle gösterilen kenarı kaç santimetredir?", ["6 cm", "11 cm", "12 cm", "17 cm"], "6 cm", "11 cm’lik karşılıklı iki kenar 22 cm eder. Diğer iki kenara 34 − 22 = 12 cm kalır. Bu iki kenar eşit olduğundan biri 12 ÷ 2 = 6 cm’dir.")
    },
    zor: {
      5: perimeterVisual("gate", "Bahçe dikdörtgeni 12 m’ye 8 m. Alt kenarda 3 m genişliğinde kesikli çizgiyle gösterilen bir giriş var.", "Görseldeki bahçenin etrafına iki sıra ip çekilecek. Girişe iki sırada da ip çekilmiyor. Kaç metre ip kullanılır?", ["37 m", "74 m", "77 m", "80 m"], "74 m", "Tam çevre 2 × (12 + 8) = 40 m. Her sırada 3 m’lik giriş boş kalır: 40 − 3 = 37 m. İki sıra için 2 × 37 = 74 m gerekir."),
      9: perimeterVisual("corner-cut", "Önce: bir kenarı 10 cm olan karenin sağ üst köşesinde kenarı 3 cm olan çıkarılacak küçük kare işaretli. Sonra: aynı köşe kare biçiminde oyuk.", "Görselde işaretli küçük kare kesilip çıkarılıyor. Kalan şeklin çevresi, ilk karenin çevresine göre nasıl değişir?", ["6 cm azalır.", "3 cm azalır.", "Değişmez.", "6 cm artar."], "Değişmez.", "Dıştan iki tane 3 cm’lik parça kaybolur. Oyuğun içinde aynı uzunlukta iki yeni kenar oluşur. Çevreden 3 + 3 = 6 cm çıkar, 6 cm geri eklenir: çevre yine 40 cm’dir.")
    }
  };
  function dataVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-data-" + name + ".svg", imageAlt: alt };
  }
  const dataVisuals = {
    kolay: {
      2: dataVisual("clubs", "Grafik, kulübü seçen öğrenci sayısını gösteriyor: Resim 6, Müzik 10, Satranç 8.", "Sütun grafiğine göre en çok seçilen kulüp hangisidir?", ["Resim", "Müzik", "Satranç", "Müzik ile Satranç eşit"], "Müzik", "En yüksek sütun Müzik’e aittir ve sayı ekseninde 10’a ulaşır. Satranç 8, Resim 6 öğrencide kalır."),
      4: dataVisual("pictogram", "Mangala satırında 5, Satranç satırında 3 daire var. Anahtarda bir daire 2 öğrenciyi gösteriyor.", "Nesne grafiğine göre Mangala’yı seçenlerin sayısı Satranç’ı seçenlerden kaç fazladır?", ["2 öğrenci", "4 öğrenci", "6 öğrenci", "8 öğrenci"], "4 öğrenci", "Mangala’nın satırında 5, Satranç’ın satırında 3 daire var. Fark 2 daire. Her daire 2 öğrenciyi gösterdiğinden 2 × 2 = 4 öğrenci fark vardır."),
      6: dataVisual("threshold", "Toplanan kâğıt: 4-A 18 kg, 4-B 20 kg, 4-C 24 kg, 4-D 16 kg.", "En az 20 kg kâğıt toplayan sınıflar teşekkür belgesi alacak. Tabloya göre hangi sınıflar belge alır?", ["Yalnız 4-B", "Yalnız 4-C", "4-A ve 4-C", "4-B ve 4-C"], "4-B ve 4-C", "4-B tam 20 kg, 4-C 24 kg toplamıştır. “En az 20 kg”, 20 kg’ı da kapsar. 4-A ve 4-D 20 kg’ın altında kalır.")
    },
    orta: {
      1: dataVisual("seeds", "Dikey eksende etiketler 0, 4, 8, 12 ve 16. A sütunu 4 ile 8’in, B 8 ile 12’nin, C 12 ile 16’nın tam ortasına kadar yükseliyor.", "Grafikte en çok ve en az tohum çimlenen kaplar arasında kaç tohum fark vardır?", ["2 tohum", "4 tohum", "8 tohum", "10 tohum"], "8 tohum", "Etiketli çizgiler arasında 4 tohum fark var. Bir aralığın ortası, alt etiketten 2 fazladır. A’da 4 + 2 = 6, C’de 12 + 2 = 14 tohum çimlenmiştir. Fark 14 − 6 = 8 tohumdur."),
      3: dataVisual("two-times", "Atölye katılım tablosu, sabah ve öğleden sonra sırasıyla: Seramik 6 ve 9, Baskı 5 ve 8, Maket 9 ve 7 öğrenci.", "Her öğrenci yalnız bir atölyeye katıldı. Tablodaki üç atölyede öğleden sonra, sabaha göre toplam kaç öğrenci fazla vardı?", ["2 öğrenci", "4 öğrenci", "6 öğrenci", "8 öğrenci"], "4 öğrenci", "Sabah sütununu toplarız: 6 + 5 + 9 = 20. Öğleden sonra sütununu toplarız: 9 + 8 + 7 = 24. 24 − 20 = 4 öğrenci fark vardır."),
      6: dataVisual("bottles", "Şişe sayısı grafiğinin dikey ekseni 0’dan 24’e dörder artıyor. Pazartesi sütunu üçüncü, Salı beşinci, Çarşamba ikinci çizgiye ulaşıyor; 0 başlangıç çizgisidir.", "Sütun grafiği tabloya aktarılacak. Pazartesi, Salı ve Çarşamba sütunlarına sırasıyla hangi değerler yazılmalıdır?", ["3, 5, 2", "12, 8, 20", "8, 20, 12", "12, 20, 8"], "12, 20, 8", "Dikey eksende her aralık 4 şişe demektir. İlk sütun 3 × 4 = 12, ikinci 5 × 4 = 20 ve üçüncü 2 × 4 = 8 şişeyi gösterir.")
    }
  };
  function lengthVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-length-" + name + ".svg", imageAlt: alt };
  }
  const lengthVisuals = {
    kolay: {
      1: lengthVisual("ruler", "Kalemin sol ucu cetvelde 0 cm, sağ ucu 7 cm çizgisine denk geliyor.", "Cetveldeki kalem kaç santimetre uzunluğundadır?", ["6 cm", "7 cm", "8 cm", "70 cm"], "7 cm", "Kalem 0’dan başladığı için sağ ucun gösterdiği 7 cm, kalemin uzunluğudur. Çizgileri değil, 0 ile 7 arasındaki yedi birim aralığı sayarız."),
      3: lengthVisual("shift", "Şeridin sol ucu cetvelin 2 cm, sağ ucu 8 cm çizgisine denk geliyor.", "Şerit 0’dan başlamıyor. Uzunluğu kaç santimetredir?", ["8 cm", "10 cm", "6 cm", "7 cm"], "6 cm", "Şeridin uzunluğu iki uç arasındaki uzaklıktır. Sağ uç değeri 8’den sol uç değeri 2’yi çıkarırız: 8 − 2 = 6 cm. 2 ile 8 arasında yedi sayı, ama altı birim aralık vardır."),
      5: lengthVisual("meter", "Bir şerit, uç uca duran 1 m ve 35 cm uzunluğunda iki parçadan oluşuyor.", "Şeridin tamamı kaç santimetredir?", ["36 cm", "105 cm", "135 cm", "350 cm"], "135 cm", "1 m = 100 cm’dir. Parçalar uç uca durduğundan uzunlukları toplarız: 100 + 35 = 135 cm."),
    },
    orta: {
      1: lengthVisual("mm", "K şeridinin uzunluğu 14 cm; L şeridinin uzunluğu 125 mm. İkisinin de sol ucu aynı hizada.", "Uzun olan şerit, diğerinden kaç milimetre daha uzundur?", ["K, 15 mm", "K, 25 mm", "L, 111 mm", "L, 15 mm"], "K, 15 mm", "Ölçüleri aynı birime çevir. 14 cm = 140 mm. K, 125 mm olan L’den uzundur: 140 − 125 = 15 mm."),
      4: lengthVisual("route", "Okuldan kütüphaneye iki rota çizilmiş. Park üzerinden giden yolun bölümleri 650 m ve 550 m. Meydan üzerinden giden yolun bölümleri 400 m ve 750 m.", "Okuldan kütüphaneye tek yönde giderken hangi rota kaç metre daha kısadır?", ["Park üzerinden, 50 m", "Meydan üzerinden, 50 m", "Meydan üzerinden, 250 m", "İki rota eşit."], "Meydan üzerinden, 50 m", "Park rotası 650 + 550 = 1.200 m, meydan rotası 400 + 750 = 1.150 m’dir. 1.200 − 1.150 = 50 m olduğu için meydan üzerinden giden rota kısadır."),
      7: lengthVisual("table", "Bir pencerenin boşluğu 1 m 8 cm. Üç rafın uzunluğu: A 180 cm, B 1.080 mm, C 118 cm.", "Kesmeden ya da ekleme yapmadan pencere boşluğunu tam dolduracak raf hangisidir?", ["A", "B", "C", "Hiçbiri"], "B", "Pencere boşluğu 100 + 8 = 108 cm’dir. B rafı 1.080 mm, yani 108 cm olduğu için tam uyar. A ve C’nin santimetre değerleri 108’den büyüktür."),
    },
    zor: {
      4: lengthVisual("overlap", "İki kurdele düz bir çizgide kısmen üst üste geliyor. A kurdelesi 1 m 20 cm, B kurdelesi 95 cm. Ortak bölüm 25 cm.", "Soldaki uçtan sağdaki uca kadar kurdelelerle örtülen toplam uzunluk kaç santimetredir?", ["190 cm", "215 cm", "240 cm", "165 cm"], "190 cm", "A’nın uzunluğu 120 cm’dir. 120 + 95 = 215 cm toplandığında 25 cm’lik ortak bölüm iki kez sayılmış olur. Ortak bölümü bir kez çıkar: 215 − 25 = 190 cm."),
      8: lengthVisual("steps", "Kırık ölçü bandında 20, 30, 40, 50, 60, 70 ve 80 mm çizgileri etiketli. Küçük çizgi aralıkları 1 mm. A şeridi 24 ile 48 mm arasında, B şeridi 51 ile 79 mm arasında.", "İki şerit ölçü bandından alınarak aralarında boşluk kalmadan uç uca ekleniyor. Birleşen şeridin uzunluğu kaç milimetredir?", ["52 mm", "55 mm", "50 mm", "127 mm"], "52 mm", "Kırık bandın başlangıcı 0 değil, bu yüzden her şeritte uç değerlerinin farkını al. A: 48 − 24 = 24 mm; B: 79 − 51 = 28 mm. Uç uca toplam 24 + 28 = 52 mm’dir."),
    },
  };
  function massVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-mass-" + name + ".svg", imageAlt: alt };
  }
  const massVisuals = {
    kolay: {
      1: massVisual("dial", "Tartının kadranında 0, 200, 400, 600, 800 ve 1.000 g işaretli. İbre 600 g çizgisinde.", "Tartının gösterdiği kütle kaç gramdır?", ["400 g", "600 g", "800 g", "1.000 g"], "600 g", "Kadranda ibrenin ucunu izle. İbre 400 ile 800 arasındaki 600 g çizgisini gösteriyor. Bu nedenle ölçüm 600 gramdır."),
      3: massVisual("balance", "Eş kollu terazi dengede. Solda tek bir kutu, sağda 500 g ve 200 g ağırlıklar var.", "Kutunun kütlesi kaç gramdır?", ["300 g", "500 g", "700 g", "1.000 g"], "700 g", "Terazi dengedeyse iki kefedeki toplam kütle aynıdır. Sağ kefede 500 + 200 = 700 g var. Sol kefedeki kutu da 700 g gelir."),
      5: massVisual("unit", "K paketinde 1 kg, L paketinde 750 g, M paketinde 950 g yazıyor.", "En ağır paket hangisidir?", ["K", "L", "M", "K ve M eşittir."], "K", "1 kg = 1.000 g olduğundan K’yı gram cinsinden 1.000 olarak karşılaştırırız. 1.000, hem 950’den hem de 750’den büyük olduğu için en ağır paket K’dır."),
    },
    orta: {
      1: massVisual("bowl", "Boş kâse tartıda 260 g, aynı kâse meyveyle birlikte 860 g gösteriyor.", "Kâsenin içindeki meyvenin kütlesi kaç gramdır?", ["260 g", "600 g", "860 g", "1.120 g"], "600 g", "860 g değeri kâse ile meyvenin toplamıdır. Yalnız meyveyi bulmak için boş kâsenin kütlesini çıkarırız: 860 − 260 = 600 g."),
      4: massVisual("same", "Bir kefede 1 kg ve 250 g ağırlık, diğer kefede 750 g ve boş bir yer var.", "Teraziyi dengelemek için 750 g bulunan kefeye hangi ağırlık konmalıdır?", ["250 g", "500 g", "750 g", "1.250 g"], "500 g", "İlk kefenin toplamı 1.000 + 250 = 1.250 g’dır. Diğer kefedeki 750 g’ın üzerine 1.250 − 750 = 500 g eklenirse kefeler eşit olur."),
      7: massVisual("stock", "Bir depoda pazartesi başında 7 kg pirinç var. Sabah 1 kg 400 g, öğleden sonra 2 kg 750 g çıkarılıyor.", "Günün sonunda depoda kaç gram pirinç kalır?", ["2.850 g", "3.150 g", "4.150 g", "5.600 g"], "2.850 g", "7 kg = 7.000 g. İki çıkışın toplamı 1.400 + 2.750 = 4.150 g’dır. Kalanı bulmak için 7.000 − 4.150 = 2.850 g hesaplanır."),
    },
    zor: {
      4: massVisual("truck", "Araç yük sınırı 1 ton. Şu an araçta 620 kg yük var. Eklenecek yük için seçenekler: A 380 kg, B 400 kg, C 290 kg, D 420 kg.", "Mevcut yük indirilmeden seçeneklerdeki yüklerden yalnızca biri eklenecek. Sınırı aşmadan taşınabilen en ağır yük hangisidir?", ["A", "B", "C", "D"], "A", "1 ton = 1.000 kg. Araçta 1.000 − 620 = 380 kg yer kalır. A yükü 380 kg ile sınırı tam doldurur. C de sığar ama daha hafiftir; B ve D sınırı aşar."),
      8: massVisual("mix", "Başlangıçta 2 kg un var. Önce 4 küçük torbanın her birine 180 g konuyor. Kalan un, 400 g alan büyük torbalara doldurulacak.", "Kaç büyük torba tamamen dolar ve kaç gram un açıkta kalır?", ["3 torba, 80 g", "4 torba, 80 g", "3 torba, 280 g", "5 torba, 0 g"], "3 torba, 80 g", "Küçük torbalara 4 × 180 = 720 g gider. 2.000 − 720 = 1.280 g kalır. Üç büyük torba 3 × 400 = 1.200 g alır; 80 g artar. Dördüncü torbayı doldurmak için 1.600 g gerekirdi."),
    },
  };
  function liquidVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-liquid-" + name + ".svg", imageAlt: alt };
  }
  const liquidVisuals = {
    kolay: {
      1: liquidVisual("marks", "Ölçekli kapta 200, 300, 400 ve 500 mL işaretli. Her iki etiketli çizgi arasında bir kısa çizgi var. Su düzeyi 300 ile 400’ün tam ortasındaki kısa çizgide.", "Ölçekli kaptaki su kaç mililitredir?", ["250 mL", "300 mL", "350 mL", "400 mL"], "350 mL", "300 ile 400 arasındaki fark 100 mL’dir. Ortadaki çizgiye kadar olan artış bunun yarısı, 50 mL’dir. Su düzeyi 300 + 50 = 350 mL’yi gösterir."),
      3: liquidVisual("cups", "Dört eş ölçü bardağı tam dolu. Her birinde 250 mL yazıyor.", "Dört bardaktaki su kaç litre eder?", ["1 L", "2 L", "4 L", "250 L"], "1 L", "Her bardaktaki 250 mL’yi dört kez toplarız: 4 × 250 = 1.000 mL. 1.000 mL, 1 L’ye eşittir."),
      5: liquidVisual("space", "Sürahinin dolu çizgisi 900 mL. Su düzeyi 600 mL çizgisine kadar geliyor.", "Sürahiyi dolu çizgisine kadar doldurmak için kaç mililitre su eklenmeli?", ["200 mL", "300 mL", "600 mL", "900 mL"], "300 mL", "Dolu çizgisi 900 mL’yi gösteriyor ama şu anda 600 mL var. Eklenecek miktar, bu iki değerin farkıdır: 900 − 600 = 300 mL."),
    },
    orta: {
      1: liquidVisual("compare", "A kabının etiketi 1 L 200 mL, B kabının etiketi 950 mL. İkisi de tam dolu.", "A kabındaki sıvı B kabındakinden kaç mililitre fazladır?", ["50 mL", "150 mL", "250 mL", "350 mL"], "250 mL", "A’daki 1 L 200 mL = 1.200 mL’dir. İki değeri aynı birimde çıkarırız: 1.200 − 950 = 250 mL."),
      4: liquidVisual("transfer", "Bir ölçü kabı aktarım öncesi 800 mL, aktarım sonrası 450 mL gösteriyor. Aktarılan su boş bir kaba gidiyor.", "Aktarımda hiç su dökülmedi. Başta boş olan kapta şimdi kaç mililitre su vardır?", ["250 mL", "350 mL", "450 mL", "1.250 mL"], "350 mL", "İlk kaptaki su 800 mL’den 450 mL’ye düştü. Aradaki 800 − 450 = 350 mL fark, diğer kaba geçen miktardır."),
      7: liquidVisual("width", "Dar K kabında su seviyesi daha yüksek, okunan miktar 400 mL. Geniş L kabında su seviyesi daha alçak, okunan miktar 600 mL.", "Hangi kapta kaç mililitre daha fazla su bulunur?", ["K’de, 200 mL", "L’de, 200 mL", "K’de, 400 mL", "İkisinde de eşit."], "L’de, 200 mL", "Farklı genişlikte kaplarda suyun yüksekliğine değil, ölçeğin gösterdiği miktara bakarız. L’de 600 mL, K’de 400 mL var. 600 − 400 = 200 mL daha fazla su L’dedir."),
    },
    zor: {
      4: liquidVisual("overflow", "A kabında 1 L 250 mL su var. B kabının kapasitesi 1 L, içinde 350 mL su var. Ok A’dan B’ye aktarımı gösteriyor.", "A’daki suyun tamamı B’ye dökülüyor. B dolunca artan su taşarak boş C kabına akıyor. Hiç su kaybolmazsa C’de kaç mililitre birikir?", ["250 mL", "350 mL", "600 mL", "650 mL"], "600 mL", "B’nin boş kısmı 1.000 − 350 = 650 mL’dir. A’dan 1.250 mL gelince 650 mL’si B’ye sığar. Geri kalan 1.250 − 650 = 600 mL, C’ye akar."),
      8: liquidVisual("packs", "Bir aktarım kabı 1 L 750 mL alır. Kullanılabilecek tam dolu şişeler 750 mL ve 500 mL’liktir; her iki türden yeterince vardır.", "Her seçilen şişenin tamamı boşaltılacak. Kabı taşırmadan tam doldurmak için en az kaç şişe ve hangi türler gerekir?", ["2 şişe: iki tane 750 mL", "3 şişe: bir 750 mL ve iki 500 mL", "3 şişe: iki 750 mL ve bir 500 mL", "4 şişe: dört tane 500 mL"], "3 şişe: bir 750 mL ve iki 500 mL", "Hedef 1.750 mL’dir. İki şişenin en büyük toplamı 750 + 750 = 1.500 mL, yani yetmez. 750 + 500 + 500 = 1.750 mL olduğundan üç şişe hem yeterli hem en az sayıdır."),
    },
  };
  function multiplicationVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-multiplication-" + name + ".svg", imageAlt: alt };
  }
  const multiplicationVisuals = {
    kolay: {
      1: multiplicationVisual("array", "Dört yatay sıra var. Her sırada eşit aralıklarla 6 yıldız dizilmiş.", "Yıldız sayısını her yıldızı tek tek saymadan nasıl bulursun?", ["4 + 6 = 10", "4 × 6 = 24", "6 + 6 = 12", "4 × 4 = 16"], "4 × 6 = 24", "Bir sırada 6 yıldız var ve bu sıra dört kez tekrarlanıyor. 6 + 6 + 6 + 6 toplamını 4 × 6 = 24 olarak yazabiliriz."),
      3: multiplicationVisual("jumps", "Sayı doğrusunda 0’dan başlayıp sırasıyla 7, 14, 21 ve 28’e ulaşan dört eş sıçrama var.", "Her sıçramada alınan yol eşittir. Görseldeki toplam ilerlemeyi hangi çarpma gösterir?", ["3 × 7 = 21", "4 × 4 = 16", "5 × 7 = 35", "4 × 7 = 28"], "4 × 7 = 28", "İlk sıçrama 0’dan 7’ye kadar, yani 7 birimdir. Dört sıçrama da 7 birim olduğundan 4 × 7 = 28 birim ilerlenmiştir. Başlangıç noktası bir sıçrama değildir."),
      5: multiplicationVisual("groups", "Üç eş kalem kutusu çizilmiş. Her kutunun etiketinde 12 kalem yazıyor. Kutuların dışında 4 kalem daha var.", "Kutulardakilerle dışarıdakiler birlikte kaç kalem eder?", ["36", "40", "48", "51"], "40", "Üç kutunun içindeki kalem sayısı 3 × 12 = 36’dır. Dışarıdaki 4 kalem kutulara ait değildir. Toplam 36 + 4 = 40 kalem eder."),
    },
    orta: {
      1: multiplicationVisual("split", "Dikdörtgen dizilim 6 sıra yüksekliğinde. Sol bölümde 20 sütun, sağ bölümde 4 sütun var. Her hücre bir kareyi gösteriyor.", "6 × 24 işlemini görseldeki iki bölümü kullanarak doğru hesaplayan ifade hangisidir?", ["6 × 20 + 4 = 124", "6 × 20 + 6 × 4 = 144", "6 + 20 + 4 = 30", "6 × 20 − 6 × 4 = 96"], "6 × 20 + 6 × 4 = 144", "24 sütun 20 ve 4 olarak ayrılmıştır. İki bölümde de 6 sıra var. Solda 120, sağda 24 kare bulunur. 120 + 24 = 144 eder."),
      4: multiplicationVisual("chairs", "Salon planında 7 sıra var. Her sırada sol bölümde 8, sağ bölümde 5 koltuk var. Ortadaki koridorda koltuk yok.", "Salon planında iki bölümde toplam kaç koltuk vardır?", ["56", "61", "85", "91"], "91", "Bir sırada koridor hariç 8 + 5 = 13 koltuk vardır. Yedi sırada 7 × 13 = 91 koltuk eder. İki bölümü ayrı hesaplarsak da 7 × 8 + 7 × 5 = 56 + 35 = 91 buluruz."),
      7: multiplicationVisual("compare", "A planında günlük 18 kutu, 6 gün; B planında günlük 16 kutu, 7 gün yazıyor.", "Her plan çizimde gösterildiği gibi uygulanırsa hangi planda kaç kutu daha çok hazırlanır?", ["A’da, 2 kutu", "A’da, 4 kutu", "B’de, 4 kutu", "B’de, 16 kutu"], "B’de, 4 kutu", "A: 18 × 6 = 108 kutu. B: 16 × 7 = 112 kutu. B günde daha az hazırlasa da bir gün fazla sürer. Sonuçta 112 − 108 = 4 kutu daha çok hazırlanır."),
    },
    zor: {
      4: multiplicationVisual("partial", "24 × 13 alan modelinde sütunlar 20 ve 4, satırlar 10 ve 3 olarak ayrılmış. Sol üst 200, sağ üst 40, sol alt boş, sağ alt 12.", "Boş hücredeki ara çarpım ve tüm modelin toplamı sırasıyla hangisidir?", ["60 ve 312", "30 ve 282", "60 ve 272", "12 ve 264"], "60 ve 312", "Boş hücre 3 sıra ve 20 sütundan oluşur: 3 × 20 = 60. Dört bölgenin toplamı 200 + 40 + 60 + 12 = 312’dir. Sağ üstteki 40’ı atlamak, dört parçadan birini saymamak olur."),
      8: multiplicationVisual("nested", "Çizimde iki palet var. A paletinde her sırada 8 kutu olacak şekilde 4 sıra ve kutu başına 15 kalem yazıyor. B paletinde her sırada 6 kutu olacak şekilde 5 sıra ve kutu başına 18 kalem yazıyor.", "Kutuların hepsi dolu. Hangi paletteki kalem sayısı daha fazladır ve fark kaçtır?", ["A’da, 2 kalem", "A’da, 60 kalem", "B’de, 3 kalem", "B’de, 60 kalem"], "B’de, 60 kalem", "Önce kutu sayılarını hesapla: A’da 4 × 8 = 32, B’de 5 × 6 = 30. Sonra kutu başına miktarla çarp: A’da 32 × 15 = 480, B’de 30 × 18 = 540. B’de 540 − 480 = 60 kalem daha vardır."),
    },
  };
  function divisionVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-division-" + name + ".svg", imageAlt: alt };
  }
  const divisionVisuals = {
    kolay: {
      1: divisionVisual("share", "Solda 20 boncuk, sağda dört boş kutu var.", "Tüm boncuklar kutulara eşit paylaştırılırsa bir kutuda kaç boncuk olur?", ["4", "5", "6", "16"], "5", "20 boncuğu 4 kutuya paylaştırıyoruz. 20 ÷ 4 = 5. Kontrol için 4 × 5 = 20: her kutuya 5 boncuk koyunca hiç boncuk artmaz."),
      3: divisionVisual("group", "Bir tepside 26 kurabiye var. Yandaki örnek kutuda 6 kurabiye bulunuyor.", "Her kutuya 6 kurabiye konursa kaç kutu tam dolar ve kaç kurabiye artar?", ["4 kutu, 2 kurabiye", "4 kutu, 6 kurabiye", "5 kutu, 0 kurabiye", "6 kutu, 2 kurabiye"], "4 kutu, 2 kurabiye", "Dört kutuya 4 × 6 = 24 kurabiye sığar. 26 − 24 = 2 kurabiye artar. İki kurabiye beşinci kutuyu tam dolduramaz."),
      5: divisionVisual("jumps", "Sayı doğrusunda 30’dan 0’a altışar geriye gidiliyor. Oklar 30, 24, 18, 12, 6 ve 0 çizgilerini birleştiriyor.", "Bu çizime göre 30’un içinde kaç tane 6 vardır?", ["4", "5", "6", "24"], "5", "Her ok 6 birimlik bir grup çıkarmayı gösterir. Dizi 30 → 24 → 18 → 12 → 6 → 0 biçimindedir. Beş ok var, yani 30 ÷ 6 = 5."),
    },
    orta: {
      1: divisionVisual("parts", "Toplam 96 nesne, 80 ve 16 nesneden oluşan iki kutuda gösteriliyor. Her iki kutudan alınan nesneler aynı dört öğrenciye eşit paylaştırılacak.", "Her öğrenci iki kutudan da payını alırsa bir öğrencinin toplam payı kaçtır?", ["20", "24", "36", "40"], "24", "80 nesnenin dörtte biri 80 ÷ 4 = 20’dir. 16 nesnenin dörtte biri 16 ÷ 4 = 4’tür. Her öğrenci iki payı da alır: 20 + 4 = 24."),
      4: divisionVisual("equation", "Şema, 75 boncuğun 9 eş poşete konacağını gösteriyor. Poşet başına miktar boş bırakılmış, artan boncuk sayısı 3 olarak yazılmış.", "Bir poşete kaç boncuk konmuştur?", ["3", "7", "8", "9"], "8", "Önce pakete girmeyen 3 boncuğu çıkar: 75 − 3 = 72. Ardından 72 boncuğu 9 poşete böl: 72 ÷ 9 = 8. Kontrol: 9 × 8 + 3 = 75."),
      7: divisionVisual("stacks", "Üç kitap kolisi var. A’da 41, B’de 33, C’de 26 kitap var. Bir rafa en fazla 12 kitap sığıyor.", "Koliler birlikte açılıyor. Bütün kitapları yerleştirmek için en az kaç raf gerekir?", ["7", "8", "9", "10"], "9", "Önce kitapları topla: 41 + 33 + 26 = 100. 100 ÷ 12 = 8 kalan 4. Sekiz raf dolunca kalan dört kitap için bir raf daha gerekir: 9 raf."),
    },
    zor: {
      4: divisionVisual("cards", "Paketleme planları: A’da 146 kart, her pakette 12 kart; B’de 134 kart, her pakette 10 kart.", "Her plan kendi kartlarıyla uygulanıyor ve eksik dolan paket sayılmıyor. Hangi planda kaç tane daha fazla tam paket hazırlanır?", ["A’da, 1 paket", "B’de, 1 paket", "B’de, 2 paket", "Tam paket sayıları eşittir."], "B’de, 1 paket", "A’da 146 ÷ 12 = 12 kalan 2; B’de 134 ÷ 10 = 13 kalan 4. Yalnız tam paketler sayılır. B’de kart sayısı daha az olsa da paket kapasitesi daha küçük olduğu için 13 − 12 = 1 paket fazla çıkar."),
      5: divisionVisual("fits", "Okul panosunda A sınıfı 29, B sınıfı 27, C sınıfı 35 öğrenci. Etkinlik kuralı: Her takımda 8 öğrenci.", "Önce her sınıf kendi içinde tam takımlar kuruyor. Sonra takımsız öğrenciler bir araya gelip olabildiğince çok yeni tam takım kuruyor. İlk takımlara ek kaç takım kurulur ve kaç öğrenci artar?", ["1 takım, 3 öğrenci", "2 takım, 0 öğrenci", "1 takım, 5 öğrenci", "3 takım, 3 öğrenci"], "1 takım, 3 öğrenci", "A’dan 29 − 24 = 5, B’den 27 − 24 = 3, C’den 35 − 32 = 3 öğrenci artar. Toplam 5 + 3 + 3 = 11 öğrenci var. 11 ÷ 8 = 1 kalan 3 olduğu için bir ek takım kurulur, üç öğrenci artar."),
    },
  };
  function additionVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-addition-" + name + ".svg", imageAlt: alt };
  }
  const additionVisuals = {
    kolay: {
      1: additionVisual("blocks", "A’da bir yüzlük, dört onluk ve üç birlik var. B’de iki yüzlük, iki onluk ve beş birlik var.", "İki modeldeki bloklar bir araya getirildiğinde hangi sayı oluşur?", ["268", "358", "368", "386"], "368", "Yüzlükler 1 + 2 = 3, onluklar 4 + 2 = 6, birlikler 3 + 5 = 8 olur. 300 + 60 + 8 = 368."),
      3: additionVisual("bridge", "Sayı doğrusu 398’den başlıyor. İlk ok +2 ile 400’e, ikinci ok +45 ile soru işaretine gidiyor.", "Bir öğrenci 398’e 47 eklerken görseldeki gibi iki sıçrama yapıyor. Son durak hangi sayıdır?", ["443", "445", "447", "455"], "445", "47’yi 2 ve 45 olarak ayır. İlk 2, 398’i 400’e tamamlar. Kalan 45’i ekleyince 400 + 45 = 445 olur."),
      5: additionVisual("books", "Kitap panosunda sabah bağışlanan 245, öğleden sonra bağışlanan 178 kitap gösteriliyor.", "Gün boyunca toplam kaç kitap bağışlanmıştır?", ["313", "413", "423", "433"], "423", "245’e 178’i parçalayarak ekle: 245 + 100 = 345, 345 + 70 = 415, 415 + 8 = 423. İki zaman dilimi birlikte 423 kitaptır."),
    },
    orta: {
      1: additionVisual("carry", "Basamak tablosunda 1.387 ve 645 alt alta yazılı. Birlikler sütununda 7 ve 5, onlar sütununda 8 ve 4 bulunuyor.", "Birliklerden gelen elde de eklenirse onlar sütununa hangi rakam yazılır ve yüzler sütununa kaç yüzlük aktarılır?", ["2 yazılır, 1 yüzlük aktarılır.", "3 yazılır, 1 yüzlük aktarılır.", "3 yazılır, hiç yüzlük aktarılmaz.", "1 yazılır, 3 yüzlük aktarılır."], "3 yazılır, 1 yüzlük aktarılır.", "7 + 5 = 12 birlik, yani 1 onluk ve 2 birlik. Bu 1 onluk, 8 ve 4 onluğa eklenir: 8 + 4 + 1 = 13 onluk. 13 onluk, 1 yüzlük ve 3 onluktur."),
      4: additionVisual("compensate", "İki toplama kartında 298 ve 547 var. Ok, 547’den 298’e 2 aktarıldığını gösteriyor.", "Toplam değişmeden kartlardaki yeni işlem hangisi olur?", ["300 + 547", "300 + 545", "296 + 545", "298 + 549"], "300 + 545", "298’e 2 ekleyince 300 olur. Aynı 2, 547’den alındığından 547 − 2 = 545 olur. İki sayının toplamı değişmez: 300 + 545 = 845."),
      7: additionVisual("target", "Bir panoda iki sınıf 978 ve 985 puan, hedef ise 2.000 puan olarak yazılı.", "Puanlar en yakın yüzlüğe yuvarlanınca tahmin hedefe eşit çıkıyor. Tam toplama göre hedefe ulaşılmış mıdır?", ["Evet, tam 2.000 puan var.", "Hayır, 37 puan eksik.", "Hayır, 73 puan eksik.", "Evet, 37 puan fazla."], "Hayır, 37 puan eksik.", "978 ve 985 en yakın yüzlüğe yuvarlanınca 1.000 ve 1.000 olur. Ama tam toplam 978 + 985 = 1.963’tür. 2.000 − 1.963 = 37 puan eksik. Tahmin, tam toplamın yerine geçmez."),
    },
    zor: {
      1: additionVisual("libraries", "Bir kütüphanenin A salonunda 1.250 kitap, B salonunda A’dan 225 fazla kitap, C salonunda B’den 95 eksik kitap var.", "A, B ve C salonlarındaki kitapların toplamı kaçtır?", ["3.880", "4.010", "4.105", "4.200"], "4.105", "A’da 1.250 kitap var. B: 1.250 + 225 = 1.475. C: 1.475 − 95 = 1.380. Üç salonu topla: 1.250 + 1.475 + 1.380 = 4.105."),
      4: additionVisual("mistake", "Basamak tablosunda 4.687 ile 2.758 toplanmış. Öğrenci 7.345 yazmış. Alt satırda birler 5, onlar 4, yüzler 3, binler 7.", "Bu toplamadaki hata hangi elde unutulduğunda oluşur?", ["Birlerden onlara aktarılan 1 onluk", "Onlardan yüzlere aktarılan 1 yüzlük", "Yüzlerden binlere aktarılan 1 binlik", "Birlerden yüzlere aktarılan 1 yüzlük"], "Onlardan yüzlere aktarılan 1 yüzlük", "7 + 8 = 15: 5 yazılır, 1 onluk aktarılır. 8 + 5 + 1 = 14: 4 yazılır, 1 yüzlük aktarılmalıdır. 6 + 7 + 1 = 14 olması gerekirken öğrenci burada 13 bulmuştur. Bu nedenle 7.345 yazmıştır; doğru sonuç 7.445’tir."),
    },
  };
  function subtractionVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-subtraction-" + name + ".svg", imageAlt: alt };
  }
  const subtractionVisuals = {
    kolay: {
      1: subtractionVisual("bars", "İki karşılaştırma çubuğu aynı yerden başlıyor. A 680, B 520. A’nın B’yi geçen bölümü soru işaretiyle gösterilmiş.", "A rafında B rafından kaç kitap daha fazladır?", ["160", "140", "200", "1.200"], "160", "Çubukların ortak kısmı 520 kitaptır. Önce 680 − 500 = 180, sonra 180 − 20 = 160. A rafında 160 kitap daha vardır."),
      3: subtractionVisual("jumps", "Sayı doğrusu 640’tan sola doğru iki sıçrama gösteriyor. İlk sıçrama −100 ile 540’a, ikincisi −30 ile soru işaretine gidiyor.", "Bir öğrenci 640’tan 130 çıkarırken görseldeki yolu izliyor. Hangi sayıda durur?", ["510", "530", "570", "610"], "510", "130 = 100 + 30. İlk sıçrama 640 − 100 = 540’tır. İkinci sıçrama 540 − 30 = 510’dur. Çıkarma yönü sola doğrudur."),
      5: subtractionVisual("shelf", "Oyun dolabında başlangıçta 420 kutu var. Etkinlik için 150 kutu alınmış.", "Etkinlik için alınanlardan sonra dolapta kaç kutu kalır?", ["270", "280", "370", "570"], "270", "420’den önce 100 çıkar: 320 kalır. Sonra 50 çıkar: 320 − 50 = 270. 270 + 150 = 420 olduğundan sonucu kontrol edebilirsin."),
    },
    orta: {
      1: subtractionVisual("zero", "Basamak tablosunda Binler, Yüzler, Onlar, Birler sırasıyla üst satırda 2, 0, 0, 4 ve alt satırda boş, 5, 8, 6 yazılı.", "Bu çıkarma işleminde birler sütununda 14 − 6 yapılır. Bu adımdan hemen önce onlar sütununda kaç onluk kalır?", ["9", "0", "8", "10"], "9", "1 binlik, 10 yüzlüğe çevrilir. Bunlardan 1 yüzlük 10 onluğa çevrilir. Onluklardan 1’i birler sütununa 10 birlik olarak verilir; bu yüzden 10 − 1 = 9 onluk kalır."),
      4: subtractionVisual("change", "Ödeme fişinde fiyat 385 TL ve verilen para 500 TL. Sayı doğrusunda 385’ten 400’e ve 400’den 500’e oklar var.", "Sayı doğrusunda ileri sayarak para üstünü bul. Kaç lira geri alınır?", ["115 TL", "105 TL", "125 TL", "215 TL"], "115 TL", "385’ten 400’e ulaşmak için 15 TL, 400’den 500’e ulaşmak için 100 TL eklenir. Aradaki fark 15 + 100 = 115 TL’dir."),
      7: subtractionVisual("difference", "Başlangıç kartında 725 − 398, yeni kartta 727 − 400 yazıyor. Her iki sayı da 2 artırılmış.", "İki işlem karşılaştırıldığında hangisi doğrudur?", ["Fark aynı kalır.", "Fark 2 artar.", "Fark 2 azalır.", "Fark 4 azalır."], "Fark aynı kalır.", "Eksilene 2 eklemek farkı 2 artırır. Çıkana da 2 eklemek farkı 2 azaltır. Etkiler birbirini götürür: 727 − 400 = 327 ve 725 − 398 de 327’dir."),
    },
    zor: {
      6: subtractionVisual("visitors", "Ziyaretçi tablosunda A sergisi cumartesi 1.240, pazar 985; B sergisi cumartesi 1.105, pazar 1.190.", "İki günün toplamında hangi sergiyi kaç kişi daha fazla ziyaret etti?", ["B sergisini 70 kişi", "A sergisini 135 kişi", "B sergisini 205 kişi", "A sergisini 70 kişi"], "B sergisini 70 kişi", "A’nın toplamı 1.240 + 985 = 2.225; B’nin toplamı 1.105 + 1.190 = 2.295. 2.295 − 2.225 = 70, yani iki günde B’ye 70 kişi daha fazla geldi."),
      9: subtractionVisual("mistake", "Sütunlarda 4.302 − 1.875 yazıyor. Öğrenci sonuç satırına 2.527 yazmış.", "Öğrenci birler ve onlar basamağını doğru hesapladı. Hangi adımı unutmuş olabilir?", ["Onlara verdiği 1 yüzlüğü yüzlerden düşmeyi", "Birliğe verdiği 1 onluğu onlardan düşmeyi", "Yüzlere verdiği 1 binliği binlerden düşmeyi", "Yüzler sütununda 8’den 2’yi çıkarmayı"], "Onlara verdiği 1 yüzlüğü yüzlerden düşmeyi", "Birler 12 − 5 = 7, onlar 9 − 7 = 2. Yüzler, onlara bir yüzlük verdikten sonra 2 kalır. Binlerden 10 yüzlük alınca 12 − 8 = 4 olur. Öğrenci yüzleri 3 bırakıp 13 − 8 = 5 yazmış. Doğru fark 2.427’dir."),
    },
  };
  function naturalVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g4-natural-" + name + ".svg", imageAlt: alt };
  }
  const naturalVisuals = {
    kolay: {
      1: naturalVisual("place", "Basamak tablosunda on binler 4, binler 7, yüzler 2, onlar 7 ve birler 5. Soldaki 7 çerçeveli.", "Çerçeve içindeki 7’nin basamak değeri kaçtır?", ["7.000", "70", "700", "7"], "7.000", "Soldaki 7 binler sütunundadır. Her binlik 1.000 eder; 7 × 1.000 = 7.000. Diğer 7 onlar basamağında olduğu için değeri 70’tir."),
      2: naturalVisual("compose", "Sayı panosunda 4 on binlik, 3 binlik, 0 yüzlük, 6 onluk ve 2 birlik var.", "Panodaki gruplardan oluşan sayı hangisidir?", ["43.062", "43.602", "40.362", "4.362"], "43.062", "4 on binlik 40.000, 3 binlik 3.000, 6 onluk 60, 2 birlik 2 eder. Yüzlük olmadığı için yüzler basamağına 0 yazılır. 40.000 + 3.000 + 60 + 2 = 43.062."),
      4: naturalVisual("compare", "Sergi sayaçlarında A 35.294, B 35.429, C 34.992 ziyaretçi gösteriyor.", "En çok ziyaretçisi olan sergi hangisidir?", ["B sergisi", "A sergisi", "C sergisi", "A ve B eşit"], "B sergisi", "C’nin binler bölüğü 34, diğer ikisinin 35’tir; C daha küçüktür. A ve B’nin binler bölükleri aynı. Yüzlerde B’nin 4’ü A’nın 2’sinden büyük; bu yüzden B öndedir."),
      5: naturalVisual("hundred", "Sayı doğrusunda 2.300 ile 2.400 uçlarda, 2.350 ortada. P noktası 2.350’nin tam üstünde.", "P noktasındaki sayı en yakın yüzlüğe yuvarlandığında hangi sayı olur?", ["2.400", "2.300", "2.350", "2.500"], "2.400", "2.350, iki yüzlüğe de 50 uzaklıktadır. Tam ortadaysa yuvarlama kuralına göre üst yüzlük seçilir. Dolayısıyla sonuç 2.400’dür."),
      7: naturalVisual("pattern", "Pano 1: 12.000, Pano 2: 12.250, Pano 3: boş, Pano 4: 12.750.", "Sayılar her panoda aynı miktarda artıyor. Pano 3’e hangi sayı yazılmalıdır?", ["12.500", "12.350", "12.450", "13.000"], "12.500", "12.250 − 12.000 = 250. Her adımda 250 eklenir. Pano 3: 12.250 + 250 = 12.500. Bir 250 daha eklenirse Pano 4’teki 12.750 bulunur."),
      9: naturalVisual("cards", "Kartlarda 0, 4, 1, 7 ve 2 yazıyor. Altında beş boş kutu var.", "Kartları birer kez kullan. Yazdığın sayı 20.000’den büyük olacak. Buna göre yazabileceğin en küçük sayı hangisidir?", ["20.147", "21.047", "20.174", "10.247"], "20.147", "20.000’i geçmek için ilk kart en az 2 olmalı. Kalan kartları küçükten büyüğe 0, 1, 4, 7 diz. 20.147, 20.000’den büyük ve bu koşulu sağlayan en küçük sayıdır."),
    },
    orta: {
      4: naturalVisual("thousand", "A: 158.000, B: 158.500 ve C: 159.000 işaretli. 158.476’yı gösteren ok, A ile B arasında ve B’nin hemen solunda.", "Okun gösterdiği sayı en yakın binliğe yuvarlandığında hangi sayı olur?", ["158.000", "159.000", "158.500", "158.400"], "158.000", "Binliklerin ortası 158.500’dür. 158.476 ortanın solunda kaldığı için 158.000’e yakındır: alt binliğe uzaklığı 476, üst binliğe uzaklığı 524’tür."),
    },
    zor: {
      10: naturalVisual("counter", "Sayaç çizelgesinde ilk değer kapalı. Oklar sırasıyla +1 ve +100 artışı gösteriyor. Son değer 268.100.", "Sayaçta görülen ilk sayının binler ve yüzler basamak değerlerinin toplamı kaçtır?", ["7.900", "8.000", "8.900", "7.000"], "7.900", "Çizelgeyi sondan oku: 268.100 − 100 = 268.000, sonra 268.000 − 1 = 267.999. Bu sayının binler basamağı 7, yüzler basamağı 9’dur. 7.000 + 900 = 7.900."),
    },
  };
  function math(topic,difficulty){if(topic==="dogal-sayilar"&&difficulty==="orta")return naturalNumbersMedium.map((row,i)=>naturalVisuals.orta[i+1]||row);if(topic==="cevre-olcme"&&difficulty==="zor")return perimeterHard.map((row,i)=>perimeterVisuals.zor[i+1]||row);const k={kolay:1,orta:2,zor:3}[difficulty], out=[];for(let i=1;i<=10;i++){
    if(topic==="dogal-sayilar"&&naturalVisuals[difficulty]?.[i]){out.push(naturalVisuals[difficulty][i]);}
    else if(topic==="dogal-sayilar"){const n=12000+k*7000+i*431, ans=Math.floor(n/100)%10*100;out.push(numQ(n+" sayısının yüzler basamağındaki rakamın basamak değeri kaçtır?",ans,100,"Yüzler basamağındaki rakam 100 ile çarpılır."));}
    else if(topic==="toplama"&&additionVisuals[difficulty]?.[i]){out.push(additionVisuals[difficulty][i]);}
    else if(topic==="toplama"){const a=1200*k+i*137,b=600*k+i*83;out.push(numQ(a+" + "+b+" işleminin sonucu kaçtır?",a+b,10,"Toplananlar basamaklarına göre toplanır."));}
    else if(topic==="cikarma"&&subtractionVisuals[difficulty]?.[i]){out.push(subtractionVisuals[difficulty][i]);}
    else if(topic==="cikarma"){const b=350*k+i*47,a=b+900*k+i*61;out.push(numQ(a+" − "+b+" işleminin sonucu kaçtır?",a-b,10,"Eksilen sayıdan çıkan sayı çıkarılır."));}
    else if(topic==="carpma"&&multiplicationVisuals[difficulty]?.[i]){out.push(multiplicationVisuals[difficulty][i]);}
    else if(topic==="carpma"){const a=12*k+i,b=3+k+(i%4);out.push(numQ(a+" × "+b+" işleminin sonucu kaçtır?",a*b,b,"Çarpma, eşit grupların toplamını kısa yoldan bulur."));}
    else if(topic==="bolme"&&divisionVisuals[difficulty]?.[i]){out.push(divisionVisuals[difficulty][i]);}
    else if(topic==="bolme"){const b=2+k+(i%4),ans=8*k+i,a=b*ans;out.push(numQ(a+" ÷ "+b+" işleminin sonucu kaçtır?",ans,1,"Bölüm "+ans+"dir; çünkü "+ans+" × "+b+" = "+a+"."));}
    else if(topic==="kesirler"&&fractionVisuals[difficulty]?.[i]){out.push(fractionVisuals[difficulty][i]);}
    else if(topic==="kesirler"){const den=4+(i%3),whole=den*(3*k+i),pay=1+(i%(den-1)),ans=whole/den*pay;out.push(numQ(whole+" sayısının "+pay+"/"+den+"'ü kaçtır?",ans,whole/den,"Önce sayı paydaya bölünür, sonra pay ile çarpılır."));}
    else if(topic==="uzunluk-olcme"&&lengthVisuals[difficulty]?.[i]){out.push(lengthVisuals[difficulty][i]);}
    else if(topic==="uzunluk-olcme"){const m=3*k+i,cm=25*(i%4);out.push(numQ(m+" m "+cm+" cm kaç santimetredir?",m*100+cm,25,"1 metre 100 santimetredir."));}
    else if(topic==="cevre-olcme"&&perimeterVisuals[difficulty]?.[i]){out.push(perimeterVisuals[difficulty][i]);}
    else if(topic==="cevre-olcme"){const a=4*k+i,b=3*k+(i%5)+1;out.push(numQ("Kenarları "+a+" cm ve "+b+" cm olan dikdörtgenin çevresi kaç santimetredir?",2*(a+b),2,"Dikdörtgenin çevresi 2 × (uzun kenar + kısa kenar)dır."));}
    else if(topic==="alan-olcme"&&areaVisuals[difficulty]?.[i]){out.push(areaVisuals[difficulty][i]);}
    else if(topic==="alan-olcme"&&difficulty==="zor"&&i>=5){out.push(areaHardTail[i-5]);}
    else if(topic==="alan-olcme"){const a=3*k+i,b=2+k+(i%4);out.push(numQ("Kenarları "+a+" birim ve "+b+" birim olan dikdörtgen kaç birimkaredir?",a*b,b,"Alan, iki kenar uzunluğunun çarpımıdır."));}
    else if(topic==="tartma"&&massVisuals[difficulty]?.[i]){out.push(massVisuals[difficulty][i]);}
    else if(topic==="tartma"){const kg=2*k+i,g=250*(i%4);out.push(numQ(kg+" kg "+g+" g kaç gramdır?",kg*1000+g,250,"1 kilogram 1000 gramdır."));}
    else if(topic==="sivi-olcme"&&liquidVisuals[difficulty]?.[i]){out.push(liquidVisuals[difficulty][i]);}
    else if(topic==="sivi-olcme"){const l=2*k+i,ml=250*(i%4);out.push(numQ(l+" L "+ml+" mL kaç mililitredir?",l*1000+ml,250,"1 litre 1000 mililitredir."));}
    else if(topic==="veri"&&dataVisuals[difficulty]?.[i]){out.push(dataVisuals[difficulty][i]);}
    else if(topic==="veri"){const a=5*k+i,b=7*k+2*i,c=4*k+3*i;out.push(numQ("Bir tabloda pazartesi "+a+", salı "+b+", çarşamba "+c+" kitap okunmuştur. Toplam kaç kitap okunmuştur?",a+b+c,2,"Üç güne ait veriler toplanır."));}
    else if(topic==="geometrik-cisimler"){out.push(geometry[difficulty][i-1]);}
  }return out;}
  Object.keys(mathNames).forEach(topic=>levels.forEach(d=>add("matematik","Matematik",topic,mathNames[topic],d,math(topic,d))));
  // İki soruda noktalama kuralını ve değerlendirilecek cümleyi açıkça belirt.
  // TDK: https://tdk.gov.tr/icerik/yazim-kurallari/noktalama-isaretleri-aciklamalar/
  const punctuationEasy = tests.find(test => test.slug === "4-sinif-turkce-noktalama-isaretleri-kolay-test-1");
  Object.assign(punctuationEasy.questions[6], {
    question: "Aşağıdaki bilgi ve örnek eşleştirmelerinden hangisi doğrudur?",
    choices: [
      "Soru cümlesinin sonuna nokta konur. — Bugün bize gelir misin.",
      "Bildirme cümlesinin sonuna soru işareti konur. — Yarın kütüphaneye gideceğiz?",
      "Soru cümlesinin sonuna virgül konur. — Hangi kitabı seçtin,",
      "Soru cümlesinin sonuna soru işareti konur. — Bugün bize gelir misin?"
    ],
    correctAnswer: 3,
    explanation: "‘Bugün bize gelir misin?’ soru bildiren bir cümledir. Soru bildiren cümlelerin sonuna soru işareti konur."
  });
  const punctuationMedium = tests.find(test => test.slug === "4-sinif-turkce-noktalama-isaretleri-orta-test-1");
  Object.assign(punctuationMedium.questions[7], {
    question: "I. Yarın bizimle gelir misin?\nII. Eyvah, otobüsü kaçırdık!\nBu cümlelerin sonundaki noktalama işaretleri için hangisi doğrudur?",
    choices: [
      "I. cümledeki yanlış, II. cümledeki doğrudur.",
      "I. cümledeki doğru, II. cümledeki yanlıştır.",
      "İki cümledeki işaret de yanlıştır.",
      "İki cümledeki işaret de doğrudur."
    ],
    correctAnswer: 3,
    explanation: "I. cümle soru bildirdiği için soru işareti, II. cümle üzüntü bildirdiği için ünlem işaretiyle bitmiştir. İkisi de doğrudur."
  });
  // The question refers to a table; supply the actual values and a worked sum.
  const dataEasy = tests.find(test => test.slug === '4-sinif-matematik-veri-kolay-test-1');
  Object.assign(dataEasy.questions[0], {
    question:'Tabloda bir öğrencinin okuduğu kitap sayıları gösteriliyor. Öğrenci üç günde toplam kaç kitap okumuştur?',
    explanation:'Üç günün kitap sayıları toplanır: 6 + 9 + 7 = 22 kitap.',
    visual:{type:'dailyBookTable',title:'Okunan kitaplar',data:{rows:[{day:'Pazartesi',value:6},{day:'Salı',value:9},{day:'Çarşamba',value:7}]}},
    imageAlt:'Okunan kitap sayıları: Pazartesi 6, salı 9, çarşamba 7.'
  });
  window.TESTCOZ_TESTS=(window.TESTCOZ_TESTS||[]).concat(tests);
})();
