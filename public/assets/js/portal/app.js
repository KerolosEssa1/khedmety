(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const toastEl = () => $('#toast');

  function toast(message) {
    const el = toastEl();
    if (!el) return;
    el.textContent = message;
    el.classList.add('on');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('on'), 3000);
  }

  function csrf() {
    return window.APP && window.APP.csrf ? window.APP.csrf : '';
  }

  async function request(url, options = {}) {
    const response = await fetch(url, {
      credentials: 'same-origin',
      ...options,
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRF-TOKEN': csrf(),
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || 'تعذر إكمال الطلب.');
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {};
  }

  function b64urlEncode(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64urlDecode(value) {
    let normalized = String(value).replace(/-/g, '+').replace(/_/g, '/');
    while (normalized.length % 4) normalized += '=';
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
  }

  function prepareCreateOptions(publicKey) {
    const options = { ...publicKey };
    if (options.challenge) options.challenge = b64urlDecode(options.challenge);
    if (options.user && options.user.id) options.user.id = b64urlDecode(options.user.id);
    if (options.excludeCredentials) {
      options.excludeCredentials = options.excludeCredentials.map((item) => ({ ...item, id: b64urlDecode(item.id) }));
    }
    return options;
  }

  function prepareGetOptions(publicKey) {
    const options = { ...publicKey };
    if (options.challenge) options.challenge = b64urlDecode(options.challenge);
    if (options.allowCredentials) {
      options.allowCredentials = options.allowCredentials.map((item) => ({ ...item, id: b64urlDecode(item.id) }));
    }
    return options;
  }

  function credentialPayload(credential, registration) {
    const response = {
      clientDataJSON: b64urlEncode(credential.response.clientDataJSON),
    };

    if (registration) {
      response.attestationObject = b64urlEncode(credential.response.attestationObject);
    } else {
      response.authenticatorData = b64urlEncode(credential.response.authenticatorData);
      response.signature = b64urlEncode(credential.response.signature);
      response.userHandle = credential.response.userHandle ? b64urlEncode(credential.response.userHandle) : null;
    }

    return {
      id: credential.id,
      rawId: b64urlEncode(credential.rawId),
      type: credential.type,
      response,
    };
  }

  function openModal(id) {
    const modal = typeof id === 'string' ? document.getElementById(id) : id;
    if (modal) modal.classList.add('on');
  }

  function closeModal(modal) {
    if (modal) modal.classList.remove('on');
  }

  function applyTheme(theme) {
    const value = ['light', 'dark', 'system'].includes(theme) ? theme : 'system';
    const dark = value === 'dark' || (value === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    localStorage.setItem('appearance', value);
    document.cookie = `appearance=${value}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    $$('[data-appearance]').forEach((button) => {
      const active = button.dataset.appearance === value;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderCodes(codes) {
    const list = $('#recovery-codes-list');
    if (!list) return;
    list.innerHTML = '';
    (codes || []).forEach((code) => {
      const li = document.createElement('li');
      li.textContent = code;
      list.appendChild(li);
    });
  }

  async function loadRecoveryCodes() {
    const button = $('[data-recovery-codes]');
    if (!button) return;
    try {
      const data = await request(button.dataset.recoveryCodes);
      renderCodes(data.codes || data);
      openModal('recovery-codes-modal');
    } catch (error) {
      toast(error.message);
    }
  }

  async function registerPasskey(button) {
    if (!window.PublicKeyCredential) {
      toast('متصفحك لا يدعم مفاتيح المرور.');
      return;
    }

    try {
      const options = await request(button.dataset.passkeyOptions, { method: 'GET' });
      const publicKey = prepareCreateOptions(options.publicKey || options);
      const credential = await navigator.credentials.create({ publicKey });
      if (!credential) throw new Error('لم يتم إنشاء مفتاح المرور.');
      await request(button.dataset.passkeyRegister, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentialPayload(credential, true)),
      });
      toast('تمت إضافة مفتاح المرور.');
      setTimeout(() => window.location.reload(), 500);
    } catch (error) {
      toast(error.message);
    }
  }

  async function usePasskey(button) {
    if (!window.PublicKeyCredential) {
      toast('متصفحك لا يدعم مفاتيح المرور.');
      return;
    }

    try {
      const options = await request(button.dataset.passkeyOptions, { method: 'GET' });
      const publicKey = prepareGetOptions(options.publicKey || options);
      const credential = await navigator.credentials.get({ publicKey });
      if (!credential) throw new Error('لم يتم التحقق من مفتاح المرور.');
      await request(button.dataset.passkeySubmit, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentialPayload(credential, false)),
      });
      window.location.assign(button.dataset.redirect || window.APP.base);
    } catch (error) {
      toast(error.message);
    }
  }

  async function enableTwoFactor(button) {
    try {
      await request(button.dataset.twoFactorEnable, { method: 'POST' });
      const qr = await request(button.dataset.qrCode, { method: 'GET' });
      const secret = await request(button.dataset.secretKey, { method: 'GET' });
      const qrImage = $('#two-factor-qr');
      const secretText = $('#two-factor-secret');
      if (qrImage) qrImage.innerHTML = qr.svg || '';
      if (secretText) secretText.textContent = secret.secret || '';
      const form = $('#two-factor-confirm-form');
      if (form) form.action = button.dataset.twoFactorConfirm;
      openModal('two-factor-setup-modal');
    } catch (error) {
      toast(error.message);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('appearance') || window.APP?.appearance || 'system';
    applyTheme(savedTheme);

    document.addEventListener('submit', (event) => {
      const form = event.target.closest('[data-ui-form]');
      if (!form) return;
      event.preventDefault();
      if (form.dataset.uiRedirect) {
        window.location.assign(form.dataset.uiRedirect);
        return;
      }
      toast(form.dataset.message || 'هذه واجهة عرض فقط، لم يتم إرسال أي بيانات.');
      form.reset();
    });

    $$('[data-password-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.passwordToggle);
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        button.textContent = show ? 'إخفاء' : 'إظهار';
      });
    });

    $$('[data-appearance]').forEach((button) => {
      button.addEventListener('click', () => applyTheme(button.dataset.appearance));
    });

    $$('[data-modal-close]').forEach((button) => {
      button.addEventListener('click', () => closeModal(button.closest('.modal')));
    });

    $$('.modal').forEach((modal) => {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal(modal);
      });
    });

    const copySecret = $('[data-copy-secret]');
    if (copySecret) {
      copySecret.addEventListener('click', async () => {
        const secret = $('#two-factor-secret');
        if (!secret) return;
        try {
          await navigator.clipboard.writeText(secret.textContent.trim());
          toast('تم نسخ المفتاح.');
        } catch (error) {
          toast('تعذر نسخ المفتاح.');
        }
      });
    }

    $$('[data-two-factor-enable]').forEach((button) => {
      button.addEventListener('click', () => enableTwoFactor(button));
    });

    $$('[data-recovery-codes]').forEach((button) => {
      button.addEventListener('click', loadRecoveryCodes);
    });

    const regenerateCodes = $('[data-regenerate-codes]');
    if (regenerateCodes) {
      regenerateCodes.addEventListener('click', async () => {
        try {
          await request(regenerateCodes.dataset.regenerateCodes, { method: 'POST' });
          await loadRecoveryCodes();
          toast('تم إنشاء رموز جديدة.');
        } catch (error) {
          toast(error.message);
        }
      });
    }

    $$('[data-passkey-register]').forEach((button) => {
      button.addEventListener('click', () => registerPasskey(button));
    });

    $$('[data-passkey]').forEach((button) => {
      button.addEventListener('click', () => usePasskey(button));
    });
  });
})();
