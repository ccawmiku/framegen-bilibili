// The live settings of this page: the flat keys of chrome.storage.local, sanitized through the schema, kept in sync
// with every other tab and the options page, and announced to the host as sets of changed keys.
import { Profiles } from './profiles.js';

export function sanitizeSrScale(value, fallback = 1) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  const clamped = Math.min(1.5, Math.max(1.0, num));
  return Math.round(clamped * 20) / 20;
}

export function createSettings({ live = true, log = () => {} } = {}) {
  const cfg = { ...Profiles.DEFAULT_SETTINGS, srScale: 1, max3xFallback: false };
  const listeners = new Set();
  const profileListeners = new Set();
  let settle = () => {};
  const ready = live
    ? new Promise(resolve => { settle = resolve; })
    : Promise.resolve();

  function assign(values) {
    const previous = { ...cfg };
    const clean = Profiles.sanitizeSettings({ ...cfg, ...values });
    const srScale = Object.hasOwn(values, 'srScale') ? sanitizeSrScale(values.srScale, cfg.srScale) : cfg.srScale;
    const max3xFallback = Object.hasOwn(values, 'max3xFallback') && typeof values.max3xFallback === 'boolean'
      ? values.max3xFallback
      : cfg.max3xFallback;
    const changed = new Set();
    for (const key of Profiles.SETTINGS_KEYS) {
      if (cfg[key] !== clean[key]) changed.add(key);
      cfg[key] = clean[key];
    }
    if (cfg.srScale !== srScale) {
      changed.add('srScale');
      cfg.srScale = srScale;
    }
    if (cfg.max3xFallback !== max3xFallback) {
      changed.add('max3xFallback');
      cfg.max3xFallback = max3xFallback;
    }
    return { changed, previous };
  }

  function notify(change) {
    if (!change.changed.size) return;
    for (const listener of listeners) {
      try { listener(change); } catch (e) { log('settings listener', e); }
    }
  }

  function persist(keys) {
    const payload = {};
    for (const key of keys) payload[key] = cfg[key];
    try { chrome.storage.local.set(payload); } catch { /* storage unavailable in this frame */ }
  }

  const STORAGE_GET_KEYS = [...Profiles.SETTINGS_KEYS, 'srScale', 'max3xFallback'];

  if (live) {
    try {
      chrome.storage.local.get(STORAGE_GET_KEYS, stored => {
        try {
          const storedFpsLimit = stored.fpsLimit;
          notify(assign(stored));
          if (storedFpsLimit !== undefined && storedFpsLimit !== cfg.fpsLimit) persist(['fpsLimit']);
        } finally { settle(); }
      });
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        const incoming = {};
        for (const key of STORAGE_GET_KEYS) {
          if (Object.hasOwn(changes, key)) incoming[key] = changes[key].newValue;
        }
        if (Object.keys(incoming).length) {
          const change = assign(incoming);
          notify(change);
          if (Object.hasOwn(incoming, 'fpsLimit') && incoming.fpsLimit !== cfg.fpsLimit) persist(['fpsLimit']);
        }
        if (Object.hasOwn(changes, Profiles.STORE_KEY)) {
          for (const listener of profileListeners) {
            try { listener(changes[Profiles.STORE_KEY].newValue); } catch (e) { log('profile listener', e); }
          }
        }
      });
    } catch { settle(); }
  }

  return {
    cfg,
    ready,
    onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    onProfilesChange(listener) { profileListeners.add(listener); return () => profileListeners.delete(listener); },
    set(values, { persist: write = true } = {}) {
      const change = assign(values);
      notify(change);
      if (write && change.changed.size) persist(change.changed);
      return change;
    },
  };
}
