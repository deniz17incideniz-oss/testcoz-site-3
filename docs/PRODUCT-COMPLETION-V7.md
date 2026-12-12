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
