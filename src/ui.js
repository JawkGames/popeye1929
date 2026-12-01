// Dişli Çerçeveli Yeni Can & Seviye (XP) Bar Sistemi, Klasik Üst/Ana Sayfa Butonları ve Yenilenmiş Ölüm Ekranı
window.UIManager = class UIManager {
  constructor(game) {
    this.game = game;
    this.isNativeAndroid = Boolean(
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === 'function' &&
      window.Capacitor.isNativePlatform()
    );

    // Sağ üst klasik buton alanları (ui_button sprite'ı ile çizilir)
    this.btnPause = { x: 500, y: 38, w: 46, h: 46 };
    this.btnLang  = { x: 446, y: 38, w: 46, h: 46 };
    this.btnMute  = { x: 446, y: 92, w: 46, h: 46 };
    this.btnFull  = { x: 500, y: 92, w: 46, h: 46 };

    // Modal butonları
    this.btnPrimary   = { x: 270, y: 540, w: 296, h: 72 };
    this.btnSecondary = { x: 270, y: 632, w: 296, h: 68 };
    // Duraklatma ekranı butonları (yukarıda, kompakt; altta yetenek paneli)
    this.btnPauseResume  = { x: 270, y: 0, w: 296, h: 60 };
    this.btnPauseRestart = { x: 270, y: 0, w: 296, h: 54 };
    this.btnPrivacy      = { x: 270, y: 0, w: 230, h: 42 }; // yalnızca izin gereken ülkelerde

    // Seviye atlama ekranı altı reklam butonları & sağ kenar teklif ikonu
    this.btnReroll     = { x: 270, y: 706, w: 300, h: 56 };
    this.btnTakeAll3   = { x: 270, y: 774, w: 320, h: 58 };
    this.btnRightOffer = { x: 492, y: 260, w: 68,  h: 82 };

    // 3'lü Ispanak Yetenek Kartı Alanları (Seviye Atlama Ekranı)
    this.skillCards = [
      { x: 96,  y: 495, w: 162, h: 292 },
      { x: 270, y: 495, w: 162, h: 292 },
      { x: 444, y: 495, w: 162, h: 292 }
    ];

    this.layout();
  }

  layout() {
    this.midOff = Math.round((window.GAME_CONFIG.HEIGHT - window.GAME_CONFIG.BASE_HEIGHT) * 0.5);
    this.btnPrimary.y = 540 + this.midOff;
    this.btnSecondary.y = 632 + this.midOff;
    this.btnReroll.y = 706 + this.midOff;
    this.btnTakeAll3.y = 774 + this.midOff;
    // Duraklatma: amblem + başlık + butonlar üstte toplanır, altında yetenek paneline yer kalır
    this.pauseTop = 96 + Math.round(this.midOff * 0.4);
    this.btnPauseResume.y = this.pauseTop + 166;
    this.btnPauseRestart.y = this.pauseTop + 232;
    // Sağ kenar teklif ikonu: ekranı 4'e bölünce alttan 3/4 yüksekliğinde (üstten ~%27)
    this.btnRightOffer.y = Math.max(168, Math.round(window.GAME_CONFIG.HEIGHT * 0.27));
    for (let i = 0; i < this.skillCards.length; i++) {
      this.skillCards[i].y = 495 + this.midOff;
    }
  }

  runAdAction(adType, onSuccess, failY) {
    if (this.adBusy) return;
    this.adBusy = true;
    const p = (adType === 'quick' && window.Ads && window.Ads.showRewardedInterstitial)
      ? window.Ads.showRewardedInterstitial()
      : window.Ads.showRewarded();
    p.then((ok) => {
      this.adBusy = false;
      if (ok) {
        onSuccess();
      } else {
        this.game.addFloatText(window.I18N.t('AD_NOT_READY'), window.GAME_CONFIG.WIDTH * 0.5, failY || (this.btnPrimary.y - 48), '#ff6b5b', 18);
      }
    }).catch(() => {
      this.adBusy = false;
    });
  }

  hitRect(px, py, b) {
    return (
      px >= b.x - b.w * 0.5 &&
      px <= b.x + b.w * 0.5 &&
      py >= b.y - b.h * 0.5 &&
      py <= b.y + b.h * 0.5
    );
  }

  handlePointerDown(px, py) {
    // 0) Oyun Başında Kaldığın Prestijden Başla / En Baştan Başla Seçimi
    if (this.game.state === 'START_PRESTIGE_CHOICE') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'START_PRESTIGE_CHOICE') this.game.startFromSavedPrestige();
        }, this.btnPrimary.y - 48);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.game.startFromScratch();
        return true;
      }
      return true;
    }

    // 1) Prestij Kutusu AÇIKKEN (Ücretsiz veya Reklamla +1x)
    if (this.game.state === 'PRESTIGE') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'PRESTIGE') this.game.confirmPrestigeAndStartPicks(true);
        }, this.btnPrimary.y - 48);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.game.confirmPrestigeAndStartPicks(false);
        return true;
      }
      return true;
    }

    // 1a) Prestij Sonrası +2 Ekstra Yetenek Teklifi
    if (this.game.state === 'PRESTIGE_EXTRA') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'PRESTIGE_EXTRA') this.game.acceptPrestigeExtraSkills();
        }, this.btnPrimary.y - 48);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.game.declinePrestigeExtraSkills();
        return true;
      }
      return true;
    }

    // 1b) Her Boss Sonrası Ganimet Kutusu
    if (this.game.state === 'BOSS_LOOT') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'BOSS_LOOT') this.game.claimBossLoot();
        }, this.btnPrimary.y - 48);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.game.skipBossLoot();
        return true;
      }
      return true;
    }

    // 1c) Sağ Kenar Teklifine Tıklanınca Açılan Kutu (Oyun Durmuş)
    if (this.game.state === 'OFFER_MODAL') {
      const off = this.game.activeOffer;
      if (this.hitRect(px, py, this.btnPrimary) && off) {
        this.runAdAction(off.adType || 'quick', () => {
          if (this.game.state === 'OFFER_MODAL') this.game.acceptActiveOffer();
        }, this.btnPrimary.y - 48);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.game.declineActiveOffer();
        return true;
      }
      return true;
    }

    // 1d) Seviye Atlama (3'lü Ispanak Kutusu Seçimi + Yenile & 5. Sv 3'ünü Al)
    if (this.game.state === 'LEVELUP') {
      for (let i = 0; i < this.skillCards.length; i++) {
        if (this.hitRect(px, py, this.skillCards[i])) {
          this.game.selectLevelUpSkill(i);
          return true;
        }
      }
      if (!this.game.levelUpRerolled && this.hitRect(px, py, this.btnReroll)) {
        this.runAdAction('quick', () => {
          if (this.game.state === 'LEVELUP') this.game.rerollLevelUpChoices();
        }, this.btnReroll.y - 36);
        return true;
      }
      if (this.game.isFiveLevelBonus && this.hitRect(px, py, this.btnTakeAll3)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'LEVELUP') this.game.takeAllThreeLevelUpChoices();
        }, this.btnTakeAll3.y - 36);
        return true;
      }
      return true;
    }

    // 1e) Oyun Sırasında Sağ Kenardaki Bonus Teklif İkonu
    if (this.game.state === 'PLAYING' && this.game.activeOffer && this.hitRect(px, py, this.btnRightOffer)) {
      this.game.openActiveOfferModal();
      return true;
    }

    // 2) Dil Değiştirme Butonu (TR / EN)
    if (this.hitRect(px, py, this.btnLang)) {
      window.I18N.toggleLang();
      return true;
    }

    // 3) Ses Açma/Kapatma Butonu
    if (this.hitRect(px, py, this.btnMute)) {
      if (window.AudioManager) window.AudioManager.toggleMute();
      return true;
    }

    // 4) Tam Ekran Butonu (Sadece Web sürümünde görünür ve çalışır, Android AAB'de gizli)
    if (!this.isNativeAndroid && this.hitRect(px, py, this.btnFull)) {
      this.toggleFullscreen();
      return true;
    }

    // 5) Duraklatma (Pause) Butonu
    if (this.hitRect(px, py, this.btnPause)) {
      if (this.game.state === 'PLAYING' || this.game.state === 'PAUSED') {
        this.game.togglePause();
        return true;
      }
    }

    // 6) Menü / Pause / Game Over Modal Butonları
    if (this.game.state === 'MENU') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        this.game.requestNewRun(false);
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        this.runAdAction('video', () => {
          if (this.game.state === 'MENU') this.game.startGameWithStrongStart();
        }, this.btnSecondary.y - 44);
        return true;
      }
    } else if (this.game.state === 'PAUSED') {
      if (this.showPrivacyBtn() && this.hitRect(px, py, this.btnPrivacy)) {
        window.Ads.showPrivacyOptions();
        return true;
      }
      if (this.hitRect(px, py, this.btnPauseResume)) {
        this.game.togglePause();
        return true;
      }
      if (this.hitRect(px, py, this.btnPauseRestart)) {
        this.game.requestNewRun(false);
        return true;
      }
    } else if (this.game.state === 'GAMEOVER') {
      if (this.hitRect(px, py, this.btnPrimary)) {
        if (!this.adBusy) {
          this.adBusy = true;
          window.Ads.showRewarded().then((ok) => {
            this.adBusy = false;
            if (ok && this.game.state === 'GAMEOVER') {
              this.game.reviveWithAd();
            } else if (!ok) {
              this.game.addFloatText(window.I18N.t('AD_NOT_READY'), window.GAME_CONFIG.WIDTH * 0.5, this.btnPrimary.y - 48, '#ff6b5b', 18);
            }
          });
        }
        return true;
      }
      if (this.hitRect(px, py, this.btnSecondary)) {
        // Ölüp yeniden başlarken doğal mola: geçiş reklamı kapanınca yeni oyun başlar
        if (this.adBusy) return true;
        this.adBusy = true;
        window.Ads.showInterstitial().catch(() => {}).then(() => {
          this.adBusy = false;
          if (this.game.state === 'GAMEOVER') this.game.requestNewRun(false);
        });
        return true;
      }
    }

    return false;
  }

  toggleFullscreen() {
    const doc = document;
    const elem = doc.documentElement;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      const req = elem.requestFullscreen || elem.webkitRequestFullscreen;
      if (req) {
        req.call(elem).then(() => {
          if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('portrait').catch(() => {});
          }
        }).catch(() => {});
      }
    } else {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) exit.call(doc).catch(() => {});
    }
  }

  formatNumber(n) {
    return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  drawSlantedBar(ctx, x, y, w, h, slant, bgColor, fillColor, fillRatio, borderColor) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + slant, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w - slant, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fillStyle = bgColor;
    ctx.fill();

    if (fillRatio > 0) {
      const fw = Math.max(0, Math.min(1, fillRatio)) * w;
      ctx.save();
      ctx.clip();
      ctx.fillStyle = fillColor;
      ctx.fillRect(x, y, fw, h);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(x, y, fw, h * 0.42);
      ctx.restore();
    }

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = borderColor || '#c8dcf0';
    ctx.stroke();
    ctx.restore();
  }

  drawTextOutlined(ctx, text, x, y, size, fill, align = 'left', strokeWidth = 4, useBodyFont = false) {
    ctx.save();
    if (useBodyFont) {
      ctx.font = `800 ${size}px 'Nunito', 'Segoe UI', Arial, sans-serif`;
    } else {
      const displaySize = Math.round(size * 1.16);
      ctx.font = `400 ${displaySize}px 'Bangers', "Arial Black", Impact, sans-serif`;
    }
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = '#07111e';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawTextFitted(ctx, text, x, y, maxSize, maxWidth, fill, strokeWidth = 4, useBodyFont = false) {
    let sz = maxSize;
    ctx.save();
    while (sz > 10) {
      if (useBodyFont) {
        ctx.font = `800 ${sz}px 'Nunito', 'Segoe UI', Arial, sans-serif`;
      } else {
        ctx.font = `400 ${Math.round(sz * 1.16)}px 'Bangers', "Arial Black", Impact, sans-serif`;
      }
      if (ctx.measureText(text).width <= maxWidth) break;
      sz -= 1;
    }
    ctx.restore();
    this.drawTextOutlined(ctx, text, x, y, sz, fill, 'center', strokeWidth, useBodyFont);
  }

  drawWrappedText(ctx, text, cx, startY, maxWidth, lineHeight, size, fill, isTitle = false) {
    const words = text.split(' ');
    let line = '';
    let y = startY;
    ctx.save();
    ctx.font = isTitle
      ? `400 ${Math.round(size * 1.24)}px 'Bangers', "Arial Black", Impact, sans-serif`
      : `800 ${size}px 'Nunito', 'Segoe UI', Arial, sans-serif`;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        this.drawTextOutlined(ctx, line.trim(), cx, y, isTitle ? size * 1.07 : size, fill, 'center', isTitle ? 3.5 : 2.8, !isTitle);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      this.drawTextOutlined(ctx, line.trim(), cx, y, isTitle ? size * 1.07 : size, fill, 'center', isTitle ? 3.5 : 2.8, !isTitle);
    }
    ctx.restore();
  }

  // Klasik ui_button çizimi (Üst butonlar ve Ana Sayfa için)
  drawSpriteButton(ctx, rect, label, textColor = '#ffffff', fontSize = 18) {
    const wide = rect.w / Math.max(1, rect.h) > 1.3;
    const drawn = wide
      ? window.Atlas.drawButton9(ctx, 'navy', rect.x, rect.y, rect.w, rect.h)
      : window.Atlas.draw(ctx, 'ui_button', rect.x, rect.y, rect.w, rect.h);
    if (!drawn) {
      this.drawSlantedBar(
        ctx,
        rect.x - rect.w * 0.5,
        rect.y - rect.h * 0.5,
        rect.w,
        rect.h,
        6,
        'rgba(18, 46, 82, 0.94)',
        'rgba(38, 96, 158, 0.85)',
        1,
        '#8fd2ff'
      );
    }
    if (label) {
      this.drawTextFitted(ctx, label, rect.x, rect.y, fontSize, rect.w - 18, textColor, 4);
    }
  }

  // Ölüm / Duraklatma ekranı için ikonlu buton çizimi
  // rightIcon verilirse: ikonlar iki uçta, yazı ortada (örn. sol şimşek+oynat = kısa reklam, sağ yenile)
  drawIconActionButton(ctx, rect, btnFrame, iconFrame, label, textColor = '#ffffff', fontSize = 18, rightIcon = null) {
    // Eski buton/ikon adları yeni lacivert stil 9-parça butonlara ve ikonlara eşlenir
    const BTN_COLOR = { btn_green: 'green', btn_blue: 'navy', btn_gold: 'gold' };
    const ICON_V2 = { icon_video_ad: 'icon_videoad_v2', offer_reroll: 'icon_reroll_v2', icon_quick_ad: 'icon_quickad_v2' };
    let drawn = window.Atlas.drawButton9(ctx, BTN_COLOR[btnFrame] || 'navy', rect.x, rect.y, rect.w, rect.h);
    if (!drawn) drawn = window.Atlas.draw(ctx, btnFrame || 'ui_button', rect.x, rect.y, rect.w, rect.h * 1.45);
    if (!drawn) {
      window.Atlas.draw(ctx, 'ui_button', rect.x, rect.y, rect.w, rect.h);
    }
    const iconKeyOf = (k) => ((ICON_V2[k] && window.Atlas.FRAMES[ICON_V2[k]]) ? ICON_V2[k] : k);
    if (iconFrame && rightIcon) {
      const iconS = Math.min(46, rect.h * 0.78);
      const edge = rect.w * 0.5 - iconS * 0.5 - rect.h * 0.14;
      window.Atlas.draw(ctx, iconKeyOf(iconFrame), rect.x - edge, rect.y, iconS, iconS);
      window.Atlas.draw(ctx, iconKeyOf(rightIcon), rect.x + edge, rect.y, iconS, iconS);
      if (label) {
        this.drawTextFitted(ctx, label, rect.x, rect.y, fontSize, rect.w - iconS * 2 - rect.h * 0.7, textColor, 4.5);
      }
    } else if (iconFrame) {
      const iconX = rect.x - rect.w * 0.33;
      const iconS = Math.min(46, rect.h * 0.78);
      const iconKey = iconKeyOf(iconFrame);
      window.Atlas.draw(ctx, iconKey, iconX, rect.y, iconS, iconS);
      if (label) {
        this.drawTextFitted(ctx, label, rect.x + 18, rect.y, fontSize, rect.w * 0.58, textColor, 4.5);
      }
    } else if (label) {
      this.drawTextFitted(ctx, label, rect.x, rect.y, fontSize, rect.w - 22, textColor, 4.5);
    }
  }

  draw(ctx) {
    const p = this.game.player;
    const wd = this.game.waveDirector;

    // =========================================================================
    // 1) SOL ÜST DİŞLİ ÇERÇEVELİ POPEYE CAN & SEVİYE (XP) BARI (Skorsuz)
    // =========================================================================
    const hx = 6;
    const hy = 8;
    const hw = 286;
    const hh = 107;
    const hcx = hx + hw * 0.5;
    const hcy = hy + hh * 0.5;

    const hpRatio = Math.max(0, Math.min(1, p.hp / Math.max(1, p.maxHp)));
    const xpRatio = Math.max(0, Math.min(1, this.game.xp / Math.max(1, this.game.xpToNext)));

    // Düşük Can: can LOW_HP_WARN altına inince ekran kenarlarında hafif kırmızı nabız
    if (this.game.state === 'PLAYING' && !p.dead && hpRatio > 0 && hpRatio < window.GAME_CONFIG.LOW_HP_WARN) {
      this.drawLowHpPulse(ctx, hpRatio);
    }

    const hasNewHud = window.Atlas.draw(ctx, 'hud_bar_empty', hcx, hcy, hw, hh);
    if (hasNewHud) {
      if (hpRatio > 0) {
        const hpStartX = hx + hw * 0.380;
        const hpMaxW = hw * (0.935 - 0.380);
        ctx.save();
        ctx.beginPath();
        ctx.rect(hpStartX, hy + hh * 0.28, hpMaxW * hpRatio, hh * 0.30);
        ctx.clip();
        window.Atlas.draw(ctx, 'hud_bar_full', hcx, hcy, hw, hh);
        ctx.restore();
      }

      if (xpRatio > 0) {
        const xpStartX = hx + hw * 0.370;
        const xpMaxW = hw * (0.785 - 0.370);
        ctx.save();
        ctx.beginPath();
        ctx.rect(xpStartX, hy + hh * 0.58, xpMaxW * xpRatio, hh * 0.25);
        ctx.clip();
        window.Atlas.draw(ctx, 'hud_bar_full', hcx, hcy, hw, hh);
        ctx.restore();
      }

      // Can Barı içinde mevcut / maksimum can yazısı
      this.drawTextOutlined(
        ctx,
        `${Math.max(0, Math.ceil(p.hp))} / ${Math.round(p.maxHp)}`,
        hx + hw * 0.655,
        hy + hh * 0.43,
        12,
        '#ffffff',
        'center',
        3.5
      );

      this.drawTextOutlined(
        ctx,
        `${window.I18N.t('XP_LABEL')} ${this.game.level}`,
        hx + hw * 0.41,
        hy + hh * 0.70,
        11.5,
        '#ffe066',
        'left',
        3.5
      );
      this.drawTextOutlined(
        ctx,
        `${Math.floor(xpRatio * 100)}%`,
        hx + hw * 0.74,
        hy + hh * 0.70,
        10.5,
        '#ffffff',
        'right',
        3
      );
    } else {
      this.drawSlantedBar(ctx, 74, 24, 165, 22, 7, 'rgba(13, 32, 54, 0.88)', '#e82c2c', hpRatio, '#b5d4ef');
      this.drawSlantedBar(ctx, 70, 54, 148, 20, 5, 'rgba(10, 32, 46, 0.92)', '#00d2ff', xpRatio, '#6bf5d2');
    }

    // BÖLÜM 1 & Aktif Silah Rozeti
    this.drawTextOutlined(
      ctx,
      `${window.I18N.t('STAGE')} ${wd.stage}`,
      18,
      122,
      14,
      '#eaf4ff',
      'left',
      4
    );

    const weaponBadge = `${p.weaponLevel}X` + (p.wingmen.length > 0 ? ` +${p.wingmen.length}W` : '');
    this.drawTextOutlined(ctx, weaponBadge, 114, 122, 13, '#57e2ff', 'left', 3.5);

    // Aktif Reklam Buff Göstergeleri (2x XP, +20% Mıknatıs, 2x Hasar, Hiper Ateş, Filo)
    if (this.game.state === 'PLAYING' && this.game.buffs) {
      const b = this.game.buffs;
      const tags = [];
      if (b.xp2x > 0) tags.push({ txt: `2X XP ${Math.ceil(b.xp2x)}s`, col: '#45e5ff' });
      if (b.magnet20 > 0) tags.push({ txt: `🧲+20% ${Math.ceil(b.magnet20)}s`, col: '#ffe047' });
      if (b.dmg2x > 0) tags.push({ txt: `2X DMG ${Math.ceil(b.dmg2x)}s`, col: '#ff8a3d' });
      if (b.hyperFire > 0) tags.push({ txt: `2X HIZ ${Math.ceil(b.hyperFire)}s`, col: '#ffea55' });
      if (b.tempWingmen > 0) tags.push({ txt: `+2 JET ${Math.ceil(b.tempWingmen)}s`, col: '#5ce1ff' });
      for (let i = 0; i < tags.length; i++) {
        this.drawTextOutlined(ctx, tags[i].txt, 18, 166 + i * 18, 11.5, tags[i].col, 'left', 3, true);
      }
    }

  // Sağ Kenar Bonus Teklif İkonu (Çarpı yok, 30 sn maskeli geri sayım barı + ilk 6 sn "BONUS →")
    if (this.game.state === 'PLAYING' && this.game.activeOffer) {
      this.drawRightOfferBadge(ctx, this.game.activeOffer);
    }

    // XP Kristali Otomatik Mıknatıs İpucu (Her bölümde 1 kez, seviye göstergesi altında yanıp sönen 5 sn bildirim)
    if (this.game.xpHintTimer > 0 && this.game.state === 'PLAYING') {
      const t = this.game.xpHintTimer; // 5.0 -> 0.0
      const elapsed = 5.0 - t;
      let hintAlpha = 1;
      if (elapsed < 1.8) {
        hintAlpha = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 8.5));
      } else if (t < 0.7) {
        hintAlpha = t / 0.7;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, hintAlpha));
      this.drawTextOutlined(ctx, window.I18N.t('XP_MANUAL_HINT'), 18, 146, 12.5, '#ffe047', 'left', 3.5);
      ctx.restore();
    }

    // =========================================================================
    // 2) SAĞ ÜST KLASİK BUTONLAR (ui_button)
    // =========================================================================
    this.drawSpriteButton(ctx, this.btnPause, '||', '#eaf4ff', 17);
    this.drawSpriteButton(ctx, this.btnLang, window.I18N.lang, '#ffe066', 14);

    // 3 Kademeli Ses Butonu: 0 = Tümü Açık, 1 = Müzik Kapalı (Sağ Çapraz Kırmızı Çizgi /), 2 = Tümü Kapalı (Kırmızı Çarpı X)
    const sMode = (window.AudioManager && window.AudioManager.soundMode) || 0;
    this.drawSpriteButton(ctx, this.btnMute, '🔊', sMode === 0 ? '#6dff5c' : (sMode === 1 ? '#ffe066' : '#ff6b5b'), 16);
    if (sMode >= 1) {
      const mx = this.btnMute.x;
      const my = this.btnMute.y;
      const r = 13;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#ff2b2b';
      ctx.lineWidth = 4.2;
      // 1. Kademe (Müzik Kapalı): Sağ çapraz kırmızı çizgi (/)
      ctx.beginPath();
      ctx.moveTo(mx - r, my + r);
      ctx.lineTo(mx + r, my - r);
      // 2. Kademe (Tüm Sesler Kapalı): Sol çapraz kırmızı çizgi (\) eklenip kırmızı çarpı (X) olur
      if (sMode >= 2) {
        ctx.moveTo(mx - r, my - r);
        ctx.lineTo(mx + r, my + r);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (!this.isNativeAndroid) {
      window.Atlas.draw(ctx, 'ui_button', this.btnFull.x, this.btnFull.y, this.btnFull.w, this.btnFull.h);
      ctx.save();
      ctx.strokeStyle = '#d8ecff';
      ctx.lineWidth = 2.4;
      const fx = this.btnFull.x;
      const fy = this.btnFull.y;
      const s = 9;
      ctx.beginPath();
      ctx.moveTo(fx - s, fy - s + 5); ctx.lineTo(fx - s, fy - s); ctx.lineTo(fx - s + 5, fy - s);
      ctx.moveTo(fx + s - 5, fy - s); ctx.lineTo(fx + s, fy - s); ctx.lineTo(fx + s, fy - s + 5);
      ctx.moveTo(fx - s, fy + s - 5); ctx.lineTo(fx - s, fy + s); ctx.lineTo(fx - s + 5, fy + s);
      ctx.moveTo(fx + s - 5, fy + s); ctx.lineTo(fx + s, fy + s); ctx.lineTo(fx + s, fy + s - 5);
      ctx.stroke();
      ctx.restore();
    }

    // =========================================================================
    // 3) BOSS CAN BARI VE "WARNING" UYARI EKRANI
    // =========================================================================
    if (wd.bossWarningTimer > 0) {
      const pulse = 0.55 + Math.sin(wd.bossWarningTimer * 14) * 0.45;
      ctx.save();
      ctx.fillStyle = `rgba(190, 18, 28, ${0.75 * pulse})`;
      ctx.translate(0, this.midOff);
      ctx.fillRect(0, 390, window.GAME_CONFIG.WIDTH, 96);
      ctx.fillStyle = '#ffe047';
      ctx.fillRect(0, 390, window.GAME_CONFIG.WIDTH, 6);
      ctx.fillRect(0, 480, window.GAME_CONFIG.WIDTH, 6);
      this.drawTextFitted(
        ctx,
        window.I18N.t('WARNING_BOSS'),
        window.GAME_CONFIG.WIDTH * 0.5,
        438,
        20,
        500,
        '#ffffff',
        5
      );
      ctx.restore();
    }

    if (wd.bossActive && !wd.bossActive.dying) {
      const b = wd.bossActive;
      const bRatio = Math.max(0, b.hp / b.maxHp);
      const bx = 135;
      const by = 140;
      const bw = 270;
      this.drawTextOutlined(ctx, window.I18N.t('BOSS_NAME'), 270, by - 11, 12, '#ff6b5b', 'center', 3.5);
      this.drawSlantedBar(ctx, bx, by, bw, 16, 6, 'rgba(25, 10, 16, 0.92)', '#e82c2c', bRatio, '#ffb8b0');
      // Faz çentikleri (BOSS_PHASES: %65 ve %30)
      const phs = window.GAME_CONFIG.BOSS_PHASES;
      ctx.save();
      for (let i = 0; i < phs.length; i++) {
        const nx = bx + 6 + (bw - 6) * phs[i] - 3; // eğik barın orta hattı
        ctx.fillStyle = '#ffd24a';
        ctx.strokeStyle = 'rgba(40, 20, 0, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(nx - 4, by - 4); ctx.lineTo(nx + 4, by - 4); ctx.lineTo(nx, by + 3); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillRect(nx - 1, by, 2, 16);
      }
      ctx.restore();
    }

    // Boss faz geçiş bildirimi (FAZ 2! / ÖFKE!)
    const pn = this.game.bossPhaseNotice;
    if (pn && pn.timer > 0) {
      const k = pn.timer / pn.max;
      const pop = 1 + Math.max(0, (k - 0.85) / 0.15) * 0.35;
      ctx.save();
      ctx.globalAlpha = Math.min(1, k * 2.5);
      ctx.translate(270, 182);
      ctx.scale(pop, pop);
      this.drawTextOutlined(ctx, window.I18N.t(pn.phase >= 3 ? 'BOSS_PHASE3' : 'BOSS_PHASE2'), 0, 0, 22,
        pn.phase >= 3 ? '#ff3b2e' : '#ffd24a', 'center', 5);
      ctx.restore();
    }

    // =========================================================================
    // 3b) BÖLÜM GEÇİŞİ KARARMA / AÇILMA PERDESİ ("BÖLÜM 2", "BÖLÜM 3"...)
    // =========================================================================
    if (this.game.stageTransition && this.game.stageTransition.alpha > 0.01) {
      const tr = this.game.stageTransition;
      ctx.save();
      ctx.fillStyle = `rgba(3, 8, 18, ${tr.alpha.toFixed(3)})`;
      ctx.fillRect(0, 0, window.GAME_CONFIG.WIDTH, window.GAME_CONFIG.HEIGHT);
      if ((tr.phase === 'hold' || tr.phase === 'in') && this.game.state === 'PLAYING') {
        const stInfo = window.StageThemes ? window.StageThemes.getStage(tr.nextStage) : null;
        const isTr = window.I18N.lang === 'TR';
        const stName = stInfo ? (isTr ? stInfo.nameTR : stInfo.nameEN) : '';
        ctx.globalAlpha = tr.alpha;
        this.drawTextFitted(
          ctx,
          `${window.I18N.t('STAGE')} ${tr.nextStage}`,
          window.GAME_CONFIG.WIDTH * 0.5,
          420 + this.midOff,
          44,
          480,
          '#ffe047',
          8
        );
        if (stName) {
          this.drawTextFitted(
            ctx,
            stName,
            window.GAME_CONFIG.WIDTH * 0.5,
            474 + this.midOff,
            20,
            480,
            '#68e4ff',
            5
          );
        }
      }
      ctx.restore();
    }

    // =========================================================================
    // 4) EKRAN MODALLARI (MENU, PRESTIGE, PRESTIGE_EXTRA, BOSS_LOOT, OFFER_MODAL, LEVELUP, PAUSED, GAMEOVER)
    // =========================================================================
    if (this.game.state === 'MENU') {
      this.drawMenuOverlay(ctx);
    } else if (this.game.state === 'START_PRESTIGE_CHOICE') {
      this.drawStartPrestigeChoiceOverlay(ctx);
    } else if (this.game.state === 'PRESTIGE') {
      this.drawPrestigeOverlay(ctx);
    } else if (this.game.state === 'PRESTIGE_EXTRA') {
      this.drawPrestigeExtraOverlay(ctx);
    } else if (this.game.state === 'BOSS_LOOT') {
      this.drawBossLootOverlay(ctx);
    } else if (this.game.state === 'OFFER_MODAL') {
      this.drawOfferModalOverlay(ctx);
    } else if (this.game.state === 'LEVELUP') {
      this.drawLevelUpOverlay(ctx);
    } else if (this.game.state === 'PAUSED') {
      this.drawPauseOverlay(ctx);
    } else if (this.game.state === 'GAMEOVER') {
      this.drawGameOverOverlay(ctx);
    }
  }

  // Teklif barı görsel doluluk: toplam süre aynı, azalma 3 kademeli (OFFER_BAR_CURVE: ilk yarı hızlı, sonra yavaş, son %10 en yavaş)
  offerBarRatio(timer, maxTimer) {
    const tFrac = 1 - Math.max(0, Math.min(1, timer / Math.max(1, maxTimer))); // geçen süre oranı
    const curve = window.GAME_CONFIG.OFFER_BAR_CURVE;
    for (let i = 1; i < curve.length; i++) {
      const [b0, t0] = curve[i - 1];
      const [b1, t1] = curve[i];
      if (tFrac <= t1) {
        const u = (tFrac - t0) / Math.max(1e-6, t1 - t0);
        return 1 - (b0 + (b1 - b0) * u);
      }
    }
    return 0;
  }

  // Düşük can kırmızı kenar nabzı (hafif)
  drawLowHpPulse(ctx, hpRatio) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    const t = performance.now() / 1000;
    const danger = 1 - hpRatio / window.GAME_CONFIG.LOW_HP_WARN; // 0..1
    const a = (0.16 + danger * 0.14) * (0.55 + 0.45 * Math.sin(t * 6.5));
    ctx.save();
    const g = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.38, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    g.addColorStop(0, 'rgba(255, 0, 0, 0)');
    g.addColorStop(1, `rgba(255, 20, 20, ${Math.max(0, a).toFixed(3)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Sağ Kenar Bonus Teklif İkonu + Altında Maskeli 30 sn Geri Sayım Barı + İlk 6 sn "BONUS" & Sarı Ok
  drawRightOfferBadge(ctx, off) {
    const r = this.btnRightOffer;
    const pulse = 1 + Math.sin(off.age * 5.5) * 0.05;
    const ratio = this.offerBarRatio(off.timer, off.maxTimer);

    ctx.save();
    // İlk 6 saniyede solunda dikkat çekici "BONUS" + parlak sarı ok (offer_arrow)
    if (off.age < 6.0) {
      const bob = Math.sin(off.age * 9) * 5;
      const fade = off.age > 5.0 ? (6.0 - off.age) : 1;
      ctx.save();
      ctx.globalAlpha = fade;
      const arrowDrawn = window.Atlas.draw(ctx, 'offer_arrow', r.x - 54 + bob, r.y - 6, 38, 30);
      this.drawTextOutlined(
        ctx,
        arrowDrawn ? 'BONUS' : window.I18N.t('BONUS_ARROW'),
        r.x - (arrowDrawn ? 78 : 42) + bob,
        r.y - 6,
        13.5,
        '#ffe047',
        'right',
        4
      );
      ctx.restore();
    }

    // Yeni yüksek kaliteli bonus ikonu (çarpı yok)
    ctx.save();
    ctx.translate(r.x, r.y - 6);
    ctx.scale(pulse, pulse);
    const iconDrawn = window.Atlas.draw(ctx, off.icon || 'offer_skill', 0, 0, 62, 62);
    if (!iconDrawn) {
      window.Atlas.draw(ctx, 'can_skill_gold', 0, 0, 50, 50);
    }
    ctx.restore();

    // Altında Maskeli 30 sn Geri Sayım Barı (offer_bar_empty + clip maskeli offer_bar_full)
    const bw = 74;
    const bh = 22;
    const bx = r.x - bw * 0.5;
    const by = r.y + 32;
    const barDrawn = window.Atlas.draw(ctx, 'offer_bar_empty', r.x, by, bw, bh);
    if (barDrawn) {
      if (ratio > 0) {
        const innerPad = bw * 0.09;
        const fillW = (bw - innerPad * 2) * ratio;
        ctx.save();
        ctx.beginPath();
        ctx.rect(bx + innerPad, by - bh * 0.5, fillW, bh);
        ctx.clip();
        window.Atlas.draw(ctx, 'offer_bar_full', r.x, by, bw, bh);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = 'rgba(8, 16, 30, 0.92)';
      ctx.fillRect(bx, by - 5, bw, 10);
      ctx.fillStyle = ratio > 0.3 ? '#ffe047' : '#ff5c4d';
      ctx.fillRect(bx, by - 5, bw * ratio, 10);
    }
    ctx.restore();
  }

  // Ortalanmış Kutu İskeleti (Prestij, Boss Ganimeti, Sağ Teklif Kutusu)
  drawModalCard(ctx, iconFrame, title, subtitle, desc, subColor = '#6dff5c') {
    const W = window.GAME_CONFIG.WIDTH;
    const bx = W * 0.5 - 216;
    const by = 225 + this.midOff;
    const bw = 432;
    const bh = 266;
    if (!window.Atlas.draw9(ctx, 'ui_panel_v2', bx + bw * 0.5, by + bh * 0.5, bw, bh, 40)) {
      ctx.fillStyle = 'rgba(14, 34, 62, 0.96)';
      ctx.strokeStyle = '#ffe047';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 18) : ctx.rect(bx, by, bw, bh);
      ctx.fill();
      ctx.stroke();
    }

    window.Atlas.draw(ctx, iconFrame || 'emblem_offer_v2', W * 0.5, by + 64, 112, 112);
    this.drawTextFitted(ctx, title, W * 0.5, by + 138, 25, 390, '#ffe047', 6);
    if (subtitle) {
      this.drawTextFitted(ctx, subtitle, W * 0.5, by + 174, 18, 390, subColor, 4.5);
    }
    if (desc) {
      this.drawWrappedText(ctx, desc, W * 0.5, by + (subtitle ? 208 : 184), 376, 20, 13.5, '#dbeeff', false);
    }
  }

  // Oyun Başında Kaldığın Prestijden Başla (Reklam) / En Baştan Başla (Ücretsiz) Ekranı
  drawStartPrestigeChoiceOverlay(ctx) {
    const best = this.game.savedPrestigeOffer || (this.game.loadBestPrestige && this.game.loadBestPrestige());
    if (!best) return;
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    const isTr = window.I18N.lang === 'TR';
    const tierIdx = Math.min(window.PRESTIGE_PLANES.length - 1, best.prestigeCount || 1);
    const shipIcon = `player_pr${tierIdx}_center`;

    ctx.save();
    ctx.fillStyle = 'rgba(4, 12, 24, 0.88)';
    ctx.fillRect(0, 0, W, H);

    const sub = isTr
      ? `PRESTİJ ${best.prestigeCount} · BÖLÜM ${best.stage} (${best.mult}x GÜÇ)`
      : `PRESTIGE ${best.prestigeCount} · STAGE ${best.stage} (${best.mult}x POWER)`;
    const desc = isTr
      ? `Reklam izle, doğrudan Bölüm ${best.stage}'den ${best.mult}x can & saldırı + 3 yetenekle başla!`
      : `Watch an ad to jump straight to Stage ${best.stage} with ${best.mult}x HP & Attack + 3 skills!`;

    this.drawModalCard(
      ctx,
      shipIcon,
      window.I18N.t('PRESTIGE_RESUME_TITLE'),
      sub,
      desc,
      '#6dff5c'
    );

    const adBtnTxt = isTr
      ? `🎬 PRESTİJ ${best.prestigeCount} (BÖLÜM ${best.stage})`
      : `🎬 PRESTIGE ${best.prestigeCount} (STAGE ${best.stage})`;
    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', 'icon_video_ad', adBtnTxt, '#ffffff', 16.5);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', null, window.I18N.t('PRESTIGE_RESUME_FREE'), '#ffffff', 16);
    ctx.restore();
  }

  // Sağ Kenar Teklif Kutusu (Oyun Durmuş)
  drawOfferModalOverlay(ctx) {
    const off = this.game.activeOffer;
    if (!off) return;
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 12, 24, 0.84)';
    ctx.fillRect(0, 0, W, H);

    this.drawModalCard(
      ctx,
      off.icon,
      window.I18N.t(off.titleKey),
      '',
      window.I18N.t(off.descKey),
      off.color || '#ffe047'
    );

    const adLabel = off.adType === 'quick' ? window.I18N.t('QUICK_AD_BTN') : window.I18N.t('WATCH_AD_BTN');
    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', off.adType === 'quick' ? 'icon_quick_ad' : 'icon_video_ad', adLabel, '#ffffff', 18);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', null, window.I18N.t('DECLINE_BTN'), '#ffffff', 17);
    ctx.restore();
  }

  // Her Boss Sonrası Ganimet Kutusu
  drawBossLootOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 12, 24, 0.86)';
    ctx.fillRect(0, 0, W, H);

    this.drawModalCard(
      ctx,
      'offer_loot',
      window.I18N.t('BOSS_LOOT_TITLE'),
      '+1 YETENEK · +100% CAN',
      window.I18N.t('BOSS_LOOT_DESC'),
      '#6dff5c'
    );

    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', 'icon_video_ad', window.I18N.t('BOSS_LOOT_BTN'), '#ffffff', 18);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', null, window.I18N.t('SKIP_BTN'), '#ffffff', 18);
    ctx.restore();
  }

  // Prestij 3 Yetenek Seçimi Sonrası +2 Ekstra Yetenek Kutusu
  drawPrestigeExtraOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 14, 0.96)';
    ctx.fillRect(0, 0, W, H);

    this.drawModalCard(
      ctx,
      'offer_skill',
      window.I18N.t('PRESTIGE_EXTRA_TITLE'),
      '+2 EKSTRA YETENEK',
      window.I18N.t('PRESTIGE_EXTRA_DESC'),
      '#6dff5c'
    );

    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', 'icon_video_ad', window.I18N.t('PRESTIGE_EXTRA_BTN'), '#ffffff', 18);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', null, window.I18N.t('DECLINE_BTN'), '#ffffff', 17);
    ctx.restore();
  }

  // =========================================================================
  // HER PRESTIGE_EVERY (5) BOSS'TA (6, 11, 16...) PRESTİJ EKRANI (Ücretsiz BaseX veya Reklamla +1X)
  // =========================================================================
  drawPrestigeOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    const isTr = window.I18N.lang === 'TR';
    const baseM = this.game.getPrestigeBaseMult ? this.game.getPrestigeBaseMult() : 4;
    const adM = baseM + 1;

    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 14, 0.96)';
    ctx.fillRect(0, 0, W, H);

    this.drawModalCard(
      ctx,
      'emblem_prestige_v2',
      `${window.I18N.t('PRESTIGE_TITLE')} (${window.I18N.t('STAGE')} ${this.game.waveDirector.stage})`,
      isTr ? `${baseM}x ÜCRETSİZ  ·  ${adM}x REKLAMLA` : `${baseM}x FREE  ·  ${adM}x WITH AD`,
      window.I18N.t('PRESTIGE_DESC'),
      '#6dff5c'
    );

    const adBtnTxt = isTr ? `🎬 ${adM}x CAN & SALDIRI` : `🎬 ${adM}x HP & ATTACK`;
    const freeBtnTxt = isTr ? `${baseM}x CAN & SALDIRI (ÜCRETSİZ)` : `${baseM}x HP & ATTACK (FREE)`;
    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', 'icon_video_ad', adBtnTxt, '#ffffff', 17.5);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', null, freeBtnTxt, '#ffffff', 16.5);
    ctx.restore();
  }

  // =========================================================================
  // ARCHERO TARZI 3'LÜ ISPANAK KUTUSU YETENEK SEÇİM EKRANI
  // =========================================================================
  drawLevelUpOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    const choices = this.game.levelUpChoices || [];
    const isTr = window.I18N.lang === 'TR';

    ctx.save();
    ctx.fillStyle = this.game.prestigeSelecting ? 'rgba(2, 6, 14, 0.96)' : 'rgba(4, 12, 26, 0.84)';
    ctx.fillRect(0, 0, W, H);

    const headerY = 278 + this.midOff;
    this.drawTextFitted(
      ctx,
      `${window.I18N.t('LEVEL_UP_TITLE')} (${window.I18N.t('XP_LABEL')} ${this.game.level})`,
      W * 0.5,
      headerY + 12,
      26,
      500,
      '#ffe047',
      6
    );
    this.drawTextFitted(
      ctx,
      window.I18N.t('LEVEL_UP_SUB'),
      W * 0.5,
      headerY + 44,
      14,
      500,
      '#68e4ff',
      4
    );

    for (let i = 0; i < 3; i++) {
      const sk = choices[i];
      if (!sk) continue;
      const card = this.skillCards[i];
      const info = isTr ? sk.tr : sk.en;
      const curLvl = (this.game.player.skills && this.game.player.skills[sk.id]) || 0;
      const maxLvl = sk.max || 1;

      // Kart çerçevesi: üstte başlık bandı (etiket), altında nadirlik renkli kurdele (seviye)
      const top = card.y - card.h * 0.5;
      const rarityCard = window.SkillSystem.RARITY_CARD[sk.rarity] || 'ui_card_v2';
      if (!window.Atlas.draw(ctx, rarityCard, card.x, card.y, card.w, card.h) &&
          !window.Atlas.draw(ctx, 'ui_card_v2', card.x, card.y, card.w, card.h)) {
        window.Atlas.draw(ctx, 'ui_skill_card', card.x, card.y, card.w, card.h);
      }
      this.drawTextFitted(ctx, info.tag, card.x, top + card.h * 0.11, 10, card.w - 26, sk.color || '#ffe047', 3);

      // Kurdele yazısı: seviyeli yeteneklerde "N. SEVİYE", tek seferliklerde "ÖZEL GÜÇ"
      const lvlLabel = maxLvl > 1
        ? (isTr ? `${curLvl + 1}. SEVİYE` : `LEVEL ${curLvl + 1}`)
        : (isTr ? 'ÖZEL GÜÇ' : 'UNIQUE PERK');
      this.drawTextFitted(ctx, lvlLabel, card.x, top + card.h * 0.235, 12.5, card.w - 40, '#ffffff', 3.5);

      // Tekil Ispanak Konservesi (İçinden direkt o özelliğin gücü çıkan tek görsel)
      const canY = card.y - 10;
      window.Atlas.draw(ctx, sk.can || 'can_heal', card.x, canY, 84, 84);

      this.drawWrappedText(ctx, info.name, card.x, card.y + 48, card.w - 20, 16, 12, '#ffffff', true);
      let descText = window.SkillSystem.describe(this.game.player, sk, info.desc);
      if (sk.id === 'max_hp_boost') {
        const curMax = Math.max(1, Math.round(this.game.player.maxHp || 100));
        const addMax = Math.max(10, Math.round(curMax * 0.10));
        const healAmt = Math.max(15, Math.round((curMax + addMax) * 0.15));
        descText = isTr
          ? `Maksimum Canı +%10 (+${addMax}) artırır ve +%15 (+${healAmt}) iyileştirir!`
          : `Increases Max HP by +10% (+${addMax}) and heals +15% (+${healAmt})!`;
      }
      this.drawWrappedText(ctx, descText, card.x, card.y + 80, card.w - 22, 14, 10.5, '#bfe3ff', false);
    }

    this.drawTextFitted(
      ctx,
      window.I18N.t('TAP_TO_SELECT'),
      W * 0.5,
      660 + this.midOff,
      13.5,
      490,
      '#6dff5c',
      4
    );

    if (!this.game.levelUpRerolled) {
      this.drawIconActionButton(ctx, this.btnReroll, 'btn_blue', 'icon_quick_ad', window.I18N.t('REROLL_AD_BTN'), '#ffe066', 15, 'offer_reroll');
    }
    if (this.game.isFiveLevelBonus) {
      this.drawIconActionButton(ctx, this.btnTakeAll3, 'btn_green', 'offer_takeall3', window.I18N.t('TAKE_ALL_3_BTN'), '#ffffff', 15);
    }

    ctx.restore();
  }

  // Ana Sayfa (Eski Klasik Görünüm ve Buton)
  drawMenuOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 12, 24, 0.72)';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(0, this.midOff);

    window.Atlas.draw(ctx, 'boss_dreadnought', W * 0.5, 210, 210, 175);
    window.Atlas.draw(ctx, 'emblem_title_v2', W * 0.5 + 145, 345, 70, 70, { rotation: 0.14 });

    this.drawTextOutlined(ctx, 'POPEYE 1929', W * 0.5, 345, 36, '#ffe047', 'center', 7);
    this.drawTextFitted(ctx, window.I18N.t('SUBTITLE'), W * 0.5, 386, 15, 480, '#68e4ff', 4);

    const lines = window.I18N.t('CONTROL_HINT').split('\n');
    for (let i = 0; i < lines.length; i++) {
      this.drawTextFitted(ctx, lines[i], W * 0.5, 438 + i * 24, 13, 490, '#dbeeff', 3.5);
    }

    ctx.restore();
    this.drawSpriteButton(ctx, this.btnPrimary, window.I18N.t('START_BTN'), '#ffe047', 21);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_green', 'icon_video_ad', window.I18N.t('STRONG_START_BTN'), '#ffffff', 16.5);
    this.drawTextFitted(ctx, window.I18N.t('STRONG_START_SUB'), W * 0.5, this.btnSecondary.y + 46, 12.5, 420, '#6dff5c', 3.5, true);

    this.drawTextOutlined(
      ctx,
      window.GAME_CONFIG.VERSION,
      W - 14,
      H - 16,
      12,
      '#8fb8de',
      'right',
      3
    );
    ctx.restore();
  }

  // Duraklatma Ekranı (Çerçevesiz Klasik Arka Plan)
  drawPauseOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    const y0 = this.pauseTop;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 12, 24, 0.82)';
    ctx.fillRect(0, 0, W, H);

    window.Atlas.draw(ctx, 'emblem_pause_v2', W * 0.5, y0 + 46, 92, 92);
    this.drawTextFitted(ctx, window.I18N.t('PAUSED'), W * 0.5, y0 + 112, 26, 460, '#ffe047', 6);

    this.drawSpriteButton(ctx, this.btnPauseResume, window.I18N.t('RESUME_BTN'), '#6dff5c', 19);
    this.drawSpriteButton(ctx, this.btnPauseRestart, window.I18N.t('RESTART_BTN'), '#ffffff', 17);

    const panelTop = this.btnPauseRestart.y + this.btnPauseRestart.h * 0.5 + 14;
    if (this.showPrivacyBtn()) {
      this.btnPrivacy.y = H - 66;
      this.drawPauseSkillsPanel(ctx, panelTop, this.btnPrivacy.y - this.btnPrivacy.h * 0.5 - 10);
      this.drawSpriteButton(ctx, this.btnPrivacy, window.I18N.t('PRIVACY_BTN'), '#bfe3ff', 13);
    } else {
      this.drawPauseSkillsPanel(ctx, panelTop, H - 40);
    }

    this.drawTextOutlined(ctx, window.GAME_CONFIG.VERSION, W - 14, H - 16, 12, '#8fb8de', 'right', 3);
    ctx.restore();
  }

  showPrivacyBtn() {
    return Boolean(window.Ads && window.Ads.needsPrivacyButton && window.Ads.needsPrivacyButton());
  }

  // Sahip olunan yetenekler: Devam butonu genişliğinde sarı kurdeleli panel; içinde kare kutucuklar.
  // Kutucuklar TILE_MAX'tan başlar, sığmayınca küçülür; panel yüksekliği içeriğe göre uzar (kaydırma yok).
  drawPauseSkillsPanel(ctx, top, maxBottom) {
    const W = window.GAME_CONFIG.WIDTH;
    const C = window.GAME_CONFIG.PAUSE_SKILLS;
    const isTr = window.I18N.lang === 'TR';
    const pl = this.game.player;
    const owned = [];
    const list = window.SkillSystem.SKILLS;
    for (let i = 0; i < list.length; i++) {
      const lvl = (pl.skills && pl.skills[list[i].id]) || 0;
      if (lvl > 0) owned.push({ sk: list[i], lvl });
    }

    const f = window.Atlas.FRAMES[C.CARD_KEY];
    const pw = this.btnPauseResume.w;
    const sc = f ? pw / f.w : 1;
    const topBand = C.CARD_TOP_SRC * sc;
    const botBand = C.CARD_BOT_SRC * sc;
    const padX = C.PAD_X_SRC * sc;
    const innerW = pw - padX * 2;
    const gap = C.GAP;
    const n = owned.length;

    // En büyük kutucuk boyutunu bul: tüm yetenekler kaydırmasız sığsın
    const maxInnerH = Math.max(0, maxBottom - top - topBand - botBand);
    let tile = C.TILE_MAX;
    let cols = 1;
    let rows = 1;
    for (; tile >= C.TILE_MIN; tile--) {
      cols = Math.max(1, Math.floor((innerW + gap) / (tile + gap)));
      rows = Math.max(1, Math.ceil(n / cols));
      if (rows * (tile + gap) - gap <= maxInnerH) break;
    }
    tile = Math.max(C.TILE_MIN, tile);
    const contentH = n > 0 ? rows * (tile + gap) - gap : 24;
    const ph = topBand + contentH + botBand;

    if (!window.Atlas.drawVSlice(ctx, C.CARD_KEY, W * 0.5, top, pw, ph, C.CARD_TOP_SRC, C.CARD_BOT_SRC)) {
      ctx.fillStyle = 'rgba(14, 34, 62, 0.96)';
      ctx.fillRect(W * 0.5 - pw * 0.5, top, pw, ph);
    }
    // Kurdele yazısı
    this.drawTextFitted(ctx, isTr ? `YETENEKLER (${n})` : `SKILLS (${n})`, W * 0.5, top + C.RIBBON_Y_SRC * sc, 15, pw - 90, '#ffffff', 3.5);

    const gridTop = top + topBand;
    if (n === 0) {
      this.drawTextFitted(ctx, isTr ? 'Henüz yetenek yok' : 'No skills yet', W * 0.5, gridTop + 10, 13, innerW, '#bfe3ff', 3, true);
      return;
    }
    // Her satır ortalanır
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const inRow = Math.min(cols, n - r * cols);
      const rowW = inRow * (tile + gap) - gap;
      const x = W * 0.5 - rowW * 0.5 + c * (tile + gap) + tile * 0.5;
      const y = gridTop + r * (tile + gap) + tile * 0.5;
      const { sk, lvl } = owned[i];
      if (!window.Atlas.drawButton9(ctx, 'navy', x, y, tile, tile)) {
        ctx.fillStyle = 'rgba(30, 60, 100, 0.9)';
        ctx.fillRect(x - tile * 0.5, y - tile * 0.5, tile, tile);
      }
      window.Atlas.draw(ctx, sk.can || 'can_heal', x, y - tile * 0.02, tile * 0.8, tile * 0.8);
      if ((sk.max || 1) > 1) {
        this.drawTextOutlined(ctx, String(lvl), x + tile * 0.42, y + tile * 0.30, Math.max(9, Math.round(tile * 0.27)), '#ffe047', 'right', 3);
      }
    }
  }

  // Ölüm (Game Over) Ekranı: Çerçevesiz Klasik Koyu Arka Plan + Kırılmış Uçak/Şapka/Çapa Rozeti + Yeni Reklam İkonlu Butonlar
  // Sıradaki prestij: kaçıncı prestij, hangi bölümde, kaç bölüm kaldı ve açılacak uçak görseli
  getNextPrestigeInfo() {
    const every = window.GAME_CONFIG.PRESTIGE_EVERY;
    const stage = (this.game.waveDirector && this.game.waveDirector.stage) || 1;
    const nextStage = stage + (every - ((stage - 1) % every));
    const nextCount = ((this.game.player && this.game.player.prestigeCount) || 0) + 1;
    const planeIdx = Math.min(window.PRESTIGE_PLANES.length - 1, nextCount);
    return { nextStage, nextCount, left: nextStage - stage, planeIdx };
  }

  drawNextPrestigeGoal(ctx, cx, cy) {
    const info = this.getNextPrestigeInfo();
    const pw = 420;
    const ph = 168;
    ctx.save();
    ctx.fillStyle = 'rgba(10, 22, 40, 0.88)';
    ctx.strokeStyle = 'rgba(255, 210, 74, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(cx - pw * 0.5, cy - ph * 0.5, pw, ph, 16);
    else ctx.rect(cx - pw * 0.5, cy - ph * 0.5, pw, ph);
    ctx.fill();
    ctx.stroke();

    // Uçak (koyu silüet + altın parıltı: henüz açılmadı)
    const frame = `player_pr${info.planeIdx}_center`;
    const fi = window.Atlas.FRAMES[frame];
    const sh = 108;
    const sw = fi ? Math.round(sh * fi.w / Math.max(1, fi.h)) : sh;
    const px = cx - pw * 0.5 + 18 + sw * 0.5;
    const t = performance.now() / 1000;
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3);
    ctx.fillStyle = '#ffd24a';
    ctx.beginPath();
    ctx.arc(px, cy, sh * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    window.Atlas.draw(ctx, frame, px, cy, sw, sh);

    const tx = px + sw * 0.5 + 16;
    const tw = cx + pw * 0.5 - tx - 14;
    this.drawTextFitted(ctx, window.I18N.t('NEXT_PRESTIGE'), tx + tw * 0.5, cy - 46, 16, tw, '#9fd8ff', 4);
    this.drawTextFitted(ctx, `P${info.nextCount}`, tx + tw * 0.5, cy - 8, 34, tw, '#ffd24a', 6);
    this.drawTextFitted(ctx, `${window.I18N.t('STAGE')} ${info.nextStage}`, tx + tw * 0.5, cy + 28, 18, tw, '#ffffff', 4);
    this.drawTextFitted(ctx, window.I18N.t('STAGES_LEFT').replace('{n}', info.left), tx + tw * 0.5, cy + 56, 15, tw, '#ff8a3d', 4);
    ctx.restore();
  }

  drawGameOverOverlay(ctx) {
    const W = window.GAME_CONFIG.WIDTH;
    const H = window.GAME_CONFIG.HEIGHT;
    ctx.save();
    ctx.fillStyle = 'rgba(14, 6, 14, 0.82)';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(0, this.midOff);

    // Kırılmış Uçak, Denizci Şapkası ve Demir Çapa Rozeti
    window.Atlas.draw(ctx, 'emblem_gameover', W * 0.5, 150, 120, 120);
    this.drawTextFitted(ctx, window.I18N.t('GAME_OVER'), W * 0.5, 238, 32, 460, '#ff5c4d', 6);
    this.drawTextFitted(
      ctx,
      `${window.I18N.t('XP_LABEL')} ${this.game.level}  ·  ${window.I18N.t('STAGE')} ${this.game.waveDirector.stage}`,
      W * 0.5,
      280,
      22,
      460,
      '#ffe047',
      5
    );

    // Ulaşılamayan sıradaki Prestij hedefi + o prestijde açılacak uçak
    this.drawNextPrestigeGoal(ctx, W * 0.5, 392);
    ctx.restore();

    // Yeni Reklam İkonlu Canlanma Butonu ve Yeniden Başla Butonu
    this.drawIconActionButton(ctx, this.btnPrimary, 'btn_green', 'icon_video_ad', window.I18N.t('REVIVE_AD_BTN'), '#ffffff', 18);
    this.drawIconActionButton(ctx, this.btnSecondary, 'btn_blue', 'icon_restart', window.I18N.t('RESTART_BTN'), '#ffffff', 18);
    ctx.restore();
  }
};
