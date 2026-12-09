const rows = [
  [
    '“Ata, boya kalemlerini arkadaşlarıyla seve seve paylaştı. Arkadaşları ona cömert davrandığını söyledi.”\n“Cömert” sözcüğünün karşıt anlamlısı hangisidir?',
    ['Cimri','Cesur','Sabırlı'],0,
    'Cömert kişi elindekini paylaşmaya isteklidir. Cimri kişi ise paylaşmak ya da harcamak istemez.'
  ],
  [
    '“Komşumuza çay ikram ettik.”\nHangi cümlede “çay” aynı biçimde yazılmış, fakat başka bir anlamda kullanılmıştır?',
    ['Komşular bardaklarına çay koydu.','Köyün yakınındaki çay taşınca köprü kapandı.','Sıcak çayın yanında kurabiye yedik.'],1,
    'İlk cümlede ve içecekle ilgili seçeneklerde çay içilir. Köprüyle ilgili cümlede “çay” küçük bir akarsuyun adıdır. Böyle sözcüklere eş sesli denir.'
  ],
  [
    '“Arkadaşının üzüldüğünü gören Zeynep ona içini ısıtan sözler söyledi.”\n“İçini ısıtan” ifadesi burada ne anlama gelir?',
    ['Sözler havayı ısıtmıştır.','Sözler çok yüksek sesle söylenmiştir.','Sözler arkadaşını duygulandırıp ona iyi gelmiştir.'],2,
    'Burada ölçülen bir sıcaklık yoktur. Zeynep’in sözleri arkadaşına iyi geldiği için “içini ısıtan” sözü mecaz anlamda kullanılır.'
  ],
  [
    'Sınıf panosuna üç başlık yazıldı: “Paylaşma”, “Sabır”, “Saygı”.\nBu başlıklar sözlük sırasına göre nasıl dizilir?',
    ['Paylaşma → Sabır → Saygı','Paylaşma → Saygı → Sabır','Saygı → Sabır → Paylaşma'],0,
    'P, S’den önce gelir. “Sabır” ve “Saygı” aynı iki harfle başlar; üçüncü harf olan b, y’den önce geldiği için Sabır öndedir.'
  ],
  [
    '“Öğretmen, birbirimizi anlamaya çalışmanın büyük yararı olduğunu söyledi.”\n“Yarar” yerine hangisi yazılırsa cümlenin anlamı korunur?',
    ['Zarar','Fayda','Neden'],1,
    'Yarar ve fayda eş anlamlıdır. Zarar bunun karşıtıdır; neden ise bir olayın niçin gerçekleştiğini anlatır.'
  ],
  [
    '“Berk, oyunda yanlışlıkla arkadaşının sırasını aldı. Bunu fark edince bir adım geri çekildi ve ‘Kusura bakma,’ dedi.”\nBerk’in sözü hangi amaçla söylenmiştir?',
    ['Oyunun kurallarını yeniden anlatmak','Oyun sırasını kendine almak','Yaptığı hata için özür dilemek'],2,
    'Berk yanlışlıkla arkadaşının sırasını aldığını fark eder. “Kusura bakma” diyerek hatası için özür diler.'
  ],
  [
    '“Sena, arkadaşının sözünü kesmeden onu dinledi, sonra da onun fikrini kendi sözleriyle anlattı.”\nSena’nın neyi önemsediğini gösteren en güçlü ipucu hangisidir?',
    ['Arkadaşının fikrini dinleyip anladığını göstermesi','Arkadaşından önce konuşmaya başlaması','Arkadaşını kendi fikrine razı etmesi'],0,
    'Arkadaşının sözünü kesmeden dinlemesi arkadaşına söz hakkı tanıdığını, fikri yeniden anlatması ise onu anlamaya çalıştığını gösterir.'
  ],
  [
    '“Can, hasta komşusuna bir armağan götürdü.”\n“Armağan” sözcüğü bu cümlede ne anlama gelir?',
    ['Ödünç alınan eşya','Hediye','Emanet'],1,
    'Can, komşusuna vermek için bir hediye götürmüştür. “Armağan” ve “hediye” eş anlamlıdır. Emanet ise bir süre korunması için bırakılan eşyadır.'
  ],
  [
    '“Sınıftaki öğrenciler yardım kutusuna kitaplar bıraktı.”\n“Kitaplar” sözcüğündeki “-lar” eki hangi bilgiyi verir?',
    ['Kitapların kime ait olduğunu','Kitapların ne zaman bırakıldığını','Birden fazla kitap bırakıldığını'],2,
    '“-Lar” çoğul ekidir. Bırakılan kitabın birden fazla olduğunu söyler ama tam sayıyı, sahibini ya da zamanı belirtmez.'
  ],
  [
    '“Eylül, öğretmenin masasında bir kalem buldu. Kalemin kimin olduğunu bilmiyordu. Öğle arasında arkadaşlarına sorup sahibini buldu ve kalemi geri verdi.”\nEylül’ün dürüst davrandığını en açık gösteren olay hangisidir?',
    ['Sahibini bulup kalemi geri vermesi','Kalemi öğretmenin masasında bulması','Öğle arasına çıkması'],0,
    'Bir eşyayı tesadüfen bulmak tek başına dürüstlük göstergesi değildir. Eylül, kendisine ait olmadığını bildiği kalemin sahibini arayıp geri vermiştir.'
  ],
];

export function repairValuesTurkishHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '3-sinif-turkce-degerlerimizle-yasiyoruz-zor-test-2');
  for (const [i,[question,choices,correctAnswer,explanation]] of rows.entries()) {
    const id = 'T2-G3-TÜRK-DEĞERL-' + String(i+1).padStart(2,'0');
    const current = test?.questions[i];
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 3) {
      throw new Error('Values Turkish revision target changed: ' + id);
    }
    const before = structuredClone(current);
    Object.assign(current,{question,choices,correctAnswer,explanation});
    changes.push({id,reasons:['values_theme_and_contextual_vocabulary'],before,after:structuredClone(current)});
  }
}
