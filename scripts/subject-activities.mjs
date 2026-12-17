// One practical activity for each real grade/subject combination.
const activities = {
  '1-matematik': [
    'Bir avuç nesneyi iki kez say',
    'Masaya yedi kalem koy. Saydığın her kalemi sağa taşı. Sonra kalemleri aralıklı diz ve yeniden say. Kalemler daha uzun bir sıra oluşturdu. Sayı değişti mi?',
    'İki dizilişte de yedi kalem var. Sonuç farklı çıktıysa her kaleme yalnız bir kez dokunarak tekrar say.',
    'İki sıradaki kalemleri bire bir eşleştirin. Çocuğun, yerleri değişse de hiçbir kalemin eklenmediğini ya da çıkarılmadığını açıklamasını bekleyin.'
  ],
  '1-turkce': [
    'Nezaket sözünü bul',
    '“Ece kitabını verdi. Can teşekkür etti.” cümlelerini oku. Kitabı veren kim? Teşekkür eden kim? İki kişiyi ayrı renklerle işaretle.',
    'Can’ın sözünü kendi sesinle söyle. “Teşekkür ederim” sözünden önce hangi olayın gerçekleştiğini anlat.',
    'Karakterlerin rollerini değiştirip sahneyi birlikte canlandırın. Çocuk aynı sözün bu kez neden Ece tarafından söylendiğini açıklayabiliyor mu?'
  ],
  '1-hayat-bilgisi': [
    'Sınıfta söz sırası',
    'Biriniz bir resim anlatsın, diğeriniz dinlesin. Konuşan sözünü bitirdiğinde rolleri değiştirin. Arkadaşının anlattığı bir ayrıntıyı tekrar et.',
    'Dinlerken sözünü kesmediğinde hangi ayrıntıyı daha iyi duyduğunu söyle.',
    'Önce birkaç saniye sessizce bekleme örneği gösterin. Ardından çocuktan konuşmak isteyen bir arkadaşına nasıl sıra vereceğini göstermesini isteyin.'
  ],
  '1-ingilizce': [
    'Renk avına çık',
    'Bir kırmızı, bir mavi nesne seç. “Red” dediğinde kırmızı nesneyi, “blue” dediğinde mavi nesneyi göster. Şimdi nesnelerin yerlerini değiştir.',
    'Sıraya bakmadan aynı renkleri bul. Sonra odada bu renklerde başka iki nesne göster.',
    'Önce rengi siz söyleyin, ardından nesneyi gösterip çocuğun İngilizce adını söylemesini bekleyin. “Red” ve “blue” sözcüklerini farklı sırayla kullanın.'
  ],
  '2-matematik': [
    'Onluk değiş tokuşu',
    'Bir kâğıda 24 çizgi çiz. Her on çizginin etrafına bir halka geçir. İki halka dışında dört çizgi kalır. Altı çizgi daha eklersen ne olur?',
    'Dört çizgiye altı çizgi eklenince bir onluk daha oluşur. Üç tam halka, yani 30 çizgi görmelisin.',
    'Onlukları çocuğunuzun oluşturmasına izin verin. 30 sayısının sonundaki sıfırın neden dışarıda hiç çizgi kalmadığını anlattığını sorun.'
  ],
  '2-turkce': [
    'Bir olayın üç adımı',
    '“Toprak kurumuştu. Deniz saksıyı suladı. Su toprağa karıştı.” cümlelerini ayrı kâğıtlara yazıp karıştır. Olay sırasına göre yeniden diz.',
    'Deniz’in saksıyı neden suladığını anlatan cümleyi göster. “Önce”, “sonra” ve “en son” sözcüklerini kullanarak olayı yeniden anlat.',
    'Sıralama doğruysa ilk cümleyi kapatın. Sulama nedeninin kalan iki cümleden kesin olarak anlaşılıp anlaşılmadığını birlikte düşünün.'
  ],
  '2-hayat-bilgisi': [
    'Birlikte sofra hazırlama',
    'Sofraya peçeteleri koymak, ekmeği getirmek ve masayı silmek için bir görev sırası hazırla. İki kişi aynı anda hangi işleri yapabilir?',
    'Masayı silmeden önce peçeteleri dizdiğini düşün. Hangi işi tekrar yapmak zorunda kalabilirsin?',
    'Çocuğun güvenle yapabileceği bir görev seçin. İşi üstlenen kişi değişirse sıranın da değişmesi gerekip gerekmediğini konuşun.'
  ],
  '2-ingilizce': [
    'Odaları eşleştir',
    'Bir ev resmi çiz. Bir odaya yatak, diğerine masa ve buzdolabı ekle. “Bedroom” ve “kitchen” sözcüklerini ayrı kartlara yazıp uygun odalara koy.',
    '“I sleep in the bedroom.” cümlesini söylerken yatağı göster. Hangi eşya yatak odasını bulmana yardım etti?',
    'Etiketleri ters çevirin ve “Where is the bed?” diye sorun. Önce doğru odayı işaret etmesi, sonra “bedroom” demesi için zaman verin.'
  ],
  '3-matematik': [
    'Aynı sayıyı iki yoldan kur',
    '243 sayısını yüzlük, onluk ve birlik tablosuna yaz. Bir yüzlüğü on onlukla değiştir. Yeni tabloda bir yüzlük ve kaç onluk var?',
    'Bir yüzlük, on dört onluk ve üç birlik yine 243 eder. 100 + 140 + 3 işlemiyle toplamı kontrol et.',
    'Çocuğunuzdan aynı değişimi ters yönde yapmasını isteyin. On dört onluğun kaç tanesini bir yüzlükle değiştirdiğini anlatsın.'
  ],
  '3-turkce': [
    'Gözlem mi, yorum mu?',
    '“Dalın üzerinde üç kuş vardı. Kuşlar çok mutlu görünüyordu.” Bu cümlelerden hangisini yalnızca sayarak doğrulayabilirsin?',
    'Üç kuşun bulunması sayıyla kontrol edilir. Mutlu oldukları düşüncesi ise anlatıcının yorumudur. Sen de bir gözlem ve bir yorum yaz.',
    'Her cümle için “Bunu nereden biliyorsun?” diye sorun. Doğrudan görülen ayrıntı ile bu ayrıntıdan çıkarılan anlamı ayrı ayrı dinleyin.'
  ],
  '3-hayat-bilgisi': [
    'Okuldaki bir soruna çözüm öner',
    'Geri dönüşüm kutusunun etiketi okunmuyor. Sorunu, etkilediği kişileri ve çözüm önerini üç kısa cümleyle anlat.',
    '“Kutunun üzerindeki yazı silinmiş” bir gözlemdir. “Büyük bir etiket hazırlayabiliriz” ise öneridir. Senin cümlelerin bu iki görevi karşılıyor mu?',
    'Öneriyi kiminle paylaşabileceğini sorun. Çocuğunuzdan, etiket yenilendikten sonra çözümün işe yaradığını nasıl anlayacağını açıklamasını isteyin.'
  ],
  '3-ingilizce': [
    'Mahalle krokisi çiz',
    '“The park is next to the school. The bakery is opposite the school.” Okulu ve parkı yolun aynı tarafında yan yana çiz. Fırını yerleştir.',
    '“Opposite” karşısında demektir. Fırın ile okul arasında yol bulunmalı. “Next to” ifadesini parmağınla göster.',
    'İlgili yapıyı adlandırmadan “next to the school” deyin. Çocuğunuzun doğru yapıyı gösterip göstermediğini kontrol edin, ardından rolleri değiştirin.'
  ],
  '3-fen-bilimleri': [
    'Kâğıt köprüyü karşılaştır',
    'İki kitabı biraz aralıklı koy. Araya bir kâğıt uzat. Üzerine birer birer ataş koy. Aynı boyda başka bir kâğıdı yelpaze gibi katlayıp deneyi tekrarla.',
    'Her köprünün taşıdığı ataş sayısını kaydet. Kitapların aralığı veya ataşların türü de değişirse farkın nedenini bulmak zorlaşır.',
    'Deneyden önce tahmini, deneyden sonra gözlemi sorun. Kâğıdın biçimi dışında hangi koşulların iki denemede de aynı kaldığını birlikte listeleyin.'
  ],
  '4-matematik': [
    'Eş büyüklükte iki kesir şeridi',
    'Aynı uzunlukta iki şerit çiz. İlkini dört, ikincisini sekiz eş parçaya böl. İlk şeritte üç, ikincisinde altı parçayı boya. Başlangıçlarını hizala.',
    'Boyalı kısımların bittiği yer aynıdır. Her çeyrek iki sekizde birlik parçaya karşılık geldiğinden 3/4 ile 6/8 eşittir.',
    'Şeritlerden birini daha uzun çizip karşılaştırmayı tekrarlayın. Aynı kesrin farklı büyüklükteki bütünlerde neden farklı uzunluklar gösterebildiğini tartışın.'
  ],
  '4-turkce': [
    'Başlıktan ana düşünceye',
    '“Zeynep her akşam iki sayfa okudu. Bir ayın sonunda iki kitabı bitirmişti.” Metne iki başlık öner. Hangisi düzenli çalışmayı daha iyi anlatıyor?',
    '“İki Kitap” konuyu işaret eder. “Her Gün Biraz” ise düzenli okumanın etkisini öne çıkarır. Seçimini metindeki bir ifadeyle destekle.',
    'Başlığı beğenip beğenmediğinizden önce gerekçeyi dinleyin. “Her akşam” ifadesinin yorumunu nasıl etkilediğini sorun.'
  ],
  '4-hayat-bilgisi': [
    'Atığı kaynağında azalt',
    'Bir gün boyunca kullandığın kâğıtların hangi amaçlarla kullanıldığını yaz. Tek yüzü boş olanları, iki yüzü kullanılanlardan ayır.',
    'Yeni bir kâğıt almadan önce boş yüzlerden birini taslak için kullanmayı dene. Kaç yeni sayfaya ihtiyaç duymadığını hesapla.',
    'Bir kâğıdı yeniden kullanmak ile geri dönüşüme göndermek arasındaki farkı sorun. Ertesi gün uygulanabilecek tek bir alışkanlık belirleyin.'
  ],
  '4-sosyal-bilgiler': [
    'Bütçede öncelik belirle',
    'Bir defter 35 TL, çıkartma 20 TL, kalem 15 TL olsun. 50 TL bütçen var. Defterin bitti, kalemin de yok. Önce hangi ürünleri alırsın?',
    'Defter ve kalem toplam 50 TL tutar. Çıkartmayı da seçersen bütçeyi 20 TL aşarsın. İhtiyaç ile isteği kendi sözlerinle ayır.',
    'Bu kez evde kullanılabilir bir kalem bulunduğunu varsayın. Satın alma kararının yeni bilgiyle nasıl değiştiğini ve kalan parayı konuşun.'
  ],
  '4-fen-bilimleri': [
    'Kuvvetin etkisini gözle',
    'Bir parça oyun hamurunu yuvarla. Hafifçe iterek masanın üzerinde hareket ettir. Sonra avucunla yavaşça bastır. İki hareketin sonucunu karşılaştır.',
    'İtme hamuru hareket ettirebilir. Bastırma ise biçimini değiştirir. Her denemeden önceki ve sonraki durumu çizerek farkı göster.',
    'İlk denemede konum, ikinci denemede biçim değişimine dikkat çekin. Tek bir kuvvetin bazen iki etkiyi birden oluşturup oluşturamayacağını sorun.'
  ],
  '4-ingilizce': [
    'Gününü sıraya koy',
    '“I wake up at seven. I have breakfast at half past seven.” İki etkinliği ayrı kartlara yaz. Her kartın arkasına saati rakamlarla ekle.',
    '“Seven” saat 07.00, “half past seven” sabah 07.30 anlamına gelir. Kahvaltı uyanıştan yarım saat sonra başlar.',
    'Saatleri kapatıp “What time do you have breakfast?” diye sorun. Cevabın bir etkinlik adı yerine zaman bildirmesine dikkat edin.'
  ]
};
export function subjectActivity(level, subject) {
  const activity = activities[level + '-' + subject];
  if (!activity) throw new Error('Missing subject activity ' + level + '/' + subject);
  return activity;
}
