// 50 Bölümlü (Zeminli ve Zeminsiz, Karadeliksiz) Atmosfer, Renk Paleti ve Kenar Nesnesi Motoru
window.StageThemes = {
  TOTAL_STAGES: 50,

  // 1..15 Ana Temalar (15. bölümdeki karadelik kaldırıldı)
  BASE_STAGES: [
    {
      id: 1, nameTR: 'UZAY ÜSSÜ', nameEN: 'SPACE OUTPOST',
      hasGround: false, groundType: 'none',
      skyTop: [6, 16, 32], skyMid: [11, 28, 54], skyBot: [5, 13, 26],
      nebula: 'rgba(0, 175, 255, 0.12)', starColors: ['#ffffff', '#9be8ff', '#d0e8ff'], particleType: 'stars',
      leftProps: ['wall_left_radar', 'wall_left_reactor', 'env_asteroid'],
      rightProps: ['wall_right_tower', 'wall_right_coil', 'env_asteroid'],
      bossKey: 'boss_dreadnought'
    },
    {
      id: 2, nameTR: 'HURDA TERSANESİ', nameEN: 'RUSTED SCRAPYARD',
      hasGround: true, groundType: 'scrapyard',
      skyTop: [42, 30, 24], skyMid: [54, 38, 30], skyBot: [34, 24, 18],
      plateColor: '#483b36', seamColor: '#241c18', accentColor: '#d97b24', particleType: 'sparks',
      leftProps: ['env2_scrap', 'env_girder'], rightProps: ['env2_scrap', 'env_girder'], bossKey: 'boss_1'
    },
    {
      id: 3, nameTR: 'BUHAR FABRİKASI', nameEN: 'STEAM FOUNDRY',
      hasGround: true, groundType: 'foundry',
      skyTop: [36, 40, 46], skyMid: [48, 52, 60], skyBot: [28, 32, 38],
      plateColor: '#4a5058', seamColor: '#22262b', accentColor: '#e6b82e', particleType: 'steam',
      leftProps: ['env2_furnace', 'env_girder'], rightProps: ['env2_furnace', 'wall_right_tower'], bossKey: 'boss_2'
    },
    {
      id: 4, nameTR: 'MADEN KUYUSU', nameEN: 'DEEP DRILL CHASM',
      hasGround: false, groundType: 'chasm_chains',
      skyTop: [12, 16, 24], skyMid: [20, 26, 38], skyBot: [8, 11, 18],
      nebula: 'rgba(255, 190, 40, 0.08)', starColors: ['#ffe082', '#b0bec5', '#ffffff'], particleType: 'dust',
      leftProps: ['env2_drill', 'env_asteroid'], rightProps: ['env2_drill', 'wall_left_reactor'], bossKey: 'boss_3'
    },
    {
      id: 5, nameTR: 'BUZUL VADİSİ', nameEN: 'FROZEN GLACIER',
      hasGround: true, groundType: 'snow_glacier',
      skyTop: [18, 44, 72], skyMid: [28, 66, 102], skyBot: [14, 36, 60],
      plateColor: '#265885', seamColor: '#133352', accentColor: '#8ceeff', particleType: 'snow',
      leftProps: ['env2_glacier'], rightProps: ['env2_glacier'], bossKey: 'boss_4'
    },
    {
      id: 6, nameTR: 'UYDU GÖZLEMEVİ', nameEN: 'SATELLITE DECK',
      hasGround: true, groundType: 'holo_deck',
      skyTop: [14, 26, 44], skyMid: [24, 42, 68], skyBot: [10, 20, 34],
      plateColor: '#2d3e52', seamColor: '#15202b', accentColor: '#29b6f6', particleType: 'stars',
      leftProps: ['env2_satellite', 'wall_left_radar'], rightProps: ['env2_satellite', 'wall_right_coil'], bossKey: 'boss_5'
    },
    {
      id: 7, nameTR: 'NEON SİBER ŞEHİR', nameEN: 'CYBERPUNK CITY',
      hasGround: false, groundType: 'neon_grid',
      skyTop: [12, 8, 34], skyMid: [26, 14, 64], skyBot: [8, 5, 24],
      nebula: 'rgba(255, 0, 200, 0.16)', starColors: ['#00f2ff', '#ff40e8', '#ffffff'], particleType: 'neon',
      leftProps: ['env2_neon1', 'env2_neon2'], rightProps: ['env2_neon2', 'env2_neon1'], bossKey: 'boss_6'
    },
    {
      id: 8, nameTR: 'BAKIR REAKTÖRÜ', nameEN: 'COPPER REACTOR',
      hasGround: true, groundType: 'copper_reactor',
      skyTop: [34, 24, 22], skyMid: [48, 32, 28], skyBot: [26, 18, 16],
      plateColor: '#3d3532', seamColor: '#1e1917', accentColor: '#ff7b24', particleType: 'sparks',
      leftProps: ['env2_copper', 'wall_left_reactor'], rightProps: ['env2_copper', 'wall_right_coil'], bossKey: 'boss_7'
    },
    {
      id: 9, nameTR: 'MOR NEBULA', nameEN: 'VIOLET NEBULA',
      hasGround: false, groundType: 'none',
      skyTop: [32, 10, 56], skyMid: [68, 22, 108], skyBot: [22, 6, 40],
      nebula: 'rgba(235, 80, 255, 0.24)', starColors: ['#ffccff', '#70f8ff', '#ffffff'], particleType: 'stars',
      leftProps: ['env2_meteor', 'env_asteroid'], rightProps: ['env2_meteor', 'env_asteroid'], bossKey: 'boss_8'
    },
    {
      id: 10, nameTR: 'KRİSTAL MAĞARA', nameEN: 'CRYSTAL CAVERN',
      hasGround: true, groundType: 'crystal_cave',
      skyTop: [8, 38, 36], skyMid: [16, 68, 62], skyBot: [6, 28, 26],
      plateColor: '#164a46', seamColor: '#0b2926', accentColor: '#26ffc9', particleType: 'crystals',
      leftProps: ['env2_crystal'], rightProps: ['env2_crystal'], bossKey: 'boss_9'
    },
    {
      id: 11, nameTR: 'BİYO-ASİT ORMANI', nameEN: 'BIO-ACID SWAMP',
      hasGround: true, groundType: 'bio_swamp',
      skyTop: [24, 38, 18], skyMid: [38, 58, 26], skyBot: [18, 28, 12],
      plateColor: '#385228', seamColor: '#1f2e15', accentColor: '#9dff2e', particleType: 'spores',
      leftProps: ['env2_bioroot'], rightProps: ['env2_bioroot'], bossKey: 'boss_10'
    },
    {
      id: 12, nameTR: 'BOYUT GEÇİDİ', nameEN: 'DIMENSIONAL RIFT',
      hasGround: false, groundType: 'none',
      skyTop: [26, 12, 42], skyMid: [46, 20, 74], skyBot: [18, 8, 30],
      nebula: 'rgba(180, 50, 255, 0.20)', starColors: ['#d580ff', '#ff70c8', '#ffffff'], particleType: 'spores',
      leftProps: ['env2_tendril'], rightProps: ['env2_tendril'], bossKey: 'boss_11'
    },
    {
      id: 13, nameTR: 'ANTİK RÜN TAPINAĞI', nameEN: 'ANCIENT RUNE RUINS',
      hasGround: true, groundType: 'rune_stone',
      skyTop: [24, 34, 46], skyMid: [36, 50, 66], skyBot: [18, 26, 36],
      plateColor: '#3a4b5c', seamColor: '#1d2730', accentColor: '#40f2ff', particleType: 'crystals',
      leftProps: ['env2_obelisk'], rightProps: ['env2_obelisk'], bossKey: 'boss_12'
    },
    {
      id: 14, nameTR: 'VOLKANİK LAV KANYONU', nameEN: 'VOLCANIC LAVA CANYON',
      hasGround: true, groundType: 'lava_canyon',
      skyTop: [52, 16, 8], skyMid: [88, 28, 10], skyBot: [38, 10, 4],
      plateColor: '#4a1c10', seamColor: '#ff6a00', accentColor: '#ffbe24', particleType: 'sparks',
      leftProps: ['env2_lava'], rightProps: ['env2_lava'], bossKey: 'boss_13'
    },
    {
      // 15. Bölüm: Karadelik kaldırıldı; derin yıldızlı uzay ve tesla kuleleri!
      id: 15, nameTR: 'OMEGA TESLA KULELERİ', nameEN: 'OMEGA TESLA SPIRES',
      hasGround: false, groundType: 'none',
      skyTop: [8, 14, 30], skyMid: [16, 30, 60], skyBot: [5, 8, 20],
      nebula: 'rgba(70, 150, 255, 0.18)', starColors: ['#9be8ff', '#ffe066', '#ffffff'], particleType: 'stars',
      leftProps: ['env2_teslaspire', 'wall_left_radar'], rightProps: ['env2_teslaspire', 'wall_right_coil'], bossKey: 'boss_14'
    }
  ],

  // 16..50 Bölümler İçin Temiz Renk/Atmosfer Paletleri ve Sade Çevre Kombinasyonları
  EXTRA_PALETTES: [
    { nameTR: 'KIZIL ASTEROİT',     nameEN: 'CRIMSON ASTEROID',  top: [34, 10, 14], mid: [58, 18, 24], bot: [22, 6, 10],  neb: 'rgba(255,70,70,0.14)',   pt: 'sparks',   props: ['env_asteroid', 'env2_meteor'] },
    { nameTR: 'ZÜMRÜT YÖRÜNGE',     nameEN: 'EMERALD ORBIT',     top: [6, 28, 22],  mid: [12, 48, 38], bot: [4, 18, 14],  neb: 'rgba(40,240,160,0.14)',  pt: 'crystals', props: ['env2_satellite', 'wall_left_radar'] },
    { nameTR: 'ALTIN BULUTSU',      nameEN: 'GOLDEN NEBULA',     top: [36, 26, 8],  mid: [58, 42, 14], bot: [24, 16, 5],  neb: 'rgba(255,205,55,0.14)',  pt: 'stars',    props: ['env2_obelisk', 'env_asteroid'] },
    { nameTR: 'KUTUP FIRTINASI',    nameEN: 'POLAR STORM',       top: [12, 32, 54], mid: [20, 52, 82], bot: [8, 22, 38],  neb: 'rgba(120,220,255,0.14)', pt: 'snow',     props: ['env2_glacier', 'env2_crystal'] },
    { nameTR: 'GECE FİLOSU',        nameEN: 'NIGHT ARMADA',      top: [10, 12, 28], mid: [18, 22, 48], bot: [6, 8, 18],   neb: 'rgba(90,120,255,0.14)',  pt: 'stars',    props: ['wall_right_tower', 'wall_left_reactor'] },
    { nameTR: 'KIZGIN DEMİR HATTI', nameEN: 'MOLTEN IRON LINE',  top: [44, 18, 10], mid: [68, 28, 14], bot: [30, 12, 6],  neb: 'rgba(255,110,30,0.14)',  pt: 'sparks',   props: ['env2_furnace', 'env2_copper'] },
    { nameTR: 'TURKUAZ GEÇİT',      nameEN: 'TURQUOISE RIFT',    top: [6, 32, 42],  mid: [12, 54, 68], bot: [4, 20, 28],  neb: 'rgba(0,225,255,0.15)',   pt: 'stars',    props: ['env2_teslaspire', 'env2_crystal'] },
    { nameTR: 'AMETİST BOŞLUK',     nameEN: 'AMETHYST VOID',     top: [26, 8, 44],  mid: [46, 16, 76], bot: [16, 5, 28],  neb: 'rgba(195,70,255,0.16)',  pt: 'spores',   props: ['env2_meteor', 'env2_tendril'] },
    { nameTR: 'ÇELİK TERSANE',      nameEN: 'STEEL DOCKYARD',    top: [24, 28, 36], mid: [38, 44, 54], bot: [16, 20, 26], neb: 'rgba(140,180,220,0.10)', pt: 'dust',     props: ['env2_scrap', 'env_girder'] },
    { nameTR: 'SİBER BULVAR',       nameEN: 'CYBER BOULEVARD',   top: [16, 8, 38],  mid: [30, 14, 68], bot: [10, 5, 24],  neb: 'rgba(255,40,190,0.15)',  pt: 'neon',     props: ['env2_neon1', 'env2_neon2'] },
    { nameTR: 'ASİT BULUTLARI',     nameEN: 'ACID CLOUDS',       top: [18, 34, 14], mid: [30, 54, 22], bot: [12, 22, 8],  neb: 'rgba(150,255,45,0.14)',  pt: 'spores',   props: ['env2_bioroot', 'env_asteroid'] },
    { nameTR: 'SAFİR KUŞAĞI',       nameEN: 'SAPPHIRE BELT',     top: [8, 20, 48],  mid: [14, 36, 78], bot: [5, 12, 32],  neb: 'rgba(60,150,255,0.16)',  pt: 'stars',    props: ['env2_satellite', 'env2_teslaspire'] }
  ],

  buildAllStages() {
    if (this.STAGES && this.STAGES.length === 50) return this.STAGES;
    const list = this.BASE_STAGES.slice();
    const bossKeys = [
      'boss_dreadnought', 'boss_1', 'boss_2', 'boss_3', 'boss_4',
      'boss_5', 'boss_6', 'boss_7', 'boss_8', 'boss_9',
      'boss_10', 'boss_11', 'boss_12', 'boss_13', 'boss_14'
    ];
    for (let id = 16; id <= 50; id++) {
      const p = this.EXTRA_PALETTES[(id - 16) % this.EXTRA_PALETTES.length];
      // Her 3 bölümden 1'i temiz tek zeminli (nebula kapalı), diğerleri temiz yıldızlı/nebulalı uzay (çift tasarım yok)
      const groundTypes = ['none', 'none', 'holo_deck', 'none', 'scrapyard', 'none', 'rune_stone'];
      const gType = groundTypes[(id - 16) % groundTypes.length];
      const isGround = gType !== 'none';
      list.push({
        id,
        nameTR: id === 50 ? 'İMPARATORLUK KALESİ' : p.nameTR,
        nameEN: id === 50 ? 'IMPERIAL CITADEL' : p.nameEN,
        hasGround: isGround,
        groundType: gType,
        skyTop: p.top,
        skyMid: p.mid,
        skyBot: p.bot,
        seamColor: '#1b2430',
        accentColor: '#ffe066',
        nebula: isGround ? null : p.neb,
        starColors: ['#ffffff', '#9be8ff', '#ffe066'],
        particleType: p.pt,
        leftProps: p.props,
        rightProps: p.props,
        bossKey: bossKeys[(id - 1) % bossKeys.length]
      });
    }
    this.STAGES = list;
    return this.STAGES;
  },

  getStage(stageNum) {
    const all = this.buildAllStages();
    const idx = (Math.max(1, stageNum) - 1) % all.length;
    return all[idx];
  },

  drawStageBackdrop(ctx, W, H, stageNum, scrollY) {
    const st = this.getStage(stageNum);
    const tileH = 240;
    const offset = Math.floor(scrollY) % tileH;

    ctx.save();

    if (st.groundType === 'scrapyard') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = st.seamColor || '#241c18';
        ctx.lineWidth = 3;
        ctx.strokeRect(40, y, W - 80, tileH);
        ctx.beginPath();
        ctx.moveTo(W * 0.5, y);
        ctx.lineTo(W * 0.5, y + tileH);
        ctx.stroke();

        ctx.fillStyle = '#1b1410';
        ctx.fillRect(50, y + 110, W - 100, 18);
        ctx.fillStyle = st.accentColor || '#d97b24';
        for (let hx = 56; hx < W - 110; hx += 28) {
          ctx.fillRect(hx, y + 112, 14, 14);
        }
      }
    } else if (st.groundType === 'foundry') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = st.seamColor || '#22262b';
        ctx.lineWidth = 3;
        ctx.strokeRect(36, y, W - 72, tileH);
        ctx.fillStyle = '#363b42';
        ctx.fillRect(40, y + 60, W - 80, 16);
        ctx.fillRect(40, y + 170, W - 80, 16);
        ctx.strokeRect(40, y + 60, W - 80, 16);
        ctx.strokeRect(40, y + 170, W - 80, 16);
      }
    } else if (st.groundType === 'chasm_chains') {
      ctx.strokeStyle = 'rgba(120, 135, 155, 0.32)';
      ctx.lineWidth = 4;
      for (let y = (Math.floor(scrollY * 0.7) % 40) - 40; y < H + 40; y += 40) {
        ctx.strokeRect(118, y, 10, 24);
        ctx.strokeRect(W - 128, y + 18, 10, 24);
      }
    } else if (st.groundType === 'snow_glacier') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = 'rgba(160, 235, 255, 0.28)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(90, y + 30);
        ctx.lineTo(220, y + 95);
        ctx.lineTo(175, y + 180);
        ctx.moveTo(390, y + 50);
        ctx.lineTo(295, y + 140);
        ctx.lineTo(360, y + 210);
        ctx.stroke();

        ctx.fillStyle = 'rgba(220, 248, 255, 0.12)';
        ctx.beginPath();
        ctx.ellipse(190, y + 110, 75, 32, 0.2, 0, Math.PI * 2);
        ctx.ellipse(350, y + 185, 65, 26, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (st.groundType === 'holo_deck') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = 'rgba(41, 182, 246, 0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(65, y + 12, W - 130, tileH - 24);
        ctx.beginPath();
        ctx.moveTo(W * 0.5, y);
        ctx.lineTo(W * 0.5, y + tileH);
        ctx.stroke();
      }
    } else if (st.groundType === 'neon_grid') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.fillStyle = 'rgba(0, 242, 255, 0.22)';
        ctx.fillRect(165, y + 20, 4, 90);
        ctx.fillStyle = 'rgba(255, 0, 200, 0.22)';
        ctx.fillRect(W - 169, y + 110, 4, 90);
      }
    } else if (st.groundType === 'copper_reactor') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = '#1c1614';
        ctx.lineWidth = 3;
        ctx.strokeRect(48, y, W - 96, tileH);
        ctx.fillStyle = 'rgba(255, 115, 25, 0.35)';
        ctx.fillRect(95, y + 85, W - 190, 12);
      }
    } else if (st.groundType === 'crystal_cave') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.fillStyle = 'rgba(38, 255, 201, 0.10)';
        ctx.beginPath();
        ctx.moveTo(120, y);
        ctx.lineTo(260, y + tileH);
        ctx.lineTo(390, y + tileH);
        ctx.lineTo(240, y);
        ctx.closePath();
        ctx.fill();
      }
    } else if (st.groundType === 'bio_swamp') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.fillStyle = 'rgba(157, 255, 46, 0.18)';
        ctx.beginPath();
        ctx.ellipse(205, y + 80, 62, 34, 0.15, 0, Math.PI * 2);
        ctx.ellipse(335, y + 185, 54, 28, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (st.groundType === 'rift_veins') {
      ctx.strokeStyle = 'rgba(195, 75, 255, 0.32)';
      ctx.lineWidth = 3;
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.beginPath();
        ctx.moveTo(60, y + 30);
        ctx.quadraticCurveTo(270, y + 90, W - 60, y + 40);
        ctx.moveTo(70, y + 150);
        ctx.quadraticCurveTo(270, y + 210, W - 70, y + 160);
        ctx.stroke();
      }
    } else if (st.groundType === 'rune_stone') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.strokeStyle = '#1b242e';
        ctx.lineWidth = 3;
        ctx.strokeRect(50, y, W - 100, tileH);
        ctx.strokeStyle = 'rgba(64, 242, 255, 0.25)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(W * 0.5, y + tileH * 0.5, 58, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (st.groundType === 'lava_canyon') {
      for (let y = offset - tileH; y < H + tileH; y += tileH) {
        ctx.fillStyle = 'rgba(255, 105, 15, 0.38)';
        ctx.beginPath();
        ctx.ellipse(W * 0.5 - 25, y + 70, 95, 42, 0.1, 0, Math.PI * 2);
        ctx.ellipse(W * 0.5 + 30, y + 185, 88, 38, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 200, 35, 0.28)';
        ctx.beginPath();
        ctx.ellipse(W * 0.5 - 25, y + 70, 52, 20, 0.1, 0, Math.PI * 2);
        ctx.ellipse(W * 0.5 + 30, y + 185, 46, 18, -0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }
};
