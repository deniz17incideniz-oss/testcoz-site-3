import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-classroom-name-the-ruler.svg",
      "On the desk. A: a pen. B: a ruler. C: a paintbrush. D: an open book.",
      "B",
      "B görselinde üzerinde ölçü çizgileri olan bir cetvel var"
    ],
    "1": [
      "g3-classroom-open-page.svg",
      "Teacher’s instruction. Open page 32, please!.",
      "Page 32.",
      "Öğretmenin yönergesinde page 32 yazıyor"
    ],
    "3": [
      "g3-classroom-count-the-rulers.svg",
      "Classroom objects. Top row: 3 rulers. Bottom row: 2 pens.",
      "Three.",
      "Görselde üç cetvel (rulers) ve iki kalem (pens) var"
    ],
    "4": [
      "g3-classroom-monday-lessons.svg",
      "Monday timetable. Time, Lesson. 9:00, Maths. 10:00, English. 11:00, Music.",
      "English.",
      "Pazartesi çizelgesinde 10:00 satırında English (İngilizce) yazıyor"
    ],
    "6": [
      "g3-classroom-weather-picture.svg",
      "Weather cards. A: sun. B: cloud and snowflakes. C: wind lines. D: cloud and raindrops.",
      "B",
      "B’de buluttan kar taneleri düşüyor"
    ],
    "7": [
      "g3-classroom-classroom-device.svg",
      "Classroom objects. A: a keyboard. B: an open book. C: a pen. D: a ruler.",
      "A",
      "A görselinde bilgisayarda yazı yazmak için kullanılan tuş takımı var"
    ],
    "9": [
      "g3-classroom-clock-now.svg",
      "Classroom clock. Hour hand at 10; minute hand at 12.",
      "It’s ten o’clock.",
      "Kısa akrep 10, uzun yelkovan 12 üzerinde"
    ]
  },
  "orta": {
    "0": [
      "g3-classroom-lesson-time.svg",
      "Today’s timetable. Time, Lesson. 9:00, Music. 10:00, Turkish. 11:00, Maths.",
      "Turkish.",
      "Çizelgede 10:00 satırı Turkish (Türkçe) dersine ait"
    ],
    "1": [
      "g3-classroom-school-bag-list.svg",
      "School bag list. Name, Pens, Rulers. Ada, 3, 1. Can, 2, 2. Ece, 1, 3.",
      "Can.",
      "Can’ın satırında pens 2, rulers 2"
    ],
    "3": [
      "g3-classroom-weather-forecast.svg",
      "Weather this week. Monday: cloud and raindrops. Tuesday: sun. Wednesday: cloud and snowflakes. Thursday: wind lines.",
      "Monday and Tuesday.",
      "Rainy (yağmurlu) Pazartesi kartında damlalarla, sunny (güneşli) Salı kartında güneşle gösterilmiş"
    ],
    "4": [
      "g3-classroom-devices-for-class.svg",
      "Classroom equipment. A: a computer mouse. B: a pen. C: a microphone. D: a keyboard.",
      "C",
      "C görselinde sesimizi almak için kullanılan bir mikrofon var"
    ],
    "5": [
      "g3-classroom-step-by-step.svg",
      "Teacher’s instructions. 1. Open page 24. 2. Circle the word. 3. Colour the picture.",
      "Circle the word.",
      "Sıralı yönergede sayfayı açmak birinci, kelimeyi daire içine almak ikinci adım"
    ],
    "7": [
      "g3-classroom-whose-notebook.svg",
      "Classroom labels. Name, Notebook. Lina, Dark blue. Mert, Light blue. Ece, Dark green.",
      "Mert’s.",
      "Listede Mert’in defteri light blue (açık mavi)"
    ],
    "9": [
      "g3-classroom-two-group-count.svg",
      "On the desks. Top row: 2 open books. Bottom row: 3 paintbrushes.",
      "There are two books and three paintbrushes.",
      "Görselde iki açık kitap (books), üç boya fırçası (paintbrushes) var"
    ]
  },
  "zor": {
    "0": [
      "g3-classroom-permission-dialogue.svg",
      "At the classroom door. Ece: May I come in?. Teacher: Yes, of course.. Ece: ?.",
      "Thank you!",
      "Ece içeri girmek için izin istedi, öğretmen izin verdi"
    ],
    "1": [
      "g3-classroom-two-lessons.svg",
      "Monday and Tuesday. Time, Monday, Tuesday. 9:00, Maths, Music. 10:00, English, Maths. 11:00, PE, Turkish.",
      "Monday at nine and Tuesday at ten.",
      "Maths, Pazartesi 9:00 ve Salı 10:00 satırlarında"
    ],
    "3": [
      "g3-classroom-season-posters.svg",
      "Season projects. Name, Project. Lina, Spring. Can, Summer. Ece, Autumn. Ada, Winter.",
      "Ece.",
      "Proje listesindeki Autumn (sonbahar) satırında Ece var"
    ],
    "4": [
      "g3-classroom-device-matching.svg",
      "Classroom pictures. A: a computer mouse. B: a microphone. C: a keyboard. D: a paintbrush.",
      "C",
      "Yazı yazabilmek için tuşları olan keyboard (klavye) gerekir; C görselidir"
    ],
    "6": [
      "g3-classroom-count-school-materials.svg",
      "Classroom supplies. Item, Number. Pens, 42. Rulers, 34. Notebooks, 29.",
      "There are forty-two pens.",
      "Listede pen (kalem) sayısı 42"
    ],
    "7": [
      "g3-classroom-finish-class-steps.svg",
      "On the board. 1. Work in pairs. 2. Match the words. 3. Spell the word.",
      "Work in pairs, then spell the word.",
      "Eşleştirme ikinci adım"
    ],
    "9": [
      "g3-classroom-weather-and-season.svg",
      "Weather diary. Season, Weather today. Spring, Rainy. Summer, Sunny. Autumn, Windy. Winter, Sunny.",
      "Summer and winter.",
      "Gösterilen günlerde summer (yaz) ve winter (kış) satırları sunny (güneşli)"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-classroom-two-conditions-zor-test-2.svg",
      "School timetable. Time, Monday, Tuesday. 9:00, Music, Maths. 10:00, Maths, English. 11:00, English, PE.",
      "Maths.",
      "Pazartesi sütununda 10:00 satırında Maths (matematik) yazıyor"
    ],
    "2": [
      "3-sinif-ingilizce-classroom-life-zor-test-2-soru-3.svg",
      "Classroom devices. A: a keyboard. B: a computer mouse. C: a microphone.",
      "A and B.",
      "Type yazı yazmak, move the cursor imleci hareket ettirmek demektir"
    ],
    "3": [
      "g3-classroom-seasons-in-project-zor-test-2.svg",
      "Season picture dictionary. Pupil, Season, Weather. Ada, Winter, Sunny. Ece, Spring, Rainy. Can, Winter, Windy.",
      "Can’s.",
      "Can’ın satırında hem winter (kış) hem windy (rüzgârlı) yazıyor"
    ],
    "4": [
      "g3-classroom-same-number-zor-test-2.svg",
      "School materials. Name, Pens, Rulers. Elif, 3, 2. Bora, 2, 3. Lina, 3, 3.",
      "Lina.",
      "Lina’nın pens (kalem) ve rulers (cetvel) sayıları 3 ve 3, yani aynı"
    ],
    "6": [
      "3-sinif-ingilizce-classroom-life-zor-test-2-soru-7.svg",
      "Lesson clock. Hour hand at 11; minute hand at 12.",
      "It’s eleven o’clock.",
      "Kısa akrep 11’de, uzun yelkovan 12’de"
    ],
    "7": [
      "g3-classroom-teacher-clarification-zor-test-2.svg",
      "In the lesson. Teacher: Spell the word, please.. Pupil: P - E - N.. Teacher: Great job!.",
      "Say the letters of the word.",
      "“Spell the word” kelimeyi harf harf söylemektir"
    ],
    "9": [
      "g3-classroom-classroom-counts-zor-test-2.svg",
      "Classroom record. Item, Number. Desks, 28. Chairs, 29. Lockers, 20.",
      "There are twenty-eight desks and twenty-nine chairs.",
      "Desks (sıralar) 28, chairs (sandalyeler) 29"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-ingilizce-classroom-life-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g3-classroom-name-the-ruler.svg','g3-classroom-school-bag-list.svg','g3-classroom-device-matching.svg','3-sinif-ingilizce-classroom-life-zor-test-2-soru-3.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=ingilizce&konu=classroom-life&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
