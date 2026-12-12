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
  window.TestCozExtraWorkshop = tools;
})();
