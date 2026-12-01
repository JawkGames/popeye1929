// Popeye 1929: Vertical Arcade SHMUP — Yapılandırma ve Sürüm Bilgisi
window.GAME_CONFIG = {
  VERSION: 'v0.054',
  TITLE: 'POPEYE 1929: IRON ARMADA',

  // 9:16 Dikey Mobil Referans Çözünürlük (Tüm ekranlara responsive ölçeklenir)
  WIDTH: 540,
  HEIGHT: 960,      // Çalışırken ekran oranına göre otomatik güncellenir (BASE_HEIGHT referanstır)
  BASE_HEIGHT: 960,
  MIN_HEIGHT: 800,
  MAX_HEIGHT: 1400,

  // Genel boyut ölçeği (oyuncu, yardımcı uçak, düşman, boss başlangıcı, oyuncu mermileri, efektler, kalkan, yörünge, XP kristali, çarpışma yarıçapları)
  ENTITY_SCALE: 0.625,
  // Normal düşman ve Boss gövde boyutu ek çarpanı (ENTITY_SCALE üstüne)
  ENEMY_SCALE: 1.5,
  // Düşman/Boss mermilerinden KÜÇÜLTÜLMEYEN ince kıymık/ok tipleri (diğer iri küre/ağır mermiler ENTITY_SCALE ile küçülür)
  THIN_ENEMY_BULLETS: ['bullet_enemy_dart', 'ebul_1', 'ebul_3', 'ebul_6', 'ebul_7', 'ebul_11'],

  // Prestij: her PRESTIGE_EVERY boss'ta bir (6, 11, 16, 21...)
  PRESTIGE_EVERY: 5,
  // Her yeni bölüm bir öncekinden bu oranda daha uzun
  STAGE_LENGTH_STEP: 0.05,

  // Boss faz eşikleri (can oranı): Faz 2 ve Faz 3 (Öfke)
  BOSS_PHASES: [0.65, 0.30],

  // Element etkileri (saldırı gücü = isabet eden merminin hasarı)
  ELEMENTS: {
    fire: { dpsMult: 0.50, duration: 2.0 },  // Ateş: saldırı gücünün %50'si/sn, 2 sn yakar
    ice:  { slow: 0.25,    duration: 3.2 },  // Buz: hareket ve atış hızını %25 kırar
    acid: { dpsMult: 0.25, duration: 4.0 }   // Zehir/Asit: saldırı gücünün %25'i/sn, 4 sn
  },

  // Element ışık/çerçeve parlaması renkleri (öncelik sırasıyla; ilk aktif olan çizilir)
  ELEMENT_GLOW: [
    { timer: 'burnTimer',  rgb: '255,110,30' },  // Ateş: kırmızı-turuncu
    { timer: 'chillTimer', rgb: '80,190,255' },  // Buz: mavi
    { timer: 'acidTimer',  rgb: '110,255,70' },  // Zehir/Asit: yeşil
    { timer: 'zapTimer',   rgb: '200,150,255' }  // Yıldırım: mor-beyaz
  ],
  // Duraklatma ekranı: sahip olunan yetenek kutucukları (kart çerçevesi içinde, kaydırma yok)
  PAUSE_SKILLS: {
    TILE_MAX: 59,       // kutucuk en büyük boyutu (px) — yetenek arttıkça küçülür
    TILE_MIN: 22,
    GAP: 6,
    CARD_KEY: 'pause_panel_v2',
    CARD_TOP_SRC: 150,  // üst bant (kurdele dahil) kaynak yüksekliği — oranı korunur
    CARD_BOT_SRC: 80,   // alt kenar bandı kaynak yüksekliği — oranı korunur
    RIBBON_Y_SRC: 66,   // kurdele yazısının kaynaktaki dikey merkezi
    PAD_X_SRC: 40       // iç kenar boşluğu (kaynak px)
  },
  // Element görsel etkisi: her "tik"te düşman sprite'ı element rengine kısa yanıp sönerek boyanır + kenar parlaması nabız atar
  ELEMENT_FX: {
    TICK: 0.5,          // tik aralığı (sn) — hasar sürekli işler, görsel vuruş bu aralıkla atar
    FLASH_DECAY: 7.5,   // tik parlamasının sönme hızı (1/sn → ~0.13 sn'de normale döner)
    TINT_MAX: 0.72,     // tik anında sprite'ın renge boyanma oranı
    OUTLINE_BASE: 0.18, // etki sürerken kenar çizgisinin sönük hali
    OUTLINE_PULSE: 0.75,// tik anında kenar çizgisine eklenen parlaklık
    OUTLINE_PX: 2.5     // kenar çizgisi kalınlığı (px)
  },

  // Düşük can uyarısı (kırmızı kenar nabzı) eşiği
  LOW_HP_WARN: 0.25,
  // Can bu oranın altına inince can reklamı teklifi bekleme süresini atlar (aynı teklif en erken 25 sn'de bir)
  LOW_HP_OFFER: 0.30,

  // Sağ kenar teklif barı: toplam süre aynı, görsel azalma 3 kademeli [bar oranı, zaman oranı]
  OFFER_BAR_CURVE: [[0, 0], [0.5, 1 / 6], [0.9, 0.5], [1, 1]],

  // Normal düşmanların vuruş hasarı çarpanı
  ENEMY_DAMAGE_MULT: 1.5,
  // Boss güç çarpanı (can ve mermi hasarı)
  BOSS_POWER: 2,

  // Varsayılan Dil
  DEFAULT_LANG: 'TR',

  // XP ve Seviye Atlama Ayarları (2 kat artırılmış XP ihtiyacı, elle toplama +%10 XP bonusu)
  XP: {
    START_NEEDED: 720,
    STEP_INC: 380,
    GEM_VALUE: 22
  },

  // Oyuncu Ayarları
  PLAYER: {
    START_X: 270,
    START_Y: 815,
    WIDTH: 48,
    HEIGHT: 54,
    HITBOX_RADIUS: 11,
    DRAW_SCALE: 1.5,        // uçak görsel boyutu çarpanı (v0.053: +%50)
    STAGE_GROWTH: 0.01,     // her bölümde başlangıç boyunun %1'i kadar büyür (prestijde sıfırlanmaz, üst sınır yok)
    MAX_HP: 100,
    DRAG_SENSITIVITY: 1.08,
    KEYBOARD_SPEED: 440,
    BANK_THRESHOLD: 35,
    FIRE_INTERVAL: 0.290,
    INVULN_TIME: 1.1,
    SHIELD_DURATION: 8.5
  },

  // Yardımcı Uçak (Wingman / Companion) Ayarları
  WINGMAN: {
    MAX_COUNT: 6,
    FOLLOW_LERP: 9.5,
    FIRE_INTERVAL: 0.28,
    DAMAGE: 11,
    DRAW_H: 30,
    OFFSETS: [
      { x: -40, y: 15 },
      { x: 40, y: 15 },
      { x: -68, y: 33 },
      { x: 68, y: 33 },
      { x: -96, y: 52 },
      { x: 96, y: 52 }
    ]
  },

  // Silah Merdiveni: her adım şeritler (T = ince, K = kalın)
  WEAPON_LADDER: [
    null,
    'T',          // 1
    'TT',         // 2
    'K',          // 3
    'TKT',        // 4
    'TTKTT',      // 5
    'KKK',        // 6
    'TKKKT',      // 7
    'KKKKK'       // 8
  ],
  WEAPON_THIN:  { damage: 40, w: 20, h: 44, speed: 900 },
  WEAPON_THICK: { damage: 80, w: 34, h: 50, speed: 940 },
  WINGMAN_THICK_LEVEL: 6,
  FIRE_RATE_STEP: 0.15,
  FIRE_RATE_MAX: 3,
  DAMAGE_STEP: 0.15,
  WINGMAN_BOOST: 0.25,

  // Konserve & Güçlendirme Ayarları
  PICKUPS: {
    FALL_SPEED: 140,
    TOUCH_RADIUS: 35,
    SPINACH_HEAL: 35,
    BOMB_DAMAGE: 420,
    SCORE_BONUS: 250,
    COIN_SCORE: 100
  },

  // Bölüm Zaman Çizelgesi (2x uzunluk; ayrıca her bölüm bir öncekinden STAGE_LENGTH_STEP kadar daha uzun)
  TIMELINE: {
    PHASE_1_END: 50,
    PHASE_2_END: 120,
    PHASE_3_END: 190,
    BOSS_WARNING_DURATION: 3.4
  },

  // Düşman Tipleri ve 15 Bölümlü Kademeli Büyüyen Dev Bosslar (Bölüm 1 -> Bölüm 15 giderek heybetlenir)
  ENEMIES: {
    // --- BÖLÜM 1 DÜŞMANLARI ---
    scout_pod:      { hp: 34,  score: 120, xp: 20, radius: 26, w: 62,  h: 66,  fireRate: 2.2,  bulletSpeed: 290, damage: 14, bullet: 'bullet_enemy_dart', style: 'single' },
    fang_fighter:   { hp: 68,  score: 220, xp: 28, radius: 30, w: 72,  h: 78,  fireRate: 1.7,  bulletSpeed: 340, damage: 16, bullet: 'bullet_enemy_dart', style: 'aimed' },
    squid_mech:     { hp: 95,  score: 310, xp: 34, radius: 34, w: 82,  h: 90,  fireRate: 1.5,  bulletSpeed: 320, damage: 18, bullet: 'bullet_enemy_orb',  style: 'twin' },
    heavy_gunship:  { hp: 155, score: 450, xp: 45, radius: 38, w: 88,  h: 88,  fireRate: 1.35, bulletSpeed: 310, damage: 20, bullet: 'bullet_enemy_dart', style: 'spread3' },
    kamikaze_dart:  { hp: 42,  score: 180, xp: 22, radius: 22, w: 54,  h: 68,  fireRate: 99,   bulletSpeed: 0,   damage: 24, bullet: 'bullet_enemy_dart', style: 'none' },
    elite_cruiser:  { hp: 340, score: 900, xp: 90, radius: 48, w: 108, h: 112, fireRate: 1.1,  bulletSpeed: 350, damage: 22, bullet: 'bullet_enemy_orb',  style: 'spread5' },

    // --- GRUP 1 (e2_1..e2_5) ---
    e2_1:  { hp: 55,  score: 180, xp: 24, radius: 28, w: 72,  h: 78,  fireRate: 1.8,  bulletSpeed: 330, damage: 16, bullet: 'ebul_1', style: 'single' },
    e2_2:  { hp: 90,  score: 260, xp: 30, radius: 32, w: 78,  h: 84,  fireRate: 1.55, bulletSpeed: 350, damage: 18, bullet: 'ebul_2', style: 'aimed' },
    e2_3:  { hp: 70,  score: 230, xp: 28, radius: 26, w: 68,  h: 86,  fireRate: 1.9,  bulletSpeed: 380, damage: 22, bullet: 'ebul_1', style: 'twin' },
    e2_4:  { hp: 190, score: 520, xp: 48, radius: 40, w: 92,  h: 92,  fireRate: 1.3,  bulletSpeed: 330, damage: 22, bullet: 'ebul_2', style: 'spread3' },
    e2_5:  { hp: 390, score: 980, xp: 95, radius: 48, w: 110, h: 116, fireRate: 1.05, bulletSpeed: 360, damage: 25, bullet: 'ebul_9', style: 'spread5' },

    // --- GRUP 2 (e2_6..e2_10) ---
    e2_6:  { hp: 72,  score: 220, xp: 26, radius: 28, w: 74,  h: 78,  fireRate: 1.7,  bulletSpeed: 340, damage: 18, bullet: 'ebul_3', style: 'single' },
    e2_7:  { hp: 120, score: 340, xp: 34, radius: 34, w: 84,  h: 90,  fireRate: 1.45, bulletSpeed: 340, damage: 20, bullet: 'ebul_4', style: 'twin' },
    e2_8:  { hp: 145, score: 390, xp: 38, radius: 34, w: 82,  h: 88,  fireRate: 1.4,  bulletSpeed: 360, damage: 22, bullet: 'ebul_3', style: 'aimed2' },
    e2_9:  { hp: 230, score: 600, xp: 52, radius: 40, w: 94,  h: 94,  fireRate: 1.25, bulletSpeed: 350, damage: 24, bullet: 'ebul_4', style: 'spread3' },
    e2_10: { hp: 460, score: 1150,xp: 105,radius: 50, w: 112, h: 118, fireRate: 1.0,  bulletSpeed: 370, damage: 27, bullet: 'ebul_4', style: 'ring6' },

    // --- GRUP 3 (e2_11..e2_15) ---
    e2_11: { hp: 92,  score: 270, xp: 30, radius: 28, w: 72,  h: 86,  fireRate: 1.55, bulletSpeed: 370, damage: 20, bullet: 'ebul_5', style: 'aimed' },
    e2_12: { hp: 155, score: 420, xp: 38, radius: 35, w: 86,  h: 92,  fireRate: 1.35, bulletSpeed: 350, damage: 22, bullet: 'ebul_8', style: 'twin' },
    e2_13: { hp: 185, score: 490, xp: 42, radius: 35, w: 84,  h: 90,  fireRate: 1.3,  bulletSpeed: 375, damage: 24, bullet: 'ebul_5', style: 'spread3' },
    e2_14: { hp: 280, score: 720, xp: 58, radius: 42, w: 96,  h: 96,  fireRate: 1.15, bulletSpeed: 365, damage: 26, bullet: 'ebul_10',style: 'spread4' },
    e2_15: { hp: 540, score: 1350,xp: 115,radius: 50, w: 114, h: 120, fireRate: 0.95, bulletSpeed: 385, damage: 30, bullet: 'ebul_8', style: 'spread5' },

    // --- GRUP 4 (e2_16..e2_20) ---
    e2_16: { hp: 115, score: 330, xp: 34, radius: 30, w: 78,  h: 86,  fireRate: 1.45, bulletSpeed: 385, damage: 22, bullet: 'ebul_6', style: 'aimed2' },
    e2_17: { hp: 195, score: 520, xp: 44, radius: 38, w: 92,  h: 94,  fireRate: 1.25, bulletSpeed: 370, damage: 25, bullet: 'ebul_7', style: 'spread3' },
    e2_18: { hp: 240, score: 640, xp: 50, radius: 38, w: 92,  h: 96,  fireRate: 1.2,  bulletSpeed: 380, damage: 27, bullet: 'ebul_6', style: 'spread4' },
    e2_19: { hp: 360, score: 890, xp: 68, radius: 46, w: 106, h: 112, fireRate: 1.05, bulletSpeed: 390, damage: 29, bullet: 'ebul_9', style: 'spread5' },
    e2_20: { hp: 660, score: 1650,xp: 130,radius: 52, w: 118, h: 124, fireRate: 0.90, bulletSpeed: 405, damage: 33, bullet: 'ebul_10',style: 'ring8' },

    // --- 15 BÖLÜMÜN KADEMELİ HEYBETLENEN DEV BOSSLARI (Bölüm 1..15) ---
    // Bölüm 1..5 erken/orta boyutlu (204..228 px), Bölüm 6..15 giderek devasalaşan (240..312 px)
    boss_dreadnought: { hp: 3800, score: 10000, xp: 360, radius: 82,  w: 206, h: 182, damage: 26, bullet1: 'bullet_enemy_dart', bullet2: 'bullet_enemy_orb' },
    boss_1:  { hp: 4100, score: 11500, xp: 375, radius: 84,  w: 212, h: 192, damage: 28, bullet1: 'ebul_1', bullet2: 'ebul_2' },
    boss_2:  { hp: 4400, score: 13000, xp: 390, radius: 86,  w: 218, h: 198, damage: 30, bullet1: 'ebul_2', bullet2: 'ebul_6' },
    boss_3:  { hp: 4700, score: 14500, xp: 405, radius: 88,  w: 224, h: 204, damage: 31, bullet1: 'ebul_6', bullet2: 'ebul_1' },
    boss_4:  { hp: 5000, score: 16000, xp: 420, radius: 90,  w: 228, h: 208, damage: 32, bullet1: 'ebul_7', bullet2: 'ebul_6' }, // Bölüm 5 Buzul Boss (Sonraki bosslardan az heybetli, doğal tenli Kabasakal)
    boss_5:  { hp: 5400, score: 18000, xp: 440, radius: 94,  w: 242, h: 218, damage: 34, bullet1: 'ebul_7', bullet2: 'ebul_8' },
    boss_6:  { hp: 5800, score: 20000, xp: 460, radius: 96,  w: 248, h: 224, damage: 36, bullet1: 'ebul_5', bullet2: 'ebul_8' },
    boss_7:  { hp: 6200, score: 22000, xp: 480, radius: 98,  w: 254, h: 230, damage: 38, bullet1: 'ebul_2', bullet2: 'ebul_9' },
    boss_8:  { hp: 6600, score: 24000, xp: 500, radius: 100, w: 262, h: 236, damage: 40, bullet1: 'ebul_5', bullet2: 'ebul_10'},
    boss_9:  { hp: 7000, score: 26000, xp: 520, radius: 102, w: 268, h: 244, damage: 42, bullet1: 'ebul_3', bullet2: 'ebul_7' },
    boss_10: { hp: 7500, score: 28000, xp: 540, radius: 104, w: 276, h: 252, damage: 44, bullet1: 'ebul_3', bullet2: 'ebul_4' },
    boss_11: { hp: 8000, score: 30000, xp: 560, radius: 106, w: 284, h: 258, damage: 46, bullet1: 'ebul_5', bullet2: 'ebul_8' },
    boss_12: { hp: 8500, score: 32000, xp: 580, radius: 108, w: 292, h: 264, damage: 48, bullet1: 'ebul_7', bullet2: 'ebul_6' },
    boss_13: { hp: 9000, score: 35000, xp: 600, radius: 110, w: 300, h: 272, damage: 50, bullet1: 'ebul_2', bullet2: 'ebul_9' },
    boss_14: { hp: 9800, score: 40000, xp: 650, radius: 114, w: 312, h: 282, damage: 54, bullet1: 'ebul_6', bullet2: 'ebul_10'},

    // --- 16 YENİ NORMAL DÜŞMAN (e3_1..e3_16) ---
    e3_1:  { hp: 130, score: 360, xp: 36, radius: 30, w: 80,  h: 88,  fireRate: 1.45, bulletSpeed: 390, damage: 22, bullet: 'ebul_11', style: 'aimed' },
    e3_2:  { hp: 110, score: 340, xp: 34, radius: 28, w: 74,  h: 80,  fireRate: 1.65, bulletSpeed: 375, damage: 24, bullet: 'ebul_15', style: 'single' },
    e3_3:  { hp: 170, score: 460, xp: 42, radius: 34, w: 86,  h: 92,  fireRate: 1.35, bulletSpeed: 380, damage: 23, bullet: 'ebul_12', style: 'twin' },
    e3_4:  { hp: 155, score: 420, xp: 40, radius: 32, w: 82,  h: 86,  fireRate: 1.45, bulletSpeed: 370, damage: 22, bullet: 'ebul_17', style: 'aimed2' },
    e3_5:  { hp: 205, score: 540, xp: 48, radius: 36, w: 90,  h: 94,  fireRate: 1.30, bulletSpeed: 395, damage: 25, bullet: 'ebul_14', style: 'spread3' },
    e3_6:  { hp: 190, score: 510, xp: 46, radius: 34, w: 86,  h: 94,  fireRate: 1.32, bulletSpeed: 390, damage: 24, bullet: 'ebul_13', style: 'twin' },
    e3_7:  { hp: 240, score: 620, xp: 52, radius: 38, w: 94,  h: 92,  fireRate: 1.15, bulletSpeed: 385, damage: 25, bullet: 'ebul_17', style: 'spread3' },
    e3_8:  { hp: 270, score: 690, xp: 58, radius: 40, w: 98,  h: 98,  fireRate: 1.20, bulletSpeed: 375, damage: 26, bullet: 'ebul_14', style: 'ring6' },
    e3_9:  { hp: 295, score: 740, xp: 60, radius: 40, w: 94,  h: 102, fireRate: 1.25, bulletSpeed: 390, damage: 28, bullet: 'ebul_17', style: 'spread4' },
    e3_10: { hp: 310, score: 780, xp: 64, radius: 42, w: 98,  h: 102, fireRate: 1.18, bulletSpeed: 380, damage: 27, bullet: 'ebul_13', style: 'spread4' },
    e3_11: { hp: 360, score: 890, xp: 70, radius: 44, w: 104, h: 106, fireRate: 1.10, bulletSpeed: 395, damage: 29, bullet: 'ebul_15', style: 'spread5' },
    e3_12: { hp: 380, score: 940, xp: 74, radius: 44, w: 104, h: 104, fireRate: 1.12, bulletSpeed: 380, damage: 28, bullet: 'ebul_12', style: 'ring6' },
    e3_13: { hp: 430, score: 1080,xp: 82, radius: 46, w: 106, h: 112, fireRate: 1.00, bulletSpeed: 420, damage: 30, bullet: 'ebul_16', style: 'aimed2' },
    e3_14: { hp: 510, score: 1260,xp: 96, radius: 48, w: 112, h: 114, fireRate: 0.98, bulletSpeed: 400, damage: 32, bullet: 'ebul_11', style: 'spread5' },
    e3_15: { hp: 580, score: 1450,xp: 112,radius: 50, w: 116, h: 118, fireRate: 0.95, bulletSpeed: 395, damage: 33, bullet: 'ebul_17', style: 'ring8' },
    e3_16: { hp: 690, score: 1750,xp: 135,radius: 52, w: 120, h: 124, fireRate: 0.88, bulletSpeed: 415, damage: 35, bullet: 'ebul_18', style: 'ring8' },

    // --- 36 YENİ BENZERSİZ BOSS (Bölüm 16..50 + 51 Omega) ---
    boss_15: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_11', bullet2: 'ebul_15' },
    boss_16: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_12', bullet2: 'ebul_16' },
    boss_17: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_13', bullet2: 'ebul_16' },
    boss_18: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_17', bullet2: 'ebul_15' },
    boss_19: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_14', bullet2: 'ebul_18' },
    boss_20: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_15', bullet2: 'ebul_17' },
    boss_21: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_13', bullet2: 'ebul_16' },
    boss_22: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_12', bullet2: 'ebul_14' },
    boss_23: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_11', bullet2: 'ebul_18' },
    boss_24: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_17', bullet2: 'ebul_15' },
    boss_25: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_14', bullet2: 'ebul_16' },
    boss_26: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_13', bullet2: 'ebul_18' },
    boss_27: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_15', bullet2: 'ebul_11' },
    boss_28: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_17', bullet2: 'ebul_16' },
    boss_29: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_16', bullet2: 'ebul_13' },
    boss_30: { hp: 3800, score: 15000, xp: 400, radius: 96, w: 256, h: 256, damage: 28, bullet1: 'ebul_11', bullet2: 'ebul_17' },
    boss_31: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_15', bullet2: 'ebul_11' },
    boss_32: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_13', bullet2: 'ebul_14' },
    boss_33: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_17', bullet2: 'ebul_15' },
    boss_34: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_12', bullet2: 'ebul_17' },
    boss_35: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_13', bullet2: 'ebul_16' },
    boss_36: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_15', bullet2: 'ebul_18' },
    boss_37: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_13', bullet2: 'ebul_17' },
    boss_38: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_12', bullet2: 'ebul_14' },
    boss_39: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_17', bullet2: 'ebul_11' },
    boss_40: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_14', bullet2: 'ebul_18' },
    boss_41: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_17', bullet2: 'ebul_15' },
    boss_42: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_12', bullet2: 'ebul_16' },
    boss_43: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_16', bullet2: 'ebul_13' },
    boss_44: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_11', bullet2: 'ebul_18' },
    boss_45: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_12', bullet2: 'ebul_15' },
    boss_46: { hp: 3800, score: 18000, xp: 450, radius: 96, w: 256, h: 256, damage: 30, bullet1: 'ebul_15', bullet2: 'ebul_18' },
    boss_47: { hp: 3800, score: 25000, xp: 520, radius: 98, w: 256, h: 256, damage: 34, bullet1: 'ebul_14', bullet2: 'ebul_16' },
    boss_48: { hp: 3800, score: 28000, xp: 560, radius: 98, w: 256, h: 256, damage: 36, bullet1: 'ebul_11', bullet2: 'ebul_15' },
    boss_49: { hp: 3800, score: 35000, xp: 620, radius: 100,w: 256, h: 256, damage: 38, bullet1: 'ebul_17', bullet2: 'ebul_18' },
    boss_50: { hp: 3800, score: 40000, xp: 680, radius: 100,w: 256, h: 256, damage: 40, bullet1: 'ebul_14', bullet2: 'ebul_18' }
  },

  ADMOB: {
    IS_TEST: false,
    APP_ID: 'ca-app-pub-7983529419004158~9792828487',
    REWARDED_REVIVE: 'ca-app-pub-7983529419004158/1726762511',       // popeye1929_rewarded_revive (Büyük ödüller)
    REWARDED_INTERSTITIAL: 'ca-app-pub-7983529419004158/4157618182', // Hızlı/kısa ödüllü geçiş reklamı
    INTERSTITIAL_STAGE: 'ca-app-pub-7983529419004158/8531717703'     // popeye1929_interstitial_stage
  }
};
