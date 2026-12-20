const home = 'https://testcoz.pro/';
const features = {
  'calisma-kagitlari.html': [
    'Ücretsiz İlkokul Çalışma Kâğıtları – PDF ve Yazdırma | TestÇöz',
    '1–4. sınıf için konuları ve seviyeleri seçin. Birden fazla testten çalışma kâğıdı oluşturun, A4 boyutunda yazdırın veya PDF olarak kaydedin.'
  ],
  'ogren/index.html': [
    'Öğrenme Atölyesi – İnteraktif İlkokul Etkinlikleri | TestÇöz',
    'Saatleri öğren, kesirleri modellerle karşılaştır ve fen deneylerini keşfet. İlkokul için ücretsiz interaktif etkinliklerle kendi hızında çalış.'
  ]
};

export function applySearchBrand($, key, canonical) {
  const head = $('head');
  $('link[rel="icon"],link[rel="apple-touch-icon"]').remove();
  head.append('<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">');
  $('.logo-icon,.brand > span').filter((_,e) => $(e).text().trim() === 'T')
    .attr('aria-hidden','true').attr('style','background:transparent url(/favicon.svg) center/contain no-repeat;color:transparent');
  if (!canonical || /noindex/i.test($('meta[name="robots"]').attr('content'))) return;
  if (features[key]) {
    const [title, description] = features[key];
    $('title').text(title);
    $('meta[name="description"]').attr('content',description);
    if (!$('[data-share-resource]').length) {
      $('h1').first().after('<button hidden type="button" data-share-resource style="padding:8px 14px;border-radius:12px;border:1px solid #4338ca;background:white;color:#3730a3;font:inherit;cursor:pointer">Bağlantıyı paylaş</button><span role="status" data-share-message></span>');
      head.append('<script defer src="/js/share-resource.js"></script>');
    }
  }
  const title = $('title').text().replace(/testcoz\.pro/g,'TestÇöz');
  $('title').text(title);
  const description = $('meta[name="description"]').attr('content');
  head.find('meta[property^="og:"],meta[name^="twitter:"]').remove();
  const image = home + 'paylasim.png';
  const og = {title, description, image, url:canonical, site_name:'TestÇöz', locale:'tr_TR',
    type:key.startsWith('rehber/') && key !== 'rehber/index.html' ? 'article' : 'website'};
  for (const [name,value] of Object.entries(og)) head.append($('<meta>').attr({property:'og:'+name,content:value}));
  for (const [name,value] of Object.entries({card:'summary_large_image',title,description,image})) {
    head.append($('<meta>').attr({name:'twitter:'+name,content:value}));
  }
}
