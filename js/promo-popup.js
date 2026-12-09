/* ICONO STUDIO – year-end promotion popup (native <dialog>, no framework).
   Shown at most once per browser session, a few seconds after load, never on top of the cookie banner,
   never once the promotion is over. Closes with ×, Esc or a click on the backdrop. */
(() => {
  'use strict';

  const dlg = document.querySelector('[data-promo-popup]');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  if (document.documentElement.classList.contains('promo-over')) return;

  const KEY = 'icono_promo_popup_v1';
  try { if (sessionStorage.getItem(KEY)) return; } catch {}

  const route = document.body.dataset.route || '';
  const lang = document.body.dataset.lang || 'cs';
  window.dataLayer = window.dataLayer || [];
  const track = (name) => {
    const payload = { page_route: route, lang };
    if (typeof window.gtag === 'function') window.gtag('event', name, payload);
    else window.dataLayer.push(['event', name, payload]);
  };

  const DELAY = 7000;
  const banner = document.querySelector('[data-consent-banner]');

  const open = () => {
    if (dlg.open) return;
    if (document.querySelector('dialog[open]')) { setTimeout(open, 5000); return; } // e.g. gallery lightbox
    try { sessionStorage.setItem(KEY, '1'); } catch {}
    dlg.showModal();
    track('promo_popup_view');
  };

  // Wait for the cookie banner to be answered first, so two prompts never stack.
  const whenBannerClosed = (cb) => {
    if (!banner || banner.hidden) { cb(); return; }
    const mo = new MutationObserver(() => {
      if (banner.hidden) { mo.disconnect(); setTimeout(cb, 1500); }
    });
    mo.observe(banner, { attributes: true, attributeFilter: ['hidden'] });
  };

  setTimeout(() => whenBannerClosed(open), DELAY);

  const copyBtn = dlg.querySelector('[data-promo-copy]');
  const codeEl = dlg.querySelector('[data-promo-code]');
  if (copyBtn && codeEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(codeEl.textContent.trim()); } catch { return; }
      copyBtn.textContent = copyBtn.dataset.labelCopied;
      track('promo_code_copy');
      setTimeout(() => { copyBtn.textContent = copyBtn.dataset.labelCopy; }, 2200);
    });
  }

  dlg.addEventListener('click', (e) => {
    if (e.target.closest('[data-promo-popup-close]')) { dlg.close(); return; }
    if (e.target === dlg) dlg.close(); // backdrop
  });
  dlg.addEventListener('close', () => track('promo_popup_close'));
})();
