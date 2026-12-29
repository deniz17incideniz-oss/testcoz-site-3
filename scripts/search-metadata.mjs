const root = 'https://testcoz.pro/';
const site = 'TestÇöz';
const entries = {
  'index.html': ['Ücretsiz İlkokul Testleri – 1, 2, 3 ve 4. Sınıf', 'Sınıfını seç, üye olmadan hemen test çöz. Yanlışlarını açıklamalı çözümlerle öğren, zorlandığın konulardan çalışma kâğıdı hazırla ve yazdır.'],
  'calisma-kagitlari.html': ['İlkokul Çalışma Kâğıtları – Hazırla ve Yazdır', '1–4. sınıflar için ücretsiz çalışma kâğıdı hazırla. Konuları ve soru sayısını seç, cevap anahtarıyla veya ayrı çözümlerle yazdır ya da PDF olarak kaydet.'],
  'ogren/index.html': ['Öğrenme Atölyesi – Kesirler, Saatler ve Devreler', 'Kesirleri boya, saatlerin ibrelerini hareket ettir ve elektrik devresini dene. İlkokul için 11 etkileşimli etkinlikte alıştırma yap, geri bildirim al.'],
  'rehber/index.html': ['İlkokul Çalışma Rehberleri – Öğrenci ve Veliler İçin', 'Çocuğunuzla sınıfına uygun bir çalışma planı oluşturun. Test seviyesini seçme, yanlış soruları inceleme ve tekrar için pratik önerileri okuyun.'],
  'hakkimizda.html': ['TestÇöz Hakkında – Ücretsiz İlkokul Testleri', 'TestÇöz nasıl çalışır? Kayıtsız test çözme, açıklamalı sorular, içerik kontrolü ve çocukların güvenliği için izlediğimiz yaklaşımı tanıyın.'],
  'iletisim.html': ['İletişim – Soru Hatası Bildir ve Öneri Gönder', 'TestÇöz ekibine ulaşın. Hatalı bir soruyu sınıfı, konusu ve soru numarasıyla nasıl bildireceğinizi öğrenin ve önerinizi iletin.'],
  'veli.html': ['Veliler İçin İlkokul Testleri ve Evde Çalışma', 'Çocuğunuz için uygun test seviyesini seçin. Yanlışları birlikte değerlendirin, iki farklı konudan çalışma kâğıdı hazırlayıp yazdırın.'],
  'icerik-yaklasimimiz.html': ['Test Sorularını Nasıl Hazırlıyoruz?', 'TestÇöz sorularının sınıfa ve seviyeye göre nasıl hazırlandığını, görsellerin ve çözümlerin nasıl kontrol edildiğini ve hata bildirim sürecini inceleyin.'],
  'gizlilik-politikasi.html': ['Gizlilik Politikası – Öğrenci Bilgileri ve Çerezler', 'TestÇöz’de hesap bilgileri, test sonuçları, çerezler ve aynı sekmedeki çalışma kayıtları nasıl kullanılır? Çocukların gizliliğiyle ilgili açıklamaları okuyun.'],
  'kullanim-sartlari.html': ['Kullanım Şartları – Testler ve Öğrenci Hesapları', 'TestÇöz’de ücretsiz test çözme, öğrenci hesabı kullanımı ve eğitim içeriklerinin kullanımına ilişkin şartları inceleyin.'],
  'rehber/kolay-orta-zor-test-sistemi-nedir.html': ['Kolay, Orta ve Zor Testler – Hangi Seviyeden Başlamalı?', 'İlkokul konu testlerinde kolay, orta ve zor seviyelerin farkını öğrenin. Çocuğunuzun yanıtlarına göre ne zaman bir üst seviyeye geçeceğinize karar verin.']
};

function meta($, key, value) {
  const attr = key.startsWith('og:') ? 'property' : 'name';
  $('meta['+attr+'="'+key+'"]').remove();
  $('<meta>').attr(attr,key).attr('content',value).appendTo('head');
}

export function applySearchMetadata($, key, isPublic) {
  $('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').remove();
  $('head').append('<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">');
  $('.logo-icon, .top .brand span').each((_,el)=>{
    $(el).attr('aria-hidden','true').html('<img width="36" height="36" alt="" src="/favicon-96x96.png" style="width:100%;height:100%;display:block">');
  });
  $('a[href]').each((_,el)=>{
    const href=$(el).attr('href');
    const u=new URL(href,root+key);
    if(u.origin===new URL(root).origin && u.pathname==='/index.html') $(el).attr('href','/'+u.search+u.hash);
  });
  if (!isPublic) return;
  const entry=entries[key];
  if(entry){
    $('title').text(entry[0] + (entry[0].startsWith('TestÇöz')?'':' | '+site));
    meta($,'description',entry[1]);
  }
  const url=key==='index.html'?root:root+key;
  const title=$('title').text();
  const description=$('meta[name="description"]').attr('content');
  $('link[rel="canonical"]').remove();
  $('<link rel="canonical">').attr('href',url).appendTo('head');
  if(key==='index.html'){
    $('#heroHeading').text('1–4. Sınıf Ücretsiz İlkokul Testleri').next('p').text('Sınıfını seç, ilk soruyla başla. Üyelik gerekmez.');
    $('.home-eyebrow').text('TestÇöz');
    $('#siniflar a[data-class]').each((_,el)=>$(el).attr('aria-label',$(el).attr('data-class')+'. Sınıf Testleri'));
    $('script[type="application/ld+json"]').each((_,el)=>{
      if(JSON.parse($(el).text())['@type']==='WebSite') $(el).remove();
    });
    const schema={'@context':'https://schema.org','@type':'WebSite',name:site,alternateName:'testcoz.pro',url,inLanguage:'tr',description,
      publisher:{'@type':'Organization',name:site,url,logo:root+'icon-512x512.png'}};
    $('<script type="application/ld+json">').text(JSON.stringify(schema).replaceAll('<','\\u003c')).appendTo('head');
  }
  if(key==='ogren/index.html') $('h1').text('Öğrenme Atölyesi').prev('.eyebrow').text('Keşfet, dene, öğren!');
  if(key==='calisma-kagitlari.html') $('h1').text('İlkokul çalışma kâğıdı hazırla').prev('.paper-kicker').text('Seç, önizle ve yazdır');
  if(key!=='index.html'&&!$('.breadcrumb').length) {
    const nav=$('<nav class="breadcrumb" aria-label="Sayfa yolu"><a href="/">Ana Sayfa</a> › <span></span></nav>');
    nav.find('span').text($('h1').first().text().trim());
    $('main').first().prepend(nav);
  }
  if(key.startsWith('rehber/')&&key!=='rehber/index.html'){
    const nav=$('.breadcrumb').first();
    nav.html('<a href="/">Ana Sayfa</a> › <a href="/rehber/index.html">Rehberler</a> › <span></span>');
    nav.find('span').text($('h1').text());
  }
  const share=root+'images/testcoz-share.png';
  for(const [k,v] of Object.entries({
    'og:site_name':site,'og:locale':'tr_TR','og:url':url,'og:title':title,'og:description':description,
    'og:type':key.startsWith('rehber/')&&key!=='rehber/index.html'?'article':'website',
    'og:image':share,'og:image:width':'1200','og:image:height':'630','og:image:alt':'TestÇöz ilkokul testleri ve örnek kesir sorusu',
    'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':share
  })) meta($,k,v);
}
