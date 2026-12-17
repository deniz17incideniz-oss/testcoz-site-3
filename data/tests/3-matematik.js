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

  const grade3NumberConfigs = {
    kolay: { n: 234, m: 243, third: 241, start: 120, step: 10, target: 348 },
    orta: { n: 458, m: 485, third: 465, start: 225, step: 25, target: 572 },
    zor: { n: 706, m: 670, third: 783, start: 338, step: 40, target: 893 }
  };

  function numbersOneGrade3(difficulty) {
    const c = grade3NumberConfigs[difficulty];
    const hundreds = Math.floor(c.n / 100);
    const tens = Math.floor(c.n / 10) % 10;
    const ones = c.n % 10;
    const sorted = [c.n, c.m, c.third].slice().sort(function (a, b) { return a - b; });
    return [
      q(c.n + " sayısı kaç yüzlük, kaç onluk ve kaç birlikten oluşur?", [hundreds + " yüzlük " + tens + " onluk " + ones + " birlik", tens + " yüzlük " + hundreds + " onluk " + ones + " birlik", hundreds + " yüzlük " + ones + " onluk " + tens + " birlik", c.n + " onluk"], hundreds + " yüzlük " + tens + " onluk " + ones + " birlik", "Basamaklar sırasıyla " + hundreds + " yüzlük, " + tens + " onluk ve " + ones + " birliktir."),
      q("Görseldeki yüzlük-onluk-birlik modeli hangi sayıyı gösterir?", [String(c.n), String(hundreds + tens + ones), String(hundreds * 100 + ones * 10 + tens), String(tens * 100 + hundreds * 10 + ones)], String(c.n), "Model " + c.n + " sayısını gösterir.", visual("chart", "Basamak modeli", { items: [{ label: "Yüzlük", value: hundreds }, { label: "Onluk", value: tens }, { label: "Birlik", value: ones }] })),
      q(c.n + " ve " + c.m + " sayılarından hangisi daha büyüktür?", [String(Math.max(c.n,c.m)), String(Math.min(c.n,c.m)), String(Math.abs(c.n-c.m)), String(c.n+c.m)], String(Math.max(c.n,c.m)), "Yüzlük, ardından onluk ve birlik basamakları karşılaştırılır."),
      q(c.n + ", " + c.m + " ve " + c.third + " sayılarının küçükten büyüğe sırası hangisidir?", [sorted.join(" < "), [sorted[2],sorted[1],sorted[0]].join(" < "), [sorted[0],sorted[2],sorted[1]].join(" < "), [sorted[1],sorted[0],sorted[2]].join(" < ")], sorted.join(" < "), "Doğru sıra " + sorted.join(", ") + " biçimindedir."),
      numeric(c.start + "den başlayıp " + c.step + "er sayarken sıradaki sayı kaçtır: " + c.start + ", " + (c.start+c.step) + ", " + (c.start+2*c.step) + ", ?", c.start+3*c.step, [c.start+2*c.step+10,c.start+4*c.step,c.start+3*c.step-1], "Her adımda " + c.step + " eklenir.", visual("numberLine", "Ritmik sayma", { start:c.start,end:c.start+4*c.step,arrow:[c.start,c.start+c.step,c.start+2*c.step,c.start+3*c.step] }), 5),
      numeric(c.target + " sayısının bir eksiği ile bir fazlasının toplamı kaçtır?", c.target*2, [c.target*2-1,c.target*2+1,c.target], (c.target-1) + " + " + (c.target+1) + " = " + (c.target*2) + ".", null, 6),
      numeric(c.n + " sayısındaki " + hundreds + " rakamının basamak değeri kaçtır?", hundreds*100, [hundreds,tens*10,c.n], "Yüzler basamağındaki rakamın değeri " + (hundreds*100) + "dür.", null, 7),
      numeric("Görselde " + c.start + ", " + (c.start+c.step) + ", ?, " + (c.start+3*c.step) + " örüntüsü vardır. Eksik sayı kaçtır?", c.start+2*c.step, [c.start+c.step+1,c.start+3*c.step,c.start+4*c.step], "Örüntü " + c.step + "er artar.", visual("equation", "Eksik sayı", { text:c.start+", "+(c.start+c.step)+", ?, "+(c.start+3*c.step) }), 8),
      numeric(hundreds + " yüzlük, " + tens + " onluk ve " + ones + " birlikten oluşan sayının " + c.step + " fazlası kaçtır?", c.n+c.step, [c.n-c.step,c.n+c.step+10,hundreds+tens+ones], c.n + " + " + c.step + " = " + (c.n+c.step) + ".", null, 9),
      numeric("Görselde " + (c.target-100) + " ile " + c.target + " arasındaki fark soruluyor. Fark kaçtır?", 100, [10,99,101], c.target + " - " + (c.target-100) + " = 100.", visual("bars", "Sayı farkı", { items:[{label:"Büyük",value:c.target},{label:"Küçük",value:c.target-100}] }), 10)
    ];
  }

  const measureConfigs = {
    kolay: { moneyA: 35, moneyB: 18, budget: 80, hour: 2, addHour: 3, day: 11, addDay: 8, long: 42, short: 25, share: 24 },
    orta: { moneyA: 64, moneyB: 27, budget: 120, hour: 3, addHour: 4, day: 16, addDay: 12, long: 75, short: 38, share: 36 },
    zor: { moneyA: 86, moneyB: 49, budget: 180, hour: 4, addHour: 5, day: 18, addDay: 13, long: 96, short: 47, share: 48 }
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
    kolay: { a: 126, b: 53, c: 28, groups: 4, each: 6, start: 15, step: 5 },
    orta: { a: 247, b: 128, c: 65, groups: 6, each: 7, start: 32, step: 8 },
    zor: { a: 468, b: 237, c: 124, groups: 8, each: 9, start: 47, step: 12 }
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

  const routeConfigs = {
    kolay: { right: 2, up: 1, lengthA: 12, lengthB: 8 },
    orta: { right: 3, up: 2, lengthA: 24, lengthB: 15 },
    zor: { right: 4, up: 3, lengthA: 37, lengthB: 19 }
  };

  function geometryTwo(difficulty) {
    const c = routeConfigs[difficulty];
    const card = { kolay: "Başlangıç krokisinde", orta: "Uygulama krokisinde", zor: "Akıl yürütme krokisinde" }[difficulty];
    return [
      q(card + ", Ece sınıf kapısının önünde duruyor. Kitaplık kapının sağındaysa hangi yöne gitmelidir?", ["Sağa", "Sola", "Aşağı", "Olduğu yerde"], "Sağa", "Kitaplık kapının sağında olduğu için sağa gidilmelidir."),
      q("Görselde robot önce " + c.right + " kare sağa, sonra " + c.up + " kare yukarı gidiyor. Robotun son hareket yönü hangisidir?", ["Yukarı", "Sağ", "Sol", "Aşağı"], "Yukarı", "Robotun ikinci ve son hareketi yukarı yönündedir.", visual("cards", "Robotun yolu", { first: c.right + " kare sağa", second: c.up + " kare yukarı" })),
      q(card + ", bir nesne masanın altında ve sandalyenin solundadır. Konumu anlatan doğru ifade hangisidir?", ["Masanın altında, sandalyenin solunda", "Masanın üstünde, sandalyenin sağında", "Masanın yanında, sandalyenin üstünde", "İki eşyanın da üzerinde"], "Masanın altında, sandalyenin solunda", "Soruda iki konum bilgisi de açıkça verilmiştir."),
      numeric(c.lengthA + " cm'lik çubuk ile " + c.lengthB + " cm'lik çubuk uç uca eklenirse toplam uzunluk kaç santimetre olur?", c.lengthA + c.lengthB, [c.lengthA - c.lengthB, c.lengthA, c.lengthB], c.lengthA + " + " + c.lengthB + " = " + (c.lengthA + c.lengthB) + " cm.", null, 4),
      q(card + ", bir şeklin dikey çizginin iki yanında eş parçaları vardır. Bu çizgiye ne denir?", ["Simetri doğrusu", "Sayı doğrusu", "Kenar", "Köşe"], "Simetri doğrusu", "Şekli iki eş ayna görüntüsüne ayıran çizgi simetri doğrusudur.", visual("cards", "Simetriyi keşfet", { left: "◀ şeklin yarısı", line: "|", right: "şeklin yarısı ▶" })),
      numeric("Bir çocuk " + c.right + " adım doğuya, " + c.up + " adım kuzeye gidiyor. Toplam kaç adım atmıştır?", c.right + c.up, [c.right * c.up, Math.abs(c.right - c.up), c.right + c.up + 1], c.right + " + " + c.up + " = " + (c.right + c.up) + " adım.", null, 6),
      q(card + ", kare biçimindeki bir kâğıt ortadan iki eş parçaya katlanıyor. Kat yeri için hangisi söylenebilir?", ["Bir simetri doğrusu olabilir", "Köşeleri yok eder", "Kâğıdı çembere dönüştürür", "Uzunluğu ölçmez"], "Bir simetri doğrusu olabilir", "Eş parçaları üst üste getiren kat izi simetri doğrusu olabilir."),
      numeric("Görselde A yolu " + c.lengthA + " metre, B yolu " + c.lengthB + " metredir. A yolu B yolundan kaç metre uzundur?", c.lengthA - c.lengthB, [c.lengthA + c.lengthB, c.lengthB, c.lengthA - c.lengthB + 2], c.lengthA + " - " + c.lengthB + " = " + (c.lengthA - c.lengthB) + " metredir.", visual("bars", "İki yolun uzunluğu", { items: [{ label: "A yolu", value: c.lengthA }, { label: "B yolu", value: c.lengthB }] }), 8),
      q(card + ", spor salonu sınıfın kuzeyinde, kütüphane spor salonunun doğusundadır. Sınıftan kütüphaneye giden yolun doğru sırası hangisidir?", ["Önce kuzeye, sonra doğuya", "Önce güneye, sonra batıya", "Yalnız batıya", "Önce doğuya, sonra güneye"], "Önce kuzeye, sonra doğuya", "Önce spor salonuna ulaşmak için kuzeye, ardından kütüphane için doğuya gidilir."),
      numeric("Görselde bir parkurun " + c.lengthA + " metrelik bölümünün " + c.lengthB + " metresi yürünmüştür. Geriye kaç metre kalmıştır?", c.lengthA - c.lengthB, [c.lengthA + c.lengthB, c.lengthB, c.lengthA], c.lengthA + " - " + c.lengthB + " = " + (c.lengthA - c.lengthB) + " metre kalır.", visual("chart", "Parkurda kalan yol", { items: [{ label: "Toplam", value: c.lengthA }, { label: "Yürünen", value: c.lengthB }] }), 10)
    ];
  }

  const dataConfigs = {
    kolay: { a: 6, b: 4, c: 5, unit: 1 },
    orta: { a: 9, b: 6, c: 8, unit: 1 },
    zor: { a: 12, b: 8, c: 10, unit: 2 }
  };

  function dataResearch(difficulty) {
    const c = dataConfigs[difficulty];
    const card = { kolay: "Başlangıç araştırmasında", orta: "Uygulama araştırmasında", zor: "Akıl yürütme araştırmasında" }[difficulty];
    const total = c.a + c.b + c.c;
    return [
      q(card + ", sınıftaki çocukların en sevdiği oyunu öğrenmek isteyen öğretmen önce ne yapmalıdır?", ["Uygun bir araştırma sorusu belirlemeli", "Cevapları tahmin etmeli", "Grafiği silmeli", "Yalnız bir kişiye bakmalı"], "Uygun bir araştırma sorusu belirlemeli", "Veri toplamadan önce neyin araştırılacağı açıkça belirlenmelidir."),
      numeric("Görselde elma " + c.a + ", muz " + c.b + ", çilek " + c.c + " oy almıştır. En çok seçilen ile en az seçilen arasındaki fark kaçtır?", Math.max(c.a, c.b, c.c) - Math.min(c.a, c.b, c.c), [Math.max(c.a, c.b, c.c), Math.min(c.a, c.b, c.c), total], "En büyük değer " + Math.max(c.a, c.b, c.c) + ", en küçük değer " + Math.min(c.a, c.b, c.c) + "; fark " + (Math.max(c.a, c.b, c.c) - Math.min(c.a, c.b, c.c)) + ".", visual("chart", "Meyve tercihleri", { items: [{ label: "Elma", value: c.a }, { label: "Muz", value: c.b }, { label: "Çilek", value: c.c }] }), 2),
      numeric("Bir çetele tablosunda kitap için " + c.a + ", dergi için " + c.b + " işaret vardır. Toplam kaç işaret kullanılmıştır?", c.a + c.b, [c.a - c.b, c.a, c.b], c.a + " + " + c.b + " = " + (c.a + c.b) + ".", null, 3),
      q(card + ", “Sınıfımızdaki çocukların en sevdiği mevsim hangisidir?” sorusuna cevap vermek için hangi bilgi toplanmalıdır?", ["Çocukların sevdiği mevsimler", "Çocukların boyları", "Kalemlerin uzunluğu", "Sınıfın kapı sayısı"], "Çocukların sevdiği mevsimler", "Toplanan veri araştırma sorusuyla doğrudan ilgili olmalıdır."),
      numeric("Görselde A grubu " + c.a + ", B grubu " + c.b + ", C grubu " + c.c + " kitap okumuştur. Üç grup toplam kaç kitap okumuştur?", total, [c.a + c.b, c.a + c.c, total + c.unit], c.a + " + " + c.b + " + " + c.c + " = " + total + ".", visual("chart", "Okunan kitaplar", { items: [{ label: "A", value: c.a }, { label: "B", value: c.b }, { label: "C", value: c.c }] }), 5),
      q(card + ", yalnız iki kişinin görüşünü alıp bütün sınıf için sonuç çıkarmak neden uygun değildir?", ["İki kişi sınıfın tamamını temsil etmeyebilir", "Grafik renkli olmaz", "Sorular çok kısa olur", "Kalem sayısı azalır"], "İki kişi sınıfın tamamını temsil etmeyebilir", "Güvenilir sonuç için araştırılan gruptan yeterli sayıda kişiye ulaşılmalıdır."),
      numeric("Bir grafikte kırmızı " + c.a + ", mavi " + c.b + " kez seçilmiştir. Mavinin kırmızıyla eşit olması için kaç oy daha alması gerekir?", c.a - c.b, [c.a + c.b, c.a, c.b], c.b + " sayısına " + (c.a - c.b) + " eklenince " + c.a + " olur.", null, 7),
      numeric("Görselde her simge " + c.unit + " oyu gösteriyor. A seçeneği için " + c.a / c.unit + " simge varsa kaç oy vardır?", c.a, [c.a / c.unit, c.a + c.unit, c.a - c.unit], (c.a / c.unit) + " simge × " + c.unit + " oy = " + c.a + " oy.", visual("pictograph", "Simgeli grafik", { unit: c.unit, items: [{ label: "A", symbols: c.a / c.unit }] }), 8),
      q(card + ", toplanan veriler araştırma sorusuna cevap vermiyorsa en doğru davranış hangisidir?", ["Soruyla ilgili verileri yeniden toplamak", "Sonucu uydurmak", "Yanlış veriyi gizlemek", "Araştırmayı açıklamadan bitirmek"], "Soruyla ilgili verileri yeniden toplamak", "Doğru sonuç için araştırma sorusuyla ilgili veri kullanılmalıdır."),
      numeric("Görselde ilk gün " + c.a + ", ikinci gün " + c.b + ", üçüncü gün " + c.c + " fidan sulanmıştır. İlk ve üçüncü günün toplamı, ikinci günden kaç fazladır?", c.a + c.c - c.b, [c.a + c.c, total, c.a - c.b], "İlk ve üçüncü gün " + (c.a + c.c) + " fidan; " + (c.a + c.c) + " - " + c.b + " = " + (c.a + c.c - c.b) + ".", visual("chart", "Sulanan fidanlar", { items: [{ label: "1. gün", value: c.a }, { label: "2. gün", value: c.b }, { label: "3. gün", value: c.c }] }), 10)
    ];
  }

  const dataResearchRevisions = {
    zor: {
      1: {"question": "Her öğrenci bir bahçe işi seçti. 4 öğrenci daha sulamayı seçerse sulamanın çetelesi nasıl değişir?", "choices": ["İki beşlik grup olur.", "Bir beşlik grup ve dört tek çizgi olur.", "Üç beşlik grup olur.", "Bir beşlik grup ve iki tek çizgi olur."], "correctAnswer": 0, "explanation": "Sulamada önce bir beşlik grup ve bir tek çizgi var: 6. Dört yeni seçimle 10 olur; 10 çizgi iki beşlik grup olarak gösterilir.", "visual": null, "image": "images/tests/g3-data-two-tally-groups.svg", "imageAlt": "Bahçe işlerinin çetelesi. Sulama: 1 beşlik grup, 1 tek çizgi. Ekim: 1 beşlik grup, 3 tek çizgi. Hasat: 4 tek çizgi."},
      2: {"question": "Öğrenciler bu hafta kaç gün kitap okuduklarını araştıracak. Bir öğrenci pazartesi üç ayrı kitap okumuş ve haftanın başka günü okumamış. Hangi kayıt araştırma sorusuna uygundur?", "choices": ["3 gün", "0 gün", "1 gün", "4 gün"], "correctAnswer": 2, "explanation": "Sorulan kitap sayısı değil, kitap okunan gün sayısıdır. Üç kitap da aynı gün okunduğu için bu öğrenci 1 gün olarak kaydedilir.", "visual": null, "image": null, "imageAlt": null},
      3: {"question": "Grafiğe göre en çok öğrencinin bildirdiği değer ile en büyük bildirilen değer hangileridir?", "choices": ["En çok bildirilen 5, en büyük 3.", "İkisi de 3.", "En çok bildirilen 2, en büyük 5.", "En çok bildirilen 3, en büyük 5."], "correctAnswer": 3, "explanation": "3’ün üstünde beş nokta var; bu, en çok bildirilen değerin 3 olduğunu gösterir. Nokta bulunan en sağdaki değer 5’tir; en büyük bildirilen sayı odur.", "visual": null, "image": "images/tests/g3-data-frequent-vs-largest.svg", "imageAlt": "Hafta sonu okunan sayfalar. Her nokta bir öğrenci. Yatay eksen: Sayfa sayısı. 1 değerinin üstünde 1 nokta var. 2 değerinin üstünde 2 nokta var. 3 değerinin üstünde 5 nokta var. 4 değerinin üstünde 0 nokta var. 5 değerinin üstünde 1 nokta var."},
      4: {"question": "Mert okulun en çok tercih edilen teneffüs oyununu merak ediyor. Yalnızca seksek oynayan öğrencilere hangi oyunu seçtiklerini sorması neden yeterli değil?", "choices": ["Oyunun adı sayıyla yazılmadığı için.", "Diğer oyunları tercih eden öğrenciler ankete katılmayabileceği için.", "Sadece bir oyun seçilebildiği için.", "Çetele yerine tablo kullanılmadığı için."], "correctAnswer": 1, "explanation": "Yalnız seksek oynayanlara sorarsak diğer oyunları seçebilecek öğrencilerin görüşleri eksik kalabilir. Okul hakkında konuşmak için farklı sınıflardan ve oyun gruplarından öğrencilere sormak daha uygun olur.", "visual": null, "image": null, "imageAlt": null},
      5: {"question": "Ankette 23 öğrenci birer seçim yaptı. Dramayı seçenlerin sayısı, şiiri seçenlerden 3 fazla. Eksik sıklıklar hangileri?", "choices": ["Drama 7, şiir 10", "Drama 9, şiir 6", "Drama 8, şiir 7", "Drama 10, şiir 5"], "correctAnswer": 1, "explanation": "23 seçimden 8 masal seçimi çıkınca drama ve şiir için 15 seçim kalır. 9 + 6 = 15 ve 9 − 6 = 3 olduğu için drama 9, şiir 6’dır.", "visual": null, "image": "images/tests/g3-data-two-missing.svg", "imageAlt": "Okuma günü seçimleri. Başlıklar: Tür, Sıklık. Masal: 8. Drama: ?. Şiir: ?."},
      6: {"question": "Bir öğrenci grafiği tabloya geçirirken 0 sayısını yazmamış. Bu eksiklik neden toplamı değiştirir?", "choices": ["0 sayısı sayılabilecek bir öğrenci değildir.", "0 kitap okuyan 2 öğrenci de ankete katılmıştır.", "0 kitap okuyanlar toplamı 4 artırır.", "Yalnız en yüksek değer tabloya yazılmalıdır."], "correctAnswer": 1, "explanation": "0 kitap, öğrencinin verdiği bir cevaptır. 0’ın üstünde iki nokta var; bu iki öğrenci çıkarılırsa katılanların toplamı 2 eksik görünür.", "visual": null, "image": "images/tests/g3-data-zero-response.svg", "imageAlt": "Tatilde okunan kitaplar. Her nokta bir öğrenci. Yatay eksen: Kitap sayısı. 0 değerinin üstünde 2 nokta var. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 0 nokta var. 3 değerinin üstünde 4 nokta var. 4 değerinin üstünde 1 nokta var."},
      7: {"question": "Sınıf, 12 öğrencinin kütüphaneden aldığı kitap türlerini araştırıyor. Her öğrenci son aldığı kitabın türünü bir kez söyledi. Hangi sonuç bu verilerle doğrudan bulunabilir?", "choices": ["Kitapların kaç sayfa olduğu", "Öğrencilerin önceki ay kaç kitap bitirdiği", "Son alınan kitaplar arasında her türün kaç kez seçildiği", "Okulda en çok sevilen yazar"], "correctAnswer": 2, "explanation": "Kayıtlar her öğrencinin yalnız son kitabının türünü gösterir. Bu türleri sayabiliriz; sayfa, yazar ya da bir ayda bitirilen kitap sayısı kaydedilmemiştir.", "visual": null, "image": null, "imageAlt": null},
      8: {"question": "Her öğrenci bir dal seçti. 3 satranç seçimi yanlışlıkla tiyatroya yazılmış. Düzeltmeden sonra en çok seçilen dal hangisi olur?", "choices": ["Tiyatro", "Kodlama", "Kodlama ve tiyatro eşit olur.", "Satranç"], "correctAnswer": 3, "explanation": "Üç kayıt tiyatrodan satranca taşınır. Böylece tiyatro 11’den 8’e iner, satranç 7’den 10’a çıkar. Kodlama 9’da kalır; en yüksek sayı 10’dur.", "visual": null, "image": "images/tests/g3-data-transfer-three.svg", "imageAlt": "İlk kaydedilen seçimler. Başlıklar: Dal, Öğrenci. Satranç: 7. Tiyatro: 11. Kodlama: 9."},
      9: {"question": "Bir çizelgede her öğrenci yalnız bir çizgiyle gösteriliyor. 8 kişilik bir grubu çeteleye yazmanın doğru yolu hangisi?", "choices": ["Bir beşlik grup ve üç tek çizgi", "İki beşlik grup", "Bir beşlik grup ve iki tek çizgi", "Üç beşlik grup"], "correctAnswer": 0, "explanation": "İlk beş öğrenci bir beşlik grup olur. 8 − 5 = 3 öğrenci daha kaldığı için üç tek çizgi gerekir.", "visual": null, "image": null, "imageAlt": null},
      10: {"question": "Öğrenciler ulaşım biçimlerini araştırıyor. Form A “Bugün okula nasıl geldin?”, Form B “Bu hafta en çok hangi yolla geldin?” diye soruyor. İki formun sonuçlarını birleştirmeden önce ne yapmalılar?", "choices": ["Sonuçları toplayıp ikiye bölmeliler.", "Bütün formlardan aynı sayıda cevap silmeliler.", "Her iki gruba aynı süreyi soran tek bir soru kullanmalılar.", "Her gruptan yalnız en çok seçileni alıp toplamalılar."], "correctAnswer": 2, "explanation": "A bir günün, B bütün haftanın ulaşımını sorar. Cevapları tek tabloya koymak için her iki grubun aynı zaman aralığını yanıtlaması gerekir.", "visual": null, "image": null, "imageAlt": null},
    },
    kolay: {
      1: {"question": "Her öğrenci bir oyun seçmiş. Sıklık tablosuna göre en çok seçilen oyun hangisi?", "choices": ["Mendil kapmaca", "Seksek", "İp atlama", "Üçü de eşit"], "correctAnswer": 1, "explanation": "Seksek 7, mendil kapmaca 5, ip atlama 3 kez seçilmiş. 7 en büyük sayı olduğu için seksek en çok seçilen oyundur.", "visual": null, "image": "images/tests/g3-data-game-frequency.svg", "imageAlt": "Sınıfın oyun seçimleri. Başlıklar: Oyun, Öğrenci. Seksek: 7. Mendil kapmaca: 5. İp atlama: 3."},
      2: {"question": "Ela, sınıfın hangi müzik aletini dinlemek istediğini öğrenmek istiyor. Hangi soru amacına uygun veri toplar?", "choices": ["Bugün hava nasıl?", "Kaç dakika müzik dinledin?", "Bu üç müzik aletinden hangisini dinlemek istersin?", "Sınıfın kapısı açık mı?"], "correctAnswer": 2, "explanation": "Ela süreyi değil, tercih edilen müzik aletini öğreniyor. Seçeneklerden bir alet soran soru bu amaca uygun cevaplar verir.", "visual": null, "image": null, "imageAlt": null},
      3: {"question": "Çetelede her çizgi bir öğrenciyi gösteriyor. Kitap ayracı için mavi rengi kaç öğrenci seçmiş?", "choices": ["5", "6", "8", "7"], "correctAnswer": 3, "explanation": "Mavi satırında üstü çizili dört çizgi bir beşlik grup, yanında iki çizgi daha var. 5 + 2 = 7 öğrenci.", "visual": null, "image": "images/tests/g3-data-color-tally.svg", "imageAlt": "Kitap ayracı rengi. Mavi: 1 beşlik grup, 2 tek çizgi. Yeşil: 4 tek çizgi. Sarı: 1 beşlik grup, 1 tek çizgi."},
      4: {"question": "Öğretmen her öğrencinin okuduğu kitap sayısını, sıfır da olabilir diyerek not ediyor. Hangisi bu araştırmanın bir cevabı olabilir?", "choices": ["3 kitap", "Mavi", "Salı günü", "Macera"], "correctAnswer": 0, "explanation": "Araştırma ‘kaç kitap?’ diye soruyor. 3 kitap sayılabilen bir cevaptır; renk, gün veya kitap türü bu soruyu yanıtlamaz.", "visual": null, "image": null, "imageAlt": null},
      5: {"question": "Nokta grafiğinde her nokta bir öğrenciyi gösteriyor. Yanında tam 2 kalem getiren kaç öğrenci var?", "choices": ["2", "4", "3", "1"], "correctAnswer": 1, "explanation": "Yatay sırada 2 kalemin hizasını bul. Bu sayının üstünde dört nokta var, yani dört öğrenci 2 kalem getirmiş.", "visual": null, "image": "images/tests/g3-data-pencil-dotplot.svg", "imageAlt": "Öğrencilerin getirdiği kalemler. Her nokta bir öğrenci. Yatay eksen: Kalem sayısı. 0 değerinin üstünde 1 nokta var. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 4 nokta var. 3 değerinin üstünde 1 nokta var. 4 değerinin üstünde 0 nokta var."},
      6: {"question": "Bir anket hem ‘en sevilen meyve’ hem ‘en sevilen renk’ sorusunu içeriyor. Yalnız meyve tercihlerini gösteren tabloya hangi cevap yazılır?", "choices": ["Mavi", "Yeşil", "Armut", "Kırmızı"], "correctAnswer": 2, "explanation": "Armut bir meyvedir. Renk cevapları ayrı sorunun verisidir; meyve tablosunda sayılmaz.", "visual": null, "image": null, "imageAlt": null},
      7: {"question": "Tablo her öğrencinin bir kitap türü seçtiğini gösteriyor. Bilim kitabını masaldan kaç öğrenci daha fazla seçmiş?", "choices": ["14", "8", "6", "2"], "correctAnswer": 3, "explanation": "Bilim 8, masal 6 kez seçilmiş. Daha fazla olanı bulmak için çıkarırız: 8 − 6 = 2.", "visual": null, "image": "images/tests/g3-data-reading-choices.svg", "imageAlt": "Okuma saati tercihleri. Başlıklar: Tür, Öğrenci. Bilim: 8. Masal: 6. Şiir: 3."},
      8: {"question": "Markete giden dört arkadaş birer meyve seçiyor: armut, elma, armut, muz. Çetelede armut satırına kaç çizgi eklenir?", "choices": ["2", "1", "3", "4"], "correctAnswer": 0, "explanation": "Armut birinci ve üçüncü cevapta geçiyor. Her cevap bir çizgi olduğundan armut için 2 çizgi eklenir.", "visual": null, "image": null, "imageAlt": null},
      9: {"question": "Nokta grafiği her öğrencinin teneffüste kaç tur yürüdüğünü gösteriyor. Tam 3 tur yürüyen öğrenci sayısı kaçtır?", "choices": ["1", "0", "3", "5"], "correctAnswer": 1, "explanation": "3 tur değerinin üzerinde nokta yok. Diğer değerlerde nokta olması bu değeri değiştirmez. Bu kayıtta tam 3 tur yürüyen kimse yok.", "visual": null, "image": "images/tests/g3-data-zero-laps.svg", "imageAlt": "Teneffüste atılan turlar. Her nokta bir öğrenci. Yatay eksen: Tur sayısı. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 3 nokta var. 3 değerinin üstünde 0 nokta var. 4 değerinin üstünde 1 nokta var."},
      10: {"question": "Görev kartına göre anketin çetelesi nasıl tutulmalı?", "choices": ["Yalnız en yakın arkadaşına sorup sınıfa genellemek", "Sonuca göre cevapları yeniden işaretlemek", "Her öğrenciye bir kez sorup cevabı ilgili satıra bir işaretle yazmak", "Her öğrencinin adını iki farklı satıra yazmak"], "correctAnswer": 2, "explanation": "Kartta üç oyun arasından her öğrenciden tek seçim isteniyor. Her cevaba tek işaret koymak sayımı doğru tutar.", "visual": null, "image": "images/tests/g3-data-survey-rule.svg", "imageAlt": "Sınıf anketinin kuralları. Başlıklar: Öğrenci başına bir seçim. Seksek. Körebe. İp atlama."},
    },
    orta: {
      1: {"question": "Grafikte her nokta bir öğrenciyi gösteriyor. Yanında en az bir silgi olan kaç öğrenci var?", "choices": ["10", "3", "1", "7"], "correctAnswer": 3, "explanation": "‘En az bir’ demek 1, 2 veya 3 silgi demek. Bu sütunlarda 3 + 2 + 2 = 7 nokta var. Sıfır silgisi olan 3 öğrenci sayılmaz.", "visual": null, "image": "images/tests/g3-data-eraser-dotplot.svg", "imageAlt": "Çantadaki silgi sayısı. Her nokta bir öğrenci. Yatay eksen: Silgi sayısı. 0 değerinin üstünde 3 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 2 nokta var. 3 değerinin üstünde 2 nokta var."},
      2: {"question": "Ece, sınıfındaki çocukların kaç dil öğrendiğini araştırmak istiyor. Hangi sonuç bu soruyla ilgili ve yalnız toplanan cevaplara dayanır?", "choices": ["Bu sınıfta 6 öğrenci iki dil öğrendiğini söyledi.", "Bütün okuldaki öğrenciler iki dil öğreniyor.", "Dünyada en çok konuşulan dil budur.", "En sevilen dersin müzik olduğu kesinleşti."], "correctAnswer": 0, "explanation": "‘6 öğrenci iki dil’ araştırmanın sayılabilir cevabıdır ve yalnız sorulan sınıfı anlatır. Bu cevaplardan okulun tamamı hakkında kesin sonuç çıkmaz.", "visual": null, "image": null, "imageAlt": null},
      3: {"question": "Çetele doğru, yanındaki sayıların birinde hata var. Hangi satırdaki sayı düzeltilmeli?", "choices": ["Resim", "Drama", "Müzik", "Üçü de"], "correctAnswer": 1, "explanation": "Drama için bir beşlik grup ve üç çizgi var: 5 + 3 = 8. Sayı 7 yazılmış. Resim 6, müzik 4 ile eşleşiyor.", "visual": null, "image": "images/tests/g3-data-tally-mismatch.svg", "imageAlt": "Etkinlik listesi. Resim: 1 beşlik grup, 1 tek çizgi; sayı sütununda 6 yazıyor. Drama: 1 beşlik grup, 3 tek çizgi; sayı sütununda 7 yazıyor. Müzik: 4 tek çizgi; sayı sütununda 4 yazıyor."},
      4: {"question": "Hangi iki form öğrencilerin yürüdüğü gün sayısını aynı zaman aralığı için soruyor?", "choices": ["A ve B", "B ve C", "A ve C", "Üçü de"], "correctAnswer": 2, "explanation": "A ve C pazartesiden pazara kadar yürüyüş günlerini soruyor. B bir ayı soruyor. Bir haftalık ve bir aylık sayıları aynı grupta karşılaştıramayız.", "visual": null, "image": "images/tests/g3-data-fair-duration.svg", "imageAlt": "Üç araştırma formu. Başlıklar: Form, Yürüyüş günleri. A: Bu hafta (Pzt.–Paz.). B: Bu ay. C: Pazartesi–Pazar."},
      5: {"question": "Tabloda toplam 18 öğrencinin birer seçim yaptığı yazıyor. Kukla satırındaki eksik sayı kaçtır?", "choices": ["18", "12", "8", "6"], "correctAnswer": 3, "explanation": "Resim ve drama toplamı 7 + 5 = 12. Toplam 18 seçim olduğuna göre kukla 18 − 12 = 6 kez seçilmiş.", "visual": null, "image": "images/tests/g3-data-missing-frequency.svg", "imageAlt": "Atölye seçimi: 18 öğrenci. Başlıklar: Atölye, Sıklık. Resim: 7. Drama: 5. Kukla: ?."},
      6: {"question": "Öğretmen yalnız sınıfındaki öğrencilerden veri topladı. Bu sonuçları anlatan en doğru başlık hangisi?", "choices": ["Sınıfımızın oyun seçimleri", "Okulun kesinlikle en sevilen oyunu", "Türkiye’deki bütün öğrencilerin favorileri", "Herkesin her gün oynadığı oyunlar"], "correctAnswer": 0, "explanation": "Veri yalnız bu sınıftan geldi. Başlık, anketin kimlere yapıldığını gösterir; tüm okulun tercihlerini bildiğimizi söylemez.", "visual": null, "image": null, "imageAlt": null},
      7: {"question": "Nokta grafiğini sıklık tablosuna çevirecek öğrenci, ‘2 oyun’ satırına hangi sayıyı yazmalı?", "choices": ["2", "5", "4", "10"], "correctAnswer": 1, "explanation": "2 oyun değerinin üzerinde beş nokta var. 2, oyun sayısıdır; tablonun sıklık sütununa bu cevabı veren 5 öğrenciyi yazmalıyız.", "visual": null, "image": "images/tests/g3-data-dotplot-to-table.svg", "imageAlt": "Evde oynanan kutu oyunu. Her nokta bir öğrenci. Yatay eksen: Oyun sayısı. 0 değerinin üstünde 1 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 5 nokta var. 3 değerinin üstünde 1 nokta var."},
      8: {"question": "Sınıf ‘Kütüphanede hangi etkinliği yapmak isteriz?’ diye bir araştırma yapacak. Ekip cevapları topladı. Sonra ne yapması en yararlı olur?", "choices": ["En çok yazılanı okumadan kura çekmek", "Bazı cevapları silerek herkesi aynı seçeneğe yöneltmek", "Aynı cevapları bir araya getirip her seçeneğin kaç kez söylendiğini saymak", "Cevapların uzunluğuna göre etkinlik seçmek"], "correctAnswer": 2, "explanation": "Aynı cevaplar gruplanıp sayılınca hangi etkinliğin kaç kez seçildiği görülür. Bu sayılar araştırma sorusunu yanıtlamak için kullanılabilir.", "visual": null, "image": null, "imageAlt": null},
      9: {"question": "Kantinde her öğrenci bir içecek seçiyor. Anket bitmeden bir öğrenci elma suyu seçimini su olarak değiştiriyor. Gördüğün tabloda hangi düzeltme yapılmalı?", "choices": ["Yalnız suya 1 eklenmeli.", "Elma suyu ve suya birer öğrenci eklenmeli.", "Toplamdan 1 çıkarılmalı; satırlar aynı kalmalı.", "Elma suyundan 1 çıkarılıp suya 1 eklenmeli."], "correctAnswer": 3, "explanation": "Eski seçim silinip yenisi kaydedilir: elma suyu 6’dan 5’e, su 5’ten 6’ya çıkar. Öğrenci sayısı değişmediği için toplam aynı kalır.", "visual": null, "image": "images/tests/g3-data-changed-vote.svg", "imageAlt": "Değişiklikten önce. Başlıklar: İçecek, Sıklık. Elma suyu: 6. Su: 5. Ayran: 4."},
      10: {"question": "Bir çetelede soru ‘Hangi meyveyi seçtin?’ idi. Bir öğrenci ‘kırmızı’ cevabını veriyor. Sayımı bozmadan en uygun adım nedir?", "choices": ["Meyve adını öğrenciye yeniden sorup geçerli cevabı kaydetmek", "Kırmızıyı elma saymak", "Öğrencinin yerine en az oy alanı işaretlemek", "Sıradaki öğrencinin cevabını iki kez saymak"], "correctAnswer": 0, "explanation": "Kırmızı bir renktir ve tek başına meyveyi belirtmez. Cevabı tahmin etmek yerine aynı soruyu yeniden sormak tabloyu doğru tutar.", "visual": null, "image": null, "imageAlt": null},
    },
  };
  const builders = {
    "sayilar-ve-nicelikler-1": numbersOneGrade3,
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
      const slug = "3-sinif-matematik-" + topic + "-" + difficulty + "-test-1";
      const questions = builders[topic](difficulty).map(function (question, index) {
        question.id = index + 1;
        question.question = "3. sınıf " + difficulty + ": " + question.question;
        if (question.visual) {
          question.image = "images/tests/" + slug + "-soru-" + (index + 1) + ".svg";
          question.imageAlt = question.visual.title;
        }
        return question;
      });
      if (topic === 'veriye-dayali-arastirma' && dataResearchRevisions[difficulty]) {
        for (const [n, revision] of Object.entries(dataResearchRevisions[difficulty])) Object.assign(questions[Number(n)-1], revision);
      }
      tests.push({
        classLevel: 3,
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
