// Editorial learning notes, not official MEB outcome codes. Keys retain existing URLs.
const rows = [
 ['sayilar-ve-nicelikler|sayilar-ve-nicelikler-1|sayilar-ve-nicelikler-2|dogal-sayilar','Sayıların yalnızca adını bilmek yetmez: bir miktarı göstermek, iki grubu karşılaştırmak ve sayıların sırasını açıklamak da gerekir. Nesnelerden sayı doğrusuna geçerken her adımın neyi temsil ettiğini düşün.','Sayma;Sayı karşılaştırma;Sıralama','Birkaç kalemi say, birini ekle ve miktarın nasıl değiştiğini anlat.','Yanlış sayılan grubu nesnelerle yeniden kurun; sonucu söylemeden çocuğun saymasını bekleyin.'],
 ['uzunluk-ve-kutle-olcme','Bir nesnenin uzunluğu ile ağırlığı aynı özelliği anlatmaz. Ölçme sorularında önce hangi özelliğin karşılaştırıldığını, sonra kullanılan aracın o özelliğe uygunluğunu belirle.','Uzunluk karşılaştırma;Kütle karşılaştırma;Ölçme aracı seçme','Kalemin boyu ile çantanın ağırlığını hangi araçlarla karşılaştırabileceğini düşün.','Ölçüm yaparken eş birimler arasında boşluk bırakılmadığını birlikte kontrol edin.'],
 ['paralarimiz','Alışveriş durumlarında fiyatı okumak, paraları bir araya getirmek ve kalan miktarı bulmak farklı adımlardır. Aynı toplamın farklı para gruplarıyla oluşturulabileceğini keşfet.','Para tanıma;Tutar hesaplama;Para üstü','Fiyat ile verilen parayı ayrı ayrı belirle.','Gerçek alışveriş yaptırmak yerine kâğıttan para kartlarıyla küçük bir oyun kurun.'],
 ['toplama-ve-cikarma|islemlerden-cebirsel-dusunmeye','Bir gruba ekleme yapmak, gruptan nesne ayırmak ve iki miktarı karşılaştırmak işlemlerin anlamını görünür kılar. İşlem işaretini seçmeden önce hikâyede neyin değiştiğini anlat.','İşlem seçme;Eksik miktarı bulma;İlişki kurma','Verilenleri küçük bir çizimle göster; artma mı azalma mı olduğunu belirle.','İşlem sonucundan önce seçilen işlemin nedenini sorun.'],
 ['konum-ve-es-nesneler','Bir nesnenin yeri, hangi nesneye göre baktığımıza bağlıdır. Konum ifadelerini eşlik eden görselle birlikte okumak; benzer görünen nesneler arasındaki farkları da yakalamayı sağlar.','Konum belirleme;Eşleştirme;Yön ifadeleri','Önce görseldeki başlangıç nesnesini bul.','Oyuncağı kutunun önüne ve arkasına koyarak çocuğun yerini anlatmasını isteyin.'],
 ['geometrik-sekiller','Üçgen, kare, dikdörtgen ve çemberi yalnız renklerine göre değil; kenar, köşe ve eğri çizgi özelliklerine göre tanı. Şeklin yönü değişse de bu temel özelliklerin korunduğunu fark et.','Temel şekiller;Kenar ve köşe;Şekil sınıflandırma','Şeklin düz ve eğri çizgilerini, ardından köşelerini işaret et.','Renkleri farklı kâğıt şekilleri döndürüp adlarının neden değişmediğini konuşun.'],
 ['nesnelerin-geometrisi-1','Günlük nesnelerin görünen yüzlerinde kare, dikdörtgen, üçgen veya çember bulunabilir. Nesnenin tamamı ile incelediğin düz yüzü ayırarak yüzün biçimini ve sınırlarını açıkla.','Nesne yüzleri;Düz şekiller;Gözlem','Nesnenin tamamına değil sorulan yüzüne odaklan.','Bir kutu, kitap ve tabak seçip görünen yüzlerinin hangi şekle benzediğini karşılaştırın.'],
 ['nesnelerin-geometrisi-2','Bir cismi farklı yönlerden görmek, aynı nesnenin ön, yan ve üst görünüşlerinin değişebileceğini gösterir. Yüzlerin nasıl birleştiğini izleyerek parçalar ile cismin bütünü arasındaki ilişkiyi kur.','Farklı görünüşler;Yüzlerin birleşimi;Uzamsal düşünme','Cismi zihninde çevirirken hangi yüzün öne geleceğini düşün.','Küçük bir kutuyu döndürüp her bakışta görülen yüzleri sırayla adlandırın.'],
 ['veriye-dayali-arastirma|veri','Bir tablo veya grafik, bir araştırmanın sonuçlarını düzenli gösterir. Önce başlığı ve sembollerin anlamını oku; ardından sorunun toplamı mı, farkı mı, en büyük değeri mi istediğine karar ver.','Tablo okuma;Grafik yorumlama;Veri karşılaştırma','Bir simgenin kaç nesneyi temsil ettiğini kontrol et.','Evdeki kitapları türlerine göre sayıp küçük bir tablo oluşturun.'],
 ['toplama','Toplamı bulurken basamakları hizalamak ve eldeyi doğru yere taşımak önemlidir. Bir problemde toplamın neyi temsil ettiğini açıklayabiliyorsan işlemi anlamıyla birlikte kullanıyorsun demektir.','Toplam bulma;Basamak takibi;Tahmin','Toplanacak miktarları aynı birimle yaz.','Sonucu yaklaşık değerle karşılaştırmasını isteyin.'],
 ['cikarma','Çıkarma yalnızca eksilen nesneleri bulmak için kullanılmaz; iki miktar arasındaki farkı da gösterir. Problemde başlangıç, kalan ve ayrılan miktarı ayırt ederek bilinmeyeni bul.','Fark bulma;Eksilen ve kalan ilişkisi;Kontrol','Hangi miktarın bilinmediğini işaretle.','Çıkarma sonucunu toplamayla kontrol etmeyi gösterin.'],
 ['carpma','Eş büyüklükte grupların toplamı çarpma ile kısa yoldan ifade edilir. Grup sayısı ile her gruptaki miktarı karıştırmadan bir model çizmek, işlem basamaklarını anlamayı kolaylaştırır.','Eş gruplar;Çarpım hesaplama;Problem modelleme','Kaç grup olduğunu ve bir grupta kaç nesne bulunduğunu yaz.','Aynı toplamı tekrarlı toplama ile de göstermesini isteyin.'],
 ['bolme','Eşit paylaşma ve belirli büyüklükte gruplar oluşturma, bölmenin iki kullanım yoludur. Bölüm ve kalan sayılarının problemde ne anlama geldiğini yorumlamak, yalnız işlem yapmaktan daha fazlasını gerektirir.','Eşit paylaşma;Gruplama;Kalanı yorumlama','Bölünen miktarı ve grup koşulunu ayrı belirle.','Boncukları eş gruplara ayırın; kalanların neden yeni bir tam grup oluşturmadığını konuşun.'],
 ['kesirler','Bir kesri anlamak için bütünün eş parçalara ayrılması gerekir. Pay ve paydayı okurken kaç parça seçildiği kadar bütünün toplam kaç eş parçadan oluştuğunu da takip et.','Parça bütün ilişkisi;Kesir okuma;Kesir karşılaştırma','Karşılaştırdığın bütünlerin aynı büyüklükte olup olmadığına bak.','Kâğıdı eş parçalara katlayıp seçilen bölümü boyayın.'],
 ['geometrik-cisimler','Cisimlerin yüzleri, ayrıtları ve köşeleri farklı özellikler taşır. Bir kutuyu farklı yönlerden incelemek, düz şekil ile üç boyutlu cisim arasındaki ilişkiyi görmeye yardımcı olur.','Cisim tanıma;Yüz ve ayrıt;Uzamsal düşünme','Nesnenin yalnız görünen yüzünü değil tamamını düşün.','Bir kutuyu döndürerek hangi özelliklerin değişmediğini gözlemleyin.'],
 ['uzunluk-olcme','Uzunluk sorularında sayı kadar birim de önemlidir. Metre ile santimetreyi karşılaştırmadan önce aynı birime dönüştür; ardından ölçülen yolun veya nesnenin boyunu yorumla.','Uzunluk birimleri;Birim dönüşümü;Ölçüm','Sayıların yanındaki birimleri işaretle.','Cetvelde ölçüme sıfır noktasından başlanmasını kontrol edin.'],
 ['cevre-olcme','Çevre, bir şeklin sınırı boyunca alınan toplam yoldur. Şekli oluşturan bütün kenarları hesaba kat; iç bölgenin büyüklüğü ile sınır uzunluğunu birbirine karıştırma.','Kenar uzunlukları;Çevre hesaplama;Şekil okuma','Çevreyi parmağınla bir tur izle.','Bir kitabın çevresini ip ile dolaşıp sonra ipi ölçün.'],
 ['alan-olcme','Alan, bir yüzeyin ne kadar yer kapladığını anlatır. Birim kareleri boşluk bırakmadan ve üst üste bindirmeden saymak, alanı çevreden ayırmana yardım eder.','Birim kare;Yüzey kaplama;Alan karşılaştırma','Şeklin içindeki tam kareleri satır satır say.','Aynı alanın farklı çevrelere sahip olabileceğini kareli kâğıtta deneyin.'],
 ['zaman-olcme','Saat okumak ile geçen süreyi hesaplamak farklı işlemlerdir. Başlangıç ve bitiş zamanını belirle; saat değiştiğinde dakikaların 60 üzerinden ilerlediğini unutma.','Saat okuma;Süre hesabı;Zaman birimleri','Başlangıçtan bir sonraki tam saate kadar kaç dakika olduğunu bul.','Günlük bir etkinliğin başlangıç ve bitişini saat üzerinde gösterin.'],
 ['tartma','Kütle sorularında kilogram ve gram arasındaki ilişkiyi izlemek gerekir. Paketlerin toplamını veya iki ürün arasındaki farkı hesaplamadan önce birimleri eşitle.','Kütle birimleri;Toplam kütle;Birim dönüşümü','Her miktarın birimini ayrı kontrol et.','Paket etiketlerini okuyup tahmin edilen ağırlıklarla karşılaştırın.'],
 ['sivi-olcme','Bir kabın görünüşü, içindeki sıvı miktarını tek başına göstermez. Litre ve mililitre cinsinden verilen miktarları kullanarak dolan, boşalan veya kalan sıvıyı hesapla.','Sıvı ölçme;Kapasite;Litre mililitre ilişkisi','Kabın kapasitesi ile içindeki mevcut miktarı ayırt et.','Ölçülü bir kapla aynı miktarın farklı kaplarda farklı yüksekliklere ulaştığını gösterin.'],
 ['ben-ve-okulum','Okulda ortak alanları kullanmak, söz almak ve yardım istemek birlikte yaşamayı kolaylaştırır. Kısa durumları okurken yalnız kendi ihtiyacını değil arkadaşlarının güvenini ve hakkını da düşün.','Okul kuralları;İletişim;Sorumluluk','Durumdaki çocuğun neye ihtiyaç duyduğunu bul.','Okulda karşılaşılan bir soruna birlikte iki çözüm önerisi geliştirin.'],
 ['sagligim-ve-guvenligim|saglikli-yasam|guvenli-yasam','Günlük alışkanlıklar ve güvenli davranışlar küçük kararlarla şekillenir. Temizlik, beslenme veya yol güvenliğiyle ilgili durumlarda tehlikeyi fark etmek ve güvenilir yetişkinden yardım istemek önemlidir.','Güvenli davranış;Sağlıklı alışkanlık;Yardım isteme','Seçeneğin kendin ve çevrendekiler için güvenli olup olmadığını düşün.','Güvenlik kurallarını korkutucu örneklerle değil günlük kısa senaryolarla konuşun.'],
 ['ailem-ve-toplum|birey-ve-toplum','Ailede ve toplumda herkesin farklı ihtiyaçları ve sorumlulukları vardır. Birlikte karar alma, başkasını dinleme ve görev paylaşma durumlarında saygılı davranışın sonuçlarını incele.','Empati;Görev paylaşımı;Bireysel farklılıklar','Olaydaki kişilerin ihtiyaçlarını birbirinden ayır.','Evdeki küçük bir ortak görevi çocuğun önerileriyle planlayın.'],
 ['yasadigim-yer-ve-ulkem','Yaşadığımız çevreyi tanımak; ortak değerleri, önemli yerleri ve günlük yaşamı bir arada düşünmeyi gerektirir. Yer ve olay bilgilerini karıştırmadan sorudaki ipuçlarıyla ilişkilendir.','Çevreyi tanıma;Ortak değerler;Yer bilgisi','Soruda hangi yer veya olaydan söz edildiğine dikkat et.','Yakın çevrenizdeki bir yeri seçip ne amaçla kullanıldığını konuşun.'],
 ['doga-ve-cevre|insan-ve-cevre','Doğadaki kaynakları kullanma biçimimiz diğer canlıları da etkiler. Atığı azaltma, suyu dikkatli kullanma ve yaşam alanlarını koruma durumlarında davranış ile sonucunu birlikte düşün.','Kaynak kullanımı;Çevreyi koruma;Neden sonuç','Bir davranışın çevrede neyi değiştirdiğini söyle.','Bir gün içinde azaltılabilecek tek bir atık türü seçin.'],
 ['bilim-teknoloji-ve-sanat|bilim-teknoloji-ve-toplum','Bir araç, buluş veya sanat çalışması insanın bir ihtiyacına karşılık verebilir. Teknolojinin yararlarını düşünürken bilinçli kullanım ve günlük yaşama etkisini de değerlendir.','İhtiyaç ve buluş;Bilinçli teknoloji kullanımı;Yaratıcılık','Aracın hangi ihtiyacı karşıladığını belirle.','Bir ev eşyası olmasaydı aynı işin nasıl yapılabileceğini konuşun.'],
 ['bilimsel-kesif-yolculugu','Bilimsel düşünmede merak edilen bir soru, gözlemle araştırılır. Gözlenen bilgi ile tahmini ayırmak ve sonuçları düzenli kaydetmek, bir açıklamayı kanıta dayandırmayı sağlar.','Gözlem;Tahmin;Kanıta dayalı açıklama','Görülen durum ile yorum yapılan durumu ayır.','Güvenli bir günlük gözlemi çizimle kaydedin.'],
 ['canlilar-dunyasina-yolculuk','Canlıları sınıflandırırken yalnız görünüşlerine bakmak yeterli değildir. Bitki ve hayvanların beslenme, büyüme, hareket ve çoğalma özelliklerini karşılaştırarak ortak ve farklı yönlerini belirle.','Canlıları sınıflandırma;Yaşamsal özellikler;Karşılaştırma','Canlının hangi özelliğinin sınıflandırmada kullanıldığını belirle.','İki canlı seçip hareket, beslenme ve büyüme özelliklerini zarar vermeden karşılaştırın.'],
 ['canlilarin-yasam-alanlarina-yolculuk','Bir canlının yaşam alanı; su, besin, barınma ve iklim koşullarıyla ilişkilidir. Ortamdaki bir değişikliğin canlıların yaşamını nasıl etkileyebileceğini neden ve sonuçlarıyla düşün.','Yaşam alanı;Canlı ihtiyaçları;Çevresel değişim','Canlının yaşadığı ortamı ve bu ortamda karşıladığı ihtiyacı eşleştir.','Yakın çevredeki bir yaşam alanını uzaktan gözlemleyip canlıların ihtiyaçlarını konuşun.'],
 ['yer-bilimciler-is-basinda|yer-kabugu-ve-dunyanin-hareketleri','Dünya ile ilgili sorularda yer kabuğunun özellikleri ve hareketlerin sonuçları ayrı düşünülmelidir. Bir olayın hangi süreçle ilişkili olduğunu görsel ve açıklamadaki bilgilerle karşılaştır.','Dünya bilgisi;Gözlem yorumlama;Neden sonuç','Sorunun yer yapısı mı hareket mi anlattığını belirle.','Bir küre üzerinde dönme hareketini gösterirken modelin sınırlarını da açıklayın.'],
 ['maddeyi-taniyalim-karistirip-ayiralim|maddenin-ozellikleri','Maddeleri tanımak için renk, biçim ve hâl gibi gözlenebilir özelliklerden yararlanırız. Karışımları incelerken bileşenlerin özelliklerini ve ayırma yönteminin bu özelliklerle ilişkisini düşün.','Madde özellikleri;Sınıflandırma;Karışımları ayırma','Maddenin hangi özelliğinin kullanıldığını belirle.','Bilinmeyen maddeleri koklama veya tatma yerine güvenli görsel örnekler kullanın.'],
 ['hareketi-kesfediyorum|kuvvetin-etkileri','İtme ve çekme bir nesnenin hareketini veya şeklini değiştirebilir. Önce nesnenin ilk durumunu, sonra uygulanan etkiyi inceleyerek değişimin nedenini açıkla.','İtme çekme;Hareket değişimi;Kuvvetin etkisi','Önce ve sonra durumlarını karşılaştır.','Hafif bir oyuncakla hareket yönünü değiştirmenin etkisini gözlemleyin.'],
 ['yasamimizi-kolaylastiran-elektrik|basit-elektrik-devreleri','Elektrikli araçların çalışması için uygun enerji kaynağı ve bağlantı gerekir. Devre çizimlerinde pil, ampul ve bağlantıların yerini takip ederek kesintisiz yol olup olmadığını incele.','Devre elemanları;Bağlantı okuma;Elektrik güvenliği','Çizimde bağlantı yolunu başlangıçtan sona izle.','Prizlerle deneme yapmayın; yalnız yetişkin gözetiminde güvenli düşük voltajlı eğitim araçları kullanın.'],
 ['topragi-taniyorum-tarimi-kesfediyorum','Toprak, canlıların yaşamı ve besin üretimiyle bağlantılıdır. Bitkinin büyümesini etkileyen koşulları düşünürken su, ışık ve toprağın işlevlerini ayrı değerlendir.','Toprak gözlemi;Bitki ihtiyaçları;Tarım ve yaşam','Bitkinin hangi koşulunun değiştiğini belirle.','Bir bitkinin gelişimini günler içinde çizerek kaydedin.'],
 ['besinlerimiz','Besinleri değerlendirirken çeşitlilik ve vücudun ihtiyaçları birlikte ele alınır. Sorudaki besinin özelliğini veya saklama koşulunu inceleyerek günlük yaşamla ilişki kur.','Besin grupları;Dengeli beslenme;Gıda farkındalığı','Sorunun besinin görevi mi saklanması mı hakkında olduğunu ayırt et.','Paket üzerindeki bilgileri birlikte okuyun; kişisel beslenme sorunlarında sağlık uzmanına başvurun.'],
 ['aydinlatma-ve-ses-teknolojileri','Işık ve ses teknolojileri yaşamı kolaylaştırırken yanlış kullanıldığında çevreyi rahatsız edebilir. Uygun aydınlatma ve ses düzeyini amaç, ortam ve kaynak kullanımıyla birlikte değerlendir.','Işık kaynakları;Ses teknolojileri;Bilinçli kullanım','Aydınlatmanın veya sesin nerede kullanıldığına bak.','Evde gereksiz açık kalan bir ışığı ve kullanım amacını konuşun.'],
 ['kultur-ve-miras','Kültürel miras, geçmişten kalan nesnelerin yanı sıra gelenek ve ortak yaşantıları da içerir. Bir kaynağın ne anlattığını ve geçmişle bugün arasında nasıl bağ kurulduğunu incele.','Kültürel miras;Geçmiş bugün;Kaynak okuma','Verilen örneğin bir nesne mi gelenek mi olduğunu belirle.','Ailede kullanılan eski bir eşyanın hikâyesini birlikte dinleyin.'],
 ['insanlar-yerler-ve-cevreler','Yaşadığımız yerin özellikleri günlük yaşamı etkiler. Harita, yön ve çevre bilgilerini kullanırken sembollerin anlamını ve soruda verilen konumu dikkatle takip et.','Yön bulma;Harita okuma;Çevre ilişkileri','Haritanın işaretlerini ve yönünü önce incele.','Evin yakın çevresinin kişisel adres bilgisi paylaşmadan basit bir krokisini çizin.'],
 ['uretim-dagitim-ve-tuketim','Bir ürünün bize ulaşması üretimden taşımaya ve satışa uzanan adımlar içerir. İhtiyaç ile isteği ayırt etmek, kaynakları bilinçli kullanmanın önemli bir parçasıdır.','Üretim süreci;İhtiyaç ve istek;Bilinçli tüketim','Ürünün yolculuğunda hangi adımın sorulduğunu bul.','Bir ürünün nereden geldiğini ve ambalajının nasıl azaltılabileceğini konuşun.'],
 ['etkin-vatandaslik','Bir toplulukta haklar ve sorumluluklar birlikte düşünülür. Karar alma ve ortak sorun çözme durumlarında herkesin görüşünü dinlemek ve uygun katılım yolunu seçmek önemlidir.','Haklar;Sorumluluklar;Katılım','Kişinin hakkı ile üstlendiği görevi ayrı belirt.','Evde ortak bir konuda herkesin görüşünü alarak karar verin.'],
 ['kuresel-baglantilar','Farklı ülkelerdeki günlük yaşamı tanımak, benzerlikleri ve farklılıkları saygıyla karşılaştırmayı sağlar. Ülkeler arasında kurulan bağları tek bir örnekten genelleme yapmadan değerlendir.','Kültürler arası farkındalık;Karşılaştırma;İletişim','Sorudaki bilginin hangi ülke veya topluluğa ait olduğunu kontrol et.','Farklı yaşam biçimlerini üstünlük sıralaması yapmadan konuşun.'],
 ['okuma-anlama','Bir metindeki açık bilgiyi bulmak ile metinden sonuç çıkarmak farklı okuma adımlarıdır. Cevabını kendi tahminine değil, metindeki sözcük ve olaylara dayandır.','Metinden bilgi bulma;Ana düşünce;Çıkarım','Cevabını destekleyen cümleyi metinde bul.','Çocuğun seçeneği neden işaretlediğini metinden bir cümleyle açıklamasını isteyin.'],
 ['soz-varligi','Bir sözcüğün anlamı kullanıldığı cümleyle netleşir. Anlam ilişkilerini incelerken sözcüğü tek başına ezberlemek yerine cümlede yerine gelebilecek ifadeyi düşün.','Bağlamdan anlam;Anlam ilişkileri;Sözcük seçimi','Sözcüğün geçtiği cümleyi yeniden oku.','Yeni sözcükle çocuğun kendi cümlesini kurmasına zaman tanıyın.'],
 ['cumle-bilgisi','Bir cümle bir düşünceyi anlaşılır biçimde taşır. Sözcüklerin sırası, cümlenin tamamlanması ve anlatılmak istenen durum arasındaki bağı inceleyerek anlamı kontrol et.','Cümle anlamı;Sözcük sırası;Anlatım','Cümleyi sesli okuduğunda hangi düşünceyi anlattığını söyle.','Karışık kelime kartlarıyla farklı anlamlı cümleler kurun.'],
 ['yazim-kurallari','Yazım kuralları okuyanın metni daha kolay anlamasına yardım eder. Büyük harf, özel ad ve sözcüklerin yazılışına bakarken yalnız görünüşe değil kullanım yerine de dikkat et.','Büyük harf;Doğru yazım;Metin kontrolü','Seçenekleri harf harf karşılaştır.','Kısa bir notu birlikte gözden geçirip yalnız bir yazım kuralına odaklanın.'],
 ['noktalama-isaretleri','Noktalama işaretleri cümlenin nerede bittiğini ve nasıl okunacağını gösterir. Aynı sözcüklerin farklı işaretlerle farklı bir anlatım kazanabileceğini sesli okuyarak fark et.','Cümle sonu;Anlama uygun işaret;Okuma durakları','Cümlenin soru mu haber mi bildirdiğini düşün.','Kısa cümleleri farklı tonlarda okuyup uygun işareti birlikte seçin.'],
];
const notes = new Map();
for (const [keys, description, skills, preparationTip, parentTip] of rows) for(const key of keys.split('|')) notes.set(key,{description,skills:skills.split(';'),preparationTip,parentTip});
const english = {
 'greetings':['selamlaşma ve vedalaşma','Selamlaşma sözleri','Karşılaşma ile ayrılma sözlerini, sabah ile akşamı ayır.'],
 'numbers':['birden ona kadar sayılar','Sayı sözcükleri','İngilizce sayı adını önce nesne sayısıyla eşleştir.'],
 'colours':['temel renkler','Renk sözcükleri','Bir nesnenin rengini söylerken adını değil rengini seç.'],
 'classroom':['sınıf eşyaları ve kişiler','Sınıf sözcükleri','Nesneyi veya kişiyi gösteren İngilizce kelimeye dikkat et.'],
 'family':['aile üyeleri','Aile sözcükleri','Mother, father, sister ve brother sözcüklerini kişiyle eşleştir.'],
 'animals':['hayvan adları','Hayvan sözcükleri','Hayvanın sesini veya özelliğini İngilizce adıyla eşleştir.'],
 'school-life':['okul yaşamı','Okul sözcükleri','Okuldaki bir nesneyi gösterip İngilizce adını hatırla.'],
 'classroom-life':['sınıf içi iletişim','Sınıf ifadeleri','Kimin konuştuğunu ve ne istediğini belirle.'],
 'personal-life':['kişisel tanıtım','Kendini tanıtma','Soru kalıbının hangi kişisel bilgiyi istediğine bak.'],
 'family-life':['aile ilişkileri','Aile sözcükleri','Konuşan kişiye göre aile bağının değişebileceğini düşün.'],
 'homes-houses-and-neighbourhoods':['ev ve yakın çevre','Ev ve yer sözcükleri','Nesnenin hangi odada veya yerde olduğunu düşün.'],
 'homes-houses-and-the-neighbourhood':['ev ve mahalle','Konum ifadeleri','Yer bildiren küçük sözcüklere dikkat et.'],
 'life-in-the-city-and-the-world':['şehir yaşamı','Şehir ve yer ifadeleri','Yer adını ve orada yapılan işi eşleştir.'],
 'classroom-rules':['sınıf kuralları','Yönerge anlama','Yönergenin yapılmasını mı yapılmamasını mı istediğine bak.'],
 'nationality':['ülke ve milliyet','Ülke milliyet ilişkisi','Ülke adı ile milliyet adını birbirine karıştırma.'],
 'cartoon-characters':['karakterlerin özellikleri','Özellik ve yetenek','Karakterin ne yapabildiğine dair ipucunu bul.'],
 'free-time':['boş zaman etkinlikleri','Etkinlik sözcükleri','Kişinin sevdiği etkinliği gösteren ifadeyi bul.'],
 'my-day':['günlük rutin','Günlük eylemler','Olayın günün hangi bölümünde gerçekleştiğini düşün.'],
 'fun-with-science':['bilim etkinlikleri','Etkinlik yönergeleri','İşlem adımlarının sırasını takip et.'],
};
function completeMeta(meta, topicName, classLevel, difficulty, subject) {
 const skills=meta.skills;
 const resolvedDifficulty=difficulty||'kolay';
 const gradeFocus={1:'somut nesneler, kısa yönergeler ve tek adımlı karşılaştırmalar',2:'günlük yaşam örnekleri ve birbiriyle bağlantılı iki bilgi',3:'neden açıklama, tablo okuma veya metinden kanıt bulma',4:'birden fazla ipucunu birleştirme ve çözüm yolunu açıklama'}[classLevel]||'sınıf düzeyine uygun örnekler';
 const levelFocus={kolay:'temel kavramı tanıma ve doğrudan kullanma',orta:'bilgiyi yeni bir durumda uygulama ve seçenekleri karşılaştırma',zor:'birden çok ipucunu ilişkilendirme ve sonucu gerekçelendirme'}[resolvedDifficulty];
 const levelLabel=resolvedDifficulty.charAt(0).toLocaleUpperCase('tr-TR')+resolvedDifficulty.slice(1);
 const evidenceFocus=resolvedDifficulty==='zor'?'birden fazla ipucunu ilişkilendirerek':resolvedDifficulty==='orta'?'seçeneklerdeki kanıtları karşılaştırarak':'temel bilgiyi kullanarak';
 const gradeSubjectFocus={
  1:{matematik:'Somut nesne ve kısa yönergelerle tek bir ilişkiyi görünür kılmak önceliklidir.',turkce:'Kısa cümleler, ses ve sözcük farkındalığı üzerinden doğrudan kanıt bulma çalışılır.','hayat-bilgisi':'Öğrenci günlük bir durumda güvenli ve saygılı davranışı seçip nedenini söyler.'},
  2:{matematik:'İşlem veya şekil bilgisi günlük bir örnekte uygulanır; öğrenci kullandığı adımı kısa biçimde açıklar.',turkce:'Kısa metindeki açık bilgi ile sözcüğün cümledeki anlamı birbirinden ayrılır.','hayat-bilgisi':'Ev, okul ve yakın çevreden bir durumda sorumluluk ile davranışın sonucu eşleştirilir.',ingilizce:'Tanıdık sözcüklerle kurulan kısa bir cümle veya soru kalıbı tamamlanır.'},
  3:{matematik:'Birden fazla bilgi arasında ilişki kurulur; işlem, tablo veya şekilden çıkan sonuç gerekçelendirilir.',turkce:'Metindeki kanıt kullanılarak ana düşünce, çıkarım veya olay sırası açıklanır.','hayat-bilgisi':'Hak, sorumluluk ve ortak yaşam kararları neden-sonuç bağıyla değerlendirilir.','fen-bilimleri':'Gözlem ile yorum ayrılır; değişen koşulun olası sonucu kanıta dayalı açıklanır.',ingilizce:'Kısa diyalogda konuşan kişi, zaman veya yer ipuçlarından anlam çıkarılır.'},
  4:{matematik:'Çözümde birden fazla ipucu birlikte kullanılır ve sonucun mantıklı olup olmadığı kontrol edilir.',turkce:'Metnin farklı bölümlerindeki kanıtlar bir araya getirilerek çıkarım yapılır.','fen-bilimleri':'Model, deney veya günlük olay üzerinden değişkenler ve sonuçlar ilişkilendirilir.','sosyal-bilgiler':'Kaynak, harita veya kısa durumdaki bilgiler ortak yaşam bağlamında yorumlanır.',ingilizce:'Birden fazla cümleden oluşan bağlamda uygun ifade seçilip gerekçelendirilir.'}
 };
 const subjectFocus=gradeSubjectFocus[classLevel]?.[subject]||'';
 const context=classLevel&&difficulty?` Bu ${classLevel}. sınıf ${difficulty} testinde ${gradeFocus} kullanılır; öğrenciden ${levelFocus} beklenir. ${subjectFocus}`:'';
 return {...meta,
  description:`${meta.description}${context}`,
  summary:meta.description,
  learningGoals:[`${skills[0]} bilgisini ${resolvedDifficulty} düzeydeki soruda kullanır.`,`${skills[1]||skills[0]} gerektiren seçenekleri${classLevel?` ${classLevel}. sınıf düzeyinde`:''} karşılaştırır.`,`${skills[2]||skills[0]} sonucunu ${evidenceFocus} gerekçelendirir.`],
  commonMistakes:[`${levelLabel} düzeyde sorunun ${skills[0].toLocaleLowerCase('tr-TR')} odağını belirlemeden seçeneklere geçmek.`,`${skills[1]||topicName} ile ${skills[2]||'sorudaki sonucu'} arasındaki ilişkiyi atlamak.`],
  afterTestTip:`Yanlış veya boş sorularda ${skills[0].toLocaleLowerCase('tr-TR')} adımına dön; ${resolvedDifficulty} düzeyindeki çözümü kapatıp benzer bir örneği kendi sözlerinle yeniden açıkla.`
 };
}
// These activities follow the second set's actual question sequence.
const practiceNotes = {
 '1-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-2': {
  description:'Ece ile Can sofrayı kuruyor. Can bardakları dizmiş. Ece’nin işi peçeteleri koymak. Masada bardakları görünce iki iş de bitti sanabilir misin? Önce görevleri, sonra yapılanları tek tek karşılaştır.',
  preparationTip:'Bir kâğıdı ortadan katla. Bir tarafa iki kişinin adını, diğer tarafa işlerini çiz. Bitmiş olan işin yanına bir yıldız koy.',
  commonMistakes:['Görev listesinde bir işi görünce o işin yapıldığını düşünmek.','Aile ağacında iki adı doğru bulup sorunun kimden başladığını karıştırmak.'],
  parentTip:'Bugün yapacağınız bir işi iki parçaya ayırın. Birini siz yapın. Çocuğunuz kalan işi nasıl fark ettiğini anlatsın.'
 },
 '1-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-2': {
  description:'Sınıfta tek bir kitap var. İki arkadaş aynı anda okumak istiyor. Biri “Önce sen oku, sonra ben alayım.” diyor. Bu öneri ikisine de nasıl yardımcı olur? Konuşma sırasıyla eşya paylaşımı arasındaki benzerliği düşün.',
  preparationTip:'İki kalemi konuştur. Birinci kalem bir isteğini söylesin. İkinci kalem önce dinlesin, sonra ikisine de uygun bir çözüm önersin.',
  commonMistakes:['Konuşmasını bitiren çocukla sıradaki çocuğu karıştırmak.','Arkadaşının ne hissettiğini dinlemeden onun yerine karar vermek.'],
  parentTip:'Sırayla birer cümle söyleyerek kısa bir hikâye kurun. Her turda bir önceki konuşanın sözünü bitirmesini bekleyin.'
 },
 '2-sinif-ingilizce-family-life-zor-test-2': {
  description:'Mina, “This is my dad. He has black hair.” diyor. Bir fotoğrafta Mina’nın babasını bulmak için önce “dad” kelimesine, sonra saç rengine bak. Aynı saç rengine sahip başka biri de olabilir.',
  preparationTip:'Hayalî bir aile için üç kişi çiz. Her birinin saçını farklı renge boya. “Who is he?” sorusuna bir aile adıyla cevap ver.',
  commonMistakes:['Kişinin saç rengini söyleyip ailede kim olduğunu atlamak.','“He” ve “she” sözcüklerini okurken kimin tanıtıldığını unutmak.'],
  parentTip:'Bir resimdeki kişiyi gösterip “Is this your brother?” diye sorun. Çocuğunuzdan resme göre “Yes, he is.” veya “No, he isn’t.” demesini isteyin.'
 },
 '2-sinif-ingilizce-life-in-the-city-and-the-world-zor-test-2': {
  description:'Bir sepette elma ile ekmek, diğerinde elma ile süt var. “An apple and milk” yazan alışveriş listesi hangi sepete uyuyor? Her iki sepette de elma bulunduğu için karar verirken ikinci ürüne bak.',
  preparationTip:'Kahvaltı için bir yiyecek ve bir içecek çiz. İsimlerini İngilizce söyle ve araya “and” koyarak birleştir.',
  commonMistakes:['Sepette tek bir ürünü bulunca listedeki diğerini kontrol etmemek.','“I don’t like” diyen kişinin yiyeceği sevdiğini sanmak.'],
  parentTip:'Bir menüye iki yiyecek çizin. Çocuğunuz biri için “I like”, diğeri için “I don’t like” ile başlayan birer cümle kursun.'
 },
 '1-sinif-ingilizce-animals-zor-test-2': {
  skills:['Hayvan adları','Hareketleri tanıma','İpuçlarını birleştirme'],
  description:'Bir tavşanla bir kurbağa zıplama yarışına girmiş. “It hops.” dersen hangisini anlattığını anlayabilir miyiz? İkisi de zıplar. “It has long ears.” ipucunu da duyunca uzun kulaklı tavşanı bulabilirsin.',
  preparationTip:'Ellerinle yüzme hareketi yap. Şimdi bir yüzgeç göster. Bu iki hareketi gören arkadaşın hangi hayvanın adını İngilizce söyleyebilir?',
  commonMistakes:['Yalnızca “fly” sözcüğünü duyup hemen kuşu seçmek. Kelebek de uçabilir.','Hayvanın sesini tanıyıp İngilizce adını başka bir hayvanın adıyla karıştırmak.'],
  learningGoals:['Hayvanı çıkardığı sesten tanır.','Bir hareketi birden çok hayvanla eşleştirir.','İki hayvan arasından seçim yaparken ayırt edici özelliği söyler.'],
  afterTestTip:'Aklından bir hayvan tut. Önce nasıl hareket ettiğini göster. Arkadaşın tahmin edemezse sesini taklit et.',
  parentTip:'“A bird can fly.” deyip kollarınızı açın. Çocuğunuzdan uçabilen bir başka canlıyı çizmesini ve adını söylemesini isteyin.'
 },
 '1-sinif-ingilizce-colours-zor-test-2': {
  skills:['Renk adları','Nesne ve renk eşleştirme','Cümleyi tamamlama'],
  description:'Aynı resimde mavi gökyüzü ve beyaz bir bulut var. “The cloud is white.” cümlesinde hangi parçayı boyarsın? “Cloud” bulutu gösterir. “White” ise onun rengini söyler. Her soruda hangi nesnenin rengini aradığını bul.',
  preparationTip:'Bir yaprak ve bir elma çiz. İkisini de yeşile boya. “It is green.” deyince iki resim de uyuyor mu? Şimdi elmayı kırmızıya boya ve yeniden dene.',
  commonMistakes:['Gökyüzü ile bulutun rengini birbirine karıştırmak.','“Orange” sözcüğünün hem bir meyve hem de bir renk adı olabildiğini unutmak.'],
  learningGoals:['Bir nesnenin rengini İngilizce söyler.','Aynı sahnedeki iki nesnenin renklerini ayırt eder.','Resme uyan renk cümlesini seçer.'],
  afterTestTip:'Odanda aynı renkte iki eşya bul. Her birini gösterirken “It is…” cümlesini uygun renkle tamamla.',
  parentTip:'İki renk kalemi yan yana koyun. Birini işaret edip rengini bazen yanlış söyleyin. Çocuğunuzdan doğru kalemi göstermesini isteyin.'
 },

 '1-sinif-ingilizce-family-zor-test-2': {
  skills:['Aile üyeleri','Konuşanı belirleme','Akrabalık bağlarını izleme'],
  description:'Ece bir fotoğrafı gösterip “My father’s mother” diyor. Önce Ece’nin babasını bul. Şimdi onun annesine geç. Ece’nin babaannesine ulaştın. İngilizcede hem babaanne hem de anneanne için “grandmother” diyebilirsin.',
  preparationTip:'Kâğıda üç sıra çiz. En alta Ece’yi, bir üstüne annesini, en üste de annesinin babasını çiz. Ece en üstteki kişiye İngilizce nasıl seslenebilir?',
  commonMistakes:['“My mother’s sister” sözünde son kelimeyi duyunca kendi kız kardeşini düşünmek.','Fotoğrafa bakarken kimin konuştuğunu unutmak.'],
  learningGoals:['Aile üyelerinin İngilizce adlarını tanır.','Bir kişinin kimin kardeşi olduğunu bulur.','İki akrabalık bağını sırayla izler.'],
  afterTestTip:'Ece’nin çiziminde dedesini göster. “My grandfather” derken Ece’den başlayıp hangi iki kişiye uğradığını anlat.',
  parentTip:'Oyuncaklardan hayalî bir aile kurun. Konuşan oyuncağı değiştirin ve aynı kişinin kime göre anne, kime göre büyükanne olduğunu birlikte bulun.'
 },
 '1-sinif-ingilizce-greetings-zor-test-2': {
  skills:['Selamlaşma','Kendini tanıtma','Diyalog tamamlama'],
  description:'Okul kapısında yeni bir arkadaşın sana “Hello!” dedi. Sen de selam verdin. Ardından “What is your name?” diye sordu. Şimdi sıra adını söylemekte. Peki sana nasıl olduğunu sorsaydı ne derdin?',
  preparationTip:'İki oyuncak seç. Birini konuşturup “My name is Ada.” de. Diğer oyuncak kendi adını söylesin. Sonra oyuncaklar birbirine “How are you?” diye sorsun.',
  commonMistakes:['Adın sorulduğunda nasıl olduğunu söylemek.','Sabah karşılaşınca söylenen sözle gece yatarken söylenen sözü karıştırmak.'],
  learningGoals:['Günün saatine uygun selamı seçer.','Tanışırken adını söyler.','Hâl hatır sorusuna uygun bir karşılık verir.'],
  afterTestTip:'Sabah okula girişini ve ders bitince okuldan çıkışını canlandır. Arkadaşını karşılarken ve uğurlarken hangi sözleri kullandın?',
  parentTip:'Bir kapıyı okul girişi olarak seçin. İçeri girerken selamlaşın, çıkarken vedalaşın. İkinci turda konuşmayı çocuğunuz başlatsın.'
 }
};

