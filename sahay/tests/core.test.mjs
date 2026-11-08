import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backing = new Map();
const session = new Map();
function storage(map) {
  return {
    get length() { return map.size; },
    key(index) { return [...map.keys()][index] ?? null; },
    getItem(key) { return map.has(String(key)) ? map.get(String(key)) : null; },
    setItem(key, value) { map.set(String(key), String(value)); },
    removeItem(key) { map.delete(String(key)); },
    clear() { map.clear(); }
  };
}
const localStorage = storage(backing);
const sessionStorage = storage(session);
const windowListeners = new Map();
const context = {
  console,
  localStorage,
  sessionStorage,
  Date,
  Math,
  JSON,
  Number,
  String,
  Array,
  Object,
  Set,
  Map,
  RegExp,
  crypto: { randomUUID: () => '12345678-90ab-cdef-1234-567890abcdef' },
  addEventListener(name, fn) { windowListeners.set(name, fn); },
  setInterval() { return 1; },
  clearInterval() {},
  setTimeout() { return 1; },
  clearTimeout() {},
};
context.window = context;
vm.createContext(context);

for (const file of ['store.js', 'notify.js', 'filing.js', 'grievance.js', 'queue.js', 'orgs.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'js', file), 'utf8'), context, { filename: file });
}

assert.equal(context.SahayStore.available(), true);
assert.equal(context.SahayFiling.validate({ name: 'Aarav Demo', pan: 'ABCDE1234F', year: '2026-27', income: '800000', deductions: '100000' }).valid, true);
assert.equal(context.SahayFiling.validate({ name: 'Aarav Demo', pan: 'BADPAN', year: '2026-27', income: '800000', deductions: '100000' }).valid, false);
assert.equal(context.SahayFiling.validate({ name: 'Aarav Demo', pan: 'ABCDE1234F', year: '2026-27', income: '800000', deductions: '900000' }).valid, false);
assert.equal(context.SahayFiling.validate({ name: 'Aarav Demo', pan: 'ABCDE1234F', year: '2026-27', income: '  ', deductions: '' }).valid, false);
assert.equal(context.SahayFiling.validate({ name: 'Aarav Demo', pan: 'ABCDE1234F', year: '2026-27', income: '0x20', deductions: '' }).valid, false);

const draftId = context.SahayFiling.getDraftId();
context.SahayFiling.saveDraft(draftId, { name: 'Aarav Demo', pan: 'abcde1234f', year: '2026-27', income: '800000', deductions: '' });
assert.equal(context.SahayFiling.getFiling(draftId).status, 'draft');
const saved = context.SahayFiling.submitFiling(draftId, { name: 'Aarav Demo', pan: 'ABCDE1234F', year: '2026-27', income: '800000', deductions: '100000' }, { scope: 'local' });
assert.equal(saved.ok, true);
assert.match(saved.referenceId, /^DEMO-/);
assert.equal(context.SahayFiling.getFiling(draftId).status, 'demo-saved');
assert.equal(context.SahayFiling.stats().saved, 1);

const queueOrder = context.SahayQueue.joinQueue();
assert.equal(queueOrder, 1);
assert.equal(context.SahayQueue.myOrder(), 1);
assert.equal(context.SahayQueue.joinQueue(), 1, 'Joining twice in one tab must not create a second queue token');
assert.equal(context.SahayQueue.getState().totalJoined, 1);
assert.ok(context.SahayQueue.simulateRush() >= 150);
context.SahayQueue.leaveQueue();
assert.equal(context.SahayQueue.myOrder(), null);

const grievance = context.SahayGrievance.submit({ categoryId: 'portal_down', description: 'The sample portal will not load.', scope: 'local' });
assert.equal(grievance.stage, 0);
assert.equal(context.SahayGrievance.stats().total, 1);
assert.equal(context.SahayGrievance.resolve(grievance.id), true);
assert.equal(context.SahayGrievance.stats().resolved, 1);

const org = context.SahayOrgs.signIn('Sample Help Desk', 'NGO');
assert.equal(org.name, 'Sample Help Desk');
assert.equal(context.SahayOrgs.currentOrg().id, org.id);
context.SahayOrgs.signOut();
assert.equal(context.SahayOrgs.currentOrg(), null);

context.SahayNotify.markAllRead(); // Clear the grievance-resolution notice before testing a new inbox item.
context.SahayNotify.push('Test item', 'In-app inbox works.');
assert.equal(context.SahayNotify.unreadCount(), 1);
context.SahayNotify.markAllRead();
assert.equal(context.SahayNotify.unreadCount(), 0);

console.log('Core logic tests passed: validation, draft persistence, demo record creation, queue, grievances, workspaces and notifications.');
