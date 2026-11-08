/* =========================================================
   Sahay — local waiting-room simulation.
   Queue state is shared through localStorage/BroadcastChannel between
   tabs in the same browser profile. It is not a server-side queue.
   One tab advances the simulation using a small heartbeat.
   ========================================================= */
(function (global) {
  const { read, write, update, on, uid } = SahayStore;
  const CAPACITY = 400;
  const RELEASE_PER_TICK = 22;
  const TICK_MS = 1400;
  const HEARTBEAT_MS = 2000;
  const tabId = uid('tab');

  function defaultState() {
    return {
      totalJoined: 0, released: 0, capacity: CAPACITY,
      releasePerTick: RELEASE_PER_TICK, tickMs: TICK_MS,
      leader: null, leaderTs: 0,
    };
  }

  // Pure read — NEVER writes. Safe to call from render/listener code.
  // (Calling write()/notify() from inside a read used to cause every
  // listener to re-trigger itself recursively — this is the fix.)
  function readState() {
    return read('queue_state', null) || defaultState();
  }

  // Only actually writes the very first time the key doesn't exist yet.
  function ensureState() {
    const existing = read('queue_state', null);
    if (existing) return existing;
    const fresh = defaultState();
    write('queue_state', fresh);
    return fresh;
  }

  function heartbeatLeader() {
    update('queue_state', ensureState(), (cur) => {
      const stale = !cur.leaderTs || (Date.now() - cur.leaderTs) > HEARTBEAT_MS * 2.5;
      if (stale || cur.leader === tabId) {
        return { ...cur, leader: tabId, leaderTs: Date.now() };
      }
      return cur;
    });
  }

  function isLeader() {
    const s = read('queue_state', null);
    return s && s.leader === tabId;
  }

  function tick() {
    heartbeatLeader();
    if (!isLeader()) return;
    update('queue_state', ensureState(), (cur) => {
      const remaining = cur.totalJoined - cur.released;
      if (remaining > 0) {
        const release = Math.min(cur.releasePerTick, remaining);
        return { ...cur, released: cur.released + release, leaderTs: Date.now() };
      }
      return { ...cur, leaderTs: Date.now() };
    });
  }

  setInterval(tick, TICK_MS);
  window.addEventListener('beforeunload', () => {
    update('queue_state', ensureState(), (cur) => cur.leader === tabId ? { ...cur, leader: null } : cur);
  });

  function joinQueue() {
    const existing = myOrder();
    if (existing !== null) return existing;
    let order;
    update('queue_state', ensureState(), (cur) => {
      order = cur.totalJoined + 1;
      return { ...cur, totalJoined: order };
    });
    try { sessionStorage.setItem('sahay_my_order', String(order)); } catch (e) { /* temporary session tracking may be unavailable */ }
    return order;
  }

  function myOrder() {
    try {
      const v = sessionStorage.getItem('sahay_my_order');
      const order = v ? Number(v) : null;
      return Number.isSafeInteger(order) && order > 0 ? order : null;
    } catch (e) { return null; }
  }

  function leaveQueue() {
    try { sessionStorage.removeItem('sahay_my_order'); } catch (e) { /* ignore unavailable session storage */ }
  }

  function simulateRush() {
    const crowd = 150 + Math.floor(Math.random() * 250);
    update('queue_state', ensureState(), (cur) => ({ ...cur, totalJoined: Math.max(0, Number(cur.totalJoined) || 0) + crowd }));
    return crowd;
  }

  function resetQueue() {
    write('queue_state', { totalJoined: 0, released: 0, capacity: CAPACITY, releasePerTick: RELEASE_PER_TICK, tickMs: TICK_MS, leader: tabId, leaderTs: Date.now() });
    leaveQueue();
  }

  function getState() { return readState(); }

  global.SahayQueue = { getState, joinQueue, myOrder, leaveQueue, simulateRush, resetQueue, on: (fn) => on('queue_state', fn), RELEASE_PER_TICK, TICK_MS };
})(window);
