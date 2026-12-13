/* 2. sınıf Matematik testleri — Türkiye Yüzyılı Maarif Modeli konu kapsamı.
   Sorular ortak test motorunu, görseller ortak SVG üreticisini kullanır. */
(function () {
  const difficulties = ["kolay", "orta", "zor"];

  function visual(type, title, data) {
    return { type: type, title: title, data: data };
  }

  function q(question, choices, correct, explanation, picture) {
    const correctAnswer = choices.indexOf(String(correct));
    if (correctAnswer < 0) throw new Error("Doğru cevap seçeneklerde yok: " + question);
    return { question: question, choices: choices, correctAnswer: correctAnswer, explanation: explanation, image: null, visual: picture || null };
  }

  function numeric(question, answer, wrongs, explanation, picture, seed) {
    const values = [answer].concat(wrongs).map(String).filter(function (value, index, list) { return list.indexOf(value) === index; });
    let delta = 1;
    while (values.length < 4) {
      const candidate = String(Number(answer) + delta);
      if (!values.includes(candidate)) values.push(candidate);
      delta += 1;
    }
    const shift = (seed || question.length) % 4;
    const choices = values.slice(shift).concat(values.slice(0, shift));
    return q(question, choices, answer, explanation, picture);
  }

  function orderNumbers(values, descending) {
    return values.slice().sort(function (a, b) { return descending ? b - a : a - b; }).join(" < ");
  }

  const numberConfigs = {
    kolay: { n: 34, m: 43, third: 41, start: 20, step: 2, target: 48 },
    orta: { n: 58, m: 85, third: 65, start: 25, step: 5, target: 72 },
    zor: { n: 76, m: 67, third: 83, start: 38, step: 3, target: 93 }
  };

  function numbersOne(difficulty) {
    const c = numberConfigs[difficulty];
    const tens = Math.floor(c.n / 10);
    const ones = c.n % 10;
    const sorted = [c.n, c.m, c.third].slice().sort(function (a, b) { return a - b; });
    return [
      q("Kütüphane kartında " + c.n + " yazıyor. Bu sayı kaç onluk ve kaç birlikten oluşur?", [tens + " onluk " + ones + " birlik", ones + " onluk " + tens + " birlik", tens + " onluk", ones + " birlik"], tens + " onluk " + ones + " birlik", c.n + " sayısında onlar basamağı " + tens + ", birler basamağı " + ones + "tir."),
      q("Görselde " + tens + " onluk çubuk ve " + ones + " birlik küp vardır. Modellenen sayı hangisidir?", [String(c.n), String(tens + ones), String(tens * 10), String(ones * 10 + tens)], c.n, tens + " onluk " + (tens * 10) + ", " + ones + " birlik " + ones + " eder; sayı " + c.n + "tür.", visual("chart", "Onluk ve birlik modeli", { items: [{ label: "Onluk", value: tens }, { label: "Birlik", value: ones }] })),
      q("Sınıf kitaplığında bir rafta " + c.n + ", diğer rafta " + c.m + " kitap vardır. Hangi raftaki sayı daha büyüktür?", [String(Math.max(c.n, c.m)), String(Math.min(c.n, c.m)), String(Math.abs(c.n - c.m)), String(c.n + c.m)], Math.max(c.n, c.m), "Onlar basamakları karşılaştırıldığında " + Math.max(c.n, c.m) + " daha büyüktür."),
      q(c.n + ", " + c.m + " ve " + c.third + " sayılarının küçükten büyüğe doğru sıralanışı hangisidir?", [sorted.join(" < "), [sorted[2], sorted[1], sorted[0]].join(" < "), [sorted[0], sorted[2], sorted[1]].join(" < "), [sorted[1], sorted[0], sorted[2]].join(" < ")], sorted.join(" < "), "Sayılar küçükten büyüğe " + sorted.join(", ") + " biçiminde sıralanır."),
      numeric("Sayı yolunda " + c.start + "den başlayıp " + c.step + "şer ilerleyen çocuk " + [c.start, c.start + c.step, c.start + 2 * c.step].join(", ") + " sayılarını söylüyor. Sıradaki sayı kaçtır?", c.start + 3 * c.step, [c.start + 2 * c.step + 1, c.start + 4 * c.step, c.start + 2 * c.step - 1], "Her adımda " + c.step + " eklenir; sıradaki sayı " + (c.start + 3 * c.step) + " olur.", visual("numberLine", "Ritmik sayma", { start: c.start, end: c.start + 4 * c.step, arrow: [c.start, c.start + c.step, c.start + 2 * c.step, c.start + 3 * c.step] }), 5),
      numeric(c.target + " numaralı koltuğun hemen öncesindeki ve hemen sonrasındaki sayıların toplamı kaçtır?", (c.target - 1) + (c.target + 1), [c.target * 2 - 1, c.target * 2 + 1, c.target], (c.target - 1) + " + " + (c.target + 1) + " = " + (c.target * 2) + ".", null, 6),
      numeric(c.n + " sayısındaki " + tens + " rakamının basamak değeri kaçtır?", tens * 10, [tens, ones * 10, c.n], "Onlar basamağındaki " + tens + " rakamının değeri " + tens + " onluk, yani " + (tens * 10) + "dur.", null, 7),
      numeric("Görseldeki sayı örüntüsü " + c.start + ", " + (c.start + c.step) + ", ?, " + (c.start + 3 * c.step) + " biçimindedir. Soru işaretinin yerine ne gelmelidir?", c.start + 2 * c.step, [c.start + c.step + 1, c.start + 3 * c.step, c.start + 4 * c.step], "Örüntü " + c.step + "şer arttığı için eksik sayı " + (c.start + 2 * c.step) + "dir.", visual("equation", "Eksik sayıyı bul", { text: c.start + ", " + (c.start + c.step) + ", ?, " + (c.start + 3 * c.step) }), 8),
      numeric("Bir sayı " + tens + " onluk ve " + ones + " birlikten oluşuyor. Bu sayının " + c.step + " fazlası kaçtır?", c.n + c.step, [c.n - c.step, c.n + c.step + 1, tens + ones + c.step], c.n + " + " + c.step + " = " + (c.n + c.step) + ".", null, 9),
      numeric("Görselde " + (c.target - 2) + ", " + (c.target - 1) + " ve " + c.target + " numaralı duraklar sıralıdır. Ortadaki durak numarası ile son durak numarasının farkı kaçtır?", 1, [2, c.step, c.target], c.target + " - " + (c.target - 1) + " = 1.", visual("numberLine", "Ardışık duraklar", { start: c.target - 3, end: c.target + 1, arrow: [c.target - 2, c.target - 1, c.target] }), 10)
    ];
  }

  const measureConfigs = {
    kolay: { moneyA: 12, moneyB: 8, budget: 30, hour: 2, addHour: 1, day: 11, addDay: 3, long: 18, short: 12, share: 10 },
    orta: { moneyA: 24, moneyB: 17, budget: 50, hour: 3, addHour: 2, day: 16, addDay: 7, long: 35, short: 19, share: 16 },
    zor: { moneyA: 36, moneyB: 28, budget: 80, hour: 4, addHour: 3, day: 18, addDay: 9, long: 48, short: 27, share: 18 }
  };

  function numbersTwo(difficulty) {
    const c = measureConfigs[difficulty];
    const card = { kolay: "Başlangıç kartında", orta: "Uygulama kartında", zor: "Akıl yürütme kartında" }[difficulty];
    return [
      numeric("Defne " + c.moneyA + " TL'lik kitap ile " + c.moneyB + " TL'lik kalemlik alıyor. Toplam kaç TL öder?", c.moneyA + c.moneyB, [c.moneyA - c.moneyB, c.moneyA + c.moneyB + 2, c.moneyA], c.moneyA + " + " + c.moneyB + " = " + (c.moneyA + c.moneyB) + " TL.", null, 1),
      numeric("Görselde kumbarada " + c.budget + " TL vardır. " + c.moneyA + " TL harcanırsa kaç TL kalır?", c.budget - c.moneyA, [c.budget + c.moneyA, c.moneyA, c.budget - c.moneyA + 2], c.budget + " - " + c.moneyA + " = " + (c.budget - c.moneyA) + " TL kalır.", visual("coins", "Kumbara hesabı", { values: [c.budget, c.moneyA] }), 2),
      numeric("Saat " + c.hour + ".00'yi gösteriyor. " + c.addHour + " saat sonra saat kaç olur?", c.hour + c.addHour, [c.hour, c.hour + c.addHour + 1, Math.max(1, c.hour - c.addHour)], c.hour + " + " + c.addHour + " = " + (c.hour + c.addHour) + "; saat " + (c.hour + c.addHour) + ".00 olur.", null, 3),
      numeric("Takvimde ayın " + c.day + ". günündeyiz. " + c.addDay + " gün sonra ayın kaçı olur?", c.day + c.addDay, [c.day + c.addDay - 1, c.day + c.addDay + 1, c.day - c.addDay], c.day + " + " + c.addDay + " = " + (c.day + c.addDay) + ".", null, 4),
      numeric("Görselde mavi şerit " + c.long + " cm, sarı şerit " + c.short + " cm'dir. Mavi şerit kaç santimetre daha uzundur?", c.long - c.short, [c.long + c.short, c.short, c.long - c.short + 2], c.long + " - " + c.short + " = " + (c.long - c.short) + " cm.", visual("bars", "Şeritlerin uzunluğu", { items: [{ label: "Mavi", value: c.long }, { label: "Sarı", value: c.short }] }), 5),
      q(card + ", bir silginin uzunluğunu ölçmek için hangi birimi kullanmak daha uygundur?", ["Santimetre", "Metre", "Kilometre", "Litre"], "Santimetre", "Silgi gibi küçük nesnelerin uzunluğu santimetreyle ölçülür."),
      q(card + ", eşit kollu terazide elma kefesi aşağıda, boş kutu kefesi yukarıdadır. Buna göre hangisi doğrudur?", ["Elma daha ağırdır", "Boş kutu daha ağırdır", "İkisi eşittir", "Uzunlukları eşittir"], "Elma daha ağırdır", "Terazide aşağı inen kefe daha ağır olan nesneyi gösterir."),
      numeric("Görselde " + c.share + " düğme iki eş kutuya paylaştırılıyor. Her kutuya kaç düğme konur?", c.share / 2, [c.share, c.share / 2 + 1, c.share / 2 - 1], c.share + " düğme iki eş gruba ayrılınca her grupta " + (c.share / 2) + " düğme olur.", visual("dots", "Eşit paylaşma", { groups: [{ label: "1. kutu", count: c.share / 2 }, { label: "2. kutu", count: c.share / 2 }] }), 8),
      numeric("Ece'nin " + c.budget + " TL'si vardır. Önce " + c.moneyA + " TL, sonra " + c.moneyB + " TL harcıyor. Kaç TL'si kalır?", c.budget - c.moneyA - c.moneyB, [c.budget - c.moneyA, c.budget - c.moneyB, c.moneyA + c.moneyB], c.moneyA + " + " + c.moneyB + " = " + (c.moneyA + c.moneyB) + "; " + c.budget + " - " + (c.moneyA + c.moneyB) + " = " + (c.budget - c.moneyA - c.moneyB) + " TL.", null, 9),
      numeric("Görselde bir yolun ilk bölümü " + c.long + " metre, ikinci bölümü " + c.short + " metredir. Yolun tamamı kaç metredir?", c.long + c.short, [c.long - c.short, c.long, c.short], c.long + " + " + c.short + " = " + (c.long + c.short) + " metredir.", visual("chart", "Yol bölümleri", { items: [{ label: "1. bölüm", value: c.long }, { label: "2. bölüm", value: c.short }] }), 10)
    ];
  }

  const operationConfigs = {
    kolay: { a: 26, b: 13, c: 8, groups: 3, each: 4, start: 5, step: 3 },
    orta: { a: 47, b: 28, c: 15, groups: 4, each: 5, start: 12, step: 4 },
    zor: { a: 68, b: 37, c: 24, groups: 5, each: 6, start: 17, step: 5 }
  };

  function operations(difficulty) {
    const c = operationConfigs[difficulty];
    const sum = c.a + c.b;
    const difference = c.a - c.b;
    const missing = c.a - c.c;
    return [
      numeric("Okul şenliğinde sabah " + c.a + ", öğleden sonra " + c.b + " bilet satıldı. Toplam kaç bilet satılmıştır?", sum, [difference, sum + 10, c.a], c.a + " + " + c.b + " = " + sum + ".", null, 1),
      numeric("Görselde kutuda önce " + c.a + " top vardır. " + c.b + " top çıkarılınca kaç top kalır?", difference, [sum, difference + 2, c.b], c.a + " - " + c.b + " = " + difference + ".", visual("equation", "Çıkarma işlemi", { text: c.a + " - " + c.b + " = ?" }), 2),
      numeric("Kütüphaneye " + c.a + " kitap geldi. " + c.b + " kitap daha eklenip " + c.c + " kitap sınıflara verildi. Rafta kaç kitap kaldı?", sum - c.c, [sum, c.a - c.c, sum + c.c], c.a + " + " + c.b + " = " + sum + "; " + sum + " - " + c.c + " = " + (sum - c.c) + ".", null, 3),
      numeric("Bir toplama işleminde eksik sayı + " + c.c + " = " + c.a + " olduğuna göre eksik sayı kaçtır?", missing, [c.a + c.c, c.a, missing + 2], c.a + "dan " + c.c + " çıkarılır: " + c.a + " - " + c.c + " = " + missing + ".", null, 4),
      numeric("Görselde " + c.a + " + " + c.b + " = " + (sum - c.c) + " + ? eşitliği vardır. Soru işareti kaç olmalıdır?", c.c, [c.b, c.a, sum - c.c], "Sol taraf " + sum + "dur. Sağ tarafta " + (sum - c.c) + " olduğuna göre eksik sayı " + c.c + "tür.", visual("equation", "Eşitliği tamamla", { text: c.a + " + " + c.b + " = " + (sum - c.c) + " + ?" }), 5),
      numeric(c.groups + " tabakta " + c.each + "er kurabiye vardır. Tekrarlı toplama yapıldığında toplam kaç kurabiye olur?", c.groups * c.each, [c.groups + c.each, c.groups * c.each + c.each, c.groups * (c.each - 1)], Array(c.groups).fill(c.each).join(" + ") + " = " + (c.groups * c.each) + ".", null, 6),
      q("Bir sepette " + c.a + " elma vardı, bir kısmı dağıtılınca " + difference + " elma kaldı. Dağıtılan elma sayısını bulmak için hangi işlem yapılmalıdır?", [c.a + " - " + difference, c.a + " + " + difference, difference + " - " + c.a, difference + " + " + c.c], c.a + " - " + difference, "Başlangıç sayısından kalan sayı çıkarılarak dağıtılan miktar bulunur."),
      numeric("Görseldeki örüntü " + c.start + ", " + (c.start + c.step) + ", " + (c.start + 2 * c.step) + ", ? biçimindedir. Eksik sayı kaçtır?", c.start + 3 * c.step, [c.start + 2 * c.step + 1, c.start + 4 * c.step, c.start + 2 * c.step - 1], "Sayılar " + c.step + "er artar; eksik sayı " + (c.start + 3 * c.step) + " olur.", visual("equation", "Sayı örüntüsü", { text: c.start + ", " + (c.start + c.step) + ", " + (c.start + 2 * c.step) + ", ?" }), 8),
      numeric(c.a + " - " + c.b + " = " + difference + " işlemindeki sonucu toplama işlemiyle kontrol etmek için " + difference + " sayısına kaç eklenmelidir?", c.b, [c.a, difference, c.c], "Çıkarma işlemi " + difference + " + " + c.b + " = " + c.a + " toplamasıyla kontrol edilir.", null, 9),
      numeric("Görselde birinci kutuda " + c.a + ", ikinci kutuda " + c.b + " boncuk vardır. İki kutudan toplam " + c.c + " boncuk kullanılırsa kaç boncuk kalır?", sum - c.c, [difference, sum, sum + c.c], "Toplam " + sum + " boncuk vardır; " + c.c + " çıkarılınca " + (sum - c.c) + " kalır.", visual("chart", "Boncuk kutuları", { items: [{ label: "1. kutu", value: c.a }, { label: "2. kutu", value: c.b }, { label: "Kullanılan", value: c.c }] }), 10)
    ];
  }

  function geometryOne(difficulty) {
    const factor = difficulty === "kolay" ? 1 : difficulty === "orta" ? 2 : 3;
    const card = { kolay: "Başlangıç kartında", orta: "Uygulama kartında", zor: "Akıl yürütme kartında" }[difficulty];
    const squares = factor + 1;
    const triangles = factor;
    return [
      q(card + ", bir şeklin dört eş kenarı ve dört köşesi olduğu yazıyor. Bu şekil hangisidir?", ["Kare", "Üçgen", "Çember", "Dikdörtgen"], "Kare", "Karenin dört eş kenarı ve dört köşesi vardır."),
      numeric("Görselde " + squares + " kare vardır. Karelerin toplam köşe sayısı kaçtır?", squares * 4, [squares * 3, squares * 4 + 2, squares], "Her karenin 4 köşesi vardır; " + squares + " × 4 = " + (squares * 4) + ".", visual("shapeSet", "Karelerin köşeleri", { shapes: Array(squares).fill("square") }), 2),
      q(card + ", yuvarlanabilen ve köşesi olmayan cisim soruluyor. Doğru cevap hangisidir?", ["Küre", "Küp", "Dikdörtgen prizma", "Kare"], "Küre", "Kürenin köşesi yoktur ve eğri yüzeyi sayesinde yuvarlanır."),
      numeric(squares + " kare ile " + triangles + " üçgenin toplam kenar sayısı kaçtır?", squares * 4 + triangles * 3, [squares * 3 + triangles * 4, squares + triangles, squares * 4 + triangles], "Kareler " + (squares * 4) + ", üçgenler " + (triangles * 3) + " kenar verir; toplam " + (squares * 4 + triangles * 3) + ".", null, 4),
      q(card + ", görselde kare ve dikdörtgen farklı yönlere çevrilmiştir. Yönleri değişince hangisi doğrudur?", ["Şekillerin türü değişmez", "Kare üçgen olur", "Dikdörtgen çember olur", "Köşeler yok olur"], "Şekillerin türü değişmez", "Bir şekli çevirmek, kenar ve köşe özelliklerini değiştirmez.", visual("rotatedShapes", "Yön değişse de şekil aynı", { items: [{ id: "A", shape: "square", rotate: 30 }, { id: "B", shape: "rectangle", rotate: 90 }] })),
      q(card + ", iki eş kare yan yana ve birer kenarları ortak olacak biçimde birleştiriliyor. Dış sınır hangi şekle benzer?", ["Dikdörtgen", "Üçgen", "Çember", "Tek kare"], "Dikdörtgen", "İki eş kare yan yana birleşince uzun bir dikdörtgen oluşur."),
      q(card + ", küpün yüzlerinden biri kâğıda çiziliyor. Hangi düzlemsel şekil elde edilir?", ["Kare", "Üçgen", "Çember", "Beşgen"], "Kare", "Küpün her yüzü kare biçimindedir."),
      numeric("Görselde " + squares + " kare ve " + triangles + " üçgen vardır. Köşesi olan toplam kaç şekil vardır?", squares + triangles, [squares, triangles, squares + triangles + 1], "Karelerin ve üçgenlerin tamamının köşesi vardır: " + squares + " + " + triangles + " = " + (squares + triangles) + ".", visual("shapeSet", "Köşeli şekilleri say", { shapes: Array(squares).fill("square").concat(Array(triangles).fill("triangle")) }), 8),
      q(card + ", yalnızca düz yüzlü cisimlerden bir yapı oluşturulacaktır. Hangisi kullanılmaya en uygundur?", ["Küp", "Küre", "Çember", "Daire"], "Küp", "Küp düz yüzlere sahip üç boyutlu bir cisimdir."),
      numeric("Görselde " + squares + " kare, " + triangles + " üçgen ve 1 çember vardır. Bu şekillerin toplam köşe sayısı kaçtır?", squares * 4 + triangles * 3, [squares * 4 + triangles * 3 + 1, squares + triangles + 1, squares * 3 + triangles * 4], "Çemberin köşesi yoktur; kare ve üçgenlerin köşeleri toplamı " + (squares * 4 + triangles * 3) + "tür.", visual("shapeSet", "Toplam köşe sayısı", { shapes: Array(squares).fill("square").concat(Array(triangles).fill("triangle")).concat(["circle"]) }), 10)
    ];
  }

  const geometryTwoBanks = {
    kolay: [
      { ...q("Krokide sınıf S, kitaplık K ile gösteriliyor. S’den K’ye giden öğrenci önce hangi yöne gider?", ["Sola", "Aşağı", "Sağa", "Yukarı"], "Sağa", "S’den çıkan çizgi önce sayfanın sağına uzanıyor. Çizginin yukarı döndüğü yer ikinci yönü gösteriyor."), image: "images/tests/g2-geo2-first-direction.svg", imageAlt: "S sol alt köşede. Yol iki noktaya sağa, sonra iki noktaya yukarı uzanarak K’de bitiyor." },
      { ...q("Robot B’den H’ye gidiyor. Dönüşten sonra son hareketi hangi yöndedir?", ["Yukarı", "Sağa", "Sola", "Aşağı"], "Aşağı", "Yolu B’den başlayarak izle. İlk bölüm sağa, dönüşten sonraki dik bölüm aşağı gidiyor."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-kolay-test-1-soru-2.svg", imageAlt: "B’den H’ye uzanan çizgi önce üç aralık sağa, sonra iki aralık aşağı gider." },
      q("Bir krokinin üstü kuzeyi gösteriyor. Parkın hemen solundaki fırına gitmek için hangi yöne ilerlemelisin?", ["Kuzeye", "Batıya", "Doğuya", "Güneye"], "Batıya", "Üst kuzey ise sayfanın solu batıdır. Fırın parkın solunda olduğundan parkta duran kişi batıya gider."),
      { ...q("B’den H’ye giderken tüm çizgiyi izlersen kaç adım atarsın?", ["4", "5", "7", "6"], "5", "B’den köşeye kadar 3 aralık, köşeden H’ye kadar 2 aralık var. Noktaları değil aralarındaki geçişleri say: 3 + 2 = 5."), image: "images/tests/g2-geo2-count-gaps.svg", imageAlt: "B’den çizgi sağa üç aralık, sonra aşağı iki aralık uzanıyor. Komşu noktaya her geçiş bir adım." },
      { ...q("Hangi kartı kesik çizgiden katlayınca iki daire üst üste gelir?", ["A", "C", "B", "Hiçbiri"], "B", "B’de iki daire aynı sırada ve çizgiye eşit uzaklıktadır. A’da sıraları, C’de çizgiye uzaklıkları farklıdır."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-kolay-test-1-soru-5.svg", imageAlt: "A’da daireler farklı sıralarda. B’de aynı sırada, her iki daire de çizgiden iki nokta uzaklıkta. C’de aynı sırada, soldaki iki ve sağdaki bir nokta uzaklıkta." },
      q("Bir kare kâğıdı sol kenarı sağ kenarın üzerine gelecek biçimde katlıyorsun. Kat izi nereden geçer?", ["Üst kenar boyunca", "Sol kenar boyunca", "Sol üstten sağ alta", "Üst kenarın ortasından alt kenarın ortasına"], "Üst kenarın ortasından alt kenarın ortasına", "Sol ve sağ kenarlar örtüştüğünde kat izi iki kenarın ortasında kalır. Kat yerinin iki yanındaki yarımlar da üst üste gelir."),
      { ...q("Kareyi kesik çizgiye göre tamamlamak için hangi noktaya ikinci kare çizilmelidir?", ["B", "A", "D", "C"], "D", "Kare orta sırada ve çizginin solunda ikinci noktada. Aynası da orta sırada, çizginin sağında ikinci noktada, yani D’dedir."), image: "images/tests/g2-geo2-square-match.svg", imageAlt: "Kare orta sırada, çizginin solunda ikinci noktada. Sağda A üst sıranın birinci, B orta sıranın birinci, C alt sıranın ikinci, D orta sıranın ikinci noktasıdır." },
      { ...q("B’den H’ye gitmek için daha az adım isteyen yol hangisi?", ["B yolu", "A yolu", "İkisi eşit", "H’ye ulaşılamaz"], "A yolu", "A yolunda 5 aralık var. B yolu önce 2 aşağı, sonra 5 sağa ve 2 yukarı gidiyor: 9 adım. 5 adım 9 adımdan azdır."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-kolay-test-1-soru-8.svg", imageAlt: "A düz çizgisi B’den H’ye 5 aralık sağa gider. B kesik çizgisi 2 aşağı, 5 sağa ve 2 yukarı gider. Her aralık bir adımdır." },
      q("Mert kapıdan iki adım sağa, sonra iki adım sola yürüyor. Sonunda nerededir?", ["Kapının iki adım sağında", "Kapının iki adım solunda", "Kapının önünde", "Kapının iki adım yukarısında"], "Kapının önünde", "İki adım sola döndüğünde sağa gittiği iki adımı geri alır. Yürümüştür ama başlangıç noktası değişmemiştir."),
      { ...q("Kesik çizgiden katlayınca hangi kartta oklar üst üste gelir?", ["A", "B", "C", "Hiçbiri"], "C", "C’de iki ok aynı sırada ve çizgiye eşit uzaklıktadır. Oklar çizgiye doğru bakar; katlandığında soldaki okun yönü sağdakinin yönüyle örtüşür."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-kolay-test-1-soru-10.svg", imageAlt: "A’da eşit uzaklıktaki iki ok da sağa bakıyor. B’de oklar çizgiye bakıyor ama soldaki bir, sağdaki iki nokta uzakta. C’de oklar aynı sırada, çizgiye bakıyor ve ikisi de bir nokta uzakta." }
    ],
    orta: [
      q("Okuldan parka iki farklı yoldan gidilebiliyor. Hangi yolun daha kısa olduğunu bulmak için hangi bilgi gerekir?", ["Durağın kapı rengi", "Her yolun adım sayısı", "Hedefin adı", "Yürüyenin adı"], "Her yolun adım sayısı", "Hedef aynı olsa da yolların uzunluğu farklı olabilir. Her yolun adım sayısını sayıp karşılaştırırsan hangisinin daha kısa olduğunu bulursun."),
      { ...q("B’den H’ye giden iki yolun adım sayısı eşit. Yönünü yalnız bir kez değiştirmek isteyen öğrenci hangisini seçmeli?", ["B yolu", "İkisi de", "Hiçbiri", "A yolu"], "A yolu", "A, beş adım sağa ve üç adım yukarı gider; bir kez döner. B, bir yukarı, iki sağa, iki yukarı ve üç sağa gider; üç kez döner."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-orta-test-1-soru-2.svg", imageAlt: "A düz çizgisi 5 sağa ve 3 yukarı gider. B kesik çizgisi 1 yukarı, 2 sağa, 2 yukarı, 3 sağa gider." },
      { ...q("X ile işaretli noktaya basmak yasak. B’den H’ye, çizgilerden ayrılmadan hangi yol kullanılabilir?", ["A yolu", "B yolu", "İki yol da", "Hiçbiri"], "B yolu", "A, B ile H arasındaki düz yolda X’in bulunduğu noktadan geçer. B yolu bir alt sıraya inip X’e uğramadan H’ye ulaşır."), image: "images/tests/g2-geo2-blocked-point.svg", imageAlt: "A düz çizgisi B’den 5 aralık sağdaki H’ye aynı sıradan gidiyor; X bu sırada, B’nin 3 aralık sağında. B kesik çizgisi 1 aşağı, 5 sağa, 1 yukarı gidiyor." },
      q("Bir krokide önce iki adım sağa, sonra iki adım yukarı gidiyorsun. Başlangıca aynı izi ters yönde izleyerek dönmek için ne yapmalısın?", ["İki sağa, sonra iki aşağı", "İki sola, sonra iki aşağı", "İki aşağı, sonra iki sola", "İki yukarı, sonra iki sağa"], "İki aşağı, sonra iki sola", "Dönüşte son çıktığın bölümü önce geri al: iki aşağı. Sonra ilk sağa gidişi geri al: iki sola. Önce sola gitmek aynı izi izlemez."),
      { ...q("Kareli kâğıdın bir yanına daire ve kare çizildi. Hangi kart çizgiye göre doğru tamamlanmış?", ["C", "A", "Hiçbiri", "B"], "A", "A’da daire daireyle, kare kareyle aynı sırada ve çizgiye eşit uzaklıktadır. B’de iki şeklin yerleri değişmiş; C’de karenin uzaklığı değişmiştir."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-orta-test-1-soru-5.svg", imageAlt: "Her kartta solda daire üst sırada ikinci, kare orta sırada birinci noktada. Sağda A’da daire üst ikinci, kare orta birinci; B’de kare üst ikinci, daire orta birinci; C’de daire üst ikinci, kare orta ikinci." },
      q("Sol ve sağda ikişer etiket var. Bir öğrenci etiket sayıları eşit olduğu için desenin simetrik olduğunu söylüyor. Başka neyi kontrol etmelidir?", ["Etiketlerin üzerinde fiyat olup olmadığını", "Etiketlerin çizginin iki yanında karşılıklı üst üste gelip gelmediğini", "Her iki tarafta farklı sayıda etiket olup olmadığını", "Kesik çizginin rengini"], "Etiketlerin çizginin iki yanında karşılıklı üst üste gelip gelmediğini", "Sayının eşit olması tek başına yeterli değildir. Katlandığında her etiket aynı şekil ve konumdaki karşılığıyla örtüşmelidir."),
      { ...q("Daireler birbirini tamamlıyor. Desenin de simetrik olması için hangi tek değişiklik yeterlidir?", ["Sağdaki kareyi çizgiye bir nokta yaklaştırmak", "Sağdaki daireyi bir sıra aşağı almak", "Soldaki daireyi silmek", "Sağdaki kareyi bir sıra yukarı almak"], "Sağdaki kareyi çizgiye bir nokta yaklaştırmak", "Kareler aynı sırada ama soldaki çizgiden bir, sağdaki iki nokta uzakta. Sağ kare bir nokta yaklaşınca iki uzaklık eşit olur. Dairelere dokunulmaz."), image: "images/tests/g2-geo2-repair-fold.svg", imageAlt: "Üst sıradaki daireler her iki tarafta çizgiden iki nokta uzakta. Alt sırada sol kare çizgiden bir, sağ kare iki nokta uzakta." },
      { ...q("Önce az dönüş kuralı vardı ve A yolu kullanılıyordu. Kural şimdi en az adım. Hangi yolu kullanmalısın?", ["A yolu", "İkisinin de hedefi farklı", "B yolu", "İki yol eşit"], "B yolu", "A: 2 aşağı, 5 sağa, 3 yukarı; 10 adım ve iki dönüş. B: 1 sağa, 1 yukarı, 1 sağa, 1 aşağı, 1 sağa, 1 yukarı, 2 sağa; 8 adım ve altı dönüş. Yeni kural adım sayısına baktığı için B seçilir."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-orta-test-1-soru-8.svg", imageAlt: "A yolu 2 aşağı, 5 sağa, 3 yukarı. B yolu 1 sağa, 1 yukarı, 1 sağa, 1 aşağı, 1 sağa, 1 yukarı, 2 sağa. İki yol aynı başlangıç ve hedefi birleştiriyor." },
      { ...q("Simetriyi tamamlamak için daire hangi harfin olduğu noktaya çizilmeli?", ["M", "L", "K", "N"], "L", "Daire üst sırada ve çizgiden sola doğru ikinci noktada. Ayna görüntüsü üst sırada, çizgiden sağa doğru ikinci noktada olmalı. Orası L."), image: "images/tests/g2-geo2-fold-location.svg", imageAlt: "Daire çizginin solunda üst sıranın ikinci noktasında. Sağda K üst sıranın birinci, L üst sıranın ikinci, M alt sıranın ikinci, N alt sıranın birinci noktasında." },
      { ...q("Bu üç duraktan birinden B’ye, önce iki aralık sola sonra bir aralık aşağı gidiliyor. Başlangıç hangi duraktır?", ["L", "P", "K", "Üçü de"], "P", "B’den ters yolu izle: bir aralık yukarı, sonra iki aralık sağa. Ulaştığın nokta P’dir; P’den iki sola ve bir aşağı gidince yeniden B’ye gelirsin."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-orta-test-1-soru-10.svg", imageAlt: "B soldan ikinci dik çizgi ile üstten üçüncü yatay çizginin kesişiminde. K üstten ikinci sırada, B’nin bir sağında; P aynı sırada B’nin iki sağında; L B ile aynı sırada, B’nin iki sağında." }
    ],
    zor: [
      { ...q("Öğrenci B’den H’ye giderken K durağına uğramak zorunda. Hangi çizgiyi izlemeli?", ["A yolunu", "İki yolu da izleyebilir", "B yolunu", "Hiçbir yolu izleyemez"], "B yolunu", "K üst sıradadır. Kesik B yolu üst sıraya çıkıp K’den geçer. A düz yoldan 5 adımda H’ye ulaşır ama K’ye uğramaz."), image: "images/tests/g2-geo2-required-stop.svg", imageAlt: "B ve H aynı sırada, aralarında 5 adım var. A çizgisi ikisini doğrudan bağlıyor. B çizgisi 2 yukarı, 5 sağa, 2 aşağı gidiyor. K üst sırada dönüşten sonraki sağa gidişin üçüncü adımında." },
      { ...q("Ela B’den H’ye çizgiyi izleyerek gidiyor. Çizgiyi tersten izleyerek dönmek için ilk iki hareket hangisi olmalıdır?", ["2 sağa, 2 yukarı", "2 sola, 2 yukarı", "2 yukarı, 2 sola", "2 aşağı, 2 sağa"], "2 sola, 2 yukarı", "H’ye varmadan önce 2 adım sağa gidilmiş, bu yüzden dönüşte önce 2 sola gidilir. Ondan önceki 2 aşağı adım ise dönüşte 2 yukarı olur."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-zor-test-1-soru-2.svg", imageAlt: "B’den H’ye yol 2 sağa, 2 aşağı, 2 sağa gidiyor. Komşu noktaya geçiş bir adım." },
      q("İki rota aynı yere ulaşıyor. A rotası 10 adım ve 2 dönüş, B rotası 8 adım ve 3 dönüş. Ela en fazla 8 adım atabilir. Önceleri az dönüşlü yolu seçmesi, şimdi hangi yolu seçmesi gerektiğini değiştirir mi?", ["Evet, B’yi seçmeli.", "Hayır, A’yı seçmeli.", "Hayır, ikisi de 8 adım.", "Evet, iki yol da kapanır."], "Evet, B’yi seçmeli.", "A daha az dönüş gerektirir ama 10 adım, 8 adım sınırını aşar. B tam 8 adımda hedefe ulaşır ve yeni koşulu karşılar."),
      { ...q("B’den yola çıkan robot önce iki adım aşağı iniyor. Hedefe varması için kalan iki hareket hangisi olmalıdır?", ["3 sağa, 1 aşağı", "3 sola, 1 yukarı", "1 yukarı, 3 sola", "3 sağa, 1 yukarı"], "3 sağa, 1 yukarı", "B’den 2 aşağı inince yolun ilk köşesindedir. Yatay çizgide 3 sağa, sonraki kısa çizgide 1 yukarı giderek H’ye varır."), image: "images/tests/g2-geo2-next-commands.svg", imageAlt: "Yol B’den başlayıp 2 aşağı, 3 sağa ve 1 yukarı ilerleyerek H’ye varıyor. Her aralık bir adım." },
      { ...q("Yatay kesik çizgiden katlandığında üstteki ok hangi noktaya ve hangi yöne bakacak biçimde çizilmelidir?", ["K, yukarı", "L, aşağı", "K, aşağı", "M, yukarı"], "K, aşağı", "Ok çizginin üstünde ikinci noktada duruyor. Aynı sütunda ve altta ikinci noktada K var. Yatay katlamada yukarı bakan ok aşağı döner."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-zor-test-1-soru-5.svg", imageAlt: "Yatay kat çizgisinin üstünde soldan ikinci sütunda, çizgiden iki nokta uzakta yukarı bakan bir ok var. Alt tarafta aynı sütunun ikinci noktası K, birinci noktası L. M üçüncü sütunun ikinci noktası." },
      q("Arda bir şekli kesik çizgiye göre çiziyor. Soldaki üçgenin sivri ucu çizgiye bakıyor. Sağdaki üçgenin sivri ucu nereye bakmalıdır?", ["Çizgiye doğru", "Çizgiden dışarı", "Yukarı", "Aşağı"], "Çizgiye doğru", "Sağdaki şekil soldakinin ayna görüntüsüdür. Sol üçgenin ucu sağa, sağ üçgenin ucu sola bakar. Böylece iki uç da çizgiye dönüktür."),
      { ...q("Sol desen değişmeyecek. Ayna görüntüsü için sağdaki iki şekli nasıl düzeltmek gerekir?", ["İkisini de bir sıra aşağı almak", "Yalnız daireyi çizgiye yaklaştırmak", "Kare ile dairenin yerini değiştirmek", "Şekillere dokunmamak"], "Kare ile dairenin yerini değiştirmek", "Solda üstte daire, altta kare var. Sağda iki konum doğru ama şekiller ters: üstte kare, altta daire. Yerlerini değiştirince her şekil kendi eşiyle örtüşür."), image: "images/tests/g2-geo2-swap-marks.svg", imageAlt: "Solda üst sıranın çizgiye yakın ilk noktasında daire, alt sıranın ikinci noktasında kare. Sağda üst sıranın ilk noktasında kare, alt sıranın ikinci noktasında daire." },
      { ...q("Öğrenci B’den P’ye mavi çizgiyi izliyor. Krokideki komşu noktalar arasında yürüyebildiğine göre P’ye daha kısa yoldan nasıl gider?", ["Bir sağa", "Bir yukarı", "Bir aşağı", "İki yukarı"], "Bir yukarı", "İki sağ ve iki sol adım birbirini götürür. Geriye başlangıcın bir yukarısına gitmek kalır. Krokide B ile P arasında doğrudan bir aralık vardır."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-zor-test-1-soru-8.svg", imageAlt: "B’den P’ye çizili yol 2 sağa, 1 yukarı, 2 sola. P, B’nin tam bir aralık yukarısında ve doğrudan bağlayan bir çizgi de var." },
      q("İki öğrenci aynı noktadan ve aynı yöne dönük başlıyor. Birincisi doğuya 3, kuzeye 2 adım; ikincisi kuzeye 2, doğuya 3 adım gidiyor. Sonuç nedir?", ["İkisi farklı yerlerde, adımları eşit.", "Birinci öğrenci daha az adım attı.", "İkinci öğrenci daha az adım attı.", "Aynı yere farklı yollarla ulaştılar."], "Aynı yere farklı yollarla ulaştılar.", "İkisi de başlangıca göre 3 adım doğuya ve 2 adım kuzeye ilerledi. Hareketlerin sırası değiştiği için izledikleri yollar farklıdır ama varış noktaları aynıdır."),
      { ...q("Kat çizgisine göre iki harfli noktaya da birer yıldız konacak. Soldaki iki işaretin sağdaki karşılıkları hangileridir?", ["K ile N", "L ile M", "K ile M", "L ile N"], "L ile M", "Solda ilk işaret üst sırada çizgiden iki nokta, ikinci işaret alt sırada bir nokta uzakta. Sağda aynı yerler sırasıyla L ve M’dir."), image: "images/tests/2-sinif-matematik-nesnelerin-geometrisi-2-zor-test-1-soru-10.svg", imageAlt: "Solda üst sıranın ikinci ve alt sıranın birinci noktasında yıldız var. Sağda üst sırada K birinci, L ikinci; alt sırada M birinci, N ikinci noktada." }
    ]
  };

  function geometryTwo(difficulty) {
    return geometryTwoBanks[difficulty];
  }

  const dataResearchBanks = {
    kolay: [
      q("Sınıf, teneffüste hangi oyunu oynayacağına birlikte karar verecek. Hangi soru bu karar için veri toplar?", ["Teneffüs kaç dakika sürüyor?", "Bugün hangi aydayız?", "Sınıfta kaç sıra var?", "Teneffüste hangi oyunu oynamak istersin?"], "Teneffüste hangi oyunu oynamak istersin?", "Karar teneffüste oynanacak oyunla ilgili. Öğrencilere hangi oyunu istediklerini sorarsak her oyun için kaç tercih olduğunu sayabiliriz."),
      { ...q("Şekil grafiğinde en az seçilen oyun hangisidir?", ["Seksek", "Hepsi eşit", "İp atlama", "Saklambaç"], "İp atlama", "Bir kare bir oydur. İp atlama’da 3, Seksek’te 5, Saklambaç’ta 6 kare var. En küçük sayı 3 olduğundan en az oy İp atlama’ya verilmiştir."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-kolay-test-1-soru-2.svg", imageAlt: "Bir kare bir oy. Saklambaç satırında 6, Seksek satırında 5 ve İp atlama satırında 3 kare." },
      { ...q("Çeteleye göre kuş gözleminde kaç serçe kaydedilmiştir?", ["9", "7", "3", "5"], "7", "Üzeri çizilmiş dört dik çizgi, çapraz çizgiyle birlikte beş gözlemdir. Yanında iki çizgi daha var: 5 + 2 = 7 serçe."), image: "images/tests/g2-data-tally-sparrows.svg", imageAlt: "Serçe satırında dört dik çizgiyi kesen bir çapraz çizgi ve ayrı duran iki dik çizgi var. Güvercin satırında üç dik çizgi var." },
      q("Araştırma sorusu ‘Sınıfta kaç kişi okula yürüyerek geliyor?’ Öğretmen öğrencilere hangi bilgiyi sormalı?", ["Okula nasıl geldiklerini", "Evde kaç odaları olduğunu", "En sevdikleri dersin adını", "Okuldan saat kaçta çıktıklarını"], "Okula nasıl geldiklerini", "Yürüyerek gelenleri sayabilmek için herkesin okula hangi yolla geldiğini öğrenmek gerekir. Ev, ders veya çıkış saati bilgisi yürüyenleri göstermez."),
      { ...q("Teslim tablosuna göre mavi ve sarı kutulara toplam kaç kitap bırakıldı?", ["9", "18", "20", "13"], "13", "Mavi kutuda 8, sarı kutuda 5 kitap var: 8 + 5 = 13. Yeşil kutudaki 7 kitap, sorulan iki kutuya dahil değildir."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-kolay-test-1-soru-5.svg", imageAlt: "Kitap teslim tablosunda mavi kutu 8, sarı kutu 5 ve yeşil kutu 7." },
      { ...q("Öğretmen her öğrenciden bir yanıt istiyor. Hangi grupta henüz herkes yanıt vermemiş?", ["C", "Hepsinde", "B", "A"], "B", "A grubunda 6 öğrenciye 6 yanıt, C’de 5 öğrenciye 5 yanıt var. B’de 7 öğrenciye 5 yanıt var. Burada 7 − 5 = 2 yanıt eksik."), image: "images/tests/g2-data-survey-groups.svg", imageAlt: "Yanıt tablosunda A grubunda 6 öğrenci ve 6 yanıt, B’de 7 öğrenci ve 5 yanıt, C’de 5 öğrenci ve 5 yanıt var." },
      { ...q("Hangi iki renk aynı sayıda oy almıştır?", ["Üçü de", "Mor ve mavi", "Mor ve yeşil", "Mavi ve yeşil"], "Mor ve mavi", "Çetelede Mor için dört, Mavi için dört, Yeşil için iki çizgi var. Mor ve Mavi’nin çizgi sayıları eşit olduğu için oyları da eşittir."), image: "images/tests/g2-data-tally-equal-votes.svg", imageAlt: "Mor ve Mavi satırlarında dörder dik çizgi; Yeşil satırında iki dik çizgi yer alıyor." },
      { ...q("Simgeli grafiğe göre kaç öğrenci drama atölyesini seçmiş?", ["5", "4", "6", "9"], "5", "Açıklamada bir nokta bir öğrenciyi gösteriyor. Drama satırında beş nokta var; bu da beş öğrencidir. Resim satırının noktalarını saymayız."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-kolay-test-1-soru-8.svg", imageAlt: "Bir nokta, bir öğrenci. Drama satırında beş, Resim satırında dört nokta var." },
      q("Bir öğrenci ‘En çok hangi ders seviliyor?’ diye sormak yerine arkadaşlarının kalem renklerini yazdı. Hangi adımı atmalı?", ["Kalem renklerinin adını kısaltmalı.", "Kalemleri renge göre yeniden dizmeli.", "Kalemleri sınıfın önüne koymalı.", "Arkadaşlarına en sevdikleri dersi sormalı."], "Arkadaşlarına en sevdikleri dersi sormalı.", "Kalem rengi, sevilen dersin adını vermez. Her arkadaşına hangi dersi sevdiğini sorup dersleri sayarsa soruya uygun veri toplar."),
      { ...q("Grafiğe göre salı günü, pazartesiden kaç fazla kitap ödünç alındı?", ["5", "13", "3", "2"], "3", "Bir kare bir kitap. Pazartesi 5, salı 8 kare var. İki günü karşılaştırınca 8 − 5 = 3 kitap fark bulunur."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-kolay-test-1-soru-10.svg", imageAlt: "Bir kare bir kitap. Pazartesi satırında 5, Salı satırında 8, Çarşamba satırında 7 kare var." }
    ],
    orta: [
      q("2/B sınıfı, sınıf gezisi için hangi yeri seçeceğini araştırıyor. Sonucun 2/B’nin seçimini göstermesi için kime sormalı?", ["Yalnız müzeye gitmek isteyenlere", "2/A’daki öğrencilere", "2/B’deki bütün öğrencilere", "Yalnız sınıf başkanına"], "2/B’deki bütün öğrencilere", "Araştırma 2/B’nin seçimiyle ilgili; bu yüzden 2/B’deki herkese söz hakkı verilmeli. Yalnız bir gruba sormak diğer tercihleri dışarıda bırakabilir."),
      { ...q("Ece grafiğe bakıp ‘En çok kalem toplandı’ diyor. Bunu hangi bilgi düzeltir?", ["En az toplanan nesne kitaptır.", "Kitap sayısı kalem sayısından fazladır.", "Defter ve kalem sayısı eşittir.", "Kitap ve defter sayısı eşittir."], "Kitap sayısı kalem sayısından fazladır.", "Bir kare bir nesneyi gösteriyor. Kitap satırında 9, kalem satırında 7 kare var. 9, 7’den büyük olduğundan kalem en çok toplanan nesne değildir."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-orta-test-1-soru-2.svg", imageAlt: "Bir kare bir nesne. Kitap satırında 9, Kalem satırında 7, Defter satırında 5 kare var." },
      { ...q("Çetele panosunda B’ye iki yeni gözlem ekleniyor. A ve B’nin yeni durumu ne olur?", ["İkisi de 8 olur.", "B, A’dan 2 fazla olur.", "A, B’den 2 fazla kalır.", "İkisi de 6 olur."], "İkisi de 8 olur.", "A’da beşlik grup ve üç çizgi var: 5 + 3 = 8. B’de beşlik grup ve bir çizgi var: 5 + 1 = 6. B’ye iki eklenirse 6 + 2 = 8."), image: "images/tests/g2-data-tally-add-to-match.svg", imageAlt: "A satırında beşlik çetele grubu ve üç ayrı dik çizgi var. B satırında beşlik grup ve bir ayrı dik çizgi var." },
      q("Sınıfın en çok hangi meyveyi istediğini öğrenmek için herkes bir meyve adı yazıyor. Bir öğrenci iki ad yazmış. Bir kişi bir oy kuralını korumak için ne yapılmalı?", ["İki adı da birer oy saymalı.", "İki adı en çok oy alan meyveye eklemeli.", "Sadece ilk sırada oturanların oyunu saymalı.", "Öğrenciden bir tanesini seçmesini istemeli."], "Öğrenciden bir tanesini seçmesini istemeli.", "Herkesin bir oyu olması için bir öğrencinin iki oyu sayılmamalı. Kendi seçtiği tek adı yazınca her öğrencinin yanıtı bir oy olur."),
      { ...q("Çeteledeki kayıtlar sayıya çevrildi. Yazılı sayıyla çizgilerin uyuşmadığı satır hangisi?", ["Flüt", "Hiçbiri", "Keman", "Davul"], "Keman", "Keman satırında beşlik grup ve bir çizgi var: 6. Yanına 7 yazılmış. Davuldaki 4 ve flütteki 5 çizgi kayıtlarıyla eşleşiyor."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-orta-test-1-soru-5.svg", imageAlt: "Davul: dört çizgi ve yazılı sayı 4. Keman: beşlik grup ile bir ayrı çizgi ve yazılı sayı 7. Flüt: bir beşlik grup ve yazılı sayı 5." },
      q("Ada ‘Sınıfın en sevdiği oyun top oyunu’ dedi. Ama yalnız top oynayanlara sordu. Hangi adım araştırmayı daha iyi yapar?", ["Seçeneklerden bütün diğer oyunları silmek", "Sınıftaki diğer öğrencilere de aynı soruyu sormak", "Sonucu daha büyük yazmak", "Top oynayanlara aynı soruyu iki kez sormak"], "Sınıftaki diğer öğrencilere de aynı soruyu sormak", "Yalnız top oynayanlara sormak, diğer oyunları seçebilecek öğrencileri dışarıda bırakır. Aynı soruyu diğer öğrencilere de sorarsak onların tercihleri de sayılır."),
      { ...q("Hangi iki günde toplam tam 10 şişe toplandı?", ["Salı ve çarşamba", "Pazartesi ve salı", "Pazartesi ve perşembe", "Çarşamba ve perşembe"], "Salı ve çarşamba", "Salı 6 ve çarşamba 4: 6 + 4 = 10. Diğer seçeneklerdeki toplamlar sırasıyla 13, 12 ve 9’dur."), image: "images/tests/g2-data-two-days-make-ten.svg", imageAlt: "Toplanan şişe sayıları: Pazartesi 7, Salı 6, Çarşamba 4, Perşembe 5." },
      { ...q("Simgeli grafiğe göre koroda ritim grubundan kaç fazla öğrenci var?", ["2", "6", "10", "4"], "4", "Bir nokta iki öğrenciyi gösteriyor. Koro 5 noktayla 10, ritim 3 noktayla 6 öğrencidir. Fark 10 − 6 = 4 öğrencidir."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-orta-test-1-soru-8.svg", imageAlt: "Bir nokta, iki öğrenci. Koro satırında beş, Ritim satırında üç nokta var." },
      { ...q("Panodaki her çocuk yalnız bir seçim yaptı. Boş bırakılan Mendil Kapmaca sayısı kaç olmalı?", ["7", "12", "4", "3"], "4", "Yazılı iki sayı 5 ve 3; birlikte 8 oy. Toplam 12 oyun 8’i yazılmışsa 12 − 8 = 4 oy Mendil Kapmaca’ya aittir."), image: "images/tests/g2-data-missing-vote-count.svg", imageAlt: "Oy tablosunda Seksek 5, Körebe 3, Mendil Kapmaca boş, Toplam 12." },
      { ...q("Bir kutuda en az 6 kalem ve en az 4 silgi bulunması gerekiyor. Hangi kutu iki koşulu da sağlıyor?", ["Hiçbiri", "B", "A", "C"], "B", "A’da 7 kalem var ama 3 silgi yetmez. B’de 6 kalem ve 4 silgi var; ikisi de yeter. C’de 5 kalemle kalem koşulu sağlanmaz."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-orta-test-1-soru-10.svg", imageAlt: "A kutusunda 7 kalem ve 3 silgi; B kutusunda 6 kalem ve 4 silgi; C kutusunda 5 kalem ve 5 silgi var." }
    ],
    zor: [
      q("Bahçe kulübü hangi gün en çok fidan sulandığını öğrenmek istiyor. Hangi kayıt bu soruya cevap verir?", ["Bahçedeki bütün bitkilerin adları", "Sulama kaplarının renkleri", "Ay boyunca sulanan toplam fidan sayısı", "Gün gün sulanan fidan sayıları"], "Gün gün sulanan fidan sayıları", "Günleri karşılaştırmak için her günün sayısı ayrı olmalı. Aylık toplam kaç fidan olduğunu söyler ama hangi günün önde olduğunu göstermez."),
      { ...q("Panoya göre hangi oyun iki sınıfta da aynı sayıda oy almış?", ["Körebe", "Üçü de", "Seksek", "Yakan top"], "Seksek", "Her iki sınıfın Seksek kaydı 6. Yakan top 7 ve 4; Körebe 3 ve 5. Yalnız Seksek’in oy sayıları eşit."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-zor-test-1-soru-2.svg", imageAlt: "2/A ve 2/B sırasıyla: Seksek 6 ve 6; Yakan top 7 ve 4; Körebe 3 ve 5." },
      { ...q("Bir çetele çizgisi yanlışlıkla Kedi’ye yazılmış. Çizgi Kedi’den silinip Köpek’e eklenince hangisi doğru olur?", ["Toplam çizgi sayısı 13 olur.", "İkisinde de 6 çizgi olur.", "Kedi’de 8 çizgi olur.", "Köpek’te 4 çizgi kalır."], "İkisinde de 6 çizgi olur.", "Kedi’nin 7 çizgisinden biri silinince 6 kalır. Köpek’in 5 çizgisine biri eklenince 6 olur. Bir oy yalnızca yer değiştirdiği için toplam 12 kalır."), image: "images/tests/g2-data-move-tally-mark.svg", imageAlt: "Kedi satırında bir beşlik grup ve iki dik çizgi; Köpek satırında bir beşlik grup var." },
      q("Efe, ‘Öğrenciler hangi oyunu seviyor?’ diye sorunca yanıtları sınıf sınıf karşılaştırmak istiyor. Kayıtta her öğrencinin oyun seçiminin yanında hangi bilgi olmalı?", ["Öğrencinin sınıfı", "Öğrencinin kalem rengi", "Okulun kat sayısı", "Oyunun kaç dakika sürdüğü"], "Öğrencinin sınıfı", "Oyun adı neyin seçildiğini söyler. Sınıf da yazılırsa yanıtlar sınıfa göre ayrılır ve sınıfların tercihleri karşılaştırılabilir."),
      { ...q("Bir öğrenci tabloyu şekil grafiğine çevirdi. Hangi satırda kare sayısı tabloya uymuyor?", ["Öykü", "Şiir", "Hepsi uyuyor", "Dergi"], "Dergi", "Bir kare iki kitabı gösterir. Öyküde üç kare 6, şiirde iki kare 4 eder. Dergide dört kare 8 eder; tabloda Dergi için 10 yazdığı için uyuşmaz."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-zor-test-1-soru-5.svg", imageAlt: "Bir kare iki kitabı gösteriyor. Öykü: tablo 6, üç kare. Dergi: tablo 10, dört kare. Şiir: tablo 4, iki kare." },
      q("Okul bahçesindeki oyunlar yalnız pazartesi gözlendi. ‘Bütün haftanın en çok oynanan oyunu hangisidir?’ sorusuna cevap vermek için hangi adım gerekli?", ["Pazartesi en az oynanan oyunu silmek", "Oyuncu sayısını tahminle artırmak", "Diğer okul günlerinde de oyunları gözlemek", "Pazartesi grafiğini iki kez çizmek"], "Diğer okul günlerinde de oyunları gözlemek", "Pazartesi kaydı yalnız bir günü gösterir. Haftayı karşılaştırmak için diğer okul günlerinde de aynı türde kayıt tutulmalıdır."),
      { ...q("Toplanan kâğıtların tablosuna göre hangi cümle doğrudur?", ["B grubu salı günü daha az kâğıt toplamıştır.", "Salı günü iki grubun toplamı daha çoktur.", "Pazartesi günü iki grubun toplamı 12’dir.", "İki günün toplamları eşittir."], "Salı günü iki grubun toplamı daha çoktur.", "Pazartesi 6 + 4 = 10, salı 3 + 9 = 12. 12, 10’dan büyük olduğu için iki grubun birlikte topladığı sayı salı daha fazladır."), image: "images/tests/g2-data-two-group-day-total.svg", imageAlt: "Pazartesi A grubu 6, B grubu 4; salı A grubu 3, B grubu 9 kâğıt topladı." },
      { ...q("Müzik kulübüne bir nokta daha eklenirse hangi iki kulüp aynı sayıda öğrenciye ulaşır?", ["Müzik ve satranç", "Müzik ve resim", "Resim ve satranç", "Üçü de"], "Müzik ve satranç", "Bir nokta iki öğrencidir. Müzik üç noktadan dört noktaya çıkar: 8 öğrenci. Satrançta da dört nokta var; resimde beş nokta var."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-zor-test-1-soru-8.svg", imageAlt: "Bir nokta iki öğrenci. Müzik üç, Satranç dört, Resim beş noktayla gösteriliyor." },
      { ...q("Sınıf en çok oy alan oyunu seçiyor ama bir oyun için en az 5 oy gerekiyor. Panoya göre hangi oyun seçilir?", ["Seksek", "Körebe", "Yakan top", "Hiçbiri"], "Hiçbiri", "En yüksek sayı Seksek’in 4 oyu. 4 bile 5’in altında. Bu yüzden hiçbir oyun en az 5 oy koşulunu karşılamıyor."), image: "images/tests/g2-data-minimum-none.svg", imageAlt: "Oyun oylaması tablosunda Seksek 4, Körebe 2, Yakan top 3 oy aldı." },
      { ...q("Bu araştırmanın sonucuyla hangisini söyleyebiliriz?", ["Masal her sınıfta birinci olur.", "Bir çocuğun kaç masal kitabı olduğu bilinir.", "Listede en çok öğrenci masalı seçti.", "Okuldaki bütün çocuklar masalı seçer."], "Listede en çok öğrenci masalı seçti.", "Bu grafik yalnız katılan öğrencilerin birer tercihini gösterir. Masal en yüksek sayıda seçilmiştir. Başka sınıfları veya evde kaç kitap olduğunu bu grafikten çıkaramayız."), image: "images/tests/2-sinif-matematik-veriye-dayali-arastirma-zor-test-1-soru-10.svg", imageAlt: "Bir kare bir öğrenci. Masal altı, Şiir dört, Öykü beş kareyle gösteriliyor." }
    ],
  };

  function dataResearch(difficulty) {
    return dataResearchBanks[difficulty];
  }

  const builders = {
    "sayilar-ve-nicelikler-1": numbersOne,
    "sayilar-ve-nicelikler-2": numbersTwo,
    "islemlerden-cebirsel-dusunmeye": operations,
    "nesnelerin-geometrisi-1": geometryOne,
    "nesnelerin-geometrisi-2": geometryTwo,
    "veriye-dayali-arastirma": dataResearch
  };

  const topicNames = {
    "sayilar-ve-nicelikler-1": "Sayılar ve Nicelikler (1)",
    "sayilar-ve-nicelikler-2": "Sayılar ve Nicelikler (2)",
    "islemlerden-cebirsel-dusunmeye": "İşlemlerden Cebirsel Düşünmeye",
    "nesnelerin-geometrisi-1": "Nesnelerin Geometrisi (1)",
    "nesnelerin-geometrisi-2": "Nesnelerin Geometrisi (2)",
    "veriye-dayali-arastirma": "Veriye Dayalı Araştırma"
  };

  const tests = [];
  Object.keys(builders).forEach(function (topic) {
    difficulties.forEach(function (difficulty) {
      const slug = "2-sinif-matematik-" + topic + "-" + difficulty + "-test-1";
      const questions = builders[topic](difficulty).map(function (question, index) {
        question.id = index + 1;
        if (question.visual) {
          question.image = "images/tests/" + slug + "-soru-" + (index + 1) + ".svg";
          question.imageAlt = question.visual.title;
        }
        return question;
      });
      tests.push({
        classLevel: 2,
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
