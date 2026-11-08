/* Sahay local data layer.
 * This is browser-local persistence, not a shared backend or a database server.
 */
(function (global) {
  'use strict';
  const NS = 'sahay_v1_';
  const listeners = Object.create(null);
  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('sahay-channel-v2') : null;

  function fullKey(key) { return NS + key; }
  function read(key, fallback) {
    try {
      const raw = global.localStorage.getItem(fullKey(key));
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }
  function notify(key, value, fromSelf) {
    const meta = { fromSelf: !!fromSelf };
    [listeners[key], listeners['*']].forEach((set, index) => {
      if (!set) return;
      set.forEach((fn) => {
        try { index === 0 ? fn(value, meta) : fn(key, value, meta); }
        catch (error) { console.error('Sahay listener failed:', error); }
      });
    });
    if (fromSelf && bc) bc.postMessage({ key, value });
  }
  function write(key, value, options) {
    try {
      const next = JSON.stringify(value);
      const storageKey = fullKey(key);
      if (global.localStorage.getItem(storageKey) === next) return true;
      global.localStorage.setItem(storageKey, next);
      if (!(options && options.silent)) notify(key, value, true);
      return true;
    } catch (error) {
      console.error('Sahay could not save local data:', error);
      return false;
    }
  }
  // localStorage does not provide transactions; keep updates small and local.
  function update(key, fallback, mutator) {
    const current = read(key, fallback);
    const next = mutator(current);
    write(key, next);
    return next;
  }
  function on(key, fn) {
    if (!listeners[key]) listeners[key] = new Set();
    listeners[key].add(fn);
    return () => listeners[key].delete(fn);
  }
  if (bc) {
    bc.onmessage = (event) => {
      if (event && event.data && typeof event.data.key === 'string') {
        notify(event.data.key, event.data.value, false);
      }
    };
  } else {
    global.addEventListener('storage', (event) => {
      if (!event.key || !event.key.startsWith(NS)) return;
      const key = event.key.slice(NS.length);
      let value = null;
      try { value = event.newValue === null ? null : JSON.parse(event.newValue); } catch (error) { /* ignore malformed external value */ }
      notify(key, value, false);
    });
  }
  function uid(prefix) {
    const id = global.crypto && typeof global.crypto.randomUUID === 'function'
      ? global.crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 14);
    return (prefix ? prefix + '-' : '') + id;
  }
  function available() {
    const key = NS + '__test__';
    try { global.localStorage.setItem(key, '1'); global.localStorage.removeItem(key); return true; }
    catch (error) { return false; }
  }
  global.SahayStore = { read, write, update, on, uid, available, NS };
})(window);
