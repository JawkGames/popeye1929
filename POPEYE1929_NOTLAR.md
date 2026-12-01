# Popeye 1929: Iron Armada — Oyun Notları

Bu dosya `README.md` ile senkron tutulmaktadır. Tüm güncel can, hasar, konserve, formasyon ve sürüm bilgileri için `README.md` dosyasına bakınız.

- **Güncel Sürüm:** `v0.056`
- **Görsel Üretim Kotası Durumu (Claude İçin Not):** `HTTP 429 (RESOURCE_EXHAUSTED)` — Görsel üretim kotası **02.12.2026 saat 17:41**'de (TSİ) sıfırlanacak.
- **Aktif Düşman Sayısı:** Toplam **93** aktif düşman (**42 normal düşman**, **51 benzersiz Boss**).
- **Not:** Değişiklikler görsel kontrol yapılmadan yapılıyor, hataları kullanıcı bildiriyor. Üretilen ve kullanılan tüm karakter/parça görselleri ortalanmış, sağa bakan, dik duran çizimlerdir.

## v0.056 — Gizlilik Seçenekleri Butonu (UMP)
- Duraklatma ekranında "Gizlilik Seçenekleri" butonu; yalnızca UMP `privacyOptionsRequirementStatus === 'REQUIRED'` olan ülkelerde (AB/EEA, UK vb.) görünür, `AdMob.showPrivacyOptionsForm()` açar (`Ads.refreshPrivacyStatus/needsPrivacyButton/showPrivacyOptions`). Form içeriği AdMob > Gizlilik ve mesajlaşma'daki GDPR mesajından gelir.

## v0.055 — Temel Reis Öfkesi
- En fazla bonus 1. seviyede %25, her seviye +%5 (10. seviye %70); hasar ve atış hızına ayrı ayrı uygulanır (eksik cana oranlı).

## v0.054 — Duraklatma Paneli Yeni Görsel
- Duraklatma yetenek paneli kullanıcının yaptığı sarı kurdeleli panel görseliyle (`pause_panel_v2`, `ui_cards_rarity_atlas.png` içinde); üst/alt bant oranı korunur, orta uzar (`PAUSE_SKILLS.CARD_KEY/TOP/BOT/RIBBON_Y/PAD_X`).

## v0.053 — Uçak Büyümesi, Element Efekti, Duraklatma Yetenek Paneli, Nadirlik Kurdeleleri
- Normal düşman bölüm başı büyüme %0.8 → %0.5 (1.85x tavan aynı). Boss bölüm başı büyüme 4.5 px → 2 px.
- Oyuncu uçağı: `PLAYER.DRAW_SCALE 1.5` (+%50) × `(1 + (bölüm-1) × PLAYER.STAGE_GROWTH 0.01)`; bölüm sayacı prestijde sıfırlanmadığı için büyüme korunur, üst sınır yok. `Player.getShipScale()` ortak: namlu/lazer çıkış noktaları, yardımcı uçak yuva aralıkları ve alt sınır buna göre. Hitbox, mermi ve yardımcı uçak boyları değişmedi; lazer kalınlığı sabit.
- Element görseli: yuvarlak hale kaldırıldı. `ELEMENT_FX` tik aralığında (0.5 sn) düşman sprite'ı element rengine kısa boyanır (~0.13 sn'de söner) + sprite kenarını izleyen nabızlı parlak çizgi. `Atlas.draw` yeni `tint`/`outline` seçenekleri, ortak `_silhouette()`.
- Atlas taşmaları temizlendi: komşu sprite'ın kareye taşan parçaları (env_pack4 kuleleri/ispanak kutusu, final boss çevre, boss_24-26, e2_14, ebul_12/15) PNG'lerden silindi.
- Seviye kartları nadirliğe göre kurdele rengi: yaygın gri, az yaygın turkuaz, nadir kırmızı, epik mor (`ui_cards_rarity_atlas.png`, `SkillSystem.RARITY_CARD`).
- "Kısa Reklam · Yenile": solda şimşek+oynat, sağda yenile ikonu, yazı ortada (`drawIconActionButton` rightIcon), ⚡ karakteri kaldırıldı.
- Duraklatma ekranı: amblem/başlık/Devam/Yeniden Başla yukarıda kompakt; altında Devam genişliğinde kurdeleli kart çerçevesi (`Atlas.drawVSlice`) içinde sahip olunan yetenekler kare kutucuklarda (seviye sayısı köşede). Kutucuk en fazla 59 px, sığmayınca küçülür, panel içeriğe göre uzar (`PAUSE_SKILLS`).

## v0.052 — Düşman ve Boss %50 Büyük
- `ENEMY_SCALE: 1.5` (ENTITY_SCALE üstüne): normal düşman ve Boss gövdeleri ile çarpışma yarıçapları %50 büyüdü; boss namlu/patlama/dron ofsetleri boss boyuna göre. Düşman mermileri değişmedi.

