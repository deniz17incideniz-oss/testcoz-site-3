/* 1. sınıf Matematik testleri — Türkiye Yüzyılı Maarif Modeli tema kapsamı.
   Görsel tanımları scripts/generate-test-assets.mjs tarafından özgün SVG dosyalarına dönüştürülür. */
(function () {
  const difficulties = ["kolay", "orta", "zor"];

  function visual(type, title, data) {
    return { type: type, title: title, data: data };
  }

  function q(question, choices, correct, explanation, picture) {
    const correctAnswer = choices.indexOf(correct);
    if (correctAnswer < 0) throw new Error("Doğru cevap seçeneklerde yok: " + question);
    return { question: question, choices: choices, correctAnswer: correctAnswer, explanation: explanation, image: null, visual: picture || null };
  }

  function moneyCardQuestion(name, alt, question, choices, correct, explanation) {
    return { ...q(question, choices, correct, explanation), image: "images/tests/g1-money-" + name + ".svg", imageAlt: alt };
  }

  function shapeEvidenceQuestion(name, alt, question, choices, correct, explanation) {
    return { ...q(question, choices, correct, explanation), image: "images/tests/g1-shape-" + name + ".svg", imageAlt: alt };
  }

  const banks = {
    "sayilar-ve-nicelikler": {
      kolay: [
        q("Sınıf kitaplığının alt rafında 8, üst rafında 6 hikâye kitabı var. Hangi rafta daha çok kitap vardır?", ["Alt raf", "Üst raf", "İki raf eşit", "Belli değil"], "Alt raf", "8, 6'dan büyüktür; alt rafta daha çok kitap vardır."),
        q("Oyun panosundaki mavi noktaları dikkatle say. Panoda kaç mavi nokta vardır?", ["7", "8", "9", "10"], "9", "Noktaları birer birer sayınca 9 nokta bulunur.", visual("dots", "Mavi noktalar", { groups: [{ label: "Mavi", count: 9 }] })),
        q("Ece, sınıf sırasındaki sayı kartlarını 11, 12, 13 diye dizdi. Sıradaki karta hangi sayı gelmelidir?", ["10", "12", "14", "15"], "14", "Sayılar birer artıyor; 13'ten sonra 14 gelir."),
        q("Bahçedeki yarışta Deniz üçüncü, Eylül dördüncü oldu. Deniz'in hemen önündeki çocuk kaçıncıdır?", ["Birinci", "İkinci", "Üçüncü", "Dördüncü"], "İkinci", "Üçüncü sıranın hemen önünde ikinci sıra vardır."),
        q("Sayı doğrusunda kurbağa 5'ten başlayıp bir adım ileri gidiyor. Hangi sayıya ulaşır?", ["4", "5", "6", "7"], "6", "5'ten bir sayı ileri gidince 6'ya ulaşılır.", visual("numberLine", "Bir adım ileri", { start: 0, end: 10, marks: [5, 6], arrow: [5, 6] })),
        q("Bir kutuda 10 sarı, diğer kutuda 10 yeşil boncuk var. Kutulardaki boncuk sayıları için hangisi doğrudur?", ["Sarılar daha çok", "Yeşiller daha çok", "Sayıları eşit", "İkisi de boş"], "Sayıları eşit", "Her iki kutuda da 10 boncuk olduğu için sayıları eşittir."),
        q("Mert 20'den geriye doğru 20, 19, 18 diye sayıyor. Sıradaki sayı hangisidir?", ["16", "17", "19", "21"], "17", "Geriye sayarken her adımda 1 azalır; 18'den sonra 17 gelir."),
        q("Şekil örüntüsünde kırmızı, mavi, kırmızı, mavi kutular sıralanıyor. Sıradaki kutu hangi renkte olmalıdır?", ["Kırmızı", "Mavi", "Yeşil", "Sarı"], "Kırmızı", "Renkler kırmızı-mavi biçiminde tekrar eder.", visual("pattern", "Renk örüntüsü", { items: ["red", "blue", "red", "blue", "?"] })),
        q("Oyuncak trenin vagonlarında 15, 16 ve 17 yazıyor. 16 sayısı hangi iki sayının arasındadır?", ["14 ile 15", "15 ile 17", "16 ile 18", "17 ile 19"], "15 ile 17", "Sayı sırasına göre 16, 15 ile 17 arasındadır."),
        q("Sepetteki toplar küçük gruplara ayrılmıştır. İki grupta dörder, son grupta bir top vardır. Toplam kaç top vardır?", ["7", "8", "9", "10"], "9", "4, 4 ve 1 top birlikte 9 top eder.", visual("dots", "Top grupları", { groups: [{ label: "1. grup", count: 4 }, { label: "2. grup", count: 4 }, { label: "3. grup", count: 1 }] }))
      ],
      orta: [
        q("Kütüphane görevlisi 14 numaralı kitabı, 13 ile 15 numaralı kitapların arasına koymak istiyor. Bu yerleştirme için hangisi doğrudur?", ["14, 13'ten önce gelir", "14, 13 ile 15 arasına gelir", "14, 15'ten sonra gelir", "14 en başa gelir"], "14, 13 ile 15 arasına gelir", "Sayı sırası 13, 14, 15 biçimindedir."),
        q("Görselde iki kalem kutusundaki çıkartmalar gösteriliyor. Mor kutuda kırmızı kutudan kaç tane daha fazla çıkartma vardır?", ["1", "2", "3", "4"], "2", "Mor kutuda 9, kırmızı kutuda 7 çıkartma vardır; aradaki fark 2'dir.", visual("dots", "Çıkartma kutuları", { groups: [{ label: "Mor kutu", count: 9 }, { label: "Kırmızı kutu", count: 7 }] })),
        q("Sınıf sayma oyununda çocuklar 5, 10, 15 diye söylüyor. Aynı kurala göre sıradaki sayı hangisidir?", ["16", "18", "20", "25"], "20", "Sayılar beşer artıyor; 15'ten sonra 20 gelir."),
        q("Bir sırada Arda baştan 5. sıradadır. Arda'nın hemen arkasındaki çocuk baştan kaçıncıdır?", ["3.", "4.", "5.", "6."], "6.", "Beşinci sıranın hemen arkasında altıncı sıra vardır."),
        q("Sayı doğrusunda kuş 12'den başlayıp ikişer ileri iki sıçrama yapıyor. Sonunda hangi sayıya konar?", ["14", "15", "16", "18"], "16", "12'den sonra 14'e, sonra 16'ya ulaşır.", visual("numberLine", "İkişer ileri", { start: 10, end: 20, marks: [12, 14, 16], arrow: [12, 14, 16] })),
        q("Öğretmen 18 düğmeyi sayarken bir kısmını beşerli grupladı: 5, 10, 15. Geriye kaç düğme kalır?", ["2", "3", "4", "5"], "3", "15'ten 18'e ulaşmak için 3 düğme daha gerekir."),
        q("Bir sayı 9'dan büyük, 12'den küçüktür. Bu sayı hangisi olabilir?", ["8", "9", "10", "13"], "10", "10, 9'dan büyük ve 12'den küçüktür."),
        q("Görseldeki örüntüde her adımda nokta sayısı bir artıyor. Soru işaretinin yerine kaç nokta gelmelidir?", ["3", "4", "5", "6"], "5", "Örüntü 2, 3, 4 diye birer artar; sonraki adım 5'tir.", visual("dots", "Artan örüntü", { groups: [{ label: "1", count: 2 }, { label: "2", count: 3 }, { label: "3", count: 4 }, { label: "?", count: 5 }] })),
        q("Ela 20'den geriye ikişer sayarken 20, 18, 16, 14 dedi. Ela'nın sıradaki söylemesi gereken sayı hangisidir?", ["10", "11", "12", "13"], "12", "İkişer geriye sayınca 14'ten sonra 12 gelir."),
        q("Panoda 6 yıldız, 8 daire ve 6 üçgen vardır. Hangi iki şeklin sayısı eşittir?", ["Yıldız ve daire", "Daire ve üçgen", "Yıldız ve üçgen", "Üçü de eşit"], "Yıldız ve üçgen", "Yıldızlar ve üçgenler altışar tanedir.", visual("chart", "Şekil sayıları", { items: [{ label: "Yıldız", value: 6 }, { label: "Daire", value: 8 }, { label: "Üçgen", value: 6 }] }))
      ],
      zor: [
        q("Bir sayı 10'dan büyük, 15'ten küçük ve çift sayma sırasında söyleniyor. Bu koşullara uyan sayı hangisidir?", ["11", "12", "13", "15"], "12", "12, 10 ile 15 arasındadır ve ikişer sayarken söylenir."),
        q("Sayı doğrusunda tavşan önce 7'den 10'a, sonra aynı uzunlukta bir sıçrama daha yapıyor. Tavşan hangi sayıya ulaşır?", ["11", "12", "13", "14"], "13", "İlk sıçrama 3 birimdir; 10'a 3 eklenince 13 olur.", visual("numberLine", "Eşit sıçramalar", { start: 5, end: 15, marks: [7, 10, 13], arrow: [7, 10, 13] })),
        q("Sınıf panosundaki sayı dizisinde 4, 6, 8, ?, 12 yazıyor. Boş yere gelecek sayı ile 12 arasında kaç sayı vardır?", ["Hiç", "1", "2", "3"], "1", "Boş yere 10 gelir; 10 ile 12 arasında yalnızca 11 vardır."),
        q("Yarışta Selin baştan 4., sondan 3. sıradadır. Selin'in önünde ve arkasında bulunan çocukların toplamı kaçtır?", ["4", "5", "6", "7"], "5", "Selin'in önünde 3, arkasında 2 çocuk vardır; toplam 5 çocuk."),
        q("Üç kutuda sırasıyla 5, 7 ve 9 taş vardır. Her kutuya aynı kuralla taş eklenirse dördüncü kutuda kaç taş olmalıdır?", ["10", "11", "12", "14"], "11", "Taş sayıları ikişer artıyor: 5, 7, 9, 11.", visual("dots", "Taş kutuları", { groups: [{ label: "1", count: 5 }, { label: "2", count: 7 }, { label: "3", count: 9 }, { label: "4", count: 11 }] })),
        q("Bir sayı kartı 16'dan önce, 14'ten sonra geliyor. Karttaki sayının bir eksiği kaçtır?", ["13", "14", "15", "16"], "14", "14 ile 16 arasındaki sayı 15'tir; 15'in bir eksiği 14'tür."),
        q("Nehir 100'e kadar onar sayarken bir kartı ters çevirdi: 30, 40, ?, 60. Ters çevrilen kartta hangi sayı vardır?", ["45", "50", "55", "70"], "50", "Onar sayma dizisi 30, 40, 50, 60'tır."),
        q("Şekil örüntüsünde bir üçgen, iki daire, bir üçgen, iki daire biçimi tekrar ediyor. Görseldeki boş iki yere sırayla ne gelmelidir?", ["Üçgen-daire", "Daire-üçgen", "İki üçgen", "İki daire"], "Üçgen-daire", "Tekrar eden bölüm üçgen, daire, dairedir; boşluklar üçgen ve daire ile başlar.", visual("pattern", "Tekrar eden örüntü", { items: ["triangle", "circle", "circle", "triangle", "circle", "circle", "?", "?"] })),
        q("Bir torbadaki bilyelerin sayısı 20'den azdır. Beşer sayınca 15'ten sonra yalnız 2 bilye kalıyor. Torbada kaç bilye vardır?", ["15", "16", "17", "18"], "17", "15 bilyeye kalan 2 bilye eklenir; toplam 17 olur."),
        q("Grafikte kırmızı kart 12, mavi kart 15, yeşil kart 13 kez seçilmiştir. En çok ve en az seçilenler arasındaki sayı farkı kaçtır?", ["1", "2", "3", "4"], "3", "En çok 15, en az 12'dir; aralarında 3 vardır.", visual("chart", "Seçilen kartlar", { items: [{ label: "Kırmızı", value: 12 }, { label: "Mavi", value: 15 }, { label: "Yeşil", value: 13 }] }))
      ]
    },

    "uzunluk-ve-kutle-olcme": {
      kolay: [
        q("Sınıfta kalemin boyunu ölçmek isteyen Ada, kalemden çok daha büyük bir adım yerine küçük ataşlar kullanıyor. Ada neden doğru bir araç seçmiştir?", ["Ataş renkli olduğu için", "Ataş kaleme uygun büyüklükte olduğu için", "Adım daha kısa olduğu için", "Kalem ağır olduğu için"], "Ataş kaleme uygun büyüklükte olduğu için", "Küçük nesneler, uygun büyüklükte eş birimlerle ölçülür."),
        q("Görseldeki iki kurdeleden hangisi daha uzundur?", ["Mavi kurdele", "Sarı kurdele", "İkisi eşit", "Belli değil"], "Mavi kurdele", "Mavi kurdele görselde daha uzun çizilmiştir.", visual("bars", "Kurdeleler", { items: [{ label: "Mavi", value: 9 }, { label: "Sarı", value: 6 }] })),
        q("Efe, kitabının uzunluğunu aynı boydaki silgileri uç uca koyarak ölçüyor. Silgilerin arasında boşluk bırakmaması neden önemlidir?", ["Kitap ağırlaşmasın diye", "Doğru ölçüm yapmak için", "Silgiler renkli görünsün diye", "Kitap açılmasın diye"], "Doğru ölçüm yapmak için", "Ölçme birimleri boşluksuz ve uç uca yerleştirilmelidir."),
        q("Bir elinde dolu suluk, diğer elinde boş kalem kutusu tutan Duru'nun hangi eli daha çok aşağı iner?", ["Suluk olan eli", "Kalem kutusu olan eli", "İki eli de eşit", "Hiçbiri"], "Suluk olan eli", "Dolu suluk boş kalem kutusundan daha ağırdır."),
        q("Terazide oyuncak ayı tarafı aşağıda, top tarafı yukarıdadır. Buna göre hangisi daha ağırdır?", ["Top", "Oyuncak ayı", "İkisi eşit", "Terazi"], "Oyuncak ayı", "Eşit kollu terazide aşağı inen taraf daha ağırdır.", visual("balance", "Oyuncak terazisi", { left: { label: "Ayı", value: 8 }, right: { label: "Top", value: 4 } })),
        q("Sınıf kapısının genişliğini ölçmek için hangisi daha uygundur?", ["Bir pirinç tanesi", "Bir adım", "Bir saç teli", "Bir düğme"], "Bir adım", "Kapı gibi büyük uzunluklarda adım daha uygun bir standart olmayan ölçüdür."),
        q("Üç çubuktan kırmızı en uzun, sarı en kısa ise mavi çubuğun uzunluğu için hangisi söylenebilir?", ["Kırmızıdan uzun", "Sarıdan kısa", "İkisinin arasında", "Hepsiyle eşit"], "İkisinin arasında", "Kırmızı en uzun ve sarı en kısa olduğuna göre mavi ikisinin arasındadır."),
        q("Görselde bir kalem 5 eş ataş uzunluğundadır. Kalemin uzunluğu kaç ataştır?", ["3 ataş", "4 ataş", "5 ataş", "6 ataş"], "5 ataş", "Kalemin altında uç uca dizilmiş 5 eş ataş vardır.", visual("units", "Ataşla ölçme", { count: 5, object: "Kalem" })),
        q("Büyük ama boş bir karton kutu ile küçük bir taş karşılaştırılıyor. Hangisinin daha ağır olduğunu anlamanın en güvenilir yolu nedir?", ["Rengine bakmak", "Boyuna bakmak", "Terazide tartmak", "Adını söylemek"], "Terazide tartmak", "Büyüklük her zaman ağırlığı göstermez; teraziyle karşılaştırmak gerekir."),
        q("Görseldeki üç kitabın boyları karşılaştırılıyor. En kısa kitap hangisidir?", ["A kitabı", "B kitabı", "C kitabı", "Hepsi eşit"], "B kitabı", "B kitabının çubuğu diğerlerinden daha kısadır.", visual("bars", "Kitap boyları", { items: [{ label: "A", value: 7 }, { label: "B", value: 4 }, { label: "C", value: 6 }] }))
      ],
      orta: [
        q("Mina masasını 8 karış, kardeşi 10 karış ölçtü. Masa değişmediğine göre sonuçların farklı çıkmasının en uygun nedeni nedir?", ["Masanın rengi", "Karışlarının farklı büyüklükte olması", "Odanın sıcaklığı", "Masanın ağır olması"], "Karışlarının farklı büyüklükte olması", "Standart olmayan birimler kişiden kişiye değişebilir."),
        q("Görselde aynı uzunluktaki raf, büyük bloklarla 4; küçük bloklarla 8 birim ölçülüyor. Hangi sonuç doğrudur?", ["Rafın boyu değişmiştir", "Küçük birim kullanıldığında sayı artar", "Büyük bloklar yanlıştır", "İki ölçüm de yapılamaz"], "Küçük birim kullanıldığında sayı artar", "Aynı uzunluk küçük birimlerle ölçülünce daha çok birim gerekir.", visual("unitsCompare", "Aynı raf, iki birim", { large: 4, small: 8 })),
        q("Bir ip önce 6 eş çubukla ölçülüyor. Sonra çubuklardan biri diğerlerinden daha kısa seçiliyor. İkinci ölçüm neden güvenilir değildir?", ["İp renkli olduğu için", "Birimler eş uzunlukta olmadığı için", "Çubuk sayısı az olduğu için", "İp hafif olduğu için"], "Birimler eş uzunlukta olmadığı için", "Doğru ölçümde kullanılan bütün birimler aynı uzunlukta olmalıdır."),
        q("Terazide elma 5 küple, armut 3 küple dengeleniyor. Buna göre hangisi doğrudur?", ["Armut daha ağır", "Elma daha ağır", "İkisi eşit", "Küpler ölçülemez"], "Elma daha ağır", "Elma 5, armut 3 eş küp ağırlığındadır; 5 daha büyüktür."),
        q("Görselde A paketi 7, B paketi 7 eş küple dengededir. Paketler için hangisi söylenir?", ["A daha ağır", "B daha ağır", "Kütleleri eşit", "A daha uzundur"], "Kütleleri eşit", "İki paket de 7 eş küple dengelendiği için kütleleri eşittir.", visual("chart", "Paketlerin kütlesi", { items: [{ label: "A paketi", value: 7 }, { label: "B paketi", value: 7 }] })),
        q("Sınıf tahtasını silgiyle ölçmek isteyen çocuk çok uzun süre uğraşıyor. Aynı ölçümü daha kolay yapmak için hangisini seçmelidir?", ["Daha küçük bir düğme", "Bir karış", "Bir pirinç tanesi", "Bir boncuk"], "Bir karış", "Büyük uzunluklarda daha büyük ve uygun birim kullanmak ölçmeyi kolaylaştırır."),
        q("Kırmızı şerit maviden uzun, mavi şerit sarıdan uzundur. En kısa şerit hangisidir?", ["Kırmızı", "Mavi", "Sarı", "Hepsi eşit"], "Sarı", "Sıralama kırmızı, mavi, sarı biçimindedir; en kısa sarıdır."),
        q("Görselde kalem 6 ataş, defter 9 ataş uzunluğundadır. Defter kalemden kaç ataş daha uzundur?", ["2", "3", "4", "5"], "3", "9 ataştan 6 ataş çıkarılınca 3 ataş kalır.", visual("chart", "Ataşla ölçüm", { items: [{ label: "Kalem", value: 6 }, { label: "Defter", value: 9 }] })),
        q("Bir oyuncak araba 4 eş küp, bir bebek 6 eş küp ağırlığındadır. İkisini hafiften ağıra dizersek sıra nasıl olur?", ["Bebek-araba", "Araba-bebek", "İkisi eşit", "Sıralanamaz"], "Araba-bebek", "4 küp ağırlığındaki araba, 6 küp ağırlığındaki bebekten hafiftir."),
        q("Ölçüm çiziminde ilk üç blok uç uca, son blok arada boşluk bırakılarak konulmuştur. Bu ölçüm için hangisi doğrudur?", ["Tam doğrudur", "Boşluk nedeniyle sonuç hatalıdır", "Blok sayısı değişmez", "Nesne ağırdır"], "Boşluk nedeniyle sonuç hatalıdır", "Birimler arasında boşluk kalırsa nesnenin tamamı eş birimlerle ölçülmüş olmaz.", visual("measurementError", "Ölçüm hatasını bul", { units: 4, gapAfter: 3 } ))
      ],
      zor: [
        q("Aynı koridoru Can 12 adım, öğretmeni 8 adım ölçüyor. İkisi de boşluk bırakmadan yürüdüğüne göre öğretmenin adımı için hangisi söylenebilir?", ["Daha kısadır", "Daha uzundur", "Can'ınkiyle eşittir", "Ölçüm yapılamaz"], "Daha uzundur", "Aynı uzunluk daha az sayıda birimle ölçüldüyse kullanılan birim daha uzundur."),
        q("Görselde bir masa 5 büyük blok veya 10 küçük blok uzunluğundadır. Bir büyük blok kaç küçük blok kadar olabilir?", ["1", "2", "3", "5"], "2", "5 büyük blok 10 küçük bloğa eşitse bir büyük blok 2 küçük bloktur.", visual("unitsCompare", "Birimleri karşılaştır", { large: 5, small: 10 })),
        q("Bir çocuk kitabı 7 silgi uzunluğunda tahmin ediyor, ölçünce 9 silgi buluyor. Tahmini ile ölçümü arasında kaç silgi fark vardır?", ["1", "2", "3", "4"], "2", "9 ile 7 arasındaki fark 2'dir."),
        q("A paketi B'den ağır, C'den hafiftir. Paketleri hafiften ağıra sıralayan seçenek hangisidir?", ["A-B-C", "B-A-C", "C-A-B", "B-C-A"], "B-A-C", "B, A'dan hafif; C ise A'dan ağırdır. Sıra B-A-C olur."),
        q("Terazide kırmızı kutu 8 küple dengededir. Mavi kutu kırmızıdan 2 küp daha hafiftir. Mavi kutu kaç küple dengelenir?", ["5", "6", "8", "10"], "6", "8 küpten 2 küp çıkarılır; mavi kutu 6 küptür.", visual("balance", "Kutuların kütlesi", { left: { label: "Kırmızı", value: 8 }, right: { label: "Mavi", value: 6 } })),
        q("Bir masa önce 9 eş kalemle ölçülüyor. Kalemlerin her biri iki kat uzun birimlerle değiştirilirse yaklaşık kaç yeni birim gerekir?", ["4 ya da 5", "9", "18", "20"], "4 ya da 5", "Birim iki kat uzayınca gereken birim sayısı yaklaşık yarıya iner."),
        q("Üç nesnenin kütleleri 4, 7 ve 5 eş küptür. Ortanca ağırlıktaki nesne kaç küptür?", ["4", "5", "6", "7"], "5", "4, 5, 7 sıralamasında ortadaki değer 5'tir."),
        q("Görseldeki şeritlerden A, B'den 2 birim uzun; C ise A'dan 1 birim kısadır. En uzun şerit hangisidir?", ["A", "B", "C", "A ile C eşit"], "A", "A, B'den uzundur; C de A'dan 1 birim kısa olduğu için en uzun A'dır.", visual("bars", "Şerit karşılaştırma", { items: [{ label: "A", value: 8 }, { label: "B", value: 6 }, { label: "C", value: 7 }] })),
        q("Bir kutu 6 misket, bir top 9 misket ağırlığındadır. Kutuya 3 misket ağırlığında oyuncak eklenirse kutu ile top için hangisi doğru olur?", ["Kutu daha hafif", "Top daha hafif", "Kütleleri eşit", "Karşılaştırılamaz"], "Kütleleri eşit", "Kutunun yeni kütlesi 6 + 3 = 9 miskettir; top da 9 miskettir."),
        q("Bir çocuk aynı uzunluğu ölçerken eş blokları uç uca koymak yerine üst üste bindiriyor. Kullandığı blok sayısı doğru ölçüme göre nasıl değişir?", ["Artar", "Azalır", "Hiç değişmez", "Ağırlık artar"], "Artar", "Bloklar üst üste gelince her yeni blok daha az uzunluk kaplar; aynı uzunluğu kaplamak için daha çok blok gerekir.", visual("measurementError", "Üst üste binen birimler", { units: 5, overlap: true } ))
      ]
    },

    "paralarimiz": {
      kolay: [
        q("Sınıf marketinde bir kalemin etiketi 10 TL. Ela tek bir kartla, para üstü almadan ödeyecek. Hangi kartı seçmeli?", ["5 TL", "1 TL", "20 TL", "10 TL"], "10 TL", "Etikette 10 TL yazıyor. Tam ödemek için aynı değerde bir kart gerekir. 1 TL ve 5 TL yetmez, 20 TL ise 10 TL’den fazladır."),
        q("Görseldeki para kartlarından hangisinin değeri en büyüktür?", ["5 TL", "10 TL", "20 TL", "50 TL"], "50 TL", "5, 10, 20 ve 50 arasında en büyük değer 50'dir.", visual("coins", "Para kartları", { values: [5, 10, 20, 50] })),
        q("Ece’nin 5 TL, Can’ın 1 TL değerinde birer oyun parası var. Ece’nin parası Can’ınkinden kaç TL fazladır?", ["5 TL", "6 TL", "1 TL", "4 TL"], "4 TL", "5 TL ile 1 TL arasındaki farkı buluruz: 5 − 1 = 4. Ece’nin parası 4 TL daha fazladır."),
        moneyCardQuestion("insert-price-card", "Soldan sağa 1 TL yazan kart, boş yer ve 10 TL yazan kart var.", "Kartlar küçük değerden büyük değere diziliyor. Boş yere hangi kart konabilir?", ["5 TL", "1 TL", "10 TL", "20 TL"], "5 TL", "Boş yer 1 TL’den sonra, 10 TL’den önce. 5 TL, 1 TL’den büyük ve 10 TL’den küçüktür."),
        q("Görselde iki para değeri karşılaştırılıyor. Hangi ifade doğrudur?", ["20 TL, 10 TL'den küçüktür", "20 TL, 10 TL'den büyüktür", "İkisi eşittir", "10 TL yoktur"], "20 TL, 10 TL'den büyüktür", "20 sayısı 10'dan büyüktür.", visual("coins", "Değerleri karşılaştır", { values: [10, 20] })),
        moneyCardQuestion("two-equal-payment-cards", "Silginin fiyat etiketi 10 TL. Ödeme alanında aynı değerde iki boş kart yeri var.", "Sınıf marketindeki silgiyi tam ödemek için iki tane aynı değerli kart kullanılacak. Her kart kaç TL olmalı?", ["10 TL", "20 TL", "5 TL", "1 TL"], "5 TL", "Silginin fiyatı 10 TL. 5 TL’ye bir 5 TL daha eklenince 10 TL olur. İki 10 TL ise 20 TL eder ve fiyatı aşar."),
        q("Sınıf marketinde ayraç 4 TL, kalem 7 TL. 5 TL kartı olan Arda hangisini tek başına alabilir?", ["Hiçbirini", "Yalnız ayraç", "Yalnız kalem", "İkisini birden"], "Yalnız ayraç", "Ayraç 4 TL ve Arda’nın 5 TL’si buna yeter. Kalem 7 TL, yani parasından fazla. Bu yüzden yalnız ayracı alabilir."),
        q("Görselde üç para kartı küçükten büyüğe dizilecektir. Doğru sıra hangisidir?", ["20-10-5", "5-10-20", "10-5-20", "20-5-10"], "5-10-20", "5 TL < 10 TL < 20 TL sıralaması doğrudur.", visual("coins", "Küçükten büyüğe", { values: [5, 10, 20] })),
        moneyCardQuestion("card-size-not-value", "A kartı daha büyük çizilmiş ve üstünde 5 TL yazıyor. B kartı daha küçük çizilmiş ve üstünde 10 TL yazıyor.", "Çizimde A kartı B kartından daha büyük basılmış. Hangi kartın para değeri daha fazladır?", ["A kartı", "İkisi eşit", "Belli değil", "B kartı"], "B kartı", "Kartın boyuna değil, üstündeki sayıya bakarız. A’da 5 TL, B’de 10 TL yazıyor. 10 TL daha büyük bir değerdir."),
        q("Görseldeki değerlerden hangisi 200 TL'yi gösterir?", ["20", "50", "100", "200"], "200", "Üzerinde 200 yazan para kartı 200 TL değerindedir.", visual("coins", "Para değerini bul", { values: [20, 50, 100, 200] } ))
      ],
      orta: [
        moneyCardQuestion("shop-two-picked-items", "Fiyat panosu: resim kâğıdı 8 TL, silgi 5 TL, ayraç 4 TL. Sepette resim kâğıdı ile silgi var.", "Sınıf marketindeki resim kâğıdı ve silgiyi birlikte alan biri toplam kaç TL öder?", ["10 TL", "17 TL", "13 TL", "8 TL"], "13 TL", "Resim kâğıdı 8 TL, silgi 5 TL. İkisi alındığı için 8 + 5 = 13 TL ödenir. 4 TL’lik ayraç sepette yoktur."),
        q("Görselde iki cüzdanda birer para kartı var. Mor cüzdandaki değer, sarı cüzdaktakinden kaç TL daha büyüktür?", ["5 TL", "10 TL", "15 TL", "20 TL"], "10 TL", "Mor cüzdanda 20 TL, sarıda 10 TL vardır; fark 10 TL'dir.", visual("coins", "İki cüzdan", { labeled: [{ label: "Mor", value: 20 }, { label: "Sarı", value: 10 }] })),
        q("Ada’da iki 5 TL kartı var. Kutudan 5 TL karşılığı bir ayraç alırsa geriye kaç TL değerinde kartı kalır?", ["5 TL", "0 TL", "10 TL", "15 TL"], "5 TL", "İki 5 TL’nin toplamı 10 TL’dir. Ayracı almak için kartlardan biri verilir. Geriye bir 5 TL kartı kalır."),
        moneyCardQuestion("match-funds-to-tag", "Oyun paraları: 10 TL ve 5 TL. Etiketler: boya 15 TL, defter 14 TL, silgi 6 TL, ayraç 4 TL.", "Masadaki oyun paralarının tamamı kullanılacak. Hangi ürünün fiyatı bu paraların toplamına eşit?", ["Defter", "Silgi", "Ayraç", "Boya"], "Boya", "10 TL ve 5 TL kartların toplamı 15 TL. Boyanın fiyatı 15 TL olduğu için ödeme tam olur. Defter 14 TL, silgi 6 TL ve ayraç 4 TL’dir."),
        q("Görseldeki dört para değerinden en küçük ve en büyük olanlar hangileridir?", ["5 ve 20", "10 ve 100", "5 ve 100", "20 ve 50"], "5 ve 100", "En küçük 5 TL, en büyük 100 TL'dir.", visual("coins", "En küçük ve en büyük", { values: [5, 10, 20, 100] })),
        q("Sınıf marketinde bir ayraç 6 TL. Kerem 10 TL kart verirse kaç TL değerinde para üstü alır?", ["16 TL", "4 TL", "6 TL", "10 TL"], "4 TL", "6 TL ayracın fiyatıdır. 6 TL’nin üzerine 4 TL eklenince 10 TL olur: 6 + 4 = 10. Kerem 4 TL para üstü alır."),
        moneyCardQuestion("choose-exact-tray", "A tepsisinde 10 TL ve 1 TL; B’de iki 5 TL; C’de 10 TL ve iki 1 TL; D’de 10 TL ve 5 TL var.", "12 TL olan kâğıt kutusunu almak için hangi ödeme tepsisindeki oyun paraları tam yeter?", ["C", "A", "B", "D"], "C", "A’da 10 + 1 = 11 TL, B’de 5 + 5 = 10 TL, C’de 10 + 1 + 1 = 12 TL, D’de 10 + 5 = 15 TL var. Kutunun fiyatına yalnız C eşittir."),
        q("Görselde 5 TL, 50 TL ve 10 TL kartları var. Ortanca değerdeki kart hangisidir?", ["5 TL", "10 TL", "50 TL", "Hepsi eşit"], "10 TL", "5 < 10 < 50 olduğundan ortadaki değer 10 TL'dir.", visual("coins", "Ortanca değeri bul", { values: [5, 50, 10] })),
        q("Sınıf marketinde önce 6 TL’lik bir defter alınacak. Ekin’in başlangıçta 18 TL’si var. Kalan parası 13 TL’lik boyaya yeter mi?", ["Hayır, 2 TL eksik.", "Evet, 1 TL artar.", "Hayır, 1 TL eksik.", "Evet, tam yeter."], "Hayır, 1 TL eksik.", "Defteri alınca 18 − 6 = 12 TL kalır. Boya 13 TL, yani kalan 12 TL’den 1 TL daha pahalıdır."),
        q("Banu soldaki ve ortadaki kartları, Cenk ise en sağdaki kartı alıyor. Kimin kartlarının toplam değeri daha fazladır?", ["Belli değil", "Cenk’in", "Banu’nun", "İkisinin toplamı eşit"], "Cenk’in", "Banu 10 TL ve 20 TL alır: 10 + 20 = 30 TL. Cenk 50 TL’lik bir kart alır. 50 TL, 30 TL’den büyük olduğu için Cenk’in kartının değeri daha fazladır.", { ...visual("coins", "Kart sırası", { values: [10, 20, 50] }), alt: "Soldan sağa 10 TL, 20 TL ve 50 TL değerinde üç para kartı." })
      ],
      zor: [
        moneyCardQuestion("order-three-price-tags", "Fiyat kartları: kalem 10 TL, silgi 5 TL, boya 15 TL.", "Fiyatı en yüksek olandan en düşük olana doğru ürünleri hangi sırayla dizeriz?", ["Silgi, kalem, boya", "Boya, silgi, kalem", "Kalem, boya, silgi", "Boya, kalem, silgi"], "Boya, kalem, silgi", "Boya 15 TL, kalem 10 TL, silgi 5 TL. 15 en büyük, 5 en küçük. Büyükten küçüğe boya, kalem, silgi gelir."),
        q("Görselde A kartı 20 TL, B kartı 50 TL, C kartı 10 TL'dir. B'den küçük ama C'den büyük kart hangisidir?", ["A", "B", "C", "Hiçbiri"], "A", "20 TL, 50 TL'den küçük ve 10 TL'den büyüktür.", visual("coins", "Hangi kart arada?", { labeled: [{ label: "A", value: 20 }, { label: "B", value: 50 }, { label: "C", value: 10 }] })),
        q("Sınıf marketinde karton 7 TL. Mina’nın 6 TL’si var. Mina’nın kartonu almak için kaç TL daha bulması gerekir?", ["13 TL", "1 TL", "6 TL", "7 TL"], "1 TL", "Mina’nın 6 TL’sine 1 TL eklenirse 7 TL olur. Bu yüzden 1 TL eksiği vardır."),
        q("İki tane 10 TL kartının toplam değeriyle aynı olan tek para kartı hangisidir?", ["5 TL", "10 TL", "20 TL", "50 TL"], "20 TL", "10 TL + 10 TL = 20 TL'dir."),
        q("Görselde 5 TL'lik iki kart ve 10 TL'lik bir kart bulunuyor. Hangi iki kart birlikte 10 TL değerindedir?", ["İki 5 TL", "5 TL ve 10 TL", "İki 10 TL", "Hiçbiri"], "İki 5 TL", "5 TL + 5 TL = 10 TL'dir.", visual("coins", "Eş değeri bul", { values: [5, 5, 10] })),
        moneyCardQuestion("swap-three-cards", "Sarı kutuda 10 TL, 5 TL ve 5 TL değerinde üç oyun kartı var.", "Oyunda Aras, sarı kutudaki kartların tamamını veriyor. Satıcının hangi kartı aynı değerdedir?", ["5 TL kartı", "1 TL kartı", "20 TL kartı", "10 TL kartı"], "20 TL kartı", "Sarı kutudaki kartlar 10 TL, 5 TL ve 5 TL. Önce 5 + 5 = 10 TL, sonra 10 + 10 = 20 TL. Tek bir 20 TL kartının değeri bu üç kartın toplamına eşittir."),
        q("Sınıf marketinde defter 12 TL, kalem 5 TL. Asya’nın 15 TL’si var. İkisini birden almak için kaç TL daha gerekir?", ["17 TL", "2 TL", "3 TL", "7 TL"], "2 TL", "Defter ve kalem toplam 12 + 5 = 17 TL. Asya’nın 15 TL’sine 2 TL eklenirse 17 TL olur: 15 + 2 = 17."),
        q("Görselde 100 TL bir tarafta, iki eş 50 TL kartı diğer taraftadır. Değerler için hangisi doğrudur?", ["100 TL daha büyük", "İki 50 TL daha büyük", "Değerleri eşit", "Karşılaştırılamaz"], "Değerleri eşit", "50 TL + 50 TL = 100 TL'dir.", visual("balance", "Eş para değerleri", { left: { label: "100 TL", value: 100 }, right: { label: "50+50 TL", value: 100 } })),
        moneyCardQuestion("spot-missed-card", "Tepside 10 TL, 1 TL ve 1 TL kartları var. Ece 11 TL, Deniz 12 TL saydığını söylüyor.", "Tepsideki 1 TL’lik kartlardan biri sayılmazsa hangi öğrencinin söylediği sonuç çıkar?", ["Deniz", "İkisi de", "Hiçbiri", "Ece"], "Ece", "Tepside 10 TL ve iki 1 TL var. Hepsi 10 + 1 + 1 = 12 TL eder. Bir 1 TL sayılmazsa 10 + 1 = 11 TL çıkar. Bu, Ece’nin söylediği sonuçtur."),
        q("Kartlar büyükten küçüğe yeniden dizilirse 20 TL kartı soldan kaçıncı olur?", ["İkinci", "Dördüncü", "Üçüncü", "Birinci"], "Üçüncü", "Büyükten küçüğe sıra 100, 50, 20, 10 TL’dir. Soldan sayınca 20 TL kartı üçüncü gelir.", { ...visual("coins", "Dört sıralı kart", { values: [10, 20, 50, 100] }), alt: "Soldan sağa 10 TL, 20 TL, 50 TL ve 100 TL yazan kartlar." })
      ]
    },

    "toplama-ve-cikarma": {
      kolay: [
        q("Sınıfın okuma köşesinde 7 masal kitabı vardı. Öğretmen rafa 3 yeni kitap daha koydu. Rafta şimdi kaç kitap vardır?", ["9", "10", "11", "12"], "10", "7 kitabın üzerine 3 kitap eklenir: 7 + 3 = 10."),
        q("Görselde iki kutudaki boncuklar bir araya getiriliyor. Toplam kaç boncuk olur?", ["7", "8", "9", "10"], "9", "Bir kutuda 5, diğerinde 4 boncuk vardır; 5 + 4 = 9.", visual("dots", "Boncukları birleştir", { groups: [{ label: "1. kutu", count: 5 }, { label: "2. kutu", count: 4 }] })),
        q("Bahçede 12 çocuk oyun oynuyordu. Üç çocuk sınıfa döndü. Bahçede kaç çocuk kaldı?", ["8", "9", "10", "15"], "9", "12 çocuktan 3'ü ayrılır: 12 - 3 = 9."),
        q("Bir yapbozun 6 parçası masada, 6 parçası kutudadır. Tüm parçalar bir araya gelince kaç parça olur?", ["10", "11", "12", "13"], "12", "6 + 6 = 12 parçadır."),
        q("Sayı kartında 8 + 5 işlemi gösteriliyor. Sonuç hangisidir?", ["11", "12", "13", "14"], "13", "8'in üzerine 5 sayınca 13'e ulaşılır.", visual("equation", "İşlem kartı", { text: "8 + 5 = ?" })),
        q("Kuş yemliğinde 15 tane yem vardı. Kuşlar 4 tanesini yedi. Kaç yem kaldı?", ["9", "10", "11", "12"], "11", "15 - 4 = 11 yem kalır."),
        q("Bir kutuda hiç kırmızı kalem yoktur. Kutudaki 9 mavi kaleme 0 kırmızı kalem eklenirse toplam kaç kalem olur?", ["0", "8", "9", "10"], "9", "Bir sayıya sıfır eklemek sayıyı değiştirmez; 9 + 0 = 9."),
        q("Görselde 14 yıldızın 5'i üzeri çizilerek ayrılıyor. Geriye kaç yıldız kalır?", ["8", "9", "10", "11"], "9", "14 yıldızdan 5'i ayrılır: 14 - 5 = 9.", visual("subtraction", "Yıldızları ayır", { total: 14, removed: 5 })),
        q("Eylül 9 mavi ve 4 sarı çıkartmayı dosyasına yapıştırdı. Toplam çıkartma sayısını veren işlem hangisidir?", ["9 - 4", "9 + 4", "9 + 9", "4 - 9"], "9 + 4", "İki grup birleştirildiği için toplama işlemi kullanılır."),
        q("Denge kartının solunda 6 + 3 yazıyor. Sağ tarafa eşit sonuç veren hangi sayı gelmelidir?", ["7", "8", "9", "10"], "9", "6 + 3 = 9 olduğu için sağ tarafa 9 yazılır.", visual("equation", "Eşitliği tamamla", { text: "6 + 3 = ?" } ))
      ],
      orta: [
        q("Defne'nin koleksiyonunda 8 taş vardı. Önce 5 taş ekledi, sonra 2 taşı arkadaşına verdi. Koleksiyonda kaç taş kaldı?", ["9", "10", "11", "13"], "11", "8 + 5 = 13, ardından 13 - 2 = 11."),
        q("Görselde 7 kırmızı ve 6 mavi pul var. Toplamın 15 olması için kaç pul daha gerekir?", ["1", "2", "3", "4"], "2", "7 + 6 = 13; 15'e ulaşmak için 2 pul gerekir.", visual("dots", "Pul koleksiyonu", { groups: [{ label: "Kırmızı", count: 7 }, { label: "Mavi", count: 6 }] })),
        q("Bir otobüste 14 yolcu vardı. Durakta 4 kişi indi, 3 kişi bindi. Otobüste şimdi kaç yolcu vardır?", ["11", "12", "13", "17"], "13", "14 - 4 = 10, 10 + 3 = 13."),
        q("Sınıfta iki grup vardır. Bir grupta 9, diğerinde 6 çocuk bulunuyor. Grupların eşit olması için küçük gruba kaç çocuk katılmalıdır?", ["2", "3", "4", "5"], "3", "6'ya 3 eklenince 9 olur ve gruplar eşitlenir."),
        q("İşlem kartında 7 + ? = 12 yazıyor. Soru işaretinin yerine hangi sayı gelmelidir?", ["4", "5", "6", "7"], "5", "7'nin 12 olması için 5 eklenir.", visual("equation", "Eksik toplananı bul", { text: "7 + ? = 12" })),
        q("Kütüphanede 18 kitabın 7'si ödünç verildi. Sonra 2 kitap geri getirildi. Rafta kaç kitap oldu?", ["11", "12", "13", "14"], "13", "18 - 7 = 11, sonra 11 + 2 = 13."),
        q("Mert 6 + 8 işlemini, Ece 8 + 6 işlemini yaptı. Sonuçları için hangisi doğrudur?", ["Mert'inki büyük", "Ece'ninki büyük", "Sonuçlar eşit", "İkisi de 12"], "Sonuçlar eşit", "Toplananların yeri değişse de toplam değişmez; ikisi de 14'tür."),
        q("Görselde terazinin bir yanında 5 + 4, diğer yanında 3 + ? vardır. Denge için soru işareti kaç olmalıdır?", ["4", "5", "6", "7"], "6", "5 + 4 = 9'dur; 3 + 6 da 9 eder.", visual("equation", "Dengeyi kur", { text: "5 + 4 = 3 + ?" })),
        q("Bir çiftlikte 16 civcivin 5'i kümese girdi. Dışarıda kalanların 2'si de sonra içeri girdi. Dışarıda kaç civciv kaldı?", ["7", "8", "9", "11"], "9", "16 - 5 = 11, 11 - 2 = 9."),
        q("Sayı doğrusunda 10'dan başlayıp 4 ileri, sonra 3 geri gidiliyor. Son durak hangi sayıdır?", ["9", "10", "11", "17"], "11", "10 + 4 = 14, 14 - 3 = 11.", visual("numberLine", "İleri ve geri", { start: 8, end: 16, marks: [10, 14, 11], arrow: [10, 14, 11] } ))
      ],
      zor: [
        q("Sınıf oyununda bir takım 7 puan aldı, sonra 5 puan daha kazandı ve yanlış cevap yüzünden 3 puanı silindi. Takımın kaç puanı kaldı?", ["8", "9", "10", "12"], "9", "7 + 5 = 12, 12 - 3 = 9."),
        q("Görselde iki kutunun toplamı 16 boncuktur. Birinci kutuda 9 boncuk olduğuna göre ikinci kutuda kaç boncuk vardır?", ["5", "6", "7", "8"], "7", "16'dan 9 çıkarılır: 16 - 9 = 7.", visual("equation", "İki kutu", { text: "9 + ? = 16" })),
        q("Bir rafta 13 kitap vardır. Alt rafa bazı kitaplar aktarılınca üst rafta 8 kitap kalıyor. Kaç kitap aktarılmıştır?", ["4", "5", "6", "7"], "5", "13 - 8 = 5 kitap aktarılmıştır."),
        q("Ece'nin 6, Can'ın 9 kartı var. Ece 2 kart kazanırken Can 1 kartını veriyor. Son durumda aralarındaki fark kaçtır?", ["0", "1", "2", "3"], "0", "Ece 8, Can da 8 karta ulaşır; fark 0'dır."),
        q("Denge görselinde 8 + 4 işlemi, 15 - ? işlemine eşittir. Soru işareti kaçtır?", ["2", "3", "4", "5"], "3", "8 + 4 = 12'dir; 15 - 3 de 12 eder.", visual("equation", "Eşit işlemler", { text: "8 + 4 = 15 - ?" })),
        q("Bir torbada 20 bilye vardı. Önce 6, sonra 5 bilye çıkarıldı. Torbada kaç bilye kaldı?", ["8", "9", "10", "11"], "9", "20 - 6 = 14, 14 - 5 = 9."),
        q("Toplamları 17 olan iki sayıdan biri 8'dir. Diğer sayının 2 eksiği kaçtır?", ["5", "6", "7", "9"], "7", "Diğer sayı 17 - 8 = 9'dur; 9'un 2 eksiği 7'dir."),
        q("Görselde 4, 7 ve 5 oyuncak üç rafa yerleştirilmiş. Toplam oyuncakların 6'sı alınırsa kaç oyuncak kalır?", ["8", "9", "10", "11"], "10", "4 + 7 + 5 = 16, 16 - 6 = 10.", visual("chart", "Oyuncak rafları", { items: [{ label: "1. raf", value: 4 }, { label: "2. raf", value: 7 }, { label: "3. raf", value: 5 }] })),
        q("Bir sayıya 6 ekleyince 14 oluyor. Aynı sayıdan 3 çıkarılırsa sonuç kaç olur?", ["3", "4", "5", "6"], "5", "Başlangıç sayısı 14 - 6 = 8'dir; 8 - 3 = 5."),
        q("Sayı yolunda bir piyon 5'ten başlayıp 7 ileri, 4 geri ve 2 ileri gidiyor. Sonunda hangi sayıya ulaşır?", ["8", "9", "10", "11"], "10", "5 + 7 = 12, 12 - 4 = 8, 8 + 2 = 10.", visual("numberLine", "Üç hareket", { start: 4, end: 14, marks: [5, 12, 8, 10], arrow: [5, 12, 8, 10] } ))
      ]
    },

    "konum-ve-es-nesneler": {
      kolay: [
        { ...q("Sınıf rafında kalemin hemen üstündeki gözde ne var?", ["Top", "Silgi", "Bardak", "Kitap"], "Kitap", "Kalemi alt sıranın ortasında bul. Bir göz yukarı çık ama sağa ya da sola kayma. Kitap üst sıranın aynı sütunundadır."), image: "images/tests/g1-position-shelf-above.svg", imageAlt: "Alt sırada soldan sağa top, kalem, kutu; üst sırada bardak, kitap, silgi var. İki sıranın üç gözü aynı hizadadır." },
        q("Kutunun çizgilerine bak. Hangi etiket kutunun içinde kalıyor?", ["İkisi de", "Hiçbiri", "Kedi", "Top"], "Kedi", "Kutu, dört çizginin çevrelediği mavi bölgedir. Kedi etiketi bu çizgilerin arasında, Top etiketi çizgilerin dışındadır.", { ...visual("position", "İçinde ve dışında", { relation: "inside", first: "Kedi", second: "Top" }), alt: "‘Kedi’ etiketi mavi kutunun sınırları arasında; ‘Top’ etiketi mavi kutunun dışında, sağ tarafında." }),
        { ...q("Ece başlangıçtan bir kare ok yönünde ilerliyor. Hangi harfe ulaşır?", ["D", "B", "A", "C"], "B", "Ok sayfanın sağına bakıyor. Başlangıca bitişik sağdaki kare B. Bir adımda orta kareden B’ye gidilir."), image: "images/tests/g1-position-arrow-one-step.svg", imageAlt: "Beş kare artı biçiminde: ortada Başla işaretli kare, üstte A, sağda B, altta C ve solda D. Başlangıç oku sağa bakıyor." },
        q("Araba rafa sığmayınca Ece arabayı rafın tam altındaki yere koyuyor. Kalemi rafa koyuyor. Rafla araba karşılaştırılırsa raf nerededir?", ["Arabanın üstünde", "Arabanın altında", "Arabanın içinde", "Arabanın sağında"], "Arabanın üstünde", "Araba rafın altındadır. Şimdi bakılan nesneyi değiştir: arabanın olduğu yerden yukarı bakınca rafı görürüz. Raf arabanın üstündedir."),
        q("Görsele bakan biri yıldızdan başlayıp mavi yuvarlağı bulacak. Hangi tarafa bakmalı?", ["Sola", "Yukarı", "Aşağı", "Sağa"], "Sağa", "Önce sarı yıldızı bul. Yuvarlak onunla aynı sırada ama sayfanın sağ tarafında. Bu yüzden yıldızdan sağa bakılır.", { ...visual("position", "Sağ ve sol", { relation: "left-right", first: "Yıldız", second: "Daire" }), alt: "Solda sarı bir yıldız, onunla aynı sırada sağda mavi bir yuvarlak." }),
        q("Bir çorabın eşinde de aynı desen ve aynı boy aranıyor. Çizgili küçük çorabın eşi hangisidir?", ["Benekli küçük çorap", "Düz küçük çorap", "Çizgili küçük çorap", "Çizgili büyük çorap"], "Çizgili küçük çorap", "Önce desen çizgili olmalı. Çizgili büyük çorapta desen doğru ama boy farklı. İki özelliği de yalnız çizgili küçük çorap karşılar."),
        q("Üç kişilik sırada Bora en solda, Cem en sağda. Aralarındaki boş yere Ada geçerse soldan ikinci kim olur?", ["Kimse", "Ada", "Bora", "Cem"], "Ada", "Soldan sağa birinci yer Bora’nın, üçüncü yer Cem’in. Ada kalan yere, yani ikinci sıraya geçer."),
        q("Görselde ev başlangıç, okul hedeftir. Okula ulaşmak için ok yönünde kaç adım ileri gidilmelidir?", ["1", "2", "3", "4"], "3", "Ev ile okul arasında üç eş adım gösterilmiştir.", visual("path", "Evden okula", { steps: ["ileri", "ileri", "ileri"] })),
        { ...q("Mina başlangıçtan bir durağa gidecek. Hangi yol daha kısa ve kaç adım sürer? Her karo bir adımdır.", ["B’ye iki adım","A’ya üç adım","B’ye üç adım","A’ya iki adım"], "A’ya iki adım", "Başlangıç karesini saymayız. Sola iki adımda A’ya, sağa üç adımda B’ye ulaşırız. İki adım daha kısadır."), image: "images/tests/g1-position-near-by-tiles.svg", imageAlt: "Yedi eşit karo soldan sağa: A durağı, boş, Başla, boş, boş, B durağı, boş. Mina Başla karosunda." },
        q("Görselde dört şekilden hangileri birbirinin eşidir?", ["A ile B", "A ile C", "B ile D", "C ile D"], "A ile C", "A ve C aynı renk, şekil ve büyüklüktedir.", visual("matching", "Eşini bul", { items: [{ id: "A", kind: "star", color: "blue" }, { id: "B", kind: "circle", color: "red" }, { id: "C", kind: "star", color: "blue" }, { id: "D", kind: "star", color: "green" }] }))
      ],
      orta: [
        { ...q("Oklar öğrencilerin tahtaya baktığını gösteriyor. Duru’nun hemen arkasındaki sırada kim oturuyor?", ["Ada", "Duru", "Ece", "Can"], "Ece", "Ön taraf, okların gösterdiği tahta yönüdür. Duru’dan tahtanın ters yönüne bir sıra ilerleyince Ece’nin yerine geliriz."), image: "images/tests/g1-position-seat-facing-board.svg", imageAlt: "Bir sütunda yukarıdan aşağıya tahta, Can, Duru, Ece ve Ada var. Öğrencilerin yanındaki oklar yukarı, tahtaya doğru bakıyor." },
        { ...q("Robot Başla karesinden 1 kare sağa, sonra 2 kare yukarı gidiyor. Hangi hedefte durur?", ["D", "C", "A", "B"], "C", "Başla’dan sağa bir kare ilerle. O sütunda yukarı bir, sonra bir kare daha çık. Bu hareketler C’ye götürür."), image: "images/tests/1-sinif-matematik-konum-ve-es-nesneler-orta-test-1-soru-2.svg", imageAlt: "Dört sütunlu, üç sıralı zemin. Üst sıra A, boş, C, boş; orta sıra boş, boş, boş, D; alt sıra B, Başla, boş, boş." },
        { ...q("Top hem masanın solunda hem de sandalyenin bulunduğu raftan bir raf aşağıda olacak. Hangi yere konmalı?", ["D", "A", "B", "C"], "D", "Soldaki yerler A ve D. Sandalye üst rafta; bir raf aşağıya indiğimizde A elenir. Solda ve alt rafta kalan yer D’dir."), image: "images/tests/g1-position-two-shelf-clues.svg", imageAlt: "Üst rafta soldan sağa A, masa, sandalye. Alt rafta soldan sağa D, B, C. Raflardaki üç sütun aynı hizada." },
        q("İki düğme de kırmızı ve yuvarlak. Birinin iki, diğerinin dört deliği var. Bu düğmeler aynı model midir?", ["Evet, ikisi de kırmızı.", "Evet, ikisi de yuvarlak.", "Evet, yer değiştirince tam eş olurlar.", "Hayır, delik sayıları farklı."], "Hayır, delik sayıları farklı.", "Renk ve dış biçim aynı ama delik sayıları aynı değil. İki delikli düğme ile dört delikli düğme bu yüzden tam eş değildir."),
        q("Örnek anahtarın renk, biçim ve boy bakımından tam eşi hangi harfte?", ["C", "Hiçbiri", "B", "A"], "B", "A aynı boyda ama mavi. C kırmızı ama daha küçük. B, örnek anahtarın hem rengine hem biçimine hem de boyuna uyuyor.", { ...visual("matching", "Anahtarın eşini bul", { items: [{ id: "Örnek", kind: "key", color: "red" }, { id: "A", kind: "key", color: "blue" }, { id: "B", kind: "key", color: "red" }, { id: "C", kind: "key-small", color: "red" }] }), alt: "Örnek kırmızı anahtar. A aynı biçim ve boyda mavi, B aynı biçim ve boyda kırmızı, C aynı biçimde ama küçük kırmızı anahtar." }),
        { ...q("Deniz yerinden ayrılmadan ok yönünden sağa dönerse hangi rafa bakar?", ["D", "B", "A", "C"], "B", "Deniz’in oku sayfanın yukarısına bakıyor. Yerini değiştirmeden sağa dönerse sayfanın sağına bakar. Sağ taraftaki raf B’dir."), image: "images/tests/g1-position-turn-without-moving.svg", imageAlt: "Deniz ortada, oku yukarı dönük. A rafı üstte, B sağda, C altta, D solda." },
        q("Üç kutu üst üste duruyor. Sarı kutu mavinin hemen üstünde. Yeşil kutu mavinin altında. Ortadaki kutu hangi renktir?", ["Mavi", "Sarı", "Yeşil", "Belirlenemez"], "Mavi", "Sarı en az bir sıra mavinin üstünde. Yeşil mavinin altında. Mavi, bir kutu yukarıda ve bir kutu aşağıda kaldığı için ortadadır."),
        { ...q("Piyonun çizili yolunu izle. Son durduğu kare Başla’ya göre nerededir?", ["İki kare solda ve bir kare yukarıda", "Bir kare sağda ve iki kare yukarıda", "Aynı sütunda ve iki kare yukarıda", "Bir kare solda ve iki kare yukarıda"], "Bir kare solda ve iki kare yukarıda", "Başla’dan bir kare yukarı, bir kare sola ve bir kare daha yukarı gidiliyor. Toplam iki kare yukarı ve bir kare sola yer değişmiş olur."), image: "images/tests/1-sinif-matematik-konum-ve-es-nesneler-orta-test-1-soru-8.svg", imageAlt: "Piyon üç sıranın en altındaki orta kareden başlıyor. Çizgi önce bir kare yukarı, sonra bir kare sola, sonra bir kare yukarı gidip Bitiş karesinde duruyor." },
        q("İki oyuncak arabanın rengi ve boyu aynı, fakat birinin dört diğerinin üç tekeri vardır. Arabalar eş midir?", ["Evet, renkleri aynı", "Evet, boyları aynı", "Hayır, bütün özellikleri aynı değil", "Belli değil"], "Hayır, bütün özellikleri aynı değil", "Teker sayısı farklı olduğu için arabalar tam eş değildir."),
        q("Kitabın hemen sağındaki nesneyle kalem yer değiştiriyor. Sonra kalem kitabın hangi tarafında kalır?", ["Altında", "Sağında", "Solunda", "Üstünde"], "Sağında", "Görselde kitabın sağında silgi var. Kalem ve silgi yer değiştirince kalem silginin eski yerine gider. Bu yer kitabın sağındadır.", { ...visual("position", "Masa düzeni", { relation: "row", items: ["Kalem", "Kitap", "Silgi"] }), alt: "Üç nesne soldan sağa kalem, kitap ve silgi sırasıyla dizilmiş." })
      ],
      zor: [
        { ...q("Robot Başla’dan önce bir kare sağa, sonra bir kare yukarı, en son bir kare sola gidiyor. Hangi harfte durur?", ["B", "C", "D", "A"], "A", "Sağa gidince sütun bir artar, sola gidince eski sütuna dönülür. Aradaki yukarı adımı kalır. Robot Başla’nın bir üstündeki A karesindedir."), image: "images/tests/g1-position-cancel-side-steps.svg", imageAlt: "Üçe üç kare. Başla ortada; A hemen üstünde, B hemen sağında, C hemen altında, D hemen solunda." },
        { ...q("Piyon, çizili yolu izleyerek A’dan B’ye gitti. B’den A’ya aynı yolu izlemek için ne yapmalı?", ["2 kare sağa, 2 kare aşağı", "2 kare sola, 2 kare yukarı", "2 kare sola, 2 kare aşağı", "2 kare aşağı, 2 kare sola"], "2 kare sola, 2 kare aşağı", "A’dan B’ye çizgi önce iki kare yukarı, sonra iki kare sağa gider. Dönüşte son bölümü önce al: iki kare sola git. Sonra iki kare aşağı in; A’ya ulaşırsın."), image: "images/tests/1-sinif-matematik-konum-ve-es-nesneler-zor-test-1-soru-2.svg", imageAlt: "Üçe üç kare. A en alt sol köşede, B en üst sağ köşede. Yol A’dan iki kare yukarı, sonra iki kare sağa gidiyor." },
        q("A kutusu B'nin sağında, C'nin solundadır. Kutular soldan sağa nasıl sıralanır?", ["A-B-C", "B-A-C", "C-A-B", "B-C-A"], "B-A-C", "A, B'nin sağında ve C'nin solunda olduğundan ortadadır."),
        q("Bir kartın üzerinde iki yıldız var. Masada kartı yarım tur döndürünce üstteki yıldız alta geliyor. Kartın hangi özelliği değişmiştir?", ["Yönü", "Yıldız sayısı", "Büyüklüğü", "Baskının rengi"], "Yönü", "Döndürünce üst ve alt yer değiştirir; kartın yönü değişir. Yeni yıldız eklenmez, kartın büyüklüğü ve baskısının rengi aynı kalır."),
        q("Görseldeki üç eş kart bir kutuya konuyor. Dışarıda hangi kart kalır?", ["A", "B", "C", "D"], "D", "A, B ve C’de aynı boyda mavi yıldız var. D mavi olsa da yıldız yerine yuvarlak taşıyor. Bu yüzden D kutunun dışında kalır.", { ...visual("matching", "Farklı olanı bul", { items: [{ id: "A", kind: "star", color: "blue" }, { id: "B", kind: "star", color: "blue" }, { id: "C", kind: "star", color: "blue" }, { id: "D", kind: "circle", color: "blue" }] }), alt: "A, B ve C kartlarında aynı boyda mavi yıldız; D kartında mavi yuvarlak var." }),
        q("Kedi ağacın önünde, top kedinin arkasında ama ağacın önündedir. Ortada hangisi vardır?", ["Kedi", "Top", "Ağaç", "Hiçbiri"], "Top", "Sıralama kedi, top, ağaç biçimindedir; ortada top bulunur."),
        q("Bir oyuncak Başla’dan üç kare yukarı gidiyor. Önüne engel çıkınca aynı yolda bir kare geri dönüyor. Sonra bir kare sola gidiyor. Başla’ya göre nerede kalır?", ["Bir yukarıda, iki solda", "İki yukarıda, bir solda", "Üç yukarıda, bir solda", "İki aşağıda, bir solda"], "İki yukarıda, bir solda", "Üç yukarı gidip bir geri dönünce yukarı yönündeki ilerleme 3 − 1 = 2 karedir. Son adım onu bir kare sola taşır."),
        { ...q("İki yol da Başla’dan Hedef’e ulaşıyor. B yolu A yolundan kaç karo daha uzundur?", ["2", "1", "3", "4"], "2", "A’da dört ok ve B’de altı ok var. Her ok bir eşit karo ilerletiyor. Fark 6 − 4 = 2 karodur."), image: "images/tests/1-sinif-matematik-konum-ve-es-nesneler-zor-test-1-soru-8.svg", imageAlt: "A yolunda Başla ile Hedef arasında dört ok, B yolunda altı ok var. Her ok bir karoluk adımdır." },
        q("Kırmızı top solda, mavi küp sağda. Aralarındaki boş yere sarı kutu konuyor. Mavi küp, sarı kutuya göre hangi tarafta kalır?", ["Solunda", "Üstünde", "Altında", "Sağında"], "Sağında", "Soldan sağa kırmızı top, sarı kutu, mavi küp dizilir. Sarı kutudan sağa bakınca mavi küp görülür."),
        q("Aynı şekil, büyüklük ve renkteki kart örneğin yanına konacak. Hangisi uyar?", ["B", "D", "C", "A"], "C", "A’nın rengi kırmızı, B’nin şekli yuvarlak, D’nin üçgeni daha küçük. C, örnek gibi büyük ve yeşil bir üçgen taşıyor.", { ...visual("matching", "Üç ölçüte göre eş", { items: [{ id: "Örnek", kind: "triangle", color: "green", size: 2 }, { id: "A", kind: "triangle", color: "red", size: 2 }, { id: "B", kind: "circle", color: "green", size: 2 }, { id: "C", kind: "triangle", color: "green", size: 2 }, { id: "D", kind: "triangle", color: "green", size: 1 }] }), alt: "Örnek büyük yeşil üçgen. A büyük kırmızı üçgen, B büyük yeşil yuvarlak, C büyük yeşil üçgen, D küçük yeşil üçgen." })
      ]
    },

    "geometrik-sekiller": {
      kolay: [
        shapeEvidenceQuestion("closed-triangle", "A’da uçları arasında boşluk olan üç çizgi, B’de uçları birleşen üç düz çizgi, C’de yuvarlak sınır, D’de dört düz kenarlı kapalı şekil var.", "Hangi çizimde üç düz çizgi birleşerek kapalı bir üçgen oluşturuyor?", ["A", "C", "D", "B"], "B", "B’de üç düz çizginin uçları birleşir; arada boşluk kalmaz. A’da bir açıklık var, C’nin çizgisi yuvarlak, D ise dört kenarlı."),
        q("Görseldeki şekillerden hangisinin köşesi yoktur?", ["A", "B", "C", "D"], "D", "D ile gösterilen çemberin köşesi yoktur.", visual("shapes", "Köşesi olmayanı bul", { items: ["triangle", "square", "rectangle", "circle"] })),
        shapeEvidenceQuestion("wide-window-outline", "Pencerenin çerçevesi yatayda uzun, dikeyde kısa. Dış çizgisi dört düz kenarlı ve dört köşeli; ortasında iki ince ayırıcı çizgi var.", "Görseldeki pencerenin yalnız dış çizgisi çizilirse hangi şekle benzer?", ["Çember", "Dikdörtgen", "Kare", "Üçgen"], "Dikdörtgen", "Dış çizginin dört köşesi var. İki yatay kenar, iki dikey kenardan daha uzun. Bu pencerenin çizgisi bu yüzden kareye değil, uzun bir dikdörtgene benzer."),
        q("Sınıfta baskı oyunu oynanıyor. Düz yüzü kare olan bir kutu, o yüzüyle kâğıda iz bırakıyor. İzin dış çizgisi hangi şekle benzer?", ["Kare", "Çember", "Üçgen", "Küp"], "Kare", "Kutunun tamamını değil, kâğıda değen yüzünü düşünürüz. Değen düz yüz kare olduğundan izi de karedir."),
        q("Görselde aynı tür şekiller eşleştiriliyor. Üçgenin eşi hangi harfle gösterilmiştir?", ["A", "B", "C", "D"], "B", "B şekli de üç kenarlı ve üç köşeli bir üçgendir.", visual("shapes", "Şeklin eşini bul", { sample: "triangle", items: ["circle", "triangle", "square", "rectangle"] })),
        q("Bir kare çizmek için dört düz kenar gerekir. Öğrenci üç kenarı çizdi, son kenarı unuttu. Çizimi tamamlamak için kaç kenar daha çizmelidir?", ["3", "4", "1", "2"], "1", "Tamamlanmış karenin dört kenarı vardır. Üçü çizildiğine göre 4 − 3 = 1 kenar daha gerekir."),
        q("Yuvarlak bir saatin yalnız dış çizgisi kâğıda çiziliyor. Çizginin içi boyanmıyor. Elde edilen çizgi hangi şekildir?", ["Dikdörtgen", "Çember", "Üçgen", "Kare"], "Çember", "Yalnız yuvarlak sınır çizildiği ve içinde boyalı bir alan olmadığı için oluşan çizgi çemberdir. Çemberde köşe yoktur."),
        q("Görselde bir ev resmi üçgen çatı ve kare gövdeden oluşuyor. Resimde kaç farklı şekil türü vardır?", ["1", "2", "3", "4"], "2", "Evde üçgen ve kare olmak üzere iki şekil türü vardır.", visual("shapeHouse", "Şekillerden ev", { roof: "triangle", body: "square" })),
        shapeEvidenceQuestion("count-corners-card", "A’da üç köşeli bir şekil, B’de köşesiz yuvarlak şekil, C’de dört köşeli uzun şekil ve D’de yönü farklı üç köşeli bir şekil var.", "Kartların çizgilerini izle. Hangi karttaki şeklin dört köşesi vardır?", ["A", "B", "D", "C"], "C", "C’nin çevresinde dört köşe sayılır. A ve D’de üçer köşe var. B’nin sınırı yuvarlak, köşesi yok."),
        q("Görselde üçgen, kare, dikdörtgen ve çember var. Üç köşeli şekil hangisidir?", ["Üçgen", "Kare", "Dikdörtgen", "Çember"], "Üçgen", "Üçgenin üç köşesi vardır.", visual("shapes", "Köşe sayıları", { labeled: [{ label: "Üçgen", shape: "triangle" }, { label: "Kare", shape: "square" }, { label: "Dikdörtgen", shape: "rectangle" }, { label: "Çember", shape: "circle" }] }))
      ],
      orta: [
        shapeEvidenceQuestion("match-shape-not-color", "Solda küçük sarı bir üçgen. A’da sarı kare, B’de sarı çember, C’de daha büyük mavi üçgen, D’de mavi dikdörtgen.", "Soldaki örnekle aynı türde olan şekil hangi kartta?", ["B", "D", "C", "A"], "C", "Soldaki örnek üç düz kenarlı ve üç köşelidir. C de üç düz kenarlı ve üç köşeli; rengi ve büyüklüğü değişse de ikisi üçgendir."),
        q("Resimde hangi şekil türü iki kez kullanılmıştır?", ["Dikdörtgen", "Üçgen", "Kare", "Çember"], "Üçgen", "Resimde iki üçgen vardır. Kare ve çember birer kez kullanılmış, hiç dikdörtgen kullanılmamıştır.", { ...visual("shapeSet", "Şekil yapısı", { shapes: ["triangle", "triangle", "square", "circle"] }), alt: "Resimde iki üçgen, bir kare ve bir çember var." }),
        q("Kare ile dikdörtgenin ortak özelliği hangisidir?", ["Köşeleri yoktur", "Üç kenarlıdır", "Dört kenar ve dört köşeleri vardır", "Yuvarlaktır"], "Dört kenar ve dört köşeleri vardır", "Her ikisinin de dört kenarı ve dört köşesi bulunur."),
        q("Üçgen, kare ve çember şekilleri köşe sayısına göre azdan çoğa sıralanırsa doğru sıra hangisidir?", ["Çember-üçgen-kare", "Üçgen-çember-kare", "Kare-üçgen-çember", "Çember-kare-üçgen"], "Çember-üçgen-kare", "Çember 0, üçgen 3, kare 4 köşelidir."),
        q("Görseldeki A şeklinin B şeklinden kaç fazla köşesi vardır?", ["3", "4", "1", "2"], "1", "A’nın dört, B’nin üç köşesi var. Köşeleri sayıp karşılaştırınca 4 − 3 = 1 bulunur.", { ...visual("shapes", "Özelliğine göre adlandır", { labeled: [{ label: "A", shape: "square" }, { label: "B", shape: "triangle" }, { label: "C", shape: "circle" }] }), alt: "A dört köşeli kare, B üç köşeli üçgen, C köşesiz çember." }),
        q("Bir kutuya yalnızca dört düz kenarlı şekiller konacak. Bu kutuya hangi iki şekil birlikte konabilir?", ["Üçgen ve çember", "Kare ve dikdörtgen", "Üçgen ve kare", "Çember ve dikdörtgen"], "Kare ve dikdörtgen", "Kare ve dikdörtgenin dörder düz kenarı vardır. Üçgende üç düz kenar vardır, çemberde ise düz kenar yoktur."),
        shapeEvidenceQuestion("compare-shape-counts", "Resimde üç kare, iki üçgen ve bir çember var. Kareler altta, üçgenler üstte, çember sağda.", "Resimdeki şekillerden hangisi karelerden daha az, çemberlerden daha çok kullanılmıştır?", ["Üçgen", "Kare", "Çember", "Dikdörtgen"], "Üçgen", "Resimde üç kare, iki üçgen ve bir çember var. İki üçgen, üç kareden az ve bir çemberden çoktur."),
        q("Görselde şekiller kenar sayılarına göre üç gruba ayrılıyor. Üçgen hangi gruba gitmelidir?", ["Köşesizler", "3 kenarlılar", "4 kenarlılar", "Yuvarlaklar"], "3 kenarlılar", "Üçgenin üç kenarı vardır.", visual("shapeGroups", "Şekilleri grupla", { groups: [{ label: "3 kenar", shapes: ["triangle"] }, { label: "4 kenar", shapes: ["square", "rectangle"] }, { label: "Köşesiz", shapes: ["circle"] }] })),
        shapeEvidenceQuestion("rotated-square-card", "Solda bir kare var. A’da uzun dikdörtgen, B’de aynı büyüklükte bir köşesi yukarı bakan kare, C’de üçgen, D’de çember var.", "Soldaki kareye yalnızca yönü değişmiş olarak hangi kartta rastlarız?", ["C", "D", "B", "A"], "B", "B, soldaki karenin döndürülmüş hâlidir. Döndürmek kenar uzunluklarını veya köşeleri değiştirmez. A daha uzun bir dikdörtgen, C üçgen, D çemberdir."),
        q("Görseldeki robotta kaç parça dört düz kenarlıdır?", ["4", "3", "1", "2"], "3", "Kare gövde dört kenarlı. İki dikdörtgen kol da dörder kenarlı. Yuvarlak başın düz kenarı yoktur. Gövde ile iki kol birlikte üç parçadır.", { ...visual("shapeRobot", "Şekillerden robot", { square: 1, rectangle: 2, circle: 1 }), alt: "Robotun gövdesi kare, iki kolu dikdörtgen ve başının çevresi çember." })
      ],
      zor: [
        shapeEvidenceQuestion("two-clues-pair", "A kartında çember ve üçgen, B’de çember ve kare, C’de kare ve üçgen, D’de iki üçgen var.", "Hangi kartta köşesi olmayan bir şekil ile dört köşeli bir şekil birlikte var?", ["A", "C", "D", "B"], "B", "Önce köşesi olmayan şekli ara: yuvarlak şekil A ve B’de var. A’daki diğer şeklin üç, B’deki diğer şeklin dört köşesi var. İki koşulu da yalnız B karşılar."),
        q("Şekiller aynı sırayla dizilmeye devam ediyor. İki boş yere soldan sağa hangi şekiller gelir?", ["İki üçgen", "İki kare", "Üçgen-kare", "Kare-üçgen"], "Üçgen-kare", "İlk üç şekil üçgen, kare, kare. Sonraki üç şekil aynı sırada. İki boş yer, bu sıranın başındaki üçgen ve kareyle dolar.", { ...visual("shapePattern", "Şekil örüntüsü", { shapes: ["triangle", "square", "square", "triangle", "square", "square", "?", "?"] }), alt: "Soldan sağa üçgen, kare, kare, üçgen, kare, kare ve iki boş yer görülüyor." }),
        q("Panoda yalnız kare ve üçgen var. Altı şeklin ikisi üçgen. Panoya bir üçgen daha ekleniyor. Kare sayısı kaç olur?", ["5", "4", "2", "3"], "4", "Başta altı şeklin ikisi üçgense 6 − 2 = 4 tanesi karedir. Sonra bir üçgen eklenir, kare eklenmez. Dört kare kalır."),
        q("Kutuda üç kare ile iki dikdörtgen kart var. Her kartın her köşesine bir nokta konursa kaç nokta gerekir?", ["20", "12", "16", "24"], "20", "Üç kare ve iki dikdörtgen toplam beş karttır. Her birinin dört köşesi var. Beş kez dörder say: 4, 8, 12, 16, 20."),
        q("A ve B’deki şekiller birbirine değmiyor. Bütün şekillerin düz kenarları tek tek sayılırsa toplam kaç kenar bulunur?", ["7", "8", "9", "10"], "10", "A’daki iki üçgenin üçer kenarı var: 3 + 3 = 6. B’deki karenin dört kenarı var. Hepsi 6 + 4 = 10 kenar.", { ...visual("shapeSet", "Toplam kenarı bul", { labeled: [{ label: "A", shapes: ["triangle", "triangle"] }, { label: "B", shapes: ["square"] }] }), alt: "A bölümünde birbirine değmeyen iki üçgen, B bölümünde bir kare bulunuyor." }),
        shapeEvidenceQuestion("long-sides-card", "A: yatayda geniş ve dikeyde kısa bir dikdörtgen. B: yatayda dar ve dikeyde uzun bir dikdörtgen.", "İki kartın da dört köşesi var. Uzun kenarları görselde yukarıdan aşağıya uzanan kart hangisidir?", ["İkisi de", "Hiçbiri", "B", "A"], "B", "A geniştir: uzun kenarları soldan sağa uzanır. B uzundur: uzun kenarları yukarıdan aşağıya uzanır. Kartın yönü değişse de dört köşesi kalır."),
        shapeEvidenceQuestion("two-tiles-outline", "Yan yana bitişik aynı boyda iki kare. Ortada kesik ayırma çizgisi var. Renkli dış çizgi, yatayda iki kare, dikeyde bir kare uzunluğundadır.", "İki eş kare arada boşluk kalmadan birleşiyor. Kalem yalnız renkli dış çizgiyi izlerse hangi şeklin sınırını çizer?", ["Çember", "Kare olmayan bir dikdörtgen", "Kare", "Üçgen"], "Kare olmayan bir dikdörtgen", "İki kare, tam bir kenar boyunca birleşiyor. Ortadaki çizgi dış sınırda değildir. Üst ve alt kenar uzarken sağ ve sol kenar bir kare kenarı kadar kalır. Böylece uzun bir dikdörtgen oluşur."),
        q("Görselde köşesi olan her şekle bir çıkartma konacak. Kaç çıkartma gerekir?", ["5", "4", "6", "7"], "5", "İki karenin ve üç üçgenin köşesi var; bu beş şekle birer çıkartma gerekir. Çemberin köşesi olmadığı için ona çıkartma konmaz.", { ...visual("shapeSet", "Köşeli şekilleri say", { shapes: ["square", "square", "triangle", "triangle", "triangle", "circle"] }), alt: "Görselde iki kare, üç üçgen ve bir çember var." }),
        q("Bir geometrik yapıdaki şekillerin toplam 11 köşesi vardır. Yapıda bir kare ve bir üçgen varsa kalan şeklin kaç köşesi vardır?", ["0", "3", "4", "5"], "4", "Kare 4, üçgen 3 köşedir; 11 - 7 = 4 köşe kalır."),
        q("Görselde farklı yönlere çevrilmiş dört şekil var. Hangileri aynı şekil türüdür?", ["A ve B", "A ve C", "B ve D", "C ve D"], "A ve C", "A ve C'nin yönleri farklı olsa da ikisi de üçgendir.", visual("rotatedShapes", "Yön değişse de şekil aynı", { items: [{ id: "A", shape: "triangle", rotate: 0 }, { id: "B", shape: "square", rotate: 20 }, { id: "C", shape: "triangle", rotate: 180 }, { id: "D", shape: "circle", rotate: 0 }] }))
      ]
    },

    "veriye-dayali-arastirma": {
      kolay: [
        q("Sınıfta çocuklara en sevdikleri meyve soruluyor. Elma, muz ve çilek cevapları hangi tür bilgidir?", ["Renk", "Kategori", "Uzunluk", "Saat"], "Kategori", "Meyve türleri farklı kategoriler oluşturur."),
        q("Görseldeki nesne grafiğinde elma 5, muz 3 kez seçilmiştir. Daha çok seçilen meyve hangisidir?", ["Elma", "Muz", "İkisi eşit", "Armut"], "Elma", "5 elma simgesi, 3 muz simgesinden daha fazladır.", visual("chart", "Sevilen meyveler", { items: [{ label: "Elma", value: 5 }, { label: "Muz", value: 3 }] })),
        q("Öğretmen sınıftaki kalemleri renklerine göre ayırmak istiyor. Hangi soru bu araştırmaya uygundur?", ["Kalemler hangi renktir?", "Bugün hava nasıl?", "Saat kaç?", "Kapı kaç adım?"], "Kalemler hangi renktir?", "Araştırma sorusu kalemlerin renk kategorilerini öğrenmeye yöneliktir."),
        q("Bir çetelede her çizgi bir kitabı gösteriyor. Dört çizgi varsa kaç kitap kaydedilmiştir?", ["2", "3", "4", "5"], "4", "Her çizgi bir kitabı gösterdiği için dört çizgi dört kitaptır."),
        q("Görselde kırmızı 4, mavi 4, sarı 2 oy almıştır. Eşit oy alan renkler hangileridir?", ["Kırmızı ve mavi", "Mavi ve sarı", "Kırmızı ve sarı", "Üçü de"], "Kırmızı ve mavi", "Kırmızı ve mavi renklerin oyları dörderdir.", visual("chart", "Renk oyları", { items: [{ label: "Kırmızı", value: 4 }, { label: "Mavi", value: 4 }, { label: "Sarı", value: 2 }] })),
        q("Verileri karışık bırakmak yerine tabloya yazmanın yararı nedir?", ["Veriyi saklamak", "Veriyi düzenli görmek", "Sayıları yok etmek", "Soruyu değiştirmek"], "Veriyi düzenli görmek", "Tablo, toplanan bilgileri düzenli ve anlaşılır gösterir."),
        q("Bir grafikte kediyi seven 6, köpeği seven 8 çocuk vardır. En çok sevilen hayvan hangisidir?", ["Kedi", "Köpek", "İkisi eşit", "Kuş"], "Köpek", "8, 6'dan büyük olduğu için köpek daha çok seçilmiştir."),
        q("Görseldeki sıklık tablosunda kırmızı top 3, yeşil top 5 tanedir. Toplam kaç top kaydedilmiştir?", ["6", "7", "8", "9"], "8", "3 + 5 = 8 top vardır.", visual("chart", "Top renkleri", { items: [{ label: "Kırmızı", value: 3 }, { label: "Yeşil", value: 5 }] })),
        q("Bir araştırmada önce ne yapılmalıdır?", ["Cevabı uydurmak", "Araştırma sorusu belirlemek", "Grafiği silmek", "Sonucu değiştirmek"], "Araştırma sorusu belirlemek", "Veri toplamadan önce neyi öğrenmek istediğimizi belirlemeliyiz."),
        q("Görselde oyun tercihleri verilmiştir: saklambaç 5, seksek 2, ip atlama 4. En az seçilen oyun hangisidir?", ["Saklambaç", "Seksek", "İp atlama", "Hepsi eşit"], "Seksek", "En küçük sayı 2 olduğu için seksek en az seçilmiştir.", visual("chart", "Oyun tercihleri", { items: [{ label: "Saklambaç", value: 5 }, { label: "Seksek", value: 2 }, { label: "İp atlama", value: 4 }] }))
      ],
      orta: [
        q("Sınıfın kitap türü tercihlerini öğrenmek isteyen Elif, yalnız iki arkadaşına soruyor. Daha güvenilir sonuç için ne yapmalıdır?", ["Kimseye sormamalı", "Sınıftaki daha çok çocuğa sormalı", "Cevapları değiştirmeli", "Soruyu silmeli"], "Sınıftaki daha çok çocuğa sormalı", "Araştırılan gruptan daha çok kişiye sormak sınıfı daha iyi temsil eder."),
        q("Görseldeki grafikte masal 6, şiir 3, bilgi kitabı 5 kez seçilmiştir. Masal ile şiir arasındaki fark kaçtır?", ["2", "3", "4", "5"], "3", "6 - 3 = 3 seçim farkı vardır.", visual("chart", "Kitap türleri", { items: [{ label: "Masal", value: 6 }, { label: "Şiir", value: 3 }, { label: "Bilgi", value: 5 }] })),
        q("'Sınıfımızdaki çocukların en sevdiği mevsim hangisidir?' sorusunu cevaplamak için hangi veri toplanmalıdır?", ["Çocukların boyları", "Sevdikleri mevsimler", "Kalem renkleri", "Kitap sayıları"], "Sevdikleri mevsimler", "Araştırma sorusuyla doğrudan ilgili veri mevsim tercihleridir."),
        q("Çetele tablosunda elma için 7, armut için 5 çizgi vardır. İki meyve için toplam kaç çizgi kullanılmıştır?", ["10", "11", "12", "13"], "12", "7 + 5 = 12 çizgidir."),
        q("Görselde üç ulaşım tercihi vardır. Otobüs 7, yürüyüş 4, bisiklet 6 oy almıştır. Otobüs ve bisiklet toplam kaç oy almıştır?", ["11", "12", "13", "17"], "13", "7 + 6 = 13 oy eder.", visual("chart", "Okula ulaşım", { items: [{ label: "Otobüs", value: 7 }, { label: "Yürüyüş", value: 4 }, { label: "Bisiklet", value: 6 }] })),
        q("Aynı soru bugün ve yarın farklı çocuklara sorulursa sonuçların değişebilmesinin nedeni nedir?", ["Grafik bozulur", "Cevap veren kişiler değişir", "Sayılar kaybolur", "Sorunun harfleri değişir"], "Cevap veren kişiler değişir", "Farklı kişiler farklı tercihler bildirebilir."),
        q("Bir nesne grafiğinde her yıldız bir çocuğu gösteriyor. Mavi sütunda 8 yıldız, sarı sütunda 5 yıldız varsa mavi kaç fazla seçilmiştir?", ["2", "3", "4", "5"], "3", "8 - 5 = 3'tür."),
        q("Görselde pazartesi 4, salı 6, çarşamba 5 kitap okunmuştur. En çok kitap hangi gün okunmuştur?", ["Pazartesi", "Salı", "Çarşamba", "Her gün eşit"], "Salı", "En büyük değer 6 ve salı gününe aittir.", visual("chart", "Okunan kitaplar", { items: [{ label: "Pzt", value: 4 }, { label: "Salı", value: 6 }, { label: "Çrş", value: 5 }] })),
        q("Toplanan verilerin araştırma sorusuna cevap vermediği fark edilirse en doğru davranış hangisidir?", ["Sonucu uydurmak", "Uygun veriyi yeniden toplamak", "Tabloyu boş bırakmak", "Soruyu gizlemek"], "Uygun veriyi yeniden toplamak", "Araştırma sorusuyla ilgili ve doğru veri toplanmalıdır."),
        q("Görselde kedi 5, köpek 5, kuş 3 oy almıştır. 'Kedi en çok seçilmiştir.' yorumu neden eksiktir?", ["Kedi hiç seçilmedi", "Köpek de aynı sayıda seçildi", "Kuş daha çok seçildi", "Grafik yok"], "Köpek de aynı sayıda seçildi", "Kedi ve köpek beşer oyla en çok seçilen iki kategoridir.", visual("chart", "Evcil hayvan oyları", { items: [{ label: "Kedi", value: 5 }, { label: "Köpek", value: 5 }, { label: "Kuş", value: 3 }] }))
      ],
      zor: [
        q("Bir sınıfın oyun tercihi grafiğinde top oyunu 8, seksek 5, satranç 7 oy almıştır. Top oyunu ile satranç toplamı, seksekten kaç fazladır?", ["8", "9", "10", "15"], "10", "8 + 7 = 15; 15 - 5 = 10."),
        q("Görselde üç günün geri dönüşüm sayıları 6, 9 ve 7'dir. En çok olan günden en az olan günün sayısı çıkarılırsa sonuç kaçtır?", ["2", "3", "4", "5"], "3", "En çok 9, en az 6'dır; fark 3'tür.", visual("chart", "Geri dönüşüm kutuları", { items: [{ label: "Pzt", value: 6 }, { label: "Salı", value: 9 }, { label: "Çrş", value: 7 }] })),
        q("Bir araştırmada 18 çocuktan 7'si elma, 6'sı muz seçti. Kalan çocuklar çilek seçtiğine göre çileği kaç çocuk seçmiştir?", ["4", "5", "6", "7"], "5", "7 + 6 = 13; 18 - 13 = 5 çocuk çilek seçmiştir."),
        q("Bir grafiğe göre A kitabı 4, B kitabı 7 kez okunmuştur. A'nın B ile eşit olması için kaç kez daha okunması gerekir?", ["2", "3", "4", "5"], "3", "4'e 3 eklenince 7 olur."),
        q("Görseldeki çetelede A için 5, B için 8, C için 6 işaret vardır. A ve C birlikte B'den kaç fazladır?", ["2", "3", "4", "5"], "3", "5 + 6 = 11; 11 - 8 = 3.", visual("chart", "Çetele sonuçları", { items: [{ label: "A", value: 5 }, { label: "B", value: 8 }, { label: "C", value: 6 }] })),
        q("'Okulumuzdaki herkes hangi oyunu seviyor?' sorusu yalnız 1/A sınıfına sorulursa hangi sorun oluşur?", ["Soru çok kısa olur", "Tüm okulu temsil etmeyebilir", "Hiç veri oluşmaz", "Grafik çizilemez"], "Tüm okulu temsil etmeyebilir", "Yalnız bir sınıfın cevapları bütün okulun tercihini göstermeyebilir."),
        q("Bir nesne grafiğinde her resim 2 oy gösteriyor. Mavi için 4 resim varsa kaç oy vardır?", ["4", "6", "8", "10"], "8", "Her resim 2 oy ise 4 × 2 = 8 oy vardır."),
        q("Görselde her simge 2 kitabı gösteriyor. Masal için 3, şiir için 2 simge vardır. İki türde toplam kaç kitap vardır?", ["5", "8", "10", "12"], "10", "Masal 6, şiir 4 kitaptır; toplam 10.", visual("pictograph", "Her simge 2 kitap", { unit: 2, items: [{ label: "Masal", symbols: 3 }, { label: "Şiir", symbols: 2 }] })),
        q("Bir veri tablosunda kırmızı 6, mavi 9'dur. Sonradan 3 kırmızı seçim daha eklenirse hangi yorum doğru olur?", ["Mavi daha çok kalır", "Kırmızı daha çok olur", "İki renk eşit olur", "Toplam azalır"], "İki renk eşit olur", "6 + 3 = 9 olur; kırmızı ve mavi eşitlenir."),
        q("Görselde A 7, B 4, C 6 oy almıştır. En az seçilene 3 oy eklenirse yeni durumda en çok hangi kategoriler olur?", ["Yalnız A", "A ve B", "A ve C", "Yalnız C"], "A ve B", "B'nin oyu 4 + 3 = 7 olur; A da 7 oyla eşit en çoktur.", visual("chart", "Oylar değişirse", { items: [{ label: "A", value: 7 }, { label: "B", value: 4 }, { label: "C", value: 6 }] }))
      ]
    }
  };

  const topicNames = {
    "sayilar-ve-nicelikler": "Sayılar ve Nicelikler",
    "uzunluk-ve-kutle-olcme": "Uzunluk ve Kütle Ölçme",
    "paralarimiz": "Paralarımız",
    "toplama-ve-cikarma": "Toplama ve Çıkarma",
    "konum-ve-es-nesneler": "Konum ve Eş Nesneler",
    "geometrik-sekiller": "Geometrik Şekiller",
    "veriye-dayali-arastirma": "Veriye Dayalı Araştırma"
  };

  const tests = [];
  Object.keys(banks).forEach(function (topic) {
    difficulties.forEach(function (difficulty) {
      const slug = "1-sinif-matematik-" + topic + "-" + difficulty + "-test-1";
      const questions = banks[topic][difficulty].map(function (question, index) {
        question.id = index + 1;
        if (question.visual) {
          question.image = "images/tests/" + slug + "-soru-" + (index + 1) + ".svg";
          question.imageAlt = question.visual.alt || question.visual.title;
        }
        return question;
      });
      tests.push({
        classLevel: 1,
        subject: "matematik",
        subjectName: "Matematik",
        topic: topic,
        topicName: topicNames[topic],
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

// Reviewed items keyed by stable test slug and one-based question number.
(function () {
  const revisions = {
    "1-sinif-matematik-sayilar-ve-nicelikler-kolay-test-1": {
      10: {"explanation":"İki dörtlük grubu birleştirince 8 top olur. Tek topu da sayınca 9 top buluruz.","imageAlt":"Gruplardaki nesne sayıları sırasıyla 4, 4, 1."},
    },
    "1-sinif-matematik-uzunluk-ve-kutle-olcme-zor-test-1": {
      3: {"explanation":"Ölçüm tahminden büyük. 7 silgiden 9 silgiye ulaşmak için 2 silgi daha gerekir."},
    },
    "1-sinif-matematik-paralarimiz-kolay-test-1": {
      5: {"explanation":"20 TL iki tane 10 TL eder. Bu yüzden 20 TL olan kartın değeri daha büyüktür.","imageAlt":"Para kartları soldan sağa 10, 20 TL."},
    },
    "1-sinif-matematik-paralarimiz-zor-test-1": {
      4: {"explanation":"İki kart da 10 TL değerinde. İki onluğu birleştirince 20 TL elde ederiz."},
      5: {"explanation":"İki tane 5 TL kartını birleştir. 5 + 5 = 10 TL olur. Tek kart kullanırsan 5 TL eksik kalır.","imageAlt":"Para kartları soldan sağa 5, 5, 10 TL."},
      8: {"explanation":"İki küçük kartın toplamı 50 + 50 = 100 TL olur. Kart sayıları farklı olsa da değerler eşittir."},
    },
    "1-sinif-matematik-toplama-ve-cikarma-kolay-test-1": {
      4: {"explanation":"İki grupta da 6 parça var. Hepsini bulmak için 6 + 6 = 12 işlemini yaparız."},
      6: {"explanation":"Kuşların yediği 4 yemi toplamdan çıkarırız. 15 − 4 = 11 yem kalır."},
    },
    "1-sinif-matematik-toplama-ve-cikarma-orta-test-1": {
      1: {"explanation":"Önce bulduğu taşları ekleriz. 8 + 5 = 13 taş olur. Verdiği 2 taşı çıkarınca 11 taş kalır."},
      3: {"explanation":"Önce inenleri çıkarırız. 14 − 4 = 10 yolcu kalır. Binenleri ekleyince 10 + 3 = 13 olur."},
      5: {"explanation":"7’den sonra 8, 9, 10, 11, 12 diye say. Beş adım ilerledin. Eksik sayı 5 olur."},
      6: {"explanation":"Ödünç verilenlerle kitap sayısı 18 − 7 = 11 olur. Geri gelen 2 kitapla 13 kitaba ulaşırız."},
      8: {"explanation":"Sol taraf 5 + 4 = 9 eder. Sağda 3 var. İki tarafı eşitlemek için 9 − 3 = 6 ekleriz."},
      9: {"explanation":"İlk gruptan sonra dışarıda 16 − 5 = 11 civciv kalır. 2 civciv daha girince dışarıda 9 kalır."},
      10: {"explanation":"İleri giderken toplarız, 10 + 4 = 14 olur. Geri dönerken çıkarırız, 14 − 3 = 11 olur."},
    },
    "1-sinif-matematik-toplama-ve-cikarma-zor-test-1": {
      1: {"explanation":"Önce kazanılan puanları topla. 7 + 5 = 12 puan eder. Silinen 3 puanı çıkarınca 9 kalır."},
      2: {"explanation":"İki kutunun toplamı 16 boncuk. İlk kutudaki 9 boncuğu çıkarınca diğer kutuya 7 boncuk kalır."},
      3: {"explanation":"Rafta 13 kitaptan 8 tanesi kaldı. Eksilen kitapları bulmak için 13 − 8 = 5 işlemini yaparız."},
      5: {"explanation":"Önce toplamı bul. 8 + 4 = 12 eder. 15 ile 12 arasındaki fark 3 olduğu için 15 − 3 yazmalısın."},
      6: {"explanation":"İki seferde 6 + 5 = 11 bilye çıktı. Başlangıçtaki 20 bilyeden 11 çıkarınca 9 bilye kalır."},
      8: {"explanation":"Önce üç grubu birleştir. 4 + 7 + 5 = 16 oyuncak olur. Alınan 6 oyuncağı çıkarınca 10 kalır.","imageAlt":"1. raf 4, 2. raf 7, 3. raf 5."},
    },
    "1-sinif-matematik-geometrik-sekiller-kolay-test-1": {
      10: {"explanation":"Üçgenin üç köşesi vardır. Kare ve dikdörtgende dört köşe vardır. Çemberin köşesi yoktur."},
    },
    "1-sinif-matematik-geometrik-sekiller-orta-test-1": {
      8: {"explanation":"Üçgenin çevresinde üç düz kenar sayarız. Bu yüzden üç kenarlı şekillerle aynı gruba girer."},
    },
    "1-sinif-matematik-veriye-dayali-arastirma-kolay-test-1": {
      8: {"explanation":"İki renkteki topları birlikte sayarız. 3 kırmızı ve 5 yeşil top toplam 8 top eder.","imageAlt":"Kırmızı 3, Yeşil 5."},
    },
    "1-sinif-matematik-veriye-dayali-arastirma-orta-test-1": {
      2: {"explanation":"Farkı bulmak için daha az seçilenin sayısını büyük sayıdan çıkarırız. 6 − 3 = 3 seçim.","imageAlt":"Masal 6, Şiir 3, Bilgi 5."},
      4: {"explanation":"İki meyvenin çizgilerini bir arada sayarız. 7 çizgiye 5 çizgi ekleyince 12 çizgi olur."},
      5: {"explanation":"Yalnız otobüs ve bisiklet oylarını toplarız. 7 + 6 = 13 oy eder.","imageAlt":"Otobüs 7, Yürüyüş 4, Bisiklet 6."},
      7: {"explanation":"Mavi ve sarı yıldızları eşleştirince 5 çift oluşur. Mavi sütunda 8 − 5 = 3 yıldız artar."},
    },
    "1-sinif-matematik-veriye-dayali-arastirma-zor-test-1": {
      1: {"explanation":"İki oyunun oylarını önce topla. 8 + 7 = 15 eder. Sekseğin 5 oyunu çıkarınca fark 10 olur."},
      2: {"explanation":"En büyük sayı 9, en küçük sayı 6. Bu iki günün farkını 9 − 6 = 3 işlemiyle buluruz.","imageAlt":"Pzt 6, Salı 9, Çrş 7."},
      4: {"explanation":"A için 4 okuma var. B için 7 okuma var. Eşitlik için A’ya 7 − 4 = 3 okuma eklenmelidir."},
      5: {"explanation":"A ile C toplam 5 + 6 = 11 işarettir. B için 8 işaret var. Aralarındaki fark 11 − 8 = 3 olur.","imageAlt":"A 5, B 8, C 6."},
    },
  };
  for (const test of window.TESTCOZ_TESTS) {
    const items = revisions[test.slug];
    if (!items) continue;
    for (const [number, edit] of Object.entries(items)) {
      const question = test.questions[Number(number) - 1];
      Object.assign(question, edit);
      if (edit.choices) question.options = edit.choices.slice();
    }
  }
})();
