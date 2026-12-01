// Ana Oyun Motoru: Değişen Gezegenli Uzay Arka Planı, Alt Mıknatıslı XP Kristalleri, 50 Yetenek ve Çarpışma Motoru
window.PopeyeShmupGame = class PopeyeShmupGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.W = window.GAME_CONFIG.WIDTH;
    this.H = window.GAME_CONFIG.HEIGHT;

    this.state = 'MENU'; // LOADING, MENU, PLAYING, LEVELUP, PAUSED, GAMEOVER
    this.loadProgress = 0;
    this.score = 0;

    // XP ve Seviye Sistemi
    this.level = 1;
    this.xp = 0;
    this.xpToNext = window.GAME_CONFIG.XP.START_NEEDED;
    this.pendingLevelUps = 0;
    this.levelUpChoices = [];
    this.xpHintShownForStage = 0;
    this.xpHintTimer = 0;

    // Bölüm Geçişi Kararma / Açılma ve Her 10 Boss'ta Prestij / Reklam Teklif Durumu
    this.stageTransition = null; // { phase: 'warp_center'|'warp_boost'|'hold'|'prestige'|'in', timer, alpha, nextStage, isPrestige }
    this.prestigeSelecting = false;
    this.prestigeOfferExtraPending = false;
    this.pendingBossLoot = null;
    this.bossLootPicking = false;
    this.levelUpRerolled = false;
    this.isFiveLevelBonus = false;
    this.buffs = { xp2x: 0, magnet20: 0, dmg2x: 0, hyperFire: 0, tempWingmen: 0 };
    this.activeOffer = null;
    this.offerCooldown = 14;
    this.offerCycleIdx = 0;
    this.lastRareSkillLevel = 0;

    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.lastTimestamp = 0;

    this.setupCanvasScaling();
    window.addEventListener('resize', () => this.setupCanvasScaling());

    // Uygulama arka plana atıldığında oyunu ve sesi otomatik duraklat
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'PLAYING') {
        this.state = 'PAUSED';
        this.shakeTime = 0;
        this.shakeIntensity = 0;
      }
    });

    this.initPools();
    this.initCosmicBackground();

    this.player = new window.PlayerController(this);
    this.waveDirector = new window.WaveDirector(this);
    this.ui = new window.UIManager(this);

    this.resetParallaxWalls();
    requestAnimationFrame((ts) => this.loop(ts));

    this.atlasDone = false;
    window.Atlas.loadAll((prog) => {
      this.loadProgress = prog;
    }).then(() => {
      this.loadProgress = 1;
      this.atlasDone = true;
    });

    this.initLoadingScreen();
  }

  // 9:16 Açılış Görseli: Başta siyah-beyaz, yükleme doldukça soldan sağa renklenir (--p: -6% -> 106%)
  initLoadingScreen() {
    const el = document.getElementById('acilis');
    const cub = document.getElementById('ac_gri');
    if (!el || !cub) return;

    const t0 = performance.now();
    const minDur = 1900; // Soldan sağa renklenme geçişinin net görünmesi için minimum süre (ms)

    const tickLoad = () => {
      const elapsed = performance.now() - t0;
      const timeProg = Math.min(1, elapsed / minDur);
      const assetProg = this.atlasDone ? 1 : Math.max(0.15, this.loadProgress || 0);
      const p = Math.min(timeProg, assetProg);

      cub.style.setProperty('--p', (p * 112 - 6).toFixed(1) + '%');

      if (p < 1 || (!this.atlasDone && elapsed < 12000)) {
        setTimeout(tickLoad, 40);
        return;
      }

      cub.style.setProperty('--p', '106%');
      setTimeout(() => {
        el.classList.add('bit');
        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 500);
      }, 280);
    };

    tickLoad();
  }

  setupCanvasScaling() {
    const cfg = window.GAME_CONFIG;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const winW = Math.max(1, window.innerWidth);
    const winH = Math.max(1, window.innerHeight);

    let virtH = Math.round(cfg.WIDTH * winH / winW);
    virtH = Math.max(cfg.MIN_HEIGHT, Math.min(cfg.MAX_HEIGHT, virtH));
    const oldH = this.H || virtH;
    cfg.HEIGHT = virtH;
    this.H = virtH;
    cfg.PLAYER.START_Y = virtH - 145;

    const targetRatio = this.W / this.H;
    const winRatio = winW / winH;
    let cssW, cssH;
    if (winRatio < targetRatio) {
      cssW = winW;
      cssH = Math.round(winW / targetRatio);
    } else {
      cssH = winH;
      cssW = Math.round(winH * targetRatio);
    }

    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.canvas.width = Math.round(this.W * dpr);
    this.canvas.height = Math.round(this.H * dpr);
    this.dpr = dpr;

    const acilisEl = document.getElementById('acilis');
    if (acilisEl) {
      acilisEl.style.width = `${cssW}px`;
      acilisEl.style.height = `${cssH}px`;
    }

    if (this.ui && this.ui.layout) this.ui.layout();
    if (this.player && oldH !== virtH) {
      this.player.y = Math.max(110, Math.min(virtH - 55, this.player.y + (virtH - oldH)));
    }
  }

  initPools() {
    this.playerBulletPool = new window.ObjectPool(
      () => ({
        x: 0, y: 0, vx: 0, vy: 0, dmg: 10, frame: 'bullet_player', w: 20, h: 42, rot: 0,
        pierce: 0, wallBounces: 0, ricochets: 0, homing: 0, split: false, explosive: false,
        knockback: 0, burn: 0, chill: 0, lightning: 0, boomerang: false, spinSpeed: 0, growRate: 0,
        age: 0, lastHitEnemy: null
      }),
      (b, x, y, vx, vy, dmg, frame, w, h, rot, opts) => {
        b.x = x; b.y = y; b.vx = vx; b.vy = vy;
        b.dmg = dmg; b.frame = frame || 'bullet_player';
        b.w = w || 20; b.h = h || 42; b.rot = rot || 0;
        b.pierce = (opts && opts.pierce) || 0;
        b.wallBounces = (opts && opts.wallBounces) || 0;
        b.ricochets = (opts && opts.ricochets) || 0;
        b.homing = (opts && opts.homing) || 0;
        b.split = Boolean(opts && opts.split);
        b.explosive = Boolean(opts && opts.explosive);
        b.knockback = (opts && opts.knockback) || 0;
        b.burn = (opts && opts.burn) || 0;
        b.chill = (opts && opts.chill) || 0;
        b.lightning = (opts && opts.lightning) || 0;
        b.acid = (opts && opts.acid) || 0;
        b.boomerang = Boolean(opts && opts.boomerang);
        b.spinSpeed = (opts && opts.spinSpeed) || 0;
        b.growRate = (opts && opts.growRate) || 0;
        b.age = 0;
        b.lastHitEnemy = null;
      },
      120
    );

    this.enemyBulletPool = new window.ObjectPool(
      () => ({ x: 0, y: 0, vx: 0, vy: 0, dmg: 12, frame: 'bullet_enemy_dart', w: 20, h: 32, rot: 0 }),
      (b, x, y, vx, vy, dmg, frame, w, h, rot) => {
        b.x = x; b.y = y; b.vx = vx; b.vy = vy;
        b.dmg = dmg; b.frame = frame || 'bullet_enemy_dart';
        b.w = w || 20; b.h = h || 32; b.rot = rot || 0;
      },
      140
    );

    this.enemyPool = new window.ObjectPool(
      () => ({
        type: 'scout_pod', x: 0, y: 0, w: 64, h: 64, radius: 26,
        hp: 30, maxHp: 30, score: 100, damage: 15,
        fireRate: 2.0, fireTimer: 1.0, bulletSpeed: 300,
        bulletFrame: 'bullet_enemy_dart', attackStyle: 'single',
        hitFlash: 0, rotation: 0, isBoss: false,
        burnTimer: 0, burnDps: 0, chillTimer: 0, acidTimer: 0, acidDps: 0, zapTimer: 0, elemTick: 0, elemFlash: 0, critTextCd: 0
      }),
      null,
      36
    );

    // XP Kristalleri Havuzu (En alta gelince yok olmaz; mıknatısla oyuncuya çekilir ve yapışır)
    this.pickupPool = new window.ObjectPool(
      () => ({ x: 0, y: 0, vy: 140, type: 'xp_gem', xpVal: 22, age: 0, magnetized: false }),
      (p, x, y, type, xpVal) => {
        p.x = Math.max(46, Math.min(this.W - 46, x));
        p.y = y;
        p.vy = window.GAME_CONFIG.PICKUPS.FALL_SPEED;
        p.type = 'xp_gem';
        p.xpVal = xpVal || window.GAME_CONFIG.XP.GEM_VALUE;
        p.age = 0;
        p.magnetized = false;
      },
      36
    );

    this.vfxPool = new window.ObjectPool(
      () => ({ x: 0, y: 0, type: 'spark', frame: 'spark_small', size: 48, age: 0, duration: 0.25, rot: 0 }),
      (v, x, y, type, frame, size, duration) => {
        v.x = x; v.y = y; v.type = type; v.frame = frame;
        v.size = size || 48; v.age = 0; v.duration = duration || 0.25;
        v.rot = Math.random() * Math.PI * 2;
      },
      64
    );

    this.floatTextPool = new window.ObjectPool(
      () => ({ text: '', x: 0, y: 0, color: '#fff', size: 18, age: 0, duration: 0.85 }),
      (ft, text, x, y, color, size) => {
        ft.text = text; ft.x = x; ft.y = y;
        ft.color = color || '#ffe047'; ft.size = size || 18;
        ft.age = 0; ft.duration = 0.85;
      },
      24
    );

    this.wallPool = new window.ObjectPool(
      () => ({ side: 'left', frame: 'wall_left_radar', x: 0, y: 0, w: 180, h: 200, speed: 95, flipX: false }),
      (w, side, frame, x, y, width, height, speed, flipX) => {
        w.side = side; w.frame = frame;
        w.x = x; w.y = y; w.w = width; w.h = height; w.speed = speed;
        w.flipX = Boolean(flipX);
      },
      14
    );
  }

  // =========================================================================
  // 15 BÖLÜMLÜ ZEMİNLİ VE ZEMİNSİZ ÇEVRE, ATMOSFER VE NESNE MOTORU
  // =========================================================================
  initCosmicBackground() {
    this.groundScrollY = 0;

    // Çok renkli paralaks yıldızlar / kar / kıvılcım / spor parçacıkları
    this.stars = [];
    for (let i = 0; i < 95; i++) {
      const layer = (i % 3) + 1;
      this.stars.push({
        x: Math.random() * this.W,
        y: Math.random() * this.H,
        r: layer === 1 ? 1.3 : (layer === 2 ? 2.0 : 2.8),
        speed: layer * 42,
        alpha: 0.38 + layer * 0.2,
        colorIdx: i % 3,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }

    this.nebulae = [
      { x: 140, y: 240, r: 190, speed: 18 },
      { x: 400, y: 650, r: 220, speed: 22 }
    ];
  }

  // Bölüm değiştiğinde o bölümün özel kenar nesnelerini (buzul, vinç, neon bina, kristal, lav, obelisk vb.) diz
  applyStageEnvironment(stageNum) {
    this.resetParallaxWalls(stageNum);
  }

  resetParallaxWalls(stageNum) {
    this.wallPool.clear();
    const stNum = stageNum || (this.waveDirector ? this.waveDirector.stage : 1);
    const st = window.StageThemes ? window.StageThemes.getStage(stNum) : null;
    const leftFrames = (st && st.leftProps) || ['wall_left_radar', 'wall_left_reactor'];
    const rightFrames = (st && st.rightProps) || ['wall_right_tower', 'wall_right_coil'];

    for (let i = 0; i < 4; i++) {
      const yPos = this.H - i * 290;
      const lf = leftFrames[i % leftFrames.length];
      const rf = rightFrames[i % rightFrames.length];
      // Sağ kenardaki yeni çevre nesnelerini (stageEnv) yatay aynalayarak koy ki merkeze doğru uyumlu baksın
      const flipRight = rf.indexOf('env2_') === 0;
      this.wallPool.acquire('left', lf, 66, yPos, 155, 200, 92, false);
      this.wallPool.acquire('right', rf, this.W - 66, yPos - 135, 155, 200, 92, flipRight);
    }
    this.wallStep = 0;
  }

  startGame() {
    this.score = 0;
    this.level = 1;
    this.xp = 0;
    this.xpToNext = window.GAME_CONFIG.XP.START_NEEDED;
    this.pendingLevelUps = 0;
    this.levelUpChoices = [];
    this.xpHintShownForStage = 0;
    this.xpHintTimer = 0;
    this.stageTransition = null;
    this.prestigeSelecting = false;
    this.prestigeOfferExtraPending = false;
    this.pendingBossLoot = null;
    this.bossLootPicking = false;
    this.levelUpRerolled = false;
    this.isFiveLevelBonus = false;
    this.buffs = { xp2x: 0, magnet20: 0, dmg2x: 0, hyperFire: 0, tempWingmen: 0 };
    this.activeOffer = null;
    this.offerCooldown = 14;
    this.offerCycleIdx = 0;
    this.lastRareSkillLevel = 0;
    this.themeIdx = 0;
    this.targetThemeIdx = 0;
    this.themeBlend = 1;

    this.playerBulletPool.clear();
    this.enemyBulletPool.clear();
    this.enemyPool.clear();
    this.pickupPool.clear();
    this.vfxPool.clear();
    this.floatTextPool.clear();
    this.resetParallaxWalls();

    this.player.reset();
    this.waveDirector.reset();
    this.state = 'PLAYING';
  }

  togglePause() {
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    if (this.state === 'PLAYING') this.state = 'PAUSED';
    else if (this.state === 'PAUSED') this.state = 'PLAYING';
  }

  // Bölüm Geçişi: Uçak kontrolden çıkar, ortaya gelir, aşırı hızlı şekilde kalın lazer izi bırakarak tepeye uçar ve ekran kararır
  startStageTransition(nextStage, isPrestige = false) {
    this.stageTransition = {
      phase: 'warp_center',
      timer: 0,
      alpha: 0,
      nextStage,
      isPrestige: Boolean(isPrestige),
      startX: this.player.x,
      startY: this.player.y,
      boostStartY: this.H * 0.74
    };
    this.player.dragging = false;
    this.enemyBulletPool.clear();
    this.player.invulnTimer = Math.max(this.player.invulnTimer, 3.5);
  }

  isWarpCutscene() {
    return Boolean(this.stageTransition && (this.stageTransition.phase === 'warp_center' || this.stageTransition.phase === 'warp_boost'));
  }

  // Deneme Kısayolu: P (Sonraki Bölüm) / O (Önceki Bölüm)
  debugStepStage(dir) {
    if (this.state === 'MENU' || this.state === 'GAMEOVER') {
      this.startGame();
    }
    const cur = (this.waveDirector && this.waveDirector.stage) || 1;
    const nextStage = Math.max(1, cur + dir);
    const isPrestige = (dir > 0 && nextStage > 1 && (nextStage - 1) % window.GAME_CONFIG.PRESTIGE_EVERY === 0);
    this.enemyPool.clear();
    this.enemyBulletPool.clear();
    this.waveDirector.bossActive = null;
    this.waveDirector.bossSpawned = false;
    this.waveDirector.bossWarningTimer = 0;
    this.waveDirector.stageTime = 0;
    this.waveDirector.waveIndex = 0;
    this.state = 'PLAYING';
    this.startStageTransition(nextStage, isPrestige);
  }

  // Deneme Kısayolu: L (Bulunulan Bölümün Boss'u Doğrudan Gelsin)
  debugSpawnCurrentBoss() {
    if (this.state === 'MENU' || this.state === 'GAMEOVER') {
      this.startGame();
    }
    const st = (this.waveDirector && this.waveDirector.stage) || 1;
    this.enemyPool.clear();
    this.enemyBulletPool.clear();
    this.waveDirector.bossActive = null;
    this.waveDirector.bossSpawned = true;
    this.waveDirector.bossWarningTimer = 0;
    this.waveDirector.spawnBoss();
    if (this.waveDirector.bossActive) {
      this.waveDirector.bossActive.y = 125;
    }
    this.state = 'PLAYING';
  }

  loadBestPrestige() {
    try {
      const raw = localStorage.getItem('popeye1929_best_prestige');
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (obj && obj.prestigeCount > 0 && obj.stage >= window.GAME_CONFIG.PRESTIGE_EVERY + 1 && obj.mult >= 2) {
        return obj;
      }
    } catch (e) {}
    return null;
  }

  saveBestPrestige(stage, prestigeCount, mult) {
    if (!prestigeCount || prestigeCount < 1 || stage < window.GAME_CONFIG.PRESTIGE_EVERY + 1) return;
    try {
      const prev = this.loadBestPrestige();
      if (!prev || stage > prev.stage || (stage === prev.stage && mult > prev.mult)) {
        localStorage.setItem('popeye1929_best_prestige', JSON.stringify({
          stage: Math.floor(stage),
          prestigeCount: Math.floor(prestigeCount),
          mult: Math.floor(mult)
        }));
      }
    } catch (e) {}
  }

  requestNewRun(strongStart = false) {
    const best = this.loadBestPrestige();
    if (best && best.prestigeCount > 0) {
      this.savedPrestigeOffer = best;
      this.pendingStartStrong = Boolean(strongStart);
      this.player.dragging = false;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.state = 'START_PRESTIGE_CHOICE';
      return;
    }
    if (strongStart) this.startGameWithStrongStart();
    else this.startGame();
  }

  startFromScratch() {
    const strong = Boolean(this.pendingStartStrong);
    this.savedPrestigeOffer = null;
    this.pendingStartStrong = false;
    if (strong) this.startGameWithStrongStart();
    else this.startGame();
  }

  startFromSavedPrestige() {
    const best = this.savedPrestigeOffer || this.loadBestPrestige();
    this.savedPrestigeOffer = null;
    this.pendingStartStrong = false;
    if (!best) {
      this.startGame();
      return;
    }
    this.startGame();
    this.waveDirector.stage = best.stage;
    this.waveDirector.stageTime = 0;
    this.waveDirector.waveIndex = 0;
    this.waveDirector.bossSpawned = false;
    this.waveDirector.bossActive = null;
    this.applyStageEnvironment(best.stage);

    // Kayıtlı prestij uçağı, can/saldırı çarpanı + 3 başlangıç yeteneği (+2 opsiyonel reklam yeteneği)
    this.player.prestigeCount = Math.max(0, best.prestigeCount - 1);
    this.player.applyPrestige(best.mult);
    this.prestigeSelecting = true;
    this.prestigeOfferExtraPending = true;
    this.pendingLevelUps = 3;
    this.openLevelUpModal();
  }

  startGameWithStrongStart() {
    this.startGame();
    this.player.shieldTimer = 15;
    this.pendingLevelUps = 1;
    this.openLevelUpModal();
  }

  getPrestigeBaseMult() {
    const st = (this.waveDirector && this.waveDirector.stage) || (window.GAME_CONFIG.PRESTIGE_EVERY + 1);
    const enemyMult = 1 + (st - 1) * 0.28;
    return Math.max(2, Math.ceil(enemyMult));
  }

  confirmPrestigeAndStartPicks(withAd = false) {
    if (this.state !== 'PRESTIGE') return;
    const baseM = this.getPrestigeBaseMult();
    const finalM = withAd ? (baseM + 1) : baseM;
    this.player.applyPrestige(finalM);
    // Ulaşılan en yüksek prestiji kalıcı kaydet (sonraki oyun başında kaldığı prestijden başlama seçeneği için)
    this.saveBestPrestige(this.waveDirector.stage, this.player.prestigeCount, baseM);
    this.prestigeSelecting = true;
    this.prestigeOfferExtraPending = true;
    this.pendingLevelUps = 3;
    this.openLevelUpModal();
  }

  acceptPrestigeExtraSkills() {
    if (this.state !== 'PRESTIGE_EXTRA') return;
    this.pendingLevelUps = 2;
    this.openLevelUpModal();
  }

  declinePrestigeExtraSkills() {
    if (this.state !== 'PRESTIGE_EXTRA') return;
    this.finishPrestigeSelection();
  }

  finishPrestigeSelection() {
    this.prestigeSelecting = false;
    this.prestigeOfferExtraPending = false;
    if (this.stageTransition) {
      this.stageTransition.phase = 'in';
      this.stageTransition.timer = 0;
      this.stageTransition.alpha = 1;
    }
    this.state = 'PLAYING';
  }

  openBossLootModal(nextStage, isPrestige) {
    this.pendingBossLoot = { nextStage, isPrestige };
    this.player.dragging = false;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.state = 'BOSS_LOOT';
  }

  claimBossLoot() {
    if (this.state !== 'BOSS_LOOT') return;
    this.player.hp = this.player.maxHp;
    this.bossLootPicking = true;
    this.pendingLevelUps = 1;
    this.openLevelUpModal();
  }

  skipBossLoot() {
    const info = this.pendingBossLoot;
    this.pendingBossLoot = null;
    this.bossLootPicking = false;
    this.state = 'PLAYING';
    if (info) {
      this.startStageTransition(info.nextStage, info.isPrestige);
    }
  }

  // Sağ Kenar Teklif Sistemi (30 sn maskeli geri sayım, çarpı yok, tıklayınca teklif kutusu açılır)
  getOfferDef(id) {
    const defs = {
      heal:       { id: 'heal',       icon: 'offer_heal',      titleKey: 'OFFER_HEAL_T',      descKey: 'OFFER_HEAL_D',      adType: 'quick', color: '#6dff5c' },
      xp2x:       { id: 'xp2x',       icon: 'offer_xp2x',      titleKey: 'OFFER_XP2X_T',      descKey: 'OFFER_XP2X_D',      adType: 'quick', color: '#45e5ff' },
      magnet20:   { id: 'magnet20',   icon: 'offer_magnet',    titleKey: 'OFFER_MAGNET_T',    descKey: 'OFFER_MAGNET_D',    adType: 'quick', color: '#ffe047' },
      dmg2x:      { id: 'dmg2x',      icon: 'offer_dmg2x',     titleKey: 'OFFER_DMG2X_T',     descKey: 'OFFER_DMG2X_D',     adType: 'quick', color: '#ff8a3d' },
      hyperfire:  { id: 'hyperfire',  icon: 'offer_hyperfire', titleKey: 'OFFER_HYPERFIRE_T', descKey: 'OFFER_HYPERFIRE_D', adType: 'quick', color: '#ffea55' },
      wingmen45:  { id: 'wingmen45',  icon: 'offer_wingmen',   titleKey: 'OFFER_WINGMEN_T',   descKey: 'OFFER_WINGMEN_D',   adType: 'quick', color: '#5ce1ff' },
      megabomb:   { id: 'megabomb',   icon: 'offer_bomb',      titleKey: 'OFFER_BOMB_T',      descKey: 'OFFER_BOMB_D',      adType: 'quick', color: '#ff5c4d' },
      boss_armor: { id: 'boss_armor', icon: 'offer_bossarmor', titleKey: 'OFFER_BOSSARMOR_T', descKey: 'OFFER_BOSSARMOR_D', adType: 'quick', color: '#54f0ff' },
      free_skill: { id: 'free_skill', icon: 'offer_skill',     titleKey: 'OFFER_SKILL_T',     descKey: 'OFFER_SKILL_D',     adType: 'video', color: '#ffe047' }
    };
    return defs[id] || null;
  }

  spawnRightOffer(id) {
    const def = this.getOfferDef(id);
    if (!def) return;
    this.activeOffer = {
      id: def.id,
      icon: def.icon,
      titleKey: def.titleKey,
      descKey: def.descKey,
      adType: def.adType,
      color: def.color,
      timer: 30,
      maxTimer: 30,
      age: 0
    };
  }

  triggerBossWarningOffer() {
    this.spawnRightOffer('boss_armor');
  }

  updateRightOffers(dt) {
    // Aktif buff sürelerini azalt
    const b = this.buffs;
    if (b.xp2x > 0) b.xp2x = Math.max(0, b.xp2x - dt);
    if (b.magnet20 > 0) b.magnet20 = Math.max(0, b.magnet20 - dt);
    if (b.dmg2x > 0) b.dmg2x = Math.max(0, b.dmg2x - dt);
    if (b.hyperFire > 0) b.hyperFire = Math.max(0, b.hyperFire - dt);
    if (b.tempWingmen > 0) b.tempWingmen = Math.max(0, b.tempWingmen - dt);

    if (this.isWarpCutscene()) return;

    if (this.activeOffer) {
      this.activeOffer.age += dt;
      this.activeOffer.timer -= dt;
      if (this.activeOffer.timer <= 0) {
        this.activeOffer = null;
        this.offerCooldown = 20;
      }
      return;
    }

    const p = this.player;
    const hpRatio = p.hp / Math.max(1, p.maxHp);
    if (this.healOfferCd > 0) this.healOfferCd -= dt;

    // Can azsa: başka bir teklif yeni gelmiş olsa bile bekleme süresini atlayıp hemen can reklamı teklif et
    if (hpRatio < window.GAME_CONFIG.LOW_HP_OFFER && !(this.healOfferCd > 0)) {
      this.healOfferCd = 25;
      this.spawnRightOffer('heal');
      return;
    }

    this.offerCooldown -= dt;
    if (this.offerCooldown > 0) return;

    // 1) Can %50'nin altındaysa öncelikli Acil Tamir teklifi
    if (hpRatio < 0.50) {
      this.spawnRightOffer('heal');
      return;
    }

    // 2) Her 10 levelda bir nadir +1 Yetenek teklifi
    if (this.level >= 10 && Math.floor(this.level / 10) > this.lastRareSkillLevel) {
      this.lastRareSkillLevel = Math.floor(this.level / 10);
      this.spawnRightOffer('free_skill');
      return;
    }

    // 3) Ekranda çok düşman veya mermi biriktiyse Süper Bomba teklifi
    if (this.enemyPool.activeList.length >= 6 || this.enemyBulletPool.activeList.length >= 16) {
      this.spawnRightOffer('megabomb');
      return;
    }

    // 4) Normal zamanlarda sırayla dönen teklif havuzu
    const pool = ['xp2x', 'magnet20', 'dmg2x', 'hyperfire', 'wingmen45', 'megabomb'];
    const pick = pool[this.offerCycleIdx % pool.length];
    this.offerCycleIdx++;
    this.spawnRightOffer(pick);
  }

  openActiveOfferModal() {
    if (!this.activeOffer || this.state !== 'PLAYING') return;
    this.player.dragging = false;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.state = 'OFFER_MODAL';
  }

  declineActiveOffer() {
    this.activeOffer = null;
    this.offerCooldown = 22;
    this.state = 'PLAYING';
  }

  acceptActiveOffer() {
    const off = this.activeOffer;
    this.activeOffer = null;
    this.offerCooldown = 26;
    this.state = 'PLAYING';
    if (!off) return;

    const p = this.player;
    if (off.id === 'heal') {
      p.hp = p.maxHp;
      this.addFloatText('+100% HP!', p.x, p.y - 50, '#6dff5c', 22);
    } else if (off.id === 'xp2x') {
      this.buffs.xp2x = 60;
      this.addFloatText('2X XP · 60s!', p.x, p.y - 50, '#45e5ff', 22);
    } else if (off.id === 'magnet20') {
      this.buffs.magnet20 = 60;
      this.addFloatText('+20% XP MAGNET · 60s!', p.x, p.y - 50, '#ffe047', 20);
    } else if (off.id === 'dmg2x') {
      this.buffs.dmg2x = 45;
      this.addFloatText('2X DAMAGE · 45s!', p.x, p.y - 50, '#ff8a3d', 22);
    } else if (off.id === 'hyperfire') {
      this.buffs.hyperFire = 30;
      this.addFloatText('2X FIRE RATE · 30s!', p.x, p.y - 50, '#ffea55', 22);
    } else if (off.id === 'wingmen45') {
      this.buffs.tempWingmen = 45;
      p.activateTempWingmen();
      this.addFloatText('+2 WINGMEN · 45s!', p.x, p.y - 50, '#5ce1ff', 22);
    } else if (off.id === 'megabomb') {
      this.triggerSuperSpinachBomb(true);
    } else if (off.id === 'boss_armor') {
      p.shieldTimer = Math.max(p.shieldTimer, 20);
      if (this.waveDirector && this.waveDirector.bossActive) {
        const boss = this.waveDirector.bossActive;
        boss.hp = Math.max(1, Math.round(boss.hp * 0.80));
      } else {
        this.pendingBossHpCut = 0.20;
      }
      this.addFloatText('SHIELD 20s · BOSS -20%!', p.x, p.y - 50, '#54f0ff', 20);
    } else if (off.id === 'free_skill') {
      this.pendingLevelUps++;
      this.openLevelUpModal();
    }
  }

  // Sol Alt (◀) ve Sağ Alt (▶) Ok Butonlarıyla 15 Bölüm ve Boss Arasında İleri/Geri Geçiş
  stepBossStage(dir) {
    const cur = (this.waveDirector && this.waveDirector.stage) || 1;
    let nextStage = cur + dir;
    if (nextStage < 1) nextStage = 15;
    if (nextStage > 15) nextStage = 1;
    this.warpToBoss(nextStage);
  }

  // Doğrudan İlgili Bölümün (1..15) Çevresine ve Boss Savaşına Işınlanma
  warpToBoss(stageNum) {
    const st = ((Math.max(1, Math.floor(stageNum)) - 1) % 15) + 1;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.pendingLevelUps = 0;

    this.enemyPool.clear();
    this.enemyBulletPool.clear();
    this.pickupPool.clear();

    if (this.player.dead || this.state === 'MENU' || this.state === 'GAMEOVER') {
      this.player.reset();
    } else {
      this.player.hp = this.player.maxHp;
      this.player.invulnTimer = 1.5;
    }

    // İlgili bölümün Boss'unu ve özel çevre nesnelerini sahneye yükle
    this.waveDirector.stage = st;
    this.waveDirector.stageTime = window.GAME_CONFIG.TIMELINE.PHASE_3_END;
    this.waveDirector.bossSpawned = true;
    this.waveDirector.bossWarningTimer = 0;
    this.waveDirector.bossActive = null;
    this.resetParallaxWalls(st);
    this.waveDirector.spawnBoss();
    if (this.waveDirector.bossActive) {
      this.waveDirector.bossActive.y = 125;
    }

    this.state = 'PLAYING';
    const stInfo = window.StageThemes ? window.StageThemes.getStage(st) : null;
    const isTr = window.I18N.lang === 'TR';
    const stTitle = stInfo ? (isTr ? stInfo.nameTR : stInfo.nameEN) : '';
    this.addFloatText(`STAGE ${st}: ${stTitle}`, this.W * 0.5, 250, '#ffe047', 20);
  }

  onPlayerDeath() {
    this.spawnExplosion(this.player.x, this.player.y, 130);
    if (window.AudioManager) window.AudioManager.playDeath();
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.state = 'GAMEOVER';
  }

  reviveWithAd() {
    this.enemyBulletPool.clear();
    this.player.reviveFull();
    this.triggerSuperSpinachBomb(false);
    this.state = 'PLAYING';
  }

  addScreenShake(intensity, duration) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  addScore(basePoints) {
    this.score += Math.round(basePoints || 0);
  }

  resetCombo() {}

  // =========================================================================
  // XP KAZANMA VE 3'LÜ ISPANAK KUTUSU SEVİYE ATLAMA SİSTEMİ
  // =========================================================================
  addXp(amount) {
    if (this.player.dead) return;
    let xpMult = 1 + this.player.skillVal('xp_overdrive');
    if (this.buffs && this.buffs.xp2x > 0) xpMult *= 2;
    this.xp += amount * xpMult;

    while (this.xp >= this.xpToNext) {
      this.xp -= this.xpToNext;
      this.level++;
      this.xpToNext = Math.round(
        window.GAME_CONFIG.XP.START_NEEDED + (this.level - 1) * window.GAME_CONFIG.XP.STEP_INC
      );
      this.pendingLevelUps++;
    }

    if (this.pendingLevelUps > 0 && this.state === 'PLAYING') {
      this.openLevelUpModal();
    }
  }

  openLevelUpModal() {
    if (this.pendingLevelUps <= 0) return;
    this.pendingLevelUps--;
    this.player.dragging = false;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.levelUpRerolled = false;
    this.isFiveLevelBonus = (!this.prestigeSelecting && !this.bossLootPicking && this.level >= 5 && this.level % 5 === 0);
    this.levelUpChoices = window.SkillSystem.rollThreeChoices(this.player);
    if (this.levelUpChoices.length === 0) {
      this.player.hp = this.player.maxHp;
      this.addScore(1000, this.player.x, this.player.y - 40);
      this.completeSkillPickFlow();
      return;
    }
    if (window.AudioManager) window.AudioManager.playLevelUp();
    this.state = 'LEVELUP';
  }

  rerollLevelUpChoices() {
    if (this.state !== 'LEVELUP') return;
    this.levelUpRerolled = true;
    this.levelUpChoices = window.SkillSystem.rollThreeChoices(this.player);
  }

  takeAllThreeLevelUpChoices() {
    if (this.state !== 'LEVELUP') return;
    const isTr = window.I18N.lang === 'TR';
    if (window.AudioManager) window.AudioManager.playSkillPick();
    for (let i = 0; i < this.levelUpChoices.length; i++) {
      const sk = this.levelUpChoices[i];
      if (!sk) continue;
      window.SkillSystem.applySkill(this.player, sk.id);
      const info = isTr ? sk.tr : sk.en;
      this.addFloatText(info.name + '!', this.player.x, this.player.y - 45 - i * 24, sk.color || '#ffe047', 18);
    }
    this.player.invulnTimer = Math.max(this.player.invulnTimer, 1.0);
    this.completeSkillPickFlow();
  }

  selectLevelUpSkill(index) {
    if (this.state !== 'LEVELUP') return;
    const chosen = this.levelUpChoices[index];
    if (!chosen) return;

    if (window.AudioManager) window.AudioManager.playSkillPick();
    window.SkillSystem.applySkill(this.player, chosen.id);
    const isTr = window.I18N.lang === 'TR';
    const info = isTr ? chosen.tr : chosen.en;
    this.addFloatText(info.name + '!', this.player.x, this.player.y - 50, chosen.color || '#ffe047', 20);
    this.player.invulnTimer = Math.max(this.player.invulnTimer, 0.85);

    this.completeSkillPickFlow();
  }

  completeSkillPickFlow() {
    if (this.pendingLevelUps > 0) {
      this.openLevelUpModal();
      return;
    }
    if (this.bossLootPicking) {
      this.skipBossLoot();
      return;
    }
    if (this.prestigeSelecting) {
      if (this.prestigeOfferExtraPending) {
        this.prestigeOfferExtraPending = false;
        this.state = 'PRESTIGE_EXTRA';
        return;
      }
      this.finishPrestigeSelection();
      return;
    }
    this.state = 'PLAYING';
  }

  addFloatText(text, x, y, color = '#ffe047', size = 18) {
    this.floatTextPool.acquire(text, x, y, color, size);
  }

  // Oyuncu mermileri ENTITY_SCALE ile orantılı küçülür (çarpışma b.w'den hesaplandığı için hitbox da küçülür)
  spawnPlayerBullet(x, y, vx, vy, dmg, frame, w, h, rot = 0, opts = null) {
    const S = window.GAME_CONFIG.ENTITY_SCALE;
    this.playerBulletPool.acquire(x, y, vx, vy, dmg, frame, (w || 20) * S, (h || 42) * S, rot, opts);
  }

  // Düşman/Boss mermileri: ince kıymık/ok tipleri aynı kalır, iri küre/ağır mermiler küçülür
  spawnEnemyBullet(x, y, vx, vy, dmg, frame, w, h, rot = 0) {
    const cfg = window.GAME_CONFIG;
    const thin = cfg.THIN_ENEMY_BULLETS.indexOf(frame || 'bullet_enemy_dart') !== -1;
    const S = thin ? 1 : cfg.ENTITY_SCALE;
    this.enemyBulletPool.acquire(x, y, vx, vy, dmg, frame, (w || 20) * S, (h || 32) * S, rot);
  }

  spawnPickup(x, y, type, xpVal) {
    this.pickupPool.acquire(x, y, 'xp_gem', xpVal);
  }

  spawnVfx(x, y, frame, size = 48, duration = 0.18) {
    this.vfxPool.acquire(x, y, 'spark', frame, size * window.GAME_CONFIG.ENTITY_SCALE, duration);
  }

  spawnExplosion(x, y, size = 84) {
    this.vfxPool.acquire(x, y, 'explosion', 'exp_1', size * window.GAME_CONFIG.ENTITY_SCALE, 0.42);
  }

  // Element etkisindeki düşmanın aktif renk kodu (öncelik sırası ELEMENT_GLOW), yoksa null
  getElementRgb(e) {
    const EL = window.GAME_CONFIG.ELEMENT_GLOW;
    for (let i = 0; i < EL.length; i++) {
      if (e[EL[i].timer] > 0) return EL[i].rgb;
    }
    return null;
  }

  // Element tik zamanlayıcısı: her TICK'te kısa renk parlaması başlatır, arada hızla söner
  updateElementFx(e, dt) {
    const FX = window.GAME_CONFIG.ELEMENT_FX;
    if (e.elemFlash > 0) e.elemFlash = Math.max(0, e.elemFlash - dt * FX.FLASH_DECAY);
    const rgb = this.getElementRgb(e);
    if (!rgb) { e.elemTick = 0; return; }
    e.elemTick = (e.elemTick || 0) - dt;
    if (e.elemTick <= 0) {
      e.elemTick = FX.TICK;
      e.elemFlash = 1;
    }
  }

  // Düşman çizimi için element seçenekleri (sprite'ın kendisi boyanır + kenar parlaması; yuvarlak hale yok)
  getElementDrawOpts(e, opts) {
    const rgb = this.getElementRgb(e);
    if (!rgb) return opts;
    const FX = window.GAME_CONFIG.ELEMENT_FX;
    const fl = e.elemFlash || 0;
    opts.tint = { rgb, a: fl * FX.TINT_MAX };
    opts.outline = { rgb, a: FX.OUTLINE_BASE + fl * FX.OUTLINE_PULSE, px: FX.OUTLINE_PX };
    return opts;
  }

  // Boss faz geçişi bildirimi (FAZ 2 / ÖFKE) — UI boss barının altında kısa süre gösterir
  showBossPhaseNotice(phase) {
    this.bossPhaseNotice = { phase, timer: 2.2, max: 2.2 };
  }

  findNearestEnemy(x, y, excludeEnemy = null, maxDist = 9999) {
    const enemies = this.enemyPool.activeList;
    let best = null;
    let bestDistSq = maxDist * maxDist;
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (!e._active || e === excludeEnemy || e.y < 0) continue;
      const dx = e.x - x;
      const dy = e.y - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        best = e;
      }
    }
    return best;
  }

  triggerSuperSpinachBomb(showLabel = true) {
    this.addScreenShake(18, 0.75);
    this.enemyBulletPool.clear();

    if (showLabel) {
      this.addFloatText(window.I18N.t('PICKUP_BOMB'), this.player.x, this.player.y - 55, '#ffe047', 22);
    }

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      this.spawnExplosion(
        this.W * 0.5 + Math.cos(ang) * 140,
        this.H * 0.45 + Math.sin(ang) * 180,
        115
      );
    }

    const list = this.enemyPool.activeList;
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i];
      if (!e._active) continue;
      if (e.isBoss) {
        // Boss'a maksimum canının %10'u kadar hasar vurur
        this.damageEnemy(e, Math.max(1, Math.round(e.maxHp * 0.10)), true);
      } else {
        // Ekrandaki tüm normal düşmanları kesin öldürür ve her birinden XP düşürür!
        this.damageEnemy(e, e.hp + 999999, true);
      }
    }
  }

  damageEnemy(e, dmg, isDot = false) {
    if (!e._active || (e.isBoss && e.dying)) return;

    let finalDmg = dmg;

    if ((e.isBoss || e.type === 'elite_cruiser' || e.type === 'e2_5' || e.type === 'e2_10' || e.type === 'e2_15' || e.type === 'e2_20') && this.player.hasSkill('boss_hunter') > 0) {
      finalDmg *= 1 + this.player.skillVal('boss_hunter');
    }

    let isCrit = false;
    if (!isDot && Math.random() < this.player.critChance) {
      finalDmg *= this.player.critMult;
      isCrit = true;
      this.spawnVfx(e.x, e.y, 'spark_crit', 52, 0.16);
      if (!(e.critTextCd > 0)) {
        e.critTextCd = 0.6;
        this.addFloatText(window.I18N.t('CRIT_HIT'), e.x, e.y - e.h * 0.5 - 6, '#ffe047', 13);
      }
    }
    if (!isDot && window.AudioManager) {
      window.AudioManager.playHit(isCrit);
    }

    e.hp -= finalDmg;

    // İnfazcı: boss olmayan düşmana değen İLK merminin anında öldürme şansı (tutmazsa o düşman için kapanır)
    if (!isDot && !e.isBoss && e.hp > 0 && !e.execChecked) {
      e.execChecked = true;
      const execChance = this.player.skillVal('headshot_kill');
      if (execChance > 0 && Math.random() < execChance) {
        e.hp = 0;
        this.addFloatText(window.I18N.t('HEADSHOT_TXT'), e.x, e.y - 20, '#ff4d6d', 16);
      }
    }

    if (e.hp <= 0) {
      if (e.isBoss) {
        if (window.AudioManager) window.AudioManager.playBossKill();
        this.waveDirector.onBossKilled(e);
        return;
      }

      e._active = false;
      if (window.AudioManager) {
        window.AudioManager.playExplosion(e.w >= 95);
      }
      this.spawnExplosion(e.x, e.y, Math.max(72, e.w * 1.1 / window.GAME_CONFIG.ENTITY_SCALE));
      this.addScreenShake(5, 0.14);
      this.addScore(e.score, e.x, e.y);

      const vampHeal = this.player.skillVal('vampiric_leech');
      if (vampHeal > 0 && !this.player.dead) {
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + vampHeal);
      }

      // Vurulan uçaklardan yalnızca XP elması çıkar (her bölümde +%5 XP artışı)
      const eCfg = window.GAME_CONFIG.ENEMIES[e.type];
      const baseXp = (eCfg && eCfg.xp) || window.GAME_CONFIG.XP.GEM_VALUE;
      const stageXpMult = this.waveDirector.getStageXpMult ? this.waveDirector.getStageXpMult() : 1;
      const xpVal = Math.round(baseXp * stageXpMult);
      this.spawnPickup(e.x, e.y, 'xp_gem', xpVal);
    }
  }

  onBulletHitEnemy(b, e) {
    if (b.knockback > 0 && !e.isBoss) {
      e.y = Math.max(-40, e.y - 14);
    }

    // Element etkileri: oranlar yetenek seviyesine göre (SkillSystem.TUNING), süreler GAME_CONFIG.ELEMENTS
    const EL = window.GAME_CONFIG.ELEMENTS;
    const pl = this.player;
    if (b.burn > 0) {
      e.burnTimer = EL.fire.duration;
      e.burnDps = b.dmg * (pl.skillVal('fire_rounds') || EL.fire.dpsMult);
    }

    if (b.chill > 0) {
      e.chillTimer = EL.ice.duration;
      e.chillSlow = Math.min(0.6, pl.skillVal('ice_rounds') || EL.ice.slow);
    }

    if (b.acid > 0) {
      e.acidTimer = EL.acid.duration;
      e.acidDps = b.dmg * (pl.skillVal('acid_rounds') || EL.acid.dpsMult);
    }

    if (b.explosive) {
      this.spawnExplosion(e.x, e.y, 76);
      const enemies = this.enemyPool.activeList;
      for (let i = enemies.length - 1; i >= 0; i--) {
        const other = enemies[i];
        if (!other._active || other === e) continue;
        const dx = other.x - e.x;
        const dy = other.y - e.y;
        if (dx * dx + dy * dy <= 95 * 95) {
          this.damageEnemy(other, b.dmg * 0.55, true);
        }
      }
    }

    if (b.lightning > 0) {
      const nextTarget = this.findNearestEnemy(e.x, e.y, e, 240);
      if (nextTarget) {
        nextTarget.zapTimer = 0.6;
        e.zapTimer = 0.6;
        this.spawnVfx((e.x + nextTarget.x) * 0.5, (e.y + nextTarget.y) * 0.5, 'proj_lightning', 54, 0.18);
        this.damageEnemy(nextTarget, b.dmg * 0.65, true);
      }
    }

    if (b.split) {
      b.split = false;
      const angles = [-0.55, 0, 0.55];
      for (let i = 0; i < angles.length; i++) {
        const ang = -Math.PI * 0.5 + angles[i];
        this.spawnPlayerBullet(
          e.x, e.y,
          Math.cos(ang) * 720, Math.sin(ang) * 720,
          b.dmg * 0.42, 'bullet_player', 14, 28, angles[i],
          { pierce: 0 }
        );
      }
    }
  }

  // Bölüm sonu hiper-geçiş: ekrandaki tüm kristaller oyuncuya hızla çekilir ve dokununca toplanır
  pullPickupsToPlayer(dt, speed) {
    const touchR = window.GAME_CONFIG.PICKUPS.TOUCH_RADIUS || 56;
    const px = this.player.x;
    const py = this.player.y;
    this.pickupPool.updateAll(dt, (p) => {
      p.magnetized = true;
      const dx = px - p.x;
      const dy = py - p.y;
      const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      if (dist <= touchR) {
        this.applyPickup(p);
        return false;
      }
      const step = Math.min(dist, speed * dt);
      p.x += (dx / dist) * step;
      p.y += (dy / dist) * step;
      return true;
    });
  }

  // Hiper-geçiş bitmeden yetişemeyen kalan kristallerin hepsini anında topla
  collectAllPickups() {
    this.pickupPool.updateAll(0, (p) => {
      p.magnetized = true;
      this.applyPickup(p);
      return false;
    });
  }

  applyPickup(p) {
    let xpVal = p.xpVal || window.GAME_CONFIG.XP.GEM_VALUE;
    if (this.buffs && this.buffs.magnet20 > 0) {
      // Süper Mıknatıs aktifken elle toplamayla birleşik toplam +%20 XP bonusu (30 değil, toplam 20%)
      xpVal = Math.round(xpVal * 1.20);
    } else if (!p.magnetized) {
      // Oyuncu kristali en alta düşmeden kendisi havada toplarsa +%10 XP bonusu!
      xpVal = Math.round(xpVal * 1.10);
    } else if (this.xpHintShownForStage !== this.waveDirector.stage) {
      // Her bölümde 1 kez otomatik mıknatısla toplanınca seviye altında 5 sn yanıp sönen ipucu göster
      this.xpHintShownForStage = this.waveDirector.stage;
      this.xpHintTimer = 5.0;
    }
    if (window.AudioManager) {
      window.AudioManager.playXp(this.xp / Math.max(1, this.xpToNext));
    }
    this.addXp(xpVal);
  }

  update(dt) {
    // Bölüm Geçişi: 1) Ortaya gel -> 2) Kalın lazer iziyle aşırı hızlı tepeye uç & kararma -> 3) BÖLÜM X / Prestij -> 4) Açılma
    if (this.stageTransition && this.state === 'PLAYING') {
      const tr = this.stageTransition;
      tr.timer += dt;
      if (tr.phase === 'warp_center') {
        const t = Math.min(1, tr.timer / 0.52);
        const ease = 1 - Math.pow(1 - t, 3);
        const targetX = this.W * 0.5;
        const targetY = this.H * 0.74;
        this.player.x = tr.startX + (targetX - tr.startX) * ease;
        this.player.y = tr.startY + (targetY - tr.startY) * ease;
        this.pullPickupsToPlayer(dt, 1500);
        if (t >= 1) {
          tr.phase = 'warp_boost';
          tr.timer = 0;
          tr.boostStartY = this.player.y;
          this.addScreenShake(7, 0.45);
        }
      } else if (tr.phase === 'warp_boost') {
        this.player.x = this.W * 0.5;
        this.player.y -= 2300 * dt;
        tr.alpha = Math.min(1, tr.timer / 0.62);
        this.pullPickupsToPlayer(dt, 2600);
        if (tr.timer >= 0.68) {
          this.collectAllPickups();
          tr.alpha = 1;
          tr.timer = 0;
          this.waveDirector.stage = tr.nextStage;
          this.waveDirector.stageTime = 0;
          this.waveDirector.waveIndex = 0;
          this.waveDirector.bossSpawned = false;
          this.waveDirector.bossActive = null;
          this.player.x = window.GAME_CONFIG.PLAYER.START_X;
          this.player.y = window.GAME_CONFIG.PLAYER.START_Y;
          this.applyStageEnvironment(tr.nextStage);
          if (tr.isPrestige) {
            tr.phase = 'prestige';
            this.state = 'PRESTIGE';
            return;
          }
          tr.phase = 'hold';
          // Doğal mola: ekran kararmışken geçiş reklamı (kurallar Ads.showInterstitial içinde); kapanana kadar bekle
          if (window.Ads) {
            tr.adWait = true;
            window.Ads.showInterstitial().catch(() => {}).then(() => { tr.adWait = false; tr.timer = Math.min(tr.timer, 0.6); });
          }
        }
      } else if (tr.phase === 'hold') {
        tr.alpha = 1;
        if (!tr.adWait && tr.timer >= 1.35) {
          tr.phase = 'in';
          tr.timer = 0;
        }
      } else if (tr.phase === 'in') {
        tr.alpha = Math.max(0, 1 - tr.timer / 0.65);
        if (tr.timer >= 0.65) {
          this.stageTransition = null;
        }
      }
    }

    // Oyun durduğunda (LEVELUP skill seçim ekranı, PRESTIGE, PAUSED, GAMEOVER) arka akan plan ve müzik tamamen durur
    if (window.AudioManager) window.AudioManager.setMusicActive(this.state === 'PLAYING');
    if (this.state !== 'PLAYING') return;

    if (this.bossPhaseNotice && this.bossPhaseNotice.timer > 0) {
      this.bossPhaseNotice.timer -= dt;
    }
    if (this.xpHintTimer > 0) {
      this.xpHintTimer = Math.max(0, this.xpHintTimer - dt);
    }

    this.updateRightOffers(dt);
    if (this.pendingBossHpCut && this.waveDirector && this.waveDirector.bossActive) {
      const b = this.waveDirector.bossActive;
      b.hp = Math.max(1, Math.round(b.hp * (1 - this.pendingBossHpCut)));
      this.pendingBossHpCut = 0;
    }

    if (window.AudioManager) {
      window.AudioManager.updateMusic(dt, this.waveDirector.stage, Boolean(this.waveDirector.bossActive));
    }

    this.groundScrollY += 92 * dt;

    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      s.y += s.speed * dt;
      s.twinklePhase += dt * 3.5;
      if (s.y > this.H + 5) {
        s.y = -5;
        s.x = Math.random() * this.W;
      }
    }

    for (let i = 0; i < this.nebulae.length; i++) {
      const nb = this.nebulae[i];
      nb.y += nb.speed * dt;
      if (nb.y - nb.r > this.H + 40) {
        nb.y = -nb.r - 40;
        nb.x = 80 + Math.random() * (this.W - 160);
      }
    }

    const st = window.StageThemes ? window.StageThemes.getStage(this.waveDirector.stage) : null;
    const leftFrames = (st && st.leftProps) || ['wall_left_radar', 'wall_left_reactor'];
    const rightFrames = (st && st.rightProps) || ['wall_right_tower', 'wall_right_coil'];
    this.wallPool.updateAll(dt, (w) => {
      w.y += w.speed * dt;
      if (w.y > this.H + 160) {
        this.wallStep++;
        w.y = -150;
        if (w.side === 'left') {
          w.frame = leftFrames[this.wallStep % leftFrames.length];
          w.flipX = false;
        } else {
          w.frame = rightFrames[this.wallStep % rightFrames.length];
          w.flipX = w.frame.indexOf('env2_') === 0;
        }
      }
      return true;
    });

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.shakeTime === 0) this.shakeIntensity = 0;
    }

    this.player.update(dt);
    this.waveDirector.update(dt);

    const enemies = this.enemyPool.activeList;

    this.playerBulletPool.updateAll(dt, (b) => {
      b.age += dt;
      if (b.spinSpeed !== 0) b.rot += b.spinSpeed * dt;
      if (b.growRate > 0) b.w += b.growRate * dt;

      if (b.boomerang) {
        b.vy += 980 * dt;
        const dx = this.player.x - b.x;
        b.vx += dx * 3.5 * dt;
        if (b.age > 0.6 && Math.hypot(this.player.x - b.x, this.player.y - b.y) < 38) {
          return false;
        }
      }

      if (b.homing > 0) {
        const target = this.findNearestEnemy(b.x, b.y, b.lastHitEnemy, 420);
        if (target) {
          const spd = Math.hypot(b.vx, b.vy) || 700;
          const desiredAng = Math.atan2(target.y - b.y, target.x - b.x);
          const curAng = Math.atan2(b.vy, b.vx);
          let diff = desiredAng - curAng;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const newAng = curAng + Math.max(-b.homing * dt, Math.min(b.homing * dt, diff));
          b.vx = Math.cos(newAng) * spd;
          b.vy = Math.sin(newAng) * spd;
          if (b.spinSpeed === 0) b.rot = newAng + Math.PI * 0.5;
        }
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.wallBounces > 0) {
        if (b.x < 18 && b.vx < 0) {
          b.x = 18;
          b.vx = -b.vx;
          b.rot = -b.rot;
          b.wallBounces--;
        } else if (b.x > this.W - 18 && b.vx > 0) {
          b.x = this.W - 18;
          b.vx = -b.vx;
          b.rot = -b.rot;
          b.wallBounces--;
        } else if (b.y > this.H - 18 && b.vy > 0) {
          // Geri dönüp aşağı inen mermi alt kenardan da seker (sekme sınırından düşer)
          b.y = this.H - 18;
          b.vy = -b.vy;
          b.rot = Math.PI - b.rot;
          b.wallBounces--;
        }
      }

      if (b.y < -60 || b.y > this.H + 80 || b.x < -60 || b.x > this.W + 60) return false;

      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (!e._active || e === b.lastHitEnemy) continue;
        const dx = b.x - e.x;
        const dy = b.y - e.y;
        const hitR = e.radius + Math.max(12 * window.GAME_CONFIG.ENTITY_SCALE, b.w * 0.35);
        if (dx * dx + dy * dy <= hitR * hitR) {
          this.spawnVfx(b.x, b.y, 'spark_small', 40, 0.14);
          this.onBulletHitEnemy(b, e);
          this.damageEnemy(e, b.dmg);

          if (b.ricochets > 0) {
            const nextE = this.findNearestEnemy(e.x, e.y, e, 260);
            if (nextE) {
              b.ricochets--;
              b.lastHitEnemy = e;
              const spd = Math.hypot(b.vx, b.vy) || 820;
              const ang = Math.atan2(nextE.y - b.y, nextE.x - b.x);
              b.vx = Math.cos(ang) * spd;
              b.vy = Math.sin(ang) * spd;
              if (b.spinSpeed === 0) b.rot = ang + Math.PI * 0.5;
              return true;
            }
          }

          if (b.pierce > 0) {
            b.pierce--;
            b.lastHitEnemy = e;
            return true;
          }

          return false;
        }
      }
      return true;
    });

    const orbitals = this.player.getOrbitalPositions();

    this.enemyPool.updateAll(dt, (e) => {
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 6.5);

      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        this.damageEnemy(e, e.burnDps * dt, true);
        if (!e._active) return false;
      }
      if (e.acidTimer > 0 && e.acidDps > 0) {
        this.damageEnemy(e, e.acidDps * dt, true);
        if (!e._active) return false;
      }

      const moveDt = e.chillTimer > 0 ? dt * (1 - (e.chillSlow || window.GAME_CONFIG.ELEMENTS.ice.slow)) : dt;
      if (e.chillTimer > 0) e.chillTimer -= dt;
      if (e.acidTimer > 0) e.acidTimer -= dt;
      if (e.zapTimer > 0) e.zapTimer -= dt;
      this.updateElementFx(e, dt);
      if (e.critTextCd > 0) e.critTextCd -= dt;

      if (!e.isBoss) {
        window.Formations.updateEnemyPath(e, moveDt, this.player);
        e.fireTimer -= moveDt;
        if (e.fireTimer <= 0) {
          e.fireTimer = e.fireRate;
          this.waveDirector.fireEnemyWeapon(e);
        }
      }

      for (let o = 0; o < orbitals.length; o++) {
        const ob = orbitals[o];
        const odx = e.x - ob.x;
        const ody = e.y - ob.y;
        const orSum = e.radius + ob.r;
        if (odx * odx + ody * ody <= orSum * orSum) {
          this.damageEnemy(e, ob.dmg * dt * 8, true);
          if (!e._active) return false;
        }
      }

      if (!this.player.dead) {
        const dx = e.x - this.player.x;
        const dy = e.y - this.player.y;
        const sumR = e.radius + this.player.cfg.HITBOX_RADIUS;
        if (dx * dx + dy * dy <= sumR * sumR) {
          this.player.takeDamage(e.damage);
          if (!e.isBoss) {
            this.damageEnemy(e, e.hp + 999999, true);
            return false;
          }
        }
      }

      return e.y < this.H + 120;
    });

    this.enemyBulletPool.updateAll(dt, (b) => {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y > this.H + 40 || b.y < -40 || b.x < -40 || b.x > this.W + 40) return false;

      for (let o = 0; o < orbitals.length; o++) {
        const ob = orbitals[o];
        if (!ob.blocksBullets) continue;
        const odx = b.x - ob.x;
        const ody = b.y - ob.y;
        if (odx * odx + ody * ody <= (ob.r + 5) * (ob.r + 5)) {
          this.spawnVfx(b.x, b.y, 'spark_small', 28, 0.12);
          return false;
        }
      }

      if (!this.player.dead) {
        const dx = b.x - this.player.x;
        const dy = b.y - this.player.y;
        const r = this.player.shieldTimer > 0 ? 48 * window.GAME_CONFIG.ENTITY_SCALE : (this.player.cfg.HITBOX_RADIUS + 4);
        if (dx * dx + dy * dy <= r * r) {
          this.player.takeDamage(b.dmg);
          return false;
        }
      }
      return true;
    });

    // XP Elmasları: En alta ulaştığında yok olmaz, mıknatısla oyuncuya çekilir ve otomatik yapışır!
    const touchR = window.GAME_CONFIG.PICKUPS.TOUCH_RADIUS || 56;
    // Mıknatıs: kristalin alt kenarı ekranın en alt görünen kenarına değdiği an (erken çekip +%10 bonusu kaçırmasın)
    const bottomMagnetY = this.H - (34 * window.GAME_CONFIG.ENTITY_SCALE) * 0.5;

    this.pickupPool.updateAll(dt, (p) => {
      p.age += dt;

      if (!p.magnetized) {
        if (this.buffs && this.buffs.magnet20 > 0) {
          p.magnetized = true;
        } else {
          p.y += p.vy * dt;
          if (p.y >= bottomMagnetY) {
            p.magnetized = true;
          }
        }
      }

      if (!this.player.dead) {
        const dx = this.player.x - p.x;
        const dy = this.player.y - p.y;
        const distSq = dx * dx + dy * dy;

        if (p.magnetized) {
          const dist = Math.max(1, Math.sqrt(distSq));
          const pullSpeed = 780;
          p.x += (dx / dist) * pullSpeed * dt;
          p.y += (dy / dist) * pullSpeed * dt;
        }

        if (distSq <= touchR * touchR) {
          this.applyPickup(p);
          return false;
        }
      } else {
        return false;
      }

      return true;
    });

    this.vfxPool.updateAll(dt, (v) => {
      v.age += dt;
      if (v.age >= v.duration) return false;
      if (v.type === 'explosion') {
        const prog = v.age / v.duration;
        if (prog < 0.22) v.frame = 'exp_1';
        else if (prog < 0.50) v.frame = 'exp_2';
        else if (prog < 0.78) v.frame = 'exp_3';
        else v.frame = 'exp_4';
      }
      return true;
    });

    this.floatTextPool.updateAll(dt, (ft) => {
      ft.age += dt;
      ft.y -= 48 * dt;
      return ft.age < ft.duration;
    });
  }

  draw() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1) Aktif Bölümün (1..15) Gökyüzü veya Zemin Gradyanı
    const st = window.StageThemes ? window.StageThemes.getStage(this.waveDirector.stage) : null;
    const topC = (st && st.skyTop) || [6, 16, 32];
    const midC = (st && st.skyMid) || [11, 28, 54];
    const botC = (st && st.skyBot) || [5, 13, 26];

    const grad = ctx.createLinearGradient(0, 0, 0, this.H);
    grad.addColorStop(0,   `rgb(${topC[0]},${topC[1]},${topC[2]})`);
    grad.addColorStop(0.5, `rgb(${midC[0]},${midC[1]},${midC[2]})`);
    grad.addColorStop(1,   `rgb(${botC[0]},${botC[1]},${botC[2]})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.W, this.H);

    // Sadece aktif oynanışta ekran sarsıntısı uygula
    if (this.state === 'PLAYING' && this.shakeTime > 0 && this.shakeIntensity > 0) {
      const sx = (Math.random() - 0.5) * this.shakeIntensity * 2;
      const sy = (Math.random() - 0.5) * this.shakeIntensity * 2;
      ctx.translate(sx, sy);
    }

    // 2) Bölümün Zeminli/Zeminsiz Özel Dokusu (Hurda Güverte, Fabrika Boruları, Karlı Vadi, Lav Nehri, Karadelik vb.)
    if (window.StageThemes) {
      window.StageThemes.drawStageBackdrop(ctx, this.W, this.H, this.waveDirector.stage, this.groundScrollY);
    }

    // 3) Zeminsiz / Nebula Bölümlerde Atmosferik Nebula Bulutları
    if (st && st.nebula) {
      for (let i = 0; i < this.nebulae.length; i++) {
        const nb = this.nebulae[i];
        const nGrad = ctx.createRadialGradient(nb.x, nb.y, 10, nb.x, nb.y, nb.r);
        nGrad.addColorStop(0, st.nebula);
        nGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = nGrad;
        ctx.beginPath();
        ctx.arc(nb.x, nb.y, nb.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4) Bölüme Uygun Atmosfer Parçacıkları (Yıldızlar, Kar Taneleri, Kıvılcımlar, Kristal/Spor Parıltıları)
    const pType = (st && st.particleType) || 'stars';
    const starCols = (st && st.starColors) || ['#ffffff', '#9be8ff', '#ffe066'];
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      if (pType === 'snow') {
        ctx.fillStyle = '#e8faff';
      } else if (pType === 'sparks') {
        ctx.fillStyle = (i % 2 === 0) ? '#ff942e' : '#ffe066';
      } else if (pType === 'spores') {
        ctx.fillStyle = (i % 2 === 0) ? '#9dff2e' : '#d580ff';
      } else if (pType === 'crystals') {
        ctx.fillStyle = (i % 2 === 0) ? '#26ffc9' : '#70f8ff';
      } else {
        ctx.fillStyle = starCols[s.colorIdx % starCols.length];
      }
      ctx.globalAlpha = Math.max(0.2, Math.min(0.95, s.alpha + Math.sin(s.twinklePhase) * 0.18));
      ctx.beginPath();
      ctx.arc(s.x, s.y, pType === 'snow' ? s.r * 1.25 : s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 5) Bölümün Özel Sol ve Sağ Kenar Çevre Nesneleri
    const walls = this.wallPool.activeList;
    for (let i = 0; i < walls.length; i++) {
      const w = walls[i];
      window.Atlas.draw(ctx, w.frame, w.x, w.y, w.w, w.h, w.flipX ? { scaleX: -1 } : null);
    }

    // 6) XP Kristalleri
    const pickups = this.pickupPool.activeList;
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      const gs = 34 * window.GAME_CONFIG.ENTITY_SCALE;
      window.Atlas.draw(ctx, p.type, p.x, p.y, gs, gs);
    }

    // 7) Oyuncu Mermileri
    const pBullets = this.playerBulletPool.activeList;
    for (let i = 0; i < pBullets.length; i++) {
      const b = pBullets[i];
      window.Atlas.draw(ctx, b.frame, b.x, b.y, b.w, b.h, { rotation: b.rot });
    }

    // 8) Düşman Gemileri ve Dev Bosslar (16+ bölümlerde renk tonu da karıştırılır)
    const enemies = this.enemyPool.activeList;
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      window.Atlas.draw(ctx, e.type, e.x, e.y, e.w, e.h, this.getElementDrawOpts(e, {
        rotation: e.rotation,
        filter: e.colorFilter || ''
      }));
    }

    // 9) Oyuncu Uçağı, Lazerler, Yörüngeler ve Wingman'ler
    this.player.draw(ctx);

    // 10) Düşman Mermileri
    const eBullets = this.enemyBulletPool.activeList;
    for (let i = 0; i < eBullets.length; i++) {
      const b = eBullets[i];
      window.Atlas.draw(ctx, b.frame, b.x, b.y, b.w, b.h, { rotation: b.rot });
    }

    // 11) VFX ve Patlamalar
    const vfxs = this.vfxPool.activeList;
    for (let i = 0; i < vfxs.length; i++) {
      const v = vfxs[i];
      const prog = v.age / v.duration;
      const scale = v.type === 'explosion' ? (0.75 + prog * 0.55) : (1.1 - prog * 0.4);
      const alpha = prog > 0.7 ? (1 - (prog - 0.7) / 0.3) : 1;
      window.Atlas.draw(ctx, v.frame, v.x, v.y, v.size * scale, v.size * scale, {
        rotation: v.rot,
        alpha
      });
    }

    // 12) Uçuşan Yazılar
    const fTexts = this.floatTextPool.activeList;
    for (let i = 0; i < fTexts.length; i++) {
      const ft = fTexts[i];
      const alpha = Math.max(0, 1 - ft.age / ft.duration);
      ctx.save();
      ctx.globalAlpha = alpha;
      this.ui.drawTextOutlined(ctx, ft.text, ft.x, ft.y, ft.size, ft.color, 'center', 4);
      ctx.restore();
    }

    // 13) HUD ve Seviye Atlama Ekranı
    this.ui.draw(ctx);

    ctx.restore();
  }

  loop(timestamp) {
    if (!this.lastTimestamp) this.lastTimestamp = timestamp;
    const dt = Math.min(0.05, Math.max(0.001, (timestamp - this.lastTimestamp) / 1000));
    this.lastTimestamp = timestamp;

    this.update(dt);
    this.draw();

    requestAnimationFrame((ts) => this.loop(ts));
  }
};

const bootPopeye1929 = () => {
  if (!window.gameInstance) {
    window.gameInstance = new window.PopeyeShmupGame();
  }
};

// Android Geri Tuşu Yönetimi (MainActivity.java -> window.geriTus())
window._lastBackPress = 0;
window.geriTus = () => {
  const g = window.gameInstance;
  if (!g) return 'cik';
  if (g.state === 'PLAYING') {
    g.togglePause();
    return 'dur';
  }
  if (g.state === 'PAUSED') {
    g.togglePause();
    return 'devam';
  }
  if (g.state === 'OFFER_MODAL') {
    g.declineActiveOffer();
    return 'devam';
  }
  if (g.state === 'START_PRESTIGE_CHOICE') {
    g.state = 'MENU';
    return 'menu';
  }
  if (g.state === 'LEVELUP' || g.state === 'PRESTIGE' || g.state === 'PRESTIGE_EXTRA' || g.state === 'BOSS_LOOT') {
    return 'bekle';
  }
  if (g.state === 'GAMEOVER') {
    g.state = 'MENU';
    return 'menu';
  }
  const now = Date.now();
  if (now - window._lastBackPress < 2000) {
    return 'cik';
  }
  window._lastBackPress = now;
  g.addFloatText(
    window.I18N && window.I18N.lang === 'EN' ? 'PRESS BACK AGAIN TO EXIT' : 'ÇIKMAK İÇİN TEKRAR GERİ BASIN',
    g.W * 0.5,
    g.H - 110,
    '#ffe047',
    15
  );
  return 'uyari';
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootPopeye1929);
} else {
  bootPopeye1929();
}