## v0.051 — Yetenek Dengesi, Seviyeli Yetenekler, Nadirlik, Yeni Arayüz Görselleri, 16 Yardımcı Uçak
- **Kalın mermi** hasarı 72 → 80 (birleşmede güç düşmesin).
- **Alakasız ekstralar kaldırıldı:** Asit +%15 hasar yok; Dev Kalibre +%10 (was 12); Ön Ekstra Namlu max kademede +%10 (was 12); Hiper Gatling sadece +%30 atış hızı (kademe atlatmaz); Saf Ateş Gücü sadece +%15 hasar (kademe atlatmaz); Yardımcı Uçak Filosu sadece +1 uçak (+%15 uçak hasarı yok). Kritik ve Çifte Ispanak Ziyafeti aynı.
- **Çifte Namlu Evrimi:** +2 kademe yerine her mermi yarım hasarlı ikiz mermiye bölünür, saldırı gücü +%10 (80 → 2×44 = 88).
- **Seviyeli yetenekler (`SkillSystem.TUNING`: base + (seviye-1)×step, en fazla 10):** İçinden Geçen 2→11 düşman, Duvardan Seken 2→11, Zincirleme Sekme 2→11, Turbo Tetik +%10/seviye, Kritik Nişangâh %8 +%4, Yıkıcı Kritik +0.3x/seviye (ilk alışta +%6 şans), Hayalet Manevra %10 +%2, Temel Reis Öfkesi %16 +%4, Dretnot Avcısı %15 +%5, Çelik Gövde her alışta +%10 can, Komutan Bilgeliği %15 +%5, Otomatik Tamir 1 +0.5 can/sn, Vampirik 1 +0.25 can/öldürme, Ateş %50 +%5/sn, Buz %25 +%2 yavaşlatma, Asit %25 +%3/sn, Yörünge Çapa 8, Uçak Filosu 6, İnfazcı 9 (%2 → %10). Kart açıklamalarındaki `{v}` alınacak seviyenin değerini gösterir (`SkillSystem.describe`).
- **İnfazcı:** Boss olmayan düşmana değen ilk merminin `%2 + %1/seviye` anında öldürme şansı; tutmazsa o düşman için bir daha bakılmaz (`e.execChecked`).
- **Nadirlik (3 kartta çıkma):** `RARITY_WEIGHT` common 10 / uncommon 6 / rare 3 / epic 1.5 ağırlıklı, tekrarsız seçim (yaklaşık %12 / %7 / %3,5 / %1,8).
- **Duvardan Seken Mermi:** Aşağı inen mermi alt kenardan da seker (sekme sınırından düşer).
- **Düşük can:** Can `LOW_HP_OFFER` (%30) altına inince can reklamı teklifi bekleme süresini atlar (aynı teklif en erken 25 sn'de bir).
- **Yardımcı uçaklar:** 6 yuva, kanat devamı gibi açılır; duvara yaklaşınca oyuncuya ve birbirine sıkışır, yer kalmayınca duvara değmeden üst üste yığılır, oyuncunun öbür tarafına geçmez (`getWingmanSlotXs`). Ana silahın ortadaki mermisini atar; ana silah full olunca önce +2 küçük yan mermi (`wingExtra`), sonra hasar bonusu.
- **16 yardımcı uçak görseli (`assets/wingmen_prestige16_atlas.png`, `wingman_pr0..15`):** Oyuncunun prestij uçağının drone hali; egzoz alevleri `PRESTIGE_PLANES` verisinden.
- **Yeni arayüz (`assets/ui_v2_atlas.png`):** 9-parça butonlar (`Atlas.drawButton9` navy/green/gold, 4 oran) tüm modal/reklam butonlarında; yeni yetenek kartı çerçevesi (başlık bandında etiket, yeşil kurdelede "N. SEVİYE" / "ÖZEL GÜÇ"); modal panel (`draw9`); yeni ikonlar (yenile, kısa reklam, video reklam); çapa rozeti yerine duraklat / prestij / teklif / başlık rozetleri.
- Eski 8 kademe alev/egzoz tablosu (`EXACT_NOZZLES`, `TIER_FLAME_COLORS`) kaldırıldı.

## v0.050 — AdMob Google Kurallarına Uygun Düzen (src/ads.js = www/src/ads.js)
- **AB İzin Penceresi (UMP/GDPR):** `ad.initialize()` sonrası, hiçbir reklam yüklenmeden önce `requestConsentInfo()`; `isConsentFormAvailable && status === 'REQUIRED'` ise `showConsentForm()`. Kendi try/catch'inde; hata olursa reklam yüklemeye devam.
- **Ortak sistem:** 3 reklam türü (`rewarded` Ödüllü Video, `rewardedInterstitial` Ödüllü Geçiş, `interstitial` Geçiş) `Ads.TYPES` verisinden tek `load` / `showType` / `finish` fonksiyonlarını kullanır.
- **Yükleme:** Tür başına `loading` bayrağı (aynı anda tek istek), zaten yüklüyse yeni istek yok. Hata olursa 30 sn → 60 → 120 … en fazla 5 dk ikiye katlanarak tekrar; başarıda sıfırlanır.
- **Kapanış olayları:** Ses geri açma + yeni yükleme `...Dismissed` / `...FailedToShow` olaylarında (ayrıca 150 sn güvenlik zaman aşımı). Ödül sadece `onRewardedVideoAdReward` / `onRewardedInterstitialAdReward` geldiyse verilir.
- **Geçiş reklamı yeri:** Boss ölürken (oyun akarken) gösterilmiyor artık; bölüm geçişinin karanlık bekleme anında (`hold`, prestij geçişlerinde değil) ve Game Over'da "Yeniden Başla"da gösterilir, kapanınca devam edilir. 90 sn aralık kuralı sürüyor. Oyuncunun ömür boyu ilk 2 bölümünde (`popeye1929_stages_cleared` < 2) geçiş reklamı yok. Molada reklam hazır değilse beklemeden atlanır.
- `ADMOB.IS_TEST: false`, gerçek kimlikler. Tarayıcıda (Capacitor yok) reklamsız simülasyon aynen çalışır (ödüllüler direkt ödül verir, geçiş reklamı atlanır).

## v0.049 — Kullanılmayan Buton Görselleri Silindi
- `ui_icons_atlas.png` içindeki hiç kullanılmayan sarı/altın çerçeveli butonlar (`icon_pause`, `icon_sound_on/off`, `icon_fullscreen`, `icon_lang`, `icon_play`) ve `btn_gold` görselden silindi, atlas kayıtları kaldırıldı (dosya 1,59 MB → 0,64 MB). Oyundaki asıl butonlar lacivert `ui_button`.

## v0.048 — Mıknatıs, Müzik/Ses, Destek Uçağı Mermisi, Element Değerleri, Game Over Prestij Hedefi, Hiper-Geçiş Toplama
- **XP mıknatısı:** Kaçan kristal, alt kenarı ekranın en alt görünen kenarına değince mıknatıslanır (eskiden `H - 115`'te erken başlıyordu; elle toplama +%10 bonusu artık kaçmıyor).
- **Müzik & ses (`src/audio.js`, `assets/audio/`, kaynaklar `assets/audio/CREDITS.md`, hepsi CC0):** Bölüm müzikleri 5 parça döner (Juhani Junkala Level 1–3, Stage 1–2), boss'ta Boss Fight parçası; duraklat/seviye seçimi/game over/reklamda müzik durur, parça kaldığı yerden devam eder, geçişler yumuşak. Özel efektler: boss kesme (uzun patlama + kazandı jingle'ı), ölüm (patlama + kaybetti jingle'ı). Dosyalar yüklenene kadar eski sentez müzik/efekt yedek olarak çalar.
- **Destek uçakları:** Wingman ve geçici filo oyuncunun o anki en gelişmiş ana mermisini atar (`getSupportShot`: merdivende kalın varsa kalın, element mermisi görseli, dev mermi/mermi hızı yetenekleri dahil).
- **Elementler (`ELEMENTS`):** Buz hareket+atış hızını %25 kırar; Ateş saldırı gücünün %50'si/sn, 2 sn; Zehir/Asit saldırı gücünün %25'i/sn, 4 sn (asidin mevcut +%15 ekstra hasarı korunuyor). Yetenek açıklamaları güncellendi.
- **Game Over:** Sıradaki ulaşılamayan prestij (P numarası, bölümü, kaç bölüm kaldığı) ve o prestijde açılacak uçak görseli gösterilir.
- **Hiper-geçiş:** Bölüm sonu fişek uçuşunda ekrandaki tüm XP kristalleri oyuncuya çekilir; yetişemeyenler geçiş bitince anında toplanır.

## v0.047 — Herkes %25 Büyütüldü
- `ENTITY_SCALE` 0.5 → 0.625; oyuncu (`WIDTH 48, HEIGHT 54, HITBOX 11`), yardımcı uçak (`DRAW_H 30`, ofsetler), geçici jetler, XP toplama yarıçapı (`35`), düşmanlar, Boss, oyuncu mermileri, iri düşman mermileri, efektler, kalkan, yörünge, lazer %25 büyüdü. İnce düşman mermileri değişmedi.

## v0.046 — %50 Ölçek, 16 Prestij Uçağı, Her 5 Boss'ta Prestij, Silah/Yetenek Dengesi ve Arayüz Uyarıları
- **Genel %50 ölçek (`ENTITY_SCALE: 0.5`):** Oyuncu uçağı (`PLAYER.WIDTH/HEIGHT/HITBOX`), yardımcı uçaklar (`WINGMAN.DRAW_H`, `OFFSETS`), normal düşmanlar, Boss başlangıç boyutu (namlu/patlama/dron ofsetleri boss boyuna göre), oyuncu mermileri (`spawnPlayerBullet`), efekt/patlamalar (`spawnVfx`, `spawnExplosion`), kalkan, yörünge küre/çapaları, lazer genişlikleri, XP kristali ve çarpışma yarıçapları. Namlu çıkış noktaları küçük uçağa oturacak şekilde ölçeklendi.
- **Düşman/Boss mermileri:** İnce kıymık/ok tipleri (`THIN_ENEMY_BULLETS`: dart, ebul_1/3/6/7/11) aynı boyutta; iri küre ve ağır mermiler %50 küçük.
- **Döner Testere & Sonik Hilal:** Hasar yarıya, atış sıklığı ve mermi hızı 2 katına.
- **Ana silah:** `FIRE_INTERVAL` 0.145 → 0.290, hasar ince 20 → 40, kalın 36 → 72 (toplam hasar aynı, ekran daha sakin).
- **Reklam:** Ekstra yetenek veren sağ kenar teklifi (`free_skill`) artık Ödüllü Video (`adType: 'video'`). Diğer +yetenek reklamları zaten videoydu.
- **Sağ kenar teklif barı:** Toplam süre aynı; görsel azalma 3 kademeli (`OFFER_BAR_CURVE`: barın ilk yarısı 5 sn, sonraki %40'ı 10 sn, son %10'u 15 sn).
- **Düşük can nabzı:** Can `LOW_HP_WARN` (%25) altında ekran kenarlarında hafif kırmızı nabız.
- **Boss faz çentikleri:** Boss barında `BOSS_PHASES` (%65, %30) altın çentikleri; faz geçişinde kısa `FAZ 2!` / `ÖFKE!` bildirimi.
- **Element ışıkları:** Hasar sayısı yazılmaz; etkilenen düşmanın çevresinde renkli parlama (`ELEMENT_GLOW`: ateş kırmızı-turuncu, buz mavi, asit yeşil, yıldırım mor). Sadece kritik vuruşta kısa `KRİTİK!` yazısı (düşman başına 0.6 sn'de en fazla 1).
- **P / O / L test kısayolları:** Sadece tarayıcıda; Android uygulamasında kapalı.
- **Döner çapa:** 180° çevrildi, kancalı uç dışarı bakıyor.
- **16 Prestij Uçağı (`assets/player_prestige16_atlas.png`, `src/planes.js`):** Kullanıcının gönderdiği düz / sağa yatık / sola yatık 16'lı sayfalardan `player_pr0..15_center/left/right`. Her prestijde sıradaki uçak açılır (P0 kahverengi çift kanatlı → P15 altın jet). Pervaneli P0–P7'de egzoz alevi yok; jetlerde (P8–P14) egzoz noktaları ve alev rengi `PRESTIGE_PLANES` verisinde; P15'in alevi görselde. Yardımcı uçaklar şimdilik eski `wingman_t0..7` (yenileri kullanıcıdan gelecek).
- **Prestij her 5 Boss'ta (`PRESTIGE_EVERY: 5`):** 6, 11, 16, 21... bölümler. Çarpan yine o anki düşman çarpanına göre. Kalıcı prestij kaydı eşiği de buna bağlandı.
- **Bölüm uzunluğu:** Her bölüm bir öncekinden %10 yerine %5 uzun (`STAGE_LENGTH_STEP: 0.05`).

## v0.045 — Kalıcı Prestij Kaydı & Oyun Başında Kaldığı Prestijden Reklamla Başlama
- **Kalıcı Prestij Kaydı (`src/main.js`, `src/ui.js`):** Oyuncunun ulaştığı en yüksek Prestij (`stage`, `prestigeCount`, `mult`) `localStorage` (`popeye1929_best_prestige`) içinde saklanır ve oyun bitince silinmez.
- **Oyun Başı Seçim Ekranı (`START_PRESTIGE_CHOICE`):** Kayıtlı Prestij'i olan oyuncu her yeni oyuna başlarken (Menü / Pause / Game Over → Başla/Yeniden Başla) ekrana seçim kutusu gelir: **Ödüllü Video ile kaldığı Prestij seviyesinden (`PRESTİJ X · BÖLÜM Y`, o prestij uçağı + çarpanı + 3 başlangıç yeteneği)** başla veya **Ücretsiz olarak En Baştan (Bölüm 1)** başla.

## v0.041 — 8 Kademeli Popeye Pilotlu Uçak Evrimi (3D Kanat Yatışı), 8 Eşleşen Wingman ve 8 Özel Motor Alevi
- **Yeni 8 Kademe Oyuncu Uçak & Alev Atlasları (`assets/player_tiers_atlas.png`, `assets/player_thrusters_atlas.png`):** Kullanıcının şeffaf PNG olarak gönderdiği 8 kademeli Popeye pilotlu uçak serisi (Düz, Sola 3D Yatış, Sağa 3D Yatış, Wingman) ve 8 özel motor alevi (`thruster_t0..t7`) her prestijde kademe atlayacak şekilde (`t0..t7`) `src/player.js` ve `src/atlas.js`'ye bağlandı.

## v0.040 — 96 Yeni Görsel (6 Dev 4×4 Atlas): 51 Benzersiz Boss, 42 Normal Düşman, 24 Yeni Çevre Objesi, 2 Kademe Prestij Uçağı & Yeni Mermiler
- **6 Yeni Şeffaf Atlas (`assets/prestige_ships_bullets_atlas.png`, `bosses_pack2_atlas.png`, `bosses_pack3_atlas.png`, `final_bosses_env_atlas.png`, `enemies_pack2_atlas.png`, `env_pack4_proj_atlas.png`):**
  - **36 Yeni Boss (`boss_15..boss_50`):** Bölüm 1..50'nin her biri artık kendine özel benzersiz Boss'a sahip + 51. Omega Boss.
  - **16 Yeni Normal Düşman (`e3_1..e3_16`):** 16+ bölümlerin karışık düşman havuzuna eklendi (toplam 42 benzersiz normal düşman).
  - **24 Yeni Çevre/Kenar Objesi (`env3_1..12`, `env4_1..12`):** Bölüm 16..51 paletlerine dağıtıldı.
  - **2 Kademe Prestij Oyuncu Uçağı & Wingman (`src/player.js`):** 1. Prestijde Altın Amiral Jeti (`player_p1_*`, `wingman_p1`), 2+ Prestijde Hiper Plazma Jeti (`player_p2_*`, `wingman_p2`) otomatik açılır.
  - **8 Yeni Düşman/Boss Mermisi (`ebul_11..18`):** Yeni düşmanlara ve bosslara bağlandı.
  - **Orijinal `can_xp_overdrive` Konservesi & 3 Yeni Özel Mermi:** Eski birleştirme XP+ konservesi yenisiyle değiştirildi; `proj_plasma_nuke`, `proj_barrage_rocket`, `proj_nova_star` ilgili yeteneklere bağlandı.

## v0.037 — 16'lı Yeni Reklam/Bonus İkon Atlası, Maskeli Bar, Sarı Ok, Ateşli Fişek İzi ve Bölüm Tasarım/İsim Düzeltmesi
- **16'lı Şeffaf Bonus/Reklam Atlası (`assets/bonus_offers_atlas.png`, `src/atlas.js`, `src/ui.js`, `src/main.js`, `src/player.js`):** Kullanıcının gönderdiği 4×4 görsel siyah arka plandan şeffaf PNG'ye dönüştürüldü ve tüm teklif ikonları (`offer_heal..offer_takeall3`), `BONUS` sarı oku (`offer_arrow`), maskeli 30 sn geri sayım barı (`offer_bar_empty` / `offer_bar_full`) ve bölüm sonu uç uca eklenen kesintisiz ateşli fişek izi (`fire_trail_seg`) oyuna bağlandı.
- **Bölüm Çift Tasarım & Numara Temizliği (`src/stages.js`):** Bölüm 12 (`BOYUT GEÇİDİ`) ve 16+ zeminli bölümlerde zemin ile nebula üst üste binmesi kaldırıldı; 16..50 tema adlarının sonundaki gereksiz `1, 2, 3` numaraları temizlendi (bölümler 1'den sonsuza kadar kesintisiz sayar).

## v0.036 — Ödüllü Geçiş Reklamı, Sağ Kenar Bonus Teklifleri, Her 10 Boss Prestij, Boss Ganimeti, Kesin XP & Ateşli Fişek İzi
- **AdMob Çift Reklam Katmanı (`src/config.js`, `src/ads.js`):** Yeni **Ödüllü Geçiş Reklamı** birimi (`ca-app-pub-7983529419004158/4157618182`) eklendi.
  - **Hızlı/ufak teklifler (`⚡ KISA REKLAM` → Ödüllü Geçiş):** Tam Can, 60 sn 2x XP, 60 sn Süper Mıknatıs (+%20 toplam XP), 45 sn 2x Hasar, 30 sn Hiper Ateş Hızı, 45 sn Yardımcı Filo (+2 destek jeti), Ispanak Süper Bombası (tüm normal düşmanları kesin öldürür + XP düşürür, boss'a %10 vurur), Boss Zırhı (20 sn kalkan + boss canı -%20), 10 levelda bir +1 Yetenek, Yetenek Yenileme.
  - **Büyük ödüller (`🎬 REKLAM İZLE` → Ödüllü Video):** Dirilme, Menü Güçlü Başlangıç (+1 Yetenek + 15 sn Kalkan), 5. Seviye Bonusu ("3'ünü Birden Al"), Her Boss Sonrası Ganimet (+1 Yetenek + Tam Can), Prestij `+1x` Ekstra Çarpan, Prestij Sonrası "+2 Ekstra Yetenek".
- **Sağ Kenar Teklif İkonu & 30 sn Maskeli Bar (`src/ui.js`, `src/main.js`):** Ekranın sağ 3/4 yüksekliğinde çarpısız ikon, altında 30 sn maskeli geri sayım barı, ilk 6 sn solunda `BONUS →` oku; tıklanınca oyun durur ve teklif kutusu açılır.
- **Her 10 Boss'ta Dengeli Prestij (11, 21, 31...):** Ücretsiz çarpan o bölümün düşman çarpanının yukarı yuvarlanmışı (`Math.ceil(mult)` → `4x, 7x, 10x, 13x...`), reklamlı `+1x` ekstra (`5x, 8x, 11x, 14x...`). Peş peşe 3 yetenek seçimi ardından reklamla +2 ekstra yetenek teklifi çıkar.
- **Her Ölümde Kesin XP (`src/main.js`):** Bomba, dirilme ve uçağa çarpma sonucu ölen tüm normal düşmanlar artık her bölümde kesin öldürülür ve her halükarda XP kristali düşürür.
- **Bölüm 16+ Düşman & Renk Karıştırma + Hasar Ölçeği (`src/enemies.js`, `src/atlas.js`):** 16+ bölümlerde tüm 26 normal düşman bölüme göre karıştırılır ve renk tonları (`hue-rotate`) çeşitlendirilir; düşman hasarı bölüm başına `+%12` artar.
- **Bölüm Sonu Ateşli Fişek İzi (`src/player.js`):** Hiper geçişte uçağın sadece arkasında (geçtiği yerde) uç uca eklenen ateşli lazer şeridi iz bırakır.

## v0.035
- **Bölüm Sonu Hiper Warp Uçuşu (`src/main.js`, `src/player.js`):** Boss yenildiğinde uçak kontrolden çıkar, ekranın ortasına gelir ve arkasında kalın parlayan lazer izi bırakarak aşırı hızla ekranın tepesine fırlar; ardından ekran kararıp yeni bölüm adı (`BÖLÜM X`) veya 51+ Prestij ekranı açılır.
- **Klavye Deneme Kısayolları (`src/player.js`, `src/main.js`):** `P` = sonraki bölüm, `O` = önceki bölüm, `L` = bulunulan bölümün Boss'unu anında getirir (`Escape` = duraklat).
- **1. Bölüm İlk 10 Dalga Mermisiz (`src/enemies.js`):** 1. bölümde ilk 10 dalga ateş etmeden gelir, 11. dalgadan itibaren normal ateş başlar.

## v0.034
- 1. bölümde `%10` bonus olmadan ilk seviye (`720 XP`) tam **8 dalgada** (`824 XP`) tamamlandığı için ilk **8 dalga** mermisiz, 9. dalgadan itibaren normal ateşli olarak güncellendi.

## v0.033
- 1. bölümün ilk 5 dalgasındaki düşman araçları normal formasyonlarında gelir ancak ateş etmez (`attackStyle: 'none'`); 6. dalgadan itibaren normal ateş etmeye başlarlar.

## v0.032
- Tüm bölümlerde normal düşman canları **1.5x** (`base.hp * 1.5 * mult`) olarak güncellendi (Boss canı 3x korundu).

## v0.031
- Tüm bölümlerde normal düşman canları **2x** (`base.hp * 2 * mult`), Boss canları **3x** (`base.hp * 3 * mult * BOSS_POWER`) olarak güncellendi.

## v0.030 — 50+ Sonsuz Bölüm, Prestij (51+), Ekran Kararma Geçişleri, 3x Düşman Canı, Element Dönüşümlü Mermiler ve Denge Güncellemesi
- **50 Bölüm & Sonsuz Sayaç (`src/stages.js`, `src/enemies.js`):** Toplam bölüm sayısı 50'ye çıkarıldı; 15. bölümdeki karadelik tamamen kaldırıldı. 50. bölüm bitince 1'e dönülmez, `51, 52, 53...` şeklinde sonsuza devam eder.
- **Bölüm Uzunluğu & Zorluk (`src/config.js`, `src/enemies.js`):** Bölüm uzunluğu 2 katına çıkarıldı (`PHASE_1: 50s`, `PHASE_2: 120s`, `PHASE_3: 190s`) ve her yeni bölüm bir öncekinden `+%10` daha uzun olacak şekilde ölçeklendi. Tüm bölümlerde düşman canları 3 katına çıkarıldı.
- **Oranlı Boyut Artışı (`src/enemies.js`):** Düşmanlar ve Boss'lar 1'den 50'ye ve 51+'ya doğru kademeli olarak büyür; Boss'lar en geç aşamalarda ekran genişliğine (`540 px`) kadar büyüyebilir (51. bölümdeki 1. Boss, 50. bölüm Boss'undan da iri gelir).
- **Ekran Kararma Geçişi & Prestij Sistemi (`src/main.js`, `src/ui.js`, `src/player.js`):** Bölüm geçişlerinde ekran kararıp `BÖLÜM X` yazar ve açılır. 51, 101... bölümlere geçerken kararmış ekranda çapalı **PRESTİJ!** kutusu çıkar; oyuncuya kalıcı `2x` can + `2x` saldırı gücü verilip eski yetenekler sıfırlanır ve kararmış ekranda peş peşe **5 yeni yetenek** seçtirilir.
- **XP Sistemi & +%10 Elle Toplama Bonusu (`src/config.js`, `src/main.js`, `src/ui.js`):** Seviye XP ihtiyacı 2 kat artırıldı (`720 + (SV-1)*380`), düşman/Boss XP ödülleri her bölüm `+%5` artar. Kristaller elle toplanırsa `+%10` bonus XP verir; en alta inip otomatik mıknatısla toplanırsa her bölümde 1 kez seviye göstergesi altında yanıp sönen 5 saniyelik uyarı (`%10 XP BONUSU İÇİN KRİSTALLERİ KENDİN TOPLA!`) çıkar.
- **Silahlar, Lazer, Motor Alevi & Element Dönüşümü (`src/player.js`, `src/skills.js`, `assets/weapons_vfx_new_atlas.png`):**
  - Lazer ışınları kanat altından (`x ± 24, y + 4`) çıkar; havada başlamaz ve kanat gerisine taşmaz.
  - Mor sonik hilal (`proj_wave`) `+112°` döndürülerek yukarı bakan simetrik kemer (`∩`) yapıldı; mor dalga (`0.90s`) ve döner testere (`0.82s`) daha sık atılır.
  - Motor alevindeki (`thruster_blue`) üst demir aksam kesilip küçültüldü ve merkeze (`x ± 6, y + 38`) oturtuldu.
  - Birden fazla element mermisi alındığında (buz + ateş + asit) mermiler peş peşe dönüşümlü (`buz → ateş → buz → ateş`) ateşlenir.
  - Saldırı/hasar yetenek oranları yarıya indirildi; hız/geri itme/XP gibi net mekanik veren yeteneklerden ekstra saldırı bonusu kaldırıldı.

## v0.029
- Düşmanların ve Boss'ların darbe aldığında beyaza boyanması (`hitFlash`) kaldırıldı.
- Düşmanlar arasında seken zincirleme yıldırım ve yıldırım fırtınası efekt boyutu `%25` küçültüldü (`72 -> 54`, `88 -> 66`).
- Seviye atlama 2 kat zorlaştırıldı (`START_NEEDED: 360`, `STEP_INC: 190`).

## v0.028 — Tek Parça Kesintisiz Lazer Işını, Eski Turkuaz XP Kristali ve 3 Kademeli Ses/Müzik Butonu
- **Tek Parça Kesintisiz Lazer Işını (`src/atlas.js`, `src/player.js`):** Lazer ışınının uç ek yerleri (`y: 48, h: 160`) kesildi ve üst üste binen parçalar yerine uçaktan ekranın tepesine tek parça pürüzsüz ışın olarak çizilmesi sağlandı.
- **Eski Turkuaz XP Kristali (`src/atlas.js`):** `xp_gem` eski turkuaz/mavi kristal görseline geri döndürüldü.
- **3 Kademeli Ses & Müzik Butonu (`src/audio.js`, `src/ui.js`):**
  - 0 (Başlangıç): Müzik + Efektler açık (`🔊`).
  - 1. Basış: Yalnızca müzik kapanır, vuruş/efekt sesleri açık kalır (`🔊` üzerine sağ çapraz kırmızı çizgi `/`).
  - 2. Basış: Tüm sesler kapanır (`🔊` üzerine sol çapraz çizgi de eklenerek kırmızı çarpı `X`).
  - 3. Basış: Müzik ve tüm sesler yeniden açılır.

## v0.027 — Yenilenen 16'lı Parlak Silah, Mermi ve Vuruş Efekti Atlası (`assets/weapons_vfx_new_atlas.png`)
- Oyuncunun tüm mermileri (`bullet_player`, `bullet_super`), sarı halkasız kesintisiz cyan lazer ışını (`proj_laser`), güdümlü füze (`proj_missile`), çelik testere diski (`proj_sawblade`), ejder ateşi (`proj_fireball`), buzul kristali (`proj_ice`), korozif asit (`proj_acid`), yıldırım arkı (`proj_lightning`), yukarı bakan sonik hilal dalgası (`proj_wave`), yörünge kalkan küresi (`orb_drone`), zümrüt XP kristali (`xp_gem`), vuruş/kritik kıvılcımları (`spark_small`, `spark_crit`), motor alevi (`thruster_blue`) ve şeffaf merkezli altıgen enerji kalkanı (`shield_ring`) siyah arka plan parlama-alfa ayrıştırmasıyla yeni atlasa geçirildi.

## v0.026 — 48 Yeteneğin Tamamına %100 Benzersiz Özel Ispanak Konservesi Görselleri ve Arka Kuyruk Topu Kaldırılması
- **`Arka Kuyruk Topu` (`rear_shot`) Kaldırıldı (`src/skills.js`, `src/player.js`):** Oyundan çıkarıldı; çift namlulu mekanik taret konservesi (`can_rear`) `Otonom Omuz Tareti` (`auto_shoulder_cannon`) yeteneğine atandı.
- **48 Benzersiz Yetenek Konservesi (`assets/skill_cans_atlas.png`, `skill_cans_atlas2.png`, `skill_cans_atlas3.png`):** Kullanıcının gönderdiği 3 adet 4x4 (16+16+16) sayfa şeffaf atlasa paketlendi ve 48. yetenek (`xp_overdrive`) için zümrüt XP kristalli konserve (`can_xp_overdrive`) eklendi. Oyundaki 48 yeteneğin 48'i de artık tamamen kendine özel, benzersiz ıspanak konservesi görseline sahip.

## v0.025 — Yeni 16'lı Ispanak Konservesi & Ağır Çapa Atlası ve Çizgi Roman Arcade Yazı Stilleri (`Bangers` + `Nunito`)
- **Yeni 16'lı Yetenek Konservesi & Ağır Savaş Çapası Atlası (`assets/skill_cans_atlas.png`):** Kullanıcının gönderdiği 4x4 (16 görsellik) siyah arka planlı sayfa temizlenip şeffaf atlasa paketlendi; ağır cyan çekirdekli savaş çapası (`proj_anchor_new`) ve tüm 15 açık ıspanak yetenek konservesi (`can_anchor`, `can_multishot`, `can_spread`, `can_rear`, `can_pierce`, `can_missile`, `can_laser`, `can_saw`, `can_fire`, `can_ice`, `can_acid`, `can_lightning`, `can_crit`, `can_heal`, `can_dodge`) bağlandı.
- **Yeni Yazı Stilleri (`fonts/*.woff2`, `index.html`, `src/ui.js`):** Çevrimdışı yerel Türkçe karakter destekli **`Bangers`** (başlıklar, butonlar, HUD ve kart adları için çizgi roman arcade fontu) ve **`Nunito 800`** (kart açıklamaları için okunaklı modern font) entegre edildi.

## v0.024 — 8 Yönlü Geniş Yörünge Döner Çapa Sistemi, Tekil Özel Ispanak Konservesi Kartları ve Seviye Başlığı Düzeni
- **Seviye Atlama Ekranı Başlığı (`src/ui.js`):** `SEVİYE ATLADIN!` yazısının üstündeki sabit rozet (`badge_levelup`) tamamen kaldırıldı ve başlık yazıları 3 seçenek kartına yaklaştırıldı.
- **Tekil Ispanak Konservesi Kartları (`assets/skill_cans_atlas.png`, `src/ui.js`, `src/skills.js`):** Kartlarda ıspanak konservesinin yanına ikinci bir küçük ikon bindirilmesi kaldırıldı. Tek sayfada (4x4 = 16 görsel) içinden doğrudan ilgili yeteneğin silahı/gücü çıkan 15 özel ıspanak konservesi ve yeni ağır döner savaş çapası (`proj_anchor_new`) üretildi; her kartta yalnızca tek bir ıspanak konservesi görseli çizilir.
- **8 Yönlü Geniş Yörünge Döner Çapa (`src/player.js`, `src/skills.js`):** İleri atılıp geri gelen bumerang çapa (`boomerang_anchor`) kaldırıldı. Yerine uçağın etrafında biraz daha uzakta (`128 px` yarıçaplı yörüngede) dönen **Yörünge Döner Çapa (`orbital_anchors`)** sistemi tek çapayla başlayıp aldıkça (`max: 8`) şu sırayla artacak şekilde ayarlandı:
  1. `+90°` (En Sağ)
  2. `-90°` (En Sol)
  3. `0°` (Üst)
  4. `180°` (Alt)
  5. `+45°` (Sağ-Üst Çapraz)
  6. `-135°` (`+45°`'nin Tam Karşısı Sol-Alt)
  7. `-45°` (Sol-Üst Çapraz)
  8. `+135°` (`-45°`'nin Tam Karşısı Sağ-Alt)

## v0.023 — Giriş Ekranı Düzeni (Sağda Çapa, Kalp/Konserve/Portre Kaldırıldı) ve Eski 3D Temel Reis (`hud_portrait`) Temizliği
- Giriş ekranındaki (`POPEYE 1929` başlığı yanındaki) ıspanak konservesi, kalp ve eski 3D Temel Reis portresi (`hud_portrait`) kaldırıldı; başlığın sağ tarafına kanatlı altın çapa (`emblem_victory`) yerleştirildi.
- Oyunda eski `hud_portrait` görselinin kullanıldığı diğer tüm yerlerden (Duraklatma ekranı ve 3 can/onarım yetenek kartı) o Temel Reis görseli kaldırıldı.

## v0.022 — Klasik Üst/Ana Sayfa Butonları, Çerçevesiz Ölüm Ekranı (Kırık Uçak/Şapka/Çapa + Reklam İkonlu Butonlar) ve Kart Dokunma Düzeltmesi
- **Kart Seçimi & Dil Geçişi Düzeltmesi (`src/ui.js`, `src/i18n.js`):** Seviye atlama (`LEVELUP`) ekranı açıkken dokunmaların en üstte doğrudan 3 yetenek kartını kontrol etmesi sağlandı. Dil butonu `TR <-> EN` arasında tek dokunuşla geçiş yapacak şekilde sadeleştirildi.
- **Klasik Üst Butonlar ve Ana Sayfa (`src/ui.js`):** Sağ üstteki 4 buton (`||`, `TR/EN`, `🔊/🔇`, tam ekran) ve Ana Sayfa (`SAVAŞA BAŞLA` butonu ve yerleşimi) beğenilen eski klasik `ui_button` görünümüne geri döndürüldü.
- **Ölüm (Game Over) Ekranı (`src/ui.js`):** Arka plandaki düşük çözünürlüklü modal çerçeve (`panel_modal`) kaldırılarak eski temiz koyu arka plana dönüldü; kırılmış savaş uçağı + denizci şapkası + çapa rozeti (`emblem_gameover`) ve yeni reklam klaket ikonlu (`icon_video_ad`) yeşil `REKLAMLA CANLAN` ile döner oklu (`icon_restart`) mavi `YENİDEN BAŞLA` butonları korundu.

## v0.021 — Dişli Çerçeveli Yeni Can & XP Bar Sistemi (Skorsuz), 16'lı Özel Arayüz/Reklam İkon Atlası ve 17 Dilli Dil Sistemi
- **Yeni Dişli Çerçeveli Can & Seviye Bar Sistemi (`assets/hud_bar_atlas.png`, `src/ui.js`):** Kullanıcının gönderdiği dolu (kırmızı can + mavi XP) ve boş dişli çerçeveli Popeye bar görselleri piksel hizalı şeffaf atlasa dönüştürüldü. Skor tutma ve ekranda skor gösterimi tamamen kaldırıldı (seviye `SV / LV` ve bölüm ana ilerleme göstergesidir).
- **16'lı (4x4) Özel Arayüz İkonları, Butonlar ve Game Over Rozeti (`assets/ui_icons_atlas.png`):** Tek sayfada 16 yeni arayüz görseli üretildi ve bağlandı:
  - Sağ üst metalik ikonlu butonlar: Duraklat (`icon_pause`), Ses Açık (`icon_sound_on`), Ses Kapalı (`icon_sound_off`), Tam Ekran (`icon_fullscreen`), Dil Küresi (`icon_lang`).
  - Aksiyon ikonları ve geniş butonlar: Kalpli Video Klaket Reklam İkonu (`icon_video_ad`), Yeniden Başla Oku (`icon_restart`), Oynat/Devam Üçgeni (`icon_play`), Yeşil/Mavi/Altın geniş metalik butonlar (`btn_green`, `btn_blue`, `btn_gold`) ve dişli köşeli modal çerçeve (`panel_modal`).
  - Rozetler: Özel Gemi Düştü / Game Over rozeti (`emblem_gameover`), Zafer Çapası (`emblem_victory`), Boss Kuru Kafa Dişli Uyarı rozeti (`emblem_boss_warn`) ve Kanatlı Kalp Kalkanı (`emblem_shield_heart`).
- **Game Over Ekranı Düzeni (`src/ui.js`):** Dişli köşeli modal panel üzerine özel Game Over rozeti, ulaşılan seviye/bölüm (`SV X · BÖLÜM Y`), solunda video klaket reklam ikonu bulunan yeşil `REKLAMLA CANLAN` (`+%100 CAN` yazısı kaldırıldı, butona otomatik sığan taşmasız yazı) ve döner oklu mavi `YENİDEN BAŞLA` butonu yerleştirildi.
- **17 Dilli Çoklu Dil Sistemi (`src/i18n.js`):** `TR, EN, ES, HI, PT, FIL, ID, AF, RU, KO, MS, IT, DE, EL, FR, AR, UR` olmak üzere 17 dil desteği ve `localStorage` dil kaydı eklendi (`STAGE` Türkçe'de `BÖLÜM` olarak düzeltildi).

## v0.020 — Yeni Kokpit Oyun İkonu (Köşe Beyazlıkları Silinmiş) ve Soldan Sağa Renklenen 9:16 Loading Ekranı
- **Oyun İkonu (`magaza/icon-512.png`, `android/app/src/main/res/mipmap-*`, `www/favicon.png`, `www/apple-touch-icon.png`):** Kullanıcının gönderdiği kokpit içi Popeye oyun ikonunun 4 dış köşesindeki beyazlıklar flood-fill + 4 geçişli defringe ile sıfır kenar beyazlığı kalacak şekilde şeffaflaştırıldı ve tüm mağaza/Android ikonlarına uygulandı.
- **Soldan Sağa Renklenen 9:16 Loading Ekranı (`index.html`, `src/main.js`, `assets/acilis.jpg`):** Kullanıcının gönderdiği 9:16 açılış görseli (`#acilis` + `#ac_gri`) oyuna eklendi. Yükleme boşken görsel tamamen siyah-beyaz (`grayscale(1)`) başlar, yükleme doldukça `--p` maskesiyle soldan sağa doğru renklenir ve tamamlandığında yumuşakça açılarak menüye geçer.

## v0.019 — Ortak Keyli (`com.jawk.popeye1929`) Android / AAB Kurulumu ve Oyun İkonu
- **Capacitor & Ortak Keyli AAB Derleme Sistemi (`android/`, `.github/workflows/android.yml`, `capacitor.config.json`):** Paket adı `com.jawk.popeye1929`, JawkGames ortak upload key (`secrets.UPLOAD_KEYSTORE_BASE64` + `secrets.UPLOAD_KEY_PASSWORD`, alias: `upload`), R8 kod ve kaynak küçültme (`minifyEnabled true`, `shrinkResources true`, `proguard-rules.pro`), opsiyonel donanım özellikleri (`android:required="false"`), gerçek AdMob App ID (`ca-app-pub-7983529419004158~9792828487`), dikey immersive tam ekran (`MainActivity.java`), Android geri tuşu (`window.geriTus()`) ve arka plana geçince otomatik duraklatma eklendi.
- **Oyun İkonu ve Açılış Görselleri (`magaza/icon-512.png`, `android/app/src/main/res/mipmap-*`, `drawable*/splash.png`, `www/favicon.png`):** 3D Popeye pilot portresi ve savaş uçağı rozetiyle 512x512 Play Store ikonu, tüm Android `mipmap-mdpi..xxxhdpi` ikonları, 1024x500 mağaza görseli ve dikey açılış ekranı (`splash.png`) oluşturuldu.

## v0.018 — Lineer Gelişim, 8X Silah Evrimi, Yetenek Dengesi, 3D Popeye Portre Tamamlaması ve AdMob Güçlendirmesi
- **15 Bölümlü Lineer Düşman İlerlemesi (`src/enemies.js`):** Stage 5 sonrası Stage 6'da düşmanların tekrar Stage 2 seviyesine düşmesi düzeltildi. 26 düşman tipi Stage 1'den Stage 15'e kadar hiçbir bölümde geriye düşmeden kademeli olarak güçlenecek şekilde dağıtıldı.
- **Silah Merdiveninin (`1X` → `8X`) Tam Açılması (`src/skills.js`, `src/enemies.js`):** `fan_spread`, `side_shot`, `rapid_fire_2`, `damage_up_1` yeteneklerine ve her 2 Boss galibiyetine `+1` ana silah kademesi evrimi eklendi; böylece `8X (KKKKK)` maksimum silah kademesi ve `6X+` kalın Wingman atışı oyun içinde lineer olarak açılır.
- **3D Popeye Portresinin Tüm Ekranlara Bağlanması (`src/ui.js`, `src/skills.js`):** Ana Menü, Game Over ekranı ve can/onarım yetenek kartlarında kalan eski `can_hp` (konserve üstü Popeye) referanslarının tamamı yeni 3D Popeye portresi (`hud_portrait`) ve yetenek konserveleriyle değiştirildi.
- **Yetenek Açıklaması ve Kod Eşitlemesi (`src/player.js`):** Güdümlü füze bataryası (2'li füze), Dev Kalibre (`+%35 boyut / +%25 hasar`), Süpersonik Namlu (`+%40 hız / +%20 hasar`), Korozif Asit (`+%30 hasar`), Sarsıcı İtme (`+%20 hasar`), Temel Reis Öfkesi (`+%65'e kadar`), Otomatik Tamir Botları (`+3 HP/sn`) ve Hayalet Manevra (`%22 Dodge`) kod değerleri kart açıklamalarıyla birebir eşitlendi.
- **Boss Ödülleri, Bölüm Başlığı ve Klavye Temizliği:** Boss skor yazısı gerçek Boss puanını (`+10,000`..`+40,000`) gösterecek ve Boss XP kristalleri bölüme göre artacak şekilde güncellendi. Yeni bölüme geçildiğinde ekranda bölüm adı (`STAGE 2: HURDA TERSANESİ` vb.) gösterilir. Klavyedeki `[` / `]` Boss atlama kısayolları kaldırıldı.
- **AdMob Reklam Sistemi (`src/ads.js`, `src/config.js`):** Gerçek AdMob App ID (`ca-app-pub-7983529419004158~9792828487`), Ödüllü Canlanma (`ca-app-pub-7983529419004158/1726762511`) ve Bölüm Sonu/Yeniden Başlatma Geçiş Reklamı (`ca-app-pub-7983529419004158/8531717703`) aktif (`IS_TEST: false`). Reklam gösterimi sırasında oyun sesinin otomatik susturulup reklam kapanınca geri açılması, hazır olmayan reklamı anında yükleme (`on-demand prepare`) ve reklam yüklenemezse kullanıcıya bildirim gösterilmesi eklendi.

## v0.017
- Ekranın sol ve sağ altındaki bölüm/Boss atlama ok butonları (`◀` / `▶`) kaldırıldı.

## v0.016
- **Anında Açılış & Atlas Yükleme Güvenliği (`src/main.js`, `src/atlas.js`, `src/ui.js`):** `DOMContentLoaded` yarış durumu (betikler geç yüklendiğinde oyunun hiç başlamaması) ve 8 büyük PNG atlasının tamamı inene kadar oyun döngüsünün/menünün kilitli kalması düzeltildi. Oyun döngüsü ve menü artık ilk karede anında açılır; görseller arka planda indikçe kesintisiz çizilir.

## v0.015
- **Stage 11 Uzuv / Ahtapot Kolu & Sarmaşık Nesnesi:** Stage 11'deki dikdörtgen ekran kesiti kaldırıldı; yerine soldan ve sağdan uzanan izole ahtapot kolu, dikenli sarmaşık ve parlayan spor kesesi (`env2_bioroot` -> `assets/stage_env_atlas.png`) üretilip gömüldü.
- **Stage 3 Fabrika İç Beyazlık Temizliği:** `env2_furnace` (buhar kazanı/fabrika) görselindeki vana tekerlekleri ve boru kıvrımları arasında kalan kapalı beyaz boşluklar tamamen şeffaflaştırıldı.
- **3D Popeye Profil Portresi (`hud_portrait` -> `assets/items_ui_atlas.png`):** Konserve üzerindeki düz Popeye görseli kaldırılarak yerine altın-lacivert madalyon çerçeveli 3D görünümlü Popeye profil portresi üretildi ve sol üst HUD ile duraklatma ekranına bağlandı.
- **Ses Efektleri ve Bölüm/Boss Müzikleri (`src/audio.js`):** Shuffle-bag (karışık torba) ton varyasyonlu ateş, mermi vuruş/kritik, düşman/Boss patlama, XP kristali toplama, seviye atlama fanfarı, yetenek seçimi, Boss uyarı sireni, Boss top ateşi, kalkan/hasar sesleri ve 15 bölüme göre değişen dinamik bölüm müzikleri + hızlı Boss savaşı müziği eklendi. Sağ üste ses açma/kapatma (`🔊 / 🔇`) butonu eklendi.

## v0.014 — 15 Farklı Zeminli/Zeminsiz Bölüm Çevresi, 15 Kademeli Heybetlenen Boss ve Sol-Sağ Alt Oklarla Geçiş
- **15 Bölümlü Çevre ve Zemin Motoru (`src/stages.js` & `assets/stage_env_atlas.png`):** Tek sayfada 16 yeni modüler bölüm kenar nesnesi üretildi ve 15 farklı bölüme bağlandı:
  1. Uzay Üssü & Asteroitler (Zeminsiz)
  2. Hurda Tersanesi & Paslı Güverte (Zeminli — ikaz şeritli paslı plakalar)
  3. Buhar & Boru Fabrikası (Zeminli — çelik boru ızgaraları ve buhar kazanları)
  4. Maden Kuyusu & Dev Matkap (Zeminsiz — zincirli maden uçurumu ve sarı matkaplı vinçler)
  5. Karlı & Buzullu Kutup Vadisi (Zeminli — kar yağışlı, buz çatlaklı vadi ve sarkıtlı buzul kayalıkları)
  6. Uydu & Hologram Gözlemevi (Zeminli — radar çanakları ve hologram ekranlar)
  7. Neon Siber Gece Şehri (Zeminsiz — cyan/magenta neon gökdelenler ve reklam kuleleri)
  8. Erimiş Bakır & Tesla Reaktörü (Zeminli — kızgın bakır borular ve elektrik bobinleri)
  9. Mor Nebula & Kozmik Asteroit Boşluğu (Zeminsiz — mor kristalli meteorlar ve nebula)
  10. Zümrüt Kristal Mağarası (Zeminli — parlayan kuvars kristalleri ve ışık huzmeleri)
  11. Biyo-Organik Asit Ormanı (Zeminli — dev kökler, spor keseleri ve asit göletleri)
  12. Boyutlar Arası Mor Damarlı Geçit (Zeminsiz — mor enerji damarlı monolitler)
  13. Antik Rünlü Taş Tapınak (Zeminli — rün çemberli taş zemin ve parlayan dikilitaşlar)
  14. Volkanik Lav & Magma Kanyonu (Zeminli — akan lav nehri ve bazalt lav kayalıkları)
  15. Omega Karadelik & Karanlık Kuleler (Zeminsiz — merkezde dönen karadelik girdabı ve tesla kuleleri)
- **15 Kademeli Heybetlenen Boss (`assets/bosses_atlas.png`):** Yeni üretilen Boss sayfasıyla toplam 15 farklı Boss (`boss_dreadnought` + `boss_1`..`boss_14`) bölümlere bağlandı. Kabasakal'ın yüz/sakal renginin maviye dönmesi tamamen engellendi (Bölüm 5 Buzul Boss'u ve Bölüm 15 Omega İmparator Boss'unda Kabasakal doğal ten ve kahverengi sakal rengindedir). Boss boyutları ve canları Bölüm 1'den (`206x182`) Bölüm 5'e (`228x208`) ve Bölüm 15'e (`312x282`) doğru kademeli olarak büyür ve heybetlenir.
- **Sol Alt (`◀`) ve Sağ Alt (`▶`) Bölüm/Boss Geçiş Okları:** Üstteki `1..5` butonları kaldırıldı; ekranın sol altına `◀` ve sağ altına `▶` ok butonları eklendi. Bastıkça 1'den 15'e kadar tüm bölümlerin çevresi ve Boss savaşı arasında ileri/geri geçiş yapılır.

## v0.013
- 1, 2, 3, 4, 5 numaralı bölümlerin Boss savaşına doğrudan ışınlanma (`warpToBoss`) eklendi. Hem ekranın üst kısmındaki `1 2 3 4 5` dokunmatik butonlarına basarak hem de klavyeden `1..5` tuşlarına basarak ilgili bölümün arka plan temasıyla birlikte Boss savaşı doğrudan açılır.

## v0.012
- Gerçek AdMob birimleri (`src/ads.js` — ödüllü canlanma ve bölüm/yeniden başlatma geçiş reklamı) entegre edildi.

## v0.011
- Arka plandaki aydınlık gezegen görselleri kaldırıldı.
- Arka plan uzay/yıldız renkleri zamanla sürekli değişmek yerine yalnızca Boss yenildikten sonra (yeni bölüme geçerken) karanlık atmosferik modlar arasında değişecek şekilde ayarlandı.
- Seviye atlama (`LEVELUP` yetenek seçimi) ve duraklatma ekranlarında oyun durduğunda arkada akan yıldızlar, nebulalar ve üs duvarları da tamamen duracak şekilde güncellendi.

## v0.010 — 20 Yeni Düşman + 10 Yeni Mermi, 10 Dev Boss, Gezegenli Değişen Uzay, Alt Mıknatıslı XP ve Tek Seferlik Yetenekler
- **Tek Seferlik Yetenekler:** 50 yeteneğin tamamı `max: 1` yapıldı; bir kez seçilen yetenek bir daha asla seçime gelmez.
- **Alt Mıknatıslı XP Elmasları:** XP elmasları ekranın en altına (`H - 115`) indiğinde yok olmaz; mıknatısla otomatik olarak oyuncuya doğru hızla çekilir ve uçağa yapışır.
- **20 Yeni Düşman + 10 Yeni Düşman Mermisi (`assets/enemies_bullets_atlas.png`):** Tek toplu sayfada 20 kademeli düşman (`e2_1`..`e2_20`) ve altında 10 yeni düşman mermisi (`ebul_1`..`ebul_10`) üretildi. Bölümlerde 5'erli gruplar halinde (Bölüm 2: `e2_1..e2_5`, Bölüm 3: `e2_6..e2_10`, Bölüm 4: `e2_11..e2_15`, Bölüm 5+: `e2_16..e2_20`) 5 farklı güç ve saldırı stiliyle devreye girer.
- **10 Yeni Dev Boss (`assets/bosses_atlas.png`):** Tek toplu sayfada 5 üstte, 5 altta olmak üzere 10 dev Boss (`boss_1`..`boss_10`) üretildi ve bölümlere bağlandı.
- **Sürekli Değişen Gezegenli Uzay Arka Planı:** Gökyüzü gradyanı, yıldız renkleri, nebulalar ve halkalı/kraterli gezegenler oyun boyunca sürekli renk ve tema değiştirerek akar.
- **Bölüm 1 Bina/Duvar İç Beyazlık Temizliği:** `assets/env_atlas.png` içindeki boru ve zincir halkalarının arasında kalan kapalı beyaz arka plan adaları tamamen şeffaflaştırıldı ve 4 geçişli defringe uygulandı.

## v0.009
- Oyun durduğunda (seviye atlama, pause, game over) ekran sarsılma/deprem efektinin takılı kalması engellendi; sarsıntı yalnızca aktif oynanışta (`PLAYING`) uygulanır ve duraklatmalarda sıfırlanır.
- Uçaklardan ve zamandan konserve/altın düşmesi tamamen kaldırıldı; vurulan uçaklardan yalnızca seviye atlamak için XP kristali (`xp_gem`) çıkar.
- Seviye atlama hızı 2 kat yavaşlatıldı (`START_NEEDED: 180`, `STEP_INC: 95` ve hem ölümde hem kristalde çifte XP verilmesi kaldırılıp yalnızca düşen XP kristaline bağlandı).

## v0.008 — Archero Tarzı 50 Yetenek, XP Barı ve 3'lü Ispanak Seçim Ekranı
- **HUD XP Barı:** Sol üstteki `KOMBO` barı kaldırıldı, yerine `SV / LV` göstergeli zümrüt yeşili **XP Barı** eklendi. Düşman öldürdükçe, altın/konserve ve düşen `xp_gem` kristallerini topladıkça XP barı dolar.
- **Seviye Atlama & 3'lü Ispanak Kutusu Seçimi:** XP barı dolduğunda oyun otomatik duraklatılır (`LEVELUP` durumu) ve ekrana `ui_skill_card` çerçevesi içinde **3 farklı ıspanak yetenek kartı** gelir. Seçim yapılınca yetenek uçağa anında uygulanır ve oyun devam eder.
- **50 Çeşit Yetenek (`src/skills.js`):**
  - Çoklu/Yönlü Atışlar: Ön ekstra namlu, çapraz yaylım, yan kanat topları, arka kuyruk topu, seri ikili yaylım (Multishot), geniş yelpaze, 360° yıldız halkası, çifte namlu evrimi.
  - Mermi Fiziği: İçinden geçen delici atış (`piercing_shot`), duvardan seken mermi (`bouncy_walls`), düşmandan düşmana zincirleme sekme (`ricochet_shot`), güdümlü mermiler, şarapnel bölünmesi, dev kalibre, süpersonik namlu, sarsıcı geri itme.
  - Özel Silahlar: Merkez sürekli lazer ışını (`laser_beam`), çift kanat lazeri (`twin_laser`), mega lazer reaktörü, güdümlü füze bataryası (`homing_missiles`), döner testere disk (`sawblade_disc`), bumerang savaş çapası (`boomerang_anchor`), sonik hilal dalgası (`sonic_wave`), ıspanak roket yağmuru, otonom omuz tareti, ağır plazma topu.
  - Elementler & Efektler: Ejder ateşi napalm (`fire_rounds`), buzul dondurucu (`ice_rounds`), korozif asit (`acid_rounds`), zincirleme yıldırım (`chain_lightning`), yıldırım fırtınası (`lightning_storm`), patlayıcı çekirdek, infazcı (`headshot_kill`), dretnot avcısı (`boss_hunter`).
  - Hız, Kritik, Yörünge & Savunma: Hızlı atış (Turbo/Gatling), saf ateş gücü, kritik şans/hasar, Temel Reis öfkesi (Berserker), yardımcı uçak filosu, yörünge kalkan küreleri (`orbital_orbs`), döner çapa testeresi (`orbital_anchors`), maksimum can artışları, vampirik can çalma, otomatik tamir botları, hayalet manevra (Dodge), periyodik kalkan ve XP bilgeliği.
- **Yeni Görsel Atlası (`assets/skills_weapons_atlas.png`):** Lazer ışını, güdümlü füze, döner testere, bumerang çapa, alev topu, buz kristali, asit mermisi, yıldırım arkı, 3 özel renkli ıspanak yetenek konservesi (kırmızı, mor, altın), yörünge küresi, 3'lü seçim kartı çerçevesi, XP kristali, sonik hilal dalgası ve seviye atlama rozeti eklendi.

## v0.007
- Hasar alınca silaha bir şey olmaz; sadece ölüp baştan başlayınca her şey sıfırlanır. Reklamla canlanmada güç korunur.

## v0.006 — Silah merdiveni ve konserve tablosu
- `WEAPON_LADDER` (T ince, K kalın): 1 T · 2 TT · 3 K · 4 TKT · 5 TTKTT · 6 KKK · 7 TKKKT · 8 KKKKK (max). Seviye 6+ yardımcı uçaklar da kalın atar.
- 2X: +1 adım · 3X: +1 adım + hasar %15 (max 4 kez) · 4X: atış hızı +%15 (max 3) · 6X: hepsi. Hepsi full iken gelen silah konservesi: uçak varsa uçak hasarı +%25, yoksa skor.
- Düşüş: düşman öldürünce %10 konserve (`CAN_TABLE`: hp 25, 2x 25, kalkan 13, 3x 12, uçak 10, 4x 8, bomba 4, 6x 3), %34 altın. Stage 1'de 6X yok.
- Zamanlı/periyodik konserveler kaldırıldı; sadece 20. sn garantili ıspanak. Boss faz geçişi ıspanak/kalkan ve boss sonrası 4X duruyor.

## v0.005
- Silah konservesi oranı 0.05 (önceki 0.2nin 4te 1i). Stage 1de (boss öncesi) sadece 2X çıkar; boss sonrası tek 4X düşer.
- Her silah konservesi sadece +1 atış ekler (1,2,3,4,5...), seviye atlamaz.
- Ispanak yarı yarıya az: `HP_CAN_RATE: 0.5`, 142. sn garantili ıspanak kaldırıldı.
- Normal düşman hasarı x1.5: `ENEMY_DAMAGE_MULT`.

## v0.004
- Wingman konservesi artık 1 uçak ekler; sırayla sol, sağ, sol, sağ (maks 4).

## v0.003
- Ekran: genişlik 540 sabit, yükseklik telefon oranına göre dinamik (MIN 800 / MAX 1400, `GAME_CONFIG.HEIGHT` resize'da güncellenir). Üst/alt kesilmez. HUD sol üst, butonlar sağ üst köşede; menü/pause/gameover ortası `ui.midOff` ile dikeyde ortalanır.
- Silah konserveleri (2X/3X/4X/6X) ~5 kat azaltıldı: `WEAPON_CAN_RATE: 0.2`.
- Boss gücü 2 kat: `BOSS_POWER: 2` (can ve tüm boss mermi hasarı).
