const replacements = [
  [1,
    'Dört eş uzunluktaki kurdelenin sırasıyla 3/4’ü, 3/6’sı, 3/8’i ve 3/10’u kullanılıyor. Geriye en uzun parça hangi kurdeleden kalır?',
    '3/10’u kullanılan kurdeleden',
    ['3/4’ü kullanılan kurdeleden','3/6’sı kullanılan kurdeleden','3/8’i kullanılan kurdeleden'],
    'Paylar eşitken payda büyüdükçe parçalar küçülür. En küçük kullanılan miktar 3/10’dur. En az kullanılan kurdeleden en uzun parça kalır.'],
  [2,
    'Ada’nın 2 tam 3/8 metre ipi var. Burak’ın ipi 19/8 metre, Cem’in ipi 21/8 metre. Hangi iki çocuğun ipi aynı uzunluktadır?',
    'Ada ile Burak',
    ['Ada ile Cem','Burak ile Cem','Hiçbirinin ipi aynı uzunlukta değildir.'],
    'İki tam 16/8 metredir. 16/8 + 3/8 = 19/8 olduğundan Ada’nın ipi Burak’ınkiyle eşit, Cem’inkinden kısadır.'],
  [3,
    'Bir sayı doğrusunda 1 ile 2 arasında dört eş aralık var. 1’den sağa doğru sayıldığında birinci işaret mavi, üçüncü işaret kırmızıdır. İki işaretin arasındaki uzaklık kaç birimdir?',
    '2/4',
    ['1/4','3/4','4/4'],
    'Her aralık 1/4 birimdir. Birinci işaretten üçüncüye geçmek için iki aralık ilerlenir. Uzaklık 1/4 + 1/4 = 2/4 birimdir.'],
  [7,
    '12 eş bölmeli bir panonun 5 bölmesi masallara, 3 bölmesi şiirlere ayrılıyor. Masal ve şiir bölmelerinin sayısı eşit olsun diye masallardan bir bölme şiirlere veriliyor. Bu değişiklikten sonra şiirler bütün panonun kaçta kaçını kaplar?',
    '4/12',
    ['3/12','5/12','4/8'],
    'Şiirlerin üç bölmesine bir bölme eklenince dört bölme olur. Bütün pano hâlâ 12 eş bölmedir; payda değişmez. Şiirler panonun 4/12’sini kaplar.'],
  [9,
    'Mavi kutuda 24, yeşil kutuda 18 boncuk var. Mavi kutudaki boncukların 1/4’ü, yeşil kutudakilerin 1/3’ü bir bileklik için ayrılıyor. Hangi ifade doğrudur?',
    'İki kutudan eşit sayıda boncuk ayrılır.',
    ['Yeşil kutudan iki boncuk fazla ayrılır.','Mavi kutudan iki boncuk fazla ayrılır.','Yeşil kutudan üç boncuk fazla ayrılır.'],
    'Mavi kutudan 24 ÷ 4 = 6, yeşil kutudan 18 ÷ 3 = 6 boncuk ayrılır. Kesirler farklı olsa da kutulardaki toplamlar da farklı olduğu için ayrılan sayılar eşittir.'],
  [10,
    'Bir oyunda 6 eş parça bir tam oluşturuyor. Ege üç turda sırasıyla 5, 2 ve 4 parça kazandı. Kazandığı parçaları birleştirince iki tamı tamamlamak için kaç parça daha gerekir?',
    '1 parça',
    ['2 parça','3 parça','5 parça'],
    'Ege 5 + 2 + 4 = 11 parça kazandı. İki tam 6 + 6 = 12 parçadır. Aradaki fark 12 − 11 = 1 parçadır.'],
];

export function repairFractionsHardTwo(bank, changes) {
  const test = bank.find(t => t.slug === '4-sinif-matematik-kesirler-zor-test-2');
  for (const [number, question, answer, distractors, explanation] of replacements) {
    const current = test?.questions[number - 1];
    const id = 'T2-G4-MATE-ÇIKARM-' + String(number).padStart(2, '0');
    if (!current || current.id !== id || current.image || current.visual || current.choices.length !== 4) {
      throw new Error('Fractions revision target changed: ' + id);
    }
    const before = structuredClone(current);
    const choices = distractors.slice();
    choices.splice(current.correctAnswer, 0, answer);
    Object.assign(current, { question, choices, explanation });
    changes.push({ id, reasons: ['distinct_hard_fractions_practice'], before, after: structuredClone(current) });
  }
}
