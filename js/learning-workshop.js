(function () {
  'use strict';
  const area=document.getElementById('tool-area'), title=document.getElementById('tool-title'), description=document.getElementById('tool-description');
  const names={fraction:['Kesirler','Boyalı parçaları değiştir ve bütünle ilişkisini gör.'],clock:['Saatler','Saat ve dakikayı değiştir; akrep ile yelkovanın birlikte nasıl hareket ettiğini izle.'],multiply:['Çarpma','Eş grupları sayarak çarpmanın nasıl çalıştığını keşfet.'],numberline:['Sayı doğrusu','Sayıların soldan sağa nasıl sıralandığını ve aralarındaki eşit aralıkları keşfet.'],place:['Basamak değeri','Yüzlük, onluk ve birlikleri değiştir; oluşan sayıyı incele.']};
  const defaults={fraction:{whole:4,part:3},clock:{hour:3,minute:30},multiply:{groups:3,each:4},numberline:{start:0,value:4},place:{hundreds:2,tens:4,ones:3}};
  const exercises={fraction:[{whole:4,part:3},{whole:5,part:2},{whole:8,part:5},{whole:6,part:1,model:"circle"},{whole:4,part:4,model:"chocolate"}],clock:[{hour:3,minute:30},{hour:9,minute:15},{hour:12,minute:45},{hour:6,minute:0},{hour:2,minute:5}],multiply:[{groups:3,each:4},{groups:5,each:2},{groups:4,each:6},{groups:2,each:7},{groups:6,each:3}],numberline:[{start:0,value:4},{start:10,value:17},{start:20,value:23},{start:30,value:38},{start:50,value:50}],place:[{hundreds:2,tens:4,ones:3},{hundreds:5,tens:0,ones:8},{hundreds:1,tens:9,ones:2},{hundreds:8,tens:0,ones:0},{hundreds:0,tens:7,ones:5}]};
  const extra=window.TestCozExtraWorkshop || {};
  Object.entries(extra).forEach(([id, tool])=>{names[id]=[tool.name,tool.description];defaults[id]=tool.defaults;exercises[id]=tool.exercises;});
  const params = new URLSearchParams(location.search);
  const chosen = params.get('arac');
  let current=Object.hasOwn(names, chosen) ? chosen : 'fraction',mode='explore',data=copy(defaults[current]),practiceIndex=0;
  const related = chosen === current && window.TestCozLearningLinks?.topicTests(params.get('sinif'), params.get('ders'), params.get('konu'), chosen);
  const relatedTool = related ? chosen : null;
  const back = document.getElementById('related-tests');
  if (relatedTool === current) {
    back.href = related;
    back.hidden = false;
  }
  function copy(x){return {...x};}
  function numberControl(id,label,value,min,max,step=1){return `<div class="control"><label for="${id}">${label}</label><input id="${id}" data-field="${id}" type="number" min="${min}" max="${max}" step="${step}" value="${value}" inputmode="numeric"></div>`;}
  function fractionVisual(d,hide){
    const model=d.model||'rectangle';
    let parts='';
    if(model==='circle'||model==='pizza'){
      for(let i=0;i<d.whole;i++){
        const fill=i<d.part?(model==='pizza'?'#f39855':'#635bdb'):'#e4e9f8';
        if(d.whole===1){parts+=`<circle cx="160" cy="93" r="77" fill="${fill}" stroke="#fff" stroke-width="2"/>`;continue;}
        const start=-Math.PI/2+2*Math.PI*i/d.whole,end=-Math.PI/2+2*Math.PI*(i+1)/d.whole;
        parts+=`<path d="M160 93 L${160+77*Math.cos(start)} ${93+77*Math.sin(start)} A77 77 0 ${d.whole===2?0:0} 1 ${160+77*Math.cos(end)} ${93+77*Math.sin(end)} Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
      }
    } else {
      const width=280/d.whole;
      parts=Array.from({length:d.whole},(_,i)=>`<rect x="${20+i*width}" y="50" width="${width}" height="90" fill="${i<d.part?(model==='chocolate'?'#895139':'#635bdb'):'#e4e9f8'}" stroke="#fff" stroke-width="2"/>`).join('');
    }
    return `<svg viewBox="0 0 320 205" role="img" aria-label="${d.whole} eş parçadan ${d.part} tanesi boyalı">${parts}${hide?'':`<text x="160" y="190" text-anchor="middle" font-size="18" fill="#303065">${d.part} / ${d.whole}</text>`}</svg>`;
  }
  function clockVisual(d){const h=(d.hour%12)*30+d.minute*.5,m=d.minute*6;const ticks=Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;let x=140+96*Math.sin(a),y=140-96*Math.cos(a);return `<text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="#27304a">${i||12}</text>`;}).join('');const label=mode==='practice'?`Kısa ibre ${d.hour} ile ${d.hour%12+1} arasında; uzun ibre ${d.minute/5} çizgisinde`:`Analog saat, saat ${String(d.hour).padStart(2,'0')}:${String(d.minute).padStart(2,'0')}`;return `<svg viewBox="0 0 280 280" role="img" aria-label="${label}"><circle cx="140" cy="140" r="126" fill="white" stroke="#635bdb" stroke-width="5"/>${ticks}<line data-hand="hour" x1="140" y1="140" x2="140" y2="76" transform="rotate(${h} 140 140)" stroke="#27304a" stroke-width="9" stroke-linecap="round"/><line data-hand="minute" x1="140" y1="140" x2="140" y2="47" transform="rotate(${m} 140 140)" stroke="#e25869" stroke-width="6" stroke-linecap="round"/><circle cx="140" cy="140" r="8" fill="#635bdb"/></svg>`;}
  function multiplyVisual(d){let dots='';for(let g=0;g<d.groups;g++){let y=30+g*38;dots+=`<rect x="15" y="${y-18}" width="290" height="32" rx="12" fill="#eaf8f6"/>`;for(let i=0;i<d.each;i++)dots+=`<circle cx="${32+i*25}" cy="${y-2}" r="8" fill="#0f766e"/>`;}return `<svg viewBox="0 0 320 ${Math.max(90,50+d.groups*38)}" role="img" aria-label="${d.groups} grupta ${d.each}er nesne">${dots}</svg>`;}
  function lineVisual(d,hide){let items='';for(let i=0;i<=10;i++){let x=25+i*27,n=d.start+i;items+=`<line x1="${x}" y1="72" x2="${x}" y2="88" stroke="#344466" stroke-width="2"/><text x="${x}" y="110" text-anchor="middle" font-size="13" fill="#27304a">${n===d.value&&hide?'?':n}</text>`;}return `<svg viewBox="0 0 320 145" role="img" aria-label="${d.start} ile ${d.start+10} arasında sayı doğrusu${hide?'; ok, ilk işaretten '+(d.value-d.start)+' eş aralık sonra':`, işaretli sayı ${d.value}`} "><line x1="25" y1="80" x2="295" y2="80" stroke="#344466" stroke-width="3"/>${items}<path d="M${25+(d.value-d.start)*27} 35 l-9 15 h18 z" fill="#e15c70"/></svg>`;}
  function placeVisual(d){
    const hundreds=Array.from({length:d.hundreds},(_,i)=>`<rect x="${18+(i%3)*27}" y="${48+Math.floor(i/3)*27}" width="24" height="24" fill="url(#hundred-grid)" stroke="#635bdb"/>`).join('');
    const tens=Array.from({length:d.tens},(_,i)=>`<rect x="${121+(i%5)*16}" y="${48+Math.floor(i/5)*57}" width="12" height="48" fill="url(#ten-grid)" stroke="#1680a1"/>`).join('');
    const ones=Array.from({length:d.ones},(_,i)=>`<rect x="${232+(i%3)*23}" y="${55+Math.floor(i/3)*23}" width="15" height="15" fill="#e69339"/>`).join('');
    return `<svg viewBox="0 0 320 175" role="img" aria-label="${d.hundreds} yüzlük, ${d.tens} onluk, ${d.ones} birlik"><defs><pattern id="hundred-grid" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><rect width="2.4" height="2.4" fill="#c6c2ff" stroke="white" stroke-width=".3"/></pattern><pattern id="ten-grid" width="12" height="4.8" patternUnits="userSpaceOnUse"><rect width="12" height="4.8" fill="#8bd9ed" stroke="white" stroke-width=".5"/></pattern></defs><rect x="8" y="12" width="98" height="145" rx="12" fill="#e9e8ff"/><rect x="111" y="12" width="98" height="145" rx="12" fill="#e2f4ff"/><rect x="214" y="12" width="98" height="145" rx="12" fill="#fff1d7"/>${hundreds}${tens}${ones}${['yüzlük','onluk','birlik'].map((label,i)=>`<text x="${57+i*103}" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#27304a">${label}</text>`).join('')}</svg>`;
  }
  function content(){let controls='',visual='',summary='';
    if(current==='fraction'){visual=fractionVisual(data,mode==='practice');controls=`<div class="control"><label for="fraction-model">Model</label><select id="fraction-model">${[['rectangle','Dikdörtgen'],['circle','Daire'],['pizza','Pizza'],['chocolate','Çikolata']].map(([value,label])=>`<option value="${value}" ${(data.model||'rectangle')===value?'selected':''}>${label}</option>`).join('')}</select></div>`+numberControl('whole','Eş parça sayısı',data.whole,1,12)+numberControl('part','Boyalı parça sayısı',data.part,0,data.whole);summary=`${data.part} parça boyalı, bütün ${data.whole} eş parça. Kesir: <strong>${data.part}/${data.whole}</strong>`;}
    if(current==='clock'){visual=clockVisual(data);controls=numberControl('hour','Saat',data.hour,1,12)+numberControl('minute','Dakika',data.minute,0,59);summary=`Dijital saat: <strong>${String(data.hour).padStart(2,'0')}:${String(data.minute).padStart(2,'0')}</strong>`;}
    if(current==='multiply'){visual=multiplyVisual(data);controls=numberControl('groups','Grup sayısı',data.groups,1,6)+numberControl('each','Her gruptaki nesne',data.each,1,10);summary=`${data.groups} grup × ${data.each} nesne = <strong>${data.groups*data.each}</strong> nesne` ;}
    if(current==='numberline'){visual=lineVisual(data,mode==='practice');controls=numberControl('start','Başlangıç sayısı',data.start,0,90)+numberControl('value','İşaretli sayı',data.value,data.start,data.start+10);summary=`İşaretli sayı <strong>${data.value}</strong>. Bir önceki ${data.value-1}, bir sonraki ${data.value+1}.`;}
    if(current==='place'){visual=placeVisual(data);controls=numberControl('hundreds','Yüzlük',data.hundreds,0,9)+numberControl('tens','Onluk',data.tens,0,9)+numberControl('ones','Birlik',data.ones,0,9);summary=`${data.hundreds} yüzlük + ${data.tens} onluk + ${data.ones} birlik = <strong>${100*data.hundreds+10*data.tens+data.ones}</strong>`;}
    if(extra[current]) return extra[current].content(data);
    return {controls,visual,summary};
  }
  function answer(){if(extra[current])return extra[current].answer(data);if(current==='fraction')return `${data.part}/${data.whole}`;if(current==='clock')return `${String(data.hour).padStart(2,'0')}:${String(data.minute).padStart(2,'0')}`;if(current==='multiply')return String(data.groups*data.each);if(current==='numberline')return String(data.value);return String(100*data.hundreds+10*data.tens+data.ones);}
  function prompt(){if(extra[current])return typeof extra[current].prompt==='function'?extra[current].prompt(data):extra[current].prompt;return {fraction:'Boyalı kısmı kesir olarak yaz. Örnek: 1/2',clock:'Saat kaç? Örnek: 08:20',multiply:`${data.groups} grupta, her grupta ${data.each} nesne var. Toplam kaç nesne var?`,numberline:'Okun gösterdiği sayı kaçtır?',place:'Bu yüzlük, onluk ve birliklerle oluşan sayı kaçtır?'}[current];}
  function rerenderPreservingFocus(){setTimeout(()=>{const active=document.activeElement;const focusedId=area.contains(active)?active.id:'';render();if(focusedId)document.getElementById(focusedId)?.focus({preventScroll:true});},0);}
  function render(){title.textContent=names[current][0];description.textContent=names[current][1];document.getElementById('tool-kicker').textContent=extra[current]?.subject || 'MATEMATİK';document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===current)));document.getElementById('explore-mode').setAttribute('aria-pressed',String(mode==='explore'));document.getElementById('practice-mode').setAttribute('aria-pressed',String(mode==='practice'));const x=content();area.innerHTML=`<div class="layout"><div class="visual">${x.visual}</div><div class="controls">${mode==='explore'?`${x.controls}<div class="summary" aria-live="polite">${x.summary}</div><p class="hint">Değeri yazıp başka bir alana geçerek modeli değiştir.</p>`:`<form id="practice-form" novalidate><p class="practice-counter">Alıştırma ${practiceIndex+1} / ${exercises[current].length}</p><p class="prompt" id="practice-prompt">${prompt()}</p><div class="control"><label for="answer">Cevabın</label><input id="answer" class="answer" type="text" autocomplete="off" aria-describedby="practice-prompt" inputmode="${['clock','fraction','syllable','circuit','english'].includes(current)?'text':'numeric'}"></div><div class="actions"><button class="action" id="check" type="submit">Kontrol et</button><button class="action secondary" id="next" type="button">Yeni alıştırma</button><button class="action secondary" id="show-hint" type="button">İpucu al</button><button class="action secondary" id="show-solution" type="button">Çözümü göster</button></div><div class="feedback" id="feedback" role="status" aria-live="polite" aria-atomic="true"></div></form>`}</div></div>`;
    area.querySelectorAll('[data-field]').forEach(input=>input.addEventListener('change',()=>{const min=Number(input.min),max=Number(input.max),n=Number(input.value);data[input.dataset.field]=Number.isFinite(n)&&input.value.trim()!==''?Math.max(min,Math.min(max,Math.trunc(n))):min;if(current==='fraction')data.part=Math.min(data.part,data.whole);if(current==='numberline')data.value=Math.max(data.start,Math.min(data.start+10,data.value));rerenderPreservingFocus();}));
    const model=area.querySelector('#fraction-model');if(model)model.addEventListener('change',()=>{data.model=model.value;rerenderPreservingFocus();});
    if(current==='clock'&&mode==='explore') {
      const svg=area.querySelector('svg');let hand=null;
      svg.style.touchAction='none';
      svg.querySelectorAll('[data-hand]').forEach(line=>{line.style.cursor='grab';});
      svg.addEventListener('pointerdown',event=>{const target=event.target.closest('[data-hand]');if(!target)return;hand=target.dataset.hand;svg.setPointerCapture(event.pointerId);event.preventDefault();});
      svg.addEventListener('pointermove',event=>{if(!hand)return;const box=svg.getBoundingClientRect(),x=(event.clientX-box.left)*280/box.width-140,y=(event.clientY-box.top)*280/box.height-140;const angle=(Math.atan2(x,-y)*180/Math.PI+360)%360;if(hand==='minute')data.minute=Math.round(angle/6)%60;else data.hour=(Math.round((angle-data.minute*.5)/30)+12)%12||12;svg.querySelector('[data-hand="hour"]').setAttribute('transform',`rotate(${(data.hour%12)*30+data.minute*.5} 140 140)`);svg.querySelector('[data-hand="minute"]').setAttribute('transform',`rotate(${data.minute*6} 140 140)`);area.querySelector('#hour').value=data.hour;area.querySelector('#minute').value=data.minute;const time=`${String(data.hour).padStart(2,'0')}:${String(data.minute).padStart(2,'0')}`;svg.setAttribute('aria-label',`Analog saat, saat ${time}`);area.querySelector('.summary').innerHTML=`Dijital saat: <strong>${time}</strong>`;});
      svg.addEventListener('pointerup',()=>{hand=null;});svg.addEventListener('pointercancel',()=>{hand=null;});
    }
    if (mode === 'practice') connectPractice();
  }

  function connectPractice() {
    const field = document.getElementById('answer');
    const result = document.getElementById('feedback');
    const show = (message, kind='') => {
      result.className = 'feedback' + (kind ? ' ' + kind : '');
      result.textContent = message;
    };
    document.getElementById('practice-form').addEventListener('submit', event => {
      event.preventDefault();
      const input = field.value.trim().toLocaleLowerCase(current === 'english' ? 'en-US' : 'tr-TR').replace(/\s/g, '');
      if (!input) {
        show('Önce bir cevap yazmayı dene.', 'error');
        field.focus({preventScroll:true});
        return;
      }
      if (answerMatches(input)) show('Cevabın doğru! ' + explanation());
      else show('Bir daha deneyebilirsin. İpucu: ' + hint(), 'error');
    });
    document.getElementById('show-hint').addEventListener('click', () => show('İpucu: ' + hint(), 'guided'));
    document.getElementById('show-solution').addEventListener('click', () => show('Çözüm: ' + explanation(), 'guided'));
    document.getElementById('next').addEventListener('click', () => {
      practiceIndex = (practiceIndex + 1) % exercises[current].length;
      data = copy(exercises[current][practiceIndex]);
      render();
      document.getElementById('answer').focus({preventScroll:true});
    });
  }

  function answerMatches(input) {
    if (current === 'clock') {
      const time = input.match(/^(\d{1,2})[:.](\d{2})$/);
      return Boolean(time && Number(time[1]) === data.hour && Number(time[2]) === data.minute);
    }
    if (current === 'fraction') {
      const fraction = input.match(/^(\d{1,6})[\/⁄](\d{1,6})$/);
      if (!fraction) return false;
      const n = Number(fraction[1]), d = Number(fraction[2]);
      return d > 0 && n * data.whole === data.part * d;
    }
    return input === answer();
  }

  function explanation() {
    const d = data;
    if (extra[current]?.explanation) return extra[current].explanation(d);
    switch (current) {
      case 'fraction': return `Bütün ${d.whole} eş parçaya ayrılmış, ${d.part} parça boyalı. Pay boyalı ${d.part} parçayı, payda bütünün ${d.whole} eş parçasını gösterir. Modeldeki kesir ${answer()}.`;
      case 'clock': return `Akrep ${d.hour} yönünden ilerler, yelkovan 12’den başlayarak ${d.minute} dakika gösterir. İkisini birlikte okuyunca saat ${answer()} olur.`;
      case 'multiply': return `Her grupta ${d.each} nesne var. ${d.groups} eş grup için ${d.groups} × ${d.each} = ${answer()} nesne sayılır.`;
      case 'numberline': return `Başlangıç ${d.start}. Ok, başlangıcın ${d.value-d.start} birim sağında. ${d.start} + ${d.value-d.start} = ${answer()}.`;
      case 'place': return `${d.hundreds} yüzlük ${100*d.hundreds}, ${d.tens} onluk ${10*d.tens}, ${d.ones} birlik ${d.ones} eder. ${100*d.hundreds} + ${10*d.tens} + ${d.ones} = ${answer()}.`;
      default: return `Cevap: ${answer()}.`;
    }
  }
  function hint(){if(extra[current])return typeof extra[current].hint==='function'?extra[current].hint(data):extra[current].hint;return {fraction:'Boyalı parça sayısı pay, toplam parça sayısı paydadır.',clock:'Kısa ibre saati, uzun ibre dakikayı gösterir.',multiply:'Eş gruplardaki nesneleri say ya da sayıları çarp.',numberline:'Çizgideki sayılar birer birer artar.',place:'Yüzlükleri 100, onlukları 10 ile çarp ve birlikleri ekle.'}[current];}
  document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.tool;back.hidden = current !== relatedTool;practiceIndex=0;data=copy(mode==='explore'?defaults[current]:exercises[current][0]);render();document.querySelector('.workspace').scrollIntoView({block:'start',behavior:'instant'});}));
  document.getElementById('explore-mode').addEventListener('click',()=>{mode='explore';data=copy(defaults[current]);render();});document.getElementById('practice-mode').addEventListener('click',()=>{mode='practice';practiceIndex=0;data=copy(exercises[current][0]);render();});document.getElementById('reset-tool').addEventListener('click',()=>{practiceIndex=0;data=copy(mode==='explore'?defaults[current]:exercises[current][0]);render();});render();
  // Paint the model before jumping to it so the guide does not move across the viewport.
  if (chosen === current) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelector('.workspace').scrollIntoView({block:'start',behavior:'instant'});
    }));
  }
})();
