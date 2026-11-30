// Oyuncu Uçağı, Göreceli Dokunmatik Sürükleme (Relative Touch Drag), Silah Merdiveni, Wingman ve 50 Archero Yetenek Motoru
window.PlayerController = class PlayerController {
  constructor(game) {
    this.game = game;
    this.cfg = window.GAME_CONFIG.PLAYER;
    this.reset();
    this.initInput();
  }

  reset() {
    this.x = this.cfg.START_X;
    this.y = this.cfg.START_Y;
    this.prevX = this.x;
    this.prevY = this.y;
    this.vx = 0;
    this.vy = 0;
    this.hp = this.cfg.MAX_HP;
    this.maxHp = this.cfg.MAX_HP;
    this.prestigeCount = 0;
    this.prestigeHpMult = 1;
    this.prestigeDmgMult = 1;
    this.elemShotIdx = 0;
    this.weaponLevel = 1; // Silah merdiveni (1..8)
    this.powerBonus = 0;  // Hasar çarpanı bonusu
    this.rateLvl = 0;     // 4X konservesi atış hızı kademesi
    this.bonusFireRate = 0; // Yeteneklerden gelen atış hızı bonusu
    this.wingBonus = 0;   // Yardımcı uçak hasar bonusu
    this.critChance = 0.05;
    this.critMult = 2.0;

    // 50 Çeşit Archero Yetenek Haritası (skillId -> seviye)
    this.skills = {};

    // Özel Silah Zamanlayıcıları
    this.fireTimer = 0;
    this.burstQueue = 0;
    this.burstTimer = 0;
    this.laserTickTimer = 0;
    this.missileTimer = 1.2;
    this.sawTimer = 1.5;
    this.anchorTimer = 1.8;
    this.waveTimer = 1.6;
    this.novaTimer = 2.2;
    this.barrageTimer = 3.2;
    this.turretTimer = 0.4;
    this.nukeTimer = 1.7;
    this.stormTimer = 1.9;
    this.autoShieldTimer = 10.0;
    this.orbitAngle = 0;

    this.invulnTimer = 0;
    this.shieldTimer = 0;
    this.shieldAngle = 0;
    this.thrusterPulse = 0;
    this.hitFlash = 0;
    this.dead = false;

    // Göreceli Dokunmatik (Relative Drag) Durumu
    this.dragging = false;
    this.pointerId = null;
    this.dragStartScreenX = 0;
    this.dragStartScreenY = 0;
    this.shipStartDragX = this.x;
    this.shipStartDragY = this.y;

    // Klavye Durumu
    this.keys = { left: false, right: false, up: false, down: false };

    // Yardımcı Uçaklar (Wingman / Companion) ve Geçici Reklam Destek Filosu
    this.wingmen = [];
    this.wingmanFireTimer = 0;
    this.tempWingmen = [];
    this.tempWingFireTimer = 0;
  }

  hasSkill(id) {
    return (this.skills && this.skills[id]) || 0;
  }

  activateTempWingmen() {
    this.tempWingmen = [
      { ox: -86, oy: 34, x: this.x - 86, y: this.y + 34, vx: 0, bobPhase: 0.7 },
      { ox:  86, oy: 34, x: this.x + 86, y: this.y + 34, vx: 0, bobPhase: 2.3 }
    ];
    this.tempWingFireTimer = 0.1;
  }

  // Her 10 Boss'ta Bir (11, 21, 31...) Prestij: Düşman çarpanına göre (veya reklamla +1x) Can & Saldırı + Yetenekler Sıfırlanır
  applyPrestige(targetMult) {
    this.prestigeCount = (this.prestigeCount || 0) + 1;
    const m = Math.max(2, Number(targetMult) || 4);
    this.prestigeHpMult = m;
    this.prestigeDmgMult = m;

    this.skills = {};
    this.weaponLevel = 1;
    this.powerBonus = 0;
    this.rateLvl = 0;
    this.bonusFireRate = 0;
    this.wingBonus = 0;
    this.wingmen = [];
    this.critChance = 0.05;
    this.critMult = 2.0;

    this.maxHp = Math.round(this.cfg.MAX_HP * this.prestigeHpMult);
    this.hp = this.maxHp;
    this.invulnTimer = 2.0;
    this.shieldTimer = 4.0;
  }

  initInput() {
    const canvas = this.game.canvas;

    const toVirtualCoords = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = window.GAME_CONFIG.WIDTH / Math.max(1, rect.width);
      const scaleY = window.GAME_CONFIG.HEIGHT / Math.max(1, rect.height);
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (window.AudioManager) window.AudioManager.init();
      const pt = toVirtualCoords(e.clientX, e.clientY);
      if (this.game.ui && this.game.ui.handlePointerDown(pt.x, pt.y)) {
        return;
      }
      if (this.game.state === 'MENU') {
        if (this.game.requestNewRun) this.game.requestNewRun(false);
        else this.game.startGame();
        return;
      }
      if (this.game.state !== 'PLAYING') return;

      this.dragging = true;
      this.pointerId = e.pointerId;
      this.dragStartScreenX = pt.x;
      this.dragStartScreenY = pt.y;
      this.shipStartDragX = this.x;
      this.shipStartDragY = this.y;
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.dragging || (this.pointerId !== null && e.pointerId !== this.pointerId)) return;
      if (this.game.state !== 'PLAYING' || this.dead) return;

      const pt = toVirtualCoords(e.clientX, e.clientY);
      const dx = (pt.x - this.dragStartScreenX) * this.cfg.DRAG_SENSITIVITY;
      const dy = (pt.y - this.dragStartScreenY) * this.cfg.DRAG_SENSITIVITY;

      this.x = this.clampX(this.shipStartDragX + dx);
      this.y = this.clampY(this.shipStartDragY + dy);

      if (this.x === 38 || this.x === window.GAME_CONFIG.WIDTH - 38) {
        this.dragStartScreenX = pt.x;
        this.shipStartDragX = this.x;
      }
      if (this.y === 110 || this.y === window.GAME_CONFIG.HEIGHT - 55) {
        this.dragStartScreenY = pt.y;
        this.shipStartDragY = this.y;
      }
    });

    const endDrag = (e) => {
      if (this.pointerId !== null && e.pointerId !== undefined && e.pointerId !== this.pointerId) return;
      this.dragging = false;
      this.pointerId = null;
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    window.addEventListener('keydown', (e) => {
      // Seviye atlama ekranında 1, 2, 3 tuşlarıyla hızlı yetenek seçimi
      if (this.game.state === 'LEVELUP') {
        if (e.key === '1') this.game.selectLevelUpSkill(0);
        else if (e.key === '2') this.game.selectLevelUpSkill(1);
        else if (e.key === '3') this.game.selectLevelUpSkill(2);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.keys.right = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.keys.up = true;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.keys.down = true;
      // Deneme Kısayolları: P = Sonraki Bölüm, O = Önceki Bölüm, L = O Bölümün Boss'u Gelsin
      if (e.key === 'p' || e.key === 'P') {
        if (this.game.debugStepStage) this.game.debugStepStage(1);
        return;
      }
      if (e.key === 'o' || e.key === 'O') {
        if (this.game.debugStepStage) this.game.debugStepStage(-1);
        return;
      }
      if (e.key === 'l' || e.key === 'L') {
        if (this.game.debugSpawnCurrentBoss) this.game.debugSpawnCurrentBoss();
        return;
      }
      if (e.key === 'Escape') {
        if (this.game.state === 'PLAYING' || this.game.state === 'PAUSED') {
          this.game.togglePause();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.keys.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.keys.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.keys.down = false;
    });
  }

  clampX(x) {
    return Math.max(38, Math.min(window.GAME_CONFIG.WIDTH - 38, x));
  }

  clampY(y) {
    return Math.max(110, Math.min(window.GAME_CONFIG.HEIGHT - 55, y));
  }

  addWingmen() {
    const wCfg = window.GAME_CONFIG.WINGMAN;
    if (this.wingmen.length >= wCfg.MAX_COUNT) {
      return false;
    }
    const slotIdx = this.wingmen.length;
    const offset = wCfg.OFFSETS[slotIdx];
    this.wingmen.push({
      slotIdx,
      x: this.x + offset.x,
      y: this.y + offset.y,
      vx: 0,
      bobPhase: slotIdx * 1.4
    });
    return true;
  }

  applyWeaponCan(kind) {
    const cfg = window.GAME_CONFIG;
    const maxLevel = cfg.WEAPON_LADDER.length - 1;
    let changed = false;
    const stepUp = () => { if (this.weaponLevel < maxLevel) { this.weaponLevel++; changed = true; } };
    const rateUp = () => { if (this.rateLvl < cfg.FIRE_RATE_MAX) { this.rateLvl++; changed = true; } };
    const dmgUp = () => { this.powerBonus += cfg.DAMAGE_STEP; changed = true; };

    if (kind === '2x') stepUp();
    else if (kind === '3x') { stepUp(); if (this.powerBonus < cfg.DAMAGE_STEP * 4) dmgUp(); }
    else if (kind === '4x') rateUp();
    else if (kind === '6x') { stepUp(); rateUp(); if (this.powerBonus < cfg.DAMAGE_STEP * 4) dmgUp(); }

    if (changed) return 'up';
    if (this.wingmen.length > 0) { this.wingBonus += cfg.WINGMAN_BOOST; return 'wing'; }
    return 'score';
  }

  getTotalDamageMult() {
    let mult = 1 + this.powerBonus;
    if (this.hasSkill('giant_bullets') > 0) mult += this.hasSkill('giant_bullets') * 0.12;
    if (this.hasSkill('acid_rounds') > 0) mult += this.hasSkill('acid_rounds') * 0.15;
    if (this.hasSkill('berserker_rage') > 0) {
      const missingRatio = Math.max(0, 1 - this.hp / Math.max(1, this.maxHp));
      mult += missingRatio * 0.32 * this.hasSkill('berserker_rage');
    }
    const adDmgMult = (this.game.buffs && this.game.buffs.dmg2x > 0) ? 2 : 1;
    return mult * (this.prestigeDmgMult || 1) * adDmgMult;
  }

  getTotalFireRateMult() {
    let mult = 1 + this.rateLvl * window.GAME_CONFIG.FIRE_RATE_STEP + this.bonusFireRate;
    if (this.hasSkill('berserker_rage') > 0) {
      const missingRatio = Math.max(0, 1 - this.hp / Math.max(1, this.maxHp));
      mult += missingRatio * 0.32 * this.hasSkill('berserker_rage');
    }
    if (this.game.buffs && this.game.buffs.hyperFire > 0) mult *= 2;
    return mult;
  }

  // Birden fazla element mermisi alındıysa (buz + ateş + asit) her atışta sırayla dönüşümlü gider (buz -> ateş -> buz -> ateş)
  getMainProjectileFrame(thick) {
    const elems = [];
    if (this.hasSkill('ice_rounds') > 0) elems.push('proj_ice');
    if (this.hasSkill('fire_rounds') > 0) elems.push('proj_fireball');
    if (this.hasSkill('acid_rounds') > 0) elems.push('proj_acid');
    if (elems.length > 0) {
      return elems[this.elemShotIdx % elems.length];
    }
    return thick ? 'bullet_super' : 'bullet_player';
  }

  buildBulletOpts(extra = null) {
    return {
      pierce: (extra && extra.pierce !== undefined) ? extra.pierce : (this.hasSkill('piercing_shot') ? 2 : 0),
      wallBounces: (extra && extra.wallBounces !== undefined) ? extra.wallBounces : (this.hasSkill('bouncy_walls') ? 2 : 0),
      ricochets: (extra && extra.ricochets !== undefined) ? extra.ricochets : (this.hasSkill('ricochet_shot') ? 2 : 0),
      homing: (extra && extra.homing !== undefined) ? extra.homing : (this.hasSkill('homing_bullets') ? 3.2 : 0),
      split: (extra && extra.split !== undefined) ? extra.split : (this.hasSkill('split_shrapnel') > 0),
      explosive: (extra && extra.explosive !== undefined) ? extra.explosive : (this.hasSkill('explosive_shots') > 0),
      knockback: this.hasSkill('knockback_impact'),
      burn: this.hasSkill('fire_rounds'),
      chill: this.hasSkill('ice_rounds'),
      lightning: this.hasSkill('chain_lightning'),
      boomerang: Boolean(extra && extra.boomerang),
      spinSpeed: (extra && extra.spinSpeed) || 0,
      growRate: (extra && extra.growRate) || 0
    };
  }

  update(dt) {
    if (this.dead) return;
    if (this.game.isWarpCutscene && this.game.isWarpCutscene()) {
      this.thrusterPulse += dt * 36;
      this.dragging = false;
      this.vx = 0;
      return;
    }

    this.thrusterPulse += dt * 24;
    this.orbitAngle += dt * 3.8;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.shieldTimer > 0) {
      this.shieldTimer -= dt;
      this.shieldAngle += dt * 3.2;
    }
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt * 5);

    // Otomatik Gövde Onarımı (hull_regen: saniyede +3 HP)
    const regenLvl = this.hasSkill('hull_regen');
    if (regenLvl > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + regenLvl * 3.0 * dt);
    }

    // Periyodik Otomatik Enerji Kalkanı (periodic_shield)
    const autoShLvl = this.hasSkill('periodic_shield');
    if (autoShLvl > 0) {
      this.autoShieldTimer -= dt;
      if (this.autoShieldTimer <= 0) {
        this.autoShieldTimer = Math.max(6.5, 11.5 - autoShLvl * 1.1);
        this.shieldTimer = Math.max(this.shieldTimer, 3.5);
      }
    }

    // Klavye hareketi
    let kx = 0;
    let ky = 0;
    if (this.keys.left) kx -= 1;
    if (this.keys.right) kx += 1;
    if (this.keys.up) ky -= 1;
    if (this.keys.down) ky += 1;
    if (kx !== 0 || ky !== 0) {
      const len = Math.hypot(kx, ky);
      this.x = this.clampX(this.x + (kx / len) * this.cfg.KEYBOARD_SPEED * dt);
      this.y = this.clampY(this.y + (ky / len) * this.cfg.KEYBOARD_SPEED * dt);
    }

    const rawVx = (this.x - this.prevX) / Math.max(0.001, dt);
    this.vx = this.vx * 0.72 + rawVx * 0.28;
    this.prevX = this.x;
    this.prevY = this.y;

    const rateMult = this.getTotalFireRateMult();

    // Ana Silah Otomatik Ateş
    this.fireTimer -= dt;
    if (this.fireTimer <= 0) {
      this.fireTimer = this.cfg.FIRE_INTERVAL / rateMult;
      this.fireMainWeapon();
      const burstLvl = this.hasSkill('multishot_burst');
      if (burstLvl > 0) {
        this.burstQueue = Math.min(2, burstLvl);
        this.burstTimer = 0.055;
      }
    }

    // Multishot Seri İkinci/Üçüncü Dalga
    if (this.burstQueue > 0) {
      this.burstTimer -= dt;
      if (this.burstTimer <= 0) {
        this.burstQueue--;
        this.burstTimer = 0.055;
        this.fireMainWeapon();
      }
    }

    // Özel Archero Silahlarını Güncelle (Lazer, Füze, Testere, Çapa, Yıldırım vb.)
    this.updateSpecialWeapons(dt, rateMult);

    // Geçici Reklam Yardımcı Filosu (+2 Destek Jeti, 45 sn)
    if (this.tempWingmen.length > 0) {
      if (!this.game.buffs || this.game.buffs.tempWingmen <= 0) {
        this.tempWingmen = [];
      } else {
        const wCfg = window.GAME_CONFIG.WINGMAN;
        const lerpF = 1 - Math.exp(-wCfg.FOLLOW_LERP * dt);
        for (let i = 0; i < this.tempWingmen.length; i++) {
          const tw = this.tempWingmen[i];
          tw.bobPhase += dt * 4.5;
          const tx = Math.max(26, Math.min(window.GAME_CONFIG.WIDTH - 26, this.x + tw.ox));
          const ty = Math.min(window.GAME_CONFIG.HEIGHT - 30, this.y + tw.oy + Math.sin(tw.bobPhase) * 6);
          tw.vx = (tx - tw.x) * 8;
          tw.x += (tx - tw.x) * lerpF;
          tw.y += (ty - tw.y) * lerpF;
        }
        this.tempWingFireTimer -= dt;
        if (this.tempWingFireTimer <= 0) {
          this.tempWingFireTimer = wCfg.FIRE_INTERVAL / Math.max(1, rateMult * 0.85);
          const tdmg = wCfg.DAMAGE * 1.45 * this.getTotalDamageMult();
          for (let i = 0; i < this.tempWingmen.length; i++) {
            const tw = this.tempWingmen[i];
            this.game.spawnPlayerBullet(tw.x, tw.y - 22, 0, -900, tdmg, 'bullet_super', 22, 42, 0, this.buildBulletOpts());
          }
        }
      }
    }

    // Yardımcı Uçaklar (Wingman)
    if (this.wingmen.length > 0) {
      const wCfg = window.GAME_CONFIG.WINGMAN;
      const lerpFactor = 1 - Math.exp(-wCfg.FOLLOW_LERP * dt);

      for (let i = 0; i < this.wingmen.length; i++) {
        const wm = this.wingmen[i];
        const offset = wCfg.OFFSETS[wm.slotIdx];
        wm.bobPhase += dt * 4.2;
        const targetX = this.x + offset.x + Math.sin(wm.bobPhase) * 5;
        const targetY = this.y + offset.y + Math.cos(wm.bobPhase * 0.8) * 4;
        const oldX = wm.x;
        wm.x += (targetX - wm.x) * lerpFactor;
        wm.y += (targetY - wm.y) * lerpFactor;
        wm.vx = (wm.x - oldX) / Math.max(0.001, dt);
      }

      this.wingmanFireTimer -= dt;
      if (this.wingmanFireTimer <= 0) {
        this.wingmanFireTimer = wCfg.FIRE_INTERVAL / rateMult;
        const thick = this.weaponLevel >= window.GAME_CONFIG.WINGMAN_THICK_LEVEL;
        const bOpts = this.buildBulletOpts();
        for (let i = 0; i < this.wingmen.length; i++) {
          const wm = this.wingmen[i];
          this.game.spawnPlayerBullet(
            wm.x,
            wm.y - 20,
            0,
            -860,
            wCfg.DAMAGE * (thick ? 1.7 : 1) * (this.getTotalDamageMult() + this.wingBonus),
            thick ? 'bullet_super' : 'bullet_player',
            thick ? 28 : 18,
            thick ? 28 : 34,
            0,
            bOpts
          );
        }
      }
    }
  }

  fireMainWeapon() {
    const cfg = window.GAME_CONFIG;
    const lanes = cfg.WEAPON_LADDER[this.weaponLevel] || 'T';
    const baseY = this.y - 36;
    const n = lanes.length;
    const half = (n - 1) * 0.5;
    const gap = n <= 2 ? 14 : 15;

    const dmgMult = this.getTotalDamageMult();
    const sizeScale = 1 + this.hasSkill('giant_bullets') * 0.35;
    const spdScale = 1 + this.hasSkill('bullet_speed_up') * 0.40;
    const bOpts = this.buildBulletOpts();
    this.elemShotIdx = (this.elemShotIdx || 0) + 1;
    if (window.AudioManager) {
      window.AudioManager.playShoot(this.weaponLevel >= 3 || this.hasSkill('fire_rounds') > 0);
    }

    // 1) Ana Silah Merdiveni Şeritleri
    for (let i = 0; i < n; i++) {
      const thick = lanes[i] === 'K';
      const w = thick ? cfg.WEAPON_THICK : cfg.WEAPON_THIN;
      const rel = i - half;
      const rad = (rel * (n >= 5 ? 4 : 3) * Math.PI) / 180;
      const spd = w.speed * spdScale;
      const dmg = w.damage * dmgMult;
      const frame = this.getMainProjectileFrame(thick);

      this.game.spawnPlayerBullet(
        this.x + rel * gap,
        baseY - (Math.abs(rel) < 1 ? 4 : 0),
        Math.sin(rad) * spd,
        -Math.cos(rad) * spd,
        dmg,
        frame,
        w.w * sizeScale,
        w.h * sizeScale,
        rad,
        bOpts
      );
    }

    const baseSpd = cfg.WEAPON_THIN.speed * spdScale;
    const baseDmg = cfg.WEAPON_THIN.damage * dmgMult * 0.85;
    const baseFrame = this.getMainProjectileFrame(false);
    const bw = 20 * sizeScale;
    const bh = 42 * sizeScale;

    // 2) Çapraz Yaylım (diagonal_shot)
    const diagLvl = this.hasSkill('diagonal_shot');
    for (let d = 1; d <= diagLvl; d++) {
      const deg = 14 + d * 8;
      const rad = (deg * Math.PI) / 180;
      this.game.spawnPlayerBullet(this.x - 16, baseY, -Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, baseDmg, baseFrame, bw, bh, -rad, bOpts);
      this.game.spawnPlayerBullet(this.x + 16, baseY, Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, baseDmg, baseFrame, bw, bh, rad, bOpts);
    }

    // 3) Geniş Yelpaze Barajı (fan_spread)
    const fanLvl = this.hasSkill('fan_spread');
    for (let f = 1; f <= fanLvl; f++) {
      const deg = 18 + f * 9;
      const rad = (deg * Math.PI) / 180;
      this.game.spawnPlayerBullet(this.x - 20, baseY + 4, -Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, baseDmg, baseFrame, bw, bh, -rad, bOpts);
      this.game.spawnPlayerBullet(this.x + 20, baseY + 4, Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, baseDmg, baseFrame, bw, bh, rad, bOpts);
    }

    // 4) Yan Kanat Topları (side_shot)
    const sideLvl = this.hasSkill('side_shot');
    if (sideLvl > 0) {
      const rad = (62 * Math.PI) / 180;
      const sDmg = baseDmg * (0.8 + sideLvl * 0.25);
      this.game.spawnPlayerBullet(this.x - 28, this.y - 6, -Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, sDmg, baseFrame, bw, bh, -rad, bOpts);
      this.game.spawnPlayerBullet(this.x + 28, this.y - 6, Math.sin(rad) * baseSpd, -Math.cos(rad) * baseSpd, sDmg, baseFrame, bw, bh, rad, bOpts);
    }
  }

  updateSpecialWeapons(dt, rateMult) {
    const dmgMult = this.getTotalDamageMult();

    // 1) Sürekli Lazer Işını (laser_beam & twin_laser)
    const centerLaser = this.hasSkill('laser_beam');
    const twinLaser = this.hasSkill('twin_laser');
    const overLaser = this.hasSkill('laser_overcharge');
    if (centerLaser > 0 || twinLaser > 0) {
      this.laserTickTimer -= dt;
      if (this.laserTickTimer <= 0) {
        this.laserTickTimer = 0.085;
        const beamScale = 1 + overLaser * 0.45;
        const tickDmg = (9 + (centerLaser + twinLaser + overLaser) * 4.5) * dmgMult;
        const beams = [];
        if (centerLaser > 0) {
          beams.push({ x: this.x, halfW: (18 + centerLaser * 4) * beamScale });
        }
        if (twinLaser > 0) {
          const hw = (13 + twinLaser * 3) * beamScale;
          beams.push({ x: this.x - 32, halfW: hw });
          beams.push({ x: this.x + 32, halfW: hw });
        }
        const enemies = this.game.enemyPool.activeList;
        for (let i = enemies.length - 1; i >= 0; i--) {
          const e = enemies[i];
          if (!e._active || e.y > this.y) continue;
          for (let b = 0; b < beams.length; b++) {
            if (Math.abs(e.x - beams[b].x) <= e.radius + beams[b].halfW) {
              this.game.spawnVfx(beams[b].x, e.y + 12, 'spark_small', 32, 0.10);
              this.game.damageEnemy(e, tickDmg);
              break;
            }
          }
        }
      }
    }

    // 2) Güdümlü Füze Bataryası (homing_missiles: ikili güdümlü mikro füze)
    const misLvl = this.hasSkill('homing_missiles');
    if (misLvl > 0) {
      this.missileTimer -= dt * rateMult;
      if (this.missileTimer <= 0) {
        this.missileTimer = Math.max(0.55, 1.35 - misLvl * 0.15);
        const count = 2;
        for (let i = 0; i < count; i++) {
          const side = (i % 2 === 0) ? -1 : 1;
          const vx = side * (75 + i * 30);
          this.game.spawnPlayerBullet(
            this.x + side * 24, this.y - 10, vx, -520,
            34 * dmgMult * (1 + misLvl * 0.18),
            'proj_missile', 28, 46, 0,
            this.buildBulletOpts({ homing: 4.8, explosive: true, pierce: 0 })
          );
        }
      }
    }

    // 3) Döner Testere Disk (sawblade_disc — daha sık atış)
    const sawLvl = this.hasSkill('sawblade_disc');
    if (sawLvl > 0) {
      this.sawTimer -= dt * rateMult;
      if (this.sawTimer <= 0) {
        this.sawTimer = 0.82;
        this.game.spawnPlayerBullet(
          this.x, this.y - 34, 0, -560,
          28 * dmgMult * (1 + sawLvl * 0.2),
          'proj_sawblade', 46, 46, 0,
          this.buildBulletOpts({ pierce: 99, spinSpeed: 15, wallBounces: 2 + sawLvl })
        );
      }
    }

    // 4) Sonik Hilal Dalgası (sonic_wave — daha sık atış)
    const waveLvl = this.hasSkill('sonic_wave');
    if (waveLvl > 0) {
      this.waveTimer -= dt * rateMult;
      if (this.waveTimer <= 0) {
        this.waveTimer = 0.90;
        this.game.spawnPlayerBullet(
          this.x, this.y - 38, 0, -680,
          30 * dmgMult * (1 + waveLvl * 0.2),
          'proj_wave', 68, 46, 0,
          this.buildBulletOpts({ pierce: 99, growRate: 52 })
        );
      }
    }

    // 6) 360° Yıldız Halkası (omni_nova_ring)
    const novaLvl = this.hasSkill('omni_nova_ring');
    if (novaLvl > 0) {
      this.novaTimer -= dt;
      if (this.novaTimer <= 0) {
        this.novaTimer = Math.max(1.4, 2.4 - novaLvl * 0.2);
        const total = 8 + novaLvl * 2;
        const bOpts = this.buildBulletOpts();
        for (let i = 0; i < total; i++) {
          const ang = (i / total) * Math.PI * 2;
          this.game.spawnPlayerBullet(
            this.x, this.y,
            Math.cos(ang) * 640, Math.sin(ang) * 640,
            22 * dmgMult, 'proj_nova_star', 34, 34, ang + Math.PI * 0.5, bOpts
          );
        }
      }
    }

    // 7) Ispanak Roket Yağmuru (spinach_barrage)
    const barLvl = this.hasSkill('spinach_barrage');
    if (barLvl > 0) {
      this.barrageTimer -= dt;
      if (this.barrageTimer <= 0) {
        this.barrageTimer = Math.max(2.0, 3.5 - barLvl * 0.3);
        const count = 4 + barLvl;
        for (let i = 0; i < count; i++) {
          const rx = 60 + (i / Math.max(1, count - 1)) * (window.GAME_CONFIG.WIDTH - 120);
          this.game.spawnPlayerBullet(
            rx, window.GAME_CONFIG.HEIGHT - 20, 0, -640,
            32 * dmgMult, 'proj_barrage_rocket', 34, 52, 0,
            this.buildBulletOpts({ homing: 3.2, explosive: true })
          );
        }
      }
    }

    // 8) Otonom Omuz Tareti (auto_shoulder_cannon)
    const turLvl = this.hasSkill('auto_shoulder_cannon');
    if (turLvl > 0) {
      this.turretTimer -= dt * rateMult;
      if (this.turretTimer <= 0) {
        this.turretTimer = Math.max(0.18, 0.45 - turLvl * 0.06);
        const target = this.game.findNearestEnemy(this.x, this.y);
        if (target) {
          const ang = Math.atan2(target.y - this.y, target.x - this.x);
          this.game.spawnPlayerBullet(
            this.x, this.y - 18,
            Math.cos(ang) * 920, Math.sin(ang) * 920,
            19 * dmgMult, 'bullet_player', 20, 40, ang + Math.PI * 0.5,
            this.buildBulletOpts()
          );
        }
      }
    }

    // 9) Ağır Plazma Topu (plasma_nuke_cannon)
    const nukeLvl = this.hasSkill('plasma_nuke_cannon');
    if (nukeLvl > 0) {
      this.nukeTimer -= dt;
      if (this.nukeTimer <= 0) {
        this.nukeTimer = Math.max(1.0, 1.85 - nukeLvl * 0.18);
        this.game.spawnPlayerBullet(
          this.x, this.y - 36, 0, -540,
          58 * dmgMult * (1 + nukeLvl * 0.25),
          'proj_plasma_nuke', 48, 56, 0,
          this.buildBulletOpts({ explosive: true, pierce: 1 })
        );
      }
    }

    // 10) Yıldırım Fırtınası (lightning_storm)
    const stormLvl = this.hasSkill('lightning_storm');
    if (stormLvl > 0) {
      this.stormTimer -= dt;
      if (this.stormTimer <= 0) {
        this.stormTimer = Math.max(1.1, 2.0 - stormLvl * 0.2);
        const enemies = this.game.enemyPool.activeList;
        let strikes = Math.min(enemies.length, 1 + stormLvl);
        for (let i = 0; i < enemies.length && strikes > 0; i++) {
          const e = enemies[i];
          if (!e._active || e.y < 20) continue;
          strikes--;
          this.game.spawnVfx(e.x, e.y - 35, 'proj_lightning', 66, 0.24);
          this.game.spawnVfx(e.x, e.y, 'spark_crit', 56, 0.20);
          this.game.damageEnemy(e, 45 * dmgMult * (1 + stormLvl * 0.2));
        }
      }
    }
  }

  getOrbitalPositions() {
    const res = [];
    const orbLvl = this.hasSkill('orbital_orbs');
    if (orbLvl > 0) {
      const count = 3;
      for (let i = 0; i < count; i++) {
        const ang = this.orbitAngle + (i / count) * Math.PI * 2;
        res.push({
          x: this.x + Math.cos(ang) * 66,
          y: this.y + Math.sin(ang) * 66,
          r: 20,
          frame: 'orb_drone',
          size: 32,
          rot: ang,
          blocksBullets: true,
          dmg: 22 * this.getTotalDamageMult()
        });
      }
    }

    // Döner Çapa (orbital_anchors): Tek başlar, aldıkça artar (1..8)
    // Sıralama: +90° (Sağ), -90° (Sol), 0° (Üst), 180° (Alt), +45° (Sağ-Üst), -135° (Karşısı Sol-Alt), -45° (Sol-Üst), +135° (Karşısı Sağ-Alt)
    const ancLvl = this.hasSkill('orbital_anchors');
    if (ancLvl > 0) {
      const ANCHOR_ANGLES_DEG = [90, -90, 0, 180, 45, -135, -45, 135];
      const count = Math.min(ANCHOR_ANGLES_DEG.length, ancLvl);
      const orbitDist = 128; // Uçaktan biraz daha uzakta geniş koruma yörüngesi
      for (let i = 0; i < count; i++) {
        const offsetRad = (ANCHOR_ANGLES_DEG[i] - 90) * (Math.PI / 180);
        const ang = this.orbitAngle * 1.35 + offsetRad;
        res.push({
          x: this.x + Math.cos(ang) * orbitDist,
          y: this.y + Math.sin(ang) * orbitDist,
          r: 28,
          frame: 'proj_anchor_new',
          size: 54,
          rot: ang + Math.PI * 0.5,
          blocksBullets: false,
          dmg: 34 * this.getTotalDamageMult()
        });
      }
    }
    return res;
  }

  takeDamage(amount) {
    if (this.dead || this.invulnTimer > 0) return false;
    if (this.shieldTimer > 0) {
      if (window.AudioManager) window.AudioManager.playPlayerHit(true);
      this.game.spawnVfx(this.x, this.y - 10, 'spark_crit', 70, 0.22);
      return false;
    }

    // Hayalet Manevra (dodge_cloak: %22 sıyrılma şansı)
    const dodgeLvl = this.hasSkill('dodge_cloak');
    if (dodgeLvl > 0 && Math.random() < Math.min(0.48, dodgeLvl * 0.22)) {
      this.invulnTimer = 0.45;
      this.game.addFloatText(window.I18N.t('DODGE_TXT'), this.x, this.y - 40, '#70f0ff', 20);
      return false;
    }

    if (window.AudioManager) window.AudioManager.playPlayerHit(false);

    this.hp = Math.max(0, this.hp - amount);
    this.invulnTimer = this.cfg.INVULN_TIME;
    this.hitFlash = 1.0;
    this.game.addScreenShake(10, 0.28);
    this.game.spawnVfx(this.x, this.y, 'spark_crit', 84, 0.28);

    if (this.hp <= 0) {
      this.dead = true;
      this.game.onPlayerDeath();
    }
    return true;
  }

  reviveFull() {
    this.dead = false;
    this.hp = this.maxHp;
    this.invulnTimer = 2.5;
    this.shieldTimer = 4.0;
    this.x = this.cfg.START_X;
    this.y = this.cfg.START_Y;
  }

  draw(ctx) {
    if (this.dead) return;

    // 1) Sürekli Lazer Işınlarını Çiz (Kanat altından başlar; ne kanat gerisine taşar ne de önünden havada başlar)
    const centerLaser = this.hasSkill('laser_beam');
    const twinLaser = this.hasSkill('twin_laser');
    const overLaser = this.hasSkill('laser_overcharge');
    if (centerLaser > 0 || twinLaser > 0) {
      const pulse = 0.88 + Math.sin(this.thrusterPulse * 1.8) * 0.14;
      const bScale = (1 + overLaser * 0.22) * pulse;
      const drawBeam = (bx, bw, beamBottom) => {
        const beamTop = -12;
        const beamH = Math.max(20, beamBottom - beamTop);
        const beamCy = beamTop + beamH * 0.5;
        window.Atlas.draw(ctx, 'proj_laser', bx, beamCy, bw, beamH, { alpha: 0.94 });
      };
      // Merkez lazer gövde/burun altından, yan lazerler tam kanat altından çıkar (uçak üstte çizilir)
      if (centerLaser > 0) drawBeam(this.x, (30 + centerLaser * 5) * bScale, this.y - 16);
      if (twinLaser > 0) {
        const tw = (20 + twinLaser * 4) * bScale;
        drawBeam(this.x - 24, tw, this.y + 4);
        drawBeam(this.x + 24, tw, this.y + 4);
      }
    }

    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.55;
    }

    const flScale = 0.88 + Math.sin(this.thrusterPulse) * 0.16;

    // 2) Yardımcı Uçaklar (Wingman) + 32 Uçak Karesinin İşaretlenmiş Birebir Egzoz Noktaları & Renkli Puslu Alev Motoru
    const tier = Math.min(7, this.prestigeCount || 0);
    const wingFrame = `wingman_t${tier}`;

    // Her 8 kademenin kendi egzoz rengine birebir uyumlu puslu alev paletleri
    const TIER_FLAME_COLORS = [
      { core: '255,245,200', mid: '255,145,35',  outer: '255,65,10'  }, // T0: Turuncu-sarı
      { core: '255,240,185', mid: '255,130,20',  outer: '220,55,10'  }, // T1: Dizel turuncu
      { core: '235,255,255', mid: '45,235,255',  outer: '0,130,255'  }, // T2: Turkuaz cyan
      { core: '255,245,195', mid: '255,120,25',  outer: '240,35,10'  }, // T3: Turbo kızıl-turuncu
      { core: '235,255,210', mid: '75,255,60',   outer: '0,185,40'   }, // T4: Zümrüt neon yeşil
      { core: '240,255,255', mid: '85,225,255',  outer: '15,120,245' }, // T5: Buz mavisi
      { core: '255,235,160', mid: '255,105,15',  outer: '205,25,5'   }, // T6: Lav magma turuncu
      { core: '255,255,255', mid: '70,245,255',  outer: '25,115,255' }  // T7: Elektrik cyan-mavi
    ];

    // 32 karenin (8 kademe x center/left/right/wing) işaretli pembe egzoz noktalarından piksel piksel çıkarılmış tam koordinatları
    const EXACT_NOZZLES = {
      player_t0_center: [{x:-0.113,y:0.353,w:0.059}, {x:0.109,y:0.353,w:0.059}],
      player_t0_left:   [{x:-0.005,y:0.314,w:0.076}, {x:-0.231,y:0.333,w:0.076}],
      player_t0_right:  [{x:-0.024,y:0.294,w:0.078}, {x:0.202,y:0.333,w:0.089}],
      wingman_t0:       [{x:-0.015,y:0.324,w:0.085}],

      player_t1_center: [{x:0.187,y:0.310,w:0.059}, {x:-0.209,y:0.319,w:0.067}],
      player_t1_left:   [{x:0.055,y:0.281,w:0.076}, {x:-0.283,y:0.357,w:0.087}],
      player_t1_right:  [{x:-0.095,y:0.271,w:0.078}, {x:0.254,y:0.357,w:0.089}],
      wingman_t1:       [{x:-0.004,y:0.338,w:0.085}],

      player_t2_center: [{x:0.183,y:0.314,w:0.059}, {x:-0.205,y:0.324,w:0.059}],
      player_t2_left:   [{x:0.070,y:0.245,w:0.076}, {x:-0.256,y:0.363,w:0.076}],
      player_t2_right:  [{x:-0.120,y:0.225,w:0.078}, {x:0.229,y:0.343,w:0.078}],
      wingman_t2:       [{x:-0.206,y:0.275,w:0.074}, {x:0.188,y:0.275,w:0.074}],

      player_t3_center: [{x:-0.160,y:0.274,w:0.059}, {x:0.144,y:0.283,w:0.050}, {x:-0.008,y:0.302,w:0.050}],
      player_t3_left:   [{x:0.027,y:0.217,w:0.065}, {x:-0.157,y:0.302,w:0.065}, {x:-0.280,y:0.330,w:0.076}],
      player_t3_right:  [{x:-0.074,y:0.217,w:0.078}, {x:0.252,y:0.321,w:0.089}, {x:0.126,y:0.330,w:0.067}],
      wingman_t3:       [{x:-0.007,y:0.264,w:0.064}],

      player_t4_center: [{x:0.270,y:0.255,w:0.050}, {x:-0.294,y:0.264,w:0.059}],
      player_t4_left:   [{x:0.106,y:0.170,w:0.065}, {x:-0.396,y:0.292,w:0.065}],
      player_t4_right:  [{x:-0.143,y:0.170,w:0.078}, {x:0.383,y:0.302,w:0.078}],
      wingman_t4:       [{x:-0.006,y:0.321,w:0.074}],

      player_t5_center: [{x:-0.005,y:0.350,w:0.059}],
      player_t5_left:   [{x:-0.171,y:0.350,w:0.087}],
      player_t5_right:  [{x:0.146,y:0.360,w:0.089}],
      wingman_t5:       [{x:-0.008,y:0.310,w:0.085}],

      player_t6_center: [{x:0.176,y:0.276,w:0.059}, {x:-0.202,y:0.302,w:0.059}, {x:-0.004,y:0.397,w:0.059}],
      player_t6_left:   [{x:0.059,y:0.224,w:0.065}, {x:-0.238,y:0.319,w:0.076}, {x:-0.126,y:0.371,w:0.076}],
      player_t6_right:  [{x:-0.133,y:0.198,w:0.067}, {x:0.214,y:0.310,w:0.078}, {x:0.081,y:0.345,w:0.078}],
      wingman_t6:       [{x:-0.008,y:0.207,w:0.074}],

      player_t7_center: [{x:-0.136,y:0.232,w:0.050}, {x:0.117,y:0.232,w:0.059}, {x:-0.007,y:0.297,w:0.050}],
      player_t7_left:   [{x:-0.008,y:0.181,w:0.065}, {x:-0.252,y:0.261,w:0.087}, {x:-0.155,y:0.304,w:0.065}],
      player_t7_right:  [{x:-0.008,y:0.152,w:0.067}, {x:0.259,y:0.210,w:0.078}, {x:0.159,y:0.261,w:0.078}],
      wingman_t7:       [{x:-0.193,y:0.159,w:0.074}, {x:0.169,y:0.159,w:0.074}, {x:-0.008,y:0.254,w:0.064}]
    };

    // Kodla yumuşak, puslu, titreşen çok katmanlı alev + akan duman/kıvılcım parçacıkları
    const drawMistyNozzleFlames = (cx, cy, modelW, modelH, fKey, colorIdx, lenMult = 1, rot = 0) => {
      const list = EXACT_NOZZLES[fKey];
      if (!list || list.length === 0) return;
      const pal = TIER_FLAME_COLORS[colorIdx] || TIER_FLAME_COLORS[0];
      const t = this.thrusterPulse;

      ctx.save();
      ctx.translate(cx, cy);
      if (rot !== 0) ctx.rotate(rot);
      ctx.globalCompositeOperation = 'lighter';

      for (let k = 0; k < list.length; k++) {
        const nz = list[k];
        const nx = nz.x * modelW;
        const ny = nz.y * modelH;
        const flick = 0.86 + Math.sin(t * 1.9 + k * 2.1) * 0.14 + Math.cos(t * 3.7 + k) * 0.06;
        const radX = Math.max(3.6, nz.w * modelW * 0.82);
        const len = Math.max(18, modelH * 0.30 * lenMult) * flick;
        const sway = Math.sin(t * 2.6 + k * 1.7) * 1.6;

        // 1) Geniş yumuşak puslu dış hale (Misty outer glow)
        ctx.save();
        ctx.translate(nx, ny + len * 0.34);
        ctx.scale(1.0, len / (radX * 2.1));
        const glow = ctx.createRadialGradient(0, 0, radX * 0.1, 0, 0, radX * 2.4);
        glow.addColorStop(0, `rgba(${pal.mid}, 0.52)`);
        glow.addColorStop(0.55, `rgba(${pal.outer}, 0.24)`);
        glow.addColorStop(1, `rgba(${pal.outer}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, radX * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 2) Yumuşak puslu ana alev dili (üstte yoğun, aşağıda tamamen şeffaflaşan)
        const plumeGrad = ctx.createLinearGradient(nx, ny - 2, nx, ny + len);
        plumeGrad.addColorStop(0, `rgba(${pal.mid}, 0.88)`);
        plumeGrad.addColorStop(0.42, `rgba(${pal.outer}, 0.62)`);
        plumeGrad.addColorStop(0.80, `rgba(${pal.outer}, 0.20)`);
        plumeGrad.addColorStop(1, `rgba(${pal.outer}, 0)`);
        ctx.fillStyle = plumeGrad;
        ctx.beginPath();
        ctx.moveTo(nx - radX * 1.05, ny);
        ctx.quadraticCurveTo(nx - radX * 1.15, ny + len * 0.42, nx + sway, ny + len);
        ctx.quadraticCurveTo(nx + radX * 1.15, ny + len * 0.42, nx + radX * 1.05, ny);
        ctx.closePath();
        ctx.fill();

        // 3) Parlak sıcak iç çekirdek
        const coreLen = len * 0.58;
        const coreGrad = ctx.createLinearGradient(nx, ny - 1, nx, ny + coreLen);
        coreGrad.addColorStop(0, `rgba(${pal.core}, 0.95)`);
        coreGrad.addColorStop(0.55, `rgba(${pal.mid}, 0.65)`);
        coreGrad.addColorStop(1, `rgba(${pal.mid}, 0)`);
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.moveTo(nx - radX * 0.55, ny);
        ctx.quadraticCurveTo(nx - radX * 0.50, ny + coreLen * 0.45, nx + sway * 0.5, ny + coreLen);
        ctx.quadraticCurveTo(nx + radX * 0.50, ny + coreLen * 0.45, nx + radX * 0.55, ny);
        ctx.closePath();
        ctx.fill();

        // 4) Aşağı doğru süzülen 2 küçük pus bulutu (akış hissi)
        for (let p = 0; p < 2; p++) {
          const prog = ((t * 0.24 + k * 0.37 + p * 0.5) % 1);
          const py = ny + prog * len * 1.25;
          const px = nx + Math.sin(prog * 6 + k + p) * (radX * 0.45);
          const pr = radX * (0.65 + prog * 0.85);
          const pa = (1 - prog) * 0.28;
          const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr);
          pGrad.addColorStop(0, `rgba(${pal.mid}, ${pa.toFixed(3)})`);
          pGrad.addColorStop(1, `rgba(${pal.outer}, 0)`);
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    for (let i = 0; i < this.wingmen.length; i++) {
      const wm = this.wingmen[i];
      const wRot = Math.max(-0.22, Math.min(0.22, wm.vx * 0.0008));
      const wfInfo = window.Atlas.FRAMES[wingFrame];
      const wh = 48;
      const ww = wfInfo ? Math.round(wh * (wfInfo.w / Math.max(1, wfInfo.h))) : 48;
      window.Atlas.draw(ctx, wingFrame, wm.x, wm.y, ww, wh, { rotation: wRot });
      drawMistyNozzleFlames(wm.x, wm.y, ww, wh, wingFrame, tier, 0.92, wRot);
    }
    const tempTier = Math.min(7, tier + 1);
    const tempWFrame = `wingman_t${tempTier}`;
    for (let i = 0; i < this.tempWingmen.length; i++) {
      const tw = this.tempWingmen[i];
      const wRot = Math.max(-0.22, Math.min(0.22, tw.vx * 0.0008));
      const wfInfo = window.Atlas.FRAMES[tempWFrame];
      const wh = 48;
      const ww = wfInfo ? Math.round(wh * (wfInfo.w / Math.max(1, wfInfo.h))) : 48;
      window.Atlas.draw(ctx, tempWFrame, tw.x, tw.y, ww, wh, { rotation: wRot });
      drawMistyNozzleFlames(tw.x, tw.y, ww, wh, tempWFrame, tempTier, 0.92, wRot);
    }

    // 3) Motor Alevleri ve Bölüm Sonu Kesintisiz Ateşli Fişek İzi (Sadece Arkada, Geçtiği Yerde, Sıfır Aralık!)
    const tr = this.game.stageTransition;
    if (tr && tr.phase === 'warp_boost') {
      const trailBottom = tr.boostStartY || (this.game.H * 0.78);
      const trailTop = this.y + 20;
      const totalH = trailBottom - trailTop;
      if (totalH > 6) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(this.x - 60, trailTop, 120, totalH);
        ctx.clip();
        const segStep = 112;
        const drawH = 128; // 16px bindirme + dikey ayna ile sıfır ek yeri
        const segCount = Math.ceil(totalH / segStep) + 1;
        for (let s = 0; s < segCount; s++) {
          const cy = trailTop + s * segStep + segStep * 0.5;
          const fade = Math.max(0.32, 1 - (s / Math.max(1, segCount)) * 0.42);
          const drawnFire = window.Atlas.draw(ctx, 'fire_trail_seg', this.x, cy, 82, drawH, {
            alpha: 0.96 * fade,
            scaleY: (s % 2 === 0) ? 1 : -1
          });
          if (!drawnFire) {
            window.Atlas.draw(ctx, 'proj_laser', this.x, cy, 56, drawH, {
              alpha: 0.90 * fade,
              filter: 'hue-rotate(155deg) saturate(2.6) brightness(1.25)'
            });
          }
        }
        ctx.restore();
      }
    }
    const shipPrefix = `player_t${tier}_`;
    let frameKey = shipPrefix + 'center';
    let bankDir = 0;
    if (this.vx < -this.cfg.BANK_THRESHOLD) { frameKey = shipPrefix + 'left'; bankDir = -1; }
    else if (this.vx > this.cfg.BANK_THRESHOLD) { frameKey = shipPrefix + 'right'; bankDir = 1; }

    // 3D yatışta görselin dar en/boy oranını koruyarak bozulmadan çiz
    const fInfo = window.Atlas.FRAMES[frameKey];
    const shipH = this.cfg.HEIGHT + 8;
    const shipW = fInfo ? Math.round(shipH * (fInfo.w / Math.max(1, fInfo.h))) : (this.cfg.WIDTH + 8);

    window.Atlas.draw(ctx, frameKey, this.x, this.y, shipW, shipH, {
      hitFlash: this.hitFlash
    });
    // İşaretlenmiş tam egzoz noktalarından o uçağın renginde puslu alev çıkar
    drawMistyNozzleFlames(this.x, this.y, shipW, shipH, frameKey, tier, 1.0, 0);

    // 4) Yörünge Küreleri ve Döner Çapalar (orbital_orbs & orbital_anchors)
    const orbitals = this.getOrbitalPositions();
    for (let i = 0; i < orbitals.length; i++) {
      const ob = orbitals[i];
      const drawn = window.Atlas.draw(ctx, ob.frame, ob.x, ob.y, ob.size, ob.size, {
        rotation: ob.rot
      });
      if (!drawn) {
        window.Atlas.draw(ctx, 'proj_anchor', ob.x, ob.y, ob.size, ob.size, { rotation: ob.rot });
      }
    }

    // 5) Enerji Kalkanı
    if (this.shieldTimer > 0) {
      const shieldAlpha = this.shieldTimer < 1.5
        ? 0.45 + Math.sin(this.thrusterPulse * 1.5) * 0.35
        : 0.78;
      window.Atlas.draw(ctx, 'shield_ring', this.x, this.y, 118, 118, {
        rotation: this.shieldAngle,
        alpha: shieldAlpha
      });
    }

    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) {
      ctx.restore();
    }
  }
};
