/* =========================================================
   Sahay — browser notifications and a local in-app inbox.
   Notification delivery depends on browser permission and support.
   No remote push provider, SMS or email service is connected.
   ========================================================= */
(function (global) {
  const { read, update, on, uid } = SahayStore;

  // typeof-check rather than `'X' in global`: some browser/webview contexts
  // define the key as `undefined` without truly supporting it, which the
  // `in` operator still reports as present — that crashed every caller of
  // enabled()/push() (including "Join queue" and "Submit return") the
  // instant it happened. typeof is the robust, standard feature-detection.
  function supported() { return typeof Notification !== 'undefined'; }

  function enabled() {
    return supported() && Notification.permission === 'granted';
  }

  async function requestPermission() {
    if (!supported()) return 'unsupported';
    try {
      if (Notification.permission === 'default') return await Notification.requestPermission();
      return Notification.permission;
    } catch (error) { return 'denied'; }
  }

  function push(title, body) {
    const item = { id: uid('note'), title, body, time: Date.now(), read: false };
    update('notifications', [], (list) => [item, ...list].slice(0, 50));
    if (enabled()) {
      try { new Notification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' }); } catch (e) { /* ignore */ }
    }
    return item;
  }

  function all() { const value = read('notifications', []); return Array.isArray(value) ? value : []; }

  function markAllRead() {
    update('notifications', [], (list) => list.map((n) => ({ ...n, read: true })));
  }

  function unreadCount() {
    return all().filter((n) => !n.read).length;
  }

  global.SahayNotify = { enabled, requestPermission, push, all, markAllRead, unreadCount, on: (fn) => on('notifications', fn) };
})(window);
