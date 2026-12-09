const edits = [
  ['1-sinif-matematik-toplama-ve-cikarma-zor-test-2', 'T2-G1-MATE-TOPLAM-01', 1,
    'Bora bir kutuya 8 kırmızı, 4 mavi ve 3 sarı boncuk koyuyor. Kutuda toplam kaç boncuk olur?',
    ['12', '15', '16'], 'Önce kırmızı ve mavi boncukları topla: 8 + 4 = 12. 3 sarı boncuğu da ekleyince 12 + 3 = 15 olur.'],
  ['1-sinif-matematik-toplama-ve-cikarma-zor-test-2', 'T2-G1-MATE-TOPLAM-03', 1,
    'Oyun başında Eda’nın 11 taşı var. Önce 6 taş kazanıyor, sonra 4 taş veriyor. Sonunda kaç taşı kalır?',
    ['12', '13', '17'], 'Taş kazanınca sayı artar: 11 + 6 = 17. 4 taşı verince sayı azalır: 17 − 4 = 13.'],
  ['1-sinif-matematik-toplama-ve-cikarma-zor-test-2', 'T2-G1-MATE-TOPLAM-05', 2,
    'Bir rafta 9 kitap var. Rafın üzerinde 14 kitap olması için rafa kaç kitap daha konmalı?',
    ['4', '6', '5'], '9’dan 14’e kadar 5 adım ilerlersin. Kontrol etmek için 9 + 5 = 14 yazabilirsin.'],
  ['1-sinif-matematik-toplama-ve-cikarma-zor-test-2', 'T2-G1-MATE-TOPLAM-10', 2,
    'Ece 8 + 7 işlemini 10’a tamamlayarak yapmak istiyor. Ece nasıl düşünebilir?',
    ['8’e 1 ekler, sonra 5 ekler.', '8’e 2 ekler, sonra 7 ekler.', '8’e 2 ekler, sonra 5 ekler.'], '8’e 2 ekleyince 10 olur. 7’nin 2’sini kullandığımız için 5 kalır. 10 + 5 = 15, yani 8 + 7 = 15.'],
  ['2-sinif-matematik-islemlerden-cebirsel-dusunmeye-zor-test-2', 'T2-G2-MATE-IŞLEML-04', 0,
    'Bir panoda 4 sıra var. Her sıraya 5 kart konacak. Panoda şimdiden 13 kart varsa kaç kart daha konmalı?',
    ['7', '5', '8'], 'Pano dolunca 4 × 5 = 20 kart olur. 13 kart zaten konmuş. Eksik kart sayısı 20 − 13 = 7’dir.'],
  ['2-sinif-matematik-islemlerden-cebirsel-dusunmeye-zor-test-2', 'T2-G2-MATE-IŞLEML-10', 2,
    'Dört tabakta beşer çilek var. Aynı sayıdaki çilekleri beş tabağa eşit paylaştırırsak her tabağa kaç çilek düşer?',
    ['5', '10', '4'], 'İlk düzende toplam 4 × 5 = 20 çilek var. 20 çileği 5 tabağa eşit dağıtınca her tabağa 4 çilek düşer: 5 × 4 = 20.'],
];

export function repairEarlyMathReasoning(bank, changes) {
  for (const [slug, id, expectedKey, question, choices, explanation] of edits) {
    const item = bank.find((test) => test.slug === slug)?.questions.find((q) => q.id === id);
    if (!item || item.correctAnswer !== expectedKey || item.choices.length !== choices.length || item.visual || item.image) {
      throw new Error('Math reasoning target changed: ' + id);
    }
    const before = structuredClone(item);
    Object.assign(item, { question, choices, explanation });
    changes.push({ id, reasons: ['early_math_reasoning_and_variety'], before, after: structuredClone(item) });
  }
}
