/* =========================================================
   Sahay — Organizations (extends roadmap 4.3 "assisted mode" —
   CSC/NGO/company operators helping citizens file & track in bulk)
   ========================================================= */
(function (global) {
  const { read, write, update, on, uid } = SahayStore;

  const TYPES = ['Common Service Centre (CSC)', 'NGO', 'Chartered Accountant firm', 'Corporate HR / bulk filer', 'Diaspora resource cell'];

  function currentOrg() { return read('current_org', null); }

  function signIn(name, type) {
    const cleanName = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (cleanName.length < 2) throw new Error('Enter an organization name.');
    const records = read('orgs', []);
    let org = (Array.isArray(records) ? records : []).find((o) => o && typeof o.name === 'string' && o.name.toLowerCase() === cleanName.toLowerCase());
    if (!org) {
      org = { id: uid('org'), name: cleanName, type: TYPES.includes(type) ? type : TYPES[0], createdAt: Date.now() };
      update('orgs', [], (list) => [...list, org]);
    }
    else if (TYPES.includes(type) && org.type !== type) { org = { ...org, type }; update('orgs', [], (list) => (Array.isArray(list) ? list : []).map((item) => item.id === org.id ? org : item)); }
    write('current_org', org);
    return org;
  }

  function signOut() {
    write('current_org', null);
  }

  function orgFilings(orgId) {
    return SahayFiling.allFilings().filter((f) => f.orgId === orgId);
  }

  function orgGrievances(orgId) {
    return SahayGrievance.all().filter((g) => g.orgId === orgId);
  }

  global.SahayOrgs = { TYPES, currentOrg, signIn, signOut, orgFilings, orgGrievances, on: (fn) => on('current_org', fn) };
})(window);
