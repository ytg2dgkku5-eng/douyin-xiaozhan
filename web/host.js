'use strict';
// 信息流入口由抖音提供，游戏只根据宿主的实际场景启用操作。
(function () {
  const Host = {
    // 'feed' | 'detail'；宿主尚未给场景时按 Feed 处理
    scene: 'feed',
    visible: true,
    snap: null,
    isFeed() { return this.scene !== 'detail'; },
    isDetail() { return this.scene === 'detail'; },

    init() {
      const dyApi = window.dy;
      if (!dyApi) return;
      try {
        if (typeof dyApi.onLifecycleChange === 'function') {
          dyApi.onLifecycleChange((st) => {
            if (!st) return;
            const before = this.scene, wasVisible = this.visible;
            this.visible = st.visible !== false;
            this.scene = st.scene === 'detail' ? 'detail' : 'feed';
            if ((before !== this.scene || wasVisible !== this.visible) && this.onTransition) {
              this.onTransition();
            }
            if (st.type === 'show' && typeof this.onShow === 'function') {
              this.onShow(st);
            }
          });
        }
        if (typeof dyApi.watchSafeArea === 'function') {
          dyApi.watchSafeArea((s) => { this.snap = s || null; if(this.onLayout)this.onLayout(); });
        } else if (typeof dyApi.refreshSafeArea === 'function') {
          this.snap = dyApi.refreshSafeArea();
        }
      } catch (e) {
        console.warn('host init failed', e);
      }
    }
  };

  window.Host = Host;
  Host.init();
})();
