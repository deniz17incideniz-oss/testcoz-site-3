/* First-grade English Test 1 coverage. New tests; existing Test 1 banks are untouched. */
(function () {
  const R = (question, answer, wrong1, wrong2, explanation) => [question, answer, wrong1, wrong2, explanation];
  const topics = {
    greetings: {
      name: 'Greetings',
      words: [
        ['Hello', 'Merhaba', 'Hoşça kal', 'Teşekkürler'],
        ['Good morning', 'Günaydın', 'İyi geceler', 'Hoşça kal'],
        ['Good afternoon', 'İyi öğleden sonralar', 'Günaydın', 'İyi geceler'],
        ['Good evening', 'İyi akşamlar', 'Günaydın', 'Güle güle'],
        ['Good night', 'İyi geceler', 'İyi günler', 'Merhaba'],
        ['Goodbye', 'Hoşça kal', 'Nasılsın', 'Teşekkürler'],
        ['See you', 'Görüşürüz', 'İyi geceler', 'Günaydın'],
        ['Thank you', 'Teşekkür ederim', 'Özür dilerim', 'Merhaba'],
        ['How are you?', 'Nasılsın?', 'Adın ne?', 'Kaç yaşındasın?'],
        ['I am fine', 'İyiyim', 'Yorgunum', 'Açım'],
      ],
      medium: [
        R('Ali okula geldiğinde arkadaşını selamlıyor. Hangisini söyleyebilir?', 'Hello!', 'Goodbye!', 'Good night!', 'Hello karşılaşırken kullanılır; goodbye ayrılırken, good night yatmadan önce söylenir.'),
        R('Saat 08.00 ve öğretmen sınıfa giriyor. Uygun selam hangisidir?', 'Good morning!', 'Good evening!', 'Good night!', 'Morning sabah demektir; 08.00 sabah saatidir.'),
        R('Ders 15.00’te başladı. Öğretmen öğrencileri nasıl selamlayabilir?', 'Good afternoon!', 'Good morning!', 'Good night!', '15.00 öğleden sonradır; afternoon öğleden sonra anlamına gelir.'),
        R('Saat 19.00’da eve gelen komşunu karşılarken hangisini söylersin?', 'Good evening!', 'Good morning!', 'Goodbye!', 'Evening akşamdır; karşılama için good evening kullanılır.'),
        R('Mert yatmaya hazırlanıyor. Annesine hangi sözü söyler?', 'Good night!', 'Good afternoon!', 'Hello!', 'Good night uyumadan önce söylenen iyi geceler dileğidir.'),
        R('Okuldan ayrılırken öğretmenine hangi sözü söyleyebilirsin?', 'Goodbye!', 'Hello!', 'Good morning!', 'Goodbye vedalaşırken kullanılır; hello karşılaşma selamıdır.'),
        R('Arkadaşın “See you!” dedi. Bu söz hangi anlama gelir?', 'Görüşürüz!', 'Açım!', 'Adım Ali!', 'See you yeniden görüşme dileğidir.'),
        R('Biri sana yardım etti. İngilizce nasıl teşekkür edersin?', 'Thank you!', 'Good night!', 'How old are you?', 'Thank you teşekkür etme ifadesidir.'),
        R('Arkadaşının nasıl olduğunu öğrenmek istiyorsun. Hangi soruyu sorarsın?', 'How are you?', 'What colour is it?', 'How many books?', 'How are you kişinin durumunu sorar; diğerleri renk ve sayı sorar.'),
        R('“How are you?” sorusuna iyi olduğunu belirten yanıt hangisidir?', 'I am fine.', 'I am seven.', 'It is red.', 'Fine iyi demektir; I am fine iyiyim anlamındadır.'),
      ],
      hard: [
        R('Mina arkadaşıyla sabah karşılaştı, akşam ayrıldı. Sabah söylediği söz hangisidir?', 'Good morning!', 'Goodbye!', 'Good night!', 'Sabah karşılaşmasına good morning uyar; goodbye ayrılış sözüdür.'),
        R('“Goodbye, see you tomorrow!” diyen çocuk bugün ne yapıyor?', 'Vedalaşıyor.', 'Adını soruyor.', 'Sayı sayıyor.', 'Goodbye ayrılırken, see you tomorrow yarın görüşürüz derken kullanılır.'),
        R('A: “How are you?” B: “________” Konuşmayı hangi söz tamamlar?', 'I am fine, thank you.', 'It is a pencil.', 'It is blue.', 'Nasılsın sorusuna durum bildiren I am fine yanıtı verilir.'),
        R('Bir çocuk gece yatarken “Good morning” dedi. Hangi söz daha uygundur?', 'Good night', 'Good afternoon', 'Hello', 'Night gece demektir; yatmadan önce good night söylenir.'),
        R('Öğretmen yardım etti, öğrenci “Thank you” dedi. Öğrenci ne yaptı?', 'Teşekkür etti.', 'Vedalaştı.', 'Yaşını söyledi.', 'Thank you teşekkür ederim anlamına gelir.'),
        R('Saat 14.30’da “Good evening” yerine hangi selam daha uygundur?', 'Good afternoon', 'Good night', 'Goodbye', '14.30 öğleden sonradır; evening akşamı anlatır.'),
        R('Arkadaşı “See you!” dediğinde hangi yanıt konuşmaya uygundur?', 'See you!', 'I am a cat.', 'It is a table.', 'Karşılıklı vedalaşmada see you ifadesi yeniden görüşme dileğini iletir.'),
        R('A: “Hello, I am Ada.” B hangi sözle onu karşılayabilir?', 'Hello, Ada!', 'Good night, Ada!', 'Goodbye, Ada!', 'Yeni karşılaşan birine hello söylenir; goodbye ayrılırken kullanılır.'),
        R('“Good evening” ve “Good night” sözlerinden hangisi uyumadan önce söylenir?', 'Good night', 'Good evening', 'Good afternoon', 'Good evening akşam karşılaşmasında; good night uyku öncesinde kullanılır.'),
        R('Ali hem iyi olduğunu söylemek hem teşekkür etmek istiyor. Hangi cümleyi kurar?', 'I am fine, thank you.', 'Goodbye, I am hungry.', 'What is your name?', 'I am fine iyiyim, thank you teşekkür ederim anlamındadır.'),
      ],
    },
    numbers: {
      name: 'Numbers',
      words: [
        ['one', 'bir', 'iki', 'üç'], ['two', 'iki', 'bir', 'dört'],
        ['three', 'üç', 'beş', 'altı'], ['four', 'dört', 'üç', 'yedi'],
        ['five', 'beş', 'altı', 'sekiz'], ['six', 'altı', 'beş', 'dokuz'],
        ['seven', 'yedi', 'sekiz', 'on'], ['eight', 'sekiz', 'altı', 'dokuz'],
        ['nine', 'dokuz', 'yedi', 'on'], ['ten', 'on', 'bir', 'sekiz'],
      ],
      medium: [
        R('Masada 1 kitap var. İngilizce sayı sözü hangisidir?', 'one', 'two', 'three', 'Bir sayısı İngilizcede one diye söylenir.'),
        R('Ece iki kalemini sayıyor. “One, ___” boşluğa ne gelir?', 'two', 'four', 'six', 'One birden sonra two iki gelir.'),
        R('Üç elma gören çocuk hangi İngilizce sayıyı söyler?', 'three', 'five', 'seven', 'Üç sayısının İngilizcesi three sözcüğüdür.'),
        R('Dört sandalye için doğru İngilizce sayı hangisidir?', 'four', 'two', 'eight', 'Four dört anlamındadır; iki two, sekiz eight olur.'),
        R('Bir elde beş parmak vardır. Beşin İngilizcesi hangisidir?', 'five', 'four', 'six', 'Five sözcüğü beş sayısını anlatır.'),
        R('“Four, five, ___” dizisinde sıradaki sayı hangisidir?', 'six', 'two', 'ten', 'Dört ve beşten sonra altı gelir; altının İngilizcesi six’tir.'),
        R('Yedi yıldız için doğru sayı sözü hangisidir?', 'seven', 'six', 'nine', 'Seven yedi demektir; six altı, nine dokuzdur.'),
        R('Sekiz oyuncak sayan çocuk hangisini söyler?', 'eight', 'seven', 'ten', 'Sekizin İngilizce adı eight’tir.'),
        R('“Seven, eight, ___” sayma dizisini tamamla.', 'nine', 'six', 'ten', 'Sekizden sonra dokuz gelir; nine dokuz demektir.'),
        R('İki eldeki toplam parmak sayısı için hangi İngilizce sayı kullanılır?', 'ten', 'five', 'eight', 'İki elde 5 + 5 = 10 parmak vardır; ten on demektir.'),
      ],
      hard: [
        R('Ada’nın iki, Efe’nin üç çıkartması var. Birlikte kaç çıkartma: İngilizcesi nedir?', 'five', 'four', 'six', '2 + 3 = 5; beşin İngilizcesi five’dır.'),
        R('Bir kutuda yedi kalem vardı, biri alındı. Kalan sayının İngilizcesi hangisidir?', 'six', 'seven', 'eight', '7 − 1 = 6; altı İngilizcede six’tir.'),
        R('Birden başlayıp üçe kadar sayarken ikinci sözcük hangisidir?', 'two', 'three', 'four', 'One, two, three dizisinde ikinci sözcük two’dur.'),
        R('Dört kırmızı ve dört mavi top vardır. Toplamın İngilizcesi hangisidir?', 'eight', 'seven', 'nine', '4 + 4 = 8; sekiz İngilizcede eight’tir.'),
        R('On boncuktan bir boncuk ayrıldı. Kalan miktar hangi İngilizce sayıdır?', 'nine', 'eight', 'ten', '10 − 1 = 9; dokuzun İngilizcesi nine’dır.'),
        R('Mert “three” diyor. Bir sonraki sayıyı İngilizce nasıl söyler?', 'four', 'two', 'five', 'Three üçtür; sonraki sayı dört, İngilizcesi four’dur.'),
        R('Bir elde beş, öteki elde iki parmak açık. Toplam hangi İngilizce sayıdır?', 'seven', 'six', 'eight', '5 + 2 = 7; seven yedi demektir.'),
        R('Altı kuşun ikisi uçtu. Kalan kuş sayısının İngilizcesi hangisidir?', 'four', 'three', 'five', '6 − 2 = 4; four dört anlamına gelir.'),
        R('“Eight” sayısından iki eksik olan sayı İngilizcede hangisidir?', 'six', 'five', 'seven', 'Eight sekizdir; 8 − 2 = 6, İngilizcesi six’tir.'),
        R('“One, three, five, ___” ikişer artan diziyi tamamla.', 'seven', 'six', 'eight', '1, 3, 5 dizisi ikişer artar; sonraki 7, İngilizcesi seven’dır.'),
      ],
    },
    colours: {
      name: 'Colours',
      words: [
        ['red', 'kırmızı', 'mavi', 'sarı'], ['blue', 'mavi', 'yeşil', 'beyaz'],
        ['yellow', 'sarı', 'turuncu', 'mor'], ['green', 'yeşil', 'kırmızı', 'siyah'],
        ['orange', 'turuncu', 'sarı', 'pembe'], ['purple', 'mor', 'mavi', 'kahverengi'],
        ['pink', 'pembe', 'mor', 'beyaz'], ['black', 'siyah', 'beyaz', 'gri'],
        ['white', 'beyaz', 'siyah', 'yeşil'], ['brown', 'kahverengi', 'turuncu', 'kırmızı'],
      ],
      medium: [
        R('Kırmızı kalemi isteyen Ada hangi İngilizce rengi söyler?', 'red', 'blue', 'green', 'Red kırmızı demektir; blue mavi, green yeşildir.'),
        R('Açık bir günde gökyüzünün mavi rengini hangi sözcük anlatır?', 'blue', 'black', 'pink', 'Blue mavi anlamına gelir.'),
        R('Sarı boyayı isteyen çocuk hangi sözcüğü kullanır?', 'yellow', 'purple', 'white', 'Yellow sarıdır; purple mor, white beyazdır.'),
        R('Yeşil yaprağı anlatmak için hangi İngilizce renk kullanılır?', 'green', 'red', 'orange', 'Green yeşil demektir.'),
        R('Bir portakalın turuncu rengini anlatan sözcük hangisidir?', 'orange', 'blue', 'black', 'Orange hem portakal hem turuncu sözcüğü olabilir.'),
        R('Mor bir uçurtmayı anlatmak için hangi sözcüğü seçersin?', 'purple', 'yellow', 'brown', 'Purple mor, yellow sarı, brown kahverengidir.'),
        R('Pembe kurdeleyi anlatan renk sözcüğü hangisidir?', 'pink', 'green', 'white', 'Pink pembe renk demektir.'),
        R('Siyah bir çantayı anlatmak için hangi sözcük gerekir?', 'black', 'white', 'blue', 'Black siyah; white beyaz demektir.'),
        R('Beyaz kâğıdı anlatan sözcük hangisidir?', 'white', 'brown', 'purple', 'White beyaz anlamına gelir.'),
        R('Kahverengi bir masa için hangi renk sözcüğü kullanılır?', 'brown', 'pink', 'green', 'Brown kahverengidir; diğer renkler masanın verilen rengi değildir.'),
      ],
      hard: [
        R('Ece “red pencil” dedi. Kalemin rengi hangisidir?', 'Kırmızı', 'Mavi', 'Yeşil', 'Red kırmızı, pencil kalem demektir; ifade kırmızı kalemi anlatır.'),
        R('“Blue bag” ifadesindeki çanta hangi renktedir?', 'Mavi', 'Siyah', 'Pembe', 'Blue mavi, bag çantadır; çanta mavi renktedir.'),
        R('“The sun is yellow.” cümlesindeki renk sözcüğü hangisidir?', 'yellow', 'sun', 'the', 'Yellow sarı demektir; sun güneşin adıdır.'),
        R('“Green leaves” sözünü duyan çocuk hangi yaprakları seçer?', 'Yeşil yaprakları', 'Kırmızı yaprakları', 'Beyaz yaprakları', 'Green yeşil, leaves yapraklar demektir.'),
        R('Turuncu top için uygun İngilizce ifade hangisidir?', 'orange ball', 'purple ball', 'blue ball', 'Orange turuncu, ball top demektir.'),
        R('“Purple flower” ifadesinde çiçeğin rengi nedir?', 'Mor', 'Sarı', 'Kahverengi', 'Purple mor; flower çiçek anlamına gelir.'),
        R('Pembe bir kalem kutusu için hangi renk sözcüğü gerekir?', 'pink', 'black', 'green', 'Pink pembe demektir; black ve green farklı renklerdir.'),
        R('“Black cat” sözündeki kedi hangi renktedir?', 'Siyah', 'Beyaz', 'Turuncu', 'Black siyah, cat kedi demektir.'),
        R('Biri “white paper” istedi. Hangi kâğıt verilir?', 'Beyaz kâğıt', 'Siyah kâğıt', 'Mor kâğıt', 'White beyaz, paper kâğıttır.'),
        R('“Brown table” ifadesinde kahverengi olan nedir?', 'Masa', 'Çanta', 'Kapı', 'Brown kahverengi, table masa demektir; nitelenen eşya masadır.'),
      ],
    },
    classroom: {
      name: 'Classroom',
      words: [
        ['book', 'kitap', 'kalem', 'tahta'], ['pencil', 'kurşun kalem', 'kitap', 'cetvel'],
        ['eraser', 'silgi', 'çanta', 'defter'], ['ruler', 'cetvel', 'silgi', 'masa'],
        ['bag', 'çanta', 'tahta', 'kapı'], ['desk', 'sıra', 'pencere', 'silgi'],
        ['board', 'tahta', 'masa', 'kalem'], ['notebook', 'defter', 'cetvel', 'çanta'],
        ['teacher', 'öğretmen', 'öğrenci', 'doktor'], ['student', 'öğrenci', 'öğretmen', 'şoför'],
      ],
      medium: [
        R('Öğretmen “Open your book.” dedi. Hangi eşyayı açmalısın?', 'Kitabı', 'Kalemi', 'Cetveli', 'Book kitap demektir; open your book kitabını aç anlamındadır.'),
        R('“Write with a pencil.” yönergesinde hangi eşya kullanılır?', 'Kurşun kalem', 'Silgi', 'Çanta', 'Pencil kurşun kalemdir; yazma işi onunla yapılır.'),
        R('Yanlış yazdığın harfi silmek için hangi sınıf eşyası gerekir?', 'eraser', 'bag', 'board', 'Eraser silgi demektir ve yazıyı silmeye yarar.'),
        R('Bir çizgiyi ölçmek için hangi İngilizce eşya adını seçersin?', 'ruler', 'book', 'desk', 'Ruler cetveldir; uzunluk ölçmek ve düz çizgi çizmek için kullanılır.'),
        R('Kitaplarını taşımak için kullanılan çantanın İngilizcesi hangisidir?', 'bag', 'board', 'ruler', 'Bag çanta demektir.'),
        R('Sınıfta üzerine defter koyduğun sıranın İngilizcesi hangisidir?', 'desk', 'eraser', 'teacher', 'Desk okul sırasını veya çalışma masasını anlatır.'),
        R('Öğretmen sınıfın önündeki tahtaya yazıyor. Tahta hangi sözcüktür?', 'board', 'bag', 'pencil', 'Board sınıf tahtasıdır.'),
        R('Ders notlarını yazdığın defterin İngilizcesi hangisidir?', 'notebook', 'ruler', 'desk', 'Notebook defter anlamına gelir.'),
        R('“Teacher” sınıfta kimi anlatır?', 'Öğretmeni', 'Öğrenciyi', 'Doktoru', 'Teacher öğretmen demektir.'),
        R('“Student” sözcüğü sınıfta kimi anlatır?', 'Öğrenciyi', 'Öğretmeni', 'Müdürü', 'Student öğrenci anlamına gelir.'),
      ],
      hard: [
        R('Öğretmen “Close your book.” dediğinde ne yaparsın?', 'Kitabımı kapatırım.', 'Kitabımı açarım.', 'Kalemimi kırarım.', 'Close kapatmak, book kitap demektir.'),
        R('“Take out your pencil.” yönergesi hangi eşyayı çantadan çıkarmanı ister?', 'Kurşun kalemi', 'Kitabı', 'Cetveli', 'Pencil kurşun kalemdir; take out dışarı çıkar anlamına gelir.'),
        R('Bir arkadaşın “I need an eraser.” diyor. Ona ne verirsin?', 'Silgi', 'Defter', 'Tahta', 'Eraser silgi demektir; ihtiyaç duyduğu eşya silgidir.'),
        R('“Use a ruler to draw a line.” cümlesindeki ölçme ve çizme aracı hangisidir?', 'Cetvel', 'Çanta', 'Kitap', 'Ruler cetveldir; düz çizgi çizmede kullanılır.'),
        R('“Put the book in your bag.” yönergesinde kitap nereye konur?', 'Çantaya', 'Tahtaya', 'Pencereye', 'In your bag çantanın içine demektir.'),
        R('“The notebook is on the desk.” cümlesinde defter nerededir?', 'Sıranın üstünde', 'Sıranın altında', 'Çantanın içinde', 'On the desk sıranın üzerinde anlamına gelir.'),
        R('Öğretmen “Look at the board.” diyor. Nereye bakarsın?', 'Tahtaya', 'Kapıya', 'Deftere', 'Look at bak, board tahta demektir.'),
        R('“My notebook is in my bag.” cümlesinde çantadaki eşya nedir?', 'Defter', 'Cetvel', 'Silgi', 'Notebook defterdir; cümle onun çantada olduğunu söyler.'),
        R('“The teacher writes on the board.” cümlesinde yazan kişi kimdir?', 'Öğretmen', 'Öğrenci', 'Doktor', 'Teacher öğretmen; writes yazıyor demektir.'),
        R('“The student reads a book.” cümlesinde okuyan kişi kimdir?', 'Öğrenci', 'Öğretmen', 'Şoför', 'Student öğrenci; reads okur anlamına gelir.'),
      ],
    },
    family: {
      name: 'Family',
      words: [
        ['mother', 'anne', 'baba', 'kardeş'], ['father', 'baba', 'anne', 'dede'],
        ['sister', 'kız kardeş', 'erkek kardeş', 'teyze'], ['brother', 'erkek kardeş', 'kız kardeş', 'amca'],
        ['grandmother', 'büyükanne', 'büyükbaba', 'öğretmen'], ['grandfather', 'büyükbaba', 'büyükanne', 'doktor'],
        ['baby', 'bebek', 'anne', 'amca'], ['family', 'aile', 'sınıf', 'okul'],
        ['son', 'erkek evlat', 'kız evlat', 'büyükbaba'], ['daughter', 'kız evlat', 'erkek evlat', 'anne'],
      ],
      medium: [
        R('Bir çocuk annesini tanıtıyor. Hangi sözcüğü kullanır?', 'mother', 'father', 'brother', 'Mother anne demektir.'),
        R('“My father is reading.” cümlesinde okuyan kimdir?', 'Babam', 'Annem', 'Kız kardeşim', 'Father baba; reading okuyor demektir.'),
        R('Bir kız kardeşi anlatmak için hangi İngilizce sözcük kullanılır?', 'sister', 'brother', 'father', 'Sister kız kardeş demektir.'),
        R('“This is my brother.” cümlesinde tanıtılan kişi kimdir?', 'Erkek kardeşim', 'Büyükannem', 'Kız kardeşim', 'Brother erkek kardeş anlamındadır.'),
        R('Annenin annesi için hangi İngilizce aile sözcüğü kullanılır?', 'grandmother', 'grandfather', 'sister', 'Grandmother büyükanne demektir.'),
        R('Bir çocuk dedesine sesleniyor. Hangi sözcük uygundur?', 'grandfather', 'grandmother', 'daughter', 'Grandfather büyükbaba veya dede anlamındadır.'),
        R('“The baby is sleeping.” cümlesinde uyuyan kimdir?', 'Bebek', 'Öğretmen', 'Dede', 'Baby bebek, sleeping uyuyor demektir.'),
        R('Anne, baba ve çocukları birlikte anlatan sözcük hangisidir?', 'family', 'classroom', 'garden', 'Family aileyi anlatır; classroom sınıftır.'),
        R('Bir anne erkek çocuğundan söz ediyor. Hangi İngilizce aile sözcüğü gerekir?', 'son', 'daughter', 'mother', 'Son erkek evlat, daughter kız evlat demektir.'),
        R('Bir baba kız çocuğundan söz ediyor. Hangi İngilizce aile sözcüğü gerekir?', 'daughter', 'son', 'father', 'Daughter kız evlat anlamına gelir.'),
      ],
      hard: [
        R('“My mother has a son. He is my brother.” cümlesinde “he” kimdir?', 'Erkek kardeş', 'Büyükanne', 'Kız kardeş', 'Brother erkek kardeştir; he erkek için kullanılan zamirdir.'),
        R('Ece “This is my father.” dedi. Kimi tanıtıyor?', 'Babasını', 'Annesini', 'Dedesini', 'Father baba demektir.'),
        R('“My sister and I play together.” cümlesinde Ece kiminle oynuyor?', 'Kız kardeşiyle', 'Öğretmeniyle', 'Büyükbabasıyla', 'Sister kız kardeş, together birlikte demektir.'),
        R('“My brother is younger than me.” ifadesinde küçük olan kimdir?', 'Erkek kardeş', 'Konuşan çocuk', 'Baba', 'Younger than me benden daha küçük demektir; karşılaştırılan kişi brother’dır.'),
        R('“My mother’s mother” ailede kimi anlatır?', 'Büyükanneyi', 'Babayı', 'Erkek kardeşi', 'Annenin annesi büyükanne, yani grandmother’dır.'),
        R('“My father’s father” ifadesindeki kişi kimdir?', 'Büyükbaba', 'Kız kardeş', 'Anne', 'Babanın babası dede veya büyükbabadır; İngilizcesi grandfather’dır.'),
        R('“The baby is my little sister.” diyen çocuğun küçük kardeşi kimdir?', 'Bebek', 'Büyükanne', 'Baba', 'Baby bebek; little sister küçük kız kardeş anlamındadır.'),
        R('“This is my family photo.” diyen çocuk fotoğrafta kimleri gösteriyor?', 'Ailesini', 'Sınıfını', 'Takımını', 'Family photo aile fotoğrafıdır.'),
        R('“My parents have a son and a daughter.” cümlesindeki çocuklar kimlerdir?', 'Bir erkek ve bir kız evlat', 'İki büyükbaba', 'İki öğretmen', 'Son erkek, daughter kız evlat demektir.'),
        R('“My sister is my mother’s daughter.” ifadesinde daughter kimdir?', 'Kız kardeş', 'Baba', 'Dede', 'Mother’s daughter annenin kız evladıdır; konuşanın kız kardeşi olabilir.'),
      ],
    },
    animals: {
      name: 'Animals',
      words: [
        ['cat', 'kedi', 'köpek', 'kuş'], ['dog', 'köpek', 'kedi', 'balık'],
        ['bird', 'kuş', 'inek', 'at'], ['fish', 'balık', 'kuş', 'tavşan'],
        ['cow', 'inek', 'aslan', 'kurbağa'], ['horse', 'at', 'köpek', 'kedi'],
        ['rabbit', 'tavşan', 'inek', 'aslan'], ['frog', 'kurbağa', 'at', 'kuş'],
        ['lion', 'aslan', 'balık', 'ördek'], ['duck', 'ördek', 'kedi', 'kurbağa'],
      ],
      medium: [
        R('“Meow!” sesiyle anlatılan hayvanın İngilizcesi hangisidir?', 'cat', 'dog', 'cow', 'Meow kedinin sesidir; cat kedi demektir.'),
        R('Havlayan köpeği anlatan sözcük hangisidir?', 'dog', 'fish', 'bird', 'Dog köpek demektir; fish balık, bird kuştur.'),
        R('Kanatlarıyla uçabilen kuşun İngilizcesi hangisidir?', 'bird', 'cow', 'horse', 'Bird kuş demektir.'),
        R('Suda yüzüp solungaçlarıyla nefes alan hayvan hangisidir?', 'fish', 'cat', 'rabbit', 'Fish balık demektir; suda solungaçlarıyla yaşar.'),
        R('İnek için hangi İngilizce hayvan adı kullanılır?', 'cow', 'lion', 'frog', 'Cow inek demektir.'),
        R('Atı anlatan İngilizce sözcük hangisidir?', 'horse', 'duck', 'dog', 'Horse at anlamına gelir.'),
        R('Uzun kulaklı tavşan için hangi sözcük uygundur?', 'rabbit', 'lion', 'fish', 'Rabbit tavşan demektir.'),
        R('Kurbağayı anlatan sözcük hangisidir?', 'frog', 'horse', 'cow', 'Frog kurbağa anlamındadır.'),
        R('Aslanın İngilizce adı hangisidir?', 'lion', 'duck', 'cat', 'Lion aslan demektir.'),
        R('Suda yüzebilen gagalı ördeğin İngilizcesi hangisidir?', 'duck', 'cat', 'frog', 'Duck ördek demektir.'),
      ],
      hard: [
        R('“The cat is under the table.” cümlesinde masanın altında hangi hayvan vardır?', 'Kedi', 'Köpek', 'Kuş', 'Cat kedi, under the table masanın altında demektir.'),
        R('“My dog runs in the garden.” cümlesinde bahçede koşan hangisidir?', 'Köpek', 'Balık', 'Ördek', 'Dog köpek, runs koşar demektir.'),
        R('“The bird is in the tree.” cümlesinde ağaçtaki canlı hangisidir?', 'Kuş', 'İnek', 'At', 'Bird kuş, in the tree ağaçta demektir.'),
        R('“I can see three fish.” cümlesinde çocuk hangi hayvanı görüyor?', 'Balık', 'Tavşan', 'Kedi', 'Fish balık demektir; three üç sayısını belirtir.'),
        R('“The cow is eating grass.” cümlesinde ot yiyen hangisidir?', 'İnek', 'Aslan', 'Kurbağa', 'Cow inek, grass ot demektir.'),
        R('“A horse can run.” ifadesindeki hayvan hangisidir?', 'At', 'Ördek', 'Balık', 'Horse at, run koşmak anlamına gelir.'),
        R('“The rabbit has long ears.” cümlesinde uzun kulaklı hayvan hangisidir?', 'Tavşan', 'İnek', 'Aslan', 'Rabbit tavşan, ears kulaklar demektir.'),
        R('“A frog can jump.” cümlesindeki hareketi yapan hayvan hangisidir?', 'Kurbağa', 'At', 'Kuş', 'Frog kurbağa, jump zıplamak demektir.'),
        R('“The lion is resting.” cümlesinde dinlenen hayvan hangisidir?', 'Aslan', 'Balık', 'Ördek', 'Lion aslan, resting dinleniyor demektir.'),
        R('“The duck is swimming.” cümlesindeki hayvan hangisidir?', 'Ördek', 'Kedi', 'Tavşan', 'Duck ördek, swimming yüzüyor demektir.'),
      ],
    },
  };

  const tests=[];
  for(const [topic,t] of Object.entries(topics))for(const [level,rows] of Object.entries({
    kolay:t.words.map(([english,turkish,wrong1,wrong2])=>R(`“${english}” sözcüğü Türkçede ne demektir?`,turkish,wrong1,wrong2,`“${english}” sözcüğü “${turkish}” demektir.`)),
    orta:t.medium,zor:t.hard,
  })){
    if(rows.length!==10)throw new Error(`Ten questions required: ${topic}/${level}`);
    const slug=`1-sinif-ingilizce-${topic}-${level}-test-1`;
    const questions=rows.map(([question,answer,wrong1,wrong2,explanation],i)=>{
      const choices=[answer,wrong1,wrong2],shift=i%3;
      if(new Set(choices).size!==3)throw new Error(`Repeated choice: ${slug}/${i}`);
      return {id:`g1-en-${topic}-${level}-${i+1}`,question,choices:[...choices.slice(3-shift),...choices.slice(0,3-shift)],correctAnswer:shift,explanation,image:null};
    });
    tests.push({classLevel:1,subject:'ingilizce',subjectName:'İngilizce',topic,topicName:t.name,difficulty:level,testNumber:1,slug,pageUrl:`tests/${slug}.html`,questions});
  }
  window.TESTCOZ_TESTS=(window.TESTCOZ_TESTS||[]).concat(tests);
})();

