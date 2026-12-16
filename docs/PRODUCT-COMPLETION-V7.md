# Ürün geliştirme takibi — V7

Soru bankası ve soru görselleri bu çalışma kapsamında donduruldu. Başlangıç: `56084f47` (12 Aralık 2026 canlı ana sürümü). Başka bir süreçten gelen `71d0ef30` korunarak panel bu sürümle doğrulandı.

| Öncelik | İş | Durum / kabul kriteri | Commit / PR / Preview / Production / test / engel |
|---|---|---|---|
| P0 | Çalışma paneli ve konu haritası | İlk sürüm canlı: hesap kapsamındaki normal sonuçlardan özet, katalog konuları ve yeterli veri uyarısı. Eksik: konuya özgü atölye/kâğıt bağlantıları ve doğrulanmış yanlış sayısı. | Commit `00818d0`, [PR #104](https://github.com/deniz17incideniz-oss/testcoz-site-3/pull/104); Preview hazır; [production](https://testcoz.pro/panel.html) hazır. Tam CI, yerel kalite ve 15 hedefli tarayıcı testi geçti; güncel ana sürümle 4 ilgili senaryo tekrar geçti. Canlı sayfa içeriği doğrulandı; gerçek hesaplı kullanım henüz doğrulanmadı. |
| P0 | Yanlış defteri | Bekliyor: soru sürümü ve öğrenci cevabı güvenle saklanmalı | Eski kayıtlarda seçilen cevap ve soru sürümü yok; geçmişi varsayarak gösterme. |
| P1 | Favoriler ve genişletilmiş devam | Bekliyor: hesap izolasyonu, kayıt hatası ve içerik sürümü kontrolleri | Tasarım ve test bekliyor. |
| P1 | En az beş yeni atölye aracı | Bekliyor: gerçek etkileşim ve erişilebilirlik | Henüz uygulanmadı. |
| P1–P2 | Kâğıtlar, plan, günlük tekrar, ses, veli özeti | Bekliyor | Henüz uygulanmadı. |
| Sürekli | Güvenlik, performans, SEO ve AdSense | Bekliyor: canlı, hesap ve rıza kanıtları ayrı doğrulanmalı | AdSense inceleme başvurusu kullanıcı onayı olmadan yapılmayacak. |

Yerel ve bağlı otomasyon aramasında soru düzenleyen bir zamanlanmış görev bulunmadı. Buna rağmen çalışma sırasında başka bir kaynaktan ana dala soru değişikliği geldi; o kaynağın zamanlaması veya yetkisi bu kontrolden anlaşılamadı.

## V8 — 13 Aralık 2026

| Öncelik | İş | Durum / kanıt / kalan engel |
|---|---|---|
| P0 | Beş yeni atölye etkinliği | Bu dalda: geometri, alan-çevre, grafik-veri, sanal elektrik devresi ve hece birleştirme. Önizleme ve canlı yayın durumu PR üzerinden doğrulanmalı. Para, İngilizce ve diğer istenen araçlar henüz yok. |
| P0 | Yanlış defteri veri çekirdeği | Ayrı geliştirme dalında soru/görsel sürümü ve sunucu tarafında sonuç doğrulaması hazırlanıyor; saklama, tekrarlanan eşzamanlı isteklerde tek kayıt güvencesi ve kullanıcı arayüzü henüz yok. Öğrenci verilerine yazılmadı. |
| P1 | Favoriler ve diğer V8 istekleri | Henüz uygulanmadı. |

`Generate Test HTML` iş akışının DOCX kaynaklı test üreten işi [PR #109](https://github.com/deniz17incideniz-oss/testcoz-site-3/pull/109) ile koşul kullanılarak duraklatıldı; GitHub ayarlarındaki iş akışı durumu değiştirilmedi. Görünen en son çalışması 10 Haziran 2026 tarihli, bu nedenle Aralık ayındaki değişikliklerin kaynağı olduğu doğrulanmadı. Açık editoryal PR #105 korunuyor. Kalite kontrolleri ve dağıtım iş akışları değiştirilmedi.

## V9 — bağlantılı öğrenme

Sesli okuma geliştirmesi: soru ve seçenekler, yalnız tarayıcının yerel olarak bildirdiği Türkçe veya İngilizce ses varsa isteğe bağlı okunur. Soru değişince okuma durur; doğru cevap ve çözüm okunmaz. Yerel testleri geçti; ilgili PR ve canlı yayın ayrıca doğrulanmalıdır.
Birleşik çalışma kâğıdı geliştirme paketi: aynı sınıf ve derste, aynı seviye ve test numarasına sahip birden fazla konu seçilip her konudan eşit sayıda (1–10) soru alınabilir. Cevap anahtarı ve açıklamalar gerçek soru sırasını izler. Konu başına farklı soru sayısı seçimi ve sınıflar/dersler arası birleştirme bu sürümde yoktur. Yayın durumu ilgili PR üzerinden doğrulanmalıdır.

Test sonuçlarından aynı testin çalışma kâğıdına, eşleşen konularda atölyeye ve paneldeki konu kartlarından ilgili araca bağlantı ekleniyor. Atölye bağlantısı doğru aracı açıp ilgili ders sayfasına dönüş sunuyor. Eşleşmeler merkezî ve sınırlı; bulunmayan eşleşmeler gösterilmiyor. Yayın durumu ilgili PR ve deployment üzerinden doğrulanmalı. Yanlış defteri, favoriler, diğer araçlar ve V9'un kalan kapsamı bu değişiklikle tamamlanmış değildir.

İngilizce görselli kelime kartlarına green, yellow, three, cat ve fish eklenerek kapsam 10 kelimeye genişletiliyor. Yerel mobil/masaüstü, klavye ve erişilebilirlik testleri ile soru bankası doğrulaması yapıldı. Aile, daha geniş sayı kapsamı, ses ve ayrı eşleştirme oyunu henüz eklenmedi; Preview ve production durumu ilgili PR ve deployment üzerinden doğrulanmalıdır.

## Test favorileri — sınırlı sürüm

Testleri aynı sekmede favoriye ekleme, listeleme ve kaldırma; misafir ya da doğrulanmış mevcut oturum kapsamında hazırlanmıştır. Bu sürüm soru favorileri, tekrar setleri veya hesaplar arası eşitleme sağlamaz. Oturum değişimi ve saklama hataları hedefli testlerle kontrol edilmiştir; Preview ve production durumu PR üzerinden doğrulanmalıdır.
