/* 3. sınıf Hayat Bilgisi testleri — Türkiye Yüzyılı Maarif Modeli konu kapsamı. */
(function () {
  const difficulties = ["kolay", "orta", "zor"];

  function visual(title, data) {
    return { type: "cards", title: title, data: data };
  }

  function q(question, choices, correct, explanation, picture) {
    const correctAnswer = choices.indexOf(correct);
    if (correctAnswer < 0) throw new Error("Doğru cevap seçeneklerde yok: " + question);
    return { question: question, choices: choices, correctAnswer: correctAnswer, explanation: explanation, image: null, visual: picture || null };
  }

  const themes = {
    "ben-ve-okulum": {
      name: "Ben ve Okulum", hero: "Eylül", place: "sınıf", focus: "okul yaşamına etkin ve sorumlu katılmak",
      action: "grup çalışmasında görevleri arkadaşlarıyla adil biçimde paylaştı", wrong: "bütün kararları tek başına vermek",
      reason: "her öğrencinin çalışmaya katkı sunabilmesi", result: "grup görevini zamanında ve uyum içinde tamamladı",
      responsibility: "sınıf başkanlığı seçiminde kurallara uygun oy kullanmak", helper: "öğretmen veya okul rehberlik görevlisi",
      resource: "okul krokisi ve duyuru panosu", rule: "farklı görüşleri söz kesmeden dinlemek",
      sequence: ["Yapılacak görevi birlikte belirlemek", "Görevleri yeteneklere göre paylaşmak", "Çalışmayı kontrol edip sunmak"],
      problem: "Grup çalışmasında iki öğrenci aynı görevi istiyor", solution: "öğrencileri dinleyip görevleri adil biçimde yeniden paylaşmak",
      inference: "Eylül iş birliğine önem veren adaletli bir öğrencidir", title: "Birlikte Başaran Sınıf"
    },
    "sagligim-ve-guvenligim": {
      name: "Sağlığım ve Güvenliğim", hero: "Bora", place: "okul ve ev", focus: "sağlıklı seçimler yapıp risklerden korunmak",
      action: "beslenme çantasına farklı besin gruplarından yiyecekler koydu", wrong: "ilaçları yetişkine sormadan kullanmak",
      reason: "bedenin ihtiyaç duyduğu besinleri dengeli biçimde almak", result: "gün boyunca daha zinde ve dikkatli kaldı",
      responsibility: "acil durumda adresini ve güvenilir kişileri bilmek", helper: "güvendiği yetişkin ve gerektiğinde 112",
      resource: "acil durum bilgi kartı", rule: "trafikte yaya geçidi ve ışıkları kullanmak",
      sequence: ["Tehlikeyi fark edip sakin kalmak", "Güvenli bir yere geçmek", "Uygun kişiden veya kurumdan yardım istemek"],
      problem: "Bisiklet yoluna çıkmadan önce kaskının bağı gevşek görünüyor", solution: "yola çıkmadan kaskı uygun biçimde düzeltmek",
      inference: "Bora sağlığını korurken olası riskleri de düşünür", title: "Sağlıklı ve Güvenli Seçimler"
    },
    "ailem-ve-toplum": {
      name: "Ailem ve Toplum", hero: "İpek", place: "aile ve mahalle", focus: "ailede ve toplumda dayanışma göstermek",
      action: "aile toplantısında herkesin görüşünü dinleyerek görev çizelgesi hazırladı", wrong: "ortak sorumlulukları sürekli başkasına bırakmak",
      reason: "işlerin adil paylaşılması ve herkesin dinlenmesi", result: "ev işleri düzenli yürüdü ve aile bireyleri birbirine zaman ayırdı",
      responsibility: "yaşına uygun ev görevini zamanında yerine getirmek", helper: "aile büyüğü veya mahalledeki yetkili",
      resource: "aile görev çizelgesi ve mahalle duyuruları", rule: "ortak alanlarda başkalarının haklarına saygı göstermek",
      sequence: ["İhtiyacı veya sorunu belirlemek", "Yapılacakları birlikte planlamak", "Görevleri tamamlayıp sonucu değerlendirmek"],
      problem: "Mahalle parkındaki banklardan biri zarar görmüş", solution: "zarar vermeden durumu bir yetişkine ve ilgili görevliye bildirmek",
      inference: "İpek ailesi ve çevresi için sorumluluk alan duyarlı bir çocuktur", title: "Paylaşınca Kolaylaşan İşler"
    },
    "yasadigim-yer-ve-ulkem": {
      name: "Yaşadığım Yer ve Ülkem", hero: "Deniz", place: "yaşadığı ilçe", focus: "yakın çevresini ve ülkesinin ortak değerlerini tanımak",
      action: "ilçedeki tarihî yapıları ve kamu kurumlarını kroki üzerinde işaretledi", wrong: "tarihî bir eserin üzerine yazı yazmak",
      reason: "yaşadığı yerin geçmişini ve sunduğu hizmetleri öğrenmek", result: "çevresini tanıtan anlaşılır bir gezi rotası hazırladı",
      responsibility: "millî günlerde ortak değerlere saygılı davranmak", helper: "belediye, müze veya danışma görevlisi",
      resource: "Türkiye haritası, kroki ve yön levhaları", rule: "kültürel ve tarihî alanları korumak",
      sequence: ["Gidilecek yerleri haritada belirlemek", "Uygun ve güvenli rotayı çizmek", "Rotadaki önemli yerleri tanıtmak"],
      problem: "Şehre yeni gelen bir aile hastanenin yerini bulamıyor", solution: "bildiği doğru yönü tarif edip gerekirse bir görevliye yönlendirmek",
      inference: "Deniz yaşadığı çevreyi tanıyan ve ortak mirası koruyan bir çocuktur", title: "Haritadaki Evimiz Türkiye"
    },
    "doga-ve-cevre": {
      name: "Doğa ve Çevre", hero: "Toprak", place: "okul bahçesi ve park", focus: "doğal kaynakları bilinçli kullanıp çevreyi korumak",
      action: "sınıfın atıklarını türlerine göre ayıran kutular hazırladı", wrong: "kullanılabilir kâğıtları çöpe atmak",
      reason: "atıkların yeniden değerlendirilmesi ve kaynakların korunması", result: "sınıfta çöpe giden atık miktarı azaldı",
      responsibility: "su ve elektriği gereksiz yere kullanmamak", helper: "çevre görevlisi veya güvendiği yetişkin",
      resource: "geri dönüşüm sembolleri ve gözlem tablosu", rule: "canlıların yaşam alanlarını bozmamak",
      sequence: ["Atığın türünü belirlemek", "Uygun geri dönüşüm kutusunu seçmek", "Sonuçları gözlem tablosuna kaydetmek"],
      problem: "Parkta musluk açık kalmış ve su boşa akıyor", solution: "güvenliyse musluğu kapatıp bir görevliye haber vermek",
      inference: "Toprak kaynakları koruyan çevre bilincine sahip bir öğrencidir", title: "Daha Az Atık, Daha Temiz Dünya"
    },
    "bilim-teknoloji-ve-sanat": {
      name: "Bilim, Teknoloji ve Sanat", hero: "Lina", place: "bilim ve sanat atölyesi", focus: "merakını güvenli, yaratıcı ve planlı biçimde kullanmak",
      action: "ışığı yönlendiren karton bir model tasarlayıp denemeler yaptı", wrong: "elektronik aracı izin almadan sökmek",
      reason: "bir fikrin işe yarayıp yaramadığını güvenli deneylerle görmek", result: "ilk modeldeki sorunu bulup daha iyi çalışan yeni model yaptı",
      responsibility: "dijital içerik kullanırken kaynak ve süre kurallarına uymak", helper: "öğretmen veya atölye sorumlusu",
      resource: "tasarım çizimi, güvenli malzemeler ve gözlem notları", rule: "araçları yönergelerine ve yetişkin rehberliğine göre kullanmak",
      sequence: ["Çözülecek soruyu belirlemek", "Fikri çizip güvenli bir model yapmak", "Modeli deneyip geliştirmek"],
      problem: "Deney sırasında kullanılan pil ısınmaya başlıyor", solution: "pile dokunmadan deneyi durdurup öğretmene haber vermek",
      inference: "Lina bilimsel merakını güvenlik ve yaratıcılıkla birleştirir", title: "Fikirden Çalışan Modele"
    }
  };

  function easy(t) {
    return [
      q(t.hero + ", " + t.place + " ortamında " + t.action + ". Bu davranış hangisine örnektir?", [t.focus, t.wrong, "kuralları önemsememek", "sorumluluktan kaçmak"], t.focus, "Davranış, " + t.focus + " için uygun bir örnektir."),
      q(t.name + " görselinde doğru ve yanlış iki davranış vardır. Doğru olan hangisidir?", [t.action, t.wrong, "uyarıları dinlememek", "başkasının hakkını engellemek"], t.action, "Doğru ve yararlı davranış “" + t.action + "” seçeneğidir.", visual("Doğru davranışı seç", { correct: t.action, wrong: t.wrong })),
      q(t.hero + " için aşağıdakilerden hangisi yaşına uygun bir sorumluluktur?", [t.responsibility, "bütün görevleri başkasına bırakmak", "tehlikeli araçları tek başına kullanmak", "kuralları istediği gibi değiştirmek"], t.responsibility, "“" + t.responsibility + "” yaşına uygun bir sorumluluktur."),
      q(t.name + " etkinliğinde ilk yapılması gereken hangisidir?", [t.sequence[0], t.sequence[1], t.sequence[2], t.result], t.sequence[0], "Etkinlik “" + t.sequence[0] + "” adımıyla başlar."),
      q(t.name + " görselinde kullanılabilecek bir bilgi kaynağı verilmiştir. Bu kaynak hangisidir?", [t.resource, "boş oyuncak kutusu", "kapalı perde", "kullanılmayan etiket"], t.resource, "“" + t.resource + "” konuyla ilgili bilgi edinmeye yardım eder.", visual("Bilgi kaynakları", { source: t.resource, topic: t.name })),
      q(t.hero + " neden " + t.action + " davranışını seçmiştir?", [t.reason, "işleri zorlaştırmak", "başkalarını üzmek", "sorunu gizlemek"], t.reason, "Davranışın amacı " + t.reason + "tır."),
      q(t.name + " konusunda uyulması gereken doğru kural hangisidir?", [t.rule, t.wrong, "uyarıları görmezden gelmek", "ortak eşyalara zarar vermek"], t.rule, "“" + t.rule + "” güvenli ve saygılı bir kuraldır."),
      q(t.name + " görselindeki soruna uygun çözüm hangisidir?", [t.solution, t.wrong, "yardım istememek", "sorunu büyütmek"], t.solution, "Soruna uygun çözüm “" + t.solution + "”dır.", visual("Sorun ve çözüm", { problem: t.problem, solution: t.solution })),
      q(t.hero + " doğru davranışı seçtiğinde hangi sonuç ortaya çıkmıştır?", [t.result, "sorun büyümüştür", "kurallar gereksiz olmuştur", "çalışma yarım kalmıştır"], t.result, "Metindeki olumlu sonuç “" + t.result + "” ifadesidir."),
      q(t.name + " olayı için en uygun başlık hangisidir?", [t.title, "Kayıp Oyuncak", "Yağmurlu Pencere", "Sessiz Bir Gece"], t.title, "“" + t.title + "” başlığı olayın konusunu en iyi yansıtır.", visual("Uygun başlığı bul", { title: t.title, hero: t.hero, place: t.place }))
    ];
  }

  function medium(t) {
    return [
      q(t.hero + " bir sorunu fark edip durumu değerlendirdikten sonra " + t.solution + " yolunu seçti. Bu davranıştan hangi sonuç çıkarılır?", [t.inference, t.hero + " kuralları önemsemez", t.hero + " sorunu büyütmek ister", t.hero + " çevresini dinlemez"], t.inference, "Sorunu düşünüp uygun çözüm seçmesi, " + t.inference.toLocaleLowerCase("tr-TR") + " sonucunu destekler."),
      q(t.name + " görselindeki üç adımın ikincisi hangisidir?", [t.sequence[1], t.sequence[0], t.sequence[2], t.wrong], t.sequence[1], "İlk adımdan sonra “" + t.sequence[1] + "” yapılır.", visual("Etkinlik sırası", { first: t.sequence[0], second: t.sequence[1], third: t.sequence[2] })),
      q("“" + t.problem + ".” Bu durumda en güvenli ve uygun çözüm hangisidir?", [t.solution, t.wrong, "hiçbir şey olmamış gibi davranmak", "sorunu başkasına yüklemek"], t.solution, "Güvenli ve sorumlu çözüm doğru seçenekte verilmiştir."),
      q(t.name + " konusunda hem haklara hem sorumluluklara uygun davranış hangisidir?", [t.responsibility, t.wrong, "yalnız kendi isteğini düşünmek", "ortak kuralları yok saymak"], t.responsibility, "Haklar kullanılırken sorumluluklar da yerine getirilmelidir."),
      q(t.name + " konuşma kartında “Kimden yardım isteyebilirim?” sorusu vardır. En uygun cevap hangisidir?", [t.helper, "tanımadığı biri", "hiç kimse", "yalnızca yaşıtı"], t.helper, "Bu durumda güvenli yardım kaynağı “" + t.helper + "”dır.", visual("Yardım kaynakları", { question: "Kimden yardım istemeliyim?", answer: t.helper })),
      q(t.hero + " “" + t.rule + "” kuralına uyarsa bunun en önemli nedeni ne olur?", [t.reason, "daha çok sorun çıkarmak", "çevresini rahatsız etmek", "işini geciktirmek"], t.reason, "Kuralın temel amacı " + t.reason + "tır."),
      q(t.action + " ile " + t.responsibility + " davranışlarının ortak yönü nedir?", [t.focus, t.wrong, "başkalarına zarar vermek", "kurallardan kaçmak"], t.focus, "İki davranış da " + t.focus + " düşüncesini destekler."),
      q(t.name + " görselindeki yanlış davranışın yerine hangisi yapılmalıdır?", [t.solution, t.wrong, "uyarıyı gizlemek", "yardımı reddetmek"], t.solution, "Yanlış seçim yerine güvenli ve uygun çözüm uygulanmalıdır.", visual("Seçimini düzelt", { wrong: t.wrong, better: t.solution })),
      q(t.result + " sonucu hangi davranışla doğrudan ilişkilidir?", [t.action, t.wrong, "kuralları unutmak", "sorunu saklamak"], t.action, "Olumlu sonucu doğuran davranış “" + t.action + "”dır."),
      q(t.name + " görselinde “" + t.action + " → " + t.result + "” bağlantısı vardır. Ana düşünce hangisidir?", [t.focus + " olumlu sonuçlar doğurur", t.wrong + " her zaman doğrudur", "Kuralların hiçbir yararı yoktur", "Sorumluluklar yalnız yetişkinlere aittir"], t.focus + " olumlu sonuçlar doğurur", "Davranış ve sonuç birlikte değerlendirildiğinde ana düşünce doğru seçenekte verilir.", visual("Davranış ve sonuç", { action: t.action, result: t.result }))
    ];
  }

  function hard(t) {
    return [
      q(t.hero + ", " + t.place + " ortamında “" + t.problem.toLocaleLowerCase("tr-TR") + "” durumuyla karşılaştı. Durumu değerlendirdikten sonra " + t.solution + ". Buna göre hangisi kesinlikle söylenebilir?", [t.inference, t.hero + " düşünmeden davranmıştır", t.hero + " sorunu görmezden gelmiştir", t.hero + " yalnız kendi isteğini önemsemiştir"], t.inference, "Uygun çözümü seçmesi, " + t.inference.toLocaleLowerCase("tr-TR") + " olduğunu gösterir."),
      q(t.name + " olayının ilk ve son adımı görselde verilmiştir. Araya hangisi gelmelidir?", [t.sequence[1], t.sequence[0], t.sequence[2], t.wrong], t.sequence[1], "Doğru sıra içindeki orta adım “" + t.sequence[1] + "”dır.", visual("Eksik adımı tamamla", { first: t.sequence[0], middle: "?", third: t.sequence[2] })),
      q(t.hero + " “" + t.wrong + "” davranışının bir soruna yol açabileceğini düşünüyor. En doğru kararı hangisidir?", [t.solution, "aynı davranışı yapmak", "sorunu gizlemek", "uyarıyı önemsememek"], t.solution, "Riskli veya yanlış durumda güvenli çözüm seçilmelidir."),
      q(t.name + " konusunda bir davranış hem güvenli hem sorumlu olmalıdır. İki koşulu birlikte sağlayan hangisidir?", [t.responsibility, t.wrong, "izinsiz araç kullanmak", "ortak alana zarar vermek"], t.responsibility, "Doğru seçenek hem güvenli hem sorumlu bir davranıştır."),
      q(t.name + " karar görselinde “" + t.action + "” ve “" + t.wrong + "” yolları vardır. Doğru yolun en güçlü gerekçesi hangisidir?", [t.reason, "daha çok sorun çıkarmak", "kuralları geçersiz kılmak", "sorumluluğu başkasına bırakmak"], t.reason, "Doğru seçimin temel gerekçesi " + t.reason + "tır.", visual("İki yol, bir karar", { right: t.action, wrong: t.wrong, reason: t.reason })),
      q("Karışık verilen adımlar doğru sıraya konacaktır: “" + t.sequence[2] + " / " + t.sequence[0] + " / " + t.sequence[1] + "”. Doğru sıra hangisidir?", [t.sequence[0] + " → " + t.sequence[1] + " → " + t.sequence[2], t.sequence[2] + " → " + t.sequence[1] + " → " + t.sequence[0], t.sequence[1] + " → " + t.sequence[0] + " → " + t.sequence[2], t.sequence[0] + " → " + t.sequence[2] + " → " + t.sequence[1]], t.sequence[0] + " → " + t.sequence[1] + " → " + t.sequence[2], "Adımlar başlangıç, uygulama ve sonuç sırasıyla dizilmelidir."),
      q(t.hero + " “" + t.rule + "” kuralını uyguluyor; çünkü amacı " + t.reason + ". Burada neden-sonuç ilişkisi hangisidir?", ["Kuralın uygulanması ile amacı arasında", "İki ilgisiz eşya arasında", "Yalnız yer adları arasında", "Başlık ile sayfa arasında"], "Kuralın uygulanması ile amacı arasında", "Kural uygulanır ve amaçlanan yarar bunun sonucunda sağlanır."),
      q(t.name + " çözüm görselindeki " + t.resource + ", " + t.helper + " ve sorumluluk bilgileri nasıl kullanılmalıdır?", ["Durumu anlamak, uygun kaynağı kullanmak ve sorumluluk almak", "Kaynağı saklamak ve yardım istememek", "Önce zarar vermek, sonra düşünmek", "Rastgele bir seçim yapmak"], "Durumu anlamak, uygun kaynağı kullanmak ve sorumluluk almak", "Bilinçli çözüm bilgi, yardım ve sorumluluğu birlikte kullanır.", visual("Çözüm araçları", { source: t.resource, helper: t.helper, responsibility: t.responsibility })),
      q("“" + t.action + " yararlıdır; ancak " + t.rule + " kuralı da unutulmamalıdır.” cümlesi neyi vurgular?", ["Doğru davranışın kurallarla birlikte uygulanmasını", "Kuralların gereksiz olduğunu", "Her işin tek başına yapılmasını", "Sorumlulukların ertelenmesini"], "Doğru davranışın kurallarla birlikte uygulanmasını", "Yararlı davranışlar güvenlik ve sorumluluk kurallarıyla uygulanmalıdır."),
      q(t.name + " görselindeki olay “" + t.problem + "” diye başlıyor ve “" + t.result + "” diye bitiyor. Uygun ara adım hangisidir?", [t.solution, t.wrong, "sorunu büyütmek", "yardım kaynaklarından uzaklaşmak"], t.solution, "Sorunu olumlu sonuca bağlayan ara adım doğru çözümdür.", visual("Sorundan çözüme", { problem: t.problem, solution: t.solution, result: t.result }))
    ];
  }

  function scenarioVisual(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g3-safety-scene-" + name + ".svg", imageAlt: alt };
  }
  const scenarioVisuals = {
    kolay: {
      3: scenarioVisual("glass", "Sınıfın yerinde kırık bir bardak var. Ece kırıklara yaklaşmadan duruyor. Öğretmen sınıf kapısının yanında.", "Ece’nin güvenli biçimde yapabileceği iş hangisidir?", ["Öğretmene kırıkların yerini söylemek", "Kırıkları çıplak elle toplamak", "Kırıkları sıranın altına itmek", "Arkadaşlarını kırıkların yanına çağırmak"], "Öğretmene kırıkların yerini söylemek", "Önce kırıklardan uzak durmak gerekir. Ece yakındaki öğretmene kırıkların nerede olduğunu söyleyebilir. Böylece kimse kırıklara basmadan bir yetişkin alanı güvenli hâle getirebilir."),
      7: scenarioVisual("walk", "Okul kapısından kaldırıma iki yol çizilmiş. A yolu yaya yolundan gidiyor. B yolu araçların giriş yaptığı otopark kapısından geçiyor.", "Bu krokide okuldan çıkan bir öğrenci hangi yolu kullanmalıdır?", ["A yolu; araç girişinden geçmez.", "B yolu; araçların arasından geçer.", "B yolu; otopark kapısı yaya yoludur.", "Her ikisi; işaretler arasında fark yoktur."], "A yolu; araç girişinden geçmez.", "A yolu okul kapısını kaldırıma yaya yoluyla bağlar. B ise araç girişinden geçer. Yaya yolu, araçlarla aynı geçidi kullanmadan kaldırıma ulaşmayı sağlar."),
      9: scenarioVisual("swing", "Salıncağın ileri geri hareket ettiği bölge bir çerçeveyle belirtilmiş. A bekleme noktası bu bölgenin içinde, B noktası bölgenin dışında.", "Salıncak doluyken sıranı beklemek için hangi nokta uygundur?", ["B; hareket bölgesinin dışında.", "A; salıncağa daha yakın.", "A; salıncak geriye giderken boş görünür.", "İşaretli bölgenin tam ortası."], "B; hareket bölgesinin dışında.", "Salıncak yalnız o anki yerinde kalmaz; ileri geri gider. A, salıncağın hareket alanındadır. B bu alanın dışında olduğu için sıranı orada bekleyebilirsin."),
    },
    orta: {
      1: scenarioVisual("helmet", "Bisiklet hazırlığında A’da kask başta ama çene kayışı açık; B’de kask başta ve kayış kapalı. İki çizim de sürüş öncesi hazırlığı gösteriyor.", "Bisiklete binmeye hazırlanan çocuğun hangi adımı atladığını A gösteriyor?", ["Kaskın kayışını kapatmayı", "Kaskı başına takmayı", "Bisiklete binmeden önce durmayı", "Bisikletin yanında beklemeyi"], "Kaskın kayışını kapatmayı", "A’da kask başta; eksik olan, altındaki açık kayışın kapatılması. B’de kayış kapalı çizilmiş. Hazırlığı hareket etmeden önce tamamlamak gerekir."),
      4: scenarioVisual("corridor", "Koridor krokisinde sınıf ile kütüphane arasında ıslak zemin uyarısı var. A yolu ıslak bölümden, B yolu kuru koridordan gidiyor.", "Kütüphaneye ulaşmak isteyen öğrenci, hem kendini korumak hem de diğer öğrencileri uyarmak için ne yapmalı?", ["B yolunu yürüyerek kullanıp arkadaşlarına uyarı levhasını göstermeli.", "A yolundan koşup levhayı kenara çekmeli.", "A yolundan geçip levhayı görmeyenlere seslenmeli.", "B yolunu seçip levhayı oyun alanına taşımalı."], "B yolunu yürüyerek kullanıp arkadaşlarına uyarı levhasını göstermeli.", "Uyarı levhası A yolundaki ıslak bölümü gösteriyor. B yolu kurudur. B’den yürümek öğrenciyi kayma riskinden uzak tutar; levhanın yerini göstermek diğer öğrencilerin de tehlikeyi fark etmesini sağlar."),
      7: scenarioVisual("exit", "Sınıf koridorunda iki kapı var. A kapısının üstünde çıkış oku var ama önüne kutular bırakılmış. B kapısında “Malzeme odası” yazıyor.", "Kutuları gören öğrenci durumu anlatırken güvenlik açısından hangi bilgiyi özellikle vermeli?", ["Kutular, çıkış olarak işaretlenen kapının önünde.", "Malzeme odasının kapısında bir yazı var.", "Kutuların kaç renk olduğu belli değil.", "Çıkış okunun levhası duvara asılmış."], "Kutular, çıkış olarak işaretlenen kapının önünde.", "Kutular herhangi bir yerde değil, çıkış kapısının önündedir. Çıkış yolunun açık olması gerekir. Bu nedenle bir öğretmene kutuların bulunduğu yeri ve kapının çıkış olarak işaretlendiğini söylemek yararlıdır."),
    },
    zor: {
      1: scenarioVisual("crossing", "Okul yolunda iki nokta gösteriliyor. A’da yaya geçidi var ama kenarındaki parklı minibüs yolu görmeyi engelliyor. B’de yaya geçidi, açık görüş alanı ve okul geçiş görevlisi var.", "Bir öğrenci karşıya geçmek için bu krokide hangi noktayı ve davranışı seçmeli?", ["B’yi seçip görevlinin yönlendirmesini ve araçların durmasını beklemeli.", "A’yı seçip geçit çizgili olduğu için araçlara bakmadan geçmeli.", "A’yı seçip minibüsün önünden koşmalı.", "B’yi seçip görevliyi gördüğü anda yola çıkmalı."], "B’yi seçip görevlinin yönlendirmesini ve araçların durmasını beklemeli.", "A’daki araç, gelenleri görmeyi zorlaştırır. B’de görüş açık ve bir görevli var. Geçidin olması tek başına yeterli değildir: araçların durduğunu ve görevlinin geçişe izin verdiğini kontrol etmek gerekir."),
      9: scenarioVisual("meeting", "Park krokisinde çeşme, büyük ağaç, danışma kulübesi ve iki giriş var. Aile planı, “Birbirimizi göremezsek danışma kulübesinde buluşacağız.” diyor.", "Ailesini parkta göremeyen çocuk, çizimdeki plana göre ne yapmalı?", ["Danışma kulübesine gidip görevliye buluşma planını söylemeli.", "Ağaçların arasına gidip tek başına ailesini aramalı.", "En yakın girişten parktan ayrılmalı.", "Çeşmede beklemeli, çünkü çeşme işareti daha büyük."], "Danışma kulübesine gidip görevliye buluşma planını söylemeli.", "Aile buluşma yerini önceden belirlemiş. Kroki, danışma kulübesini parkın içinde gösteriyor. Oraya gitmek ve görevliye anlaşmayı söylemek, başka bir yerde oyalanmaktan daha uygundur."),
    },
  };
  function lifeEvidence(name, alt, text, choices, answer, explanation) {
    return { ...q(text, choices, answer, explanation), image: "images/tests/g3-life-evidence-" + name + ".svg", imageAlt: alt };
  }
  function schoolEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-ben-ve-okulum-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  function familyEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-ailem-ve-toplum-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  function placeEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  function natureEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-doga-ve-cevre-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  function workshopEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  function wellbeingEvidence(level, index, alt, text, choices, answer, explanation) {
    const image = "images/tests/3-sinif-hayat-bilgisi-sagligim-ve-guvenligim-" + level + "-test-1-soru-" + index + ".svg";
    return { ...q(text, choices, answer, explanation), image, imageAlt: alt };
  }
  const wellbeingVisuals = {
    kolay: {
      ...scenarioVisuals.kolay,
      2: wellbeingEvidence("kolay", 2, "Rafın solunda “Ece”, ortasında “Bora”, sağında “Ada” yazan üç matara var. Mataraların şekli aynı.", "Bora su içmek istiyor. Kendi matarasını karıştırmamak için hangisini almalı?", ["Soldaki Ece etiketli matarayı.", "Ortadaki Bora etiketli matarayı.", "Sağdaki Ada etiketli matarayı.", "Etiketlere bakmadan herhangi birini."], "Ortadaki Bora etiketli matarayı.", "Üç matara birbirine benzediği için biçime bakmak yeterli değil. Ortadaki matarada Bora’nın adı yazıyor. Adını okuyup kendi matarasını almak, arkadaşlarının şişeleriyle karışmasını önler."),
      5: wellbeingEvidence("kolay", 5, "Okulun hava panosunda sabah bulutlu, bahçe gezisi saati yağmurlu, okul çıkışı açık gösteriliyor. Gezinin olduğu kutuda şemsiye ve yağmurluk işareti var.", "Öğretmen yağmurlu bahçe gezisi için panoda işaretlenen giysiyi getirmeyi istedi. Ece çantasına hangisini koymalı?", ["Güneş gözlüğünü.", "Yün atkısını.", "Yağmurluğunu.", "Spor tişörtünü."], "Yağmurluğunu.", "Saatlerin hepsinde aynı hava gösterilmiyor. Önce bahçe gezisi satırını bul: o saatte yağmur bekleniyor. Şemsiye de işaretli ama öğretmen giysi istemiş. Yağmurluk, işaretlenen giysidir."),
      8: wellbeingEvidence("kolay", 8, "Sınıftaki A sandalyesinin üzerinde “Kullanmayın” etiketi var. Aynı sıranın yanında etiketsiz ve sağlam görünen B sandalyesi duruyor.", "Ece’nin oturması gerekiyor. İşarete uymak için hangi seçimi yapmalı?", ["B sandalyesini seçip A’yı olduğu yerde bırakmalı.", "A sandalyesinde kısa süre oturmalı.", "A’daki etiketi çıkarıp sandalyeyi kullanmalı.", "A’yı bir arkadaşına verip B’ye oturmalı."], "B sandalyesini seçip A’yı olduğu yerde bırakmalı.", "Uyarı A sandalyesine ait ve kısa süre kullanım için de geçerli. B’de uyarı yok. Ece B’ye oturabilir; etiketi yerinde bırakırsa diğer öğrenciler de A’yı kullanmamaları gerektiğini görür."),
      10: wellbeingEvidence("kolay", 10, "Bir çalışma kartında “Ekranda çizim”, “Masadan kalk, kısa ara ver” ve “Ekranda çizime dön” kutuları var. İlk kutu tamam, diğerleri bekliyor.", "Bora ilk çizimini bitirdi. Karttaki plana uyarsa şimdi ne yapar?", ["İlk kutuyu tekrar seçip ara vermeden çizer.", "Ekrana daha yakından bakıp çizimini tamamlar.", "Çizime dönmeden önce kısa ara verir.", "Son kutuyu seçip arayı dersin sonuna bırakır."], "Çizime dönmeden önce kısa ara verir.", "İlk kutu zaten tamamlanmış. Kartta çizime dönme adımı, ekrandan uzaklaşarak verilen kısa aradan sonra geliyor. Bora önce sıradaki adımı tamamlar."),
    },
    orta: {
      ...scenarioVisuals.orta,
      5: wellbeingEvidence("orta", 5, "Bahçeden gelen grubun elleri kirli. A lavabosunda su var ama sabun bitmiş. B lavabosunda hem su hem sabun var. Öğretmenin notu: “Beslenmeden önce su ve sabunla el yıkayın.”", "Grup hem nottaki kurala uymak hem de malzeme aramadan hazırlanmak istiyor. Hangisi uygun?", ["A’yı seçmek; yakın olması sabunun yerini tutar.", "B’yi seçmek; kuraldaki iki malzeme de var.", "B’yi seçmek ama su kullanmadan yalnız sabun sürmek.", "A’yı seçmek ve el yıkamayı beslenmeden sonraya bırakmak."], "B’yi seçmek; kuraldaki iki malzeme de var.", "Not iki malzeme istiyor: su ve sabun. A’da yalnızca su var; sabun aramadan bu iki koşul sağlanamaz. B’de ikisi de var ve el yıkama beslenmeden önce yapılabilir."),
      8: wellbeingEvidence("orta", 8, "Teneffüste Ece ve Ela konuşmak istiyor. A köşesi konuşma alanı ama öğretmen oradan görünmüyor. B alanı öğretmeni görüyor ama “Sessiz çalışma” yazıyor. C alanında “Konuşma alanı” yazıyor ve öğretmen görülüyor.", "Ela hem konuşmaya izin verilen hem de gerektiğinde öğretmeni görebileceği bir yer arıyor. Hangi alanı seçmeli?", ["A’yı; konuşmaya izin verildiği için başka koşula bakmadan.", "B’yi; öğretmeni gördüğü için sessiz alan olmasına bakmadan.", "B’yi; sessiz çalışma alanında yüksek sesle konuşmak için.", "C’yi; konuşmaya izin var ve öğretmen görülüyor."], "C’yi; konuşmaya izin var ve öğretmen görülüyor.", "A’da konuşmaya izin var ama öğretmen görünmüyor. B’de öğretmen görünüyor fakat alan sessiz çalışmaya ayrılmış. C, iki koşulu da sağlayan tek yer."),
    },
    zor: {
      ...scenarioVisuals.zor,
      5: wellbeingEvidence("zor", 5, "Okulun herkese açık sergisi için üç afiş taslağı var. A: ad ve ev adresi, konu yok. B: ad ve çalışmanın konusu, ev adresi yok. C: ev adresi ve çalışma konusu, ad yok. Öğretmenin notunda “İlk ad ve çalışma konusu yazılsın; ev adresi yazılmasın” deniyor.", "Ela sergi afişini öğretmeninin notuna uygun seçmek istiyor. Hangi taslağı kullanmalı?", ["B; gereken bilgiler var, ev adresi yok.", "A; ad ve adres sergi için yeterli.", "C; ad olmasa da ev adresi kullanılabilir.", "B’ye ev adresini de ekleyip göndermeli."], "B; gereken bilgiler var, ev adresi yok.", "Not ilk ad ve çalışma konusu olmak üzere iki bilgi istiyor. Ayrıca ev adresini paylaşmamayı söylüyor. A ve C adres içeriyor; B’de istenen iki bilgi var ama ev adresi yok."),
      8: wellbeingEvidence("zor", 8, "Öğretmenin atölye notu: “Kâğıt keserken masada otur. Makası işi bitince kapatıp kutuya bırak.” Masada boş bir sandalye ve malzeme kutusu var. Ayakta duran Bora’nın elinde kâğıt ve makas var.", "Bora kâğıt kesmeye henüz başlamadı. İki kurala da uyan sıra hangisidir?", ["Ayakta kesmek, sonra kapatıp kutuya bırakmak.", "Masada oturup kesmek, sonra makası açık olarak kutuya bırakmak.", "Masada oturup kesmek, sonra makası kapatıp kutuya bırakmak.", "Kutuyu yere koyup ayakta kesmek, sonra makası masada bırakmak."], "Masada oturup kesmek, sonra makası kapatıp kutuya bırakmak.", "İlk kural kesmeye başlamadan önce masada oturmayı gerektiriyor. İkinci kural, iş bittikten sonra makası önce kapatıp sonra kutuya bırakmayı ister. Yalnız oturmak veya yalnız kutuya bırakmak iki kuralı karşılamaz."),
    },
  };
  const authoredByTopic = {
    "sagligim-ve-guvenligim": wellbeingVisuals,
    "ben-ve-okulum": {
      kolay: {
        2: schoolEvidence("kolay", 2, "A yolunda üç basamak, B yolunda rampa var. İki yol da bahçedeki aynı sergi masasına ulaşıyor.", "Tekerlekli sandalye kullanan bir arkadaşınla sergiye gideceksin. Hangi yolu önerirsin?", ["A yolunu, çünkü üç basamağı var.", "A yolunu, çünkü B masaya ulaşmıyor.", "B yolunu, çünkü basamak çıkmadan masaya ulaşıyor.", "B yolunu, çünkü A başka bir masaya ulaşıyor."], "B yolunu, çünkü basamak çıkmadan masaya ulaşıyor.", "Önce iki yolun nereye ulaştığına bak: ikisi de sergi masasına gidiyor. A’da basamak, B’de rampa var. B, arkadaşının basamak çıkmadan masaya ulaşabileceği yoldur."),
        5: schoolEvidence("kolay", 5, "Duyuru panosunda üç etkinlik var: salı satranç, yer kütüphane; çarşamba fidan dikimi, yer bahçe; perşembe öykü okuma, yer sınıf.", "Arda çarşamba günü sınıf etkinliğine katılacak. Panoya göre nereye gitmeli?", ["Bahçeye.", "Kütüphaneye.", "Sınıfa.", "Spor salonuna."], "Bahçeye.", "Önce çizelgede çarşamba satırını bul. Bu satırda etkinlik fidan dikimi, yer ise bahçe. Kütüphane ve sınıf başka günlere ait."),
        7: lifeEvidence("book-rule", "Ödünç alma panosunda üç adım var: kitabı seç, adını listeye yaz, cuma günü geri getir. Ela kitabı seçti.", "Ela, kitabı eve götürmeden önce ne yapmalı?", ["Cuma günü için başka bir kitap seçmeli.", "Adını ödünç alma listesine yazmalı.", "Kitabı arkadaşının sırasına bırakmalı.", "Kitabın adını panodan silmeli."], "Adını ödünç alma listesine yazmalı.", "Panoda kitap seçmek ilk adım. Ela bu adımı tamamladı. Cuma günü iade etmeden önce kitabı kimin aldığının bilinmesi için adını listeye yazmalı."),
        8: schoolEvidence("kolay", 8, "Bir masada üç öğrenci ve bir mavi kalem var. Can mavi kalemi kullanıyor; Ayşe ile Efe’nin de çalışmaları için mavi renge ihtiyacı var.", "Üçünün de mavi kalemi kullanabilmesi için hangi çözüm uygundur?", ["Can bitirince kalemi kutuya kaldırmak.", "Kalemi önce isteyen kişiye verip geri almamak.", "Can’ın başladığı resmi silip kalemi Ayşe’ye vermek.", "Can işi bitirince kalemi sıradaki arkadaşına vermek."], "Can işi bitirince kalemi sıradaki arkadaşına vermek.", "Masada üç öğrenci ama yalnızca bir mavi kalem var. Can işini bitirince kalemi sıradaki arkadaşına verir. Böylece hiç kimsenin çalışması yarıda kalmaz ve üçü de kalemi kullanabilir."),
        10: schoolEvidence("kolay", 10, "İlk çizimde teneffüs zili çalarken yerde kitaplar var. İkinci çizimde Eda kitapları kaldırıyor, Cem masayı siliyor. Son çizimde köşe sonraki grup için temiz ve düzenli.", "Çizimlerin tümünü anlatan en uygun başlık hangisidir?", ["Sınıfta Kitap Seçimi", "Köşemizi Birlikte Düzenledik", "Teneffüsten Sonra Yeni Oyun", "En Hızlı Masayı Silen Öğrenci"], "Köşemizi Birlikte Düzenledik", "İlk çizimde köşe dağınık. İkinci çizimde iki öğrenci farklı işler yapıyor. Son çizimde ortak alan bir sonraki gruba hazır. Başlık, hem birlikte çalışmayı hem de ortaya çıkan düzeni anlatmalı."),
      },
      orta: {
        4: lifeEvidence("meeting-order", "Grup panosunda söz sırası Ada, Mert ve Nisa olarak yazıyor. Ada ve Mert’in yanında “Anlattı”, Nisa’nın yanında “Bekliyor” yazıyor.", "Oylamaya geçmeden önce grup hangi adımı atmalı?", ["Mert’ten fikrini yeniden anlatmasını istemeli.", "İlk konuşanın fikrini seçmeli.", "Nisa’nın fikrini dinlemeli.", "Kimin konuştuğuna bakmadan oy vermeli."], "Nisa’nın fikrini dinlemeli.", "Ada ve Mert konuşmuş, Nisa henüz bekliyor. Grubun kararından önce Nisa’ya da söz verilirse herkes fikrini paylaşmış olur."),
        5: schoolEvidence("orta", 5, "Okuldaki üç yer ve çalışma saatleri: kütüphane ödünç verme 12.30–13.00; spor odası top ve ip 12.30–12.50; danışma kayıp eşya 12.40–13.00.", "Saat 12.35’te matarası kaybolan Defne, nereye ve ne zaman başvurmalı? Dersi 13.00’te başlıyor.", ["Hemen kütüphaneye gitmeli.", "12.40’ta spor odasına gitmeli.", "12.40’ta danışmaya gitmeli.", "13.00’ten sonra danışmaya gitmeli."], "12.40’ta danışmaya gitmeli.", "Matara kayıp eşya olduğu için danışmaya başvurulur. Danışmanın açılışı 12.40; Defne’nin dersi 13.00’te. 12.40, hem danışmanın açık olduğu hem de dersin başlamadığı bir saattir."),
        8: schoolEvidence("orta", 8, "Öğrencilerden her biri katkı kutusuna iki sayfa koydu. Kutu üzerindeki notta “Her öğrenci yalnız kendi yazısını işaretler” yazıyor. Melis’in iki sayfasından birinde adı yok.", "Melis’in yazısının yanlışlıkla başka birine ait sayılmaması için arkadaşları ne yapmalı?", ["Melis’e adsız sayfayı gösterip kendi yazısıysa adını yazmasını istemeli.", "Sayfaya en yakın arkadaşlarının adını yazmalı.", "Melis’in adını kutudaki tüm adsız sayfalara yazmalı.", "Adsız sayfayı hiç sormadan kutudan çıkarmalı."], "Melis’e adsız sayfayı gösterip kendi yazısıysa adını yazmasını istemeli.", "Kutudaki kural, herkesin yalnızca kendi yazısını işaretlemesini ister. Melis sayfayı görür ve kendisine ait olduğunu doğrularsa adını kendisi yazabilir. Başka birinin adına karar vermek yanlış eşleştirmeye yol açabilir."),
      },
      zor: {
        5: schoolEvidence("zor", 5, "Sınıf oyunu seçme planları: K planında herkes bir kez el kaldırıyor ve oylar sesli sayılıyor; L planında herkes isimsiz bir kâğıda bir oyun yazıyor ve iki öğrenci oyları birlikte sayıyor.", "Sınıf hem herkesin bir oy vermesini hem de arkadaşlarının kimin ne seçtiğini görmemesini istiyor. Hangi karar iki koşulu sağlar?", ["K planını kullanmak, çünkü herkes oyunu gösterir.", "K planını kullanmak, çünkü sesli saymak oyları gizler.", "L planında herkesin adını kâğıda yazmasını istemek.", "L planını kullanmak, çünkü her kişi bir isimsiz oy verir."], "L planını kullanmak, çünkü her kişi bir isimsiz oy verir.", "K planı bir oy koşulunu sağlar ama el kaldırırken seçim görünür. L’de herkes yalnızca bir kâğıt kullanır ve ad yazmaz. İki kişinin birlikte sayması, oyları kime ait olduğunu açıklamadan kontrol etmeye yarar."),
        10: schoolEvidence("zor", 10, "Sergi görevi tablosunda üç iş ve öğrencilerin yapabilecekleri gösteriliyor. Ali etiket veya yerleştirme, Mina yalnızca yerleştirme, Nil yerleştirme veya karşılama yapabilir.", "Etiket, yerleştirme ve karşılama için birer öğrenci gerekiyor. Her öğrenci yapabildiği bir iş alacaksa hangi paylaşım uygundur?", ["Ali: yerleştirme; Mina: etiket; Nil: karşılama.", "Ali: etiket; Mina: yerleştirme; Nil: karşılama.", "Ali: karşılama; Mina: yerleştirme; Nil: etiket.", "Ali: etiket; Mina: karşılama; Nil: yerleştirme."], "Ali: etiket; Mina: yerleştirme; Nil: karşılama.", "Önce tek seçeneği olan Mina’yı yerleştirmeye yaz. Karşılamayı yapabilen tek kişi Nil’dir. Geriye etiket kalır; Ali bunu yapabilir. Böylece üç görev de birer kişiye verilmiş olur."),
      },
    },
    "ailem-ve-toplum": {
      kolay: {
        2: familyEvidence("kolay", 2, "Mahalle buluşmasında söz kartı Arda’da; Arda konuşuyor. İpek’in eli havada. Kural: “Söz kartı kimdeyse o konuşur.”", "İpek, kendi önerisini söylemek istiyor. Şimdi ne yapması buluşmanın kuralına uyar?", ["Arda bitirene kadar bekleyip söz kartı kendisine gelince konuşması.", "Elini kaldırdığı anda Arda’nın sözünü kesmesi.", "Söz kartı Arda’dayken önerisini yüksek sesle söylemesi.", "Arda’nın yerine kendi önerisini söyleyip kartı geri vermesi."], "Arda bitirene kadar bekleyip söz kartı kendisine gelince konuşması.", "Söz kartı Arda’da olduğu için konuşma sırası onda. İpek elini kaldırarak söz istediğini göstermiş. Kart kendisine geldiğinde önerisini söylemesi, ikisinin de sözünü tamamlamasını sağlar."),
        5: familyEvidence("kolay", 5, "Paylaşım panosunda salı temiz oyuncaklar, çarşamba kâğıt ve perşembe sağlam öykü kitapları kabul ediliyor.", "Deniz, bitirdiği ve hâlâ kullanılabilir durumda olan öykü kitabını paylaşmak istiyor. Panoya göre hangi gün götürmeli?", ["Salı günü.", "Çarşamba günü.", "Perşembe günü.", "Herhangi bir gün."], "Perşembe günü.", "Deniz’in getireceği eşya temiz oyuncak veya atık kâğıt değil, sağlam bir öykü kitabı. Panoda kitabın karşısında perşembe yazıyor. Eşyanın türüne göre günü seçmeli."),
        7: lifeEvidence("park-board", "Parktaki levhada çim alanda piknik yapılabildiği ve bisikletin yalnızca çizgili yolda sürülebildiği yazıyor.", "Bisikletiyle parka gelen Selin, levhaya uygun olarak nerede sürmeli?", ["Yalnızca çizgili yolda.", "Piknik örtülerinin arasında.", "Çim alanın boş bölümünde.", "Çim alan ile yolun her ikisinde."], "Yalnızca çizgili yolda.", "Levha çim alanı piknik için, çizgili yolu ise bisiklet için ayırıyor. Çim alan boş olsa da levhadaki bisiklet yolu değişmez."),
        8: familyEvidence("kolay", 8, "Ortak bahçe girişindeki bankta sahipsiz bir atkı var. Girişte “Bulunan eşyalar görevliye teslim edilir” levhası var.", "Bahçeden çıkarken atkıyı gören Efe, sahibinin onu bulabilmesi için ne yapmalı?", ["Atkıyı eve götürüp ertesi gün geri getirmeli.", "Atkıyı bahçedeki görevliye vermeli.", "Atkıyı bahçenin arka kapısına götürmeli.", "Atkıyı diğer eşyaların altına saklamalı."], "Atkıyı bahçedeki görevliye vermeli.", "Atkının sahibi ortada değil. Levha, bulunan eşyaların nerede toplanacağını söylüyor. Atkı görevliye verilirse sahibi levhadaki yönlendirmeyi izleyerek onu sorabilir."),
        10: familyEvidence("kolay", 10, "Üç çizim sırasıyla boş bir saksıyı, komşuların toprağı ve fideleri getirmesini, çocukların dikilen fideleri sulamasını gösteriyor.", "Üç çizimin tamamını en iyi anlatan başlık hangisidir?", ["En Güzel Saksıyı Seçtik", "Yağmurlu Bir Mahalle Günü", "Fideleri Dükkânda İnceledik", "Komşularla Birlikte Saksıyı Yeşerttik"], "Komşularla Birlikte Saksıyı Yeşerttik", "İlk çizimde saksı boş. İkinci çizimde komşular malzeme getiriyor, üçüncüde çocuklar dikilen fideleri suluyor. Sadece saksıyı değil, ortak çalışmanın sonucunu da anlatan başlık uygundur."),
      },
      orta: {
        4: lifeEvidence("task-rotation", "Görev tablosu: pazartesi sofrayı İpek kurdu, kediyi Alp besledi. Salı günü görevler değişti: sofrayı Alp kurdu, kediyi İpek besledi. Çarşamba satırı boş.", "İpek ve Alp çarşamba günü de bir önceki günle görev değiştirecek. Çarşamba satırı nasıl doldurulmalı?", ["Sofra: Alp; kedi: İpek.", "Sofra: İpek; kedi: İpek.", "Sofra: Alp; kedi: Alp.", "Sofra: İpek; kedi: Alp."], "Sofra: İpek; kedi: Alp.", "Son dolu satır olan salıya bak: Alp sofrayı kurdu, İpek kediyi besledi. Yer değiştirince çarşamba sofrayı İpek kurar, kediyi Alp besler. İkisi de bir görev üstlenir."),
        5: familyEvidence("orta", 5, "Mahalle yardımlaşma masasındaki levhada “Etiketleme: toplantı odası, 14.00. Ayırma: bahçe, 14.30. Kitap dağıtımı: giriş, 15.00.” yazıyor.", "İpek kitapları türlerine göre ayırmaya yardım etmek istiyor. Mahalle alanına 14.15’te varacak. Hangi plan gönüllü görevine uyar?", ["14.30’da bahçeye gitmek.", "14.00’te toplantı odasına gitmek.", "14.30’da girişte beklemek.", "15.00’te girişe gidip etiketleme yapmak."], "14.30’da bahçeye gitmek.", "İpek’in görevi ayırma, etiketleme ya da dağıtım değil. Panoda ayırma görevinin yeri bahçe ve saati 14.30. İpek 14.15’te vardığı için bu göreve zamanında katılabilir."),
        8: familyEvidence("orta", 8, "Duru köprü kurmak, Alp kule kurmak istiyor. Kutuda 8 parça var. Köprü için 5, kule için 5 parça gerekiyor.", "Duru ve Alp aynı ortak kutuyu kullanarak iki yapıyı da tamamlamak istiyor. Parça eklemeden hangi plan ikisinin de isteğine yer verir?", ["Her birine 4 parça verip yapıları aynı anda bitirmek.", "Duru’ya 5, Alp’e 3 parça verip aynı anda bitirmek.", "Önce bir yapıyı kurup parçalarını kutuya döndürmek, sonra diğerini kurmak.", "Parçaların tümünü kuleye ayırıp köprüyü plandan çıkarmak."], "Önce bir yapıyı kurup parçalarını kutuya döndürmek, sonra diğerini kurmak.", "İki yapı aynı anda kurulursa 5 + 5 = 10 parça gerekir, kutuda 8 parça var. Bir yapı bitince 5 parçası kutuya dönerse diğer yapı da yapılabilir. Sıra ile kullanmak iki fikre de yer açar."),
      },
      zor: {
        5: familyEvidence("zor", 5, "Etkinlik yerleri tablosu: Bahçe 14 kişi, açık; küçük oda 8 kişi, kapalı; salon 12 kişi, kapalı. Üçü de boş.", "Yağmurda yapılacak kitap takasına 10 kişi katılıyor. Herkes aynı anda bir kapalı alanda buluşacak. Bu koşullara uyan seçim hangisidir?", ["Bahçe, çünkü 10 kişiden fazlasını alabilir.", "Küçük oda, çünkü kapalı bir alan.", "Küçük oda, çünkü 10 kişinin hepsi oraya sığar.", "Salon, çünkü hem kapalı hem de 10 kişi için yeterli."], "Salon, çünkü hem kapalı hem de 10 kişi için yeterli.", "Önce açık olan bahçeyi ele; yağmur nedeniyle kapalı yer gerekiyor. Küçük oda kapalı ama 8 kişilik. Salon 12 kişi alıyor ve kapalı, bu yüzden 10 kişi birlikte buluşabilir."),
        10: familyEvidence("zor", 10, "Paylaşım masasında Elif’in torbası A, Ozan’ın torbası B ve Selin’in torbası C olarak işaretlenmiş. İçerik fişleri: A’da 2 defter, B’de 2 kalem, C’de 1 defter ve 1 kalem var.", "Gönüllüler 3 öğrenciye, her birine 1 defter ve 1 kalem içeren eşit paketler hazırlayacak. Hangi torbalar kullanılmalı?", ["Yalnız A ve B.", "A, B ve C.", "Yalnız A ve C.", "Yalnız B ve C."], "A, B ve C.", "Üç eşit paket için 3 defter ve 3 kalem gerekir. A ve B birlikte 2 defter ve 2 kalem verir. C eklenince her türden 3 olur ve üç öğrenciye aynı içerik verilebilir."),
      },
    },
    "yasadigim-yer-ve-ulkem": {
      kolay: {
        2: placeEvidence("kolay", 2, "Krokide okulun yanında kitap, meydanın yanında ağaç işareti var. İşaretler bölümünde kitap kütüphaneyi, ağaç parkı gösteriyor.", "Okulun yanındaki kitap işareti, krokide hangi yeri gösterir?", ["Parkı.", "Kütüphaneyi.", "Meydanı.", "Okulun bahçesini."], "Kütüphaneyi.", "Önce okulun yanındaki işareti bul: bu bir kitap. Sonra işaretler bölümünde kitabın neyi gösterdiğine bak. Kitap kütüphaneyi, ağaç ise parkı gösterir."),
        5: placeEvidence("kolay", 5, "Tarihî çeşmenin çevresinde alçak bir koruma ipi var. Levhada “Çeşmeyi ipin dışından inceleyin” yazıyor.", "Deniz çeşmenin taş desenlerini defterine çizmek istiyor. Hangi davranış hem çizim yapmasını hem de çeşmeyi korumasını sağlar?", ["İpin dışından bakıp gördüklerini çizmek.", "İpin altından geçip desenin üzerine kâğıt koymak.", "Çeşmenin üstüne çıkarak desenin yanına oturmak.", "Deseni hatırlamak için taşın üzerine işaret koymak."], "İpin dışından bakıp gördüklerini çizmek.", "Levha, çeşmenin ipin dışından incelenmesini istiyor. Deniz ipin dışında durup desene bakarak onu defterine çizebilir. Böylece çeşmenin taşına dokunması ya da işaret koyması gerekmez."),
        7: lifeEvidence("museum-label", "Bir müze etiketinde “Nesne: Dokuma tezgâhı”, “Kullanım: Kumaş dokuma” ve “Malzeme: Ahşap” yazıyor.", "Müze etiketindeki nesne geçmişte hangi iş için kullanılmış?", ["Su taşımak için.", "Ahşap kesmek için.", "Kumaş dokumak için.", "Tahıl öğütmek için."], "Kumaş dokumak için.", "Etikette “Malzeme” nesnenin neyden yapıldığını, “Kullanım” ne işe yaradığını söyler. Tezgâh ahşaptan yapılmış ama kullanım satırına göre kumaş dokumaya yarıyor."),
        8: placeEvidence("kolay", 8, "Meydandaki yön levhasında sol ok parkı, yukarı ok kültür evini, sağ ok kütüphaneyi gösteriyor.", "Serginin kültür evinde olduğunu bilen Deniz, levhaya göre meydandan hangi yönde gitmeli?", ["Sola dönmeli.", "Sağa dönmeli.", "Dümdüz gitmeli.", "Geri dönmeli."], "Dümdüz gitmeli.", "Levhadaki üç yerin okları farklı. Kültür evinin yanındaki yukarı ok, levhaya bakan kişiye düz ilerlemesini söyler. Sağdaki ok kütüphane, soldaki ok park içindir."),
        10: placeEvidence("kolay", 10, "Aynı meydanın iki çizimi: eskiden taş çeşme ve boş alan vardı. Bugün taş çeşme aynı yerde, yanında durak ve bank var.", "Meydanın iki çizimini karşılaştırınca değişmeden kalan hangi yer işareti görülüyor?", ["Otobüs durağı.", "Bank.", "Durağın levhası.", "Taş çeşme."], "Taş çeşme.", "İlk çizimde taş çeşmeyi bul. İkinci çizimde aynı yerde yine taş çeşme var. Durak ve bank yalnızca bugünkü çizimde, yani bunlar sonradan eklenmiş."),
      },
      orta: {
        4: lifeEvidence("visit-program", "Cumartesi ziyaret panosu: eski fotoğraflar saat 10.00 ve 14.00’te; dokuma araçları saat 11.00 ve 15.00’te gösteriliyor.", "Ailesiyle 10.30’da gelip 13.00’te ayrılacak olan Deniz, hangi gösterimi izleyebilir?", ["Eski fotoğraflar, 10.00.", "Dokuma araçları, 11.00.", "Eski fotoğraflar, 14.00.", "Dokuma araçları, 15.00."], "Dokuma araçları, 11.00.", "Önce 10.30’dan önce başlayan 10.00 gösterimini ele. Sonra 13.00’ten sonraki 14.00 ve 15.00 saatlerini ele. Geriye 11.00’deki dokuma araçları gösterimi kalır."),
        5: placeEvidence("orta", 5, "İlçe tanıtım panosunda kütüphane ödünç kitap veriyor, kültür evi sergilere ev sahipliği yapıyor, ziyaretçi noktası yaya krokisi veriyor.", "İlçeye yeni gelen bir aile eski sokakları yürüyerek gezecek ama nereden döneceğini bilmiyor. Hangi bilgi, yolunu bulmasına doğrudan yardımcı olur?", ["Kültür evindeki serginin adı.", "Ziyaretçi noktasındaki yaya krokisi.", "Kütüphanedeki kitapların listesi.", "Sergiye katılan grupların sayısı."], "Ziyaretçi noktasındaki yaya krokisi.", "Ailenin ihtiyacı okunacak kitap veya sergi bilgisi değil, sokakların yerini ve dönüşleri görmek. Panoya göre bunu gösteren yaya krokisi ziyaretçi noktasında bulunur."),
        8: placeEvidence("orta", 8, "Kuzey okunun yukarıyı gösterdiği krokide girişin batısında meydan, meydanın kuzeyinde taş köprü var. Girişin kuzeyinde park, parkın doğusunda kütüphane var.", "Girişten başlayıp önce meydanı, sonra taş köprüyü görmek isteyen Deniz hangi sırayla ilerlemeli?", ["Önce batıya, sonra kuzeye.", "Önce kuzeye, sonra doğuya.", "Önce doğuya, sonra güneye.", "Önce kuzeye, sonra batıya."], "Önce batıya, sonra kuzeye.", "Kuzey oku yukarıyı gösterdiği için sol taraf batıdır. Girişten sola gidince meydana gelinir. Köprü meydanın üstünde olduğundan ikinci adım kuzeye ilerlemektir."),
      },
      zor: {
        5: placeEvidence("zor", 5, "Yol tablosunda meydandan çeşmeye giden A yolu 4 dakika ama kapalı. B yolu park üzerinden 3 + 4 dakika ve açık. C yolu durak üzerinden 5 + 4 dakika ve açık.", "Meydandan çeşmeye yalnızca açık yolları kullanarak en kısa sürede gitmek isteyen bir grup hangisini seçmeli?", ["A yolunu; en doğrudan yol olduğu için.", "A yolunu; dört dakika yürümek yeteceği için.", "B yolunu; açık ve C yolundan daha kısa olduğu için.", "C yolunu; B yolunun ilk bölümü üç dakika olduğu için."], "B yolunu; açık ve C yolundan daha kısa olduğu için.", "A yolu kısa görünse de kapalı olduğu için önce onu ele. B, 3 + 4 = 7 dakika; C, 5 + 4 = 9 dakika sürer. Açık yollar arasında 7 dakika süren B daha kısadır."),
        10: placeEvidence("zor", 10, "Eski meydan fotoğrafı durağın ne zaman eklendiğini değil, eski görünümü gösteriyor. Bugünkü çizim durağın şimdi bulunduğu yeri gösteriyor. Duyuru kartında “Yeni durak 12 Mayıs’ta açıldı” yazıyor.", "Deniz “Durak bugün nerede ve hangi gün açıldı?” sorusunu cevaplayacak. Hangi iki kaynağı birlikte kullanmalı?", ["Eski fotoğraf ile bugünkü çizim.", "Yalnız eski fotoğraf.", "Eski fotoğraf ile duyuru kartı.", "Bugünkü çizim ile açılış duyurusu."], "Bugünkü çizim ile açılış duyurusu.", "İki bilgi gerekiyor: bugünkü yer ve açılış tarihi. Yeri bugünkü çizim, tarihi duyuru kartı verir. Eski fotoğraf meydanın önceki hâlini gösterir ama bu iki bilgiyi birlikte vermez."),
      },
    },
    "doga-ve-cevre": {
      kolay: {
        2: natureEvidence("kolay", 2, "Elif’in elinde boş, temiz bir metal içecek kutusu var. Toplama kutuları soldan sağa kâğıt, plastik ve metal için etiketlenmiş.", "Elif içecek kutusunu malzemesine göre ayırmak için hangi bölmeye bırakmalı?", ["Soldaki kâğıt bölmesine.", "Ortadaki plastik bölmesine.", "Sağdaki metal bölmesine.", "Bölmelerin dışına, bankın üzerine."], "Sağdaki metal bölmesine.", "Önce eşyanın malzemesine bak: içecek kutusu metal. Sonra aynı malzemenin yazdığı bölmeyi bul. Kâğıt ve plastik bölmeleri başka malzemeler için ayrılmış."),
        5: natureEvidence("kolay", 5, "Okul bahçesinde taze filizler taşlarla çevrili bölümde. A yolu bu bölümün içinden, B yolu taşların dışındaki yürüyüş yolundan geçiyor. İki yol da aynı banka ulaşıyor.", "Toprak banka giderken taze filizlere basmamak için hangi yolu seçmeli?", ["B yolunu; filizlerin çevresinden geçiyor.", "A yolunu; filizlerin arasından geçiyor.", "A yolunu; B yolu banka gitmiyor.", "İki yolu da; ikisi de filizlerin üstünden geçiyor."], "B yolunu; filizlerin çevresinden geçiyor.", "İki yolun da banka ulaştığı görülüyor. A, filizlerin büyüdüğü bölümden geçiyor. B ise bu bölümün dışında kaldığı için filizlere zarar vermeden banka gitmeyi sağlar."),
        7: lifeEvidence("paper-trays", "Sınıfta iki kâğıt kutusu var: “Tekrar kullan” ve “Kâğıt geri dönüşümü”. İlk kutuda yalnız bir yüzü dolu bir kâğıt, ikinci kutuda iki yüzü dolu bir kâğıt var.", "Toprak not yazmak istiyor. Yeni kâğıt harcamadan hangi seçimi yapabilir?", ["Geri dönüşüm kutusundaki iki yüzü dolu kâğıdı seçmek.", "İki kutudaki kâğıtları da çöpe atmak.", "İki yüzü dolu kâğıda yeni bir sayfa yapıştırmak.", "Tekrar kullan kutusundaki kâğıdın boş yüzüne yazmak."], "Tekrar kullan kutusundaki kâğıdın boş yüzüne yazmak.", "İlk kutudaki kâğıdın bir yüzü hâlâ boş. Toprak notunu o yüze yazabilir. Böylece kâğıdı geri dönüşüme göndermeden önce bir kez daha kullanmış olur."),
        8: natureEvidence("kolay", 8, "Sınıf yerleşiminde pencerenin yanında bir sıra aydınlık. Arka sıra gölgede; onun üstündeki lamba açık.", "Öğretmen Toprak’tan lambayı kullanmadan yazısını okuyabileceği bir yer seçmesini istiyor. Görsele göre hangisini seçmeli?", ["Arka sırayı; gölgede olduğu için.", "Arka sırayı; lamba açık olduğu için.", "Sınıfın en karanlık köşesini.", "Pencerenin yanındaki aydınlık sırayı."], "Pencerenin yanındaki aydınlık sırayı.", "Lambanın ışığı arka sırayı aydınlatıyor, ama soru lambayı kullanmadan okunabilecek yeri soruyor. Pencere yanındaki sıraya gün ışığı ulaşıyor. Orada yazı ek aydınlatmaya gerek kalmadan okunabilir."),
        10: natureEvidence("kolay", 10, "İlk çizimde Ece tabağını dolduruyor ve yemek artıyor. İkinci çizimde az alıyor, bitiriyor ve isterse tekrar alıyor; tabakta yemek kalmıyor.", "Bu iki çizim yemek israfını azaltmak için hangi alışkanlığı gösteriyor?", ["Her seferinde tabağı ağzına kadar doldurmayı.", "İlk seferde yiyebileceği kadar almayı.", "Artan yemekleri tabağın kenarına iterek saklamayı.", "İlk tabağı bitirmeden ikinci tabağı almayı."], "İlk seferde yiyebileceği kadar almayı.", "İlk çizimde gereğinden fazla alındığında tabakta yemek kalıyor. İkinci çizimde Ece önce bitirebileceği kadar alıyor. Acıkmaya devam ederse yeniden alabilir; böylece baştan fazla yemek tabakta kalmaz."),
      },
      orta: {
        4: lifeEvidence("quiet-observation", "Park krokisinde kuş yuvası olan ağaç, ağacın yanındaki patika ve uzaktaki gözlem noktası işaretli. Görevli levhasında “Yuvaya yaklaşmadan sessizce izleyin” yazıyor.", "Sınıf kuşları izlemek ve gözlemlerini yazmak istiyor. Hangi plan levhaya uyar?", ["Gözlem noktasından sessizce bakıp gördüklerini not almak.", "Ağacın yanındaki patikada toplanıp yuvayı yakından saymak.", "Sessizce ağacın altına gidip beklemek.", "Gözlem noktasından seslenip kuşları çağırmak."], "Gözlem noktasından sessizce bakıp gördüklerini not almak.", "Levha yuvaya yaklaşmadan sessizce izlemeyi istiyor. Krokide bunun için uzakta bir gözlem noktası var. Oradan sessizce bakıp not almak, kuşları yuvadan çıkarmaya çalışmadan gözlem yapmayı sağlar."),
        5: natureEvidence("orta", 5, "Bahçe gözlem kağıdında sabah toprak kuru, öğle yağmur yağıyor ve okul çıkışında bulunduğu yerdeki toprak ıslak olarak işaretlenmiş.", "Okul çıkışı bahçeye bakan Toprak hangi cümleyi gözlem kâğıdına dayanarak söyleyebilir?", ["Sabah toprak ıslaktı ve öğleden sonra kurudu.", "Öğle yağmuru her gün aynı saatte yağar.", "Gözlenen yerde toprak sabah kuru, yağmurdan sonra ıslaktı.", "Yağmur yağınca bahçenin her köşesi mutlaka aynı ölçüde ıslanır."], "Gözlenen yerde toprak sabah kuru, yağmurdan sonra ıslaktı.", "Sabah satırında kuru toprak, öğle satırında yağmur, çıkışta ıslak toprak var. Bu kayıtlar o gün, bakılan yerde ne görüldüğünü söyler. Bütün bahçenin veya başka günlerin durumunu söylemez."),
        8: natureEvidence("orta", 8, "Bahçede yaprak ve dal toplama şeması: soldaki birikinti yürüyüş yolunun üstünde, sağdakiler yolun dışındaki çalının altında. Levha: “Yol açık kalsın; çalının altına dokunmayın.”", "Temizlik planı hem yürüyüş yolunu açık tutmalı hem de levhaya uymalı. Hangi plan iki koşulu da sağlar?", ["Yoldakileri toplamak, çalının altındakileri bırakmak.", "Çalının altındakileri toplamak, yoldakileri bırakmak.", "Yoldakileri çalıyla birlikte tamamen kaldırmak.", "Yolu ve çalının altını olduğu gibi bırakmak."], "Yoldakileri toplamak, çalının altındakileri bırakmak.", "Yolun üstündeki birikinti geçişi kapatıyor; orası temizlenebilir. Çalının altındakiler yola taşmıyor ve levha o alana dokunulmamasını istiyor. Yalnız yol temizlenirse iki koşul birden karşılanır."),
      },
      zor: {
        5: natureEvidence("zor", 5, "İki sulama planı: A’da boş yol ıslanıyor ve saksıların toprağı kuru; 6 kap su kullanılmış. B’de saksıların toprağı nemli, yol kuru; 3 kap su kullanılmış. Kaplar aynı büyüklükte.", "Saksı toprağını nemlendirip gereksiz su harcamamak için denenen planlardan hangisi seçilmeli?", ["A; daha fazla su kullanmak toprağın nemlendiğini gösterir.", "A; yolun ıslanması saksıların sulandığını gösterir.", "B; yalnızca yol daha hızlı kuruduğu için.", "B; toprak nemlendi ve daha az su kullanıldı."], "B; toprak nemlendi ve daha az su kullanıldı.", "A’nın kullandığı su daha çok ama saksı toprağı kuru kalmış. B’de saksı toprağı nemli ve 6 yerine 3 kap su kullanılmış. Bu denemede B hem işe yarıyor hem de daha az su kullanıyor."),
        10: natureEvidence("zor", 10, "Atık sayım tablosunda önceki ve sonraki cuma için aynı sınıf yazıyor. İlk sayımda 20 öğrenci ve 10 tek kullanımlık bardak, ikinci sayımda 10 öğrenci ve 5 tek kullanımlık bardak var.", "“Öğrenci başına kullanılan tek kullanımlık bardak azaldı” demek doğru mu?", ["Evet; toplam bardak sayısı 10’dan 5’e indi.", "Hayır; iki günde de her iki öğrenciye bir bardak düşüyor.", "Evet; ikinci gün öğrenci sayısının daha az olması israfı kanıtlar.", "Hayır; ikinci gün öğrenci başına daha çok bardak düşüyor."], "Hayır; iki günde de her iki öğrenciye bir bardak düşüyor.", "İlk gün 20 öğrenciye 10 bardak, yani 2 öğrenciye 1 bardak düşüyor. İkinci gün 10 öğrenciye 5 bardak, yine 2 öğrenciye 1 bardak düşüyor. Toplam azalsa da öğrenci başına düşen miktar değişmemiş."),
      },
    },
    "bilim-teknoloji-ve-sanat": {
      kolay: {
        2: workshopEvidence("kolay", 2, "Süsleme şeridinde daire, üçgen, kare sırası iki kez başlıyor: daire, üçgen, kare, daire, üçgen ve bir boşluk.", "Lina aynı şekil sırasını sürdürürse boşluğa hangi şekli çizer?", ["Daire.", "Üçgen.", "Kare.", "Yıldız."], "Kare.", "İlk üç şekil daire, üçgen, kare olarak sıralanmış. İkinci daireden sonra yine üçgen geliyor. Aynı sırayı tamamlayan üçüncü şekil karedir."),
        5: workshopEvidence("kolay", 5, "Atölye masasında teleskop, cetvel ve büyüteç var. Masanın önünde üzerinde ince çizgiler bulunan bir yaprak duruyor.", "Lina, yaprağın ince çizgilerini daha büyük görmek istiyor. Masadaki hangi aracı seçmeli?", ["Büyüteci.", "Cetveli.", "Teleskobu.", "Üç aracı sırayla."], "Büyüteci.", "Cetvel uzunluğu ölçer, teleskop uzak cisimlere bakmak için kullanılır. Yaprak Lina’nın hemen önünde ve ince çizgileri büyütmesi gerekiyor. Büyüteç yakındaki küçük ayrıntıları büyütür."),
        7: lifeEvidence("exhibit-steps", "Atölye planı üç kutu: ilki “Taslağı çiz” ve tamamlandı, ikincisi “Renkleri dene” ve boş, üçüncüsü “Afişi sergile” ve boş.", "Atölye planına göre Lina şimdi ne yapmalı?", ["Taslağın ilk adımını silmeli.", "Afişi hemen sergilemeli.", "Seçtiği renkleri denemeli.", "Afişi toplayıp atölyeyi bitirmeli."], "Seçtiği renkleri denemeli.", "İlk kutuda taslak tamamlandı. Sergileme, renk denemesinden sonra geliyor. Bu nedenle Lina önce renklerin birlikte nasıl göründüğünü denemeli."),
        8: workshopEvidence("kolay", 8, "Ekran okuyuculu bir atölye tabletinin sayfasında üç düğme var: metin boyutunu artır, metni sesli oku, sayfayı yazdır.", "Görseldeki metni ekrana bakmadan dinlemek isteyen bir öğrenci hangi düğmeyi kullanmalı?", ["Metni büyüt düğmesini.", "Yazdır düğmesini.", "Üç düğmeye aynı anda basmalı.", "Hoparlör simgeli oku düğmesini."], "Hoparlör simgeli oku düğmesini.", "Metni büyütmek yazıyı daha görünür yapar, yazdırmak kâğıda aktarır. Öğrenci metni görmek yerine duymak istiyor. Hoparlör simgeli “Sesli oku” düğmesi bu işe yarar."),
        10: workshopEvidence("kolay", 10, "Aynı küp ve perdenin iki çizimi: ilkinde ışık kapalı ve perdede koyu şekil yok. İkincisinde ışık açık, küp ışıkla perde arasında ve perdede koyu bir kare var.", "İkinci çizimde perdedeki karenin oluşmasının nedeni hangisidir?", ["Perdenin kare şeklinde kesilmesi.", "Küpün, kendisine gelen ışığın bir kısmını engellemesi.", "Lambanın söndürülmesi.", "Küpün perdede kendi ışığını üretmesi."], "Küpün, kendisine gelen ışığın bir kısmını engellemesi.", "İkinci çizimde lamba açık ve küp ışıkla perde arasına konmuş. Küp, ışığın bir kısmının perdeye ulaşmasını engelliyor. Perdenin o bölgesi daha koyu kaldığı için gölge oluşuyor."),
      },
      orta: {
        4: lifeEvidence("bridge-model", "Eşit uzunlukta aynı kartondan yapılan iki köprü aynı açıklığa konmuş. Düz karton 2, katlı karton 5 eşit küp taşıdı.", "Sadece bu denemeye dayanarak hangi sonuca ulaşılır?", ["Katlanan her türlü karton her zaman beş küp taşır.", "Bu denemede katlı karton, düz kartondan daha çok küp taşıdı.", "Düz karton hiç yük taşıyamadı.", "Katlı kartonun rengi taşıdığı küp sayısını artırdı."], "Bu denemede katlı karton, düz kartondan daha çok küp taşıdı.", "İki karton aynı malzemeden ve aynı uzunlukta; küpler de eşit. Düz karton 2, katlı karton 5 küp taşıdı. Bu sonuç yalnızca denenen düzenekleri karşılaştırır; her malzeme için aynı olacağını göstermez."),
        5: workshopEvidence("orta", 5, "İki denemede aynı tahta araç, aynı yükseklikteki eğimli yolun aynı noktasından bırakılıyor. A’da alt yüzey keçe ve araç 20 cm ilerliyor; B’de alt yüzey düz karton ve araç 35 cm ilerliyor.", "Lina yalnız alt yüzeyin etkisini karşılaştırmak için denemeyi tekrar edecek. Neleri aynı tutmalı?", ["Yalnız ilerlenen uzaklığı.", "Yalnız alt yüzeyi.", "Aracı, rampanın yüksekliğini ve bırakma noktasını.", "Bırakma noktası ile alt yüzeyi, ama aracı değil."], "Aracı, rampanın yüksekliğini ve bırakma noktasını.", "Karşılaştırılan özellik alt yüzey, bu yüzden keçe ile karton farklı kalmalı. Araç, rampa yüksekliği ve bırakma noktası aynı tutulursa uzaklık farkını yorumlamak kolaylaşır."),
        8: workshopEvidence("orta", 8, "Sergi planında A çalışmasının adı duvarda küçük yazılı ve yalnız renklerle gösterilen bir anahtarı var. B çalışmasının adı büyük yazılı ve renklerin yanında daire, üçgen gibi şekil işaretleri de bulunuyor.", "Ziyaretçilerin başlığı uzaktan okuyabilmesi ve anahtarı yalnız renge bakmadan anlayabilmesi için hangi tasarım daha elverişli?", ["B; başlık büyük, anahtarda renk dışında şekil de var.", "A; renk kullanmak küçük yazıyı herkes için anlaşılır kılar.", "A; yalnız renk kullanmak herkesin anahtarı okumasına yeter.", "B; renkleri kaldırıp küçük harf kullanmayı gerektirir."], "B; başlık büyük, anahtarda renk dışında şekil de var.", "B’nin büyük başlığı uzaktan daha kolay okunur. Şekil işaretleri de ziyaretçiye rengi seçemese bile anahtarı kullanmak için ikinci bir ipucu verir. A bu iki kolaylığı birlikte sunmuyor."),
      },
      zor: {
        5: workshopEvidence("zor", 5, "Sunum için üç görsel kaydı var: A öğrencinin kendi çektiği fotoğraf; B ressamın adı var ama kullanım izni belirtilmemiş; C kullanım izni var ve kullanılan yerde sanatçının adının yazılması isteniyor.", "Lina kendi çekmediği bir görsel kullanacak. İzin bilgisi açık olsun ve görsel sahibinin adı doğru biçimde verilsin istiyor. Hangisini seçmeli?", ["A’yı seçip fotoğrafı kendisinin çekmediğini yazmalı.", "B’yi seçip yalnızca ressamın adını yazmalı.", "C’yi seçip sanatçının adını gizlemeli.", "C’yi seçip sunumda sanatçının adını yazmalı."], "C’yi seçip sunumda sanatçının adını yazmalı.", "A kendi çektiği fotoğraf olduğu için ilk koşula uymaz. B’de adı görmek, kullanım izninin verildiğini göstermez. C’de izin açık, ayrıca sanatçının adını yazma koşulu var. İkisini birlikte uygulamak tüm koşulları karşılar."),
        10: workshopEvidence("zor", 10, "Üç bez örneği aynı boyutta. A ve B’ye 4’er damla su damlatıldı; A’da 1, B’de 3 damlalık su altta kaldı. C’ye 8 damla damlatıldı ve 2 damlalık su altta kaldı.", "A ile B arasında hangi sonuca varılabilir ve C’yi de aynı koşulda karşılaştırmak için ne yapılmalıdır?", ["B daha çok su tuttu; C’ye yeniden 8 damla vermeli.", "A daha çok su tuttu; C’yi de 4 damlayla denemeli.", "A daha çok su tuttu; C’nin sonucunu hiç ölçmemeli.", "A ve B eşit su tuttu; C’ye 2 damla vermeli."], "A daha çok su tuttu; C’yi de 4 damlayla denemeli.", "A ve B aynı miktarda suyla denendi. A’nın altına 1, B’nin altına 3 damla geçtiği için A daha fazla su tuttu. C’ye başta daha fazla su verildi; onu da 4 damlayla denemek karşılaştırmayı eşit koşula getirir."),
      },
    },
  };
  const builders = { kolay: easy, orta: medium, zor: hard };
  const tests = [];
  Object.keys(themes).forEach(function (topic) {
    const theme = themes[topic];
    difficulties.forEach(function (difficulty) {
      const slug = "3-sinif-hayat-bilgisi-" + topic + "-" + difficulty + "-test-1";
      const questions = builders[difficulty](theme).map(function (baseQuestion, index) {
        const authored = authoredByTopic[topic]?.[difficulty]?.[index + 1];
        const question = authored || baseQuestion;
        if (!authored) question.question = "3. sınıf " + difficulty + ": " + question.question;
        question.id = index + 1;
        if (question.visual) {
          question.image = "images/tests/" + slug + "-soru-" + (index + 1) + ".svg";
          question.imageAlt = question.visual.title;
        }
        return question;
      });
      tests.push({
        classLevel: 3,
        subject: "hayat-bilgisi",
        subjectName: "Hayat Bilgisi",
        topic: topic,
        topicName: theme.name,
        difficulty: difficulty,
        testNumber: 1,
        slug: slug,
        pageUrl: "tests/" + slug + ".html",
        questions: questions
      });
    });
  });

  // Yaşam alanlarını koruma gerekçesini geri dönüşümle karıştıran tek soruyu düzelt.
  const habitatTest = tests.find(test => test.slug === '3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1');
  if (!habitatTest || habitatTest.questions.length !== 10) throw new Error('Yaşam alanı testi bulunamadı');
  Object.assign(habitatTest.questions[5], {
    question: 'Canlıların yaşam alanlarını bozmamaya neden özen göstermeliyiz?',
    choices: [
      'Canlıların su, besin ve barınak bulmasına yardımcı olmak için',
      'Bütün canlıların aynı besinle beslenmesini sağlamak için',
      'Her canlının yalnızca aynı yerde yaşamasını sağlamak için',
      'Doğadaki bütün bitkileri tek türe dönüştürmek için'
    ],
    correctAnswer: 0,
    explanation: 'Yaşam alanları canlılara su, besin ve barınak sağlayabilir. Bu alanları korumak, canlıların ihtiyaçlarını karşılamasına yardımcı olur.'
  });
  window.TESTCOZ_TESTS = (window.TESTCOZ_TESTS || []).concat(tests);
})();
