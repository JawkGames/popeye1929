// AdMob Yöneticisi (@capacitor-community/admob v8)
// Android uygulamasında (Capacitor) gerçek reklam, tarayıcıda reklamsız simülasyon.
// - AB/GDPR izin penceresi (UMP) reklam yüklenmeden önce sorulur
// - Üç reklam türü (Ödüllü Video, Ödüllü Geçiş, Geçiş) tek ortak yükle / göster / tekrar-dene sistemini kullanır
// - Ses geri açma ve yeniden yükleme reklam KAPANINCA (Dismissed / FailedToShow olayı) yapılır
// - Ödül sadece ...Reward olayı geldiyse verilir
window.Ads = {
  ready: false,
  initPromise: null,
  lastInterstitial: 0,
  INTERSTITIAL_GAP_MS: 90000,      // İki geçiş reklamı arası en az 90 sn
  INTERSTITIAL_MIN_STAGES: 2,      // Oyuncunun ömür boyu ilk 2 bölümünde geçiş reklamı yok
  RETRY_FIRST_MS: 30000,           // Yükleme hatasında ilk bekleme 30 sn
  RETRY_MAX_MS: 300000,            // İkiye katlanarak en fazla 5 dk
  SHOW_TIMEOUT_MS: 150000,         // Kapanma olayı hiç gelmezse güvenlik zaman aşımı
  STAGES_KEY: 'popeye1929_stages_cleared',

  // Reklam türleri: config kimliği, eklenti fonksiyonları ve kapanış/ödül olay adları
  TYPES: {
    rewarded: {
      idKey: 'REWARDED_REVIVE',
      prepare: 'prepareRewardVideoAd',
      show: 'showRewardVideoAd',
      events: { dismissed: 'onRewardedVideoAdDismissed', failedToShow: 'onRewardedVideoAdFailedToShow', reward: 'onRewardedVideoAdReward' }
    },
    rewardedInterstitial: {
      idKey: 'REWARDED_INTERSTITIAL',
      prepare: 'prepareRewardInterstitialAd',
      show: 'showRewardInterstitialAd',
      events: { dismissed: 'onRewardedInterstitialAdDismissed', failedToShow: 'onRewardedInterstitialAdFailedToShow', reward: 'onRewardedInterstitialAdReward' }
    },
    interstitial: {
      idKey: 'INTERSTITIAL_STAGE',
      prepare: 'prepareInterstitial',
      show: 'showInterstitial',
      events: { dismissed: 'interstitialAdDismissed', failedToShow: 'interstitialAdFailedToShow', reward: null }
    }
  },

  // Tür başına durum: yüklü mü, yükleniyor mu, tekrar deneme süresi/zamanlayıcısı, açık gösterim
  state: {},

  plugin() {
    const C = window.Capacitor;
    if (!C || typeof C.isNativePlatform !== 'function' || !C.isNativePlatform()) return null;
    return (C.Plugins && C.Plugins.AdMob) || null;
  },

  st(type) {
    if (!this.state[type]) {
      this.state[type] = { loaded: false, loading: false, retryMs: 0, retryTimer: null, active: null };
    }
    return this.state[type];
  },

  supported(type) {
    const ad = this.plugin();
    const t = this.TYPES[type];
    return Boolean(ad && t && typeof ad[t.prepare] === 'function' && typeof ad[t.show] === 'function' &&
      window.GAME_CONFIG.ADMOB[t.idKey]);
  },

  init() {
    if (this.initPromise) return this.initPromise;
    const ad = this.plugin();
    if (!ad) return Promise.resolve();
    this.initPromise = (async () => {
      try {
        await ad.initialize({ initializeForTesting: Boolean(window.GAME_CONFIG.ADMOB.IS_TEST) });
      } catch (e) {
        console.warn('[Ads] init', e);
        this.initPromise = null;
        return;
      }

      // 1) AB İzin Penceresi (UMP / GDPR): reklam yüklenmeden önce; hata verirse oyun durmaz
      try {
        const info = await ad.requestConsentInfo();
        if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') {
          await ad.showConsentForm();
        }
        await this.refreshPrivacyStatus(ad);
      } catch (e) {
        console.warn('[Ads] consent', e);
      }

      this.bindEvents(ad);
      this.ready = true;
      Object.keys(this.TYPES).forEach((type) => this.load(type));
    })();
    return this.initPromise;
  },

  // Gizlilik seçenekleri butonu yalnızca UMP "gerekli" dediği ülkelerde (AB/EEA, UK vb.) görünür
  async refreshPrivacyStatus(ad) {
    try {
      const info = await ad.requestConsentInfo();
      this.privacyRequired = Boolean(info && info.privacyOptionsRequirementStatus === 'REQUIRED');
    } catch (e) {
      this.privacyRequired = false;
    }
  },

  needsPrivacyButton() {
    return Boolean(this.privacyRequired);
  },

  // Oyuncunun izin tercihini yeniden açar (Google'ın zorunlu tuttuğu giriş noktası)
  async showPrivacyOptions() {
    const ad = this.plugin();
    if (!ad || typeof ad.showPrivacyOptionsForm !== 'function') return;
    const prev = this.pauseAudioForAd();
    try {
      await ad.showPrivacyOptionsForm();
    } catch (e) {
      console.warn('[Ads] privacy options', e);
    }
    this.restoreAudioAfterAd(prev);
    await this.refreshPrivacyStatus(ad);
  },

  // Kapanış / gösterilemedi / ödül olaylarını her tür için bir kez bağla
  bindEvents(ad) {
    if (this.eventsBound || typeof ad.addListener !== 'function') return;
    this.eventsBound = true;
    Object.keys(this.TYPES).forEach((type) => {
      const ev = this.TYPES[type].events;
      ad.addListener(ev.dismissed, () => this.finish(type, false));
      ad.addListener(ev.failedToShow, () => this.finish(type, true));
      if (ev.reward) {
        ad.addListener(ev.reward, () => {
          const a = this.st(type).active;
          if (a) a.rewarded = true;
        });
      }
    });
  },

  // 2) Ortak yükleme: aynı anda tek istek, hata olursa 30 sn → 60 → 120 … en fazla 5 dk ile tekrar
  async load(type) {
    const ad = this.plugin();
    const s = this.st(type);
    if (!ad || !this.ready || !this.supported(type) || s.loaded || s.loading) return s.loaded;
    s.loading = true;
    if (s.retryTimer) { clearTimeout(s.retryTimer); s.retryTimer = null; }
    try {
      await ad[this.TYPES[type].prepare]({ adId: window.GAME_CONFIG.ADMOB[this.TYPES[type].idKey] });
      s.loaded = true;
      s.retryMs = 0;
    } catch (e) {
      s.loaded = false;
      s.retryMs = s.retryMs ? Math.min(this.RETRY_MAX_MS, s.retryMs * 2) : this.RETRY_FIRST_MS;
      console.warn(`[Ads] ${type} yüklenemedi, ${s.retryMs / 1000} sn sonra tekrar`, e);
      s.retryTimer = setTimeout(() => { s.retryTimer = null; this.load(type); }, s.retryMs);
    } finally {
      s.loading = false;
    }
    return s.loaded;
  },

  // Reklam açıkken oyun sesini sustur (AdMob & Google Play politikası)
  pauseAudioForAd() {
    const am = window.AudioManager;
    if (!am) return false;
    const prev = Boolean(am.adPaused);
    am.adPaused = true;
    am.muted = true;
    if (am.setMusicActive) am.setMusicActive(false);
    return prev;
  },

  restoreAudioAfterAd(prev) {
    const am = window.AudioManager;
    if (!am) return;
    am.adPaused = Boolean(prev);
    am.muted = (am.soundMode >= 2);
    am.musicMuted = (am.soundMode >= 1);
  },

  // 3) Ortak gösterim: sonuç reklam KAPANINCA döner (ödül olayı geldiyse true)
  async showType(type) {
    const ad = this.plugin();
    if (!ad) return null; // tarayıcı: çağıran simülasyona karar verir
    await this.init();
    if (!this.supported(type)) return false;
    const s = this.st(type);
    if (s.active) return false;
    if (!s.loaded) {
      await this.load(type);
      if (!s.loaded) return false;
    }

    return new Promise((resolve) => {
      const active = { rewarded: false, resolve, audioPrev: this.pauseAudioForAd(), timer: null };
      s.active = active;
      active.timer = setTimeout(() => this.finish(type, true), this.SHOW_TIMEOUT_MS);
      s.loaded = false; // gösterilen reklam tüketildi
      Promise.resolve()
        .then(() => ad[this.TYPES[type].show]())
        .catch((e) => {
          console.warn(`[Ads] ${type} gösterilemedi`, e);
          this.finish(type, true);
        });
    });
  },

  // Reklam kapandı / gösterilemedi: sesi aç, sonucu ver, yenisini yükle
  finish(type, failed) {
    const s = this.st(type);
    const a = s.active;
    if (!a) return;
    s.active = null;
    clearTimeout(a.timer);
    this.restoreAudioAfterAd(a.audioPrev);
    if (type === 'interstitial' && !failed) this.lastInterstitial = Date.now();
    a.resolve(!failed && a.rewarded);
    this.load(type);
  },

  // Büyük ödüllü video: ödül alınırsa true. Tarayıcıda direkt true.
  async showRewarded() {
    const r = await this.showType('rewarded');
    return r === null ? true : r;
  },

  // Hızlı ödüllü geçiş reklamı: hazır/destekli değilse normal ödüllü videoya düşer. Tarayıcıda direkt true.
  async showRewardedInterstitial() {
    if (!this.plugin()) return true;
    if (this.supported('rewardedInterstitial')) {
      const s = this.st('rewardedInterstitial');
      if (!s.loaded) await this.load('rewardedInterstitial');
      if (s.loaded) return this.showType('rewardedInterstitial');
    }
    return this.showRewarded();
  },

  // Ömür boyu tamamlanan bölüm sayısı (ilk bölümlerde geçiş reklamı göstermemek için)
  getStagesCleared() {
    try { return parseInt(localStorage.getItem(this.STAGES_KEY) || '0', 10) || 0; } catch (e) { return 0; }
  },

  noteStageCleared() {
    try { localStorage.setItem(this.STAGES_KEY, String(this.getStagesCleared() + 1)); } catch (e) {}
  },

  // 4) Geçiş reklamı: sadece doğal molalarda (bölüm geçişi karartması, ölüp yeniden başlarken).
  // Kurallar: ilk 2 bölüm yok, 90 sn aralık. Reklam kapanınca (ya da gösterilmezse hemen) çözülür.
  async showInterstitial() {
    if (!this.plugin()) return false;
    if (this.getStagesCleared() < this.INTERSTITIAL_MIN_STAGES) return false;
    if (Date.now() - this.lastInterstitial < this.INTERSTITIAL_GAP_MS) return false;
    const s = this.st('interstitial');
    if (!s.loaded) { this.load('interstitial'); return false; } // molada bekletme yok: hazır değilse atla
    await this.showType('interstitial');
    return true;
  }
};

if (document.readyState === 'complete') {
  window.Ads.init();
} else {
  window.addEventListener('load', () => window.Ads.init());
}
