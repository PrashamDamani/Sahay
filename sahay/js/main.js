/* =========================================================
   Sahay — Main controller. Wires DOM <-> modules. Every render
   function is re-run on the relevant store event, so ALL open tabs
   stay live-in-sync with zero manual refresh.
   ========================================================= */
(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- toast ---------------- */
  function toast(msg) {
    const region = $('#toast-region');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  /* ---------------- i18n render ---------------- */
  function applyTranslations() {
    document.documentElement.lang = SahayI18n.getLang();
    document.documentElement.dir = SahayI18n.getLang() === 'ur' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach((el) => { el.textContent = SahayI18n.t(el.getAttribute('data-t')); });
    $$('[data-t-title]').forEach((el) => { el.title = SahayI18n.t(el.getAttribute('data-t-title')); });
  }

  function initLangSelect() {
    const sel = $('#lang-select');
    SahayI18n.languages().forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.code; opt.textContent = l.name;
      sel.appendChild(opt);
    });
    sel.value = SahayI18n.getLang();
    sel.addEventListener('change', () => {
      SahayI18n.setLang(sel.value);
      applyTranslations();
      renderGrievanceCategories();
      renderQueue();
      renderGrievances();
    });
    // Live cross-tab sync: if the language is changed in another open tab,
    // this tab picks it up immediately without needing a refresh.
    SahayStore.on('lang', (code, meta) => {
      if (meta.fromSelf) return;
      sel.value = code;
      SahayI18n.setLang(code);
      applyTranslations();
      renderGrievanceCategories();
      renderQueue();
      renderGrievances();
    });
  }

  /* ---------------- theme + lite mode + scope ---------------- */
  function initTheme() {
    const saved = SahayStore.read('theme', 'light') === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeBtn(saved);
    $('#theme-toggle').addEventListener('click', () => {
      const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', now);
      SahayStore.write('theme', now);
      updateThemeBtn(now);
    });
    SahayStore.on('theme', (theme, meta) => {
      if (meta.fromSelf) return;
      document.documentElement.setAttribute('data-theme', theme);
      updateThemeBtn(theme);
    });
  }
  function updateThemeBtn(theme) {
    $('#theme-toggle').setAttribute('aria-pressed', theme === 'light');
    $('#theme-label').textContent = theme === 'dark' ? SahayI18n.t('dark') : SahayI18n.t('light');
  }

  function initLite() {
    const lite = SahayStore.read('lite', false);
    document.body.classList.toggle('lite', lite);
    updateLiteBtn(lite);
    $('#lite-toggle').addEventListener('click', () => {
      const now = !document.body.classList.contains('lite');
      document.body.classList.toggle('lite', now);
      SahayStore.write('lite', now);
      updateLiteBtn(now);
    });
    SahayStore.on('lite', (lite, meta) => {
      if (meta.fromSelf) return;
      document.body.classList.toggle('lite', !!lite);
      updateLiteBtn(!!lite);
    });
  }
  function updateLiteBtn(lite) {
    $('#lite-toggle').setAttribute('aria-pressed', lite);
    $('#lite-label').textContent = SahayI18n.t(lite ? 'lite_on' : 'lite_off');
  }

  function initScope() {
    const saved = SahayStore.read('scope', 'local');
    setScope(saved, false);
    $$('.scope-btn').forEach((b) => b.addEventListener('click', () => setScope(b.getAttribute('data-scope'), true)));
    SahayStore.on('scope', (scope, meta) => {
      if (meta.fromSelf) return;
      setScope(scope, false);
    });
  }
  function setScope(scope, persist) {
    $$('.scope-btn').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-scope') === scope));
    if (persist) SahayStore.write('scope', scope);
    window.__sahayScope = scope;
  }
  function currentScope() { return window.__sahayScope || 'local'; }

  /* ---------------- tabs ---------------- */
  function initTabs() {
    $$('.tab').forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.getAttribute('data-panel')));
      btn.addEventListener('keydown', (e) => {
        const tabs = $$('.tab'); const i = tabs.indexOf(btn);
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); next.focus(); activateTab(next.getAttribute('data-panel')); }
      });
    });
    $$('[data-open-tab]').forEach((btn) => btn.addEventListener('click', () => activateTab(btn.getAttribute('data-open-tab'))));
  }
  function activateTab(panelId) {
    $$('.tab').forEach((b) => {
      const active = b.getAttribute('data-panel') === panelId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active);
    });
    $$('.panel').forEach((p) => { p.hidden = p.id !== panelId; });
    location.hash = panelId.replace('panel-', '');
  }

  /* ---------------- waiting room ---------------- */
  function renderQueue() {
    const s = SahayQueue.getState();
    const remaining = Math.max(Number(s.totalJoined) - Number(s.released), 0);
    const heroNumber = $('#hero-queue-number');
    if (heroNumber) heroNumber.textContent = remaining.toLocaleString('en-IN');
    $('#hero-live-text').textContent = remaining
      ? 'Queue activity in this browser demo. Open another tab in the same browser to see shared updates.'
      : 'Queue is clear. Join the demo to see how a waiting room behaves.';

    const order = SahayQueue.myOrder();
    const notJoined = $('#queue-not-joined'), through = $('#queue-through'), waiting = $('#queue-waiting');
    if (order === null) {
      notJoined.hidden = false; through.hidden = true; waiting.hidden = true;
    } else {
      const pos = Math.max(order - s.released, 0);
      if (pos === 0) {
        notJoined.hidden = true; through.hidden = false; waiting.hidden = true;
      } else {
        notJoined.hidden = true; through.hidden = true; waiting.hidden = false;
        $('#queue-position-num').textContent = '#' + pos.toLocaleString('en-IN');
        const releaseRate = Math.max(1, Number(s.releasePerTick) || 1);
        const tickMs = Math.max(500, Number(s.tickMs) || 1400);
        const eta = Math.ceil((pos / releaseRate) * (tickMs / 1000));
        $('#queue-eta-text').textContent = `${pos.toLocaleString('en-IN')} ${SahayI18n.t('ahead_of_you')} · ${SahayI18n.t('est_wait')} ~${eta}s`;
        $('#queue-progress').style.width = Math.max(5, 100 - Math.min(100, (pos / 50) * 100)) + '%';
      }
    }

    const capacity = Math.max(1, Number(s.capacity) || 400);
    const load = remaining / capacity;
    const key = load < 0.5 ? 'healthy' : load < 0.9 ? 'pressure' : 'critical';
    const colors = { healthy: 'var(--mint)', pressure: 'var(--amber)', critical: 'var(--red)' };
    $('#health-dot').style.background = colors[key];
    $('#health-bar').style.background = colors[key];
    $('#health-bar').style.width = Math.min(100, load * 100) + '%';
    $('#health-label').textContent = SahayI18n.t(key === 'healthy' ? 'healthy' : key === 'pressure' ? 'under_pressure' : 'at_capacity');
    $('#health-detail').textContent = `${remaining.toLocaleString('en-IN')} / ${capacity.toLocaleString('en-IN')} demo capacity`;
  }

  function initQueueUI() {
    $('#join-queue-btn').addEventListener('click', () => {
      SahayQueue.joinQueue();
      renderQueue();
      if (SahayNotify.enabled()) SahayNotify.push('Demo queue joined', 'You will receive a browser alert when your demo turn arrives.');
    });
    $('#join-another-btn').addEventListener('click', () => {
      SahayQueue.leaveQueue();
      SahayQueue.joinQueue();
      renderQueue();
    });
    $('#rush-btn').addEventListener('click', () => {
      const crowd = SahayQueue.simulateRush();
      toast(`+${crowd.toLocaleString('en-IN')} demo entries added to the queue.`);
      renderQueue();
    });
    $('#reset-queue-btn').addEventListener('click', () => {
      if (!window.confirm('Reset the shared demo queue for every tab in this browser?')) return;
      SahayQueue.resetQueue(); renderQueue(); toast('Demo queue reset.');
    });
    SahayQueue.on(renderQueue);
    let wasWaiting = false;
    SahayQueue.on(() => {
      const state = SahayQueue.getState();
      const order = SahayQueue.myOrder();
      if (order !== null) {
        const position = Math.max(order - state.released, 0);
        if (position > 0) wasWaiting = true;
        if (position === 0 && wasWaiting) {
          wasWaiting = false;
          SahayNotify.push('Your demo turn arrived', 'Your position reached the front of the local queue.');
          toast('Your demo turn has arrived.');
        }
      }
    });
    renderQueue();
    setInterval(renderQueue, 1200);
  }

  /* ---------------- filing form ---------------- */
  function initFiling() {
    let draftId = SahayFiling.getDraftId();
    const form = $('#filing-form');
    const fields = { name: $('#f-name'), pan: $('#f-pan'), year: $('#f-year'), income: $('#f-income'), deductions: $('#f-deductions') };
    let debounceTimer = null;

    function currentData() {
      const data = {};
      Object.keys(fields).forEach((key) => { data[key] = fields[key].value; });
      data.pan = String(data.pan || '').toUpperCase();
      return data;
    }
    function validateFields() {
      const result = SahayFiling.validate(currentData());
      Object.keys(fields).forEach((key) => fields[key].setCustomValidity(result.errors[key] || ''));
      return result.valid;
    }
    function saveCurrentDraft() {
      SahayFiling.saveDraft(draftId, currentData());
      $('#save-state').textContent = SahayI18n.t('saved');
    }
    function loadDraft() {
      const existing = SahayFiling.getFiling(draftId);
      if (existing && ['demo-saved', 'submitted', 'queued'].includes(existing.status)) {
        showSubmitted(existing.referenceId || 'DEMO-LEGACY');
        return;
      }
      const data = existing || SahayFiling.EMPTY;
      Object.keys(fields).forEach((key) => { fields[key].value = data[key] || (key === 'year' ? '2026-27' : ''); });
      fields.pan.value = fields.pan.value.toUpperCase();
      validateFields();
    }
    Object.entries(fields).forEach(([key, element]) => {
      const onEdit = () => {
        element.setCustomValidity('');
        if (key === 'pan') {
          const start = element.selectionStart, end = element.selectionEnd;
          element.value = element.value.toUpperCase();
          try { element.setSelectionRange(start, end); } catch (error) { /* not a text selection input */ }
        }
        $('#save-state').textContent = SahayI18n.t('saving');
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(saveCurrentDraft, 450);
      };
      element.addEventListener('input', onEdit);
      element.addEventListener('change', onEdit);
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      fields.pan.value = fields.pan.value.toUpperCase();
      const serviceValid = validateFields();
      if (!form.reportValidity() || !serviceValid) return;
      const result = SahayFiling.submitFiling(draftId, currentData(), { scope: currentScope() });
      if (!result.ok) { toast(Object.values(result.errors)[0] || 'Please check the form.'); return; }
      showSubmitted(result.referenceId);
      SahayNotify.push('Demo record saved', `Local reference ${result.referenceId}. No tax return was submitted.`);
    });
    function showSubmitted(reference) {
      $('#filing-form-view').hidden = true;
      $('#filing-submitted-view').hidden = false;
      $('#filing-ref').textContent = reference;
    }
    $('#file-another-btn').addEventListener('click', () => {
      draftId = SahayFiling.newDraftId();
      $('#filing-submitted-view').hidden = true;
      $('#filing-form-view').hidden = false;
      form.reset();
      fields.year.value = '2026-27';
      $('#save-state').textContent = '';
      saveCurrentDraft();
    });
    $('#read-aloud-btn').addEventListener('click', () => {
      const text = [SahayI18n.t('full_name'), SahayI18n.t('pan'), SahayI18n.t('assessment_year'), SahayI18n.t('gross_income'), SahayI18n.t('deductions')].join('. ');
      if (!SahayVoice.speak(text, SahayI18n.getLang())) toast(SahayI18n.t('voice_not_supported'));
    });
    $('#voice-fill-btn').addEventListener('click', () => {
      if (!SahayVoice.supported()) { toast(SahayI18n.t('voice_not_supported')); return; }
      toast(SahayI18n.t('listening'));
      SahayVoice.listenOnce(SahayI18n.getLang(), (text) => {
        fields.name.value = text;
        fields.name.dispatchEvent(new Event('input', { bubbles: true }));
      }, null, () => toast(SahayI18n.t('voice_not_supported')));
    });
    loadDraft();
  }

  /* ---------------- grievance tracker ---------------- */
  function renderGrievanceCategories() {
    const sel = $('#g-category');
    sel.innerHTML = '';
    SahayGrievance.CATEGORIES.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id; opt.textContent = c.label;
      sel.appendChild(opt);
    });
    updateRoutesTo();
  }
  function updateRoutesTo() {
    const sel = $('#g-category');
    const cat = SahayGrievance.CATEGORIES.find((c) => c.id === sel.value);
    $('#g-routes-to').textContent = `Suggested demo route: ${cat ? cat.department : ''}`;
  }

  function renderGrievances() {
    const records = SahayGrievance.all();
    const wrap = $('#grievance-list');
    wrap.innerHTML = '';
    if (!records.length) {
      const empty = document.createElement('p');
      empty.className = 'card pad-lg muted';
      empty.textContent = SahayI18n.t('no_grievances');
      wrap.appendChild(empty);
      return;
    }
    const stages = SahayGrievance.STAGE_KEYS.map((key) => SahayI18n.t(key));
    records.slice(0, 20).forEach((record) => {
      const card = document.createElement('article');
      card.className = 'card grievance-card';
      const stageMarkup = stages.map((label, index) => `
        <div class="stage-step"><span class="stage-dot ${index <= record.stage ? 'done' : ''}"></span><span class="stage-name">${escapeHtml(label)}</span></div>
        ${index < stages.length - 1 ? `<span class="stage-line ${index < record.stage ? 'done' : ''}"></span>` : ''}
      `).join('');
      card.innerHTML = `
        <div class="row-between"><div><p style="font-weight:750;font-size:14px">${escapeHtml(record.category)}</p><p class="tiny muted mt-2">Suggested route: ${escapeHtml(record.department)} · demo only · ${record.scope === 'global' ? 'NRI / Global' : 'India'}</p></div><span class="mono tiny muted">${escapeHtml(record.id.slice(-8))}</span></div>
        <p class="small mt-3">${escapeHtml(record.description)}</p>
        <div class="stage-track" aria-label="Sample status: ${escapeHtml(stages[record.stage] || stages[0])}">${stageMarkup}</div>
        ${record.escalated ? `<div class="escalated-banner">${SahayI18n.t('sla_breach')} · demo timer only</div>` : ''}
      `;
      if (record.stage < 3) {
        const actions = document.createElement('div');
        actions.className = 'grievance-action';
        const resolveButton = document.createElement('button');
        resolveButton.type = 'button';
        resolveButton.className = 'btn btn-outline small-btn';
        resolveButton.textContent = 'Mark resolved (demo)';
        resolveButton.addEventListener('click', () => {
          SahayGrievance.resolve(record.id);
          toast('Grievance marked resolved in the demo.');
          renderGrievances(); renderDashboard();
        });
        actions.appendChild(resolveButton);
        card.appendChild(actions);
      }
      wrap.appendChild(card);
    });
  }

  function escapeHtml(s) { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function maskPan(value) { const pan = String(value || '').toUpperCase(); return pan.length === 10 ? '•••••••••' + pan.slice(-1) : 'not available'; }

  function initGrievance() {
    renderGrievanceCategories();
    $('#g-category').addEventListener('change', updateRoutesTo);
    $('#grievance-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!e.currentTarget.reportValidity()) return;
      try {
        SahayGrievance.submit({ categoryId: $('#g-category').value, description: $('#g-desc').value, scope: currentScope() });
        $('#g-desc').value = '';
        toast('Demo grievance added. No department was contacted.');
      } catch (error) { toast(error.message || 'Could not add the demo grievance.'); }
    });
    SahayGrievance.on(renderGrievances);
    renderGrievances();
    setInterval(renderGrievances, 4000); // keeps stage-progression + SLA timers visibly moving
  }

  /* ---------------- dashboard (canvas charts, no library) ---------------- */
  const queueSeries = [];
  const seriesStart = Date.now();

  function drawLineChart(canvas, series, opts) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 600, h = canvas.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (series.length < 2) return;
    const max = Math.max(1, ...series.map((p) => p.y));
    const pad = 24;
    const xScale = (i) => pad + (i / (series.length - 1)) * (w - pad * 2);
    const yScale = (v) => h - pad - (v / max) * (h - pad * 2);

    const styles = getComputedStyle(document.documentElement);
    const amber = styles.getPropertyValue('--amber').trim() || '#F2A73B';
    const border = styles.getPropertyValue('--border').trim() || '#2A3157';

    // gridlines
    ctx.strokeStyle = border; ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = pad + (g / 4) * (h - pad * 2);
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
    }

    // area fill
    ctx.beginPath();
    series.forEach((p, i) => { const x = xScale(i), y = yScale(p.y); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
    ctx.lineTo(xScale(series.length - 1), h - pad);
    ctx.lineTo(xScale(0), h - pad);
    ctx.closePath();
    ctx.fillStyle = amber + '33';
    ctx.fill();

    // line
    ctx.beginPath();
    series.forEach((p, i) => { const x = xScale(i), y = yScale(p.y); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
    ctx.strokeStyle = amber; ctx.lineWidth = 2; ctx.stroke();
  }

  function drawBarChart(canvas, bars) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 600, h = canvas.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const max = Math.max(1, ...bars.map((b) => b.value));
    const pad = 30, gap = 40;
    const barW = (w - pad * 2 - gap * (bars.length - 1)) / bars.length;
    const styles = getComputedStyle(document.documentElement);
    const mint = styles.getPropertyValue('--mint').trim() || '#4FD1A5';
    const amber = styles.getPropertyValue('--amber').trim() || '#F2A73B';
    const text = styles.getPropertyValue('--text').trim() || '#F3F0E4';
    bars.forEach((b, i) => {
      const bh = (b.value / max) * (h - pad * 2);
      const x = pad + i * (barW + gap);
      const y = h - pad - bh;
      ctx.fillStyle = i === 0 ? amber : mint;
      ctx.fillRect(x, y, barW, bh);
      ctx.fillStyle = text; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(b.label + ' (' + b.value + ')', x + barW / 2, h - pad + 16);
    });
  }

  function renderDashboard() {
    const s = SahayQueue.getState();
    const remaining = Math.max(s.totalJoined - s.released, 0);
    $('#m-total').textContent = s.totalJoined.toLocaleString('en-IN');
    $('#m-queued').textContent = remaining.toLocaleString('en-IN');
    const fstats = SahayFiling.stats();
    $('#m-filed').textContent = fstats.saved.toLocaleString('en-IN');
    const gstats = SahayGrievance.stats();
    $('#m-resolved').textContent = `${gstats.resolved}/${gstats.total}`;

    const t = Math.round((Date.now() - seriesStart) / 1000);
    queueSeries.push({ x: t, y: remaining });
    if (queueSeries.length > 40) queueSeries.shift();
    const chartCanvas = $('#queue-chart');
    if (chartCanvas && !$('#panel-dashboard').hidden) drawLineChart(chartCanvas, queueSeries.map((p) => ({ y: p.y })));

    const filings = SahayFiling.allFilings();
    const local = filings.filter((f) => f.scope !== 'global').length;
    const global = filings.filter((f) => f.scope === 'global').length;
    const scopeCanvas = $('#scope-chart');
    if (scopeCanvas && !$('#panel-dashboard').hidden) drawBarChart(scopeCanvas, [{ label: 'India', value: local }, { label: 'NRI/Global', value: global }]);
  }

  function initDashboard() {
    SahayQueue.on(renderDashboard);
    SahayFiling.on(renderDashboard);
    SahayGrievance.on(renderDashboard);
    window.addEventListener('resize', renderDashboard);
    setInterval(renderDashboard, 1400);
    renderDashboard();
  }

  /* ---------------- organizations ---------------- */
  function initOrgs() {
    SahayOrgs.TYPES.forEach((t) => {
      const opt = document.createElement('option'); opt.value = t; opt.textContent = t;
      $('#org-type').appendChild(opt);
    });

    function render() {
      const org = SahayOrgs.currentOrg();
      $('#org-signed-out').hidden = !!org;
      $('#org-signed-in').hidden = !org;
      if (!org) return;
      $('#org-welcome').textContent = `${SahayI18n.t('org_dashboard')} \u2014 ${org.name}`;
      $('#org-type-label').textContent = org.type;
      const filings = SahayOrgs.orgFilings(org.id);
      $('#org-m-filed').textContent = filings.filter((f) => ['demo-saved', 'submitted', 'queued'].includes(f.status)).length.toLocaleString('en-IN');

      const listEl = $('#org-filed-list');
      listEl.innerHTML = '';
      filings.slice().reverse().forEach((f) => {
        const row = document.createElement('div');
        row.className = 'card pad-md row-between';
        row.innerHTML = `<span class="small">${escapeHtml(f.name || 'Citizen')} <span class="muted">· PAN ${escapeHtml(maskPan(f.pan))}</span></span><span class="mono tiny amber">${escapeHtml(f.referenceId || 'draft')}</span>`;
        listEl.appendChild(row);
      });
    }

    $('#org-form').addEventListener('submit', (e) => {
      e.preventDefault();
      try { SahayOrgs.signIn($('#org-name').value.trim(), $('#org-type').value); render(); }
      catch (error) { toast(error.message || 'Could not open this workspace.'); }
    });
    $('#org-signout-btn').addEventListener('click', () => { SahayOrgs.signOut(); render(); });
    $('#org-btn').addEventListener('click', () => activateTab('panel-orgs'));

    $('#org-bulk-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!e.currentTarget.reportValidity()) return;
      const org = SahayOrgs.currentOrg();
      if (!org) return;
      const data = { name: $('#ob-name').value, pan: $('#ob-pan').value.toUpperCase(), income: $('#ob-income').value, year: '2026-27', deductions: '' };
      const result = SahayFiling.submitFiling(SahayStore.uid('draft'), data, { scope: currentScope(), orgId: org.id, orgName: org.name });
      if (!result.ok) { toast(Object.values(result.errors)[0] || 'Please check the citizen details.'); return; }
      $('#org-bulk-form').reset();
      render();
      toast(`Demo record saved for ${data.name}. No tax return was submitted.`);
    });

    SahayFiling.on(render);
    SahayOrgs.on(render);
    render();
  }

  /* ---------------- notifications ---------------- */
  function renderNotifications() {
    const list = SahayNotify.all();
    const wrap = $('#notif-list');
    wrap.innerHTML = '';
    if (!list.length) {
      wrap.innerHTML = `<p class="card pad-lg muted">${SahayI18n.t('no_notifications')}</p>`;
    } else {
      list.forEach((n) => {
        const el = document.createElement('div');
        el.className = 'card notif-item' + (n.read ? '' : ' unread');
        el.innerHTML = `<p style="font-weight:600; font-size:13.5px;">${escapeHtml(n.title)}</p><p class="small muted mt-2">${escapeHtml(n.body)}</p><p class="tiny muted mt-2">${new Date(n.time).toLocaleTimeString()}</p>`;
        wrap.appendChild(el);
      });
    }
    const count = SahayNotify.unreadCount();
    const badge = $('#notif-count');
    badge.hidden = count === 0;
    badge.textContent = count;
  }

  function initNotifications() {
    $('#notif-enable-btn').addEventListener('click', async () => {
      const perm = await SahayNotify.requestPermission();
      if (perm === 'granted') {
        $('#notif-enable-btn').textContent = SahayI18n.t('notifications_on');
        $('#notif-enable-btn').disabled = true;
        SahayNotify.push('Notifications enabled', 'Browser alerts are enabled for supported demo events while this site is active.');
      } else if (perm === 'unsupported') {
        toast('Push notifications aren\u2019t supported in this browser \u2014 the in-app inbox still works.');
      } else {
        toast('Notification permission was not granted \u2014 in-app inbox still works.');
      }
    });
    $('#notif-bell').addEventListener('click', () => { activateTab('panel-notify'); SahayNotify.markAllRead(); renderNotifications(); });
    SahayNotify.on(renderNotifications);
    renderNotifications();
    if (SahayNotify.enabled()) { $('#notif-enable-btn').textContent = SahayI18n.t('notifications_on'); $('#notif-enable-btn').disabled = true; }
  }

  /* ---------------- local data backup / restore ---------------- */
  function initDataTools() {
    const status = $('#data-tools-status');
    $('#data-export-btn').addEventListener('click', () => {
      const data = {};
      Object.keys(localStorage).filter((key) => key.startsWith(SahayStore.NS)).sort().forEach((key) => {
        try { data[key.slice(SahayStore.NS.length)] = JSON.parse(localStorage.getItem(key)); } catch (error) { /* skip malformed key */ }
      });
      const payload = { format: 'sahay-local-backup', version: 1, exportedAt: new Date().toISOString(), data };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url; anchor.download = `sahay-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Backup exported. Store it somewhere private; it may contain personal data.';
    });
    $('#data-import-file').addEventListener('change', async (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (file.size > 1024 * 1024) { status.textContent = 'That backup is too large to import (maximum 1 MB).'; return; }
      try {
        const payload = JSON.parse(await file.text());
        if (!payload || payload.format !== 'sahay-local-backup' || payload.version !== 1 || !payload.data || typeof payload.data !== 'object' || Array.isArray(payload.data)) {
          throw new Error('This file is not a supported Sahay backup.');
        }
        const validators = {
          theme: (value) => ['light', 'dark'].includes(value),
          lite: (value) => typeof value === 'boolean',
          scope: (value) => ['local', 'global'].includes(value),
          lang: (value) => typeof value === 'string' && /^[a-z]{2,3}$/.test(value),
          active_draft_id: (value) => typeof value === 'string' && value.length <= 100,
          queue_state: (value) => value && typeof value === 'object' && Number.isFinite(value.totalJoined) && Number.isFinite(value.released),
          filings: (value) => Array.isArray(value) && value.length <= 1000 && value.every((item) => item && typeof item === 'object' && typeof item.id === 'string'),
          grievances: (value) => Array.isArray(value) && value.length <= 1000 && value.every((item) => item && typeof item === 'object' && typeof item.id === 'string'),
          notifications: (value) => Array.isArray(value) && value.length <= 100,
          orgs: (value) => Array.isArray(value) && value.length <= 100 && value.every((item) => item && typeof item.name === 'string'),
          current_org: (value) => value === null || (value && typeof value === 'object' && typeof value.id === 'string' && typeof value.name === 'string')
        };
        const keys = Object.keys(payload.data);
        if (!keys.length || keys.some((key) => !Object.prototype.hasOwnProperty.call(validators, key) || !validators[key](payload.data[key]))) throw new Error('Backup contains unsupported or invalid Sahay data.');
        if (!window.confirm('Import this backup and replace matching Sahay data in this browser? Export your current data first if you need a copy.')) return;
        keys.forEach((key) => localStorage.setItem(SahayStore.NS + key, JSON.stringify(payload.data[key])));
        status.textContent = 'Backup imported. Reloading the workspace…';
        window.location.reload();
      } catch (error) {
        status.textContent = error.message || 'Could not read this backup file.';
      }
    });
    $('#clear-data-btn').addEventListener('click', () => {
      if (!window.confirm('Permanently clear all Sahay demo records saved in this browser profile? This cannot be undone.')) return;
      Object.keys(localStorage).filter((key) => key.startsWith(SahayStore.NS) || key === 'sahay_draft_id_v1').forEach((key) => localStorage.removeItem(key));
      try { sessionStorage.removeItem('sahay_my_order'); } catch (error) { /* ignore */ }
      status.textContent = 'Local demo data cleared. Reloading…';
      window.location.reload();
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!SahayStore.available()) toast('Browser storage is unavailable. Changes may not be saved.');
    document.documentElement.lang = SahayI18n.getLang();
    initLangSelect();
    applyTranslations();
    initTheme();
    initLite();
    initScope();
    initTabs();
    initQueueUI();
    initFiling();
    initGrievance();
    initDashboard();
    initOrgs();
    initNotifications();
    initDataTools();

    const hash = location.hash.replace('#', '');
    if (hash) { const id = 'panel-' + hash; if (document.getElementById(id)) activateTab(id); }

    // Service worker only makes sense (and is only allowed by browsers) on
    // http(s) origins — opening index.html directly is file:// and must
    // never wait on this, so it's skipped entirely in that case.
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => toast('Offline caching could not be enabled in this browser context.')); 
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
