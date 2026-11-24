// B站播放器原生底栏按钮与简洁毛玻璃设置面板
const STYLE_ID = 'fg-bili-ui-style';

const CSS = `
.fg-bili-ctrl {
  position: relative !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 auto !important;
  width: auto !important;
  min-width: 44px !important;
  max-width: none !important;
  height: 22px !important;
  margin: 0 6px 0 0 !important;
  padding: 0 4px !important;
  vertical-align: middle !important;
  overflow: visible !important;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif !important;
  user-select: none !important;
  z-index: 40 !important;
}
.fg-bili-trigger {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 100% !important;
  width: auto !important;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
  color: hsla(0, 0%, 100%, 0.8) !important;
  font-weight: 600 !important;
  font-size: inherit !important;
  line-height: 1 !important;
  font-variant-numeric: tabular-nums !important;
  cursor: pointer !important;
  white-space: nowrap !important;
  outline: none !important;
  transition: color .15s ease !important;
}
.fg-bili-ctrl:hover .fg-bili-trigger,
.fg-bili-ctrl[data-open="true"] .fg-bili-trigger {
  color: #ffffff !important;
}
.fg-bili-ctrl[data-running="true"] .fg-bili-trigger {
  color: #00aeec !important;
}
.fg-bili-ctrl[data-preparing="true"] .fg-bili-trigger {
  color: #ffd166 !important;
  animation: fg-bili-pulse 1s ease-in-out infinite !important;
}
@keyframes fg-bili-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

.fg-bili-ctrl::before {
  content: "";
  position: absolute;
  left: -14px;
  right: -14px;
  bottom: 100%;
  height: 18px;
  display: none;
}
.fg-bili-ctrl[data-open="true"]::before {
  display: block;
}

.fg-bili-popover {
  position: absolute !important;
  left: 50% !important;
  bottom: calc(100% + 14px) !important;
  width: 296px !important;
  max-height: 360px !important;
  overflow-y: auto !important;
  overscroll-behavior: contain !important;
  padding: 12px 13px !important;
  border-radius: 10px !important;
  background: rgba(20, 22, 27, 0.93) !important;
  backdrop-filter: blur(20px) saturate(1.2) !important;
  -webkit-backdrop-filter: blur(20px) saturate(1.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.56) !important;
  color: #edf1f7 !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
  text-align: left !important;
  cursor: default !important;
  opacity: 0 !important;
  visibility: hidden !important;
  pointer-events: none !important;
  transform: translate(var(--fg-shift-x, -50%), 6px) scale(0.98) !important;
  transition: opacity .15s ease, transform .15s ease, visibility 0s linear .15s !important;
  scrollbar-width: thin !important;
  scrollbar-color: rgba(255, 255, 255, 0.2) transparent !important;
}
.fg-bili-ctrl[data-open="true"] .fg-bili-popover {
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
  transform: translate(var(--fg-shift-x, -50%), 0) scale(1) !important;
  transition: opacity .15s ease, transform .15s ease, visibility 0s linear !important;
}
.fg-bili-popover * {
  box-sizing: border-box !important;
}

.fg-bili-head {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 10px !important;
  padding-bottom: 9px !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
}
.fg-bili-head-title {
  display: flex !important;
  flex-direction: column !important;
  gap: 2px !important;
  min-width: 0 !important;
}
.fg-bili-head-title strong {
  font-size: 13px !important;
  font-weight: 700 !important;
  color: #fff !important;
}
.fg-bili-head-sub {
  font-size: 11px !important;
  color: #939dab !important;
  font-variant-numeric: tabular-nums !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
.fg-bili-ctrl[data-running="true"] .fg-bili-head-sub {
  color: #4dc8ff !important;
}

.fg-bili-section {
  margin-top: 10px !important;
}
.fg-bili-sec-label {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  margin-bottom: 5px !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  color: #8d96a4 !important;
}
.fg-bili-sec-val {
  color: #4dc8ff !important;
  font-variant-numeric: tabular-nums !important;
}

.fg-bili-seg {
  display: grid !important;
  grid-auto-flow: column !important;
  grid-auto-columns: 1fr !important;
  gap: 2px !important;
  padding: 3px !important;
  border-radius: 7px !important;
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.07) !important;
}
.fg-bili-seg button {
  min-height: 26px !important;
  padding: 3px 2px !important;
  border: 0 !important;
  border-radius: 5px !important;
  background: transparent !important;
  color: #a6b0be !important;
  font: 500 11.5px/1.15 inherit !important;
  cursor: pointer !important;
  white-space: nowrap !important;
  transition: background-color .12s ease, color .12s ease !important;
}
.fg-bili-seg button:hover {
  color: #fff !important;
}
.fg-bili-seg button[data-active="true"] {
  background: #00aeec !important;
  color: #fff !important;
  font-weight: 600 !important;
}
.fg-bili-seg button small {
  display: block !important;
  margin-top: 1px !important;
  font-size: 9.5px !important;
  opacity: 0.78 !important;
}

.fg-bili-toggles {
  display: grid !important;
  grid-template-columns: 1fr 1fr !important;
  gap: 5px !important;
}
.fg-bili-toggle {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 6px !important;
  padding: 6px 8px !important;
  border-radius: 7px !important;
  background: rgba(255, 255, 255, 0.04) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  color: #d7dee8 !important;
  font-size: 11.5px !important;
  cursor: pointer !important;
}
.fg-bili-toggle:hover {
  background: rgba(255, 255, 255, 0.08) !important;
}

.fg-bili-sr-box {
  margin-top: 7px !important;
  padding: 7px 9px !important;
  border-radius: 7px !important;
  background: rgba(0, 174, 236, 0.08) !important;
  border: 1px solid rgba(0, 174, 236, 0.25) !important;
}
.fg-bili-sr-box[hidden] {
  display: none !important;
}
.fg-bili-slider {
  -webkit-appearance: none !important;
  appearance: none !important;
  width: 100% !important;
  height: 4px !important;
  margin: 6px 0 2px !important;
  border-radius: 4px !important;
  background: rgba(255, 255, 255, 0.16) !important;
  outline: none !important;
  cursor: pointer !important;
}
.fg-bili-slider::-webkit-slider-thumb {
  -webkit-appearance: none !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 50% !important;
  background: #00aeec !important;
  border: 2px solid #fff !important;
}

.fg-bili-sw {
  appearance: none !important;
  -webkit-appearance: none !important;
  width: 30px !important;
  height: 17px !important;
  border-radius: 17px !important;
  background: rgba(255, 255, 255, 0.2) !important;
  position: relative !important;
  cursor: pointer !important;
  outline: none !important;
  flex: none !important;
  margin: 0 !important;
  transition: background-color .15s ease !important;
}
.fg-bili-sw::after {
  content: "" !important;
  position: absolute !important;
  top: 2px !important;
  left: 2px !important;
  width: 13px !important;
  height: 13px !important;
  border-radius: 50% !important;
  background: #fff !important;
  transition: left .15s ease !important;
}
.fg-bili-sw:checked {
  background: #00aeec !important;
}
.fg-bili-sw:checked::after {
  left: 15px !important;
}

.fg-bili-foot {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  margin-top: 10px !important;
  padding-top: 8px !important;
  border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
  font-size: 11px !important;
  color: #7c8593 !important;
}
.fg-bili-gpu {
  min-width: 0 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}
.fg-bili-more {
  flex: none !important;
  padding: 3px 8px !important;
  border-radius: 5px !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  background: rgba(255, 255, 255, 0.05) !important;
  color: #c5cedb !important;
  font: 500 11px/1.3 inherit !important;
  cursor: pointer !important;
}
.fg-bili-more:hover {
  background: rgba(255, 255, 255, 0.12) !important;
  color: #fff !important;
}
`;

