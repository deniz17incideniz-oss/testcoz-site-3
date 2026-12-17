import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-school-student-id.svg",
      "Student card. Name, Lina. Age, 8. Birthday, June.",
      "She is eight.",
      "Kartta Age (yaş) bölümünde 8 yazıyor"
    ],
    "1": [
      "g3-school-school-room-objects.svg",
      "At school. A: a ball and a sports bottle. B: a paint palette and brush. C: a guitar. D: shelves full of books.",
      "B",
      "B’de boya paleti ve fırça var"
    ],
    "3": [
      "g3-school-birthday-month.svg",
      "Birthday board. Name, Birthday. Ozan, March. Ada, June. Can, October.",
      "Ada’s.",
      "Birthday board (doğum günü panosu) Ada’nın doğum gününün June (Haziran) ayında olduğunu gösteriyor"
    ],
    "4": [
      "g3-school-library-sign.svg",
      "Library door. Please be quiet. Read a book..",
      "Be quiet.",
      "Tabeladaki “Please be quiet.”, “Lütfen sessiz ol.” demektir"
    ],
    "6": [
      "g3-school-party-count.svg",
      "Birthday table. One cake, 2 gifts and 3 balloons.",
      "Three.",
      "Görselde iki hediye (gifts) ve üç balon (balloons) var"
    ],
    "7": [
      "g3-school-childrens-day.svg",
      "School event. 23 April Children’s Day Songs and games.",
      "Children’s Day.",
      "Afişte 23 April (23 Nisan) ve Children’s Day yazıyor"
    ],
    "9": [
      "g3-school-where-is-nisa.svg",
      "School map. Art room: Ece. Gym: Nisa. Music room: Can. Office: empty.",
      "She is in the gym.",
      "Planda Nisa’nın adı gym (spor salonu) bölümünde"
    ]
  },
  "orta": {
    "0": [
      "g3-school-find-both.svg",
      "School map. Library: Ozan. Art room: Ada. Music room: Lina. Office: Efe.",
      "Ozan and Lina.",
      "Soru sırasıyla library (kütüphane) ve music room (müzik odası) içindeki kişileri istiyor"
    ],
    "1": [
      "g3-school-birthday-friends.svg",
      "Class birthday board. Name, Age, Birthday. Deniz, 8, May. Elif, 9, May. Mert, 8, July.",
      "Their birthdays are in May.",
      "Deniz sekiz, Elif dokuz yaşında; yaşları aynı değil"
    ],
    "3": [
      "g3-school-republic-celebration.svg",
      "School notice. 29 October Republic Day We sing at school..",
      "In October.",
      "Duyuruda 29 October Republic Day yazıyor"
    ],
    "4": [
      "g3-school-roles-at-school.svg",
      "People at school. A: a broom and a brush. B: a first aid bag. C: a shelf of books. D: a guitar.",
      "B",
      "School nurse okul hemşiresidir"
    ],
    "5": [
      "g3-school-room-list.svg",
      "School room list. Room, Number. Art room, 1. Music room, 2. Gym, 0.",
      "There are two music rooms.",
      "Listede Music room (müzik odası) sayısı 2"
    ],
    "7": [
      "g3-school-party-plan.svg",
      "Birthday party plan. Classmate, Bring. Eda, a cake. Mert, balloons. Lina, a gift.",
      "Bring balloons.",
      "Parti planında Mert’in görevi balloons (balonlar) getirmek"
    ],
    "9": [
      "g3-school-party-two-groups.svg",
      "Birthday decorations. One cake, 3 gifts and 2 balloons.",
      "There are three gifts and two balloons.",
      "Resimde gifts yani hediyeler üç, balloons yani balonlar iki tane"
    ]
  },
  "zor": {
    "0": [
      "g3-school-greet-new-classmate.svg",
      "At the school gate. Ece: Hi! I am Ece.. Leo: Hi, Ece! I am Leo.. Ece: Nice to meet you.. Leo: ?.",
      "Nice to meet you, too.",
      "Ece tanıştığı için memnun olduğunu söylüyor"
    ],
    "1": [
      "g3-school-one-empty-room.svg",
      "Find the pupils. Music room: Ada. Library: Efe. Gym: empty. Office: Lina.",
      "Ada is in the music room.",
      "Planda Ada music room (müzik odası), Efe library (kütüphane), Lina office (idari oda) bölümünde"
    ],
    "3": [
      "g3-school-birthdays-two-clues.svg",
      "Class birthday cards. Name, Age, Birthday. Zeynep, 9, March. Nisa, 8, March. Efe, 9, June.",
      "Zeynep.",
      "İki koşul var: yaş 9 ve ay March (Mart)"
    ],
    "4": [
      "g3-school-bring-the-party-items.svg",
      "A party for Ada. Mert: a wrapped gift. Ece: a balloon. Deniz: a cake. Lina: a guitar.",
      "Mert.",
      "Gift, hediye demektir"
    ],
    "6": [
      "g3-school-school-national-show.svg",
      "School show. 23 April Children’s Day Music room Sing a song!.",
      "To the music room.",
      "Afişte 23 April Children’s Day ve Music room yazıyor, ayrıca sing a song (şarkı söyle) etkinliği var"
    ],
    "7": [
      "g3-school-three-people-tools.svg",
      "School work. A: a first aid bag. B: bookshelves. C: a broom. D: a ball and a bottle.",
      "C",
      "“I clean the corridor.” koridoru temizlerim demektir"
    ],
    "9": [
      "g3-school-room-counts.svg",
      "School building. Place, Number. Gym, 1. Meeting room, 2. Music room, 0.",
      "Yes, both parts are true.",
      "Meeting room sayısı 2, music room sayısı 0"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-school-help-office-zor-test-2.svg",
      "At school. Eda: Where is Mr Green?. Ali: He is in the office.. Eda: Thank you!.",
      "He is in the office.",
      "“Where is Mr Green?” yerini sorar"
    ],
    "1": [
      "g3-school-birthday-age-month-zor-test-2.svg",
      "Birthday records. Name, Age, Birthday. Lina, 8, April. Can, 9, April. Ece, 8, May.",
      "Lina.",
      "Lina 8 yaşında, doğum ayı April (Nisan)"
    ],
    "3": [
      "3-sinif-ingilizce-school-life-zor-test-2-soru-4.svg",
      "School map. Art room: Mina. Music room: Ozan. Office: empty. Library: Can.",
      "Mina is in the art room and Can is in the library.",
      "Planda Mina art room (sanat odası), Can library (kütüphane) bölümünde"
    ],
    "4": [
      "g3-school-school-job-and-place-zor-test-2.svg",
      "School picture cards. A: a shelf of books. B: a broom. C: a first aid bag.",
      "A",
      "Kitap bulmaya yardım eden kişi librarian (kütüphaneci) olabilir"
    ],
    "6": [
      "g3-school-republic-notice-zor-test-2.svg",
      "School event. 29 October Republic Day Sports field Bring a flag..",
      "The Republic Day event is on the sports field.",
      "Duyuru 29 October Republic Day ve Sports field (spor sahası) bilgilerini veriyor"
    ],
    "7": [
      "g3-school-party-contribution-zor-test-2.svg",
      "Party preparations. Ada: a cake. Can: a gift. Efe: a balloon.",
      "Ada and Can.",
      "Görselde Ada’nın cake (pasta), Can’ın gift (hediye), Efe’nin balloon (balon) getirdiği görülüyor"
    ],
    "9": [
      "g3-school-birthday-plan-check-zor-test-2.svg",
      "Birthday party list. Item, Number. Cakes, 1. Gifts, 3. Balloons, 5.",
      "There are three gifts and five balloons.",
      "Listede gifts (hediyeler) 3, balloons (balonlar) 5"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-school-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} school-life reading clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-school-school-room-objects.svg','g3-solid-shifted-tape.svg','g3-school-bring-the-party-items.svg','3-sinif-ingilizce-school-life-zor-test-2-soru-4.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=school-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
