/* Sahay sample-record service. No data is transmitted to a tax authority. */
(function (global) {
  'use strict';
  const { read, update, uid } = SahayStore;
  const EMPTY = { name: '', pan: '', year: '2026-27', income: '', deductions: '' };
  const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

  function getDraftId() {
    let id = read('active_draft_id', null);
    if (!id) {
      // Migrate the previous un-namespaced draft pointer without losing the draft.
      try { id = localStorage.getItem('sahay_draft_id_v1'); } catch (error) { /* storage may be blocked */ }
      if (!id) id = uid('draft');
      SahayStore.write('active_draft_id', id);
    }
    return id;
  }
  function newDraftId() {
    const id = uid('draft');
    SahayStore.write('active_draft_id', id);
    try { localStorage.setItem('sahay_draft_id_v1', id); } catch (error) { /* old pointer is best-effort only */ }
    return id;
  }
  function allFilings() {
    const value = read('filings', []);
    return Array.isArray(value) ? value : [];
  }
  function getFiling(id) { return allFilings().find((entry) => entry.id === id) || null; }
  function normalize(data) {
    const source = data || {};
    return {
      name: String(source.name || '').trim().replace(/\s+/g, ' '),
      pan: String(source.pan || '').trim().toUpperCase(),
      year: String(source.year || '2026-27'),
      income: source.income === '' || source.income == null ? '' : String(source.income),
      deductions: source.deductions === '' || source.deductions == null ? '' : String(source.deductions),
    };
  }
  function validate(data) {
    const item = normalize(data);
    const errors = {};
    if (item.name.length < 2 || item.name.length > 80) errors.name = 'Enter a name between 2 and 80 characters.';
    if (!PAN_RE.test(item.pan)) errors.pan = 'Enter a PAN in the format ABCDE1234F. Use fictional data.';
    if (!['2026-27', '2025-26'].includes(item.year)) errors.year = 'Choose an available assessment year.';
    const wholeRupees = /^\d{1,12}$/;
    const income = Number(item.income);
    const deductions = item.deductions === '' ? 0 : Number(item.deductions);
    if (!wholeRupees.test(item.income) || !Number.isSafeInteger(income) || income > 100000000000) errors.income = 'Enter a valid non-negative annual income in whole rupees.';
    if (item.deductions !== '' && (!wholeRupees.test(item.deductions) || !Number.isSafeInteger(deductions) || deductions > 100000000000)) errors.deductions = 'Enter a valid non-negative deduction amount in whole rupees.';
    if (!errors.income && !errors.deductions && deductions > income) errors.deductions = 'Deductions cannot exceed gross income in this sample form.';
    return { valid: Object.keys(errors).length === 0, errors, data: item };
  }
  function saveDraft(id, data) {
    const normalized = normalize(data);
    return update('filings', [], (list) => {
      const records = Array.isArray(list) ? list : [];
      const index = records.findIndex((entry) => entry.id === id);
      const record = { id, ...normalized, status: 'draft', updatedAt: Date.now() };
      if (index >= 0) { const next = records.slice(); next[index] = { ...next[index], ...record }; return next; }
      return [...records, record];
    });
  }
  function submitFiling(id, data, meta) {
    const result = validate(data);
    if (!result.valid) return { ok: false, errors: result.errors };
    const referenceId = 'DEMO-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const record = {
      id, ...result.data, status: 'demo-saved', referenceId,
      savedAt: Date.now(), scope: meta && meta.scope === 'global' ? 'global' : 'local',
      orgId: meta && meta.orgId || null, orgName: meta && meta.orgName || null,
    };
    update('filings', [], (list) => {
      const records = Array.isArray(list) ? list : [];
      const index = records.findIndex((entry) => entry.id === id);
      if (index >= 0) { const next = records.slice(); next[index] = { ...next[index], ...record }; return next; }
      return [...records, record];
    });
    return { ok: true, referenceId, record };
  }
  function stats() {
    const records = allFilings();
    const saved = records.filter((entry) => ['demo-saved', 'submitted', 'queued'].includes(entry.status)).length;
    return { total: records.length, saved };
  }
  global.SahayFiling = { EMPTY, getDraftId, newDraftId, getFiling, saveDraft, submitFiling, stats, allFilings, validate, normalize, on: (fn) => SahayStore.on('filings', fn) };
})(window);
