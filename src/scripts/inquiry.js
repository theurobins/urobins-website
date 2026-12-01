// The /contact/ inquiry form. "Send inquiry" posts the form to Web3Forms (an email relay that delivers
// it to our inbox) with fetch, so the page never reloads, and shows the result inline. hCaptcha guards
// it; its script loads only once the visitor starts on the form, so no third-party script runs at
// page load. "Send via WhatsApp" and "Open in email" draft the same brief in the visitor's own app
// and need no captcha. Without a Web3Forms key (PUBLIC_WEB3FORMS_KEY) "Send inquiry" opens the email
// draft instead. A brief handed over by the estimator (sessionStorage 'urobins_brief') is filled in.
import { track } from './analytics.js';

const CAPTCHA_SRC = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=urobinsCaptchaReady&recaptchacompat=off';

export function initInquiry(form) {
  const { endpoint, wa, email } = form.dataset;
  const key = form.querySelector('[name="access_key"]')?.value || '';
  const status = form.querySelector('.inquiry__status');
  const sendBtn = form.querySelector('[data-send]');
  const box = form.querySelector('.inquiry__captcha');
  const done = document.getElementById('inquiry-done');
  let widget = null, captchaLoading = false, sending = false;

  const say = (msg, kind = '') => {
    status.textContent = msg;
    status.dataset.kind = kind;
  };
  const v = (k) => String(new FormData(form).get(k) || '').trim();
  const brief = () => {
    const who = v('company') ? `${v('name')} from ${v('company')}` : v('name');
    return [
      `Hi Urobins, I'm ${who || 'getting in touch'}. I'd like help with: ${v('project_type') || 'a project'}.`,
      v('message'),
      [v('timeline') && `Timeline: ${v('timeline')}`, v('budget') && `Budget: ${v('budget')}`, v('email') && `Email: ${v('email')}`].filter(Boolean).join('\n'),
    ].filter(Boolean).join('\n\n');
  };
  const subject = () => `Project inquiry: ${v('project_type') || 'new project'}${v('company') ? ` (${v('company')})` : ''}`;

  // ---- hCaptcha, loaded on first use ----
  const loadCaptcha = () => {
    if (!box || !key || captchaLoading) return;
    captchaLoading = true;
    window.urobinsCaptchaReady = () => {
      widget = window.hcaptcha.render(box, { sitekey: box.dataset.sitekey, theme: 'dark' });
      box.classList.add('is-ready');
    };
    const s = document.createElement('script');
    s.src = CAPTCHA_SRC;
    s.async = true;
    s.onerror = () => { captchaLoading = false; say('The spam check could not load. You can still send your brief on WhatsApp or by email below.', 'error'); };
    document.head.appendChild(s);
  };
  form.addEventListener('focusin', loadCaptcha, { once: true });
  form.addEventListener('pointerdown', loadCaptcha, { once: true });

  // ---- a brief handed over by the estimator ----
  try {
    const handed = JSON.parse(sessionStorage.getItem('urobins_brief') || 'null');
    if (handed) {
      sessionStorage.removeItem('urobins_brief');
      const set = (name, value) => {
        const el = form.elements.namedItem(name);
        if (!el || !value) return;
        if (el.tagName === 'SELECT') { if ([...el.options].some((o) => o.value === value)) el.value = value; } else el.value = value;
      };
      set('project_type', handed.type);
      set('name', handed.name);
      set('company', handed.company);
      set('timeline', handed.timeline);
      set('budget', handed.budget);
      set('message', handed.brief);
      say('Your estimate is in the brief below. Add your details and send it.', 'info');
    }
  } catch (e) { /* storage blocked: nothing to fill */ }

  // ---- send it ----
  const draft = (via) => {
    if (!v('message')) { form.elements.namedItem('message').focus(); say('Add a few lines about your project first.', 'error'); return; }
    track('contact_form_submit', { method: via });
    const url = via === 'email'
      ? `mailto:${email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(brief())}`
      : `${wa}?text=${encodeURIComponent(brief())}`;
    if (via === 'email') window.location.href = url;
    else window.open(url, '_blank', 'noopener');
  };
  form.querySelectorAll('[data-via]').forEach((b) => b.addEventListener('click', () => draft(b.dataset.via)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!form.reportValidity()) return;
    if (!key || !endpoint) { draft('email'); return; }
    const token = widget !== null && window.hcaptcha ? window.hcaptcha.getResponse(widget) : '';
    if (!token) {
      loadCaptcha();
      say('Please tick the “I am human” check above the buttons, then press Send again.', 'error');
      box?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    sending = true;
    sendBtn.disabled = true;
    say('Sending…');
    const data = Object.fromEntries(new FormData(form));
    data['h-captcha-response'] = token;
    // the redirect only serves a no-script post; a fetch wants JSON back
    delete data.redirect;
    data.subject = subject();
    data.replyto = data.email;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error((json.body && json.body.message) || json.message || `HTTP ${res.status}`);
      track('contact_form_submit', { method: 'form' });
      form.reset();
      say('');
      form.hidden = true;
      if (done) {
        done.hidden = false;
        done.focus();
      }
    } catch (err) {
      say('Sorry, that did not go through. Please try again, or send the same brief on WhatsApp or by email with the buttons below.', 'error');
    } finally {
      sending = false;
      sendBtn.disabled = false;
      if (widget !== null && window.hcaptcha) window.hcaptcha.reset(widget);
    }
  });

  // "Send another" on the thank-you panel
  done?.querySelector('[data-again]')?.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    form.querySelector('input:not([type="hidden"])')?.focus();
  });
}