function shortGpuName(raw) {
  if (!raw || raw === '-') return 'WebGPU 就绪';
  return raw
    .replace(/^ANGLE\s*\([^,]+,\s*/i, '')
    .replace(/\s*\([^)]*Direct3D[^)]*\).*$/i, '')
    .replace(/\s*\(0x[0-9a-f]+\).*$/i, '')
    .trim();
}

function calcLoadPct(st) {
  const r = st?.pacer;
  if (!st?.running || !r) return null;
  const targetHz = r.plan?.output_hz || r.display?.display_hz || (r.source_hz && st.factor ? r.source_hz * st.factor : 0);
  if (!Number.isFinite(targetHz) || targetHz <= 0) return null;
  const budgetMs = 1000 / targetHz;
  const srcHz = r.source_hz || 0;
  const pairShare = srcHz > 0 ? (r.pair_cost_ms || 0) * Math.min(1, srcHz / targetHz) : 0;
  const midShare = st.factor > 1 ? (r.mid_cost_ms || 0) * ((st.factor - 1) / st.factor) : 0;
  const presentShare = r.present_cost_ms || 0;
  const avgCost = pairShare + midShare + presentShare;
  if (!Number.isFinite(avgCost) || avgCost <= 0) return null;
  return Math.min(999, Math.round((avgCost / budgetMs) * 100));
}

