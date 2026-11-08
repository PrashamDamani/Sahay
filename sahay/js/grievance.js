/* Sahay grievance workflow demonstration. Stages and SLA are simulated locally. */
(function (global) {
  'use strict';
  const { read, update, uid } = SahayStore;
  const CATEGORIES = [
    { id: 'portal_down', label: 'Portal not loading / crashed', department: 'Portal support desk' },
    { id: 'otp_failure', label: 'OTP / identity verification issue', department: 'Identity support desk' },
    { id: 'payment_issue', label: 'Payment failed or status unclear', department: 'Payment support desk' },
    { id: 'accessibility', label: 'Accessibility or assistive technology issue', department: 'Accessibility support desk' },
    { id: 'grievance_delay', label: 'Earlier grievance has no update', department: 'Case review desk' },
    { id: 'other', label: 'Something else', department: 'General support desk' },
  ];
  const STAGE_KEYS = ['stage_submitted', 'stage_routed', 'stage_progress', 'stage_resolved'];
  const DEMO_REVIEW_MS = 60000;
  function all() {
    const value = read('grievances', []);
    return Array.isArray(value) ? value : [];
  }
  function submit({ categoryId, description, scope, citizen }) {
    const category = CATEGORIES.find((item) => item.id === categoryId) || CATEGORIES[CATEGORIES.length - 1];
    const cleanDescription = String(description || '').trim().slice(0, 1000);
    if (cleanDescription.length < 10) throw new Error('Please add at least 10 characters describing the issue.');
    const record = {
      id: uid('GRV').toUpperCase(), category: category.label, department: category.department,
      description: cleanDescription, stage: 0, createdAt: Date.now(),
      slaDeadline: Date.now() + DEMO_REVIEW_MS, escalated: false,
      scope: scope === 'global' ? 'global' : 'local', citizen: String(citizen || 'Citizen').slice(0, 80),
    };
    update('grievances', [], (list) => [record, ...(Array.isArray(list) ? list : [])]);
    // Timed progression is only a visual demonstration; it is not a real case update.
    setTimeout(() => setStage(record.id, 1), 1800);
    setTimeout(() => setStage(record.id, 2), 5200);
    return record;
  }
  function setStage(id, stage) {
    const nextStage = Math.max(0, Math.min(3, Number(stage) || 0));
    let changed = false;
    update('grievances', [], (list) => (Array.isArray(list) ? list : []).map((item) => {
      if (item.id !== id || item.stage >= 3 || nextStage <= item.stage) return item;
      changed = true;
      return { ...item, stage: nextStage, updatedAt: Date.now() };
    }));
    if (changed && global.SahayNotify) {
      const item = all().find((entry) => entry.id === id);
      if (item) global.SahayNotify.push('Demo grievance update', `${id} moved to ${STAGE_KEYS[item.stage] || 'updated'}.`);
    }
  }
  function resolve(id) {
    let found = false;
    update('grievances', [], (list) => (Array.isArray(list) ? list : []).map((item) => {
      if (item.id !== id || item.stage >= 3) return item;
      found = true;
      return { ...item, stage: 3, resolvedAt: Date.now(), updatedAt: Date.now() };
    }));
    if (found && global.SahayNotify) global.SahayNotify.push('Demo grievance resolved', `${id} was marked resolved in this browser demo.`);
    return found;
  }
  function checkEscalations() {
    const now = Date.now();
    const escalated = [];
    update('grievances', [], (list) => (Array.isArray(list) ? list : []).map((item) => {
      if (item.stage < 3 && !item.escalated && now >= item.slaDeadline) {
        escalated.push(item.id);
        return { ...item, escalated: true, escalatedAt: now };
      }
      return item;
    }));
    if (global.SahayNotify) escalated.forEach((id) => global.SahayNotify.push('Demo review timer reached', `${id} was moved to the sample escalation state.`));
  }
  setInterval(checkEscalations, 5000);
  function stats() {
    const records = all();
    return { total: records.length, resolved: records.filter((item) => item.stage >= 3).length };
  }
  global.SahayGrievance = { CATEGORIES, STAGE_KEYS, all, submit, resolve, stats, on: (fn) => SahayStore.on('grievances', fn), DEMO_REVIEW_MS };
})(window);
