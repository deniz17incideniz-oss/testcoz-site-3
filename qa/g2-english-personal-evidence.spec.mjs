import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-personal-coat-card.svg",
      "Clothes. A: a skirt. B: a coat. C: socks. D: boots.",
      "B",
      "B kartında uzun kollu mont (coat) var"
    ],
    "1": [
      "g2-personal-face-parts.svg",
      "Parts of the face. A points to the eyebrow; B to the eye; C to the nose; D to the chin.",
      "C",
      "C çizgisi burnu gösteriyor"
    ],
    "3": [
      "g2-personal-birthday-ages.svg",
      "Birthday cards. Name, Age. Ada, 7. Can, 8. Ece, 9.",
      "Ece.",
      "Age yaş demek"
    ],
    "4": [
      "g2-personal-rain-weather.svg",
      "Weather cards. A: snowy. B: sunny. C: rainy. D: windy.",
      "C",
      "C kartında yağmur damlaları var"
    ],
    "6": [
      "g2-personal-clothes-owners.svg",
      "Clothes. Ali: boots. Ada: a jumper. Lina: a skirt. Ece: a coat.",
      "Ada.",
      "Ada’nın kartında kazak var"
    ],
    "7": [
      "g2-personal-birthday-greeting.svg",
      "Birthday talk. Can: Happy birthday, Ece! Ece: Thank you!.",
      "Thank you!",
      "Can Happy birthday (doğum günün kutlu olsun) diyor"
    ],
    "9": [
      "g2-personal-week-plan.svg",
      "My week. Day, Weather. Monday, Sunny. Tuesday, Rainy. Wednesday, Windy.",
      "Wednesday.",
      "Windy (rüzgârlı) Wednesday satırında yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-personal-pair-of-socks.svg",
      "Clothes cards. A: boots. B: socks. C: jeans. D: a coat.",
      "B",
      "B kartında iki çorap var"
    ],
    "1": [
      "g2-personal-hair-cards.svg",
      "Friends. Lina: curly dark hair. Can: straight brown hair. Ece: straight dark hair. Ali: straight light hair.",
      "Lina.",
      "Lina’nın saçları kıvırcık çizilmiş"
    ],
    "3": [
      "g2-personal-birthday-week.svg",
      "Birthday week. Name, Day, Age. Can, Monday, 8. Ada, Friday, 7. Lina, Friday, 9.",
      "Lina.",
      "Friday cuma ve Age 9 ipuçlarını aynı satırda arıyoruz: Lina"
    ],
    "4": [
      "g2-personal-foot-card.svg",
      "Body and clothes. A: a foot. B: a tooth. C: boots. D: glasses.",
      "A",
      "A ayak (foot) çizimi"
    ],
    "5": [
      "g2-personal-weather-weekend.svg",
      "Weekend forecast. Day, Weather. Saturday, Snowy. Sunday, Sunny.",
      "Saturday.",
      "Saturday satırında Snowy yazıyor"
    ],
    "7": [
      "g2-personal-age-talk.svg",
      "Birthday conversation. Lina: How old are you? Ali: I am seven years old..",
      "Seven.",
      "Ali “I am seven years old” diyor"
    ],
    "9": [
      "g2-personal-wardrobe-clues.svg",
      "Clothes for today. Can: jeans. Ece: a coat. Ali: boots. Ada: a jumper.",
      "Ali.",
      "Ali’nin kartında boots (botlar) var"
    ]
  },
  "zor": {
    "0": [
      "g2-personal-find-the-skirt.svg",
      "Clothes for the play. Ece: a coat. Ali: a skirt. Lina: boots. Can: jeans.",
      "Ali.",
      "Ali’nin kartında skirt (etek) var"
    ],
    "1": [
      "g2-personal-age-and-day.svg",
      "Birthday plan. Name, Day, Age. Ali, Monday, 7. Ece, Tuesday, 8. Ada, Monday, 9.",
      "Ada.",
      "Ada satırında Monday (pazartesi) ve 9 (nine) birlikte"
    ],
    "3": [
      "g2-personal-two-hair-clues.svg",
      "Picture cards. A: straight dark hair. B: curly brown hair. C: curly black hair. D: straight light hair.",
      "C",
      "C kartında kıvırcık siyah saç var"
    ],
    "4": [
      "g2-personal-three-day-weather.svg",
      "Weather forecast. Day, Weather. Thursday, Rainy. Friday, Windy. Saturday, Sunny.",
      "Friday.",
      "Friday satırında Windy (rüzgârlı) yazıyor"
    ],
    "6": [
      "g2-personal-wear-on-feet.svg",
      "Personal picture cards. A: glasses. B: a jumper. C: socks. D: a skirt.",
      "C",
      "C’de socks (çoraplar) var"
    ],
    "7": [
      "g2-personal-birthday-message.svg",
      "Birthday message. Ada: My birthday is on Sunday. I am eight years old..",
      "Sunday.",
      "Ada “My birthday is on Sunday” diyor"
    ],
    "9": [
      "g2-personal-clothes-packing.svg",
      "Packing list. Name, Item. Lina, Boots. Ali, Coat. Ece, Jumper. Can, Jeans.",
      "Ali.",
      "Ali satırında Coat (mont) yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-personal-find-age-zor-test-2.svg",
      "Birthday cards. Name, Age. Ada, 8. Can, 6. Ali, 9.",
      "I am six years old.",
      "Can satırında 6 yazıyor"
    ],
    "1": [
      "g2-personal-clothes-type-zor-test-2.svg",
      "Clothes cards. A: jeans. B: a dress. C: a coat.",
      "B",
      "B kartında tek parça elbise (dress) var"
    ],
    "3": [
      "g2-personal-get-dressed-zor-test-2.svg",
      "Clothes. Lina: a skirt. Ece: a jumper. Can: a coat.",
      "Ece.",
      "Ece’nin kartında jumper (kazak), Can’ın kartında coat (mont) var"
    ],
    "4": [
      "g2-personal-weather-by-day-zor-test-2.svg",
      "Weather forecast. Day, Weather. Monday, Rainy. Tuesday, Sunny. Wednesday, Snowy.",
      "Tuesday.",
      "Tuesday satırında Sunny güneşli yazıyor"
    ],
    "5": [
      "2-sinif-ingilizce-personal-life-zor-test-2-soru-6.svg",
      "Weather cards. A: rainy. B: windy. C: sunny.",
      "B",
      "B kartındaki kıvrımlı çizgiler rüzgârı gösteriyor: windy"
    ],
    "7": [
      "g2-personal-birthday-day-zor-test-2.svg",
      "Birthday conversation. Ece: My birthday is on Friday. Can: Mine is on Saturday..",
      "Can’s.",
      "Can “Mine is on Saturday” diyor"
    ],
    "9": [
      "g2-personal-hair-type-zor-test-2.svg",
      "Picture cards. A: straight light hair. B: curly dark hair. C: straight dark hair.",
      "C",
      "C’de düz koyu saç çizilmiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-personal-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} personal-life reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-personal-face-parts.svg','g2-personal-birthday-week.svg','g2-personal-three-day-weather.svg','2-sinif-ingilizce-personal-life-zor-test-2-soru-6.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=personal-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
