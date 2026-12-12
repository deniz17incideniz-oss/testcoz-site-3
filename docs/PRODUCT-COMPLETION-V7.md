# Ürün geliştirme takibi — V7

Soru bankası ve soru görselleri bu çalışma kapsamında donduruldu. Başlangıç: `56084f47` (12 Aralık 2026 canlı ana sürümü). Yayın kanıtı birleştirme ve canlı doğrulama sonrasında ayrıca kaydedilmelidir.

| Öncelik | İş | Durum / kabul kriteri | Commit / PR / Preview / Production / test / engel |
|---|---|---|---|
| P0 | Çalışma paneli ve konu haritası | Geliştiriliyor: hesap kapsamındaki normal sonuçlardan özet, katalog konuları ve yeterli veri uyarısı | Bu dalda; gerçek hesapla doğrulama ve yayın bekliyor. |
| P0 | Yanlış defteri | Bekliyor: soru sürümü ve öğrenci cevabı güvenle saklanmalı | Eski kayıtlarda seçilen cevap ve soru sürümü yok; geçmişi varsayarak gösterme. |
| P1 | Favoriler ve genişletilmiş devam | Bekliyor: hesap izolasyonu, kayıt hatası ve içerik sürümü kontrolleri | Tasarım ve test bekliyor. |
| P1 | En az beş yeni atölye aracı | Bekliyor: gerçek etkileşim ve erişilebilirlik | Henüz uygulanmadı. |
| P1–P2 | Kâğıtlar, plan, günlük tekrar, ses, veli özeti | Bekliyor | Henüz uygulanmadı. |
| Sürekli | Güvenlik, performans, SEO ve AdSense | Bekliyor: canlı, hesap ve rıza kanıtları ayrı doğrulanmalı | AdSense inceleme başvurusu kullanıcı onayı olmadan yapılmayacak. |

Yerel ve bağlı otomasyon aramasında soru düzenleyen bir zamanlanmış görev bulunmadı; bunun diğer bağımsız çalışma ortamlarını kapsadığı varsayılmamalıdır.
