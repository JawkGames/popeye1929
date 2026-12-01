// 48 Benzersiz Yetenek Sistemi: Her Yetenek %100 Kendine Özel Ispanak Konservesi Görseline Sahiptir (rear_shot kaldırıldı)
window.SkillSystem = {
  SKILLS: [
    // --- 1..7: ATIŞ SAYISI VE YÖNÜ ---
    {
      id: 'front_shot', can: 'can_multishot', color: '#57e2ff', max: 1,
      tr: { name: 'ÖN EKSTRA NAMLU', tag: 'ÇOKLU ATIŞ', desc: 'İleriye +1 paralel mermi şeridi ekler ve silah kademesini yükseltir.' },
      en: { name: 'FRONT EXTRA BARREL', tag: 'MULTI-SHOT', desc: 'Adds +1 forward parallel bullet stream and upgrades weapon tier.' }
    },
    {
      id: 'diagonal_shot', can: 'can_diagonal', color: '#57e2ff', max: 1,
      tr: { name: 'ÇAPRAZ YAYLIM', tag: 'ÇOKLU ATIŞ', desc: 'Sağ ve sol 22° çapraz açılara +2 keskin mermi hattı ekler.' },
      en: { name: 'DIAGONAL VOLLEY', tag: 'MULTI-SHOT', desc: 'Adds +2 angled streams firing at 22° left and right.' }
    },
    {
      id: 'side_shot', can: 'can_side', color: '#ffa834', max: 1,
      tr: { name: 'YAN KANAT TOPLARI', tag: 'ÇOKLU ATIŞ', desc: 'Sağ ve sol 60° yan kanatlara +2 koruyucu atış hattı ekler.' },
      en: { name: 'SIDE WING CANNONS', tag: 'MULTI-SHOT', desc: 'Fires +2 side streams at 60° from both wings.' }
    },
    {
      id: 'multishot_burst', can: 'can_burst', color: '#ff4d6d', max: 1,
      tr: { name: 'SERİ İKİLİ YAYLIM', tag: 'ARCHERO ÖZEL', desc: 'Her atışta peş peşe ekstra bir mermi dalgası daha ateşler!' },
      en: { name: 'MULTISHOT BURST', tag: 'ARCHERO PERK', desc: 'Fires an immediate second wave of bullets with every shot!' }
    },
    {
      id: 'fan_spread', can: 'can_spread', color: '#57e2ff', max: 1,
      tr: { name: 'GENİŞ YELPAZE BARAJI', tag: 'ÇOKLU ATIŞ', desc: 'Ön yaylıma geniş açılı +2 yelpaze mermisi daha ekler.' },
      en: { name: 'WIDE FAN BARRAGE', tag: 'MULTI-SHOT', desc: 'Adds +2 wide-angle fan projectiles to main volley.' }
    },
    {
      id: 'omni_nova_ring', can: 'can_nova', color: '#ffe047', max: 1,
      tr: { name: '360° YILDIZ HALKASI', tag: 'ALAN SALDIRISI', desc: 'Her 2.2 sn\'de uçağın etrafına 10 yönde plazma halkası saçar.' },
      en: { name: '360° NOVA RING', tag: 'AREA BLAST', desc: 'Emits a 10-way radial ring of plasma bolts every 2.2s.' }
    },
    {
      id: 'double_caliber_step', can: 'can_double_cal', color: '#ff4d6d', max: 1,
      tr: { name: 'ÇİFTE NAMLU EVRİMİ', tag: 'SİLAH EVRİMİ', desc: 'Her mermi ikiye bölünür (ikiz yarım hasarlı mermi) ve saldırı gücü +%10 artar!' },
      en: { name: 'TWIN BARREL EVOLUTION', tag: 'EVOLUTION', desc: 'Every bullet splits into twin half-damage shots and attack power rises +10%!' }
    },

    // --- 8..15: MERMİ FİZİĞİ (DELİCİ, SEKEN, GÜDÜMLÜ, ŞARAPNEL) ---
    {
      id: 'piercing_shot', can: 'can_pierce', color: '#d580ff', max: 1,
      tr: { name: 'İÇİNDEN GEÇEN ATIŞ', tag: 'DELİCİ FİZİK', desc: 'Mermiler {v} düşmanın içinden delip geçer!' },
      en: { name: 'PIERCING SHOTS', tag: 'PIERCE', desc: 'Bullets pierce through {v} enemies!' }
    },
    {
      id: 'bouncy_walls', can: 'can_bouncy', color: '#70f0ff', max: 1,
      tr: { name: 'DUVARDAN SEKEN MERMİ', tag: 'SEKME FİZİĞİ', desc: 'Mermiler ekran kenarlarından {v} kez sekerek geri döner!' },
      en: { name: 'BOUNCY WALLS', tag: 'BOUNCE', desc: 'Projectiles bounce off the screen edges {v} times!' }
    },
    {
      id: 'ricochet_shot', can: 'can_ricochet', color: '#ffe047', max: 1,
      tr: { name: 'ZİNCİRLEME SEKME', tag: 'RICOCHET', desc: 'Düşmana çarpan mermi {v} kez yakındaki düşmanlara seker!' },
      en: { name: 'RICOCHET ROUNDS', tag: 'RICOCHET', desc: 'Bullets ricochet to nearby foes {v} times!' }
    },
    {
      id: 'homing_bullets', can: 'can_homing', color: '#ff70a6', max: 1,
      tr: { name: 'AKILLI KAVİSLİ MERMİ', tag: 'AKILLI ATIŞ', desc: 'Ana mermiler havada en yakın düşmana doğru kavis çizerek yönelir.' },
      en: { name: 'SMART CURVING ROUNDS', tag: 'SMART AIM', desc: 'Main bullets curve in mid-air to track the nearest enemy ship.' }
    },
    {
      id: 'split_shrapnel', can: 'can_shrapnel', color: '#ffa834', max: 1,
      tr: { name: 'ŞARAPNEL BÖLÜNMESİ', tag: 'PARÇALANMA', desc: 'Düşmana isabet eden mermiler etrafa 3 küçük şarapnel saçar.' },
      en: { name: 'CLUSTER SHRAPNEL', tag: 'SPLITTER', desc: 'Bullets burst into 3 secondary shrapnel bolts on impact.' }
    },
    {
      id: 'giant_bullets', can: 'can_giant', color: '#ff6b5b', max: 1,
      tr: { name: 'DEV KALİBRE MERMİ', tag: 'AĞIR MÜHİMMAT', desc: 'Mermi boyutunu %35 ve vuruş hasarını +%10 büyütür.' },
      en: { name: 'GIANT CALIBER', tag: 'HEAVY AMMO', desc: 'Increases projectile size by 35% and impact damage by +10%.' }
    },
    {
      id: 'bullet_speed_up', can: 'can_supersonic', color: '#57e2ff', max: 1,
      tr: { name: 'SÜPERSONİK NAMLU', tag: 'HIZ & MENZİL', desc: 'Mermi uçuş hızını +%40 artırır!' },
      en: { name: 'SUPERSONIC VELOCITY', tag: 'VELOCITY', desc: 'Increases projectile flight speed by +40%!' }
    },
    {
      id: 'knockback_impact', can: 'can_knockback', color: '#ffa834', max: 1,
      tr: { name: 'SARSICI İTME GÜCÜ', tag: 'KONTROL', desc: 'Mermiler yaklaşan düşmanları geriye doğru iter!' },
      en: { name: 'HEAVY KNOCKBACK', tag: 'IMPACT', desc: 'Shots push advancing enemy ships backward!' }
    },

    // --- 16..24: ÖZEL SİLAHLAR ---
    {
      id: 'laser_beam', can: 'can_laser', color: '#00f2ff', max: 1,
      tr: { name: 'MERKEZ LAZER IŞINI', tag: 'LAZER SİLAHI', desc: 'Uçağın burnundan ekranı boydan boya kesen yakıcı lazer ışını çıkarır!' },
      en: { name: 'HYPER LASER BEAM', tag: 'LASER WEAPON', desc: 'Fires a continuous piercing laser beam straight across the screen!' }
    },
    {
      id: 'twin_laser', can: 'can_twin_laser', color: '#b86bff', max: 1,
      tr: { name: 'ÇİFT KANAT LAZERİ', tag: 'LAZER SİLAHI', desc: 'Sağ ve sol kanatlardan ikili sürekli kesici lazer ışını ateşler!' },
      en: { name: 'TWIN WING LASERS', tag: 'LASER WEAPON', desc: 'Projects dual continuous cutting laser beams from both wings!' }
    },
    {
      id: 'laser_overcharge', can: 'can_mega_laser', color: '#ffe047', max: 1,
      tr: { name: 'MEGA LAZER REAKTÖRÜ', tag: 'LAZER GÜCÜ', desc: 'Lazer ışınlarını açar veya mevcut lazerin kalınlık ve hasarını +%30 artırır!' },
      en: { name: 'MEGA LASER CORE', tag: 'LASER POWER', desc: 'Unlocks laser beam or boosts active laser width and damage by +30%!' }
    },
    {
      id: 'homing_missiles', can: 'can_missile', color: '#ff5252', max: 1,
      tr: { name: 'GÜDÜMLÜ FÜZE BATARYASI', tag: 'FÜZE SİSTEMİ', desc: 'En yakın düşmanı kovalayıp patlayan ikili güdümlü mikro füzeler fırlatır!' },
      en: { name: 'HOMING MISSILE PODS', tag: 'MISSILE TECH', desc: 'Launches twin heat-seeking micro-missiles that hunt down enemies!' }
    },
    {
      id: 'sawblade_disc', can: 'can_saw', color: '#a8e6ff', max: 1,
      tr: { name: 'DÖNER TESTERE DİSK', tag: 'DELİCİ SİLAH', desc: 'Düşmanların içinden geçerek biçen çelik testere diskleri fırlatır!' },
      en: { name: 'BUZZSAW LAUNCHER', tag: 'SLICER WEAPON', desc: 'Fires spinning serrated buzzsaw discs that slice through enemies!' }
    },
    {
      id: 'sonic_wave', can: 'can_sonic_wave', color: '#d580ff', max: 1,
      tr: { name: 'SONİK HİLAL DALGASI', tag: 'DALGA SİLAHI', desc: 'Genişleyerek ilerleyen ve tüm hattı süpüren dev enerji hilali atar!' },
      en: { name: 'SONIC CRESCENT WAVE', tag: 'WAVE WEAPON', desc: 'Unleashes expanding energy crescent waves that sweep the lane!' }
    },
    {
      id: 'spinach_barrage', can: 'can_barrage', color: '#ffe047', max: 1,
      tr: { name: 'ISPANAK ROKET YAĞMURU', tag: 'AĞIR DESTEK', desc: 'Her 3.2 sn\'de ekranı döven 5\'li güdümlü roket salvosu ateşler!' },
      en: { name: 'SPINACH ROCKET SALVO', tag: 'ARTILLERY', desc: 'Launches a 5-missile artillery barrage every 3.2 seconds!' }
    },
    {
      id: 'auto_shoulder_cannon', can: 'can_rear', color: '#57e2ff', max: 1,
      tr: { name: 'OTONOM OMUZ TARETİ', tag: 'OTOMATİK TOP', desc: 'En yakın hedefe kendi başına nişan alıp seri ateş eden taret ekler.' },
      en: { name: 'AUTO SHOULDER TURRET', tag: 'AUTO TURRET', desc: 'Mounts an autonomous turret that locks onto the closest target.' }
    },
    {
      id: 'plasma_nuke_cannon', can: 'can_plasma_nuke', color: '#ff8533', max: 1,
      tr: { name: 'AĞIR PLAZMA TOPU', tag: 'AĞIR SİLAH', desc: 'Her 1.6 sn\'de çarptığı yerde büyük alan patlaması yapan plazma güllesi atar.' },
      en: { name: 'HEAVY PLASMA MORTAR', tag: 'HEAVY CANNON', desc: 'Fires a massive explosive plasma shell every 1.6 seconds.' }
    },

    // --- 25..32: ELEMENTLER VE VURUŞ ETKİLERİ ---
    {
      id: 'fire_rounds', can: 'can_fire', color: '#ff6333', max: 1,
      tr: { name: 'EJDER ATEŞİ (NAPALM)', tag: 'ATEŞ ELEMENTİ', desc: 'Mermileri alev topuna çevirir; düşmanı 2 sn boyunca saldırı gücünün {v}\'si/sn yakar!' },
      en: { name: 'DRAGON NAPALM SHOTS', tag: 'FIRE ELEMENT', desc: 'Ignites enemies, burning {v} of your attack power per second for 2s!' }
    },
    {
      id: 'ice_rounds', can: 'can_ice', color: '#5ce1ff', max: 1,
      tr: { name: 'BUZUL DONDURUCU ATIŞ', tag: 'BUZ ELEMENTİ', desc: 'Mermileri buz kristaline çevirir; düşmanları ve ateşlerini {v} yavaşlatır!' },
      en: { name: 'FROST CRYO SHARDS', tag: 'ICE ELEMENT', desc: 'Chills enemies on hit, slowing their movement and fire rate by {v}!' }
    },
    {
      id: 'acid_rounds', can: 'can_acid', color: '#7dff4d', max: 1,
      tr: { name: 'KOROZİF ASİT MERMİSİ', tag: 'ASİT ELEMENTİ', desc: 'Zehirli ıspanak asidi düşmanı 4 sn boyunca saldırı gücünün {v}\'i/sn zehirler!' },
      en: { name: 'VENOM ACID ROUNDS', tag: 'ACID ELEMENT', desc: 'Corrosive spinach acid poisons for {v} of attack power per second over 4s!' }
    },
    {
      id: 'chain_lightning', can: 'can_lightning', color: '#ffe84d', max: 1,
      tr: { name: 'ZİNCİRLEME YILDIRIM', tag: 'ELEKTRİK', desc: 'Mermi isabetlerinde düşmandan düşmana sıçrayan elektrik arkı çakar!' },
      en: { name: 'CHAIN LIGHTNING', tag: 'ELECTRIC', desc: 'Shots unleash high-voltage lightning arcs jumping between enemies!' }
    },
    {
      id: 'lightning_storm', can: 'can_storm', color: '#70f0ff', max: 1,
      tr: { name: 'YILDIRIM FIRTINASI', tag: 'GÖKYÜZÜ GÜCÜ', desc: 'Her 1.8 sn\'de ekrandaki düşmanların tepesine doğrudan yıldırım indirir!' },
      en: { name: 'THUNDERSTORM CALL', tag: 'STORM POWER', desc: 'Strikes random enemies on screen with sky lightning every 1.8s!' }
    },
    {
      id: 'explosive_shots', can: 'can_explosive', color: '#ff9433', max: 1,
      tr: { name: 'PATLAYICI ÇEKİRDEK', tag: 'ALAN HASARI', desc: 'Her mermi isabetinde çevredeki düşmanları da sarsan patlama oluşturur!' },
      en: { name: 'EXPLOSIVE ROUNDS', tag: 'BLAST CORE', desc: 'Bullets detonate on impact, dealing splash damage to nearby enemies!' }
    },
    {
      id: 'headshot_kill', can: 'can_headshot', color: '#ff4d6d', max: 1,
      tr: { name: 'İNFAZCI (HEADSHOT)', tag: 'ANINDA İNFAZ', desc: 'Normal düşmana değen ilk mermin {v} ihtimalle onu anında infaz eder!' },
      en: { name: 'EXECUTIONER HEADSHOT', tag: 'INSTANT KILL', desc: 'Your first hit on a normal enemy has a {v} chance to execute it instantly!' }
    },
    {
      id: 'boss_hunter', can: 'can_boss_hunter', color: '#ff5252', max: 1,
      tr: { name: 'DRETNOT AVCISI', tag: 'BOSS HASARI', desc: 'Boss\'lara ve Elit kruvazörlere karşı +{v} ekstra hasar verir!' },
      en: { name: 'DREADNOUGHT SLAYER', tag: 'BOSS DAMAGE', desc: 'Deals +{v} bonus damage against Bosses and Elite Cruisers!' }
    },

    // --- 33..41: HIZ, HASAR, KRİTİK VE YÖRÜNGE BİRİMLERİ ---
    {
      id: 'rapid_fire_1', can: 'can_rapid1', color: '#ffa834', max: 1,
      tr: { name: 'HIZLI ATIŞ: TURBO TETİK', tag: 'ATIŞ HIZI', desc: 'Tüm silahların ve yardımcı uçakların ateş hızı toplam {v} artar!' },
      en: { name: 'RAPID FIRE: TURBO', tag: 'ATTACK SPEED', desc: 'Total fire rate of all weapons and wingmen becomes +{v}!' }
    },
    {
      id: 'rapid_fire_2', can: 'can_rapid2', color: '#ff6333', max: 1,
      tr: { name: 'HİPER GATLİNG NAMLU', tag: 'ATIŞ HIZI', desc: 'Ateş etme hızını +%30 artırır ve namlu soğumasını hızlandırır!' },
      en: { name: 'HYPER GATLING BARREL', tag: 'ATTACK SPEED', desc: 'Boosts overall attack speed by an additional +30%!' }
    },
    {
      id: 'damage_up_1', can: 'can_damage1', color: '#ff4d6d', max: 1,
      tr: { name: 'SAF ATEŞ GÜCÜ', tag: 'HASAR ARTIŞI', desc: 'Tüm mermi, lazer ve özel silahların hasarını +%15 artırır!' },
      en: { name: 'RAW FIREPOWER', tag: 'DAMAGE UP', desc: 'Increases damage of all bullets, lasers, and special weapons by +15%!' }
    },
    {
      id: 'crit_chance', can: 'can_crit', color: '#ffe047', max: 1,
      tr: { name: 'KRİTİK NİŞANGÂH', tag: 'KRİTİK ŞANS', desc: 'Toplam {v} Kritik Vuruş şansı (Kritik vuruşlar 2x hasar verir)!' },
      en: { name: 'CRITICAL TARGETING', tag: 'CRIT CHANCE', desc: 'Total {v} Critical Hit chance (Crits deal 2x damage)!' }
    },
    {
      id: 'crit_damage', can: 'can_crit_dmg', color: '#ffb833', max: 1,
      tr: { name: 'YIKICI KRİTİK DARBE', tag: 'KRİTİK HASAR', desc: 'Kritik hasar çarpanı toplam +{v}x artar (ilk alışta +%6 kritik şans)!' },
      en: { name: 'DEVASTATING CRITS', tag: 'CRIT DAMAGE', desc: 'Critical Damage multiplier +{v}x in total (first pick also +6% crit chance)!' }
    },
    {
      id: 'berserker_rage', can: 'can_berserker', color: '#ff3b3b', max: 1,
      tr: { name: 'TEMEL REİS ÖFKESİ', tag: 'ÖFKE MODU', desc: 'Eksik can oranına göre hasarını ve ateş hızını {v}\'ye kadar artırır!' },
      en: { name: 'SAILOR BERSERK FURY', tag: 'BERSERKER', desc: 'Increases damage and fire rate up to +{v} based on missing HP!' }
    },
    {
      id: 'wingman_add', can: 'can_wingman', color: '#70f0ff', max: 1,
      tr: { name: 'YARDIMCI UÇAK FİLOSU', tag: 'YARDIMCI BİRİM', desc: '+1 yardımcı uçak ekler (en fazla 6), ana silahının ortadaki mermisini atar!' },
      en: { name: 'WINGMAN SQUADRON', tag: 'COMPANION', desc: 'Adds +1 wingman (max 6) that fires your main center bullet!' }
    },
    {
      id: 'orbital_orbs', can: 'can_orbital_orbs', color: '#57ffda', max: 1,
      tr: { name: 'YÖRÜNGE KALKAN KÜRELERİ', tag: 'YÖRÜNGE KORUMA', desc: 'Uçağın etrafında dönerek düşman mermilerini silen 3 enerji küresi ekler!' },
      en: { name: 'ORBITAL SHIELD ORBS', tag: 'ORBITAL GUARD', desc: 'Spawns 3 orbiting energy spheres that block enemy bullets & ram foes!' }
    },
    {
      id: 'orbital_anchors', can: 'can_anchor', color: '#ffd147', max: 8,
      tr: { name: 'YÖRÜNGE DÖNER ÇAPA', tag: 'YÖRÜNGE SİLAHI', desc: 'Uçağın etrafında geniş yörüngede dönen +1 dev savaş çapası ekler (Aldıkça 8 yöne tamamlanır)!' },
      en: { name: 'ORBITING BATTLE ANCHOR', tag: 'ORBITAL BLADE', desc: 'Adds +1 giant spinning battle anchor orbiting your jet (Stacks up to 8 directions)!' }
    },

    // --- 42..48: SAVUNMA, CAN, VAMPİRİK ONARIM VE XP ---
    {
      id: 'max_hp_boost', can: 'can_max_hp', color: '#6dff5c', max: 1,
      tr: { name: 'ÇELİK GÖVDE & CAN', tag: 'MAKSİMUM CAN', desc: 'Maksimum Canı +%10 artırır ve anında +%15 Can iyileştirir!' },
      en: { name: 'IRON HULL & VITALITY', tag: 'MAX HEALTH', desc: 'Increases Max HP by +10% and immediately heals +15% HP!' }
    },
    {
      id: 'full_feast_heal', can: 'can_heal', color: '#5fd82b', max: 1,
      tr: { name: 'ÇİFTE ISPANAK ZİYAFETİ', tag: 'TAM ONARIM', desc: 'Canı tamamen (%100) doldurur ve 6 saniyelik enerji kalkanı açar!' },
      en: { name: 'SPINACH POWER FEAST', tag: 'HEAL & SHIELD', desc: 'Fully restores 100% HP and activates a 6-second Energy Shield!' }
    },
    {
      id: 'vampiric_leech', can: 'can_vampiric', color: '#ff5277', max: 1,
      tr: { name: 'VAMPİRİK GÖVDE ONARIMI', tag: 'CAN ÇALMA', desc: 'Yok ettiğin her düşman +{v} can yeniler!' },
      en: { name: 'VAMPIRIC LEECH REPAIR', tag: 'LIFESTEAL', desc: 'Every enemy destroyed restores +{v} HP!' }
    },
    {
      id: 'hull_regen', can: 'can_regen', color: '#7dff4d', max: 1,
      tr: { name: 'OTOMATİK TAMİR BOTLARI', tag: 'SÜREKLİ ONARIM', desc: 'Uçak gövdesini saniyede +{v} HP kendiliğinden onarır!' },
      en: { name: 'NANO REPAIR DRONES', tag: 'HP REGEN', desc: 'Regenerates +{v} hull HP every second!' }
    },
    {
      id: 'dodge_cloak', can: 'can_phantom', color: '#70f0ff', max: 1,
      tr: { name: 'HAYALET MANEVRA (DODGE)', tag: 'SIYRILMA', desc: 'Gelen mermilerden {v} ihtimalle "SIYRILDI!" diyerek hiç hasar almaz!' },
      en: { name: 'PHANTOM EVASION', tag: 'DODGE MATRIX', desc: 'Grants {v} Dodge chance to completely evade hits!' }
    },
    {
      id: 'periodic_shield', can: 'can_dodge', color: '#57ffda', max: 1,
      tr: { name: 'PERİYODİK ENERJİ KALKANI', tag: 'OTOMATİK KALKAN', desc: 'Her 10 saniyede bir otomatik olarak 3.5 sn koruyucu enerji kalkanı açar!' },
      en: { name: 'AUTO PHASE BARRIER', tag: 'AUTO SHIELD', desc: 'Automatically deploys a 3.5s energy shield every 10 seconds!' }
    },
    {
      id: 'xp_overdrive', can: 'can_xp_overdrive', color: '#57ffda', max: 1,
      tr: { name: 'KOMUTAN BİLGELİĞİ (XP+)', tag: 'HIZLI SEVİYE', desc: 'Kazanılan tüm XP miktarını toplam +{v} artırır!' },
      en: { name: 'COMMANDER WISDOM (XP+)', tag: 'FAST LEVEL', desc: 'Boosts all XP gained by +{v} in total!' }
    }
  ],

  // Seviyeli yetenekler: değer = base + (seviye-1) * step (max seviyeye kadar)
  // Nadirlik: seviye atlama kartlarında çıkma ağırlığı (RARITY_WEIGHT)
  RARITY_WEIGHT: { common: 10, uncommon: 6, rare: 3, epic: 1.5 },
  // Nadirliğe göre kart çerçevesi (kurdele rengi nadirliği gösterir)
  RARITY_CARD: { common: 'card_rarity_common', uncommon: 'card_rarity_uncommon', rare: 'card_rarity_rare', epic: 'card_rarity_epic' },
  TUNING: {
    // Sık (common)
    piercing_shot:      { rarity: 'common',   max: 10, base: 2,    step: 1 },     // içinden geçtiği düşman sayısı
    bouncy_walls:       { rarity: 'common',   max: 10, base: 2,    step: 1 },     // ekran kenarından sekme sayısı
    bullet_speed_up:    { rarity: 'common' },
    knockback_impact:   { rarity: 'common' },
    max_hp_boost:       { rarity: 'common',   max: 10 },                          // her alışta maks can +%10
    full_feast_heal:    { rarity: 'common' },
    hull_regen:         { rarity: 'common',   max: 10, base: 1,    step: 0.5 },   // can / sn
    xp_overdrive:       { rarity: 'common',   max: 10, base: 0.15, step: 0.05 },  // XP çarpanı bonusu
    // Orta (uncommon)
    rapid_fire_1:       { rarity: 'uncommon', max: 10, base: 0.10, step: 0.10 },  // atış hızı bonusu
    double_caliber_step:{ rarity: 'uncommon' },
    diagonal_shot:      { rarity: 'uncommon' },
    multishot_burst:    { rarity: 'uncommon' },
    ricochet_shot:      { rarity: 'uncommon', max: 10, base: 2,    step: 1 },     // düşmandan düşmana sekme sayısı
    homing_bullets:     { rarity: 'uncommon' },
    giant_bullets:      { rarity: 'uncommon' },
    sawblade_disc:      { rarity: 'uncommon' },
    sonic_wave:         { rarity: 'uncommon' },
    fire_rounds:        { rarity: 'uncommon', max: 10, base: 0.50, step: 0.05 },  // yakma: saldırı gücünün oranı / sn
    ice_rounds:         { rarity: 'uncommon', max: 10, base: 0.25, step: 0.02 },  // yavaşlatma oranı
    acid_rounds:        { rarity: 'uncommon', max: 10, base: 0.25, step: 0.03 },  // zehir: saldırı gücünün oranı / sn
    rapid_fire_2:       { rarity: 'uncommon' },
    damage_up_1:        { rarity: 'uncommon' },
    crit_chance:        { rarity: 'uncommon', max: 10, base: 0.08, step: 0.04 },  // kritik şans
    orbital_orbs:       { rarity: 'uncommon' },
    orbital_anchors:    { rarity: 'uncommon', max: 8 },
    periodic_shield:    { rarity: 'uncommon' },
    // Nadir (rare)
    front_shot:         { rarity: 'rare' },
    side_shot:          { rarity: 'rare' },
    fan_spread:         { rarity: 'rare' },
    laser_beam:         { rarity: 'rare' },
    twin_laser:         { rarity: 'rare' },
    homing_missiles:    { rarity: 'rare' },
    spinach_barrage:    { rarity: 'rare' },
    auto_shoulder_cannon:{ rarity: 'rare' },
    chain_lightning:    { rarity: 'rare' },
    explosive_shots:    { rarity: 'rare' },
    split_shrapnel:     { rarity: 'rare' },
    boss_hunter:        { rarity: 'rare',     max: 10, base: 0.15, step: 0.05 },  // boss/elit hasar bonusu
    berserker_rage:     { rarity: 'rare',     max: 10, base: 0.16, step: 0.04 },  // eksik cana göre en fazla bonus
    wingman_add:        { rarity: 'rare',     max: 6 },                           // her alışta +1 yardımcı uçak
    vampiric_leech:     { rarity: 'rare',     max: 10, base: 1,    step: 0.25 },  // öldürme başına can
    dodge_cloak:        { rarity: 'rare',     max: 10, base: 0.10, step: 0.02 },  // sıyrılma şansı
    crit_damage:        { rarity: 'rare',     max: 10, base: 0.30, step: 0.30 },  // kritik çarpanı bonusu
    // Çok nadir (epic)
    headshot_kill:      { rarity: 'epic',     max: 9,  base: 0.02, step: 0.01 },  // ilk isabette anında infaz şansı (%2 → %10)
    laser_overcharge:   { rarity: 'epic' },
    plasma_nuke_cannon: { rarity: 'epic' },
    lightning_storm:    { rarity: 'epic' },
    omni_nova_ring:     { rarity: 'epic' }
  },

  // Açıklamadaki {v}: alınacak seviyenin değeri (fmt: pct = yüzde, num = sayı, x = çarpan)
  VALUE_FMT: {
    acid_rounds: 'pct', fire_rounds: 'pct', ice_rounds: 'pct', rapid_fire_1: 'pct', crit_chance: 'pct',
    crit_damage: 'x', piercing_shot: 'num', bouncy_walls: 'num', ricochet_shot: 'num', hull_regen: 'num',
    vampiric_leech: 'num', dodge_cloak: 'pct', berserker_rage: 'pct', boss_hunter: 'pct', xp_overdrive: 'pct',
    headshot_kill: 'pct'
  },

  // Kartta gösterilecek açıklama: {v} = bir sonraki seviyenin toplam değeri
  describe(player, sk, desc) {
    if (desc.indexOf('{v}') === -1) return desc;
    const t = this.TUNING[sk.id] || {};
    const cur = (player.skills && player.skills[sk.id]) || 0;
    let v = (t.base || 0) + cur * (t.step || 0);
    const f = this.VALUE_FMT[sk.id];
    let txt;
    if (f === 'pct') txt = (window.I18N && window.I18N.lang === 'TR') ? '%' + Math.round(v * 100) : Math.round(v * 100) + '%';
    else if (f === 'x') txt = (Math.round(v * 10) / 10).toString();
    else txt = (Math.round(v * 100) / 100).toString();
    return desc.replace('{v}', txt);
  },

  // Tuning verisini yetenek tanımlarına uygula (max seviye + nadirlik)
  initTuning() {
    if (this._tuned) return;
    this._tuned = true;
    for (let i = 0; i < this.SKILLS.length; i++) {
      const sk = this.SKILLS[i];
      const t = this.TUNING[sk.id] || {};
      sk.max = t.max || 1;
      sk.rarity = t.rarity || 'uncommon';
    }
  },

  // Seviyeli yetenek değeri (alınmadıysa 0)
  val(player, id) {
    const lvl = (player && player.skills && player.skills[id]) || 0;
    if (lvl <= 0) return 0;
    const t = this.TUNING[id];
    if (!t || t.base === undefined) return lvl;
    return t.base + (lvl - 1) * (t.step || 0);
  },

  getSkillById(id) {
    for (let i = 0; i < this.SKILLS.length; i++) {
      if (this.SKILLS[i].id === id) return this.SKILLS[i];
    }
    return null;
  },

  // Nadirlik ağırlıklı, tekrarsız 3 seçim
  rollThreeChoices(player) {
    this.initTuning();
    const pool = [];
    for (let i = 0; i < this.SKILLS.length; i++) {
      const sk = this.SKILLS[i];
      const cur = (player.skills && player.skills[sk.id]) || 0;
      if (cur < (sk.max || 1)) pool.push(sk);
    }
    const picks = [];
    while (picks.length < 3 && pool.length > 0) {
      let total = 0;
      for (let i = 0; i < pool.length; i++) total += this.RARITY_WEIGHT[pool[i].rarity] || 6;
      let r = Math.random() * total;
      let idx = pool.length - 1;
      for (let i = 0; i < pool.length; i++) {
        r -= this.RARITY_WEIGHT[pool[i].rarity] || 6;
        if (r <= 0) { idx = i; break; }
      }
      picks.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return picks;
  },

  applySkill(player, skillId) {
    this.initTuning();
    if (!player.skills) player.skills = {};
    const sk = this.getSkillById(skillId);
    const maxLvl = (sk && sk.max) || 1;
    const cur = player.skills[skillId] || 0;
    player.skills[skillId] = Math.min(maxLvl, cur + 1);

    const cfg = window.GAME_CONFIG;
    const maxWep = cfg.WEAPON_LADDER.length - 1;

    switch (skillId) {
      case 'front_shot':
        if (player.weaponLevel < maxWep) player.weaponLevel++;
        else player.powerBonus += 0.10;
        break;

      case 'double_caliber_step':
        // Her mermi yarım hasarlı ikiz mermiye bölünür; +%10 saldırı gücü getTotalDamageMult içinde
        break;

      case 'fan_spread':
      case 'side_shot':
        if (player.weaponLevel < maxWep) player.weaponLevel++;
        break;

      case 'rapid_fire_1': {
        const t = this.TUNING.rapid_fire_1;
        player.bonusFireRate += (cur === 0 ? t.base : t.step);
        break;
      }

      case 'rapid_fire_2':
        player.bonusFireRate += 0.30;
        break;

      case 'damage_up_1':
        player.powerBonus += 0.15;
        break;

      case 'crit_chance': {
        const t = this.TUNING.crit_chance;
        player.critChance = Math.min(0.75, player.critChance + (cur === 0 ? t.base : t.step));
        break;
      }

      case 'crit_damage': {
        const t = this.TUNING.crit_damage;
        if (cur === 0) player.critChance = Math.min(0.75, player.critChance + 0.06);
        player.critMult += (cur === 0 ? t.base : t.step);
        break;
      }

      case 'wingman_add':
        player.addWingmen();
        break;

      case 'max_hp_boost': {
        const addMax = Math.max(10, Math.round(player.maxHp * 0.10));
        player.maxHp += addMax;
        const healAmt = Math.max(15, Math.round(player.maxHp * 0.15));
        player.hp = Math.min(player.maxHp, player.hp + healAmt);
        break;
      }

      case 'full_feast_heal':
        player.hp = player.maxHp;
        player.shieldTimer = Math.max(player.shieldTimer, 6.0);
        break;

      case 'laser_overcharge':
        if (!player.skills.laser_beam && !player.skills.twin_laser) {
          player.skills.laser_beam = 1;
        }
        break;

      case 'periodic_shield':
        player.shieldTimer = Math.max(player.shieldTimer, 3.5);
        break;

      case 'xp_overdrive':
        break;
    }

    return player.skills[skillId];
  }
};

window.SkillSystem.initTuning();