export function getTopicMeta(test, samples=[]) {
 const base = topicMeta(test, samples);
 const practice = practiceNotes[test.slug];
 return practice ? {...base, ...practice} : base;
}

function topicMeta({topic,topicName,subject,classLevel,difficulty}, samples=[]) {
 if(classLevel===4&&subject==='matematik'&&topic==='dogal-sayilar')return {
  description:'Çok basamaklı doğal sayıları okurken sayıyı bölüklerine ayır. Bir rakamın sayı değeri ile bulunduğu basamağın değerini ayrı düşün. Karşılaştırmalarda soldan başla; örüntülerde iki sayı arasındaki değişimi kontrol et.',
  summary:'Basamak ve bölük bilgisi, sayı karşılaştırma ve sayı örüntüleri üzerine çalışma.',
  skills:['Basamak değeri','Bölükleri okuma','Sayıları sıralama'],
  learningGoals:['Bir sayıyı binler ve birler bölüklerine ayırarak okur.','Rakamın sayı değeriyle basamak değerini ayırt eder.','Sayıları verilen koşullara göre oluşturur ve karşılaştırır.'],
  commonMistakes:['Sıfır bulunan bir basamağı atlayarak sayının değerini değiştirmek.','En büyük veya en küçük sayıyı kurarken sorudaki tek, çift ve farklı rakam koşullarından birini unutmak.'],
  preparationTip:'248.517 sayısını bölüklerine ayır ve 4 rakamının neden 40.000 değerinde olduğunu açıkla.',
  parentTip:'Sayının cevabını söylemek yerine öğrenciden her rakamın hangi basamakta olduğunu göstermesini isteyin. Hata varsa çözümlemeyi sayı ile yan yana karşılaştırın.',
  afterTestTip:'Yanlış yaptığın soruda basamakları yeniden yaz. Sayıyı hem rakamla hem sözle göster; verilen bütün koşulları ayrı ayrı kontrol et.'
 };
 if(notes.has(topic))return completeMeta(notes.get(topic),topicName,classLevel,difficulty,subject);
 if(english[topic]){const [theme,skill,tip]=english[topic];return completeMeta({description:`${topicName} çalışmasında ${theme} ile ilgili kısa İngilizce ifadeleri anlamlarıyla eşleştir. Diyalogda konuşan kişiyi ve verilen durumu belirlemek, bildiğin kelimeleri doğru bağlamda kullanmana yardımcı olur.`,skills:[skill,'Bağlamdan anlam','Diyalog tamamlama'],preparationTip:tip,parentTip:'Cevabı çevirmek yerine önce bilinen kelimeleri çocuğun bulmasını bekleyin; kısa bir diyalogla tekrar edin.'},topicName,classLevel,difficulty,subject);}
 // Turkish thematic units: source-grounded examples distinguish units and grades.
 const example=samples[0]?.question;
 return completeMeta({description:`${topicName} başlığında olayları, kişilerin davranışlarını ve sözcüklerin metindeki anlamını birlikte incele. ${example ? 'Bu çalışmadan bir örnek: “'+example+'” Cevap ararken sorudaki ipuçlarını kendi düşüncenden ayır.' : 'Bu konu için sınıfındaki ders kitabından kısa bir metin seçip ne anlattığını kendi sözlerinle söyle.'}`,skills:subject==='turkce'?['Metni anlama','Anlam ilişkileri','Yönergeyi izleme']:['Kavramları tanıma','Karşılaştırma'],preparationTip:`${topicName} ile ilgili soruda önce kimden veya neden söz edildiğini bul; sonra seçenekleri oku.`,parentTip:'Çocuğun seçimini gerekçelendirmesine fırsat verin. Metinde olmayan bilgileri varsaymak yerine ilgili cümleye dönmesini destekleyin.'},topicName,classLevel,difficulty,subject);
}
