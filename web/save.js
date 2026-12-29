'use strict';
// 存档：localStorage 作为同步镜像与浏览器降级；抖音内额外整份云同步。
// 云档合并：最高分取大、收集计数取大、星辰绳取或、祝福语按羊种并集。
// 云档未成功读取前不写云，避免用旧本地快照覆盖云端进度；写入 3 秒合并限频。
(function () {
  const KEYS = {
    score: 'newyear.stars.score',
    catches: 'newyear.stars.catches',
    blue: 'newyear.stars.blue',
    rope: 'newyear.stars.rope',
    shop:'newyear.stars.shop',
    wishes: 'newyear.stars.wishes'
  };
  const SAVE_VERSION = 2;
  const CLOUD_INTERVAL = 3000;

  function num(v) {
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function readJSON(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch (e) { return {}; }
  }

  function readLocal() {
    let catches = {};
    let wishes = {};
    try { catches = JSON.parse(localStorage.getItem(KEYS.catches)) || {}; } catch (e) {}
    try { wishes = JSON.parse(localStorage.getItem(KEYS.wishes)) || {}; } catch (e) {}
    return {
      score: num(localStorage.getItem(KEYS.score)),
      catches: catches && typeof catches === 'object' ? catches : {},
      blue: localStorage.getItem(KEYS.blue) === '1',
      rope: localStorage.getItem(KEYS.rope) || (localStorage.getItem(KEYS.blue) === '1' ? 'aries' : ''),
      shop: readJSON(KEYS.shop),
      wishes: wishes && typeof wishes === 'object' ? wishes : {}
    };
  }

  function writeLocal(d) {
    try {
      localStorage.setItem(KEYS.score, String(d.score));
      localStorage.setItem(KEYS.catches, JSON.stringify(d.catches));
      localStorage.setItem(KEYS.blue, d.blue ? '1' : '0');
      if(d.rope) localStorage.setItem(KEYS.rope,d.rope);
      localStorage.setItem(KEYS.shop, JSON.stringify(d.shop));
      localStorage.setItem(KEYS.wishes, JSON.stringify(d.wishes));
    } catch (e) {}
  }

  function merge(local, remote) {
    const catches = Object.assign({}, local.catches);
    if (remote.catches && typeof remote.catches === 'object') {
      for (const k of Object.keys(remote.catches)) {
        catches[k] = Math.max(num(catches[k]), num(remote.catches[k]));
      }
    }
    const wishes = Object.assign({}, remote.wishes || {}, local.wishes || {});
    const localShop=local.shop||{},remoteShop=remote.shop||{};
    const owned=s=>Array.isArray(s.owned)?s.owned:[];
    const shop={owned:[...new Set([...owned(localShop),...owned(remoteShop)])],
      night:localShop.night??remoteShop.night??false};
    return {
      v: SAVE_VERSION,
      score: Math.max(num(local.score), num(remote.score)),
      catches,
      blue: !!(local.blue || remote.blue),
      rope: local.rope || remote.rope || (remote.blue ? 'aries' : 'red'),
      shop,
      wishes
    };
  }

  const Save = {
    score: 0,
    catches: {},
    blue: false,
    wishes: {},
    canCloud: false,
    dirty: false,
    inflight: false,
    revision: 0,
    timer: null,
    onMerged: null,

    init() {
      const d = readLocal();
      this.score = d.score;
      this.catches = d.catches;
      this.blue = d.blue;
      this.wishes = d.wishes;
      this.registerLifecycle();
      this.load();
    },

    // 游戏内原有 localStorage 写入完成后调用：调度一次合并云存。
    schedule() {
      this.revision++;
      this.dirty = true;
      if (!this.cloudAvailable()) return;
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => this.flush(), CLOUD_INTERVAL);
    },

    cloudAvailable() {
      return this.canCloud && window.dy && typeof dy.saveArchive === 'function';
    },

    snapshotFromStorage() {
      const d = readLocal();
      this.score = d.score;
      this.catches = d.catches;
      this.blue = d.blue;
      this.wishes = d.wishes;
      return d;
    },

    async flush() {
      if (this.timer) { clearTimeout(this.timer); this.timer = null; }
      if (!this.cloudAvailable() || this.inflight || !this.dirty) return;
      const data = this.snapshotFromStorage();
      const revision=this.revision;
      this.inflight = true;
      try {
        const res = await dy.saveArchive(JSON.stringify(Object.assign({ v: SAVE_VERSION }, data)));
        if (res && res.ok) {
          this.dirty = this.revision!==revision;
        } else {
          console.warn('saveArchive rejected', res && res.code, res && res.logid);
        }
      } catch (e) {
        console.warn('saveArchive failed', e && e.message);
      } finally {
        this.inflight = false;
        if (this.dirty && this.cloudAvailable()) this.schedule();
      }
    },

    async load() {
      if (!(window.dy && typeof dy.loadArchive === 'function')) return;
      try {
        const res = await dy.loadArchive();
        if(!res || !res.ok)return;
        // 无论是否有云档，读取成功后才允许后续云写
        this.canCloud = true;
        if (res && res.ok && res.exist && res.archive) {
          let remote = null;
          try { remote = typeof res.archive === 'string' ? JSON.parse(res.archive) : res.archive; }
          catch (e) { console.warn('cloud archive corrupted', e); }
          if (remote && typeof remote === 'object') {
            // 以当前本地为准合并，保留读档期间玩家刚产生的进度
            const merged = merge(readLocal(), remote);
            writeLocal(merged);
            this.score = merged.score;
            this.catches = merged.catches;
            this.blue = merged.blue;
            this.wishes = merged.wishes;
            if (typeof this.onMerged === 'function') {
              try { this.onMerged(merged); } catch (e) { console.warn('onMerged failed', e); }
            }
          }
        }
        if (this.dirty) this.flush();
      } catch (e) {
        // 读档失败：暂不写云，本地继续玩；回前台时重试
        this.canCloud = false;
        console.warn('loadArchive failed', e && e.message);
      }
    },

    registerLifecycle() {
      if (!(window.dy && typeof dy.onLifecycleChange === 'function')) return;
      try {
        dy.onLifecycleChange((st) => {
          if (st && st.type === 'show') {
            if (!this.canCloud) this.load();
            else if (this.dirty) this.flush();
          }
        });
      } catch (e) {}
    }
  };

  window.Save = Save;
  Save.init();
})();
