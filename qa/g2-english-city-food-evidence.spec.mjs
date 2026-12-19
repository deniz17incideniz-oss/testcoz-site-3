import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-city-food-banana-card.svg",
      "Fruit cards. A: a pear. B: a banana. C: an orange. D: an apple.",
      "B",
      "B’de uzun ve kıvrımlı sarı muz var"
    ],
    "1": [
      "g2-city-food-carrot-card.svg",
      "Food cards. A: a potato. B: a cucumber. C: a carrot. D: a slice of bread.",
      "C",
      "C’de turuncu renkli havuç çizilmiş"
    ],
    "3": [
      "g2-city-food-breakfast-menu.svg",
      "Today’s meals. Breakfast: Eggs, bread. Lunch: Fish, potatoes. Dinner: Chicken, carrots.",
      "Eggs and bread.",
      "Breakfast (kahvaltı) satırında eggs ve bread yazıyor"
    ],
    "4": [
      "g2-city-food-food-preferences.svg",
      "Food survey. Name, Likes. Can, Apples. Ece, Bananas. Ada, Oranges.",
      "Ece.",
      "Ece satırında Bananas yazıyor"
    ],
    "6": [
      "g2-city-food-bread-card.svg",
      "Food pictures. A: a slice of bread. B: an egg. C: a pear. D: a carrot.",
      "A",
      "A’da dilim ekmek var"
    ],
    "7": [
      "g2-city-food-asking-for-water.svg",
      "At the table. Ada: Can I have some water? Can: Yes, you can..",
      "Water.",
      "Ada “Can I have some water?” diye soruyor"
    ],
    "9": [
      "g2-city-food-drink-list.svg",
      "Drinks at home. Drink, Have got. Milk, Yes. Ayran, Yes. Tea, No.",
      "Tea.",
      "Tea (çay) satırında No yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-city-food-lunch-choice.svg",
      "Lunch menu. Plate A: Chicken, beans. Plate B: Fish, carrots. Plate C: Eggs, bread.",
      "Plate B.",
      "Plate B satırında Fish (balık) ve carrots (havuç) birlikte yazıyor."
    ],
    "1": [
      "g2-city-food-pear-not-apple.svg",
      "Fruit pictures. A: an orange. B: an apple. C: a bunch of grapes. D: a pear.",
      "D",
      "D’de üstü dar, altı geniş armut var"
    ],
    "3": [
      "g2-city-food-likes-and-dislikes.svg",
      "Food preferences. Name, Apples, Carrots. Ali, Yes, No. Ece, Yes, Yes. Ada, No, Yes.",
      "Ece.",
      "Ece’nin Apples ve Carrots sütunlarında Yes var"
    ],
    "4": [
      "g2-city-food-polite-bread-request.svg",
      "Lunch talk. Can: Can I have some bread? Mia: Yes, you can..",
      "Bread.",
      "Can “Can I have some bread?” diyor"
    ],
    "5": [
      "g2-city-food-fruit-in-kitchen.svg",
      "Kitchen list. Food, Number. Banana, 0. Orange, 3. Pear, 2.",
      "Yes, there are.",
      "Orange satırında 3 yazıyor"
    ],
    "7": [
      "g2-city-food-meal-pairs.svg",
      "Family meals. Breakfast: Bread, eggs. Lunch: Meat, potatoes. Dinner: Fish, broccoli.",
      "Dinner.",
      "Dinner akşam yemeği satırında Fish ve broccoli (brokoli) yazıyor."
    ],
    "9": [
      "g2-city-food-food-drink-match.svg",
      "Table orders. Name, Food, Drink. Lina, Chicken, Ayran. Can, Chicken, Water. Ece, Fish, Ayran.",
      "Lina.",
      "Lina’nın Food sütununda Chicken (tavuk), Drink sütununda Ayran yazıyor"
    ]
  },
  "zor": {
    "0": [
      "g2-city-food-two-fruit-clues.svg",
      "Shopping baskets. A: apple, banana, carrot. B: pear, banana, bread. C: apple, orange, bread. D: banana, orange, egg.",
      "A",
      "A’da apple (elma) ve banana (muz) birlikte çizilmiş"
    ],
    "1": [
      "g2-city-food-likes-three-foods.svg",
      "Food survey. Name, Beans, Eggs. Ada, Yes, No. Can, No, Yes. Lina, Yes, Yes.",
      "Ada.",
      "Ada satırında Beans için Yes (evet), Eggs için No (hayır) yazıyor"
    ],
    "3": [
      "g2-city-food-dinner-table.svg",
      "Meal menu. Breakfast: Eggs, milk. Lunch: Meat, carrots. Dinner: Fish, potatoes.",
      "Potatoes.",
      "Dinner (akşam yemeği) satırında Fish ve Potatoes (patatesler) birlikte"
    ],
    "4": [
      "g2-city-food-orange-and-pear.svg",
      "Fruit baskets. Ali: orange, apple. Ece: pear, banana. Can: orange, pear. Lina: apple, banana.",
      "Can.",
      "Can kartında orange (portakal) ve pear (armut) birlikte"
    ],
    "6": [
      "g2-city-food-asking-for-milk.svg",
      "At breakfast. Lina: Can I have some milk? Ada: Yes, you can..",
      "Milk.",
      "Lina “Can I have some milk?” diyor"
    ],
    "7": [
      "g2-city-food-fridge-stock.svg",
      "In the fridge. Item, Number. Eggs, 4. Pears, 0. Carrots, 2.",
      "No, there aren’t.",
      "Pears (armutlar) satırında 0 yazıyor"
    ],
    "9": [
      "g2-city-food-drink-preference-table.svg",
      "Drink survey. Name, Milk, Ayran. Mert, No, Yes. Lina, Yes, Yes. Can, Yes, No.",
      "Mert.",
      "Mert’in Ayran sütununda Yes, Milk sütununda No yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-city-food-banana-bread-pair-zor-test-2.svg",
      "Shopping baskets. A: banana, egg. B: banana, bread. C: pear, bread.",
      "B",
      "B’de sarı muz ve dilim ekmek var"
    ],
    "1": [
      "g2-city-food-three-meal-choices-zor-test-2.svg",
      "Meal list. Meal, Food, Drink. Breakfast, Eggs, Milk. Lunch, Chicken, Ayran. Dinner, Fish, Water.",
      "Chicken and ayran.",
      "Lunch öğle yemeğidir"
    ],
    "3": [
      "g2-city-food-vegetable-card-zor-test-2.svg",
      "Food cards. A: a carrot. B: a pear. C: an orange.",
      "A",
      "A’da havuç (carrot) var"
    ],
    "4": [
      "g2-city-food-no-carrots-zor-test-2.svg",
      "Food preferences. Name, Carrots, Beans. Ece, No, Yes. Ada, Yes, Yes. Can, No, No.",
      "Ece.",
      "Ece satırında Beans Yes, Carrots No"
    ],
    "6": [
      "g2-city-food-kitchen-counts-zor-test-2.svg",
      "Kitchen list. Food, Number. Apples, 2. Bananas, 0. Eggs, 6.",
      "There are two apples.",
      "Apples satırında 2, Bananas satırında 0, Eggs satırında 6 yazıyor"
    ],
    "7": [
      "g2-city-food-food-and-drink-talk-zor-test-2.svg",
      "At lunch. Can: I’ve got some bread. Ece: I’ve got some water..",
      "Can: bread; Ece: water.",
      "Can “I’ve got some bread” diyor"
    ],
    "9": [
      "g2-city-food-two-foods-not-fruit-zor-test-2.svg",
      "Food baskets. A: apple, egg. B: bread, carrot. C: pear, banana.",
      "B",
      "B’de bread (ekmek) ile carrot (havuç) çizilmiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-life-in-the-city-and-the-world-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} life-in-the-city-and-the-world reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-city-food-banana-card.svg','g2-city-food-carrot-card.svg','g2-city-food-two-fruit-clues.svg','g2-city-food-banana-bread-pair-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=life-in-the-city-and-the-world&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
