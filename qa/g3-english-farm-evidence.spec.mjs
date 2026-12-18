import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-farm-animal-cards.svg",
      "Farm animals. A: a duck. B: a sheep. C: a rabbit. D: a cow.",
      "B",
      "B’de yünlü gövdeli koyun var"
    ],
    "1": [
      "g3-farm-tractors-and-buildings.svg",
      "Countryside cards. A: a barn. B: a plant. C: a tractor. D: a cottage.",
      "C",
      "C’de büyük arka tekerlekli traktör var"
    ],
    "3": [
      "g3-farm-ducks-and-cows.svg",
      "On the farm. Row 1: 3 ducks. Row 2: 2 cows.",
      "Three.",
      "Üst sırada üç ördek (duck) var"
    ],
    "4": [
      "g3-farm-chore-list.svg",
      "Morning jobs. Name, Job. Ece, Collect eggs. Can, Water plants. Ada, Feed animals.",
      "Ece.",
      "Çizelgede Ece için collect eggs (yumurta toplamak) yazıyor"
    ],
    "6": [
      "g3-farm-long-ears.svg",
      "Farm animal cards. A: a cow. B: a duck. C: a rabbit. D: a sheep.",
      "C",
      "C’de uzun kulaklı tavşan var"
    ],
    "7": [
      "g3-farm-farm-sign.svg",
      "Welcome to Green Farm. There is a barn. There are four ducks.",
      "A barn and four ducks.",
      "İlk cümlede bir ahır, ikinci cümlede dört ördek anlatılıyor"
    ],
    "9": [
      "g3-farm-farm-count.svg",
      "Farm list. Animal, Number. Goats, 3. Horses, 1. Chickens, 5.",
      "One.",
      "Farm list tablosunda Horses (atlar) karşısında 1 yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g3-farm-count-sheep-rabbits.svg",
      "Two farm pens. Row 1: 2 sheep. Row 2: 4 rabbits.",
      "There are four rabbits.",
      "Alt sırada dört tavşan (rabbits), üst sırada iki koyun (sheep) var"
    ],
    "1": [
      "g3-farm-today-and-every-day.svg",
      "Farm tasks. Every day, Now. Feed ducks, Water flowers.",
      "Watering flowers.",
      "Now (şimdi) sütununda Water flowers yazıyor"
    ],
    "3": [
      "g3-farm-farm-team.svg",
      "Farm team. Name, Monday. Lina, Collect eggs. Mert, Plant trees. Ece, Feed cows.",
      "Mert.",
      "Monday (Pazartesi) çizelgesinde Mert için Plant trees (ağaç dikmek) yazıyor"
    ],
    "4": [
      "g3-farm-animal-check.svg",
      "Farm check. Animal, East farm, West farm. Ducks, 2, 4. Goats, 3, 0. Cows, 1, 1.",
      "Goats.",
      "Goats (keçiler) için East farm 3, West farm 0"
    ],
    "5": [
      "g3-farm-types-of-buildings.svg",
      "Village postcards. A: a small cottage. B: a plant. C: a barn with large doors. D: a tractor.",
      "C",
      "C’de geniş kapılı ahır (barn) resmi var"
    ],
    "7": [
      "g3-farm-farm-visit.svg",
      "Farm visit. First: See the ducks. Next: Visit the barn. Last: See the horses.",
      "The barn.",
      "First ilk, next sonraki, last son demektir"
    ],
    "9": [
      "g3-farm-farm-jobs-today.svg",
      "Farm jobs now. Name, Job. Ali, Water flowers. Ada, Feed chickens. Ece, Collect eggs.",
      "Ada.",
      "Farm jobs now tablosunda Ada için Feed chickens yazıyor"
    ]
  },
  "zor": {
    "0": [
      "g3-farm-farm-places.svg",
      "Green Farm map. Pen A: 2 goats. Pen B: 3 hens. Pen C: 1 horse. Pen D: 2 ducks.",
      "Pen A.",
      "Pen A’da iki keçi (goat) çizilmiş"
    ],
    "1": [
      "g3-farm-two-farm-jobs.svg",
      "Farm chores. Name, Every day, Now. Lina, Feed ducks, Plant trees. Efe, Collect eggs, Feed ducks. Can, Plant trees, Collect eggs.",
      "Efe.",
      "Now sütununda Efe için Feed ducks yazıyor"
    ],
    "3": [
      "g3-farm-compare-hens-goats.svg",
      "Farm animals today. Row 1: 4 hens. Row 2: 2 goats.",
      "There are four hens and two goats.",
      "Üstte dört tavuk (hen), altta iki keçi (goat) sayıyoruz"
    ],
    "4": [
      "g3-farm-farm-tour.svg",
      "A farm visit. Ece: What is there on the farm?. Ada: There is a farmhouse.. Ece: Are there any horses?. Ada: Yes, there are two horses.",
      "Two.",
      "Ada son yanıtta “there are two horses” (iki at var) diyor"
    ],
    "6": [
      "g3-farm-missing-farm-animal.svg",
      "Animal count. Animal, Green Farm, Blue Farm. Rabbits, 3, 3. Horses, 0, 2. Sheep, 4, 2.",
      "Horses.",
      "Horses (atlar) Green Farm’da 0, Blue Farm’da 2"
    ],
    "7": [
      "g3-farm-visit-order.svg",
      "Farm day plan. First: Collect eggs. Next: Water the flowers. Last: Feed the ducks.",
      "Watering the flowers.",
      "Plan önce yumurta toplama, sonra çiçek sulama, son olarak ördek besleme diyor"
    ],
    "9": [
      "g3-farm-farm-picture-match.svg",
      "Farm pictures. A: a hen. B: a goat. C: a horse. D: a tractor.",
      "B",
      "B kartında boynuzlu ve sakallı keçi (goat) var"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-farm-animal-pens-zor-test-2.svg",
      "Farm map. Pen A: 2 cows. Pen B: 3 rabbits. Pen C: 1 goat. Pen D: 2 hens.",
      "Pen B.",
      "B’de üç tavşan (rabbits) çizilmiş"
    ],
    "1": [
      "g3-farm-routine-vs-now-zor-test-2.svg",
      "Ece’s farm day. Every day, Right now. Collect eggs, Feed the goats.",
      "She is feeding the goats.",
      "Right now sütununda Feed the goats (keçileri beslemek) var"
    ],
    "3": [
      "g3-farm-compare-two-farms-zor-test-2.svg",
      "Two farms. Animal, Hill Farm, Lake Farm. Ducks, 3, 1. Sheep, 2, 2. Cows, 1, 0.",
      "Sheep.",
      "Sheep (koyun) iki çiftlikte de 2"
    ],
    "4": [
      "g3-farm-what-is-on-the-farm-zor-test-2.svg",
      "Farm chat. Can: Is there a barn?. Efe: Yes, there is.. Can: Are there any rabbits?. Efe: No, there aren’t.",
      "There is a barn, but no rabbits.",
      "Efe ahır için Yes, there is; tavşanlar için No, there aren’t diyor"
    ],
    "6": [
      "g3-farm-choose-farm-animal-zor-test-2.svg",
      "Farm pictures. A: a goat. B: a horse. C: a hen.",
      "B",
      "B’de uzun bacaklı ve yeleli at (horse) çizilmiş"
    ],
    "7": [
      "g3-farm-farm-tasks-check-zor-test-2.svg",
      "Farm jobs. Name, Job, Time. Ada, Feed hens, Now. Ece, Water plants, Now. Can, Collect eggs, Later.",
      "Ece.",
      "Ece’nin Job sütununda Water plants ve Time sütununda Now yazıyor"
    ],
    "9": [
      "g3-farm-family-farm-note-zor-test-2.svg",
      "Our little farm. There is one barn. There are three sheep. There are two goats.",
      "There are three sheep and two goats.",
      "Notta üç koyun (three sheep) ve iki keçi (two goats) yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-homes-houses-and-the-neighbourhood-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} homes-houses-and-the-neighbourhood reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-farm-animal-cards.svg','g3-solid-shifted-tape.svg','g3-farm-farm-places.svg','g3-farm-animal-pens-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=homes-houses-and-the-neighbourhood&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
