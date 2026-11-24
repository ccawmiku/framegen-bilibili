import { Profiles } from './src/profiles.js';
import { sanitizeSrScale } from './src/settings.js';

(function framegenOptions() {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const BOOLEAN_FIELDS = Object.freeze([
    'fg', 'sr', 'anime', 'guard', 'fillDisplay', 'limitToDisplay',
    'periodicRepair', 'cadenceSmoothing', 'renderCubic', 'max3xFallback',
    'showFps', 'showWarnings', 'subtitleOverlay', 'compare', 'debug',
  ]);

  let runtimeSettings = { ...Profiles.DEFAULT_SETTINGS, srScale: 1, max3xFallback: false };
  let draftSettings = { ...runtimeSettings };
  let statusMessage = '';

  function normalize(values) {
    const clean = Profiles.sanitizeSettings({
      ...values,
      pictureMode: 'original',
      sharpness: 0,
      hdr: false,
      showWatermark: false,
    });
    if (![2, 3, 'hz'].includes(clean.factor)) clean.factor = 'hz';
    return {
      ...clean,
      srScale: sanitizeSrScale(values?.srScale ?? 1, 1),
      max3xFallback: Boolean(values?.max3xFallback),
    };
  }

  function settingsEqual(a, b) {
    return Profiles.settingsEqual(a, b)
      && sanitizeSrScale(a?.srScale, 1) === sanitizeSrScale(b?.srScale, 1)
      && Boolean(a?.max3xFallback) === Boolean(b?.max3xFallback);
  }

  function updateSrScalePresentation() {
    const input = $('srScale');
    const val = sanitizeSrScale(input.value, 1);
    const ratio = (val - 1) / 0.5;
    input.style.setProperty('--fill', `${ratio * 100}%`);
    $('srScaleValue').textContent = val === 1 ? '1.00× (窗口)' : `${val.toFixed(2)}×`;
    $('srScaleRow').style.opacity = $('sr').checked ? '1' : '0.45';
    input.disabled = !$('sr').checked;
  }

  function readForm() {
    const candidate = {
      ...draftSettings,
      factor: $('factor').value === 'hz' ? 'hz' : Number($('factor').value),
      res: Number($('res').value),
      srScale: Number($('srScale').value),
    };
    for (const key of BOOLEAN_FIELDS) candidate[key] = $(key).checked;
    draftSettings = normalize(candidate);
    updateSrScalePresentation();
    $('fillDisplayRow').hidden = draftSettings.factor !== 'hz';
  }

  function writeForm(settings) {
    const clean = normalize(settings);
    $('factor').value = String(clean.factor);
    $('res').value = String(clean.res);
    $('srScale').value = String(clean.srScale);
    for (const key of BOOLEAN_FIELDS) $(key).checked = Boolean(clean[key]);
    updateSrScalePresentation();
    $('fillDisplayRow').hidden = clean.factor !== 'hz';
  }

  function renderStatus() {
    const dirty = !settingsEqual(draftSettings, runtimeSettings);
    $('resetDraft').disabled = !dirty;
    $('applySettings').disabled = !dirty;
    if (statusMessage) {
      $('editState').textContent = statusMessage;
    } else {
      $('editState').textContent = dirty ? '有未保存的修改' : '已是最新设置';
    }
    $('runtimeStatus').textContent = dirty ? '待应用修改' : '与当前标签页同步';
  }

  async function applyDraft() {
    if (settingsEqual(draftSettings, runtimeSettings)) return;
    try {
      const payload = {};
      for (const key of Profiles.SETTINGS_KEYS) payload[key] = draftSettings[key];
      payload.srScale = draftSettings.srScale;
      payload.max3xFallback = draftSettings.max3xFallback;
      await chrome.storage.local.set(payload);
      runtimeSettings = { ...draftSettings };
      statusMessage = '设置已保存并同步';
      renderStatus();
    } catch {
      statusMessage = '保存失败，请重试';
      renderStatus();
    }
  }

  function resetDraft() {
    draftSettings = { ...runtimeSettings };
    statusMessage = '';
    writeForm(draftSettings);
    renderStatus();
  }

  function watchSections() {
    const links = [...document.querySelectorAll('[data-nav]')];
    const mark = (id) => {
      for (const link of links) link.setAttribute('aria-current', String(link.hash === '#' + id));
    };
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      const first = links.find((link) => visible.has(link.hash.slice(1)));
      if (first) mark(first.hash.slice(1));
    }, { rootMargin: '-80px 0px -55% 0px' });
    for (const link of links) {
      const target = $(link.hash.slice(1));
      if (target) observer.observe(target);
    }
    mark(links[0].hash.slice(1));
  }

  function bindEvents() {
    $('srScale').addEventListener('input', () => {
      updateSrScalePresentation();
      readForm();
      statusMessage = '';
      renderStatus();
    });
    $('settingsForm').addEventListener('input', () => {
      readForm();
      statusMessage = '';
      renderStatus();
    });
    $('settingsForm').addEventListener('change', () => {
      readForm();
      statusMessage = '';
      renderStatus();
    });
    $('resetDraft').addEventListener('click', resetDraft);
    $('applySettings').addEventListener('click', applyDraft);

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      const keys = [...Profiles.SETTINGS_KEYS, 'srScale', 'max3xFallback'];
      const changed = keys.some((k) => Object.hasOwn(changes, k));
      if (!changed) return;
      const incoming = { ...runtimeSettings };
      for (const k of keys) {
        if (Object.hasOwn(changes, k)) incoming[k] = changes[k].newValue;
      }
      const wasDirty = !settingsEqual(draftSettings, runtimeSettings);
      runtimeSettings = normalize(incoming);
      if (!wasDirty) {
        draftSettings = { ...runtimeSettings };
        writeForm(draftSettings);
      }
      renderStatus();
    });
  }

  async function initialize() {
    $('version').textContent = 'v' + chrome.runtime.getManifest().version;
    try {
      const snapshot = await chrome.storage.local.get([...Profiles.SETTINGS_KEYS, 'srScale', 'max3xFallback']);
      runtimeSettings = normalize(snapshot);
      draftSettings = { ...runtimeSettings };
      watchSections();
      writeForm(draftSettings);
      bindEvents();
      renderStatus();
    } catch {
      $('runtimeStatus').textContent = '读取设置失败';
    }
  }

  initialize();
})();
