/**
 * Reusable localStorage utilities for Menna's site
 */
const Storage = (function () {
  'use strict';

  const PREFIX = 'menna_';

  function key(name) {
    return PREFIX + name;
  }

  function get(name, fallback = null) {
    try {
      const raw = localStorage.getItem(key(name));
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function set(name, value) {
    try {
      localStorage.setItem(key(name), JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function remove(name) {
    localStorage.removeItem(key(name));
  }

  /** Today's date key YYYY-MM-DD */
  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function getDaily(name, fallback = {}) {
    const all = get(name, {});
    const today = todayKey();
    return all[today] !== undefined ? all[today] : fallback;
  }

  function setDaily(name, value) {
    const all = get(name, {});
    all[todayKey()] = value;
    set(name, all);
  }

  return { get, set, remove, getDaily, setDaily, todayKey };
})();
