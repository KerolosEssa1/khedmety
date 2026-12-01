(() => {
  'use strict';

  const config = window.DASH_CONFIG || {};
  const modules = Array.isArray(config.modules) ? config.modules : [];
  const roles = Array.isArray(config.roles) ? config.roles : [];
  const permissions = Array.isArray(config.permissions) ? config.permissions : [];
  const defaults = config.defaults || {};
  const keys = {
    modules: 'khedmety.dashboard.modules',
    access: 'khedmety.dashboard.access',
    users: 'khedmety.dashboard.users',
    settings: 'khedmety.dashboard.settings',
    activity: 'khedmety.dashboard.activity',
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      return;
    }
  }

  function notify(message) {
    const element = $('#toast');
    if (!element) return;
    element.textContent = message;
    element.classList.add('on');
    clearTimeout(element._dashTimer);
    element._dashTimer = setTimeout(() => element.classList.remove('on'), 2600);
  }

  function timeLabel() {
    try {
      return new Intl.DateTimeFormat('ar', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }).format(new Date());
    } catch (error) {
      return new Date().toLocaleString();
    }
  }

  function logActivity(text) {
    activityState.unshift({ time: timeLabel(), text });
    activityState = activityState.slice(0, 40);
    write(keys.activity, activityState);
    renderActivity();
  }

  function defaultModuleState() {
    return modules.map((module, index) => ({ slug: module.slug, enabled: true, visible: true, order: index }));
  }

  function normaliseModules() {
    const saved = read(keys.modules, []);
    const bySlug = new Map((Array.isArray(saved) ? saved : []).map((item) => [item.slug, item]));
    return modules.map((module, index) => {
      const item = bySlug.get(module.slug) || {};
      return {
        slug: module.slug,
        enabled: item.enabled !== false,
        visible: item.visible !== false,
        order: Number.isInteger(item.order) ? item.order : index,
      };
    }).sort((a, b) => a.order - b.order);
  }

  function defaultAccess() {
    const state = {};
    roles.forEach((role) => {
      state[role.slug] = {};
      permissions.forEach((permission) => {
        let allowed = false;
        if (role.slug === 'super_admin') allowed = true;
        else if (role.slug === 'dashboard_admin') allowed = permission.group === 'dashboard' || permission.group === 'admin';
        else if (role.slug === 'servant') allowed = permission.group === 'admin' && permission.action === 'view';
        else if (role.slug === 'viewer') allowed = permission.action === 'view';
        state[role.slug][permission.slug] = allowed;
      });
    });
    return state;
  }

  function normaliseAccess() {
    const saved = read(keys.access, {});
    const base = defaultAccess();
    roles.forEach((role) => {
      const roleState = saved && saved[role.slug] ? saved[role.slug] : {};
      permissions.forEach((permission) => {
        if (typeof roleState[permission.slug] === 'boolean') {
          base[role.slug][permission.slug] = roleState[permission.slug];
        }
      });
    });
    return base;
  }

  function defaultUsers() {
    return [
      { name: 'المشرف العام', email: 'admin@khedmety.org', role: 'super_admin' },
      { name: 'خادم ١', email: 'khadem1@mail.com', role: 'servant' },
    ];
  }

  function normaliseSettings() {
    const base = {
      attendancePoints: 10,
      quizPoints: 10,
      followUpWeeks: 2,
      whatsapp: 'سلام ونعمة، نذكرك باجتماع الشباب هذا الأسبوع.',
      groups: ['خريجين', 'أولى', 'تانية', 'تالتة', 'رابعة'],
      ...defaults,
    };
    const saved = read(keys.settings, {});
    return { ...base, ...(saved || {}) };
  }

  let moduleState = normaliseModules();
  let accessState = normaliseAccess();
  let userState = read(keys.users, defaultUsers());
  let settingsState = normaliseSettings();
  let activityState = read(keys.activity, []);

  if (!Array.isArray(userState)) userState = defaultUsers();
  if (!Array.isArray(activityState)) activityState = [];

  function go(view) {
    $$('.dash-view').forEach((section) => section.classList.toggle('on', section.id === `dash-view-${view}`));
    $$('[data-dash-view]').forEach((button) => {
      const active = button.dataset.dashView === view;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    const label = $$('[data-dash-view]').find((button) => button.dataset.dashView === view)?.textContent?.trim();
    if (label) {
      const current = $('#dash-current-section');
      if (current) current.textContent = label;
    }
  }

  function roleLabel(slug) {
    const role = roles.find((item) => item.slug === slug);
    return role ? role.label : slug;
  }

  function renderOverview() {
    const enabled = moduleState.filter((item) => item.enabled).length;
    const visible = moduleState.filter((item) => item.visible).length;
    const count = $('#dash-enabled-count');
    const visibleCount = $('#dash-visible-count');
    const roleCount = $('#dash-role-count');
    const userCount = $('#dash-user-count');
    const progress = $('#dash-module-progress');
    if (count) count.textContent = enabled;
    if (visibleCount) visibleCount.textContent = visible;
    if (roleCount) roleCount.textContent = roles.length;
    if (userCount) userCount.textContent = userState.length;
    if (progress) progress.style.width = `${modules.length ? Math.round((enabled / modules.length) * 100) : 0}%`;
  }

  function renderModules() {
    const root = $('#dash-modules-list');
    if (!root) return;
    const query = ($('#dash-module-search')?.value || '').trim().toLowerCase();
    const filter = $('.dash-chip.active[data-module-filter]')?.dataset.moduleFilter || 'all';
    const sorted = moduleState.slice().sort((a, b) => a.order - b.order);
    const rows = sorted.filter((item) => {
      const meta = modules.find((module) => module.slug === item.slug) || {};
      const haystack = `${meta.slug || ''} ${meta.label || ''} ${meta.description || ''}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      const matchesFilter = filter === 'all'
        || (filter === 'enabled' && item.enabled)
        || (filter === 'disabled' && !item.enabled)
        || (filter === 'visible' && item.visible);
      return matchesQuery && matchesFilter;
    });

    root.innerHTML = rows.length ? rows.map((item) => {
      const meta = modules.find((module) => module.slug === item.slug) || {};
      const index = moduleState.findIndex((entry) => entry.slug === item.slug);
      return `<div class="card dash-module">
        <div class="dash-module-top">
          <div class="dash-module-id">
            <span class="dash-module-icon">${escapeHtml(meta.icon || '◈')}</span>
            <span><b>${escapeHtml(meta.label || item.slug)}</b><small>${escapeHtml(meta.description || '')}</small></span>
          </div>
          <span class="dash-pill${item.enabled ? '' : ' off'}">${item.enabled ? 'مفعّلة' : 'متوقفة'}</span>
        </div>
        <div class="dash-actions">
          <label class="dash-switch"><input type="checkbox" data-module-enabled="${escapeHtml(item.slug)}" ${item.enabled ? 'checked' : ''}> مفعّلة</label>
          <label class="dash-switch"><input type="checkbox" data-module-visible="${escapeHtml(item.slug)}" ${item.visible ? 'checked' : ''}> ظاهرة</label>
          <button class="btn ghost small" type="button" data-module-move="${index}" data-offset="-1" aria-label="تحريك للأعلى">↑</button>
          <button class="btn ghost small" type="button" data-module-move="${index}" data-offset="1" aria-label="تحريك للأسفل">↓</button>
          <a class="btn ghost small" href="${escapeHtml(config.adminUrl || '/admin')}">فتح لوحة الخدام</a>
        </div>
      </div>`;
    }).join('') : '<div class="dash-empty">لا توجد وحدات مطابقة للبحث أو التصفية.</div>';
    renderOverview();
  }

  function renderAccess() {
    const root = $('#dash-access-list');
    if (!root) return;
    root.innerHTML = roles.map((role) => `<div class="card">
      <div class="dash-head">
        <div><h3>${escapeHtml(role.label)}</h3><p>${escapeHtml(role.description || '')}</p></div>
        <span class="dash-pill">${escapeHtml(role.slug)}</span>
      </div>
      <div class="dash-perm" style="margin-top:14px">
        ${permissions.map((permission) => `<label><input type="checkbox" data-role-perm data-role="${escapeHtml(role.slug)}" data-permission="${escapeHtml(permission.slug)}" ${accessState[role.slug]?.[permission.slug] ? 'checked' : ''}> ${escapeHtml(permission.label)}</label>`).join('')}
      </div>
    </div>`).join('');
    renderOverview();
  }

  function renderUsers() {
    const root = $('#dash-users-body');
    if (!root) return;
    root.innerHTML = userState.length ? userState.map((user, index) => `<tr>
      <td>${escapeHtml(user.name)}</td>
      <td dir="ltr" style="text-align:left">${escapeHtml(user.email)}</td>
      <td>${escapeHtml(roleLabel(user.role))}</td>
      <td><button class="btn ghost small" type="button" data-user-delete="${index}">حذف</button></td>
    </tr>`).join('') : '<tr><td colspan="4" class="dash-empty">لا يوجد مستخدمون حالويًا.</td></tr>';
    renderOverview();
  }

  function renderSettings() {
    const points = $('#dash-attendance-points');
    const quiz = $('#dash-quiz-points');
    const weeks = $('#dash-followup-weeks');
    const message = $('#dash-whatsapp-message');
    const groups = $('#dash-groups');
    if (points) points.value = settingsState.attendancePoints;
    if (quiz) quiz.value = settingsState.quizPoints;
    if (weeks) weeks.value = settingsState.followUpWeeks;
    if (message) message.value = settingsState.whatsapp;
    if (groups) groups.value = Array.isArray(settingsState.groups) ? settingsState.groups.join('، ') : '';
  }

  function renderActivity() {
    const root = $('#dash-activity-list');
    if (!root) return;
    root.innerHTML = activityState.length ? activityState.slice(0, 12).map((entry) => `<div class="dash-log-item"><span>${escapeHtml(entry.text)}</span><time>${escapeHtml(entry.time)}</time></div>`).join('') : '<div class="dash-empty">لا يوجد نشاط مسجل بعد.</div>';
  }

  function saveModules() {
    write(keys.modules, moduleState);
  }

  function moveModule(index, offset) {
    const target = index + offset;
    if (index < 0 || target < 0 || target >= moduleState.length) return;
    const item = moduleState.splice(index, 1)[0];
    moduleState.splice(target, 0, item);
    moduleState = moduleState.map((entry, position) => ({ ...entry, order: position }));
    saveModules();
    renderModules();
    notify('تم تحديث ترتيب الوحدات.');
  }

  function boot() {
    renderAll();
    go('overview');
  }

  function renderAll() {
    renderOverview();
    renderModules();
    renderAccess();
    renderUsers();
    renderSettings();
    renderActivity();
  }

  document.addEventListener('click', (event) => {
    const navButton = event.target.closest('[data-dash-view]');
    if (navButton) {
      go(navButton.dataset.dashView);
      return;
    }

    const filterButton = event.target.closest('[data-module-filter]');
    if (filterButton) {
      $$('.dash-chip[data-module-filter]').forEach((button) => button.classList.toggle('active', button === filterButton));
      renderModules();
      return;
    }

    const moveButton = event.target.closest('[data-module-move]');
    if (moveButton) {
      moveModule(Number(moveButton.dataset.moduleMove), Number(moveButton.dataset.offset));
      return;
    }

    const bulkButton = event.target.closest('[data-module-bulk]');
    if (bulkButton) {
      const enabled = bulkButton.dataset.moduleBulk === 'enable';
      moduleState = moduleState.map((item) => ({ ...item, enabled }));
      saveModules();
      renderModules();
      logActivity(enabled ? 'تم تفعيل كل وحدات لوحة الخدام.' : 'تم تعطيل كل وحدات لوحة الخدام.');
      notify(enabled ? 'تم تفعيل كل الوحدات.' : 'تم تعطيل كل الوحدات.');
      return;
    }

    const saveButton = event.target.closest('[data-save-modules]');
    if (saveButton) {
      saveModules();
      logActivity('تم حفظ ترتيب وحدات لوحة الخدام.');
      notify('تم حفظ ترتيب الوحدات.');
      return;
    }

    const deleteButton = event.target.closest('[data-user-delete]');
    if (deleteButton) {
      const index = Number(deleteButton.dataset.userDelete);
      const user = userState[index];
      if (!user) return;
      userState.splice(index, 1);
      write(keys.users, userState);
      renderUsers();
      logActivity(`تم حذف المستخدم ${user.name}.`);
      notify('تم حذف المستخدم.');
      return;
    }

    const resetButton = event.target.closest('[data-reset-settings]');
    if (resetButton) {
      settingsState = normaliseSettings();
      write(keys.settings, settingsState);
      renderSettings();
      logActivity('تمت استعادة إعدادات النظام الافتراضية.');
      notify('تمت استعادة الإعدادات الافتراضية.');
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('[data-module-enabled]')) {
      const item = moduleState.find((entry) => entry.slug === target.dataset.moduleEnabled);
      if (!item) return;
      item.enabled = target.checked;
      saveModules();
      renderModules();
      logActivity(`${item.enabled ? 'تفعيل' : 'تعطيل'} وحدة ${modules.find((module) => module.slug === item.slug)?.label || item.slug}.`);
      notify(item.enabled ? 'تم تفعيل الوحدة.' : 'تم تعطيل الوحدة.');
      return;
    }

    if (target.matches('[data-module-visible]')) {
      const item = moduleState.find((entry) => entry.slug === target.dataset.moduleVisible);
      if (!item) return;
      item.visible = target.checked;
      saveModules();
      renderModules();
      logActivity(`${item.visible ? 'إظهار' : 'إخفاء'} وحدة ${modules.find((module) => module.slug === item.slug)?.label || item.slug}.`);
      return;
    }

    if (target.matches('[data-role-perm]')) {
      const { role, permission } = target.dataset;
      if (!accessState[role]) return;
      accessState[role][permission] = target.checked;
      write(keys.access, accessState);
      logActivity(`تعديل صلاحية ${permission} للدور ${roleLabel(role)}.`);
      notify('تم حفظ الصلاحية.');
    }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'dash-module-search') renderModules();
  });

  document.addEventListener('submit', (event) => {
    if (event.target.id === 'dash-user-form') {
      event.preventDefault();
      const form = event.target;
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const role = form.elements.role.value;
      if (!name || !email) {
        notify('اكتب الاسم والإيميل.');
        return;
      }
      userState.push({ name, email, role });
      write(keys.users, userState);
      renderUsers();
      logActivity(`تمت إضافة المستخدم ${name}.`);
      notify('تمت إضافة المستخدم.');
      form.reset();
      return;
    }

    if (event.target.id === 'dash-settings-form') {
      event.preventDefault();
      const attendancePoints = Number(event.target.elements.attendance_points.value);
      const quizPoints = Number(event.target.elements.quiz_points.value);
      const followUpWeeks = Number(event.target.elements.followup_weeks.value);
      if (attendancePoints < 0 || quizPoints < 0 || followUpWeeks < 1) {
        notify('راجع الأرقام المدخلة.');
        return;
      }
      settingsState = {
        attendancePoints,
        quizPoints,
        followUpWeeks,
        whatsapp: event.target.elements.whatsapp.value.trim(),
        groups: event.target.elements.groups.value.split(/[،,\n]+/).map((group) => group.trim()).filter(Boolean),
      };
      write(keys.settings, settingsState);
      logActivity('تم حفظ إعدادات النظام.');
      notify('تم حفظ الإعدادات.');
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
