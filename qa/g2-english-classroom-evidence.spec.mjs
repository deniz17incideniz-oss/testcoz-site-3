import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-classroom-pencil-card.svg",
      "Classroom objects. A: an eraser. B: a pencil. C: a notebook. D: a pencil case.",
      "B",
      "B kartında sivri uçlu kurşun kalem var"
    ],
    "1": [
      "g2-classroom-blue-chair.svg",
      "Classroom chairs. A: red chair. B: green chair. C: blue chair. D: yellow chair.",
      "C",
      "C’de mavi sandalye var"
    ],
    "3": [
      "g2-classroom-count-notebooks.svg",
      "Classroom shelf. Row 1: 4 green notebooks. Row 2: 2 yellow pencils.",
      "Four.",
      "Üst sıradaki yeşil defterleri sayınca dört (four) bulunur"
    ],
    "4": [
      "g2-classroom-which-device.svg",
      "Classroom objects and devices. A: a computer monitor. B: an open book. C: a pencil. D: scissors.",
      "A",
      "A kartında bilgisayar ekranı var"
    ],
    "6": [
      "g2-classroom-pencil-case-owners.svg",
      "Pencil cases. Ece: purple pencil case. Can: blue pencil case. Ada: red pencil case. Ali: green pencil case.",
      "Ece.",
      "Ece’nin kartında mor kalemlik var"
    ],
    "7": [
      "g2-classroom-find-window.svg",
      "Our classroom. A: a door. B: a desk. C: a chair. D: a window.",
      "D",
      "D kartında bölmeli pencere var"
    ],
    "9": [
      "g2-classroom-classroom-instruction-note.svg",
      "Teacher’s instruction. Close your book, please..",
      "Close your book.",
      "Kartta Close your book, please yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-classroom-red-crayon.svg",
      "Art lesson. A: blue crayon. B: red crayon. C: yellow crayon. D: green crayon.",
      "B",
      "B’de kırmızı pastel boya çizilmiş"
    ],
    "1": [
      "g2-classroom-count-pencils.svg",
      "On the desk. Row 1: 5 blue pencils. Row 2: 3 pink erasers.",
      "Five.",
      "Üst sırada beş mavi pencil (kurşun kalem) var"
    ],
    "3": [
      "g2-classroom-notebook-owners.svg",
      "School supplies. Lina: red notebook. Ece: blue notebook. Ada: green notebook. Can: yellow notebook.",
      "Ece’s.",
      "Ece’nin kartında mavi notebook (defter) var"
    ],
    "4": [
      "g2-classroom-classroom-furniture.svg",
      "Classroom picture cards. A: a desk. B: a computer monitor. C: a pencil case. D: scissors.",
      "A",
      "A kartında ayaklı masa/sıra var"
    ],
    "5": [
      "g2-classroom-classroom-supplies-list.svg",
      "Classroom list. Object, Number. Chairs, 8. Desks, 4. Tablets, 2.",
      "Two.",
      "Tablets satırında 2 yazıyor"
    ],
    "7": [
      "g2-classroom-request-card.svg",
      "In the classroom. Ada: Can I open the door? Teacher: Yes, you can..",
      "Open the door.",
      "Ada “Can I open the door?” diyor"
    ],
    "9": [
      "g2-classroom-two-clues-supplies.svg",
      "Object cards. A: green pencil. B: green pencil case. C: blue pencil case. D: blue pencil.",
      "B",
      "B hem green (yeşil) hem pencil case (kalemlik)"
    ]
  },
  "zor": {
    "0": [
      "g2-classroom-colour-and-object.svg",
      "Classroom cards. A: blue notebook. B: blue pencil case. C: green notebook. D: green pencil case.",
      "A",
      "A’da mavi defter (blue notebook) var"
    ],
    "1": [
      "g2-classroom-count-chairs.svg",
      "Classroom groups. Row 1: 3 yellow chairs. Row 2: 2 blue chairs.",
      "Five.",
      "Üstte üç sarı, altta iki mavi sandalye var: 3 + 2 = 5"
    ],
    "3": [
      "g2-classroom-rubber-owners.svg",
      "Erasers. Lina: pink eraser. Can: green eraser. Efe: blue eraser. Ada: yellow eraser.",
      "Efe.",
      "Efe’nin kartında mavi silgi var"
    ],
    "4": [
      "g2-classroom-classroom-stock.svg",
      "Art box. Object, Colour, Number. Pencil, Blue, 4. Crayon, Green, 2. Crayon, Red, 3.",
      "Two.",
      "Crayon ve Green olan satırda 2 yazıyor"
    ],
    "6": [
      "g2-classroom-open-close.svg",
      "Teacher’s instruction. Open your notebook. Close the door, please..",
      "Open the notebook and close the door.",
      "Kartta Open your notebook (defteri aç) ve Close the door (kapıyı kapat) yazıyor"
    ],
    "7": [
      "g2-classroom-digital-device.svg",
      "Classroom picture cards. A: purple notebook. B: an open book. C: a tablet device. D: a desk.",
      "C",
      "C kartında ekranı olan tablet var"
    ],
    "9": [
      "g2-classroom-supplies-and-colors.svg",
      "Desk list. Name, Object, Colour. Ada, Pencil, Yellow. Can, Crayon, Yellow. Lina, Pencil, Green.",
      "Ada.",
      "Ada Pencil (kurşun kalem) ve Yellow (sarı) satırında"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-classroom-count-two-groups-zor-test-2.svg",
      "Classroom objects. Row 1: 3 red notebooks. Row 2: 2 blue pencil cases.",
      "There are three red notebooks.",
      "Üst sırada üç kırmızı defter var: three red notebooks"
    ],
    "1": [
      "2-sinif-ingilizce-classroom-life-zor-test-2-soru-2.svg",
      "Classroom object cards. A: pink eraser. B: blue pencil case. C: blue pencil.",
      "B",
      "B’de mavi fermuarlı kalemlik çizilmiş"
    ],
    "3": [
      "g2-classroom-chair-choices-zor-test-2.svg",
      "Classroom chairs. Ada: green chair. Can: blue chair. Ece: red chair.",
      "Ece’s.",
      "Ece kartında kırmızı chair (sandalye) var"
    ],
    "4": [
      "g2-classroom-number-and-object-zor-test-2.svg",
      "Art supplies. Object, Colour, Number. Pencils, Green, 6. Pencils, Red, 3. Crayons, Green, 2.",
      "Six.",
      "Pencils (kalemler) ve Green (yeşil) ortak satırında 6, yani six yazıyor"
    ],
    "6": [
      "g2-classroom-what-furniture-zor-test-2.svg",
      "Classroom cards. A: a tablet. B: a yellow chair. C: scissors.",
      "B",
      "B kartında sarı sandalye var: chair, oturmak için kullanılır"
    ],
    "7": [
      "g2-classroom-permission-note-zor-test-2.svg",
      "Classroom talk. Ece: Can I close the window? Teacher: Yes, you can..",
      "The window.",
      "Ece “Can I close the window?” diyor, öğretmen izin veriyor"
    ],
    "9": [
      "g2-classroom-find-pupil-object-zor-test-2.svg",
      "Classroom list. Name, Object, Colour. Ali, Notebook, Red. Ada, Notebook, Blue. Lina, Pencil, Red.",
      "Ali.",
      "Ali’nin Object sütununda Notebook ve Colour sütununda Red yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-classroom-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} classroom-life reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-classroom-pencil-card.svg','g2-classroom-two-clues-supplies.svg','g2-classroom-classroom-stock.svg','2-sinif-ingilizce-classroom-life-zor-test-2-soru-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=classroom-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
