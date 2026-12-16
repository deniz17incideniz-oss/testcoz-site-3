(function () {
  'use strict';
  const controls = (id, label, value, min, max) => `<div class="control"><label for="${id}">${label}</label><input id="${id}" data-field="${id}" type="number" min="${min}" max="${max}" value="${value}" inputmode="numeric"></div>`;
  const svg = (label, drawing) => `<svg viewBox="0 0 320 220" role="img" aria-label="${label}">${drawing}</svg>`;
  const words = [['el','ma'], ['ka','lem'], ['ki','tap']];
  const shapeNames = ['Üçgen', 'Kare', 'Dikdörtgen'];
  const tools = {
    geometry: {
      name:'Geometri', description:'Şekilleri seç, kenar ve köşelerini incele.', subject:'MATEMATİK', defaults:{shape:1}, exercises:[{shape:1},{shape:2},{shape:3}],
      content(d) { const n = d.shape === 1 ? 3 : 4; const drawing = d.shape === 1 ? '<polygon points="160,30 45,185 275,185"/>' : d.shape === 2 ? '<rect x="85" y="35" width="150" height="150"/>' : '<rect x="45" y="55" width="230" height="115"/>'; return {controls:controls('shape','Şekil: 1 üçgen, 2 kare, 3 dikdörtgen',d.shape,1,3), visual:svg(shapeNames[d.shape-1], `<g fill="#c7d2fe" stroke="#5145c3" stroke-width="5">${drawing}</g>`), summary:`${shapeNames[d.shape-1]}: <strong>${n} kenar, ${n} köşe</strong>.`}; },
      prompt:'Bu şeklin kaç kenarı var?', answer:d=>String(d.shape===1?3:4), hint:'Şeklin düz kenarlarını tek tek say.', explanation:d=>`Şeklin kenarlarını dış sınır boyunca bir kez say. Bu şeklin ${d.shape===1?3:4} düz kenarı var.`
    },
    area: {
      name:'Alan ve çevre', description:'Kareli zeminde kenarları değiştir; alan ile çevreyi karşılaştır.', subject:'MATEMATİK', defaults:{width:4,height:3}, exercises:[{width:4,height:3},{width:5,height:2},{width:3,height:3},{width:6,height:2,measure:'perimeter'},{width:5,height:3,measure:'perimeter'}],
      content(d) { const cell=20, x=(320-d.width*cell)/2, y=(220-d.height*cell)/2; const cells=Array.from({length:d.width*d.height},(_,i)=>`<rect x="${x+(i%d.width)*cell}" y="${y+Math.floor(i/d.width)*cell}" width="20" height="20" fill="#a7f3d0" stroke="#047857"/>`).join(''); return {controls:controls('width','Genişlik (birim)',d.width,1,8)+controls('height','Uzunluk (birim)',d.height,1,8), visual:svg(`${d.width} sütun ve ${d.height} satır birim kare`,cells), summary:`Alan: <strong>${d.width*d.height} birim kare</strong> · Çevre: <strong>${2*(d.width+d.height)} birim</strong>. Alan içteki kareleri, çevre dış sınırı ölçer.`}; },
      prompt:d=>d.measure==='perimeter'?'Şeklin dış çevresi kaç birimdir?':'Şeklin alanı kaç birim karedir?',
      answer:d=>String(d.measure==='perimeter'?2*(d.width+d.height):d.width*d.height),
      hint:d=>d.measure==='perimeter'?'İçteki kareleri değil, dış kenarları say.':'Satır sayısı ile her satırdaki kare sayısını çarp.',
      explanation:d=>d.measure==='perimeter'?`Dört dış kenar ${d.width}, ${d.height}, ${d.width}, ${d.height} birimdir. Toplam ${2*(d.width+d.height)} birim çevre eder.`:`Her satırda ${d.width} kare ve ${d.height} satır var. ${d.width} × ${d.height} = ${d.width*d.height} birim kare. Çevreyi değil, içerideki alanı saydık.`
    },
    chart: {
      name:'Grafik ve veri', description:'Değerleri değiştir, sütunların yüksekliğini ve toplamı incele.', subject:'MATEMATİK', defaults:{apple:3,pear:5,plum:2}, exercises:[{apple:3,pear:5,plum:2},{apple:4,pear:2,plum:1},{apple:1,pear:3,plum:4},{apple:8,pear:5,plum:3,measure:'difference'},{apple:7,pear:4,plum:2,measure:'difference'}],
      content(d) { const vals=[d.apple,d.pear,d.plum], labels=['Elma','Armut','Erik']; const bars=vals.map((v,i)=>`<rect x="${45+i*90}" y="${175-v*15}" width="55" height="${v*15}" fill="${['#e65565','#5a9d46','#8061c6'][i]}"/><text x="${72+i*90}" y="${168-v*15}" text-anchor="middle">${v}</text><text x="${72+i*90}" y="200" text-anchor="middle" font-size="14">${labels[i]}</text>`).join(''); return {controls:controls('apple','Elma',d.apple,0,10)+controls('pear','Armut',d.pear,0,10)+controls('plum','Erik',d.plum,0,10),visual:svg(`Elma ${d.apple}, armut ${d.pear}, erik ${d.plum}`, `<line x1="25" y1="175" x2="305" y2="175" stroke="#334155"/>${bars}`),summary:`Elma ${d.apple} · Armut ${d.pear} · Erik ${d.plum} · Toplam <strong>${d.apple+d.pear+d.plum}</strong>`}; },
      prompt:d=>d.measure==='difference'?'Elma sayısı erik sayısından kaç fazladır?':'Grafikteki meyvelerin toplamı kaçtır?',
      answer:d=>String(d.measure==='difference'?d.apple-d.plum:d.apple+d.pear+d.plum),
      hint:d=>d.measure==='difference'?'Elma ve erik sütunlarını bul. Fark için küçük değeri büyük değerden çıkar.':'Üç sütunun değerlerini topla.',
      explanation:d=>d.measure==='difference'?`Elma sütunu ${d.apple}, erik sütunu ${d.plum} gösteriyor. ${d.apple} − ${d.plum} = ${d.apple-d.plum}. Armut sütunu bu karşılaştırmaya katılmaz.`:`Elma ${d.apple}, armut ${d.pear}, erik ${d.plum}. Toplam: ${d.apple} + ${d.pear} + ${d.plum} = ${d.apple+d.pear+d.plum}.`
    },
    circuit: {
      name:'Basit elektrik devresi', description:'Sanal anahtarı açıp kapatarak ampulün durumunu gözlemle.', subject:'FEN BİLİMLERİ', defaults:{closed:0}, exercises:[{closed:0},{closed:1}],
      content(d) { const on=d.closed===1; const drawing=`<path d="M55 165 V115 M55 90 V55 H125 M195 55 H265 V165 H55" fill="none" stroke="#374151" stroke-width="5"/><circle cx="160" cy="55" r="30" fill="${on?'#fde047':'#e2e8f0'}" stroke="#475569" stroke-width="4"/><text x="160" y="61" text-anchor="middle" font-size="13">ampul</text><rect x="125" y="150" width="70" height="30" rx="4" fill="#c4b5fd"/><text x="160" y="170" text-anchor="middle">pil</text><line x1="55" y1="115" x2="${on?55:80}" y2="90" stroke="#374151" stroke-width="5"/><circle cx="55" cy="115" r="5"/><circle cx="55" cy="90" r="5"/>`; return {controls:controls('closed','Anahtar: 0 açık, 1 kapalı',d.closed,0,1),visual:svg(`Sanal devre, anahtar ${on?'kapalı':'açık'}`,drawing),summary:`Anahtar ${on?'kapalı; devre tamamlandı ve ampul yanar':'açık; devre kesildi ve ampul yanmaz'}. Bu basitleştirilmiş bir sanal modeldir.`}; },
      prompt:'Ampul yanar mı? “yanar” veya “yanmaz” yaz.', answer:d=>d.closed?'yanar':'yanmaz', hint:'Akım için devrenin kesintisiz olması gerekir.', explanation:d=>d.closed?'Anahtar kapalı, pil ile ampul arasındaki yol kesintisiz. Ampul yanar.':'Anahtar açıkken devrede bir boşluk var. Yol tamamlanmadığı için ampul yanmaz.'
    },
    syllable: {
      name:'Hece birleştirme', description:'Heceleri sırayla birleştirerek kelimeler oluştur.', subject:'TÜRKÇE', defaults:{word:1}, exercises:[{word:1},{word:2},{word:3}],
      content(d) { const parts=words[d.word-1]; return {controls:controls('word','Kelime örneği',d.word,1,3),visual:svg(`Heceler ${parts.join(' ve ')}`,parts.map((s,i)=>`<rect x="${45+i*135}" y="70" width="100" height="75" rx="16" fill="${i?'#fce7f3':'#dbeafe'}"/><text x="${95+i*135}" y="120" text-anchor="middle" font-size="32" font-weight="700">${s}</text>`).join('')),summary:`${parts.join(' + ')} = <strong>${parts.join('')}</strong>`}; },
      prompt:'Heceleri sırayla birleştir. Oluşan kelimeyi yaz.', answer:d=>words[d.word-1].join(''), hint:'Heceleri soldan sağa boşluk bırakmadan birleştir.', explanation:d=>`Heceler sırayla ${words[d.word-1].join(' ve ')}. Birleştirince ${words[d.word-1].join('')} kelimesi oluşur.`
    }
  };
  const vocabulary = [
    {en:'red', tr:'kırmızı', drawing:'<circle cx="160" cy="110" r="65" fill="#d92d45"/>'},
    {en:'blue', tr:'mavi', drawing:'<circle cx="160" cy="110" r="65" fill="#2563eb"/>'},
    {en:'apple', tr:'elma', drawing:'<path d="M160 76 C120 40 84 85 100 135 C111 175 136 181 160 169 C184 181 209 175 220 135 C236 85 200 40 160 76Z" fill="#dc3545"/><path d="M160 76 Q160 48 180 35" fill="none" stroke="#375b32" stroke-width="8"/><ellipse cx="187" cy="47" rx="20" ry="10" fill="#4d994e" transform="rotate(-25 187 47)"/>'},
    {en:'book', tr:'kitap', drawing:'<path d="M160 70 Q125 52 80 65 V155 Q125 143 160 160 Q195 143 240 155 V65 Q195 52 160 70Z" fill="#e7e9ff" stroke="#5145c3" stroke-width="6"/><path d="M160 70 V160 M98 88 H140 M180 88 H222 M98 108 H140 M180 108 H222" stroke="#5145c3" stroke-width="4"/>'},
    {en:'pencil', tr:'kalem', drawing:'<g transform="rotate(-35 160 110)"><rect x="138" y="35" width="44" height="125" fill="#fbbf24" stroke="#92400e" stroke-width="4"/><path d="M138 160 L160 193 L182 160Z" fill="#f5ca9b" stroke="#92400e" stroke-width="4"/><path d="M154 185 L160 193 L166 185Z" fill="#334155"/><rect x="138" y="25" width="44" height="20" rx="5" fill="#fb7185" stroke="#92400e" stroke-width="4"/></g>'},
    {en:'green', tr:'yeşil', drawing:'<circle cx="160" cy="110" r="65" fill="#16803d"/>'},
    {en:'yellow', tr:'sarı', drawing:'<circle cx="160" cy="110" r="65" fill="#facc15"/>'},
    {en:'three', tr:'üç', drawing:'<circle cx="95" cy="110" r="24" fill="#6455c7"/><circle cx="160" cy="110" r="24" fill="#6455c7"/><circle cx="225" cy="110" r="24" fill="#6455c7"/>'},
    {en:'cat', tr:'kedi', drawing:'<path d="M105 88 L110 40 L145 66 Q160 60 175 66 L210 40 L215 88 Q230 135 200 160 Q160 184 120 160 Q90 140 105 88Z" fill="#f6b36c" stroke="#69451e" stroke-width="5"/><circle cx="140" cy="111" r="5"/><circle cx="180" cy="111" r="5"/><path d="M154 127 L166 127 L160 134Z M160 134 Q150 144 140 137 M160 134 Q170 144 180 137 M120 132 L84 125 M120 140 L84 145 M200 132 L236 125 M200 140 L236 145" fill="none" stroke="#69451e" stroke-width="4"/>'},
    {en:'fish', tr:'balık', drawing:'<path d="M85 110 Q115 55 185 80 L235 55 L225 110 L235 165 L185 140 Q115 165 85 110Z" fill="#6bbfe3" stroke="#12678c" stroke-width="5"/><circle cx="115" cy="103" r="6" fill="#1e293b"/><path d="M155 84 Q140 110 155 140 M105 122 Q115 128 125 122" fill="none" stroke="#12678c" stroke-width="4"/>'}
  ];
  tools.english = {
    name:'İngilizce kelime kartları', description:'Renkleri, sayıları, hayvanları ve günlük nesneleri görsellerle öğren.', subject:'İNGİLİZCE',
    defaults:{card:1}, exercises:vocabulary.map((_,i)=>({card:i+1})),
    content(d) { const word=vocabulary[d.card-1]; return {controls:controls('card','Kart numarası',d.card,1,vocabulary.length),visual:svg(word.tr,word.drawing),summary:`İngilizce: <strong lang="en">${word.en}</strong> · Türkçe: ${word.tr}`}; },
    prompt:'Görseldekinin İngilizcesini yaz.', answer:d=>vocabulary[d.card-1].en,
    hint:d=>`Türkçesi: ${vocabulary[d.card-1].tr}.`, explanation:d=>`${vocabulary[d.card-1].tr} İngilizcede ${vocabulary[d.card-1].en} demektir.`
  };
  window.TestCozExtraWorkshop = tools;
})();
