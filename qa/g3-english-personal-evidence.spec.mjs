import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-personal-name-the-boots.svg",
      "Clothes cards. A: jeans. B: a pair of boots. C: a skirt. D: a bag.",
      "B",
      "B’de iki çizme var"
    ],
    "1": [
      "g3-personal-face-parts.svg",
      "Parts of the face. A points to the eyebrow; B to the eye; C to the nose; D to the chin.",
      "D",
      "D oku yüzün altındaki çeneyi gösteriyor"
    ],
    "3": [
      "g3-personal-find-curly-hair.svg",
      "Portraits. A: straight brown hair. B: straight blond hair. C: curly brown hair. D: straight black hair.",
      "C",
      "C’de saç kıvrımlı ve dalgalı bukleler halinde çizilmiş"
    ],
    "4": [
      "g3-personal-snowy-weather.svg",
      "Weather cards. A: sun. B: wind lines. C: cloud and rain. D: cloud and snowflakes.",
      "D",
      "D görselindeki buluttan kar taneleri düşüyor"
    ],
    "6": [
      "g3-personal-whose-coat.svg",
      "Clothes rack. Ece: a blue coat. Can: an orange jumper. Ada: a purple skirt. Mert: blue jeans.",
      "Ece’s.",
      "Askıdaki mavi coat (mont) Ece’nin adıyla işaretli"
    ],
    "7": [
      "g3-personal-which-sunglasses.svg",
      "Accessories. A: sunglasses. B: a bag. C: socks. D: boots.",
      "A",
      "A görselinde koyu camlı güneş gözlüğü var"
    ],
    "9": [
      "g3-personal-clothing-preferences.svg",
      "Likes and dislikes. Name, Likes, Dislikes. Lina, Jeans, Skirts. Ece, Skirts, Jeans.",
      "She likes skirts.",
      "Tabloda Ece’nin Likes sütununda skirts (etekler) yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g3-personal-two-hair-clues.svg",
      "Portraits. Lina: curly blond hair. Ece: straight blond hair. Can: curly brown hair. Mert: straight black hair.",
      "Lina.",
      "İki özellik birlikte gerekir: curly (kıvırcık) ve blond (sarı)"
    ],
    "1": [
      "g3-personal-weather-choices.svg",
      "Outdoor plan. Day, Weather, Clothes. Monday, Rainy, Boots. Tuesday, Sunny, Sunglasses. Wednesday, Cold, Coat.",
      "Tuesday.",
      "Plan Tuesday (Salı) satırında sunny (güneşli) ve sunglasses (güneş gözlüğü) bilgisini verir"
    ],
    "3": [
      "g3-personal-clothing-labels.svg",
      "What belongs to whom?. Mert: a bag. Lina: a red dress. Ece: an orange jumper. Can: a blue coat.",
      "Lina’s.",
      "Görselde dress (elbise) Lina’nın kartında çizilmiş"
    ],
    "4": [
      "g3-personal-who-likes-both.svg",
      "Clothing survey. Name, Likes, Also likes. Ada, Jeans, Boots. Efe, Jeans, Jumpers. Lina, Skirts, Boots.",
      "Ada.",
      "Ada’nın Likes sütununda jeans, Also likes sütununda boots var"
    ],
    "5": [
      "g3-personal-body-picture-cards.svg",
      "Body picture cards. A: one foot. B: one tooth. C: two boots. D: two socks.",
      "B",
      "B’de tek bir diş çizilmiş"
    ],
    "7": [
      "g3-personal-weather-note.svg",
      "Trip note. It is cold and windy. Bring a coat.",
      "A coat.",
      "Notta cold (soğuk) ve windy (rüzgârlı) yazıyor"
    ],
    "9": [
      "g3-personal-what-are-they-wearing.svg",
      "Clothes today. Name, Top, Bottom. Lina, Jumper, Jeans. Ece, Jacket, Skirt. Can, Jumper, Jeans.",
      "They are wearing jumpers and jeans.",
      "Tabloda Lina ve Can’ın üstü jumper (kazak), altı jeans (kot pantolon)"
    ]
  },
  "zor": {
    "0": [
      "g3-personal-foot-or-feet.svg",
      "Picture groups. A: one foot. B: two feet.",
      "There are two feet.",
      "B’de iki ayak var"
    ],
    "1": [
      "g3-personal-weather-trip-bags.svg",
      "Trip plan. Place, Weather, Bring. Park, Windy, Jumper. Lake, Sunny, Sunglasses. Hill, Snowy, Boots.",
      "Boots.",
      "Hill (tepe) satırında snowy (karlı) ve boots (çizmeler) yazıyor"
    ],
    "3": [
      "g3-personal-ask-clothes.svg",
      "At home. Mia: Have you got any boots?. Can: No, I haven’t.. Mia: Have you got any shoes?. Can: Yes, I have.",
      "Shoes only.",
      "Can önce çizmeler için “No, I haven’t.”, sonra ayakkabılar için “Yes, I have.” diyor"
    ],
    "4": [
      "g3-personal-eye-detail.svg",
      "Look at the eye. A points to the eyebrow, B to eyelashes, and C to the pupil.",
      "B",
      "B oku göz kapağının kenarındaki ince kirpikleri gösteriyor"
    ],
    "6": [
      "g3-personal-two-clothes-owners.svg",
      "Clothes for the show. Can: blue jeans. Ece: a blue coat. Mia: a red dress. Ada: an orange jumper.",
      "Mia and Ada.",
      "Dress (elbise) Mia’nın, jumper (kazak) Ada’nın kartında"
    ],
    "7": [
      "g3-personal-two-clothing-preferences.svg",
      "My clothes. Name, Likes, Dislikes. Can, Boots, Coats. Ada, Coats, Boots. Mia, Boots, Jeans.",
      "Can.",
      "Can’ın Likes sütununda boots, Dislikes sütununda coats var"
    ],
    "9": [
      "g3-personal-windy-day-note.svg",
      "Outdoor note. It is warm, but windy. Bring your jacket. Leave your coat at home.",
      "A coat.",
      "Notta jacket (ceket) getir ve coat (mont) evde kalsın deniyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-personal-teeth-groups-zor-test-2.svg",
      "Picture groups. A: one tooth. B: three teeth.",
      "There are three teeth.",
      "B’de üç diş var"
    ],
    "1": [
      "g3-personal-two-hair-details-zor-test-2.svg",
      "Picture cards. Ada: curly black hair. Efe: straight brown hair. Lina: curly brown hair. Can: straight black hair.",
      "Can.",
      "Can’ın saçı hem siyah hem düz"
    ],
    "3": [
      "g3-personal-party-outfit-zor-test-2.svg",
      "Party clothes. Name, Top, Bottom. Ece, Jumper, Skirt. Ali, Jacket, Jeans. Can, Jumper, Jeans.",
      "Can.",
      "Can’ın üst giysisi jumper (kazak), alt giysisi jeans (kot pantolon)"
    ],
    "4": [
      "g3-personal-person-back-zor-test-2.svg",
      "Front and back. A shows the front of a person; B shows the back of a person.",
      "B",
      "B’de kişinin arkası, A’da yüzü ve ön tarafı çizilmiş"
    ],
    "6": [
      "g3-personal-dislike-and-like-zor-test-2.svg",
      "Choosing clothes. Ece: Do you like skirts?. Ada: No, I don’t.. Ece: Do you like jeans?. Ada: Yes, I do.",
      "Jeans, not skirts.",
      "Ada skirts (etekler) sorusuna “No, I don’t.”, jeans (kot pantolon) sorusuna “Yes, I do.” diyor"
    ],
    "7": [
      "g3-personal-weather-pairs-zor-test-2.svg",
      "Holiday plan. Day, Weather, Wear. Monday, Cold, Coat. Tuesday, Rainy, Boots. Friday, Sunny, Sunglasses.",
      "Tuesday.",
      "Tuesday (Salı) satırında rainy (yağmurlu) ve boots (çizmeler) yazıyor"
    ],
    "9": [
      "g3-personal-who-owns-the-clothes-zor-test-2.svg",
      "Suitcase labels. Lina: sunglasses. Can: boots. Ece: a skirt. Ada: a bag.",
      "Lina.",
      "Görselde sunglasses (güneş gözlüğü) Lina’nın etiketinde"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-personal-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g3-personal-face-parts.svg','g3-personal-two-hair-clues.svg','g3-personal-eye-detail.svg','g3-personal-person-back-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=personal-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
