// Toplu Sprite Sheet / Texture Atlas Yöneticisi ve Koordinat Dilimleyici (Slicing Engine)
window.Atlas = {
  sheets: {},
  loaded: false,
  flashCanvas: null,
  flashCtx: null,

  // 10 Toplu Sprite Sheet Dosyası (Tek tek görsel yok, tamamı toplu atlas)
  SHEET_PATHS: {
    ships: 'assets/ships_atlas.png',
    items: 'assets/items_ui_atlas.png',
    vfx: 'assets/vfx_atlas.png',
    env: 'assets/env_atlas.png',
    skills: 'assets/skills_weapons_atlas.png',
    enemies2: 'assets/enemies_bullets_atlas.png',
    bosses2: 'assets/bosses_atlas.png',
    stageEnv: 'assets/stage_env_atlas.png',
    hudBar: 'assets/hud_bar_atlas.png',
    uiIcons: 'assets/ui_icons_atlas.png',
    skillCans: 'assets/skill_cans_atlas.png',
    skillCans2: 'assets/skill_cans_atlas2.png',
    skillCans3: 'assets/skill_cans_atlas3.png',
    weaponsVfxNew: 'assets/weapons_vfx_new_atlas.png',
    bonusOffers: 'assets/bonus_offers_atlas.png',
    prestigePack: 'assets/prestige_ships_bullets_atlas.png',
    bossesPack2: 'assets/bosses_pack2_atlas.png',
    bossesPack3: 'assets/bosses_pack3_atlas.png',
    finalBossEnv: 'assets/final_bosses_env_atlas.png',
    enemiesPack2: 'assets/enemies_pack2_atlas.png',
    envPack4Proj: 'assets/env_pack4_proj_atlas.png',
    playerTiers: 'assets/player_tiers_atlas.png',
    playerThrusters: 'assets/player_thrusters_atlas.png',
    playerPrestige16: 'assets/player_prestige16_atlas.png',
    uiV2: 'assets/ui_v2_atlas.png',
    uiCardsRarity: 'assets/ui_cards_rarity_atlas.png',
    wingmenPrestige16: 'assets/wingmen_prestige16_atlas.png'
  },

  // Koordinat Dilimleme Tablosu (x, y, w, h)
  FRAMES: {
    // 1. Oyuncu, Yardımcı Uçak, Bölüm 1'in 6 Düşmanı ve İlk Boss (ships_atlas.png)
    player_center:    { sheet: 'ships', x: 0,   y: 0,   w: 256, h: 256 },
    player_left:      { sheet: 'ships', x: 256, y: 0,   w: 256, h: 256 },
    player_right:     { sheet: 'ships', x: 512, y: 0,   w: 256, h: 256 },
    wingman:          { sheet: 'ships', x: 768, y: 0,   w: 256, h: 256 },

    scout_pod:        { sheet: 'ships', x: 0,   y: 256, w: 170, h: 256 },
    fang_fighter:     { sheet: 'ships', x: 170, y: 256, w: 170, h: 256 },
    squid_mech:       { sheet: 'ships', x: 340, y: 256, w: 170, h: 256 },
    heavy_gunship:    { sheet: 'ships', x: 510, y: 256, w: 170, h: 256 },
    kamikaze_dart:    { sheet: 'ships', x: 680, y: 256, w: 170, h: 256 },
    elite_cruiser:    { sheet: 'ships', x: 850, y: 256, w: 170, h: 256 },

    boss_dreadnought: { sheet: 'ships', x: 256, y: 512, w: 512, h: 512 },

    // 2. İkonlar, Güçlendirme Konserveleri ve UI (items_ui_atlas.png)
    can_hp:           { sheet: 'items', x: 0,   y: 0,   w: 256, h: 256 },
    can_2x:           { sheet: 'items', x: 256, y: 0,   w: 256, h: 256 },
    can_3x:           { sheet: 'items', x: 512, y: 0,   w: 256, h: 256 },
    can_4x:           { sheet: 'items', x: 768, y: 0,   w: 256, h: 256 },
    can_6x:           { sheet: 'items', x: 0,   y: 256, w: 256, h: 256 },
    can_wingman:      { sheet: 'items', x: 256, y: 256, w: 256, h: 256 },
    can_shield:       { sheet: 'items', x: 512, y: 256, w: 256, h: 256 },
    can_bomb:         { sheet: 'items', x: 768, y: 256, w: 256, h: 256 },
    hud_portrait:     { sheet: 'items', x: 0,   y: 512, w: 256, h: 256 },
    coin_gold:        { sheet: 'items', x: 256, y: 512, w: 256, h: 256 },
    hud_heart:        { sheet: 'items', x: 512, y: 512, w: 256, h: 256 },
    ui_button:        { sheet: 'items', x: 768, y: 512, w: 256, h: 256 },

    // 3. Mermi, Vuruş, Alev, Kalkan ve Patlama Efektleri (Yeni parlak weapons_vfx_new_atlas.png + vfx_atlas.png)
    bullet_player:     { sheet: 'weaponsVfxNew', x: 0,   y: 0,   w: 256, h: 256 },
    bullet_super:      { sheet: 'weaponsVfxNew', x: 256, y: 0,   w: 256, h: 256 },
    bullet_enemy_dart: { sheet: 'vfx', x: 512, y: 0,   w: 256, h: 256 },
    bullet_enemy_orb:  { sheet: 'vfx', x: 768, y: 0,   w: 256, h: 256 },
    spark_small:       { sheet: 'weaponsVfxNew', x: 0,   y: 768, w: 256, h: 256 },
    spark_crit:        { sheet: 'weaponsVfxNew', x: 256, y: 768, w: 256, h: 256 },
    thruster_blue:     { sheet: 'weaponsVfxNew', x: 512, y: 768, w: 256, h: 256 },
    shield_ring:       { sheet: 'weaponsVfxNew', x: 768, y: 768, w: 256, h: 256 },
    exp_1:             { sheet: 'vfx', x: 0,   y: 512, w: 256, h: 256 },
    exp_2:             { sheet: 'vfx', x: 256, y: 512, w: 256, h: 256 },
    exp_3:             { sheet: 'vfx', x: 512, y: 512, w: 256, h: 256 },
    exp_4:             { sheet: 'vfx', x: 768, y: 512, w: 256, h: 256 },

    // 4. Bölüm 1 Modüler Çevre Parçaları (env_atlas.png)
    wall_left_radar:   { sheet: 'env', x: 0,   y: 0,   w: 341, h: 342 },
    wall_left_reactor: { sheet: 'env', x: 341, y: 0,   w: 341, h: 342 },
    env_asteroid:      { sheet: 'env', x: 682, y: 0,   w: 341, h: 342 },
    wall_right_tower:  { sheet: 'env', x: 0,   y: 342, w: 341, h: 342 },
    wall_right_coil:   { sheet: 'env', x: 341, y: 342, w: 341, h: 342 },
    env_girder:        { sheet: 'env', x: 682, y: 342, w: 341, h: 342 },

    // 5. 15 Bölüm İçin Yeni Çevre Nesneleri (stage_env_atlas.png, 4x4 = 16 nesne)
    env2_scrap:        { sheet: 'stageEnv', x: 0,   y: 0,   w: 256, h: 256 },
    env2_furnace:      { sheet: 'stageEnv', x: 256, y: 0,   w: 256, h: 256 },
    env2_drill:        { sheet: 'stageEnv', x: 512, y: 0,   w: 256, h: 256 },
    env2_glacier:      { sheet: 'stageEnv', x: 768, y: 0,   w: 256, h: 256 },
    env2_satellite:    { sheet: 'stageEnv', x: 0,   y: 256, w: 256, h: 256 },
    env2_neon1:        { sheet: 'stageEnv', x: 256, y: 256, w: 256, h: 256 },
    env2_neon2:        { sheet: 'stageEnv', x: 512, y: 256, w: 256, h: 256 },
    env2_copper:       { sheet: 'stageEnv', x: 768, y: 256, w: 256, h: 256 },
    env2_meteor:       { sheet: 'stageEnv', x: 0,   y: 512, w: 256, h: 256 },
    env2_crystal:      { sheet: 'stageEnv', x: 256, y: 512, w: 256, h: 256 },
    env2_bioroot:      { sheet: 'stageEnv', x: 512, y: 512, w: 256, h: 256 },
    env2_tendril:      { sheet: 'stageEnv', x: 768, y: 512, w: 256, h: 256 },
    env2_obelisk:      { sheet: 'stageEnv', x: 0,   y: 768, w: 256, h: 256 },
    env2_lava:         { sheet: 'stageEnv', x: 256, y: 768, w: 256, h: 256 },
    env2_blackhole:    { sheet: 'stageEnv', x: 512, y: 768, w: 256, h: 256 },
    env2_teslaspire:   { sheet: 'stageEnv', x: 768, y: 768, w: 256, h: 256 },

    // 6. Archero Yetenek Silahları, Özel Konserveler, XP Kristali ve 3'lü Kart Çerçevesi (Yeni weapons_vfx_new_atlas.png + skills_weapons_atlas.png)
    proj_laser:        { sheet: 'weaponsVfxNew', x: 512, y: 48,  w: 256, h: 160 },
    proj_missile:      { sheet: 'weaponsVfxNew', x: 768, y: 0,   w: 256, h: 256 },
    proj_sawblade:     { sheet: 'weaponsVfxNew', x: 0,   y: 256, w: 256, h: 256 },
    proj_anchor:       { sheet: 'skillCans',     x: 0,   y: 0,   w: 256, h: 256 },
    proj_fireball:     { sheet: 'weaponsVfxNew', x: 256, y: 256, w: 256, h: 256 },
    proj_ice:          { sheet: 'weaponsVfxNew', x: 512, y: 256, w: 256, h: 256 },
    proj_acid:         { sheet: 'weaponsVfxNew', x: 768, y: 256, w: 256, h: 256 },
    proj_lightning:    { sheet: 'weaponsVfxNew', x: 0,   y: 512, w: 256, h: 256 },
    can_skill_red:     { sheet: 'skills', x: 0,   y: 512, w: 256, h: 256 },
    can_skill_purple:  { sheet: 'skills', x: 256, y: 512, w: 256, h: 256 },
    can_skill_gold:    { sheet: 'skills', x: 512, y: 512, w: 256, h: 256 },
    orb_drone:         { sheet: 'weaponsVfxNew', x: 512, y: 512, w: 256, h: 256 },
    ui_skill_card:     { sheet: 'skills', x: 0,   y: 768, w: 256, h: 256 },
    xp_gem:            { sheet: 'skills', x: 256, y: 768, w: 256, h: 256 },
    proj_wave:         { sheet: 'weaponsVfxNew', x: 256, y: 512, w: 256, h: 256 },
    badge_levelup:     { sheet: 'skills', x: 768, y: 768, w: 256, h: 256 },

    // 7. 20 Yeni Düşman + 10 Yeni Düşman Mermisi (enemies_bullets_atlas.png)
    e2_1:  { sheet: 'enemies2', x: 0,   y: 0,   w: 200, h: 220 },
    e2_2:  { sheet: 'enemies2', x: 200, y: 0,   w: 200, h: 220 },
    e2_3:  { sheet: 'enemies2', x: 400, y: 0,   w: 200, h: 220 },
    e2_4:  { sheet: 'enemies2', x: 600, y: 0,   w: 200, h: 220 },
    e2_5:  { sheet: 'enemies2', x: 800, y: 0,   w: 200, h: 220 },
    e2_6:  { sheet: 'enemies2', x: 0,   y: 220, w: 200, h: 220 },
    e2_7:  { sheet: 'enemies2', x: 200, y: 220, w: 200, h: 220 },
    e2_8:  { sheet: 'enemies2', x: 400, y: 220, w: 200, h: 220 },
    e2_9:  { sheet: 'enemies2', x: 600, y: 220, w: 200, h: 220 },
    e2_10: { sheet: 'enemies2', x: 800, y: 220, w: 200, h: 220 },
    e2_11: { sheet: 'enemies2', x: 0,   y: 440, w: 200, h: 220 },
    e2_12: { sheet: 'enemies2', x: 200, y: 440, w: 200, h: 220 },
    e2_13: { sheet: 'enemies2', x: 400, y: 440, w: 200, h: 220 },
    e2_14: { sheet: 'enemies2', x: 600, y: 440, w: 200, h: 220 },
    e2_15: { sheet: 'enemies2', x: 800, y: 440, w: 200, h: 220 },
    e2_16: { sheet: 'enemies2', x: 0,   y: 660, w: 200, h: 220 },
    e2_17: { sheet: 'enemies2', x: 200, y: 660, w: 200, h: 220 },
    e2_18: { sheet: 'enemies2', x: 400, y: 660, w: 200, h: 220 },
    e2_19: { sheet: 'enemies2', x: 600, y: 660, w: 200, h: 220 },
    e2_20: { sheet: 'enemies2', x: 800, y: 660, w: 200, h: 220 },

    ebul_1:  { sheet: 'enemies2', x: 0,   y: 880,  w: 200, h: 120 },
    ebul_2:  { sheet: 'enemies2', x: 200, y: 880,  w: 200, h: 120 },
    ebul_3:  { sheet: 'enemies2', x: 400, y: 880,  w: 200, h: 120 },
    ebul_4:  { sheet: 'enemies2', x: 600, y: 880,  w: 200, h: 120 },
    ebul_5:  { sheet: 'enemies2', x: 800, y: 880,  w: 200, h: 120 },
    ebul_6:  { sheet: 'enemies2', x: 0,   y: 1000, w: 200, h: 120 },
    ebul_7:  { sheet: 'enemies2', x: 200, y: 1000, w: 200, h: 120 },
    ebul_8:  { sheet: 'enemies2', x: 400, y: 1000, w: 200, h: 120 },
    ebul_9:  { sheet: 'enemies2', x: 600, y: 1000, w: 200, h: 120 },
    ebul_10: { sheet: 'enemies2', x: 800, y: 1000, w: 200, h: 120 },

    // 8. 14 Yeni Kademeli Boss (Bölüm 2..15 için boss_1..boss_14, bosses_atlas.png 5x3 grid)
    boss_1:  { sheet: 'bosses2', x: 0,    y: 0,   w: 256, h: 280 },
    boss_2:  { sheet: 'bosses2', x: 256,  y: 0,   w: 256, h: 280 },
    boss_3:  { sheet: 'bosses2', x: 512,  y: 0,   w: 256, h: 280 },
    boss_4:  { sheet: 'bosses2', x: 768,  y: 0,   w: 256, h: 280 },
    boss_5:  { sheet: 'bosses2', x: 1024, y: 0,   w: 256, h: 280 },
    boss_6:  { sheet: 'bosses2', x: 0,    y: 280, w: 256, h: 280 },
    boss_7:  { sheet: 'bosses2', x: 256,  y: 280, w: 256, h: 280 },
    boss_8:  { sheet: 'bosses2', x: 512,  y: 280, w: 256, h: 280 },
    boss_9:  { sheet: 'bosses2', x: 768,  y: 280, w: 256, h: 280 },
    boss_10: { sheet: 'bosses2', x: 1024, y: 280, w: 256, h: 280 },
    boss_11: { sheet: 'bosses2', x: 0,    y: 560, w: 256, h: 280 },
    boss_12: { sheet: 'bosses2', x: 256,  y: 560, w: 256, h: 280 },
    boss_13: { sheet: 'bosses2', x: 512,  y: 560, w: 256, h: 280 },
    boss_14: { sheet: 'bosses2', x: 768,  y: 560, w: 256, h: 280 },

    // 9. Dişli Çerçeveli Popeye Can & Seviye (XP) Bar Sistemi (hud_bar_atlas.png)
    hud_bar_full:  { sheet: 'hudBar', x: 0, y: 0,   w: 1024, h: 382 },
    hud_bar_empty: { sheet: 'hudBar', x: 0, y: 382, w: 1024, h: 382 },

    // 10. 16'lı (4x4) Özel Arayüz İkonları, Butonlar, Panel ve Rozetler (ui_icons_atlas.png)
    icon_video_ad:       { sheet: 'uiIcons', x: 256, y: 256, w: 256, h: 256 },
    icon_restart:        { sheet: 'uiIcons', x: 512, y: 256, w: 256, h: 256 },
    btn_green:           { sheet: 'uiIcons', x: 0,   y: 512, w: 256, h: 256 },
    btn_blue:            { sheet: 'uiIcons', x: 256, y: 512, w: 256, h: 256 },
    panel_modal:         { sheet: 'uiIcons', x: 768, y: 512, w: 256, h: 256 },
    emblem_gameover:     { sheet: 'uiIcons', x: 0,   y: 768, w: 256, h: 256 },
    emblem_victory:      { sheet: 'uiIcons', x: 256, y: 768, w: 256, h: 256 },
    emblem_boss_warn:    { sheet: 'uiIcons', x: 512, y: 768, w: 256, h: 256 },
    emblem_shield_heart: { sheet: 'uiIcons', x: 768, y: 768, w: 256, h: 256 },

    // 11. 16'lı (4x4)Yeni Ağır Döner Savaş Çapası ve İçinden Güç Çıkan Tekil Ispanak Konserveleri (skill_cans_atlas.png)
    proj_anchor_new:     { sheet: 'skillCans', x: 0,   y: 0,   w: 256, h: 256 },
    can_anchor:          { sheet: 'skillCans', x: 256, y: 0,   w: 256, h: 256 },
    can_multishot:       { sheet: 'skillCans', x: 512, y: 0,   w: 256, h: 256 },
    can_spread:          { sheet: 'skillCans', x: 768, y: 0,   w: 256, h: 256 },
    can_rear:            { sheet: 'skillCans', x: 0,   y: 256, w: 256, h: 256 },
    can_pierce:          { sheet: 'skillCans', x: 256, y: 256, w: 256, h: 256 },
    can_missile:         { sheet: 'skillCans', x: 512, y: 256, w: 256, h: 256 },
    can_laser:           { sheet: 'skillCans', x: 768, y: 256, w: 256, h: 256 },
    can_saw:             { sheet: 'skillCans', x: 0,   y: 512, w: 256, h: 256 },
    can_fire:            { sheet: 'skillCans', x: 256, y: 512, w: 256, h: 256 },
    can_ice:             { sheet: 'skillCans', x: 512, y: 512, w: 256, h: 256 },
    can_acid:            { sheet: 'skillCans', x: 768, y: 512, w: 256, h: 256 },
    can_lightning:       { sheet: 'skillCans', x: 0,   y: 768, w: 256, h: 256 },
    can_crit:            { sheet: 'skillCans', x: 256, y: 768, w: 256, h: 256 },
    can_heal:            { sheet: 'skillCans', x: 512, y: 768, w: 256, h: 256 },
    can_dodge:           { sheet: 'skillCans', x: 768, y: 768, w: 256, h: 256 },

    // 12. 2. Sayfa 16 Benzersiz Ispanak Yetenek Konservesi (skill_cans_atlas2.png)
    can_diagonal:        { sheet: 'skillCans2', x: 0,   y: 0,   w: 256, h: 256 },
    can_side:            { sheet: 'skillCans2', x: 256, y: 0,   w: 256, h: 256 },
    can_burst:           { sheet: 'skillCans2', x: 512, y: 0,   w: 256, h: 256 },
    can_nova:            { sheet: 'skillCans2', x: 768, y: 0,   w: 256, h: 256 },
    can_double_cal:      { sheet: 'skillCans2', x: 0,   y: 256, w: 256, h: 256 },
    can_bouncy:          { sheet: 'skillCans2', x: 256, y: 256, w: 256, h: 256 },
    can_ricochet:        { sheet: 'skillCans2', x: 512, y: 256, w: 256, h: 256 },
    can_homing:          { sheet: 'skillCans2', x: 768, y: 256, w: 256, h: 256 },
    can_shrapnel:        { sheet: 'skillCans2', x: 0,   y: 512, w: 256, h: 256 },
    can_giant:           { sheet: 'skillCans2', x: 256, y: 512, w: 256, h: 256 },
    can_supersonic:      { sheet: 'skillCans2', x: 512, y: 512, w: 256, h: 256 },
    can_knockback:       { sheet: 'skillCans2', x: 768, y: 512, w: 256, h: 256 },
    can_twin_laser:      { sheet: 'skillCans2', x: 0,   y: 768, w: 256, h: 256 },
    can_mega_laser:      { sheet: 'skillCans2', x: 256, y: 768, w: 256, h: 256 },
    can_sonic_wave:      { sheet: 'skillCans2', x: 512, y: 768, w: 256, h: 256 },
    can_barrage:         { sheet: 'skillCans2', x: 768, y: 768, w: 256, h: 256 },

    // 13. 3. Sayfa 17 Benzersiz Ispanak Yetenek Konservesi (skill_cans_atlas3.png)
    can_plasma_nuke:     { sheet: 'skillCans3', x: 0,   y: 0,   w: 256, h: 256 },
    can_storm:           { sheet: 'skillCans3', x: 256, y: 0,   w: 256, h: 256 },
    can_explosive:       { sheet: 'skillCans3', x: 512, y: 0,   w: 256, h: 256 },
    can_headshot:        { sheet: 'skillCans3', x: 768, y: 0,   w: 256, h: 256 },
    can_boss_hunter:     { sheet: 'skillCans3', x: 0,   y: 256, w: 256, h: 256 },
    can_rapid1:          { sheet: 'skillCans3', x: 256, y: 256, w: 256, h: 256 },
    can_rapid2:          { sheet: 'skillCans3', x: 512, y: 256, w: 256, h: 256 },
    can_damage1:         { sheet: 'skillCans3', x: 768, y: 256, w: 256, h: 256 },
    can_crit_dmg:        { sheet: 'skillCans3', x: 0,   y: 512, w: 256, h: 256 },
    can_berserker:       { sheet: 'skillCans3', x: 256, y: 512, w: 256, h: 256 },
    can_wingman:         { sheet: 'skillCans3', x: 512, y: 512, w: 256, h: 256 },
    can_orbital_orbs:    { sheet: 'skillCans3', x: 768, y: 512, w: 256, h: 256 },
    can_max_hp:          { sheet: 'skillCans3', x: 0,   y: 768, w: 256, h: 256 },
    can_vampiric:        { sheet: 'skillCans3', x: 256, y: 768, w: 256, h: 256 },
    can_regen:           { sheet: 'skillCans3', x: 512, y: 768, w: 256, h: 256 },
    can_phantom:         { sheet: 'skillCans3',   x: 768, y: 768, w: 256, h: 256 },
    can_xp_overdrive:    { sheet: 'envPack4Proj', x: 0,   y: 768, w: 256, h: 256 },

    // 14. 16'lı (4x4) Reklam/Bonus Teklif İkonları, Ok, Maskeli Bar ve Ateşli Fişek İzi (bonus_offers_atlas.png)
    offer_heal:          { sheet: 'bonusOffers', x: 0,   y: 0,   w: 256, h: 256 },
    offer_xp2x:          { sheet: 'bonusOffers', x: 256, y: 0,   w: 256, h: 256 },
    offer_magnet:        { sheet: 'bonusOffers', x: 512, y: 0,   w: 256, h: 256 },
    offer_dmg2x:         { sheet: 'bonusOffers', x: 768, y: 0,   w: 256, h: 256 },
    offer_hyperfire:     { sheet: 'bonusOffers', x: 0,   y: 256, w: 256, h: 256 },
    offer_wingmen:       { sheet: 'bonusOffers', x: 256, y: 256, w: 256, h: 256 },
    offer_bomb:          { sheet: 'bonusOffers', x: 512, y: 256, w: 256, h: 256 },
    offer_bossarmor:     { sheet: 'bonusOffers', x: 768, y: 256, w: 256, h: 256 },
    offer_skill:         { sheet: 'bonusOffers', x: 0,   y: 512, w: 256, h: 256 },
    offer_loot:          { sheet: 'bonusOffers', x: 256, y: 512, w: 256, h: 256 },
    offer_reroll:        { sheet: 'bonusOffers', x: 512, y: 512, w: 256, h: 256 },
    offer_takeall3:      { sheet: 'bonusOffers', x: 768, y: 512, w: 256, h: 256 },
    offer_arrow:         { sheet: 'bonusOffers', x: 0,   y: 768, w: 256, h: 256 },
    offer_bar_empty:     { sheet: 'bonusOffers', x: 256, y: 768, w: 256, h: 256 },
    offer_bar_full:      { sheet: 'bonusOffers', x: 512, y: 768, w: 256, h: 256 },
    fire_trail_seg:      { sheet: 'bonusOffers', x: 768, y: 788, w: 256, h: 216 },

    // 15. Prestij Oyuncu Uçakları (2 Kademe) + 2 Süper Wingman + 8 Yeni Düşman/Boss Mermisi (prestige_ships_bullets_atlas.png)
    player_p1_center:    { sheet: 'prestigePack', x: 0,   y: 0,   w: 256, h: 256 },
    player_p1_left:      { sheet: 'prestigePack', x: 256, y: 0,   w: 256, h: 256 },
    player_p1_right:     { sheet: 'prestigePack', x: 512, y: 0,   w: 256, h: 256 },
    wingman_p1:          { sheet: 'prestigePack', x: 768, y: 0,   w: 256, h: 256 },
    player_p2_center:    { sheet: 'prestigePack', x: 0,   y: 256, w: 256, h: 256 },
    player_p2_left:      { sheet: 'prestigePack', x: 256, y: 256, w: 256, h: 256 },
    player_p2_right:     { sheet: 'prestigePack', x: 512, y: 256, w: 256, h: 256 },
    wingman_p2:          { sheet: 'prestigePack', x: 768, y: 256, w: 256, h: 256 },
    ebul_11:             { sheet: 'prestigePack', x: 0,   y: 512, w: 256, h: 256 },
    ebul_12:             { sheet: 'prestigePack', x: 256, y: 512, w: 256, h: 256 },
    ebul_13:             { sheet: 'prestigePack', x: 512, y: 512, w: 256, h: 256 },
    ebul_14:             { sheet: 'prestigePack', x: 768, y: 512, w: 256, h: 256 },
    ebul_15:             { sheet: 'prestigePack', x: 0,   y: 768, w: 256, h: 256 },
    ebul_16:             { sheet: 'prestigePack', x: 256, y: 768, w: 256, h: 256 },
    ebul_17:             { sheet: 'prestigePack', x: 512, y: 768, w: 256, h: 256 },
    ebul_18:             { sheet: 'prestigePack', x: 768, y: 768, w: 256, h: 256 },

    // 16. Bölüm 16-31 Bossları (16 adet — bosses_pack2_atlas.png)
    boss_15:             { sheet: 'bossesPack2', x: 0,   y: 0,   w: 256, h: 256 },
    boss_16:             { sheet: 'bossesPack2', x: 256, y: 0,   w: 256, h: 256 },
    boss_17:             { sheet: 'bossesPack2', x: 512, y: 0,   w: 256, h: 256 },
    boss_18:             { sheet: 'bossesPack2', x: 768, y: 0,   w: 256, h: 256 },
    boss_19:             { sheet: 'bossesPack2', x: 0,   y: 256, w: 256, h: 256 },
    boss_20:             { sheet: 'bossesPack2', x: 256, y: 256, w: 256, h: 256 },
    boss_21:             { sheet: 'bossesPack2', x: 512, y: 256, w: 256, h: 256 },
    boss_22:             { sheet: 'bossesPack2', x: 768, y: 256, w: 256, h: 256 },
    boss_23:             { sheet: 'bossesPack2', x: 0,   y: 512, w: 256, h: 256 },
    boss_24:             { sheet: 'bossesPack2', x: 256, y: 512, w: 256, h: 256 },
    boss_25:             { sheet: 'bossesPack2', x: 512, y: 512, w: 256, h: 256 },
    boss_26:             { sheet: 'bossesPack2', x: 768, y: 512, w: 256, h: 256 },
    boss_27:             { sheet: 'bossesPack2', x: 0,   y: 768, w: 256, h: 256 },
    boss_28:             { sheet: 'bossesPack2', x: 256, y: 768, w: 256, h: 256 },
    boss_29:             { sheet: 'bossesPack2', x: 512, y: 768, w: 256, h: 256 },
    boss_30:             { sheet: 'bossesPack2', x: 768, y: 768, w: 256, h: 256 },

    // 17. Bölüm 32-47 Bossları (16 adet — bosses_pack3_atlas.png)
    boss_31:             { sheet: 'bossesPack3', x: 0,   y: 0,   w: 256, h: 256 },
    boss_32:             { sheet: 'bossesPack3', x: 256, y: 0,   w: 256, h: 256 },
    boss_33:             { sheet: 'bossesPack3', x: 512, y: 0,   w: 256, h: 256 },
    boss_34:             { sheet: 'bossesPack3', x: 768, y: 0,   w: 256, h: 256 },
    boss_35:             { sheet: 'bossesPack3', x: 0,   y: 256, w: 256, h: 256 },
    boss_36:             { sheet: 'bossesPack3', x: 256, y: 256, w: 256, h: 256 },
    boss_37:             { sheet: 'bossesPack3', x: 512, y: 256, w: 256, h: 256 },
    boss_38:             { sheet: 'bossesPack3', x: 768, y: 256, w: 256, h: 256 },
    boss_39:             { sheet: 'bossesPack3', x: 0,   y: 512, w: 256, h: 256 },
    boss_40:             { sheet: 'bossesPack3', x: 256, y: 512, w: 256, h: 256 },
    boss_41:             { sheet: 'bossesPack3', x: 512, y: 512, w: 256, h: 256 },
    boss_42:             { sheet: 'bossesPack3', x: 768, y: 512, w: 256, h: 256 },
    boss_43:             { sheet: 'bossesPack3', x: 0,   y: 768, w: 256, h: 256 },
    boss_44:             { sheet: 'bossesPack3', x: 256, y: 768, w: 256, h: 256 },
    boss_45:             { sheet: 'bossesPack3', x: 512, y: 768, w: 256, h: 256 },
    boss_46:             { sheet: 'bossesPack3', x: 768, y: 768, w: 256, h: 256 },

    // 18. Bölüm 48-50 + Omega Final Bossları & 12 Yeni Çevre Objesi (final_bosses_env_atlas.png)
    boss_47:             { sheet: 'finalBossEnv', x: 0,   y: 0,   w: 256, h: 256 },
    boss_48:             { sheet: 'finalBossEnv', x: 256, y: 0,   w: 256, h: 256 },
    boss_49:             { sheet: 'finalBossEnv', x: 512, y: 0,   w: 256, h: 256 },
    boss_50:             { sheet: 'finalBossEnv', x: 768, y: 0,   w: 256, h: 256 },
    env3_1:              { sheet: 'finalBossEnv', x: 0,   y: 256, w: 256, h: 256 },
    env3_2:              { sheet: 'finalBossEnv', x: 256, y: 256, w: 256, h: 256 },
    env3_3:              { sheet: 'finalBossEnv', x: 512, y: 256, w: 256, h: 256 },
    env3_4:              { sheet: 'finalBossEnv', x: 768, y: 256, w: 256, h: 256 },
    env3_5:              { sheet: 'finalBossEnv', x: 0,   y: 512, w: 256, h: 256 },
    env3_6:              { sheet: 'finalBossEnv', x: 256, y: 512, w: 256, h: 256 },
    env3_7:              { sheet: 'finalBossEnv', x: 512, y: 512, w: 256, h: 256 },
    env3_8:              { sheet: 'finalBossEnv', x: 768, y: 512, w: 256, h: 256 },
    env3_9:              { sheet: 'finalBossEnv', x: 0,   y: 768, w: 256, h: 256 },
    env3_10:             { sheet: 'finalBossEnv', x: 256, y: 768, w: 256, h: 256 },
    env3_11:             { sheet: 'finalBossEnv', x: 512, y: 768, w: 256, h: 256 },
    env3_12:             { sheet: 'finalBossEnv', x: 768, y: 768, w: 256, h: 256 },

    // 19. 16 Yeni Normal Düşman (enemies_pack2_atlas.png)
    e3_1:                { sheet: 'enemiesPack2', x: 0,   y: 0,   w: 256, h: 256 },
    e3_2:                { sheet: 'enemiesPack2', x: 256, y: 0,   w: 256, h: 256 },
    e3_3:                { sheet: 'enemiesPack2', x: 512, y: 0,   w: 256, h: 256 },
    e3_4:                { sheet: 'enemiesPack2', x: 768, y: 0,   w: 256, h: 256 },
    e3_5:                { sheet: 'enemiesPack2', x: 0,   y: 256, w: 256, h: 256 },
    e3_6:                { sheet: 'enemiesPack2', x: 256, y: 256, w: 256, h: 256 },
    e3_7:                { sheet: 'enemiesPack2', x: 512, y: 256, w: 256, h: 256 },
    e3_8:                { sheet: 'enemiesPack2', x: 768, y: 256, w: 256, h: 256 },
    e3_9:                { sheet: 'enemiesPack2', x: 0,   y: 512, w: 256, h: 256 },
    e3_10:               { sheet: 'enemiesPack2', x: 256, y: 512, w: 256, h: 256 },
    e3_11:               { sheet: 'enemiesPack2', x: 512, y: 512, w: 256, h: 256 },
    e3_12:               { sheet: 'enemiesPack2', x: 768, y: 512, w: 256, h: 256 },
    e3_13:               { sheet: 'enemiesPack2', x: 0,   y: 768, w: 256, h: 256 },
    e3_14:               { sheet: 'enemiesPack2', x: 256, y: 768, w: 256, h: 256 },
    e3_15:               { sheet: 'enemiesPack2', x: 512, y: 768, w: 256, h: 256 },
    e3_16:               { sheet: 'enemiesPack2', x: 768, y: 768, w: 256, h: 256 },

    // 20. 12 Yeni Çevre Objesi + 3 Özel Oyuncu Mermisi (env_pack4_proj_atlas.png)
    env4_1:              { sheet: 'envPack4Proj', x: 0,   y: 0,   w: 256, h: 256 },
    env4_2:              { sheet: 'envPack4Proj', x: 256, y: 0,   w: 256, h: 256 },
    env4_3:              { sheet: 'envPack4Proj', x: 512, y: 0,   w: 256, h: 256 },
    env4_4:              { sheet: 'envPack4Proj', x: 768, y: 0,   w: 256, h: 256 },
    env4_5:              { sheet: 'envPack4Proj', x: 0,   y: 256, w: 256, h: 256 },
    env4_6:              { sheet: 'envPack4Proj', x: 256, y: 256, w: 256, h: 256 },
    env4_7:              { sheet: 'envPack4Proj', x: 512, y: 256, w: 256, h: 256 },
    env4_8:              { sheet: 'envPack4Proj', x: 768, y: 256, w: 256, h: 256 },
    env4_9:              { sheet: 'envPack4Proj', x: 0,   y: 512, w: 256, h: 256 },
    env4_10:             { sheet: 'envPack4Proj', x: 256, y: 512, w: 256, h: 256 },
    env4_11:             { sheet: 'envPack4Proj', x: 512, y: 512, w: 256, h: 256 },
    env4_12:             { sheet: 'envPack4Proj', x: 768, y: 512, w: 256, h: 256 },
    proj_plasma_nuke:    { sheet: 'envPack4Proj', x: 256, y: 768, w: 256, h: 256 },
    proj_barrage_rocket: { sheet: 'envPack4Proj', x: 512, y: 768, w: 256, h: 256 },
    proj_nova_star:      { sheet: 'envPack4Proj', x: 768, y: 768, w: 256, h: 256 },

    // 21. 8 Kademeli Popeye Pilotlu Uçaklar (Gerçek piksel sınırlarından sıfır kesilme ile dilimlendi)
    player_t0_center:    { sheet: 'playerTiers', x: 15,  y: 15,  w: 119, h: 102 },
    player_t0_left:      { sheet: 'playerTiers', x: 155, y: 15,  w: 92,  h: 102 },
    player_t0_right:     { sheet: 'playerTiers', x: 277, y: 15,  w: 90,  h: 102 },
    wingman_t0:          { sheet: 'playerTiers', x: 401, y: 15,  w: 94,  h: 102 },
    player_t1_center:    { sheet: 'playerTiers', x: 15,  y: 134, w: 119, h: 105 },
    player_t1_left:      { sheet: 'playerTiers', x: 155, y: 134, w: 92,  h: 105 },
    player_t1_right:     { sheet: 'playerTiers', x: 277, y: 134, w: 90,  h: 105 },
    wingman_t1:          { sheet: 'playerTiers', x: 401, y: 134, w: 94,  h: 105 },
    player_t2_center:    { sheet: 'playerTiers', x: 15,  y: 254, w: 119, h: 102 },
    player_t2_left:      { sheet: 'playerTiers', x: 155, y: 254, w: 92,  h: 102 },
    player_t2_right:     { sheet: 'playerTiers', x: 277, y: 254, w: 90,  h: 102 },
    wingman_t2:          { sheet: 'playerTiers', x: 401, y: 254, w: 94,  h: 102 },
    player_t3_center:    { sheet: 'playerTiers', x: 15,  y: 374, w: 119, h: 106 },
    player_t3_left:      { sheet: 'playerTiers', x: 155, y: 374, w: 92,  h: 106 },
    player_t3_right:     { sheet: 'playerTiers', x: 277, y: 374, w: 90,  h: 106 },
    wingman_t3:          { sheet: 'playerTiers', x: 401, y: 374, w: 94,  h: 106 },
    player_t4_center:    { sheet: 'playerTiers', x: 15,  y: 495, w: 119, h: 106 },
    player_t4_left:      { sheet: 'playerTiers', x: 155, y: 495, w: 92,  h: 106 },
    player_t4_right:     { sheet: 'playerTiers', x: 277, y: 495, w: 90,  h: 106 },
    wingman_t4:          { sheet: 'playerTiers', x: 401, y: 495, w: 94,  h: 106 },
    player_t5_center:    { sheet: 'playerTiers', x: 15,  y: 615, w: 119, h: 100 },
    player_t5_left:      { sheet: 'playerTiers', x: 155, y: 615, w: 92,  h: 100 },
    player_t5_right:     { sheet: 'playerTiers', x: 277, y: 615, w: 90,  h: 100 },
    wingman_t5:          { sheet: 'playerTiers', x: 401, y: 615, w: 94,  h: 100 },
    player_t6_center:    { sheet: 'playerTiers', x: 15,  y: 727, w: 119, h: 116 },
    player_t6_left:      { sheet: 'playerTiers', x: 155, y: 727, w: 92,  h: 116 },
    player_t6_right:     { sheet: 'playerTiers', x: 277, y: 727, w: 90,  h: 116 },
    wingman_t6:          { sheet: 'playerTiers', x: 401, y: 727, w: 94,  h: 116 },
    player_t7_center:    { sheet: 'playerTiers', x: 15,  y: 857, w: 119, h: 138 },
    player_t7_left:      { sheet: 'playerTiers', x: 155, y: 857, w: 92,  h: 138 },
    player_t7_right:     { sheet: 'playerTiers', x: 277, y: 857, w: 90,  h: 138 },
    wingman_t7:          { sheet: 'playerTiers', x: 401, y: 857, w: 94,  h: 138 },

    // 22. 8 Kademeye Eşleşen Özel Motor Alevleri (Gerçek piksel sınırları, üst metal ağız kırpıldı -> saf alev kökü)
    thruster_t0:         { sheet: 'playerThrusters', x: 19,  y: 52, w: 93,  h: 202 },
    thruster_t1:         { sheet: 'playerThrusters', x: 142, y: 52, w: 99,  h: 202 },
    thruster_t2:         { sheet: 'playerThrusters', x: 270, y: 52, w: 99,  h: 206 },
    thruster_t3:         { sheet: 'playerThrusters', x: 399, y: 52, w: 102, h: 204 },
    thruster_t4:         { sheet: 'playerThrusters', x: 526, y: 52, w: 102, h: 206 },
    thruster_t5:         { sheet: 'playerThrusters', x: 653, y: 52, w: 103, h: 204 },
    thruster_t6:         { sheet: 'playerThrusters', x: 784, y: 52, w: 99,  h: 204 },
    thruster_t7:         { sheet: 'playerThrusters', x: 905, y: 52, w: 111, h: 206 },
    // 23. 16 Prestij Uçağı (P0..P15) — düz / sola yatık / sağa yatık (assets/player_prestige16_atlas.png)
    player_pr0_center:    { sheet: 'playerPrestige16', x: 4, y: 17, w: 200, h: 173 },
    player_pr0_left:      { sheet: 'playerPrestige16', x: 217, y: 4, w: 190, h: 200 },
    player_pr0_right:     { sheet: 'playerPrestige16', x: 425, y: 4, w: 190, h: 200 },
    player_pr1_center:    { sheet: 'playerPrestige16', x: 628, y: 17, w: 200, h: 173 },
    player_pr1_left:      { sheet: 'playerPrestige16', x: 841, y: 4, w: 189, h: 200 },
    player_pr1_right:     { sheet: 'playerPrestige16', x: 1049, y: 4, w: 189, h: 200 },
    player_pr2_center:    { sheet: 'playerPrestige16', x: 4, y: 223, w: 200, h: 178 },
    player_pr2_left:      { sheet: 'playerPrestige16', x: 218, y: 212, w: 188, h: 200 },
    player_pr2_right:     { sheet: 'playerPrestige16', x: 426, y: 212, w: 188, h: 200 },
    player_pr3_center:    { sheet: 'playerPrestige16', x: 628, y: 221, w: 200, h: 181 },
    player_pr3_left:      { sheet: 'playerPrestige16', x: 841, y: 212, w: 190, h: 200 },
    player_pr3_right:     { sheet: 'playerPrestige16', x: 1049, y: 212, w: 190, h: 200 },
    player_pr4_center:    { sheet: 'playerPrestige16', x: 4, y: 426, w: 200, h: 188 },
    player_pr4_left:      { sheet: 'playerPrestige16', x: 221, y: 420, w: 181, h: 200 },
    player_pr4_right:     { sheet: 'playerPrestige16', x: 429, y: 420, w: 181, h: 200 },
    player_pr5_center:    { sheet: 'playerPrestige16', x: 628, y: 426, w: 200, h: 188 },
    player_pr5_left:      { sheet: 'playerPrestige16', x: 845, y: 420, w: 181, h: 200 },
    player_pr5_right:     { sheet: 'playerPrestige16', x: 1053, y: 420, w: 181, h: 200 },
    player_pr6_center:    { sheet: 'playerPrestige16', x: 4, y: 634, w: 200, h: 187 },
    player_pr6_left:      { sheet: 'playerPrestige16', x: 223, y: 628, w: 178, h: 200 },
    player_pr6_right:     { sheet: 'playerPrestige16', x: 431, y: 628, w: 178, h: 200 },
    player_pr7_center:    { sheet: 'playerPrestige16', x: 628, y: 632, w: 200, h: 191 },
    player_pr7_left:      { sheet: 'playerPrestige16', x: 844, y: 628, w: 183, h: 200 },
    player_pr7_right:     { sheet: 'playerPrestige16', x: 1052, y: 628, w: 183, h: 200 },
    player_pr8_center:    { sheet: 'playerPrestige16', x: 4, y: 845, w: 200, h: 182 },
    player_pr8_left:      { sheet: 'playerPrestige16', x: 216, y: 836, w: 192, h: 200 },
    player_pr8_right:     { sheet: 'playerPrestige16', x: 424, y: 836, w: 192, h: 200 },
    player_pr9_center:    { sheet: 'playerPrestige16', x: 630, y: 836, w: 196, h: 200 },
    player_pr9_left:      { sheet: 'playerPrestige16', x: 845, y: 836, w: 181, h: 200 },
    player_pr9_right:     { sheet: 'playerPrestige16', x: 1053, y: 836, w: 181, h: 200 },
    player_pr10_center:   { sheet: 'playerPrestige16', x: 22, y: 1044, w: 163, h: 200 },
    player_pr10_left:     { sheet: 'playerPrestige16', x: 231, y: 1044, w: 162, h: 200 },
    player_pr10_right:    { sheet: 'playerPrestige16', x: 439, y: 1044, w: 162, h: 200 },
    player_pr11_center:   { sheet: 'playerPrestige16', x: 628, y: 1044, w: 199, h: 200 },
    player_pr11_left:     { sheet: 'playerPrestige16', x: 848, y: 1044, w: 176, h: 200 },
    player_pr11_right:    { sheet: 'playerPrestige16', x: 1056, y: 1044, w: 176, h: 200 },
    player_pr12_center:   { sheet: 'playerPrestige16', x: 4, y: 1252, w: 200, h: 200 },
    player_pr12_left:     { sheet: 'playerPrestige16', x: 222, y: 1252, w: 179, h: 200 },
    player_pr12_right:    { sheet: 'playerPrestige16', x: 430, y: 1252, w: 179, h: 200 },
    player_pr13_center:   { sheet: 'playerPrestige16', x: 636, y: 1252, w: 184, h: 200 },
    player_pr13_left:     { sheet: 'playerPrestige16', x: 851, y: 1252, w: 169, h: 200 },
    player_pr13_right:    { sheet: 'playerPrestige16', x: 1059, y: 1252, w: 169, h: 200 },
    player_pr14_center:   { sheet: 'playerPrestige16', x: 8, y: 1460, w: 191, h: 200 },
    player_pr14_left:     { sheet: 'playerPrestige16', x: 226, y: 1460, w: 172, h: 200 },
    player_pr14_right:    { sheet: 'playerPrestige16', x: 434, y: 1460, w: 172, h: 200 },
    player_pr15_center:   { sheet: 'playerPrestige16', x: 628, y: 1472, w: 200, h: 176 },
    player_pr15_left:     { sheet: 'playerPrestige16', x: 842, y: 1460, w: 187, h: 200 },
    player_pr15_right:    { sheet: 'playerPrestige16', x: 1050, y: 1460, w: 187, h: 200 },
    // 24. Yeni Arayüz (lacivert buton stili): 9-parça butonlar (navy/green/gold × 1:1, 2:1, 4:1, 5.5:1), kart, panel, ikonlar, rozetler
    btn9_navy_1:          { sheet: 'uiV2', x: 0, y: 0, w: 104, h: 107 },
    btn9_navy_2:          { sheet: 'uiV2', x: 108, y: 0, w: 140, h: 90 },
    btn9_navy_4:          { sheet: 'uiV2', x: 252, y: 0, w: 248, h: 90 },
    btn9_navy_5:          { sheet: 'uiV2', x: 504, y: 0, w: 320, h: 90 },
    btn9_green_1:         { sheet: 'uiV2', x: 828, y: 0, w: 103, h: 108 },
    btn9_green_2:         { sheet: 'uiV2', x: 0, y: 112, w: 140, h: 90 },
    btn9_green_4:         { sheet: 'uiV2', x: 144, y: 112, w: 249, h: 90 },
    btn9_green_5:         { sheet: 'uiV2', x: 397, y: 112, w: 320, h: 90 },
    btn9_gold_1:          { sheet: 'uiV2', x: 721, y: 112, w: 103, h: 108 },
    btn9_gold_2:          { sheet: 'uiV2', x: 828, y: 112, w: 140, h: 90 },
    btn9_gold_4:          { sheet: 'uiV2', x: 0, y: 224, w: 249, h: 90 },
    btn9_gold_5:          { sheet: 'uiV2', x: 253, y: 224, w: 320, h: 90 },
    ui_card_v2:           { sheet: 'uiV2', x: 577, y: 224, w: 255, h: 440 },
    // Nadirliğe göre kurdele renkli yetenek kartları (yaygın gri, az yaygın turkuaz, nadir kırmızı, epik mor)
    card_rarity_common:   { sheet: 'uiCardsRarity', x: 0,   y: 0, w: 255, h: 438 },
    card_rarity_uncommon: { sheet: 'uiCardsRarity', x: 259, y: 0, w: 255, h: 438 },
    card_rarity_rare:     { sheet: 'uiCardsRarity', x: 518, y: 0, w: 255, h: 438 },
    card_rarity_epic:     { sheet: 'uiCardsRarity', x: 777, y: 0, w: 255, h: 438 },
    // Duraklatma ekranı yetenek paneli (üstte sarı kurdele)
    pause_panel_v2:       { sheet: 'uiCardsRarity', x: 1040, y: 0, w: 534, h: 729 },
    ui_panel_v2:          { sheet: 'uiV2', x: 0, y: 668, w: 464, h: 347 },
    icon_reroll_v2:       { sheet: 'uiV2', x: 468, y: 668, w: 256, h: 262 },
    icon_quickad_v2:      { sheet: 'uiV2', x: 728, y: 668, w: 256, h: 262 },
    icon_videoad_v2:      { sheet: 'uiV2', x: 0, y: 1019, w: 256, h: 262 },
    emblem_pause_v2:      { sheet: 'uiV2', x: 260, y: 1019, w: 256, h: 253 },
    emblem_prestige_v2:   { sheet: 'uiV2', x: 520, y: 1019, w: 256, h: 253 },
    emblem_offer_v2:      { sheet: 'uiV2', x: 0, y: 1285, w: 256, h: 253 },
    emblem_title_v2:      { sheet: 'uiV2', x: 260, y: 1285, w: 256, h: 253 },
    // 25. 16 Prestij Yardımcı Uçağı (drone) — P0..P15, prestij uçaklarıyla aynı sıra
    wingman_pr0:          { sheet: 'wingmenPrestige16', x: 0, y: 8, w: 160, h: 143 },
    wingman_pr1:          { sheet: 'wingmenPrestige16', x: 164, y: 9, w: 160, h: 141 },
    wingman_pr2:          { sheet: 'wingmenPrestige16', x: 328, y: 9, w: 160, h: 141 },
    wingman_pr3:          { sheet: 'wingmenPrestige16', x: 492, y: 8, w: 160, h: 144 },
    wingman_pr4:          { sheet: 'wingmenPrestige16', x: 0, y: 173, w: 160, h: 142 },
    wingman_pr5:          { sheet: 'wingmenPrestige16', x: 164, y: 173, w: 160, h: 142 },
    wingman_pr6:          { sheet: 'wingmenPrestige16', x: 328, y: 172, w: 160, h: 143 },
    wingman_pr7:          { sheet: 'wingmenPrestige16', x: 492, y: 171, w: 160, h: 145 },
    wingman_pr8:          { sheet: 'wingmenPrestige16', x: 0, y: 336, w: 160, h: 143 },
    wingman_pr9:          { sheet: 'wingmenPrestige16', x: 164, y: 333, w: 160, h: 149 },
    wingman_pr10:         { sheet: 'wingmenPrestige16', x: 328, y: 330, w: 160, h: 156 },
    wingman_pr11:         { sheet: 'wingmenPrestige16', x: 492, y: 335, w: 160, h: 146 },
    wingman_pr12:         { sheet: 'wingmenPrestige16', x: 0, y: 494, w: 160, h: 156 },
    wingman_pr13:         { sheet: 'wingmenPrestige16', x: 164, y: 495, w: 160, h: 153 },
    wingman_pr14:         { sheet: 'wingmenPrestige16', x: 328, y: 497, w: 160, h: 150 },
    wingman_pr15:         { sheet: 'wingmenPrestige16', x: 492, y: 497, w: 160, h: 150 }

  },

  loadAll(onProgress) {
    this.flashCanvas = document.createElement('canvas');
    this.flashCanvas.width = 256;
    this.flashCanvas.height = 256;
    this.flashCtx = this.flashCanvas.getContext('2d');

    const keys = Object.keys(this.SHEET_PATHS);
    let doneCount = 0;

    return Promise.all(keys.map((key) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          if (ok) this.sheets[key] = img;
          doneCount++;
          if (onProgress) onProgress(doneCount / keys.length);
          resolve();
        };
        img.onload = () => finish(true);
        img.onerror = () => finish(false);
        img.src = this.SHEET_PATHS[key];
      });
    })).then(() => {
      this.loaded = true;
    });
  },

  // 9-parça (nine-slice) çizim: köşeler bozulmadan buton/panel istenen boyuta uzar.
  // inset: kaynak görselde köşe payı (px); çizimde köşe payı kısa kenara göre ölçeklenir.
  draw9(ctx, frameKey, cx, cy, dw, dh, inset) {
    const f = this.FRAMES[frameKey];
    if (!f) return false;
    const img = this.sheets[f.sheet];
    if (!img || !img.complete || !img.naturalWidth) return false;
    const si = Math.min(inset, f.w * 0.49, f.h * 0.49);
    const di = Math.min(si * (dh / f.h) * 1.0, dw * 0.49, dh * 0.49);
    const x0 = cx - dw * 0.5;
    const y0 = cy - dh * 0.5;
    const sx = [f.x, f.x + si, f.x + f.w - si, f.x + f.w];
    const sy = [f.y, f.y + si, f.y + f.h - si, f.y + f.h];
    const dx = [x0, x0 + di, x0 + dw - di, x0 + dw];
    const dy = [y0, y0 + di, y0 + dh - di, y0 + dh];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const sw = sx[c + 1] - sx[c];
        const sh = sy[r + 1] - sy[r];
        const ddw = dx[c + 1] - dx[c];
        const ddh = dy[r + 1] - dy[r];
        if (sw > 0 && sh > 0 && ddw > 0 && ddh > 0) {
          ctx.drawImage(img, sx[c], sy[r], sw, sh, dx[c], dy[r], ddw + 0.5, ddh + 0.5);
        }
      }
    }
    return true;
  },

  // Dikey 3-bant çizim: üst (kurdele dahil) ve alt bant oranı bozulmadan genişliğe ölçeklenir, orta bant uzar
  drawVSlice(ctx, frameKey, cx, topY, dw, dh, topSrc, botSrc) {
    const f = this.FRAMES[frameKey];
    if (!f) return false;
    const img = this.sheets[f.sheet];
    if (!img || !img.complete || !img.naturalWidth) return false;
    const s = dw / f.w;
    const tH = topSrc * s;
    const bH = botSrc * s;
    const mH = Math.max(0, dh - tH - bH);
    const x0 = cx - dw * 0.5;
    ctx.drawImage(img, f.x, f.y, f.w, topSrc, x0, topY, dw, tH + 0.5);
    if (mH > 0) ctx.drawImage(img, f.x, f.y + topSrc, f.w, f.h - topSrc - botSrc, x0, topY + tH, dw, mH + 0.5);
    ctx.drawImage(img, f.x, f.y + f.h - botSrc, f.w, botSrc, x0, topY + tH + mH, dw, bH);
    return true;
  },

  // Renk + istenen boyuta en yakın oranlı 9-parça butonu seçip çizer (color: navy | green | gold)
  drawButton9(ctx, color, cx, cy, dw, dh) {
    const ratio = dw / Math.max(1, dh);
    const lens = [['1', 1], ['2', 1.56], ['4', 2.76], ['5', 3.55]];
    let best = lens[0][0];
    let bestD = Infinity;
    for (let i = 0; i < lens.length; i++) {
      const d = Math.abs(Math.log(ratio / lens[i][1]));
      if (d < bestD) { bestD = d; best = lens[i][0]; }
    }
    const key = `btn9_${color}_${best}`;
    const f = this.FRAMES[key];
    if (!f) return false;
    return this.draw9(ctx, key, cx, cy, dw, dh, f.h * 0.36);
  },

  // Sprite'ın tek renkli silüetini flashCanvas'a çizer (vuruş beyazı, element rengi, kenar parlaması ortak kullanır)
  _silhouette(img, f, dw, dh, color) {
    const fw = Math.min(256, Math.max(32, Math.ceil(dw)));
    const fh = Math.min(256, Math.max(32, Math.ceil(dh)));
    const fctx = this.flashCtx;
    fctx.globalCompositeOperation = 'source-over';
    fctx.clearRect(0, 0, fw, fh);
    fctx.drawImage(img, f.x, f.y, f.w, f.h, 0, 0, fw, fh);
    fctx.globalCompositeOperation = 'source-in';
    fctx.fillStyle = color;
    fctx.fillRect(0, 0, fw, fh);
    fctx.globalCompositeOperation = 'source-over';
    return { w: fw, h: fh };
  },

  draw(ctx, frameKey, cx, cy, dw, dh, opts = null) {
    const f = this.FRAMES[frameKey];
    if (!f) return false;
    const img = this.sheets[f.sheet];
    if (!img || !img.complete || !img.naturalWidth) return false;

    const rot = (opts && opts.rotation) || 0;
    const alpha = (opts && opts.alpha !== undefined) ? opts.alpha : 1;
    const scaleX = (opts && opts.scaleX !== undefined) ? opts.scaleX : 1;
    const scaleY = (opts && opts.scaleY !== undefined) ? opts.scaleY : 1;
    const flash = (opts && opts.hitFlash) || 0;
    const filter = (opts && opts.filter) || '';
    const tint = (opts && opts.tint) || null;       // { rgb: 'r,g,b', a: 0..1 } — sprite'ın kendisini renge boyar
    const outline = (opts && opts.outline) || null; // { rgb: 'r,g,b', a: 0..1, px } — sprite kenarını izleyen parlak çizgi

    ctx.save();
    ctx.translate(cx, cy);
    if (rot !== 0) ctx.rotate(rot);
    if (scaleX !== 1 || scaleY !== 1) ctx.scale(scaleX, scaleY);
    if (alpha !== 1) ctx.globalAlpha = alpha;
    if (filter && 'filter' in ctx) ctx.filter = filter;

    // Kenar parlaması: renkli siluet 8 yöne kaydırılıp sprite'ın arkasına çizilir
    if (outline && outline.a > 0.02 && this.flashCtx) {
      const sz = this._silhouette(img, f, dw, dh, `rgb(${outline.rgb})`);
      const px = outline.px || 2.5;
      const prevA = ctx.globalAlpha;
      ctx.globalAlpha = Math.min(1, outline.a) * alpha;
      for (let k = 0; k < 8; k++) {
        const ang = k * Math.PI / 4;
        ctx.drawImage(this.flashCanvas, 0, 0, sz.w, sz.h,
          -dw * 0.5 + Math.cos(ang) * px, -dh * 0.5 + Math.sin(ang) * px, dw, dh);
      }
      ctx.globalAlpha = prevA;
    }

    ctx.drawImage(img, f.x, f.y, f.w, f.h, -dw * 0.5, -dh * 0.5, dw, dh);

    if (tint && tint.a > 0.02 && this.flashCtx) {
      const sz = this._silhouette(img, f, dw, dh, `rgb(${tint.rgb})`);
      ctx.globalAlpha = Math.min(0.85, tint.a) * alpha;
      ctx.drawImage(this.flashCanvas, 0, 0, sz.w, sz.h, -dw * 0.5, -dh * 0.5, dw, dh);
      ctx.globalAlpha = alpha;
    }

    if (flash > 0.02 && this.flashCtx) {
      const sz = this._silhouette(img, f, dw, dh, '#ffffff');
      ctx.globalAlpha = Math.min(0.88, flash) * alpha;
      ctx.drawImage(this.flashCanvas, 0, 0, sz.w, sz.h, -dw * 0.5, -dh * 0.5, dw, dh);
    }

    ctx.restore();
    return true;
  }
};
