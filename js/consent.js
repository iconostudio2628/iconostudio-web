/* ICONO STUDIO – Google Consent Mode v2 + cookie preferences banner (no framework).
   Default state is denied in <head> before gtm.js loads; user preferences persist in localStorage. */
(() => {
  'use strict';

  const KEY = 'icono_consent_v1';
  const banner = document.querySelector('[data-consent-banner]');
  if (!banner) return;

  const panel = banner.querySelector('[data-consent-panel]');
  const btnToggle = banner.querySelector('[data-consent-toggle]');
  const btnAccept = banner.querySelector('[data-consent-accept]');
  const btnReject = banner.querySelector('[data-consent-reject]');
  const btnSave = banner.querySelector('[data-consent-save]');
  const chkAnalytics = banner.querySelector('[data-consent-analytics]');
  const chkMarketing = banner.querySelector('[data-consent-marketing]');

  function sendGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') window.gtag.apply(window, arguments);
    else window.dataLayer.push(arguments);
  }

  const read = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && typeof obj === 'object' ? obj : null;
    } catch {
      return null;
    }
  };

  const applyConsent = (analytics, marketing, fireEvent = false) => {
    const a = analytics ? 'granted' : 'denied';
    const m = marketing ? 'granted' : 'denied';
    sendGtag('consent', 'update', {
      analytics_storage: a,
      ad_storage: m,
      ad_user_data: m,
      ad_personalization: m,
    });
    if (fireEvent) {
      sendGtag('event', 'consent_update', {
        analytics_consent: a,
        marketing_consent: m,
        page_route: document.body.dataset.route || '',
        lang: document.body.dataset.lang || 'cs',
      });
    }
  };

  const save = (analytics, marketing) => {
    const state = { v: 1, analytics: Boolean(analytics), marketing: Boolean(marketing), updatedAt: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    applyConsent(state.analytics, state.marketing, true);
    hideBanner();
  };

  const syncInputs = (state) => {
    if (chkAnalytics) chkAnalytics.checked = state ? Boolean(state.analytics) : true;
    if (chkMarketing) chkMarketing.checked = state ? Boolean(state.marketing) : false;
  };

  const showBanner = (openPanel = false) => {
    syncInputs(read());
    if (panel) panel.hidden = !openPanel;
    if (btnToggle) btnToggle.setAttribute('aria-expanded', String(openPanel));
    banner.hidden = false;
    document.documentElement.classList.add('has-consent-banner');
  };

  const hideBanner = () => {
    banner.hidden = true;
    if (panel) panel.hidden = true;
    if (btnToggle) btnToggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('has-consent-banner');
  };

  if (btnToggle && panel) {
    btnToggle.addEventListener('click', () => {
      const next = panel.hidden;
      panel.hidden = !next;
      btnToggle.setAttribute('aria-expanded', String(next));
    });
  }
  if (btnAccept) btnAccept.addEventListener('click', () => save(true, true));
  if (btnReject) btnReject.addEventListener('click', () => save(false, false));
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      save(chkAnalytics ? chkAnalytics.checked : false, chkMarketing ? chkMarketing.checked : false);
    });
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-consent-open]');
    if (!opener) return;
    e.preventDefault();
    showBanner(true);
    const focusTarget = banner.querySelector('button');
    if (focusTarget) focusTarget.focus();
  });

  const existing = read();
  if (!existing) showBanner(false);
})();