export class BilibiliControls {
  constructor({ settings, host, log }) {
    this.settings = settings;
    this.host = host;
    this.log = log;
    this.root = null;
    this.triggerBtn = null;
    this.labelEl = null;
    this.popover = null;
    this.hoverOpen = false;
    this.closeTimer = 0;
    this.running = false;
    this.preparing = false;
    this.autoContinue = true;
    this.revealUntil = 0;
    this.observer = null;
    this.barResizeObserver = null;
    this.boundScreenEvents = false;
  }

  injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  inject() {
    this.injectStyle();
    if (!this.root) this.buildRoot();
    this.ensureMounted();
    if (!this.observer) {
      this.observer = new MutationObserver(() => this.ensureMounted());
      this.observer.observe(document.documentElement, { childList: true, subtree: true });
    }
    if (!this.boundScreenEvents) {
      this.boundScreenEvents = true;
      const resync = () => {
        requestAnimationFrame(() => this.syncButtonMetrics());
        setTimeout(() => this.syncButtonMetrics(), 120);
        setTimeout(() => this.syncButtonMetrics(), 350);
      };
      document.addEventListener('fullscreenchange', resync);
      window.addEventListener('resize', () => this.syncButtonMetrics(), { passive: true });
    }
  }

  buildRoot() {
    const root = document.createElement('div');
    root.className = 'fg-bili-ctrl';
    root.dataset.running = 'false';
    root.dataset.preparing = 'false';
    root.dataset.open = 'false';

    root.innerHTML = `
      <button type="button" class="fg-bili-trigger" aria-label="AI 插帧">
        <span class="fg-bili-label">插帧</span>
      </button>
      <div class="fg-bili-popover" role="dialog" aria-label="AI 插帧设置">
        <div class="fg-bili-head">
          <div class="fg-bili-head-title">
            <strong>AI 插帧</strong>
            <span class="fg-bili-head-sub" data-el="sub">未开启 · 点击切换</span>
          </div>
          <input class="fg-bili-sw" type="checkbox" data-el="mainSwitch" aria-label="开启 AI 插帧">
        </div>

        <div class="fg-bili-section">
          <div class="fg-bili-sec-label"><span>目标帧率</span></div>
          <div class="fg-bili-seg" data-el="factorSeg">
            <button type="button" data-val="2">2×</button>
            <button type="button" data-val="3">3×</button>
            <button type="button" data-val="hz">按屏幕帧率</button>
          </div>
          <label class="fg-bili-toggle" style="margin-top:6px" title="如30fps在180Hz屏幕需6×插帧，开启后自动回退到3×(90fps)以减少鬼影">
            <span>超 3× 自动降回 3×</span>
            <input class="fg-bili-sw" type="checkbox" data-key="max3xFallback">
          </label>
        </div>

        <div class="fg-bili-section">
          <div class="fg-bili-sec-label"><span>画质</span></div>
          <div class="fg-bili-seg" data-el="resSeg">
            <button type="button" data-val="288">288p<small>低功耗</small></button>
            <button type="button" data-val="360">360p<small>高效</small></button>
            <button type="button" data-val="480">480p<small>均衡</small></button>
            <button type="button" data-val="720">720p<small>高</small></button>
            <button type="button" data-val="1080">1080p<small>超高</small></button>
          </div>
        </div>

        <div class="fg-bili-section">
          <div class="fg-bili-sec-label"><span>功能选项</span></div>
          <div class="fg-bili-toggles">
            <label class="fg-bili-toggle"><span>动漫模式</span><input class="fg-bili-sw" type="checkbox" data-key="anime"></label>
            <label class="fg-bili-toggle"><span>字幕保护</span><input class="fg-bili-sw" type="checkbox" data-key="guard"></label>
            <label class="fg-bili-toggle"><span>神经超分</span><input class="fg-bili-sw" type="checkbox" data-key="sr"></label>
            <label class="fg-bili-toggle"><span>分屏对比</span><input class="fg-bili-sw" type="checkbox" data-key="compare"></label>
            <label class="fg-bili-toggle"><span>帧率显示</span><input class="fg-bili-sw" type="checkbox" data-key="showFps"></label>
            <label class="fg-bili-toggle"><span>连播自动开</span><input class="fg-bili-sw" type="checkbox" data-el="autoContinue"></label>
          </div>
          <div class="fg-bili-sr-box" data-el="srScaleBox" hidden>
            <div class="fg-bili-sec-label" style="margin-bottom:0">
              <span>超采样系数（超分后降回窗口）</span>
              <span class="fg-bili-sec-val" data-el="srScaleVal">1.00×</span>
            </div>
            <input type="range" class="fg-bili-slider" data-el="srScaleSlider" min="1" max="1.5" step="0.05" value="1">
          </div>
        </div>

        <div class="fg-bili-foot">
          <span class="fg-bili-gpu" data-el="gpuText">WebGPU 就绪</span>
          <button type="button" class="fg-bili-more" data-el="moreBtn">高级设置</button>
        </div>
      </div>
    `;

    this.root = root;
    this.triggerBtn = root.querySelector('.fg-bili-trigger');
    this.labelEl = root.querySelector('.fg-bili-label');
    this.popover = root.querySelector('.fg-bili-popover');

    const q = (sel) => root.querySelector(`[data-el="${sel}"]`);

    for (const evt of ['click', 'pointerdown', 'mousedown', 'dblclick', 'wheel']) {
      this.popover.addEventListener(evt, (e) => e.stopPropagation());
    }
    this.popover.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        this.hoverOpen = false;
        this.syncOpenState();
        return;
      }
      e.stopPropagation();
    });

    this.triggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.host.onToggle();
    });

    root.addEventListener('mouseenter', () => {
      clearTimeout(this.closeTimer);
      this.hoverOpen = true;
      this.fitPopoverBounds();
      this.syncOpenState();
      this.host.onPreload?.();
      this.updateStatus();
    });
    root.addEventListener('mouseleave', () => {
      clearTimeout(this.closeTimer);
      this.closeTimer = setTimeout(() => {
        this.hoverOpen = false;
        this.syncOpenState();
      }, 220);
    });

    q('mainSwitch').addEventListener('change', () => {
      this.host.onToggle();
    });

    q('factorSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const val = btn.dataset.val;
      this.settings.set({ factor: val === 'hz' ? 'hz' : Number(val) });
    });

    q('resSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn) this.settings.set({ res: Number(btn.dataset.val) });
    });

    for (const sw of root.querySelectorAll('.fg-bili-sw[data-key]')) {
      sw.addEventListener('change', () => {
        this.settings.set({ [sw.dataset.key]: sw.checked });
      });
    }

    const srSlider = q('srScaleSlider');
    srSlider.addEventListener('input', () => {
      q('srScaleVal').textContent = `${Number(srSlider.value).toFixed(2)}×`;
    });
    srSlider.addEventListener('change', () => {
      this.settings.set({ srScale: Number(srSlider.value) });
    });

    q('autoContinue').addEventListener('change', (e) => {
      this.autoContinue = e.currentTarget.checked;
      this.host.onAutoContinueChange?.(this.autoContinue);
    });

    q('moreBtn').addEventListener('click', () => {
      this.hoverOpen = false;
      this.syncOpenState();
      this.host.onOpenAdvanced();
    });

    this.syncPanel();
  }

  // 与 B 站底栏同级按钮（倍速 / 清晰度）精确对齐高度、字号与视觉中心（兼容小窗与全屏）
  syncButtonMetrics() {
    if (!this.root || !this.triggerBtn) return;
    const refBtn = document.querySelector('.bpx-player-ctrl-playbackrate') || document.querySelector('.bpx-player-ctrl-quality');
    const refText = refBtn?.querySelector('.bpx-player-ctrl-playbackrate-result, .bpx-player-ctrl-quality-result') || refBtn;
    if (!refBtn || !refText) return;

    const csBtn = getComputedStyle(refBtn);
    const csText = getComputedStyle(refText);
    if (csBtn.height && csBtn.height !== 'auto') {
      this.root.style.setProperty('height', csBtn.height, 'important');
    }
    if (csText.fontSize) {
      this.triggerBtn.style.setProperty('font-size', csText.fontSize, 'important');
    }
    if (csText.fontWeight) {
      this.triggerBtn.style.setProperty('font-weight', csText.fontWeight, 'important');
    }
    if (csBtn.marginRight) {
      this.root.style.setProperty('margin-right', csBtn.marginRight, 'important');
    }

    this.triggerBtn.style.transform = '';
    const refRect = refText.getBoundingClientRect();
    const myRect = this.triggerBtn.getBoundingClientRect();
    if (refRect.height > 0 && myRect.height > 0) {
      const dy = (refRect.top + refRect.bottom) / 2 - (myRect.top + myRect.bottom) / 2;
      if (Math.abs(dy) > 0.4) {
        this.triggerBtn.style.transform = `translateY(${dy.toFixed(1)}px)`;
      }
    }
  }

  fitPopoverBounds() {
    if (!this.root || !this.popover) return;
    const player = this.root.closest('.bpx-player-container') || this.root.closest('.bpx-player-video-area');
    const pRect = player ? player.getBoundingClientRect() : { left: 0, right: innerWidth, top: 0, height: innerHeight };
    const rRect = this.root.getBoundingClientRect();

    const maxH = Math.max(160, Math.floor(rRect.top - pRect.top - 18));
    this.popover.style.maxHeight = `${maxH}px`;

    const popW = 296;
    const center = rRect.left + rRect.width / 2;
    let shiftPx = -popW / 2;
    const rightOverflow = center + popW / 2 - (pRect.right - 8);
    if (rightOverflow > 0) shiftPx -= rightOverflow;
    const leftOverflow = (pRect.left + 8) - (center + shiftPx);
    if (leftOverflow > 0) shiftPx += leftOverflow;
    this.popover.style.setProperty('--fg-shift-x', `${Math.round(shiftPx)}px`);
  }

  ensureMounted() {
    if (!this.root) return;
    const rightBar = document.querySelector('.bpx-player-control-bottom-right');
    if (!rightBar) return;
    if (this.root.parentElement !== rightBar) {
      rightBar.prepend(this.root);
    }
    if (!this.barResizeObserver && typeof ResizeObserver === 'function') {
      this.barResizeObserver = new ResizeObserver(() => this.syncButtonMetrics());
      this.barResizeObserver.observe(rightBar);
    }
    this.syncButtonMetrics();
  }

  syncOpenState() {
    if (!this.root) return;
    this.root.dataset.open = String(this.hoverOpen);
  }

  setAutoContinue(enabled) {
    this.autoContinue = Boolean(enabled);
    const el = this.root?.querySelector('[data-el="autoContinue"]');
    if (el) el.checked = this.autoContinue;
  }

  setActive(active) {
    this.running = Boolean(active);
    if (this.root) this.root.dataset.running = String(this.running);
    const sw = this.root?.querySelector('[data-el="mainSwitch"]');
    if (sw) sw.checked = this.running;
    this.updateStatus();
  }

  setPreparing(on) {
    this.preparing = Boolean(on);
    if (this.root) this.root.dataset.preparing = String(this.preparing);
    if (this.labelEl && !this.running) {
      this.labelEl.textContent = this.preparing ? '准备中' : '插帧';
    }
  }

  syncPanel() {
    if (!this.root) return;
    const cfg = this.settings.cfg;
    const q = (sel) => this.root.querySelector(`[data-el="${sel}"]`);

    const factorStr = String(cfg.factor);
    for (const btn of q('factorSeg').querySelectorAll('button')) {
      btn.dataset.active = String(btn.dataset.val === factorStr);
    }

    for (const btn of q('resSeg').querySelectorAll('button')) {
      btn.dataset.active = String(Number(btn.dataset.val) === cfg.res);
    }

    for (const sw of this.root.querySelectorAll('.fg-bili-sw[data-key]')) {
      sw.checked = Boolean(cfg[sw.dataset.key]);
    }

    const srScale = Number(cfg.srScale ?? 1);
    q('srScaleBox').hidden = !cfg.sr;
    q('srScaleSlider').value = String(srScale);
    q('srScaleVal').textContent = srScale === 1 ? '1.00× (匹配窗口)' : `${srScale.toFixed(2)}×`;
    q('autoContinue').checked = this.autoContinue;
  }

  updateStatus() {
    if (!this.root) return;
    const st = this.host.status?.();
    const sub = this.root.querySelector('[data-el="sub"]');
    const gpuText = this.root.querySelector('[data-el="gpuText"]');

    if (!this.running) {
      if (!this.preparing && this.labelEl) this.labelEl.textContent = '插帧';
      if (sub) sub.textContent = this.preparing ? '正在初始化 WebGPU…' : '未开启 · 点击切换';
    } else if (st) {
      const srcHz = st.pacer?.source_hz ? Math.round(st.pacer.source_hz) : null;
      const fps = st.fps || 0;
      const loadPct = calcLoadPct(st);
      if (this.labelEl) {
        this.labelEl.textContent = fps > 0 ? `插帧 ${fps}` : '插帧中';
      }
      if (sub) {
        const parts = [];
        if (srcHz && fps) parts.push(`${srcHz} → ${fps} fps`);
        else if (fps) parts.push(`${fps} fps`);
        else parts.push('运行中');
        if (st.max3xActive) parts.push('已限 3×');
        if (loadPct !== null) parts.push(`负载 ${loadPct}%`);
        sub.textContent = parts.join(' · ');
      }
    }

    if (gpuText && st) {
      const gpu = shortGpuName(st.gpu);
      gpuText.textContent = st.f16 ? `${gpu} · f16` : gpu;
    }
  }

  mount() { this.ensureMounted(); }
  localize() { this.syncPanel(); }
  revealFor(ms) { this.revealUntil = Math.max(this.revealUntil, performance.now() + ms); }
  limitReveal() {}
  isVisible() { return true; }
  isPanelOpen() { return this.hoverOpen; }
  setPanelOpen(open) {
    this.hoverOpen = Boolean(open);
    if (this.hoverOpen) this.fitPopoverBounds();
    this.syncOpenState();
  }
  setVisible() {}
  blurFocus() {}
  pointInsideControls() { return false; }
  schedulePlacement() {}
  resetGeometry() {}
  place() {}
  loadProfiles() { return Promise.resolve(); }
  setAdvancedLabel() {}
}
