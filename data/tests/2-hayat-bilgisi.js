/* 2. sınıf Hayat Bilgisi testleri — Türkiye Yüzyılı Maarif Modeli konu kapsamı. */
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
      q("2. sınıf " + t.name + " konusunda uyulması gereken doğru kural hangisidir?", [t.rule, t.wrong, "uyarıları görmezden gelmek", "ortak eşyalara zarar vermek"], t.rule, "“" + t.rule + "” güvenli ve saygılı bir kuraldır."),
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
      q("2. sınıf " + t.name + " konusunda hem haklara hem sorumluluklara uygun davranış hangisidir?", [t.responsibility, t.wrong, "yalnız kendi isteğini düşünmek", "ortak kuralları yok saymak"], t.responsibility, "Haklar kullanılırken sorumluluklar da yerine getirilmelidir."),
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

  const safetyBanks = {
    kolay: [
      { ...q("Yemekten önce hangi öğrencinin el yıkama yöntemi daha uygundur?", ["Ada", "Ege", "İkisi de", "Hiçbiri"], "Ada", "Ada yemekten önce ellerini su ve sabunla yıkadı. Ege’nin elleri yalnızca suyla durulandı. Dışarıdan geldikten sonra sabun kullanmak ellerdeki kir ve mikropları uzaklaştırmaya yardımcı olur."), image: "images/tests/g2-safety-wash-compare.svg", imageAlt: "Ada kartında Su ve sabunla yıkadı; Ege kartında Yalnız suyla duruladı yazıyor." },
      { ...q("Çocuk işaretli geçitte bekliyor. Görseldeki yaya ışığına göre ne yapmalı?", ["Yoldaki çizgilerin üstüne çıkmalı.", "Kaldırımda beklemeli.", "Yol boş görünürse ışığı önemsememeli.", "Bisiklet yolunu aramalı."], "Kaldırımda beklemeli.", "Yaya ışığında kırmızı, duran insan simgesi var. Bu, geçişe başlanmayacağını gösterir. Çocuk kaldırımda kalmalı ve geçişe izin verilmesini beklemeli."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-kolay-test-1-soru-2.svg", imageAlt: "Çocuk çizgili yolun yanında kaldırımda. Yolun karşısındaki ışıkta kolları aşağı bakan kırmızı bir insan simgesi yanıyor." },
      q("Yatmadan önce uykusu gelen Ekin, oyuna devam etmek ile o gün için oyunu kapatmak arasında kalıyor. Yeterince uyuyabilmek için hangisi daha uygun?", ["Oyunu yatağında açık bırakmak", "Yatma saatini her gece biraz geciktirmek", "Oyunu kapatıp yatma saatinde dinlenmek", "Şimdi uykusunu erteleyip sabah daha erken kalkmak"], "Oyunu kapatıp yatma saatinde dinlenmek", "Dinlenmeye zaman ayırmak için oyunu sonlandırabilir. Düzenli bir yatma saati çocuğun yeterli uyku almasına yardımcı olur."),
      { ...q("Bu mesajı gönderen kişiyi Elif tanımıyor. Elif ne yapmalı?", ["Şifreyi göndermeden önce ödülü sormalı.", "Yalnız şifrenin bir kısmını göndermeli.", "Şifreyi farklı bir sohbetten yazmalı.", "Şifreyi paylaşmadan mesajı bir aile büyüğüne göstermeli."], "Şifreyi paylaşmadan mesajı bir aile büyüğüne göstermeli.", "Bir oyunun şifresi kişisel bilgidir. Ödül sözü şifre paylaşmayı güvenli kılmaz. Elif cevap vermeden güvendiği bir yetişkinden yardım alabilir."), image: "images/tests/g2-safety-password-message.svg", imageAlt: "Tanımadığın oyuncu başlıklı mesajda ödül sözü verilip oyun şifresi isteniyor." },
      { ...q("Ada yaya olarak işaretli geçidi arıyor. Hangi levhayı araması uygun?", ["A", "B", "İkisi de aynı yeri gösterir.", "Hiçbiri yol işareti değildir."], "B", "B’de çizgili zeminin üzerinde yürüyen bir insan var: bu yaya geçidini gösterir. A’daki mavi yuvarlakta bisiklet var; işaret bisiklet yoluyla ilgilidir."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-kolay-test-1-soru-5.svg", imageAlt: "A: mavi bir dairenin içinde beyaz bisiklet çizimi. B: mavi bir karenin içinde beyaz üçgen ve çizgili zeminin üzerinde yürüyen koyu insan figürü." },
      q("Sınıftaki su şişeleri birbirine benziyor. Defne kendi şişesini bulamıyor. Sağlıklı ve saygılı davranış hangisi?", ["Bir arkadaşının şişesinden sormadan içmek", "Öğretmeninden kendi şişesini bulmak için yardım istemek", "Şişeleri sırayla açıp tatlarına bakmak", "En dolu şişenin kendisininki olduğunu düşünmek"], "Öğretmeninden kendi şişesini bulmak için yardım istemek", "Kendi şişesinden içmek, aynı ağızlığı paylaşmaktan kaçınmasını sağlar. Şişeler karıştıysa bir yetişkinin yardımıyla kendi şişesini bulabilir."),
      { ...q("Sınıfta acil durum konuşması canlandırılıyor. Kartlardan hangisi görevliye olayın nerede olduğunu bildirir?", ["A", "B", "C", "Üçünde de yer bilgisi var."], "C", "‘Parkın ana kapısında’ bir yer tarifidir. ‘Az önce’ zamanı, ‘Bir kişi düştü’ ise ne olduğunu anlatır. Yer bilgisi yardımın doğru noktaya yönelmesini sağlar."), image: "images/tests/g2-safety-location-card.svg", imageAlt: "A kartında Az önce oldu, B kartında Bir kişi düştü, C kartında Parkın ana kapısında yazıyor." },
      { ...q("Okulda el yıkama afişi hazırlanıyor. Boş bırakılan ikinci adıma ne yazılmalı?", ["Ellerimi havluyla kurularım.", "Ellerimi sabunla ovuştururum.", "Musluğu kapatıp giderim.", "Ellerimi kıyafetime silerim."], "Ellerimi sabunla ovuştururum.", "Eller ıslatıldıktan sonra sabunla ovuşturulur. En son temiz suyla durulanır ve kurulanır. Ovuşturma, sabunun ellerin her yerine ulaşmasına yardımcı olur."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-kolay-test-1-soru-8.svg", imageAlt: "Afişte birinci adım elleri ıslatmak, ikinci adım boş, üçüncü adım durulayıp kurulamak." },
      q("Bir arkadaşı Melis’e oyun sohbetinde ev adresini yazmasını söylüyor. Grup kalabalık. Melis’in en güvenli seçimi hangisi?", ["Ev numarasını yazıp sokak adını gizlemek", "Adresi kısa süre yazıp sonra silmek", "Adresi sohbete yazmamak ve gerekirse aile büyüğüne danışmak", "Adresi sadece grubun en yeni üyesine yazmak"], "Adresi sohbete yazmamak ve gerekirse aile büyüğüne danışmak", "Ev adresi kişisel bilgidir. Bir mesaj silinmeden önce başkaları tarafından görülebilir. Melis adresi yazmayarak ve bir aile büyüğünden yardım isteyerek bilgisini korur."),
      { ...q("Görselde iki kişi farklı etkinlikler yapıyor. Kim gününe hareket katıyor?", ["Aras", "Duru", "İkisi de", "Hiçbiri"], "Duru", "Duru açık alanda yürüyüş yapıyor. Yürüyüş bedenin hareket ettiği bir etkinliktir. Aras’ın masa başında çizim yapması farklı bir etkinliktir ve yürüyüşün yerini tutmaz."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-kolay-test-1-soru-10.svg", imageAlt: "Aras kartında Oturup resim çiziyor; Duru kartında Bahçede yürüyor yazıyor." }
    ],
    orta: [
      { ...q("İki öğrencinin sabahı farklı, ama ikisi de aynı saatte kalkıyor. Hangisinin akşamı uyku için daha çok zaman bırakıyor?", ["Aslı’nın", "Kerem’in", "İkisi aynı sürede uyuyabilir.", "Kartlardan karşılaştırılamaz."], "Aslı’nın", "İkisi saat 7’de kalkıyor. Aslı saat 9’da, Kerem saat 11’de yatağa gidiyor. Daha erken yatmak, aynı kalkış saatinden önce uyumak için daha çok zaman bırakır."), image: "images/tests/g2-safety-sleep-window.svg", imageAlt: "Aslı gecesi 21.00’de yatıp sabah 07.00’de kalkıyor. Kerem gecesi 23.00’te yatıp sabah 07.00’de kalkıyor." },
      { ...q("İki çocuk aynı yaya levhasını görüyor. Hangisi kaldırımda beklemenin nedenini doğru açıklıyor?", ["A, çünkü geçit levhası otomobilleri hemen durdurur.", "B, çünkü araç durmadan güvenle yola çıkılamaz.", "A, çünkü çizgili yol yalnız yürüyenler içindir.", "İkisi de, çünkü aracın hareketi önemli değildir."], "B, çünkü araç durmadan güvenle yola çıkılamaz.", "Levha ve çizgiler geçiş yerini gösterir; bir aracın durduğunu kanıtlamaz. B önce kaldırımda kalıp yaklaşan aracın tamamen durmasını bekliyor."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-orta-test-1-soru-2.svg", imageAlt: "A kartında araç yaklaşırken hemen çizgilere basılıyor. B kartında araç yaklaşırken kaldırımda bekleniyor." },
      q("Çevrim içi oyunda bir oyuncu yalnızca “Hangi takımı seçtin?” diye soruyor. Sonra “Adresini de yaz, aramızda kalsın.” diyor. İkinci soru neden farklı?", ["Daha kısa olduğu için", "Oyunla ilgisi olmayan özel bir bilgi istediği için", "Yazıyla geldiği için", "Oyuncu bir takım adı kullandığı için"], "Oyunla ilgisi olmayan özel bir bilgi istediği için", "Bir oyun takımı seçmekle ev adresini paylaşmak aynı şey değildir. Adres kişiseldir; ‘aramızda kalsın’ sözü onu paylaşmayı güvenli kılmaz."),
      { ...q("Bora şimdi yemeğe oturacak. Çizelgedeki sıraya göre yemekten önce ne yapması uygun?", ["Tekrar su ve sabunla yıkamak", "Az önce yıkadığı için yeniden yıkamamak", "Yalnız parmak uçlarını montuna silmek", "Yemekten sonraya bırakmak"], "Tekrar su ve sabunla yıkamak", "İlk yıkama, eller daha sonra kirlendiğinde yeterli değildir. Yemekten önce yeniden su ve sabunla yıkayarak kirin yiyeceğe bulaşmasını önlemeye yardımcı olur."), image: "images/tests/g2-safety-wash-again.svg", imageAlt: "Önce ellerini sabunla yıkadığı, sonra çamurlu topunu aldığı gösteriliyor." },
      { ...q("Sınıfta bir acil arama canlandırılıyor. Çocuğun ilk cümlesinde yardımın doğru yere yönelmesi için hangi temel bilgi eksik?", ["Olayın ne olduğu", "Yer bilgisi", "Kaç kişinin etkilendiği", "Arayanın o anda konuştuğu"], "Yer bilgisi", "Çocuk bir kişinin düştüğünü ve yardıma ihtiyacı olduğunu söylemiş. Ama nerede olduğunu söylememiş. Görevliye bildiği yeri veya yakındaki ayırt edici noktayı tarif etmesi gerekir."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-orta-test-1-soru-5.svg", imageAlt: "Çocuk Bir kişi düştü ve Yardıma ihtiyacı var diyor. Görevli Söylediğini anladım diyor; hiçbir yer adı verilmemiş." },
      q("Bir oyundaki rahatsız edici mesaj Defne’yi endişelendiriyor. Defne sohbetten çıktı ama mesajı gönderen kişi yeniden yazdı. Güvenli sonraki adım hangisi?", ["Kişiyi tek başına bulmaya çalışmak", "Durumu güvendiği bir yetişkine anlatmak", "Yanıt verip neden mesaj attığını sormak", "Hesap bilgilerini verip mesajların kesilmesini istemek"], "Durumu güvendiği bir yetişkine anlatmak", "Defne yanıt vermek veya sorunu tek başına çözmek zorunda değil. Güvendiği bir yetişkinle durumu paylaşabilir ve gerekiyorsa engelleme veya bildirme konusunda yardım alabilir."),
      { ...q("Sınıf çıkışında iki yol levhası görülüyor. Bisikletlilere ayrılan yolu hangi işaretten tanırsın?", ["A levhasından", "B levhasından", "Her ikisi de aynı yolu gösterir.", "İşaretin üzerindeki çizimin önemi yoktur."], "B levhasından", "B’deki bisiklet simgesi bisikletlilere ayrılan yolu tanıtır. A’daki çizgiler üzerinde yürüyen kişi, yayaların karşıya geçtiği yeri gösterir."), image: "images/tests/g2-safety-cycle-sign.svg", imageAlt: "A mavi karede beyaz üçgen ve çizgiler üzerinde yürüyen kişi; B mavi dairede beyaz bisiklet çizimi." },
      { ...q("İki taslak mesajdan hangisi yalnızca dersle ilgili bilgi verir ve kişisel bilgi paylaşmaz?", ["Yalnız A", "Yalnız B", "İkisi de", "Hiçbiri"], "Yalnız A", "A yalnızca kitabın açılacağı sayfayı söylüyor. B ev adresini yazmayı öneriyor. Ödev için sayfa bilgisi yeterlidir; ev adresi kişisel bilgidir."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-orta-test-1-soru-8.svg", imageAlt: "A taslağında Kitabın 24. sayfasını aç yazıyor. B taslağında Ev adresimi sohbete yazayım yazıyor." },
      q("Bir öğrenci yanlışlıkla 112’yi aradı ve görevli telefonu açtı. Ne yapması uygun?", ["Konuşmadan hemen kapatıp tekrar aramak", "Bir acil durum uydurmak", "Yanlışlıkla aradığını söyleyip görevliyi dinlemek", "Başka birini aramış gibi konuşmak"], "Yanlışlıkla aradığını söyleyip görevliyi dinlemek", "112 acil yardım içindir. Yanlış arama olduysa görevliye bunu açıkça söylemek, gerçek bir acil durum olup olmadığını anlamasına yardımcı olur."),
      { ...q("Okul kulübü tek bir alışkanlığı üç gün boyunca izledi. Görseldeki bilgilerle hangi yargı desteklenir?", ["Ada her gece aynı saatte uyudu.", "Ada üç gün yemekten önce ellerini sabunla yıkadı.", "Ada üç gün de öğle yemeğinde aynı yemeği yedi.", "Ada okula her gün yürüyerek geldi."], "Ada üç gün yemekten önce ellerini sabunla yıkadı.", "Takip çizelgesi yalnız öğle yemeği öncesi sabun kullanımını ölçüyor. Üç günün üçünde de ‘yıkadı’ yazıyor. Uyku, yemek türü ve ulaşım hakkında bilgi vermiyor."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-orta-test-1-soru-10.svg", imageAlt: "Öğle öncesi el yıkama çizelgesinde Pazartesi, Salı ve Çarşamba satırlarının hepsinde Sabunla yıkadı yazıyor." }
    ],
    zor: [
      q("Beden eğitimi sonrası herkes kendi su şişesini kullanacak. İki şişenin üzerinde aynı baş harf var. Nil hangisinin kendisine ait olduğundan emin değil. Nasıl karar vermesi en uygun?", ["Bir şişeden içip tadına göre seçmeli.", "Bir yetişkinle etiketi kontrol edip kendi şişesini bulmalı.", "Arkadaşının şişesini izin almadan kullanmalı.", "İkisini sırayla açıp denemeli."], "Bir yetişkinle etiketi kontrol edip kendi şişesini bulmalı.", "Aynı baş harf şişenin kime ait olduğunu göstermez. Bir öğretmenle işareti veya etiketi kontrol etmek yanlış şişeyi kullanmayı önler."),
      { ...q("Ada kaldırımdan park tarafına geçecek. Haritada hangi rota işaretli yaya geçidinden geçiyor ve Ada geçişten önce ne yapmalı?", ["A, çizgiler olmasa da hiç beklemeden yürümeli.", "B, geçit çizgisinde de olsa trafiği kontrol etmeli.", "A, yol daha kısa diye araçlara bakmasına gerek yok.", "B, çizgiler araçların durduğunu gösterdiği için hemen koşmalı."], "B, geçit çizgisinde de olsa trafiği kontrol etmeli.", "B rotası kaldırım boyunca ilerleyip çizgili yaya geçidine ulaşıyor; A doğrudan yola çıkıyor. Geçit güvenli yeri gösterir, trafiğin durduğunu tek başına göstermez."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-zor-test-1-soru-2.svg", imageAlt: "A yolu başlangıçtan düz gidip yolun çizgisiz bölümünü geçiyor. B yolu kaldırımda sağa dönüp beyaz şeritli geçitten park tarafına ulaşıyor." },
      null,
      q("Ödevi konuştuğu sınıf grubundaki bir kişi, Zeynep’ten bir arkadaşının fotoğrafını izinsiz yüklemesini istedi. En güvenli ve saygılı cevap hangisi?", ["Fotoğrafı yalnız grup yöneticisine vermek", "Fotoğrafı paylaşmamak; gerekiyorsa bir yetişkine danışmak", "Fotoğrafı kısa süre koyup sonra silmek", "Fotoğrafı gönderip kimseye göstermemelerini istemek"], "Fotoğrafı paylaşmamak; gerekiyorsa bir yetişkine danışmak", "Arkadaşının fotoğrafı da kişisel bilgidir. Grup üyelerinin kim olduğunu bilmek, izinsiz paylaşımı güvenli veya doğru yapmaz."),
      { ...q("İki beslenme kutusundaki çeşitleri karşılaştır. Hangisi iki farklı tür yiyecek içeriyor?", ["A, çünkü iki paket var.", "B, çünkü elma ve yoğurt farklı yiyecekler.", "İkisi de, çünkü kutulardaki parça sayısı eşit.", "Hiçbiri, çünkü kutular aynı boyda."], "B, çünkü elma ve yoğurt farklı yiyecekler.", "A’da iki ayrı paket var ama ikisi de kraker. B’de bir elma ve bir yoğurt var. Yiyecek çeşitlerini karşılaştırmak için parça sayısına değil, her parçanın türüne bakarız."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-zor-test-1-soru-5.svg", imageAlt: "A kutusunda iki kraker paketi var. B kutusunda bir elma ve bir yoğurt var." },
      q("Çocuk sınıftaki canlandırmada görevliye kesin olarak bilmediği kişi sayısını söylemekten çekiniyor. Hangisi en doğru hareket?", ["Görevliye rastgele bir sayı söylemek", "Emin olduğu bilgiyi söyleyip emin olmadığı ayrıntıyı belirtmek", "Yalnızca en büyük sayıyı söylemek", "Görevli konuşurken telefonu kapatmak"], "Emin olduğu bilgiyi söyleyip emin olmadığı ayrıntıyı belirtmek", "Yardım ekibine yanlış sayı vermek yerine gördüğünü kısa ve açık anlatabilir. Bilmediği bir ayrıntıyı tahmin etmeden belirtip görevlinin sorularını dinler."),
      null,
      { ...q("Park krokisindeki kırmızı işaret bir canlandırmadaki olay yerini gösteriyor. Görevliye en açık yer tarifi hangisidir?", ["Parkın içinde bir yerde.", "Parkın 1. kapısının dışında.", "Parkın 2. kapısından girince, düz yol üzerinde.", "Oyun alanından uzak bir yerde."], "Parkın 2. kapısından girince, düz yol üzerinde.", "Olay işareti parkın içinde ve 2. kapıdan gelen yolun üstünde. Bir kapı numarası ve yol bilgisi, yalnızca ‘parkta’ demekten daha belirgin bir tarif verir."), image: "images/tests/2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-zor-test-1-soru-8.svg", imageAlt: "Parkın üstünde 1. kapı, altında 2. kapı, sağında oyun alanı var. Kırmızı Olay işareti 2. kapının hemen içindeki düz yol üzerinde." },
      q("Spor günü için hazırlanırken Duru hem hareket etmek hem de dinlenmek istiyor. Hangi plan ikisini de gözetiyor?", ["Gece geç yatıp sabah okulda spor yapmamak", "Uykusunu azaltıp sabah daha uzun koşmak", "Zamanında yatıp ertesi gün yaşına uygun oyuna katılmak", "Hareket etmek için uyku saatinin tamamını kullanmak"], "Zamanında yatıp ertesi gün yaşına uygun oyuna katılmak", "Uykuya ayırdığı zamanı korur ve ertesi gün hareket eder. Sağlıklı alışkanlıklar birbirinin yerine geçmez; birlikte sürdürülebilir."),
      null
    ]
  };

  const builders = { kolay: easy, orta: medium, zor: hard };
  const tests = [];
  Object.keys(themes).forEach(function (topic) {
    const theme = themes[topic];
    difficulties.forEach(function (difficulty) {
      const slug = "2-sinif-hayat-bilgisi-" + topic + "-" + difficulty + "-test-1";
      const authored = topic === "sagligim-ve-guvenligim" && safetyBanks[difficulty];
      const source = authored && difficulty !== "zor" ? authored : builders[difficulty](theme);
      const questions = source.map(function (original, index) {
        const question = (authored && authored[index]) || original;
        question.id = index + 1;
        if (question.visual) {
          question.image = "images/tests/" + slug + "-soru-" + (index + 1) + ".svg";
          question.imageAlt = question.visual.title;
        }
        return question;
      });
      tests.push({
        classLevel: 2,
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

  window.TESTCOZ_TESTS = (window.TESTCOZ_TESTS || []).concat(tests);
})();
