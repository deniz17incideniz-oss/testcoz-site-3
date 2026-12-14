import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-safety-wash-compare.svg', /Ada.*su ve sabunla.*Ege.*Yalnız suyla/i, 'Ada', 'sabun kullanmak'],
    1: [original('kolay',2), /kırmızı bir insan simgesi/, 'Kaldırımda beklemeli.', 'geçişe başlanmayacağını'],
    3: ['g2-safety-password-message.svg', /ödül sözü.*oyun şifresi/, 'Şifreyi paylaşmadan mesajı bir aile büyüğüne göstermeli.', 'Ödül sözü şifre paylaşmayı güvenli kılmaz'],
    4: [original('kolay',5), /A: mavi bir daire.*B: mavi bir kare/, 'B', 'B’de çizgili zeminin üzerinde yürüyen bir insan'],
    6: ['g2-safety-location-card.svg', /C kartında Parkın ana kapısında/, 'C', 'bir yer tarifidir'],
    7: [original('kolay',8), /ikinci adım boş/, 'Ellerimi sabunla ovuştururum.', 'sabunla ovuşturulur'],
    9: [original('kolay',10), /Duru kartında Bahçede yürüyor/, 'Duru', 'Yürüyüş bedenin hareket ettiği'],
  },
  orta: {
    0: ['g2-safety-sleep-window.svg', /21.00.*07.00.*23.00.*07.00/, 'Aslı’nın', 'Daha erken yatmak'],
    1: [original('orta',2), /B kartında araç yaklaşırken kaldırımda/, 'B, çünkü araç durmadan güvenle yola çıkılamaz.', 'aracın durduğunu kanıtlamaz'],
    3: ['g2-safety-wash-again.svg', /sonra çamurlu topunu/, 'Tekrar su ve sabunla yıkamak', 'daha sonra kirlendiğinde'],
    4: [original('orta',5), /hiçbir yer adı verilmemiş/, 'Yer bilgisi', 'yakındaki ayırt edici noktayı'],
    6: ['g2-safety-cycle-sign.svg', /B mavi dairede beyaz bisiklet/, 'B levhasından', 'bisikletlilere ayrılan'],
    7: [original('orta',8), /Ev adresimi sohbete yazayım/, 'Yalnız A', 'ev adresi kişisel bilgidir'],
    9: [original('orta',10), /Pazartesi, Salı ve Çarşamba/, 'Ada üç gün yemekten önce ellerini sabunla yıkadı.', 'Uyku, yemek türü ve ulaşım'],
  },
  zor: {
    1: [original('zor',2), /B yolu kaldırımda sağa dönüp beyaz şeritli geçitten/, 'B, geçit çizgisinde de olsa trafiği kontrol etmeli.', 'trafiğin durduğunu tek başına göstermez'],
    4: [original('zor',5), /iki kraker paketi.*bir elma ve bir yoğurt/, 'B, çünkü elma ve yoğurt farklı yiyecekler.', 'her parçanın türüne bakarız'],
    7: [original('zor',8), /Olay işareti 2. kapının hemen içindeki/, 'Parkın 2. kapısından girince, düz yol üzerinde.', 'daha belirgin bir tarif'],
  },
  'zor-test-2': {
    0: ['g2-safety-evidence-zor-test-2-1.svg', /ikinci kart kirli topu/, 'Ellerini yeniden su ve sabunla yıkamalı.', 'daha sonra kirli topa dokundu'],
    1: ['g2-safety-evidence-zor-test-2-2.svg', /takım adını.*oyun bölümünü.*fotoğrafını/, 'Çocuğun fotoğrafını istemesi', 'Fotoğraf ise kişisel bilgidir'],
    3: ['g2-safety-evidence-zor-test-2-4.svg', /yeşil insan figürü.*kırmızı insan figürü/, 'Yalnız B', 'önce trafik kontrol edilir'],
    5: ['g2-safety-evidence-zor-test-2-6.svg', /düştüğü ve ayağa kalkamadığı/, 'A', 'gözlenen olayı anlatır'],
    7: ['g2-safety-evidence-zor-test-2-8.svg', /beyaz bisikletli mavi dairenin altında/, 'Yaya geçidi ile Bisiklet yolu', 'Etiketleri değiştirince'],
    8: ['g2-safety-evidence-zor-test-2-9.svg', /Salı satırında Kayıt yok/, 'Çizelgede pazartesi ve çarşamba yürüyüş kaydı var.', 'bu, o gün hiç hareket etmediğini göstermez'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-sagligim-ve-guvenligim-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} hygiene, private information, traffic and emergency diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if ([original('kolay',2),'g2-safety-password-message.svg','g2-safety-cycle-sign.svg',original('zor',2),'g2-safety-evidence-zor-test-2-4.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=sagligim-ve-guvenligim&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
