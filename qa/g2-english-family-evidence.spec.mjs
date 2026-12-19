import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-family-lina-family.svg",
      "Lina’s family. Name, Relation. Ece, Mother. Can, Father. Ada, Sister.",
      "Ece.",
      "Mother anne demektir"
    ],
    "1": [
      "g2-family-grandma-card.svg",
      "Ali’s family. Nisa: Grandmother, grey hair. Efe: Brother, curly hair. Mert: Father, straight dark hair. Lina: Sister, blond hair.",
      "Nisa.",
      "Grandmother büyükanne (anneanne veya babaanne) demektir"
    ],
    "3": [
      "g2-family-brother-introduction.svg",
      "Family talk. Ada: This is my brother, Ali. Ece: Hello, Ali!.",
      "Ali.",
      "Ada “This is my brother, Ali” diyor"
    ],
    "4": [
      "g2-family-blond-sister.svg",
      "Ece’s family. Ada: Sister, blond hair. Can: Brother, dark curly hair. Lina: Mother, brown hair. Ali: Father, black hair.",
      "Ada.",
      "Ada’nın kartında Sister yazıyor ve saçları sarı"
    ],
    "6": [
      "g2-family-grandpa-list.svg",
      "Can’s family. Name, Relation. Mert, Grandfather. Eda, Grandmother. Ali, Brother.",
      "Mert.",
      "Grandfather büyükbaba (dede) anlamında"
    ],
    "7": [
      "g2-family-tall-family.svg",
      "Family height chart. Same baseline. Ada: 85 units high. Can: 155 units high. Ali: 113 units high. Ece: 103 units high.",
      "Can.",
      "Can’ın çubuğu diğerlerinden daha uzun"
    ],
    "9": [
      "g2-family-daughter-introduction.svg",
      "Family picture note. Nisa: This is my daughter, Ada. Ada: Hello!.",
      "Ada.",
      "Nisa “This is my daughter, Ada” diyor"
    ]
  },
  "orta": {
    "0": [
      "g2-family-grandparent-link.svg",
      "Family tree. Grandma Eda has two children: Ali and Nisa. Ali is the parent of Can, and Nisa is the parent of Ada.",
      "Eda.",
      "Can’ın ebeveyni Ali, Ali’nin annesi Grandma Eda"
    ],
    "1": [
      "g2-family-mum-two-clues.svg",
      "Mia’s family. Name, Relation, Hair. Lina, Mother, Blond. Ece, Sister, Brown. Ali, Father, Black.",
      "She has blond hair.",
      "Mother satırında Lina ve Blond yazıyor"
    ],
    "3": [
      "g2-family-sister-hair.svg",
      "Can’s family. Ece: Sister, curly brown hair. Ada: Sister, straight blond hair. Lina: Mother, straight black hair. Mert: Father, curly grey hair.",
      "Ada.",
      "Ada’nın kartında Sister yazıyor ve saçları düz sarı"
    ],
    "4": [
      "g2-family-father-dialogue.svg",
      "Family talk. Ece: Who is he? Can: He is my father, Mert..",
      "Can’s father.",
      "Can “He is my father, Mert.” diyor"
    ],
    "5": [
      "g2-family-family-members-table.svg",
      "Ada’s family. Name, Relation. Efe, Brother. Can, Brother. Ece, Mother. Nisa, Grandmother.",
      "Two.",
      "Efe ve Can satırlarında Brother yazıyor"
    ],
    "7": [
      "g2-family-family-height-pairs.svg",
      "Family height chart. Same baseline. Lina: 130 units high. Mert: 155 units high. Can: 80 units high. Ada: 110 units high.",
      "Can.",
      "Can’ın çubuğu aynı tabandan başlayıp en kısa kalıyor"
    ],
    "9": [
      "g2-family-two-family-clues.svg",
      "Lina’s family. Can: Brother, blond hair. Ada: Sister, black hair. Ece: Sister, blond hair. Mert: Father, brown hair.",
      "Ece.",
      "Ece hem Sister hem blond hair ipucuna uyuyor"
    ]
  },
  "zor": {
    "0": [
      "g2-family-grandfather-link.svg",
      "Family tree. Grandpa Can has two children: Mert and Ece. Mert is the parent of Ada, and Ece is the parent of Ali.",
      "Can.",
      "Ada’nın ebeveyni Mert, Mert’in babası Grandpa Can"
    ],
    "1": [
      "g2-family-father-two-clues.svg",
      "Ada’s family. Mert: Father, black hair. Can: Brother, black hair. Ece: Mother, blond hair. Nisa: Sister, curly brown hair.",
      "Mert.",
      "Mert’in kartında Father yazıyor ve saçları siyah"
    ],
    "3": [
      "g2-family-son-daughter-list.svg",
      "Parents and children. Parent, Child, Relation. Nisa, Ada, Daughter. Mert, Can, Son. Eda, Ali, Son.",
      "Can.",
      "Mert satırında Child (çocuk) Can ve Relation Son (erkek evlat) yazıyor"
    ],
    "4": [
      "g2-family-height-comparison.svg",
      "Family height chart. Same baseline. Ece: 140 units high. Mert: 155 units high. Ada: 95 units high. Lina: 105 units high.",
      "Mert.",
      "Mert’in çubuğu hem Ada’nın hem Ece’nin çubuğundan uzun"
    ],
    "6": [
      "g2-family-grandmother-dialogue.svg",
      "Family talk. Ada: Who is she? Lina: She is my grandmother, Eda..",
      "Her grandmother.",
      "Lina “She is my grandmother, Eda” diyor"
    ],
    "7": [
      "g2-family-hair-and-relation.svg",
      "Ali’s family. Name, Relation, Hair. Can, Father, Black. Nisa, Mother, Brown. Ece, Sister, Blond. Ada, Sister, Brown.",
      "Ada.",
      "Ada’nın Relation (aile bağı) sütununda Sister, Hair sütununda Brown yazıyor"
    ],
    "9": [
      "g2-family-blond-brother.svg",
      "Lina’s family. Ali: Brother, blond hair. Efe: Brother, black curly hair. Ece: Sister, blond hair. Mert: Father, brown hair.",
      "Ali.",
      "Ali kartında Brother ve sarı saç var"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-family-family-roles-zor-test-2.svg",
      "Ece’s family. Name, Relation. Ada, Sister. Mert, Grandfather. Nisa, Mother.",
      "Mert.",
      "Mert satırında Grandfather (büyükbaba) yazıyor"
    ],
    "1": [
      "g2-family-mother-hair-zor-test-2.svg",
      "Ali’s family. Lina: Mother, blond hair. Can: Brother, curly brown hair. Ada: Sister, black hair.",
      "She has blond hair.",
      "Lina’nın kartında Mother yazıyor ve sarı saçlı"
    ],
    "3": [
      "g2-family-grandma-of-two-zor-test-2.svg",
      "Family tree. Grandma Nisa has two children: Can and Ece. Can is the parent of Ali, and Ece is the parent of Ada.",
      "Ali’s and Ada’s.",
      "Nisa’nın çocukları Can ve Ece; onların çocukları Ali ve Ada"
    ],
    "4": [
      "g2-family-describe-grandpa-zor-test-2.svg",
      "Ada’s family. Relation, Hair. Grandfather, Grey. Father, Black. Brother, Blond.",
      "He has grey hair.",
      "Grandfather satırında Grey yazıyor"
    ],
    "6": [
      "g2-family-compare-family-zor-test-2.svg",
      "Family height chart. Same baseline. Ali: 95 units high. Nisa: 138 units high. Can: 150 units high.",
      "Ali.",
      "Ali’nin çubuğu Nisa ve Can’ın çubuklarından kısa"
    ],
    "7": [
      "g2-family-daughter-son-talk-zor-test-2.svg",
      "Family talk. Can: This is my son, Efe. Nisa: And this is my daughter, Ada..",
      "Efe: Can’s son; Ada: Nisa’s daughter.",
      "Can Efe’yi son (erkek evlat), Nisa Ada’yı daughter (kız evlat) diye tanıtıyor"
    ],
    "9": [
      "g2-family-sister-role-zor-test-2.svg",
      "Ece’s family. Ali: Brother, blond hair. Ada: Sister, blond hair. Nisa: Mother, black hair.",
      "She is Ece’s sister and has blond hair.",
      "Ada’nın kartında Sister yazıyor ve saçları sarı"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-family-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} family-life reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
    await page.route('https://**/*', r=>r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla', exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const clue=selected[i];
      if (clue) {
        const [name,alt,key]=clue;
        expect(q.choices[q.correctAnswer]).toBe(key);
        const pic=page.locator('#questionArea img.question-image');
        await expect(pic).toHaveAttribute('src','images/tests/'+name);
        await expect(pic).toHaveAttribute('alt',alt);
        await expect.poll(()=>pic.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
        const box=await pic.boundingBox();
        expect(box.width).toBeGreaterThan(225);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (['g2-family-grandma-card.svg','g2-family-two-family-clues.svg','g2-family-height-comparison.svg','g2-family-grandma-of-two-zor-test-2.svg'].includes(name)) {
          const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(a.violations).toEqual([]);
        }
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${name}.png`});
        }
      }
      await page.locator(`[data-choice="${clue ? (q.correctAnswer+1)%q.choices.length : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    await expect(page.locator('.wrong-item')).toHaveCount(rows.length);
    for (const [idx,[name,,key,reason]] of rows.entries()) {
      const item=page.locator('.wrong-item').nth(idx);
      await expect(item.locator('.val-correct')).toHaveText(key);
      await expect(item).toContainText(reason,{ignoreCase:true});
      await expect(item.locator('img.question-image')).toHaveAttribute('src','images/tests/'+name);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  });

  test(`${level} printed worksheet preserves the same diagram`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=family-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const all=page.locator('#questions img.question-image');
    await expect(all).toHaveCount(model.questions.filter(q=>q.image).length);
    for (const [name,alt] of rows) {
      const pic=all.and(page.locator(`img[src$="/${name}"]`));
      await expect(pic).toHaveAttribute('alt',alt);
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(()=>pic.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
    }
  });
}
