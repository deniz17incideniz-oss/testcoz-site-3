import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-city-food-identify-soup.svg",
      "Food cards. A: a slice of bread. B: a bowl of soup. C: a slice of cake. D: a bowl of salad.",
      "B",
      "B görselinde kâsede çorba var"
    ],
    "1": [
      "g3-city-food-identify-the-drink.svg",
      "Drinks. A: fruit juice. B: tea in a cup. C: a glass of water. D: a glass of milk.",
      "D",
      "D kartındaki bardakta süt var"
    ],
    "3": [
      "g3-city-food-meal-menu.svg",
      "Today’s meals. Breakfast: Bread and cheese. Lunch: Soup and salad. Dinner: Pasta.",
      "Soup and salad.",
      "Lunch (öğle yemeği) satırında soup (çorba) ve salad (salata) yazıyor"
    ],
    "4": [
      "g3-city-food-orders-at-cafe.svg",
      "Café orders. Ece: salad. Can: a sandwich. Ada: soup. Mert: cake.",
      "Can.",
      "Can’ın kartında sandwich (sandviç) var"
    ],
    "6": [
      "g3-city-food-which-food.svg",
      "Food cards. A: cheese. B: pasta. C: olives. D: bread.",
      "A",
      "A’da peynir resmi var"
    ],
    "7": [
      "g3-city-food-food-in-the-kitchen.svg",
      "Kitchen list. Item, Available. Milk, Yes. Tea, No. Juice, Yes.",
      "No, we haven’t.",
      "Listede Tea için No yazıyor"
    ],
    "9": [
      "g3-city-food-cafe-order-note.svg",
      "Café order. Lina: soup Efe: sandwich Both: water.",
      "They want water.",
      "“Both” ikisi de demektir"
    ]
  },
  "orta": {
    "0": [
      "g3-city-food-restaurant-meals.svg",
      "Restaurant menu. Breakfast: Bread, cheese. Lunch: Rice, salad. Dinner: Pasta, soup.",
      "Dinner.",
      "Menüde dinner (akşam yemeği) satırında hem pasta (makarna) hem soup (çorba) var"
    ],
    "1": [
      "g3-city-food-food-and-drink.svg",
      "Table orders. Ada: pancakes. Ece: a cup of tea. Lina: pasta. Can: fruit juice.",
      "Ece.",
      "Ece’nin kartında bir fincan çay var"
    ],
    "3": [
      "g3-city-food-available-dishes.svg",
      "Café today. Food, Available. Soup, Yes. Pasta, No. Sandwich, Yes.",
      "A sandwich.",
      "Available listesinde soup ve sandwich karşısında Yes, pasta karşısında No var"
    ],
    "4": [
      "g3-city-food-customer-orders.svg",
      "Order list. Name, Food, Drink. Ada, Soup, Water. Efe, Pasta, Juice. Lina, Soup, Juice.",
      "Lina.",
      "Lina’nın Food sütununda soup ve Drink sütununda juice yazıyor"
    ],
    "5": [
      "g3-city-food-food-pairs.svg",
      "Food pictures. A: pancakes. B: cake. C: salad. D: cheese.",
      "A",
      "A’da üst üste yuvarlak pankekler var"
    ],
    "7": [
      "g3-city-food-takeaway-note.svg",
      "Takeaway orders. Can: sandwich and tea Ece: salad and water.",
      "Salad and water.",
      "Takeaway (paket alım) notunda Ece’nin isteği salad ve water"
    ],
    "9": [
      "g3-city-food-meal-choices.svg",
      "Café preferences. Name, Food, Drink. Can, Pasta, Milk. Ece, Pasta, Tea. Mia, Soup, Tea.",
      "Ece.",
      "Ece pasta (makarna) ve tea (çay) istiyor"
    ]
  },
  "zor": {
    "0": [
      "g3-city-food-menu-availability.svg",
      "Café menu. Soup: Available. Sandwich: Sold out. Salad: Available.",
      "Soup and salad.",
      "Menüde Soup ve Salad için Available (mevcut), Sandwich için Sold out (tükendi) yazıyor"
    ],
    "1": [
      "g3-city-food-waiter-dialogue.svg",
      "At the restaurant. Waiter: What do you want to eat?. Lina: Some pasta, please.. Waiter: What do you want to drink?. Lina: Some water, please.",
      "Pasta and water.",
      "Lina önce pasta (makarna), sonra water (su) istiyor"
    ],
    "3": [
      "g3-city-food-bill-items.svg",
      "Table 2 bill. Item, Price. Soup, 30 TL. Salad, 20 TL. Water, 10 TL. Total, 60 TL.",
      "Salad.",
      "Hesap (bill) üzerindeki Salad (salata) satırında 20 TL yazıyor"
    ],
    "4": [
      "g3-city-food-meal-pairs.svg",
      "Meal planner. Breakfast: Bread and olives. Lunch: Sandwich and juice. Dinner: Soup and rice.",
      "Breakfast is bread and olives; lunch is sandwich and juice.",
      "Breakfast satırında bread (ekmek) ve olives (zeytin), Lunch satırında sandwich (sandviç) ve juice (meyve suyu) yazıyor"
    ],
    "6": [
      "g3-city-food-who-has-which-food.svg",
      "Lunch at the café. Ada: a bowl of soup. Mert: a slice of bread. Lina: a bowl of salad. Ece: a plate of pasta.",
      "Lina and Ada.",
      "Lina’nın kartında salad (salata), Ada’nın kartında soup (çorba) var"
    ],
    "7": [
      "g3-city-food-drink-yes-no.svg",
      "Café drinks. Drink, Available. Milk, No. Juice, Yes. Tea, Yes.",
      "Juice and tea.",
      "Milk süt için No yazıyor"
    ],
    "9": [
      "g3-city-food-takeaway-pickup.svg",
      "Takeaway slip. Order 12: soup and bread Order 13: salad and water Order 14: pasta and juice.",
      "Order 13.",
      "Paket sipariş fişinde Order 13: salad and water yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-city-food-two-clues-menu-zor-test-2.svg",
      "Lunch choices. Meal, Food, Drink. A, Soup, Tea. B, Pasta, Water. C, Soup, Water.",
      "Meal C.",
      "C satırında soup (çorba) ve water (su) birlikte bulunuyor"
    ],
    "1": [
      "g3-city-food-can-have-olives-zor-test-2.svg",
      "At breakfast. Can: Have we got any olives?. Ada: No, we haven’t.. Can: Have we got any cheese?. Ada: Yes, we have.",
      "Some cheese, but no olives.",
      "Ada olives (zeytin) için “No, we haven’t.”, cheese (peynir) için “Yes, we have.” diyor"
    ],
    "3": [
      "g3-city-food-restaurant-sold-out-zor-test-2.svg",
      "Restaurant menu. Salad: Sold out. Pasta: Available. Soup: Available.",
      "Salad.",
      "Salad (salata) için Sold out, yani tükenmiş yazıyor"
    ],
    "4": [
      "g3-city-food-order-check-zor-test-2.svg",
      "Table order. Name, Food, Drink. Can, Pasta, Tea. Ece, Soup, Water. Ada, Pasta, Juice.",
      "Ada.",
      "Ada’nın siparişinde pasta (makarna) ve juice (meyve suyu) birlikte yazıyor"
    ],
    "6": [
      "g3-city-food-drink-food-choice-zor-test-2.svg",
      "Food and drink cards. A: pasta. B: fruit juice. C: a sandwich.",
      "B",
      "B kartında meyve suyu (fruit juice) var, bu bir drink (içecek)"
    ],
    "7": [
      "g3-city-food-breakfast-lunch-dinner-zor-test-2.svg",
      "Daily menu. Breakfast: bread and cheese Lunch: rice and salad Dinner: soup and pasta.",
      "Lunch.",
      "Daily menu listesinde Lunch için rice (pilav) ve salad (salata) yazıyor"
    ],
    "9": [
      "g3-city-food-bill-dialogue-zor-test-2.svg",
      "After dinner. Customer: I am full. Thank you.. Waiter: You’re welcome.. Customer: Can I have the bill, please?.",
      "The bill.",
      "Son cümlede “Can I have the bill, please?” diyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-life-in-the-city-and-the-world-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g3-city-food-identify-soup.svg','g3-city-food-customer-orders.svg','g3-city-food-menu-availability.svg','g3-city-food-two-clues-menu-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=life-in-the-city-and-the-world&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
