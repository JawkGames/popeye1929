// 16 Prestij Uçağı (P0..P15): her prestijde (PRESTIGE_EVERY boss'ta bir) sıradaki uçak açılır.
// Atlas: assets/player_prestige16_atlas.png -> player_pr{N}_center / _left / _right (src/atlas.js)
// nozzles: egzoz ağızları, çizilen uçak boyutuna göre merkezden oran (x: genişlik, y: yükseklik, w: ağız genişliği).
// Pervaneli uçaklarda (P0..P7) egzoz alevi yok; P15'in alevleri görselin içinde.
window.PRESTIGE_PLANES = (function () {
  const twin = (cx, cy, lx, ly, rx, ry, w) => ({
    center: [{ x: cx[0], y: cy, w }, { x: cx[1], y: cy, w }],
    left:   [{ x: lx[0], y: ly, w }, { x: lx[1], y: ly, w }],
    right:  [{ x: rx[0], y: ry, w }, { x: rx[1], y: ry, w }]
  });
  const single = (cx, cy, lx, ly, rx, ry, w) => ({
    center: [{ x: cx, y: cy, w }],
    left:   [{ x: lx, y: ly, w }],
    right:  [{ x: rx, y: ry, w }]
  });
  const FL = {
    orange: { core: '255,245,200', mid: '255,145,35',  outer: '255,65,10'  },
    red:    { core: '255,235,160', mid: '255,105,15',  outer: '205,25,5'   },
    cyan:   { core: '235,255,255', mid: '45,235,255',  outer: '0,130,255'  },
    blue:   { core: '240,255,255', mid: '85,225,255',  outer: '15,120,245' },
    violet: { core: '255,235,255', mid: '255,90,170',  outer: '200,20,90'  }
  };
  const prop = { nozzles: null, flame: FL.orange };
  return [
    prop, prop, prop, prop, prop, prop, prop, prop,                                                   // P0..P7 pervaneli
    { nozzles: single(0.0, 0.48, -0.05, 0.475, 0.025, 0.475, 0.05), flame: FL.orange },             // P8  düz kanatlı jet
    { nozzles: single(0.0, 0.47, -0.065, 0.46, 0.0, 0.46, 0.05), flame: FL.orange },                // P9  ok kanatlı jet
    { nozzles: twin([-0.075, 0.065], 0.465, [-0.145, -0.01], 0.465, [-0.01, 0.14], 0.465, 0.06), flame: FL.red },   // P10
    { nozzles: twin([-0.09, 0.095], 0.435, [-0.14, 0.01], 0.44, [-0.045, 0.14], 0.44, 0.065), flame: FL.cyan },     // P11
    { nozzles: twin([-0.05, 0.04], 0.45, [-0.125, -0.015], 0.45, [0.0, 0.11], 0.45, 0.055), flame: FL.orange },     // P12
    { nozzles: twin([-0.06, 0.06], 0.315, [-0.13, -0.015], 0.325, [-0.015, 0.12], 0.325, 0.055), flame: FL.blue },  // P13
    { nozzles: twin([-0.105, 0.09], 0.43, [-0.16, 0.03], 0.435, [-0.03, 0.16], 0.435, 0.06), flame: FL.violet },    // P14
    { nozzles: null, flame: FL.cyan }                                                                                // P15 (alev görselde)
  ];
})();
