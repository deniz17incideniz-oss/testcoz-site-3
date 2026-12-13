/* Downloads'taki Gemini paketinden matematiksel olarak yeniden doğrulanmış sorular.
   Kaynak görsellerin yerine gerektiğinde doğrulanmış özgün çizimler kullanılır. */
(function () {
  const tests = window.TESTCOZ_TESTS || [];

  function question(text, choices, correct, explanation, sourceId) {
    const offset = Array.from(text).reduce((sum, character) => sum + character.codePointAt(0), 0) % choices.length;
    const ordered = choices.slice(offset).concat(choices.slice(0, offset));
    return {
      question: text,
      choices: ordered,
      correctAnswer: ordered.indexOf(correct),
      explanation,
      image: null,
      source: "gemini-vetted",
      sourceId
    };
  }

  const groups = {
    "dogal-sayilar": [
      question("Altı basamaklı bir şifrenin yüz binler basamağı 8, on binler basamağı 4'tür. Binler ve birler basamaklarındaki rakamlar eşittir ve toplamları 14'tür. Yüzler basamağı 2, onlar basamağı 1 olduğuna göre şifrenin okunuşu hangisidir?", ["Sekiz yüz kırk yedi bin iki yüz on yedi", "Altı yüz kırk yedi bin iki yüz on yedi", "Sekiz yüz elli yedi bin iki yüz on yedi", "Sekiz yüz kırk yedi bin dört yüz on yedi"], "Sekiz yüz kırk yedi bin iki yüz on yedi", "Basamaklara sırasıyla 8, 4, 7, 2, 1 ve 7 yazılır. Sayı 847.217 olur; okunuşu sekiz yüz kırk yedi bin iki yüz on yedidir.", "1.1"),
      question("3, 0, 8, 5, 1 ve 9 rakamları birer kez kullanılıyor. Ali en büyük altı basamaklı çift sayıyı, Ayşe en küçük altı basamaklı tek sayıyı yazıyor. İki sayının binler bölüğündeki rakamların toplamı kaçtır?", ["22", "24", "26", "28"], "26", "Ali 985.310, Ayşe 103.589 sayısını yazar. Binler bölükleri 985 ve 103'tür; rakamların toplamı 9 + 8 + 5 + 1 + 0 + 3 = 26 olur.", "1.2"),
      question("K = 400.000 + 50.000 + 800 + 2, L = 450.082, M = 400.000 + 5.000 + 800 + 20 ve N = 400.000 + 50.000 + 8.000 + 20'dir. Büyükten küçüğe doğru sıralama hangisidir?", ["N > K > L > M", "N > L > K > M", "K > N > L > M", "K > L > N > M"], "N > K > L > M", "Sayılar N = 458.020, K = 450.802, L = 450.082 ve M = 405.820'dir. Basamaklar soldan karşılaştırılınca sıralama N > K > L > M olur.", "1.3"),
      question("Kitap numaraları 10.450, 10.550, 10.650 biçiminde 100'er artıyor. 11.250 numaralı kitap bu örüntünün kaçıncı terimidir?", ["7. terim", "8. terim", "9. terim", "10. terim"], "9. terim", "11.250 − 10.450 = 800'dür. Sekiz kez 100 eklenir; başlangıç birinci terim olduğu için 11.250 sayısı 9. terimdir.", "1.4"),
      question("Rakamları farklı, rakamları toplamı 25 olan en büyük beş basamaklı sayının ilk rakamı tek, son rakamı çifttir. Bu sayının yüzler basamağının basamak değeri kaçtır?", ["70", "700", "800", "7.000"], "700", "Koşullara uyan en büyük sayı 98.710'dur. Yüzler basamağındaki 7'nin basamak değeri 7 × 100 = 700'dür.", "1.5"),
      question("248.517 sayısının binler ve birler bölükleri yer değiştiriliyor. Oluşan sayının on binler ve onlar basamak değerleri toplamı kaçtır?", ["10.400", "10.040", "40.010", "14.000"], "10.040", "Bölükler yer değiştirince 517.248 oluşur. On binler basamak değeri 10.000, onlar basamak değeri 40'tır; toplam 10.040'tır.", "1.6"),
      question("Altı basamaklı bir sayının her basamağında en az bir boncuk vardır ve toplam 24 boncuk kullanılmıştır. Yazılabilecek en küçük sayının okunuşu hangisidir?", ["Yüz on bir bin üç yüz doksan dokuz", "Yüz on bir bin dokuz yüz otuz dokuz", "İki yüz on bir bin dokuz yüz dokuz", "Yüz on iki bin iki yüz doksan dokuz"], "Yüz on bir bin üç yüz doksan dokuz", "Sayıyı küçültmek için soldaki basamaklar 1 tutulur, kalan boncuklar sağdaki basamaklara yerleştirilir. 1 + 1 + 1 + 3 + 9 + 9 = 24 olduğundan en küçük sayı 111.399'dur.", "1.7"),
      question("Bir bilet numarasında yüz binler ve yüzler basamağı aynı, binler bölüğündeki rakamların toplamı 12 olmalıdır. Hangisi bu koşulları sağlamaz?", ["480.412", "570.599", "651.600", "380.311"], "380.311", "380.311 sayısında yüz binler ve yüzler basamağı 3'tür; ancak binler bölüğündeki 3 + 8 + 0 toplamı 11'dir. Bu nedenle koşulu sağlamaz.", "1.8"),
      question("1000 ile 1999 arasında binler ve onlar basamakları ardışık tek rakamlar olan en büyük sayının rakamları toplamı kaçtır?", ["20", "22", "24", "26"], "22", "Binler basamağı 1 olduğundan onlar basamağı ardışık tek rakam olan 3'tür. En büyük sayı 1.939 olur; 1 + 9 + 3 + 9 = 22'dir.", "1.9")
    ],
    toplama: [
      question("Ankara'da 145.650 TL bağış toplandı. İstanbul'daki bağış bundan 85.400 TL fazladır. İzmir'deki bağış ise Ankara ve İstanbul toplamından 42.000 TL eksiktir. Üç şehirde toplam kaç TL bağış toplanmıştır?", ["654.500", "685.200", "711.400", "742.600"], "711.400", "İstanbul: 145.650 + 85.400 = 231.050 TL. İzmir: 145.650 + 231.050 − 42.000 = 334.700 TL. Toplam 711.400 TL'dir.", "2.1"),
      question("Kerem'in 18.250 TL'si ve bundan 5.400 TL fazla olan birikimi daha vardır. 42.500 TL'lik bilgisayarı aldıktan sonra 1.200 TL kalması için kaç TL borç almalıdır?", ["1.500", "1.600", "1.800", "2.400"], "1.800", "İkinci birikim 23.650 TL, toplam birikim 41.900 TL'dir. Alışverişten sonra 1.200 TL kalması için 43.700 TL gerekir; 43.700 − 41.900 = 1.800 TL borç almalıdır.", "2.3"),
      question("A, B, C ve D şehirleri sırayla aynı yol üzerindedir. A–C arası 450 km, B–D arası 520 km ve A–D arası 780 km'dir. B–C arası kaç kilometredir?", ["170", "180", "190", "210"], "190", "A–C ile B–D toplamında B–C bölümü iki kez sayılır. 450 + 520 − 780 = 190 km olduğundan B–C arası 190 km'dir.", "2.4"),
      question("Üç aday sırasıyla 124.560, birinciden 15.200 eksik ve ikinciden 8.450 fazla oy aldı. Toplam 400.000 oyun kaçı geçersizdir?", ["45.150", "46.820", "48.270", "51.340"], "48.270", "İkinci aday 109.360, üçüncü aday 117.810 oy alır. Geçerli oy toplamı 351.730'dur; 400.000 − 351.730 = 48.270 oy geçersizdir.", "2.8"),
      question("İki sayının toplamı 54.380, büyük sayı küçük sayıdan 12.420 fazladır. Küçük sayının rakamları toplamı kaçtır?", ["16", "18", "19", "21"], "19", "Fark toplamdan çıkarılır: 54.380 − 12.420 = 41.960. Bu değer iki küçük sayıya eşittir; küçük sayı 20.980 olur. Rakamları toplamı 2 + 0 + 9 + 8 + 0 = 19'dur.", "2.10")
    ],
    cikarma: [
      question("Depoda 184.500 ürün vardı. 125.000 ürün üretildi, 164.750 ürün satıldı ve sonra 90.200 ürün daha üretildi. Yıl sonunda 150.000 ürün kalması için son dönemde kaç ürün satılmalıdır?", ["74.850", "84.950", "92.400", "105.500"], "84.950", "Satıştan önceki son stok 184.500 + 125.000 − 164.750 + 90.200 = 234.950'dir. 150.000 kalması için 234.950 − 150.000 = 84.950 ürün satılmalıdır.", "2.2"),
      question("14.500 kg buğdayın önce 3.250 kg'ı, sonra 4.100 kg'ı satılıyor. Kalanın bir bölümü tohumluk ayrılınca satılacak 5.000 kg kalıyor. Tohumluk kaç kilogramdır?", ["1.850", "2.150", "2.450", "2.600"], "2.150", "İki satıştan sonra 14.500 − 3.250 − 4.100 = 7.150 kg kalır. Bunun 5.000 kg'ı satılacaksa 7.150 − 5.000 = 2.150 kg tohumluktur.", "2.5"),
      question("48.753 ile 25.148 toplanırken ilk sayının on binler ve yüzler basamağı yer değiştiriliyor. Hatalı sonuç ile doğru sonuç arasındaki fark kaçtır?", ["28.500", "29.700", "30.200", "31.400"], "29.700", "48.753 yerine 78.453 kullanılmıştır. İki toplamda ikinci sayı aynı olduğundan yalnız ilk sayıları karşılaştırırız: 78.453 − 48.753 = 29.700.", "2.6"),
      question("35.000 kg kapasiteli uçağa 3 tane 4.500 kg'lık konteyner ve 12.850 kg palet yükleniyor. Görevli yüklü ağırlığı 1.500 kg eksik hesaplıyor. Görevlinin bulduğu kalan kapasite kaç kilogramdır?", ["8.650", "9.250", "10.150", "11.650"], "10.150", "Gerçek yük 3 × 4.500 + 12.850 = 26.350 kg'dır. Görevli 24.850 kg hesaplar; 35.000 − 24.850 = 10.150 kg kalan kapasite bulur.", "2.7"),
      question("85.400 litrelik depodan ikinci gün, birinci günden 4.500 litre fazla su kullanılıyor. İki gün sonunda 48.300 litre kaldığına göre birinci gün kaç litre kullanılmıştır?", ["14.500", "15.800", "16.300", "18.200"], "16.300", "Toplam kullanılan su 85.400 − 48.300 = 37.100 litredir. Birinci güne x dersek x + (x + 4.500) = 37.100 olur; 2x = 32.600 ve x = 16.300 litredir.", "2.9")
    ],
    carpma: [
      question("35 sıra ve her sırada 24 koltuk olan salon doludur. 340 öğrenci bileti 85 TL, kalan biletler 125 TL'dir. Toplam gelir kaç TL'dir?", ["85.500", "91.400", "92.500", "95.000"], "91.400", "Salonda 35 × 24 = 840 kişi vardır. 340 öğrenci 28.900 TL, kalan 500 kişi 62.500 TL öder. Toplam 91.400 TL'dir.", "3.1"),
      question("Bir uçak 42 seferin her birinde 145 palet, her palette 24 koli taşıyor. Toplam kaç koli taşınır?", ["135.240", "142.500", "146.160", "150.100"], "146.160", "Önce palet sayısı 145 × 42 = 6.090 bulunur. Her palette 24 koli olduğundan 6.090 × 24 = 146.160 koli taşınır.", "3.2"),
      question("Ali 345 × 42 işleminde onlar basamağındaki 4 ile bulduğu ara sonucu bir basamak sola kaydırmadan topluyor. Hatalı sonuç ile doğru sonuç arasındaki fark kaçtır?", ["11.500", "12.420", "13.150", "14.490"], "12.420", "Doğru sonuç 14.490'dır. Hatalı işlemde 345 × 4 = 1.380 ile 345 × 2 = 690 toplanır ve 2.070 bulunur. Fark 14.490 − 2.070 = 12.420'dir.", "3.3"),
      question("75 gömlek 185 TL'den, 45 pantolon 240 TL'den alınıyor. 25.000 TL veren kişinin para üstü kaç TL'dir?", ["250", "325", "350", "400"], "325", "Gömlekler 75 × 185 = 13.875 TL, pantolonlar 45 × 240 = 10.800 TL tutar. Toplam 24.675 TL'dir; para üstü 25.000 − 24.675 = 325 TL olur.", "3.4"),
      question("Tavuklar 45 gün boyunca günde 215 yumurta veriyor. Yumurtalar 30'lu kolilere konuyor ve yalnız tam dolu koliler 110 TL'den satılıyor. Gelir kaç TL'dir?", ["35.200", "35.420", "36.100", "36.500"], "35.420", "Toplam 215 × 45 = 9.675 yumurta vardır. 9.675 ÷ 30 işleminden 322 tam koli çıkar. 322 × 110 = 35.420 TL gelir elde edilir.", "3.6"),
      question("Çevresi 675 metre olan parkurda 30 gün boyunca her gün 14 tur koşuluyor. Toplam kaç metre koşulur?", ["275.500", "280.000", "283.500", "290.000"], "283.500", "Bir günde 675 × 14 = 9.450 metre koşulur. 30 günde 9.450 × 30 = 283.500 metre olur.", "3.7"),
      question("Kampanyada 124 bileklik 875 TL'den, kampanyasız dönemde 86 bileklik 950 TL'den satılıyor. Hangi dönemin geliri ne kadar fazladır?", ["Kampanyasız dönem / 25.400", "Kampanyalı dönem / 26.800", "Kampanyasız dönem / 26.800", "Kampanyalı dönem / 25.400"], "Kampanyalı dönem / 26.800", "Kampanya geliri 124 × 875 = 108.500 TL, diğer gelir 86 × 950 = 81.700 TL'dir. Kampanyalı dönem 108.500 − 81.700 = 26.800 TL fazladır.", "3.8"),
      question("Bir araç şehir içinde 120 km boyunca kilometrede 245 kuruş, şehir dışında 450 km boyunca kilometrede 180 kuruş tüketiyor. Toplam tüketim kaç kuruştur?", ["108.500", "110.400", "112.500", "115.000"], "110.400", "Şehir içi tüketim 120 × 245 = 29.400 kuruş, şehir dışı tüketim 450 × 180 = 81.000 kuruştur. Toplam 110.400 kuruştur.", "3.9")
    ],
    bolme: [
      question("415 öğrenci, en fazla 42 kişi alan otobüslerle geziye gidecek. En az kaç otobüs gerekir?", ["9", "10", "11", "12"], "10", "415 ÷ 42 işleminde 9 otobüs yalnız 378 öğrenci taşır ve 37 öğrenci kalır. Kalan öğrenciler için bir otobüs daha gerekir; toplam 10 otobüs kiralanır.", "4.1"),
      question("Böleni 34, bölümü 25 olan bir bölme işleminde bölünenin alabileceği en küçük ve en büyük değerlerin toplamı kaçtır?", ["1.700", "1.724", "1.733", "1.783"], "1.733", "En küçük bölünen 34 × 25 + 0 = 850'dir. Kalan 34'ten küçük olacağı için en büyük bölünen 34 × 25 + 33 = 883'tür. Toplamları 1.733'tür.", "4.2"),
      question("875 litre zeytinyağı 18 litrelik tenekelere dolduruluyor. Tam dolmayan tenekedeki yağ satılmayacağına göre kaç litre yağ satışa sunulamaz?", ["9", "11", "13", "15"], "11", "875 ÷ 18 işleminde 18 × 48 = 864 olur. 875 − 864 = 11 litre arttığı için 11 litre satışa sunulamaz.", "4.3"),
      question("560 gül 12'şerli buket yapılıyor. Tam buketler 150 TL'den, artan güller tanesi 15 TL'den satılıyor. Toplam gelir kaç TL'dir?", ["6.900", "7.020", "7.150", "7.200"], "7.020", "560 ÷ 12 = 46 kalan 8'dir. Buket geliri 46 × 150 = 6.900 TL, artan güller 8 × 15 = 120 TL getirir. Toplam 7.020 TL'dir.", "4.4"),
      question("Bir pakette toplam 855 gram vida vardır ve her vida 15 gramdır. Böyle 45 pakette toplam kaç vida bulunur?", ["2.565", "2.655", "2.750", "2.805"], "2.565", "Bir pakette 855 ÷ 15 = 57 vida vardır. 45 paket için 57 × 45 = 2.565 vida bulunur.", "4.6"),
      question("7.850 TL'nin 450 TL'si ayrılıyor, kalanı 37 kişiye eşit paylaştırılıyor. Bölme işleminden artan kaç TL olur?", ["0", "12", "15", "20"], "0", "7.850 − 450 = 7.400 TL kalır. 7.400 ÷ 37 = 200 ve kalan 0 olduğundan artan para yoktur.", "4.9")
    ],
    kesirler: [
      question("Dört yarışmacının bitiş çizgisine kalan yolları Ali için 3/8, Veli için 5/8, Can için 1/8 ve Cem için 7/8 birimdir. Bitiş çizgisine en yakından en uzağa sıralama hangisidir?", ["Cem > Veli > Ali > Can", "Can > Ali > Veli > Cem", "Can > Veli > Ali > Cem", "Ali > Can > Veli > Cem"], "Can > Ali > Veli > Cem", "Paydalar eşit olduğundan payı küçük olan kesir daha küçüktür ve bitişe daha az yol kalmıştır. Sıra 1/8, 3/8, 5/8, 7/8 olur.", "5.1"),
      question("Bir paket altı eş karttan oluşuyor. Bir oyuncu 2 tam paket ve bir paketin 5/6’sı kadar kart kazanıyor. Bu miktarı yalnız altıda birlik parçalarla hangi kesir gösterir?", ["17/6", "12/6", "7/6", "5/18"], "17/6", "Her tam paket 6/6’dır. İki tam 12/6 eder. Buna 5/6 eklenince 12/6 + 5/6 = 17/6 olur. Payda 6’dır, çünkü bir paket altı eş parçadır.", "5.2"),
      {
        ...question("Sayı doğrusunda K noktası hangi bileşik kesre karşılık gelir?", ["11/5", "12/5", "13/5", "14/5"], "13/5", "İki ardışık tam sayı arasında beş eş aralık var. 0’dan 2’ye kadar 10 aralık ilerleriz. 2’den K’ye üç aralık daha var. Her aralık 1/5 olduğundan K, 13/5’tir.", "5.3"),
        image: "images/tests/g4-fraction-beyond-two.svg",
        imageAlt: "0’dan 3’e uzanan sayı doğrusunda ardışık tam sayılar arası beş eş aralığa ayrılmış. K, 2’den sonraki üçüncü işaretin üzerinde."
      },
      {
        ...question("İlk gün boyanan alan şeritte M, ikinci gün boyanan alan T ile gösteriliyor. Açılıştan önce bütün panonun en az 3/4’ü boyanmış olmalı. Bu hedefe ulaşmak için boyasız bölmelerden en az kaçı daha boyanmalıdır?", ["2 bölme", "1 bölme", "3 bölme", "4 bölme"], "2 bölme", "Pano 12 eş bölme. 3/4’ü bulmak için 12 ÷ 4 = 3, sonra 3 × 3 = 9 bölme gerekir. Görselde 4 M ve 3 T olmak üzere 7 bölme boyanmış. Hedef için 9 − 7 = 2 bölme daha boyanır.", "5.7"),
        image: "images/tests/g4-fraction-panel-paint-target.svg",
        imageAlt: "12 eş bölmenin ilk dördü M (ilk gün), sonraki üçü T (ikinci gün), son beşi boyasız."
      },
      question("Ada ve Ece eş uzunluktaki iki parkurda koşuyor. Ada parkurun 5/8’ini tamamlıyor. Ece’nin ise parkurunun 5/8’i kalıyor. Bitişe yakın olan kimdir ve aralarında bir parkurun ne kadarı kadar fark vardır?", ["Ada; 2/8", "Ece; 2/8", "Ada; 5/8", "İkisi de aynı uzaklıkta."], "Ada; 2/8", "Ada’nın kalan yolu 8/8 − 5/8 = 3/8. Ece’nin kalan yolu 5/8. Bütün parkurlar eş, bu yüzden daha az yolu kalan Ada öndedir. 5/8 − 3/8 = 2/8 parkurluk fark vardır.", "5.9"),
      question("Bir öğrenci ‘Payı daha büyük olan kesir her zaman daha büyüktür.’ diyor. Aşağıdakilerden hangisi bu düşünceyi çürütür?", ["3/8, 2/4’ten küçüktür.", "3/5, 2/5’ten büyüktür.", "4/7, 3/7’den büyüktür.", "2/6, 1/6’dan büyüktür."], "3/8, 2/4’ten küçüktür.", "2/4 bir bütünün yarısıdır ve 4/8 ile aynı büyüklüktedir. 3/8 ise bu yarımdan küçüktür. 3, 2’den büyük olsa da paydalar farklı olduğunda yalnız paya bakmak yeterli değildir.", "5.10"),
      {
        ...question("İki kutunun tüm bölmeleri aynı boyda. Görseli incele: Boyalı kareler hangi kutunun daha büyük bir kesrini oluşturuyor?", ["A kutusunun", "B kutusunun", "İkisinde de aynı kesri", "Her ikisinde de bir bütünü"], "A kutusunun", "İki kutuda da 3 bölme boyalı. A’da 6 bölme vardır, yani boyalı kısım 3/6. B’de 8 bölme vardır, boyalı kısım 3/8. Aynı üç parça, daha küçük bütünün daha büyük kısmını kaplar.", "6.1"),
        image: "images/tests/g4-fraction-painted-same-amount.svg",
        imageAlt: "A kutusunda altı eş kare: üç kare boyalı. B kutusunda sekiz eş kare: üç kare boyalı. Bütün kareler aynı boyda."
      },
      question("Bir yolun 5/12’si yürünüyor, sonra başka bir kesiminden 3/12’si daha yürünüyor. Kalan bölüm 28 metre. Yolun tamamı kaç metredir?", ["84 metre", "56 metre", "112 metre", "36 metre"], "84 metre", "Yürünmüş kısım 5/12 + 3/12 = 8/12. Kalan 4/12, yani üç eş büyük bölümden biri, 28 metredir. Yolun tamamı 3 × 28 = 84 metredir.", "6.4"),
      {
        ...question("A ve B’nin her eş kutusu aynı sayıda çıkartmayı temsil ediyor. A’da B’den 15 çıkartma fazla olduğuna göre, çizimdeki on eş kutunun tamamı kaç çıkartmayı temsil eder?", ["50", "30", "60", "75"], "50", "A yedi, B dört kutu uzunluğunda. Aradaki 7 − 4 = 3 kutu, 15 çıkartmaya eşit. Bir kutu 15 ÷ 3 = 5 çıkartmadır. On kutunun tamamı 10 × 5 = 50 çıkartmayı gösterir.", "6.6"),
        image: "images/tests/g4-fraction-difference-builds-whole.svg",
        imageAlt: "A şeridi 7 eş dolu kutu, B şeridi 4 eş dolu kutu uzunluğunda. Referans bütün şeridi aynı boydaki 10 eş kutudan oluşur."
      },
      question("Hikâye kulübü bir kitabın 9/15’ini okudu. Önceki bölümden 2/15’lik kısmı yeniden okuyacak, sonra henüz okunmamış bölüme geçecek. Okunmamış bölüm kitabın kaçta kaçıdır?", ["6/15", "4/15", "8/15", "11/15"], "6/15", "Tekrar okunacak 2/15’lik bölüm zaten tamamlanan 9/15’in içindedir. Bu yüzden kitabın ilk kez okunmamış kısmını bulurken onu ayrı saymayız. 15/15 − 9/15 = 6/15’i henüz okunmamıştır.", "6.9")
    ],
    "zaman-olcme": [
      {
        ...question("Ada istasyona 09.07’de ulaşıyor. Perona geçmesi 8 dakika sürüyor. Görseldeki araçlardan hangisine yetişebilir ve onunla en erken kaçta varır?", ["B ile 09.43’te", "A ile 09.35’te", "C ile 09.48’de", "A ile 09.43’te"], "B ile 09.43’te", "Ada 09.07 + 8 dakika = 09.15’te peronda olur. A 09.12’de ayrılmıştır. Yetişebileceği B ve C için varış saatlerini karşılaştır: 09.43, 09.48’den erkendir.", "7.1"),
        image: "images/tests/g4-time-connection-options.svg",
        imageAlt: "Seferler: A kalkış 09.12, varış 09.35. B kalkış 09.18, varış 09.43. C kalkış 09.24, varış 09.48."
      },
      {
        ...question("Sergi ekibi, hazırlık günü tamamlandıktan tam 5 gün sonra panoyu açacak. Takvime göre açılış tarihi nedir?", ["2 Haziran", "1 Haziran", "31 Mayıs", "3 Haziran"], "2 Haziran", "Hazırlık günü 28 Mayıs. Ertesi gün 1. gün: 29 Mayıs. Sonra 30 Mayıs ikinci, 31 Mayıs üçüncü gündür. Ay değişince 1 Haziran dördüncü, 2 Haziran beşinci gün olur.", "7.2"),
        image: "images/tests/g4-time-calendar-month-boundary.svg",
        imageAlt: "27, 28, 29, 30 ve 31 Mayıs ile ardından 1, 2, 3 Haziran sıralanmış. Hazırlık tamamlandı işareti 28 Mayıs’ta."
      },
      question("Bir ses kaydı 5 dakika 15 saniyedir. İlk 2 dakika 50 saniyelik bölüm kesilip çıkarılıyor. Geriye kaç dakika kaç saniye kalır?", ["2 dakika 25 saniye", "3 dakika 25 saniye", "2 dakika 35 saniye", "3 dakika 35 saniye"], "2 dakika 25 saniye", "5 dakika 15 saniye 315 saniye, 2 dakika 50 saniye 170 saniyedir. 315 − 170 = 145 saniye kalır. 145 saniyenin 120 saniyesi 2 dakika, kalanı 25 saniyedir.", "7.3"),
      {
        ...question("İki grup aynı odayı kullanmak istiyor. Görseldeki saatlere göre iki grubun oda kullanımı kaç dakika çakışır?", ["15 dakika", "20 dakika", "35 dakika", "40 dakika"], "15 dakika", "İkinci grup 10.00’da girer. İlk grup 10.15’e kadar odadadır. İki grubun birlikte orada olduğu bölüm 10.00–10.15’tir, yani 15 dakika. Tüm etkinlik sürelerini toplamak çakışmayı vermez.", "7.6"),
        image: "images/tests/g4-time-room-overlap.svg",
        imageAlt: "A grubu odayı 09.40–10.15, B grubu odayı 10.00–10.35 arasında kullanıyor. Aynı eksende 09.40, 10.00, 10.15 ve 10.35 işaretli."
      },
      question("Bir bulmaca sitesinde ilk tur çarşamba 16.30’da açılıyor. Yeni tur, ilk turun açılışından 2 gün 10 saat sonra otomatik açılacak. Yeni turun gün ve saati nedir?", ["Cumartesi 02.30", "Cuma 02.30", "Cuma 22.30", "Cumartesi 06.30"], "Cumartesi 02.30", "Çarşamba 16.30’a 2 gün eklenince cuma 16.30 olur. 7 saat 30 dakika sonra cumartesi 00.00’a varırız. 10 saatin kalan 2 saat 30 dakikası ile zaman cumartesi 02.30 olur.", "7.7"),
      question("Bir dede torununa '1968 yılında doğum günümü kutladığım gün, senin şimdiki yaşındaydım.' diyor. Dede 1957 doğumluysa torunu şimdi kaç yaşındadır?", ["11", "12", "13", "14"], "11", "Dede 1968'de doğum gününü kutladığı için yaşı 1968 − 1957 = 11'di. Torunu da şimdi 11 yaşındadır.", "7.8"),
      {
        ...question("Akşam bahçede film gösterimi başlamadan önce duvar saati görseldeki gibidir. Film 45 dakika sonra başlayacak. Görseldeki saat ve filmin başlangıç saati dijital olarak nasıl yazılır?", ["19.45 → 20.30", "19.45 → 20.15", "20.45 → 21.30", "18.45 → 19.30"], "19.45 → 20.30", "Yelkovan 9’un üzerindedir: 9 × 5 = 45 dakika. Akrep 8’e yaklaşsa da henüz 8’i geçmemiştir; akşam saat 19.45’tir. 15 dakika sonra 20.00, kalan 30 dakika sonra 20.30 olur.", "7.9"),
        image: "images/tests/g4-time-evening.svg",
        imageAlt: "Saatin kısa kolu 7 ile 8 arasında, 8’e daha yakın; uzun kolu 9’un üzerindedir."
      }
    ],
    "alan-olcme": [
      question("Alanı 64 metrekare olan kare bir salon, her biri 2 × 4 metre olan eş halılarla boşluk kalmadan kaplanacaktır. Kaç halı gerekir?", ["6", "8", "10", "12"], "8", "Bir halının alanı 2 × 4 = 8 metrekaredir. 64 ÷ 8 = 8 halı gerekir.", "9.3"),
      question("3 × 5 metre ölçülerindeki bir duvarda 1 metrekarelik pencere ve 2 metrekarelik kapı vardır. Boyanacak alan kaç metrekaredir?", ["10", "11", "12", "13"], "12", "Duvarın alanı 3 × 5 = 15 metrekaredir. Pencere ve kapının 3 metrekarelik alanı çıkarılır: 15 − 3 = 12.", "9.6"),
      question("24 × 16 birimlik dikdörtgenden alanı 64 birimkare olan bir kare kesiliyor. Kalan alan ve karenin kenarının dikdörtgenin kısa kenarından farkı hangisidir?", ["320 birimkare / 8 birim", "300 birimkare / 6 birim", "280 birimkare / 4 birim", "250 birimkare / 8 birim"], "320 birimkare / 8 birim", "Dikdörtgenin alanı 384, kalan alan 384 − 64 = 320'dir. Karenin kenarı 8, dikdörtgenin kısa kenarı 16 olduğundan fark 8 birimdir.", "9.8"),
      question("Çevresi 48 cm olan karenin alanı, kısa kenarı 8 cm olan bir dikdörtgenin alanına eşittir. Dikdörtgenin uzun kenarı kaç santimetredir?", ["14", "16", "18", "20"], "18", "Karenin bir kenarı 48 ÷ 4 = 12 cm, alanı 144 santimetrekaredir. 144 ÷ 8 = 18 cm bulunur.", "9.9")
    ],
    "uzunluk-olcme": [
      question("8 metrelik kumaştan 245 cm ve 3 m 15 cm kesiliyor. Kalan kumaş kaç milimetredir?", ["2.300", "2.400", "2.500", "2.600"], "2.400", "8 metre 800 cm'dir. 800 − 245 − 315 = 240 cm kalır. 240 cm = 2.400 mm'dir.", "10.1"),
      question("Ahmet 1 m 42 cm boyundadır. Kerem Ahmet'ten 180 mm uzun, Can ise Kerem'den 5 cm kısadır. Can'ın boyu kaç santimetredir?", ["150", "155", "160", "165"], "155", "Ahmet 142 cm, 180 mm ise 18 cm'dir. Kerem 160 cm, Can 160 − 5 = 155 cm olur.", "10.6")
    ],
    tartma: [
      question("Bir kargonun ilk 2 kilogramı 45 TL, sonraki her 500 gramı 8 TL'dir. 4,5 kilogramlık paket için kaç TL ödenir?", ["77", "85", "93", "101"], "85", "İlk 2 kg 45 TL'dir. Kalan 2,5 kg beş tane 500 gramlık bölümdür; 5 × 8 = 40 TL. Toplam 85 TL olur.", "10.4"),
      question("3.400 gram çileğe 2.750 gram şeker ekleniyor; pişerken 1.150 gram su buharlaşıyor. Kalan karışımla kaç tane 500 gramlık kavanoz tamamen dolar?", ["8", "9", "10", "11"], "10", "Karışım 3.400 + 2.750 − 1.150 = 5.000 gramdır. 5.000 ÷ 500 = 10 kavanoz dolar.", "10.7"),
      question("Her biri 15 gram olan 24 bilezik yapıldıktan sonra 40 gram altın artıyor. Aynı toplam altınla 20 gramlık en fazla kaç kolye yapılabilir?", ["18", "19", "20", "21"], "20", "Toplam altın 24 × 15 + 40 = 400 gramdır. 400 ÷ 20 = 20 kolye yapılabilir.", "10.10")
    ],
    "sivi-olcme": [
      question("Resim atölyesi, 3 L durulama suyunun bir bölümünü ayırıyor. Dört masanın her birine 500 mL su ayrıldıktan sonra geriye başlangıçtaki suyun kaçta kaçı kalır?", ["2/3", "1/4", "1/2", "1/3"], "1/3", "3 L = 3.000 mL. Dört masa için 4 × 500 = 2.000 mL ayrılır. Kalan 1.000 mL, başlangıçtaki 3.000 mL’nin üçte biridir.", "10.3"),
      question("Bir kulübün 5 L 400 mL suyu var. Suyun 1 L 100 mL’si ayrıldıktan sonra, kalan suyla 600 mL’lik şişeler sırayla dolduruluyor. Kaç şişe tam dolar, son tam dolmayan şişede kaç mililitre kalır?", ["8 şişe, 100 mL", "6 şişe, 100 mL", "7 şişe, 100 mL", "7 şişe, 300 mL"], "7 şişe, 100 mL", "5.400 − 1.100 = 4.300 mL su kaldı. Yedi şişeye 7 × 600 = 4.200 mL konabilir. Geriye 100 mL kalır. Sekiz tam şişe için 4.800 mL gerekirdi.", "10.5"),
      question("Dakikada 25 mililitre su damlatan bir musluk 4 saatte kaç litre su biriktirir?", ["4", "5", "6", "7"], "6", "4 saat 240 dakikadır. 240 × 25 = 6.000 ml, yani 6 litre su birikir.", "10.8")
    ],
    veri: [
      {
        ...question("Ankete katılan 96 öğrenci, çizelgedeki etkinliklerden yalnız birini seçti. Kuklayı seçenler dansı seçenlerden kaç fazladır?", ["4", "6", "12", "18"], "6", "Okuma, dans ve resim için 26 + 18 + 28 = 72 oy var. 96 − 72 = 24 oy kuklaya kaldı. Kukla ile dans arasındaki fark 24 − 18 = 6 öğrencidir.", "11.1"),
        image: "images/tests/g4-data-activity-missing-category.svg",
        imageAlt: "Etkinlik çizelgesi: Okuma 26, dans 18, resim 28 öğrenci. Kukla satırında soru işareti var."
      },
      question("Bir okul, hangi günün en kalabalık olduğunu bulmak için salona giren ziyaretçileri sayıyor. Pazartesi 40, salı 45, çarşamba 36 ziyaretçi kaydedildi. Görevli çarşamba sayımının son yarım saatini unutmuş. Hangisi kesin doğrudur?", ["Salı günü, pazartesiden 5 fazla ziyaretçi kaydedilmiştir.", "Çarşamba kesinlikle en az ziyaretçi gelmiştir.", "Çarşamba kesinlikle en çok ziyaretçi gelmiştir.", "Salı günü haftanın en kalabalık günüdür."], "Salı günü, pazartesiden 5 fazla ziyaretçi kaydedilmiştir.", "Pazartesi ve salı kayıtları tamam: 45 − 40 = 5. Çarşambanın kaydı eksik olduğu için gerçek sayı 36’dan büyük olabilir. Tam kayıt olmadan hangi günün en kalabalık olduğunu kesin söyleyemeyiz.", "11.2"),
      {
        ...question("Bahçe ve spor ekipleri iki günde su taşıdı. Pazartesi önde olan ekibin farkıyla salı önde olan ekibin farkı karşılaştırıldığında hangisi doğrudur?", ["Pazartesinin farkı 4 L daha büyüktür.", "Salının farkı 4 L daha büyüktür.", "İki günün farkı eşittir.", "Pazartesinin farkı 12 L daha büyüktür."], "Pazartesinin farkı 4 L daha büyüktür.", "Pazartesi spor ekibi 32 − 20 = 12 L önde. Salı bahçe ekibi 28 − 20 = 8 L önde. Önde olan ekip değişse de iki fark karşılaştırılabilir: 12 − 8 = 4 L ile pazartesinin farkı daha büyük.", "11.4"),
        image: "images/tests/g4-data-daily-gap-bars.svg",
        imageAlt: "Pazartesi Bahçe 20 L, Spor 32 L. Salı Bahçe 28 L, Spor 20 L. Dikey eksen sıfırdan başlıyor, 4 L aralıklarla yükseliyor."
      },
      {
        ...question("Fırın, görseldeki grafiğe göre 180 simit sattı. Her kare eşit sayıda ürünü gösterdiğine göre simit ve açma toplam kaç adet satılmıştır?", ["210 adet", "240 adet", "270 adet", "360 adet"], "270 adet", "Simit sütununda 6 kare var: bir kare 180 ÷ 6 = 30 ürünü gösterir. Açma sütununda 3 kare olduğu için 3 × 30 = 90 açma satılmıştır. Toplam 180 + 90 = 270 üründür.", "11.5"),
        image: "images/tests/g4-data-bakery.svg",
        imageAlt: "Simit sütunu üst üste 6 eş kareden, açma sütunu 3 eş kareden oluşuyor. İki sütun aynı çizgiden başlıyor."
      },
      question("İki okulun etkinlik kayıtları var. A okulunda 60 öğrencinin 30’u, B okulunda 40 öğrencinin 20’si geziye katıldı. Katılanların sayısı ve kendi okullarındaki payı karşılaştırıldığında hangisi doğrudur?", ["A’da sayı daha fazla, katılanların payı iki okulda eşit.", "A’da sayı ve katılanların payı daha fazla.", "B’de sayı daha fazla, katılanların payı iki okulda eşit.", "Sayılar ve katılanların payı iki okulda eşit."], "A’da sayı daha fazla, katılanların payı iki okulda eşit.", "A’da 30, B’de 20 öğrenci katıldığı için katılanların sayısı A’da daha fazla. Ancak 30, 60’ın yarısı; 20 de 40’ın yarısıdır. Her okulda katılanlar kendi okulunun 1/2’sini oluşturur.", "11.6"),
      question("Dört günde sırasıyla 45, 60, 30 ve 85 kitap bağışlanıyor. 20 yıpranmış kitap ayrıldıktan sonra kalanlar 10 rafa eşit dizilirse her rafta kaç kitap olur?", ["18", "20", "22", "24"], "20", "Bağış toplamı 220'dir. 20 kitap ayrılınca 200 kalır; 200 ÷ 10 = 20 kitap düşer.", "11.7"),
      question("Bir sınıfta fidan dikimine 10 öğrenci birer, 12 öğrenci ikişer fidanla katıldı. Geriye kalan 8 öğrenci hiç fidan getirmedi. Yalnız fidan getiren öğrencilerin kendi içinde karşılaştırılması isteniyor. İki fidan getiren 12 öğrenci hangi grubun içinden seçilmiştir?", ["22 kişilik fidan getiren gruptan", "30 öğrencinin tamamının içinden", "34 fidanın içinden", "10 fidan getiren öğrencinin içinden"], "22 kişilik fidan getiren gruptan", "Soru tüm sınıfı değil, fidan getirenleri karşılaştırıyor. Birer getiren 10 öğrenci ve ikişer getiren 12 öğrenci, 10 + 12 = 22 öğrencidir. Hiç getirmeyen 8 kişi bu gruba katılmaz; 34 ise öğrenci değil fidan sayısıdır.", "11.8"),
      {
        ...question("Tabloya göre B mağazası hangi aylarda A’dan fazla ürün satmıştır? Üç ayın toplamında hangi mağaza kaç ürün fazla satmıştır?", ["Şubat ve Mart / A 50 ürün fazla", "Şubat ve Mart / B 50 ürün fazla", "Yalnız Mart / A 50 ürün fazla", "Ocak ve Şubat / A 40 ürün fazla"], "Şubat ve Mart / A 50 ürün fazla", "B, Şubat’ta 410 > 380 ve Mart’ta 550 > 500 ile öndedir. A’nın üç aylık toplamı 1.330, B’ninki 1.280 üründür. Toplamda A, 1.330 − 1.280 = 50 ürün fazla satmıştır.", "11.10"),
        image: "images/tests/g4-data-shops.svg",
        imageAlt: "Tabloda A ve B mağazaları için sırasıyla Ocak 450 ve 320, Şubat 380 ve 410, Mart 500 ve 550 ürün yazıyor."
      }
    ]
  };

  for (const [topic, replacements] of Object.entries(groups)) {
    const test = tests.find((item) => item.classLevel === 4 && item.subject === "matematik" && item.topic === topic && item.difficulty === "zor" && item.testNumber === 1);
    if (!test) continue;
    replacements.forEach((replacement, index) => {
      // Keep newly authored visual questions instead of restoring the older text-only variants.
      if (topic === "carpma" && test.questions[index]?.image?.startsWith("images/tests/g4-multiplication-")) return;
      if (topic === "bolme" && test.questions[index]?.image?.startsWith("images/tests/g4-division-")) return;
      if (topic === "toplama" && test.questions[index]?.image?.startsWith("images/tests/g4-addition-")) return;
      test.questions[index] = replacement;
    });
  }
})();