// Reviewed items keyed by stable test slug and one-based question number.
(function () {
  const revisions = {
    "1-sinif-ingilizce-numbers-kolay-test-1": {
      1: {"question":"“one sun” sözünde “one” ne anlama gelir?","explanation":"“one sun” ifadesi “bir güneş” demektir. Burada “one” sözcüğünün anlamı “bir” olur."},
      2: {"question":"“two eyes” sözünde “two” ne anlama gelir?","explanation":"“two eyes” ifadesi “iki göz” demektir. Burada “two” sözcüğünün anlamı “iki” olur."},
      3: {"question":"“three pens” sözünde “three” ne anlama gelir?","explanation":"“three pens” ifadesi “üç kalem” demektir. Burada “three” sözcüğünün anlamı “üç” olur."},
      4: {"question":"“four bags” sözünde “four” ne anlama gelir?","explanation":"“four bags” ifadesi “dört çanta” demektir. Burada “four” sözcüğünün anlamı “dört” olur."},
      5: {"question":"“five stars” sözünde “five” ne anlama gelir?","explanation":"“five stars” ifadesi “beş yıldız” demektir. Burada “five” sözcüğünün anlamı “beş” olur."},
      6: {"question":"“six books” sözünde “six” ne anlama gelir?","explanation":"“six books” ifadesi “altı kitap” demektir. Burada “six” sözcüğünün anlamı “altı” olur."},
      7: {"question":"“seven birds” sözünde “seven” ne anlama gelir?","explanation":"“seven birds” ifadesi “yedi kuş” demektir. Burada “seven” sözcüğünün anlamı “yedi” olur."},
      8: {"question":"“eight cats” sözünde “eight” ne anlama gelir?","explanation":"“eight cats” ifadesi “sekiz kedi” demektir. Burada “eight” sözcüğünün anlamı “sekiz” olur."},
      9: {"question":"“nine balls” sözünde “nine” ne anlama gelir?","explanation":"“nine balls” ifadesi “dokuz top” demektir. Burada “nine” sözcüğünün anlamı “dokuz” olur."},
      10: {"question":"“ten cars” sözünde “ten” ne anlama gelir?","explanation":"“ten cars” ifadesi “on araba” demektir. Burada “ten” sözcüğünün anlamı “on” olur."},
    },
    "1-sinif-ingilizce-colours-kolay-test-1": {
      1: {"question":"“a red apple” sözünde “red” ne anlama gelir?","explanation":"“a red apple” ifadesi “kırmızı elma” demektir. Burada “red” sözcüğünün anlamı “kırmızı” olur."},
      2: {"question":"“a blue bag” sözünde “blue” ne anlama gelir?","explanation":"“a blue bag” ifadesi “mavi çanta” demektir. Burada “blue” sözcüğünün anlamı “mavi” olur."},
      3: {"question":"“a yellow sun” sözünde “yellow” ne anlama gelir?","explanation":"“a yellow sun” ifadesi “sarı güneş” demektir. Burada “yellow” sözcüğünün anlamı “sarı” olur."},
      4: {"question":"“a green leaf” sözünde “green” ne anlama gelir?","explanation":"“a green leaf” ifadesi “yeşil yaprak” demektir. Burada “green” sözcüğünün anlamı “yeşil” olur."},
      6: {"question":"“a purple hat” sözünde “purple” ne anlama gelir?","explanation":"“a purple hat” ifadesi “mor şapka” demektir. Burada “purple” sözcüğünün anlamı “mor” olur."},
      7: {"question":"“a pink rose” sözünde “pink” ne anlama gelir?","explanation":"“a pink rose” ifadesi “pembe gül” demektir. Burada “pink” sözcüğünün anlamı “pembe” olur."},
      8: {"question":"“a black cat” sözünde “black” ne anlama gelir?","explanation":"“a black cat” ifadesi “siyah kedi” demektir. Burada “black” sözcüğünün anlamı “siyah” olur."},
      9: {"question":"“a white cloud” sözünde “white” ne anlama gelir?","explanation":"“a white cloud” ifadesi “beyaz bulut” demektir. Burada “white” sözcüğünün anlamı “beyaz” olur."},
    },
    "1-sinif-ingilizce-classroom-kolay-test-1": {
      1: {"question":"“my book” sözünde “book” ne anlama gelir?","explanation":"“my book” ifadesi “kitabım” demektir. Burada “book” sözcüğünün anlamı “kitap” olur."},
      3: {"question":"“an eraser” sözünde “eraser” ne anlama gelir?","explanation":"“an eraser” ifadesi “bir silgi” demektir. Burada “eraser” sözcüğünün anlamı “silgi” olur."},
      4: {"question":"“a long ruler” sözünde “ruler” ne anlama gelir?","explanation":"“a long ruler” ifadesi “uzun bir cetvel” demektir. Burada “ruler” sözcüğünün anlamı “cetvel” olur."},
      5: {"question":"“a school bag” sözünde “bag” ne anlama gelir?","explanation":"“a school bag” ifadesi “okul çantası” demektir. Burada “bag” sözcüğünün anlamı “çanta” olur."},
      6: {"question":"“my desk” sözünde “desk” ne anlama gelir?","explanation":"“my desk” ifadesi “sıram” demektir. Burada “desk” sözcüğünün anlamı “sıra” olur."},
      7: {"question":"“a clean board” sözünde “board” ne anlama gelir?","explanation":"“a clean board” ifadesi “temiz bir tahta” demektir. Burada “board” sözcüğünün anlamı “tahta” olur."},
    },
    "1-sinif-ingilizce-family-kolay-test-1": {
      1: {"question":"“my mother” sözünde “mother” ne anlama gelir?","explanation":"“my mother” ifadesi “annem” demektir. Burada “mother” sözcüğünün anlamı “anne” olur."},
      2: {"question":"“my father” sözünde “father” ne anlama gelir?","explanation":"“my father” ifadesi “babam” demektir. Burada “father” sözcüğünün anlamı “baba” olur."},
      7: {"question":"“a baby” sözünde “baby” ne anlama gelir?","explanation":"“a baby” ifadesi “bir bebek” demektir. Burada “baby” sözcüğünün anlamı “bebek” olur."},
      8: {"question":"“my family” sözünde “family” ne anlama gelir?","explanation":"“my family” ifadesi “ailem” demektir. Burada “family” sözcüğünün anlamı “aile” olur."},
    },
    "1-sinif-ingilizce-animals-kolay-test-1": {
      1: {"question":"“a cat” sözünde “cat” ne anlama gelir?","explanation":"“a cat” ifadesi “bir kedi” demektir. Burada “cat” sözcüğünün anlamı “kedi” olur."},
      2: {"question":"“a dog” sözünde “dog” ne anlama gelir?","explanation":"“a dog” ifadesi “bir köpek” demektir. Burada “dog” sözcüğünün anlamı “köpek” olur."},
      3: {"question":"“a bird” sözünde “bird” ne anlama gelir?","explanation":"“a bird” ifadesi “bir kuş” demektir. Burada “bird” sözcüğünün anlamı “kuş” olur."},
      4: {"question":"“a fish” sözünde “fish” ne anlama gelir?","explanation":"“a fish” ifadesi “bir balık” demektir. Burada “fish” sözcüğünün anlamı “balık” olur."},
      5: {"question":"“a cow” sözünde “cow” ne anlama gelir?","explanation":"“a cow” ifadesi “bir inek” demektir. Burada “cow” sözcüğünün anlamı “inek” olur."},
      6: {"question":"“a horse” sözünde “horse” ne anlama gelir?","explanation":"“a horse” ifadesi “bir at” demektir. Burada “horse” sözcüğünün anlamı “at” olur."},
      8: {"question":"“a frog” sözünde “frog” ne anlama gelir?","explanation":"“a frog” ifadesi “bir kurbağa” demektir. Burada “frog” sözcüğünün anlamı “kurbağa” olur."},
      9: {"question":"“a lion” sözünde “lion” ne anlama gelir?","explanation":"“a lion” ifadesi “bir aslan” demektir. Burada “lion” sözcüğünün anlamı “aslan” olur."},
      10: {"question":"“a duck” sözünde “duck” ne anlama gelir?","explanation":"“a duck” ifadesi “bir ördek” demektir. Burada “duck” sözcüğünün anlamı “ördek” olur."},
    },
    "1-sinif-ingilizce-greetings-orta-test-1": {
      7: {"explanation":"See you yeniden görüşme dileğidir. “See you tomorrow” ifadesini “Yarın görüşürüz” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-numbers-orta-test-1": {
      2: {"explanation":"One birden sonra two iki gelir. “one, two” ifadesini “bir, iki” diye okuyabilirsin."},
      5: {"explanation":"Five sözcüğü beş sayısını anlatır. “five fingers” ifadesini “beş parmak” diye okuyabilirsin."},
      8: {"explanation":"Sekizin İngilizce adı eight’tir. “eight toys” ifadesini “sekiz oyuncak” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-numbers-zor-test-1": {
      7: {"explanation":"5 + 2 = 7, seven yedi demektir. “seven fingers” ifadesini “yedi parmak” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-colours-orta-test-1": {
      2: {"explanation":"Blue mavi anlamına gelir. “blue sky” ifadesini “mavi gökyüzü” diye okuyabilirsin."},
      4: {"explanation":"Green yeşil demektir. “green leaf” ifadesini “yeşil yaprak” diye okuyabilirsin."},
      7: {"explanation":"Pink pembe renk demektir. “pink ribbon” ifadesini “pembe kurdele” diye okuyabilirsin."},
      8: {"explanation":"Black siyah, white beyaz demektir. “black bag” ifadesini “siyah çanta” diye okuyabilirsin."},
      9: {"explanation":"White beyaz anlamına gelir. “white paper” ifadesini “beyaz kâğıt” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-colours-zor-test-1": {
      2: {"explanation":"Blue mavi, bag çantadır, çanta mavi renktedir. “blue bag” ifadesini “mavi çanta” diye okuyabilirsin."},
      5: {"explanation":"Orange turuncu, ball top demektir. “orange ball” ifadesini “turuncu top” diye okuyabilirsin."},
      6: {"explanation":"Purple mor, flower çiçek anlamına gelir. “purple flower” ifadesini “mor çiçek” diye okuyabilirsin."},
      8: {"explanation":"Black siyah, cat kedi demektir. “black cat” ifadesini “siyah kedi” diye okuyabilirsin."},
      9: {"explanation":"White beyaz, paper kâğıttır. “white paper” ifadesini “beyaz kâğıt” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-classroom-orta-test-1": {
      5: {"explanation":"Bag çanta demektir. “my bag” ifadesini “çantam” diye okuyabilirsin."},
      7: {"explanation":"Board sınıf tahtasıdır. “the board” ifadesini “tahta” diye okuyabilirsin."},
      8: {"explanation":"Notebook defter anlamına gelir. “my notebook” ifadesini “defterim” diye okuyabilirsin."},
      9: {"explanation":"Teacher öğretmen demektir. “our teacher” ifadesini “öğretmenimiz” diye okuyabilirsin."},
      10: {"explanation":"Student öğrenci anlamına gelir. “a student” ifadesini “bir öğrenci” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-classroom-zor-test-1": {
      1: {"explanation":"Close kapatmak, book kitap demektir. “Close your book” ifadesini “Kitabını kapat” diye okuyabilirsin."},
      7: {"explanation":"Look at bak, board tahta demektir. “Look at the board” ifadesini “Tahtaya bak” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-family-orta-test-1": {
      1: {"explanation":"Mother anne demektir. “my mother” ifadesini “annem” diye okuyabilirsin."},
      3: {"explanation":"Sister kız kardeş demektir. “my sister” ifadesini “kız kardeşim” diye okuyabilirsin."},
      4: {"explanation":"Brother erkek kardeş anlamındadır. “my brother” ifadesini “erkek kardeşim” diye okuyabilirsin."},
      5: {"explanation":"Grandmother büyükanne demektir. “my grandmother” ifadesini “büyükannem” diye okuyabilirsin."},
      10: {"explanation":"Daughter kız evlat anlamına gelir. “my daughter” ifadesini “kızım” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-family-zor-test-1": {
      2: {"explanation":"Father baba demektir. “my father” ifadesini “babam” diye okuyabilirsin."},
      5: {"explanation":"Annenin annesi büyükanne, yani grandmother’dır. “my mother’s mother” ifadesini “annemin annesi” diye okuyabilirsin."},
      8: {"explanation":"Family photo aile fotoğrafıdır. “family photo” ifadesini “aile fotoğrafı” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-animals-orta-test-1": {
      3: {"explanation":"Bird kuş demektir. “a little bird” ifadesini “küçük bir kuş” diye okuyabilirsin."},
      5: {"explanation":"Cow inek demektir. “a cow” ifadesini “bir inek” diye okuyabilirsin."},
      6: {"explanation":"Horse at anlamına gelir. “a horse” ifadesini “bir at” diye okuyabilirsin."},
      7: {"explanation":"Rabbit tavşan demektir. “a rabbit” ifadesini “bir tavşan” diye okuyabilirsin."},
      8: {"explanation":"Frog kurbağa anlamındadır. “a frog” ifadesini “bir kurbağa” diye okuyabilirsin."},
      9: {"explanation":"Lion aslan demektir. “a lion” ifadesini “bir aslan” diye okuyabilirsin."},
      10: {"explanation":"Duck ördek demektir. “a duck” ifadesini “bir ördek” diye okuyabilirsin."},
    },
    "1-sinif-ingilizce-animals-zor-test-1": {
      2: {"explanation":"Dog köpek, runs koşar demektir. “My dog runs” ifadesini “Köpeğim koşar” diye okuyabilirsin."},
      5: {"explanation":"Cow inek, grass ot demektir. “The cow is eating” ifadesini “İnek yemek yiyor” diye okuyabilirsin."},
      6: {"explanation":"Horse at, run koşmak anlamına gelir. “A horse can run” ifadesini “Bir at koşabilir” diye okuyabilirsin."},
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
