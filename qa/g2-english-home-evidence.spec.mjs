import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-home-sofa-card.svg",
      "Furniture cards. A: a bed. B: a sofa. C: a coffee table. D: a cooking pot.",
      "B",
      "B kartında arkalığı ve kolçakları olan kanepe var"
    ],
    "1": [
      "g2-home-bedroom-plan.svg",
      "House plan. Kitchen: a pot. Bedroom: a bed. Sitting room: a sofa. Dining room: a table.",
      "In the bedroom.",
      "Bedroom odasında bed (yatak) çizilmiş"
    ],
    "3": [
      "g2-home-rabbit-card.svg",
      "Pet cards. A: a cat. B: a goldfish. C: a bird. D: a rabbit.",
      "D",
      "D kartında uzun kulaklı tavşan çizilmiş"
    ],
    "4": [
      "g2-home-pet-owners.svg",
      "Our pets. Name, Pet. Ada, Cat. Can, Dog. Lina, Goldfish.",
      "Can.",
      "Can satırında Dog (köpek) yazıyor"
    ],
    "6": [
      "g2-home-bird-beak.svg",
      "The bird. A points to the beak; B to the wing; C to a foot; D to the body.",
      "A then B",
      "A oku kuşun gagasını gösteriyor"
    ],
    "7": [
      "g2-home-cat-on-sofa.svg",
      "At home. One orange cat is sitting on the green sofa.",
      "On the sofa.",
      "Kedi kanepenin üstünde çizilmiş"
    ],
    "9": [
      "g2-home-pet-conversation.svg",
      "Pet talk. Can: Have you got a pet? Ada: Yes, a rabbit..",
      "A rabbit.",
      "Ada “Yes, a rabbit” diyor"
    ]
  },
  "orta": {
    "0": [
      "g2-home-furniture-rooms.svg",
      "Our house. Room, Furniture. Bedroom, Bed. Sitting room, Sofa. Dining room, Table.",
      "A sofa.",
      "Sitting room (oturma odası) satırında Sofa yer alıyor"
    ],
    "1": [
      "g2-home-pet-counts.svg",
      "Pet count list. Pet, Number. Cat, 2. Goldfish, 4. Rabbit, 1.",
      "Four.",
      "Goldfish satırında 4 yazıyor"
    ],
    "3": [
      "g2-home-pets-room-plan.svg",
      "Where are the pets?. Garden: a dog. Kitchen: a cat. Bedroom: a rabbit. Sitting room: a bird.",
      "The cat.",
      "Kitchen (mutfak) kutusunda kedi çizilmiş"
    ],
    "4": [
      "g2-home-two-pet-clues.svg",
      "My pets. Name, Pet 1, Pet 2. Ece, Cat, Goldfish. Ada, Cat, Dog. Can, Bird, Goldfish.",
      "Ece.",
      "Ece’nin satırında Cat ve Goldfish birlikte var"
    ],
    "5": [
      "g2-home-whiskers-card.svg",
      "Animal faces. A: a dog. B: a bird. C: a fish. D: a cat with whiskers.",
      "D",
      "D kartındaki kedinin burnunun yanında uzun bıyık çizgileri var"
    ],
    "7": [
      "g2-home-house-sign.svg",
      "A note at home. The doorbell is by the door. The cat is in the garden..",
      "By the door.",
      "Notta “The doorbell is by the door” yazıyor"
    ],
    "9": [
      "g2-home-pet-location-table.svg",
      "Where are they?. Pet, Place. Dog, Garden. Cat, On the bed. Bird, Balcony.",
      "It is on the balcony.",
      "Bird satırında Balcony yazıyor"
    ]
  },
  "zor": {
    "0": [
      "g2-home-find-furniture-rooms.svg",
      "Room cards. Bedroom: a bed. Dining room: a table. Kitchen: a cooking pot. Sitting room: a sofa.",
      "Bedroom – bed.",
      "Bedroom yatak odası; bed yatak"
    ],
    "1": [
      "g2-home-choose-two-pets.svg",
      "Pet pairs. Ali: a dog and a bird. Ece: a cat and a rabbit. Ada: a cat and a goldfish.",
      "Ece.",
      "Ece’nin yanında kedi ve uzun kulaklı tavşan çizilmiş"
    ],
    "3": [
      "g2-home-read-pet-places.svg",
      "House check. Pet, Place. Rabbit, Garden. Bird, Balcony. Cat, Bedroom.",
      "The bird.",
      "Balcony (balkon) yer bilgisi Bird satırında"
    ],
    "4": [
      "g2-home-cat-tail-paw.svg",
      "Parts of a cat. A points to an ear; B to the whiskers; C to the tail; D to a paw.",
      "C",
      "C oku kedinin kuyruğunu gösteriyor"
    ],
    "6": [
      "g2-home-no-pet-dialogue.svg",
      "Pet talk. Ece: Have you got a cat? Ali: No, I have got a bird..",
      "A bird.",
      "Ali önce kedisi olmadığını, sonra “I have got a bird” diyerek kuşu olduğunu söylüyor"
    ],
    "7": [
      "g2-home-two-room-clues.svg",
      "Our rooms. Room, Furniture, Pet. Bedroom, Bed, Cat. Kitchen, Table, Dog. Sitting room, Sofa, Cat.",
      "Sitting room.",
      "Sitting room (oturma odası) satırında Sofa ve Cat birlikte"
    ],
    "9": [
      "g2-home-rabbit-not-fish.svg",
      "Pet pairs. Ada: a rabbit and a bird. Can: a rabbit and a goldfish. Ece: a dog and a goldfish.",
      "Ada.",
      "Ada kartında uzun kulaklı rabbit (tavşan) ve bird (kuş) var"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-home-furniture-location-zor-test-2.svg",
      "House note. Room, Thing. Bedroom, Bed. Sitting room, Coffee table. Bathroom, Mirror.",
      "In the sitting room.",
      "Coffee table sehpa demektir"
    ],
    "1": [
      "g2-home-bird-and-pets-zor-test-2.svg",
      "Pet picture cards. A: a rabbit. B: a bird. C: a cat.",
      "B",
      "B’de kuşun gagası çizilmiş"
    ],
    "3": [
      "g2-home-pet-rooms-zor-test-2.svg",
      "Inside and outside. Balcony: a bird. Garden: a rabbit. Kitchen: a dog. Bedroom: a cat.",
      "Rabbit – garden; dog – kitchen.",
      "Garden (bahçe) kutusunda tavşan, Kitchen (mutfak) kutusunda köpek var"
    ],
    "4": [
      "g2-home-pets-with-two-clues-zor-test-2.svg",
      "Pet pairs. Can: a cat and a bird. Ece: a dog and a rabbit. Ada: a dog and a goldfish.",
      "Ada.",
      "Ada’nın kartında dog (köpek) ve goldfish (japon balığı) birlikte"
    ],
    "6": [
      "g2-home-cat-body-parts-zor-test-2.svg",
      "Parts of a cat. A points to an ear; B to the whiskers; C to the tail; D to a paw.",
      "D",
      "D oku kedinin patisini gösteriyor: paw"
    ],
    "7": [
      "g2-home-two-pet-dialogues-zor-test-2.svg",
      "Pet talk. Ada: My dog is in the garden. Can: My cat is on the bed..",
      "Ada’s dog is in the garden; Can’s cat is on the bed.",
      "Ada köpeğinin bahçede, Can kedisinin yatağın üstünde olduğunu söylüyor"
    ],
    "9": [
      "g2-home-bedroom-cat-table-zor-test-2.svg",
      "House check. Room, Furniture, Pet. Bedroom, Bed, Cat. Sitting room, Sofa, Dog. Dining room, Table, Bird.",
      "There is a bed and a cat in the bedroom.",
      "Bedroom satırında Bed (yatak) ve Cat (kedi) var"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-homes-houses-and-neighbourhoods-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} homes-houses-and-neighbourhoods reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-home-sofa-card.svg','g2-home-bird-beak.svg','g2-home-cat-tail-paw.svg','g2-home-cat-body-parts-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=homes-houses-and-neighbourhoods&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
