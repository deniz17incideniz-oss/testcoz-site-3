(function () {
  const params=new URLSearchParams(location.search),grade=params.get('sinif'),subject=params.get('ders');
  const allowed={1:['matematik','turkce','hayat-bilgisi','ingilizce'],2:['matematik','turkce','hayat-bilgisi','ingilizce'],3:['matematik','turkce','hayat-bilgisi','fen-bilimleri','ingilizce'],4:['matematik','turkce','hayat-bilgisi','fen-bilimleri','sosyal-bilgiler','ingilizce']};
  const files=allowed[grade]?.includes(subject)?(grade==='4'?['data/tests/4-tum-dersler.js',...(subject==='matematik'?['data/tests/4-matematik-zaman-olcme.js','data/tests/4-z-gemini-vetted.js','data/tests/4-z-madlen-verified.js']:[])]:['data/tests/'+grade+'-'+subject+'.js']):[];
  if(allowed[grade]?.includes(subject)) files.push('data/runtime/zor-test2-'+grade+'-'+subject+'.js');
  if ((grade==='2'||grade==='3') && subject==='hayat-bilgisi' && (params.get('test')||'1')==='1') files.push('data/tests/zy-safety-hotfix.js');
  if (grade==='1' && subject==='hayat-bilgisi' && (params.get('test')||'1')==='1') files.push('data/tests/zyz-school-hotfix.js');
  if (grade==='1' && subject==='hayat-bilgisi' && (params.get('test')||'1')==='1') files.push('data/tests/zyz2-grade1-safety.js');
  if(files.length) files.unshift('data/runtime/image-dimensions.js');
  function load(src){return new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.body.appendChild(script);});}
  const runner=document.currentScript.dataset.worksheet==='true'?'js/worksheet.js':'js/test-runner.js';
  // Download independent assets together, retaining the execution order below.
  for (const src of [...files, runner]) {
    const hint = document.createElement('link');
    hint.rel = 'preload';
    hint.as = 'script';
    hint.href = src;
    document.head.appendChild(hint);
  }
  (async()=>{try{for(const file of files)await load(file);await load(runner);}catch{document.getElementById('testPending')?.remove();document.getElementById('testTitle').textContent='Test yüklenemedi';document.getElementById('testSubtitle').textContent='Bağlantını kontrol edip sayfayı yeniden açabilirsin.';const status=document.getElementById('status');if(status)status.textContent='Test yüklenemedi. Bağlantını kontrol edip sayfayı yeniden açabilirsin.';}})();
})();
