import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-family-family-age.svg",
      "Lina’s family. Name, Relation, Age. Ada, Mum, 35. Can, Dad, 37. Ece, Sister, 10.",
      "Thirty-five.",
      "Lina’nın ailesi tablosunda Mum (anne) Ada, Age (yaş) 35"
    ],
    "1": [
      "g3-family-wash-the-dishes.svg",
      "Chore cards. A: a made bed. B: dishes in a sink. C: a rubbish bin. D: a cooking pot.",
      "B",
      "B’de lavaboda tabaklar var"
    ],
    "3": [
      "g3-family-daily-routine.svg",
      "Can’s morning. Time, Activity. 7:00, Wake up. 7:30, Have breakfast. 8:00, Go to school.",
      "He has breakfast.",
      "7:30, half past seven demektir"
    ],
    "4": [
      "g3-family-who-is-cousin.svg",
      "Family tree. Grandma Nisa has two children: Ali and Eda. Ali is the parent of Can, and Eda is the parent of Lina.",
      "Lina.",
      "Şemada Ali ve Eda kardeş; çocukları Can ve Lina"
    ],
    "6": [
      "g3-family-choose-the-hobby.svg",
      "Hobbies. A: a basketball. B: a chessboard. C: a guitar. D: a piano keyboard.",
      "B",
      "B’de kareli satranç tahtası ve taşlar var"
    ],
    "7": [
      "g3-family-abilities-list.svg",
      "Family abilities. Name, Can. Mum, Swim. Dad, Cook. Ece, Play chess.",
      "Mum.",
      "Can sütununda Mum (anne) için Swim (yüzmek) yazıyor"
    ],
    "9": [
      "g3-family-chores-today.svg",
      "Family chores. Mum: a rubbish bin. Dad: dishes in a sink. Ada: a bed. Efe: a broom.",
      "Ada.",
      "Ada kartında yatak resmi var"
    ]
  },
  "orta": {
    "0": [
      "g3-family-two-generations.svg",
      "Family tree. Grandpa Mert has two children: Ece and Can. Ece is the parent of Ada, and Can is the parent of Deniz.",
      "Grandpa Mert.",
      "Şemaya göre Ece, Ada’nın ebeveyni; Mert, Ece’nin ebeveyni"
    ],
    "1": [
      "g3-family-ages-and-relations.svg",
      "Efe’s family. Name, Relation, Age. Lina, Cousin, 9. Can, Uncle, 40. Ece, Aunt, 38.",
      "His aunt is thirty-eight.",
      "Tabloda aunt (teyze/hala) Ece, 38 yaşında"
    ],
    "3": [
      "g3-family-routine-times.svg",
      "Ece’s day. Time, Activity. 7:00, Wake up. 8:00, Go to school. 16:00, Do homework. 20:00, Read a book.",
      "She does homework.",
      "Çizelgede 16:00 (öğleden sonra dört), do homework (ödev yapmak) ile eşleşiyor"
    ],
    "4": [
      "g3-family-two-hobby-cards.svg",
      "Family hobbies. Ali: a guitar. Ada: a swimmer. Ece: a piano keyboard. Can: a basketball.",
      "Ece.",
      "Ece kartında piyano tuşları çizilmiş"
    ],
    "5": [
      "g3-family-weekly-chores.svg",
      "Ali’s weekly plan. Day, Chore. Mon, Make the bed. Tue, Wash dishes. Wed, Make the bed. Thu, Make the bed.",
      "Three days.",
      "Make the bed, yatağı toplamak demektir"
    ],
    "7": [
      "g3-family-family-dinner.svg",
      "Dinner plan. Dad: prepare dinner. Mum: wash the dishes. Ada: clean the table..",
      "Dad.",
      "Duyuruda dad (baba) için prepare dinner (akşam yemeğini hazırlamak) yazıyor"
    ],
    "9": [
      "g3-family-can-and-cannot.svg",
      "Family abilities. Name, Swim, Play chess. Ada, Yes, No. Can, Yes, Yes. Mia, No, Yes.",
      "Can.",
      "Can’ın iki sütununda da Yes yazıyor: yüzebilir ve satranç oynayabilir"
    ]
  },
  "zor": {
    "0": [
      "g3-family-cousins-and-parents.svg",
      "Family tree. Grandma Ece has two children: Lina and Mert. Lina is the parent of Ada, and Mert is the parent of Can.",
      "Lina and Can.",
      "Şemada Lina’nın çocuğu Ada, Mert’in çocuğu Can"
    ],
    "1": [
      "g3-family-chores-and-days.svg",
      "Family chore plan. Person, Monday, Tuesday. Dad, Cook, Wash dishes. Mum, Clean room, Cook. Lina, Make bed, Make bed.",
      "He cooks on Monday and washes dishes on Tuesday.",
      "Dad satırında Monday (Pazartesi) cook, Tuesday (Salı) wash dishes yazıyor"
    ],
    "3": [
      "g3-family-who-can-do-both.svg",
      "Family hobbies. Name, Swim, Play guitar. Ece, No, Yes. Can, Yes, Yes. Ada, Yes, No.",
      "Can.",
      "Can’ın Swim (yüzmek) ve Play guitar (gitar çalmak) sütunları Yes"
    ],
    "4": [
      "g3-family-hobby-clues.svg",
      "Family hobby cards. Eda: a piano keyboard. Can: a chessboard. Lina: a guitar. Ali: a swimmer.",
      "Eda and Lina.",
      "Eda’nın piyanosu, Lina’nın gitarı var"
    ],
    "6": [
      "g3-family-morning-activities.svg",
      "Before school. Time, Mia, Can. 7:00, Wake up, Wake up. 7:15, Wash face, Have breakfast. 7:30, Have breakfast, Brush teeth.",
      "Mia washes her face and Can has breakfast.",
      "7:15 satırında Mia wash face (yüzünü yıkamak), Can have breakfast (kahvaltı etmek)"
    ],
    "7": [
      "g3-family-help-with-chores.svg",
      "At home. Dad: Could you help me?. Ada: Of course. What can I do?. Dad: Wash the dishes, please..",
      "Wash the dishes.",
      "Dad yardım istiyor ve son cümlede “Wash the dishes, please.” diyor"
    ],
    "9": [
      "g3-family-weekly-reading.svg",
      "Efe’s week. Day, Read a book. Mon, Yes. Tue, Yes. Wed, Yes. Thu, Yes. Fri, Yes. Sat, Yes. Sun, Yes.",
      "Efe reads a book every day.",
      "Pazartesiden pazara yedi günün tamamında Yes yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-family-aunts-and-uncles-zor-test-2.svg",
      "Family tree. Grandpa Bora has two children: Eda and Mert. Eda is the parent of Mia, and Mert is the parent of Efe.",
      "Mia and Efe.",
      "Şemada Bora’nın çocukları Eda ve Mert, onların çocukları Mia ve Efe"
    ],
    "1": [
      "g3-family-family-age-check-zor-test-2.svg",
      "Ada’s family. Name, Relation, Age. Mert, Dad, 36. Lina, Aunt, 41. Can, Cousin, 10.",
      "Forty-one.",
      "Ada’nın Aunt (teyze/hala) satırında Lina ve yaş 41 yazıyor"
    ],
    "3": [
      "g3-family-abilities-with-but-zor-test-2.svg",
      "Family abilities. Name, Cook, Swim. Eda, Yes, Yes. Ali, Yes, No. Mert, No, Yes.",
      "Ali.",
      "Ali’nin Cook sütunu Yes, Swim sütunu No"
    ],
    "4": [
      "g3-family-after-school-times-zor-test-2.svg",
      "After school. Time, Activity. 15:00, Go home. 16:00, Do homework. 18:00, Have dinner. 20:00, Read a book.",
      "Read a book.",
      "Akşam yemeği 18:00’da, kitap okuma 20:00’da"
    ],
    "5": [
      "3-sinif-ingilizce-family-life-zor-test-2-soru-6.svg",
      "Family chores. Efe: a bed. Ada: dishes in a sink. Mert: a cooking pot.",
      "Ada.",
      "Ada kartında lavaboda tabaklar var"
    ],
    "7": [
      "g3-family-request-at-dinner-zor-test-2.svg",
      "At dinner. Can: Can I have some water, please?. Mum: Of course.. Can: Thank you!.",
      "Some water.",
      "Can “Can I have some water, please?” diyor"
    ],
    "9": [
      "g3-family-frequency-check-zor-test-2.svg",
      "Lina’s hobbies. Day, Play chess. Mon, Yes. Tue, No. Wed, Yes. Thu, No. Fri, Yes.",
      "She plays chess on three days.",
      "Mon (Pzt), Wed (Çrş), Fri (Cuma) satırlarında Yes"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-family-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g3-family-who-is-cousin.svg','g3-family-two-generations.svg','g3-family-cousins-and-parents.svg','3-sinif-ingilizce-family-life-zor-test-2-soru-6.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=family-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
