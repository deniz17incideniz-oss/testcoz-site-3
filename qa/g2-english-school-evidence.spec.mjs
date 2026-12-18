import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-english-school-library-picture.svg",
      "School places. A: a playground with a swing. B: a library with bookshelves. C: a garden with flowers. D: a canteen with food and drink.",
      "B",
      "B’de kitap dolu raflar var"
    ],
    "1": [
      "g2-english-school-name-dialogue.svg",
      "At school. Ece: Hello! My name is Ece.. Lina: Hi! I’m Lina..",
      "Lina.",
      "Ece kendini tanıtıyor"
    ],
    "3": [
      "g2-english-school-today-card.svg",
      "School calendar. Yesterday, Today, Tomorrow. Monday, Tuesday, Wednesday.",
      "Tuesday.",
      "Today bugün demektir"
    ],
    "4": [
      "g2-english-school-school-rooms.svg",
      "School map. Classroom: Ece. Library: Can. Garden: Ada. Sports hall: Mert.",
      "In the library.",
      "Haritada Can library (kütüphane) kutusunda"
    ],
    "6": [
      "g2-english-school-school-playground.svg",
      "School picture cards. A: a garden with flowers. B: a classroom with a board. C: a swing in a playground. D: a library with bookshelves.",
      "C",
      "C’de salıncak var"
    ],
    "7": [
      "g2-english-school-teachers-room-card.svg",
      "School staff card. Mr Aras English teacher.",
      "An English teacher.",
      "Kartta English teacher yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-english-school-find-the-pupil.svg",
      "School map. Library: Efe. Canteen: Lina. Classroom: Ada. Garden: Can.",
      "Lina.",
      "Canteen (kantin) kutusunda Lina var"
    ],
    "1": [
      "g2-english-school-weekly-school-plan.svg",
      "Our week. Day, Place. Monday, Library. Tuesday, Garden. Friday, Sports hall.",
      "The sports hall.",
      "Friday Cuma demektir"
    ],
    "3": [
      "g2-english-school-canteen-picture.svg",
      "School rooms. A: a library with bookshelves. B: a classroom with a board. C: a canteen with food and drink. D: a playground with a swing.",
      "C",
      "C’de yiyecek ve içeceklerin bulunduğu kantin var"
    ],
    "4": [
      "g2-english-school-meet-a-friend.svg",
      "At the school gate. Ada: Hello! What’s your name?. Efe: My name is Efe.. Ada: Nice to meet you!.",
      "Efe.",
      "Efe kendini “My name is Efe.” diyerek tanıtıyor"
    ],
    "5": [
      "g2-english-school-school-staff.svg",
      "School people. Name, Role. Mr Aras, Teacher. Ms Eda, Headmistress. Can, Pupil.",
      "Can.",
      "Pupil öğrenci demektir"
    ],
    "7": [
      "g2-english-school-republic-day.svg",
      "School celebration. 29 October Republic Day School garden.",
      "In the school garden.",
      "Afişte School garden yazıyor: okul bahçesi"
    ],
    "9": [
      "g2-english-school-day-and-place.svg",
      "Club plan. Day, Place. Tuesday, Classroom. Thursday, Library. Friday, Garden.",
      "Thursday.",
      "Library (kütüphane) Thursday (Perşembe) satırında"
    ]
  },
  "zor": {
    "0": [
      "g2-english-school-pupil-location-clues.svg",
      "School map. Library: Ada. Garden: Efe. Canteen: Mert. Classroom: Lina.",
      "Ada is in the library.",
      "Haritada Ada library (kütüphane) kutusunda"
    ],
    "1": [
      "g2-english-school-week-sequence.svg",
      "School week. Day, Activity. Monday, Read books. Wednesday, Play games. Friday, Sing songs.",
      "On Wednesday.",
      "Wednesday (Çarşamba) satırında play games (oyun oynamak) yazıyor"
    ],
    "3": [
      "g2-english-school-new-pupils.svg",
      "New friends. Ece: Hello! I’m Ece.. Mert: My name is Mert.. Ece: Nice to meet you!.",
      "Ece.",
      "Son konuşma balonunda Ece “Nice to meet you!” diyor"
    ],
    "4": [
      "g2-english-school-school-role-and-place.svg",
      "At school. Name, Role, Place. Ms Ela, Teacher, Library. Can, Pupil, Library. Mr Ali, Principal, Garden.",
      "Ms Ela.",
      "Ms Ela için Role (görev) Teacher ve Place (yer) Library yazıyor"
    ],
    "6": [
      "g2-english-school-childrens-day.svg",
      "School celebration. 23 April Children’s Day Playground.",
      "In the playground.",
      "Afişin son satırında Playground (oyun alanı) yazıyor"
    ],
    "7": [
      "g2-english-school-point-to-the-garden.svg",
      "School picture clues. A: a classroom with a board. B: a playground with a swing. C: a canteen with food and drink. D: a garden with flowers.",
      "D",
      "D’de çiçeklerin bulunduğu bahçe (garden) var"
    ],
    "9": [
      "g2-english-school-two-days-at-school.svg",
      "School club. Day, Place. Tuesday, Sports hall. Thursday, Library. Friday, Sports hall.",
      "Tuesday and Friday.",
      "Sports hall (spor salonu) Tuesday ve Friday satırlarında yer alıyor: Salı ve Cuma"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-english-school-find-the-day-zor-test-2.svg",
      "School plan. Day, Place. Monday, Garden. Wednesday, Library. Thursday, Canteen.",
      "Thursday.",
      "Canteen (kantin), Thursday (Perşembe) satırında"
    ],
    "1": [
      "2-sinif-ingilizce-school-life-zor-test-2-soru-2.svg",
      "School map. Classroom: Ada. Library: Efe. Garden: Can. Canteen: Lina.",
      "Can.",
      "Garden (bahçe) kutusunda Can yazıyor"
    ],
    "3": [
      "g2-english-school-school-names-zor-test-2.svg",
      "At school. Lina: What’s your name?. Ada: My name is Ada.. Lina: Nice to meet you..",
      "Ada.",
      "İkinci konuşma balonunda Ada kendini tanıtıyor"
    ],
    "4": [
      "g2-english-school-school-role-list-zor-test-2.svg",
      "School list. Name, Role. Ms Ece, Principal. Mr Can, Teacher. Lina, Pupil.",
      "Ms Ece.",
      "Role sütununda Ms Ece için Principal (okul müdürü) yazıyor"
    ],
    "6": [
      "g2-english-school-three-school-places-zor-test-2.svg",
      "School places. A: a garden with flowers. B: a library with bookshelves. C: a classroom with a board.",
      "C",
      "C’de tahta ve sıra bulunan classroom (sınıf) var"
    ],
    "7": [
      "g2-english-school-where-children-celebrate-zor-test-2.svg",
      "School festival. 23 April Children’s Day Sports hall.",
      "In the sports hall.",
      "23 April Children’s Day afişinde Sports hall (spor salonu) yazıyor"
    ],
    "9": [
      "g2-english-school-where-and-who-zor-test-2.svg",
      "School places. Name, Place. Efe, Garden. Can, Canteen. Ada, Garden.",
      "Efe and Ada.",
      "Garden (bahçe) Efe ve Ada satırlarında yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-ingilizce-school-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g2-english-school-library-picture.svg','g2-english-school-find-the-pupil.svg','g2-english-school-school-role-and-place.svg','2-sinif-ingilizce-school-life-zor-test-2-soru-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=ingilizce&konu=school-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
