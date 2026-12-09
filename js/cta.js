/* ICONO STUDIO – full funnel & key-event tracking (GA4 G-WXLSVQBN3C via GTM-5LQGCHTJ) + sticky CTA bar.
   Key Events (lead intent):
   - generate_lead (booking via Setmore, phone call tel:, inquiry form submit)
   - click_book / click_call / contact_form_submit / click_directions
   Funnel & engagement events:
   - view_service, view_hub, view_price_list, view_contact, view_blog_article, view_faq, view_promo, view_not_found
   - click_service_card, click_blog_card, click_promo, click_review, click_reviews_all, faq_expand, scroll_depth, language_switch,
   - promo_popup_view, promo_popup_close (js/promo-popup.js) */
(() => {
  'use strict';

  const route = document.body.dataset.route || '';
  const lang = document.body.dataset.lang || 'cs';
  const pageType = document.body.dataset.pageType || '';
  const priceFrom = Number(document.body.dataset.priceFrom || 0) || 0;

  window.dataLayer = window.dataLayer || [];
  function sendGtag() {
    if (typeof window.gtag === 'function') window.gtag.apply(window, arguments);
    else window.dataLayer.push(arguments);
  }

  const track = (eventName, params = {}, beacon = false) => {
    const payload = { page_route: route, lang, ...params };
    if (beacon) payload.transport_type = 'beacon';
    sendGtag('event', eventName, payload);
  };

  const where = (el) => {
    if (el.dataset.cta) return el.dataset.cta;
    if (el.closest('.site-header')) return 'header';
    if (el.closest('.sticky-cta')) return 'sticky';
    if (el.closest('.final-cta')) return 'final';
    if (el.closest('#lokalita')) return 'location';
    if (el.closest('.site-footer')) return 'footer';
    if (el.closest('.post-cta')) return 'post';
    if (el.closest('.faq-body')) return 'faq';
    return 'content';
  };

  const isBookingLink = (a) => a.dataset.track === 'click_book' || /setmore\.com/i.test(a.getAttribute('href') || '');
  const isPhoneLink = (a) => a.dataset.track === 'click_call' || /^tel:/i.test(a.getAttribute('href') || '');

  /* ---------- 1. Page-context view events ---------- */
  const hubRoutes = { barber: 'barber', nails: 'nails' };
  if (hubRoutes[route]) {
    track('view_hub', { hub_type: hubRoutes[route] });
  } else if (route === 'cenik') {
    track('view_price_list');
  } else if (route === 'kontakt') {
    track('view_contact');
  } else if (route === 'faq') {
    track('view_faq');
  } else if (route === 'akce') {
    track('view_promo');
  } else if (pageType === 'service') {
    track('view_service', { service_slug: route, price_from: priceFrom });
  } else if (pageType === 'blog') {
    track('view_blog_article', {
      article_slug: document.body.dataset.articleSlug || '',
      article_category: document.body.dataset.articleCategory || '',
    });
  } else if (pageType === 'guide') {
    track('view_guide', { guide_slug: document.body.dataset.articleSlug || '' });
  } else if (pageType === '404') {
    track('view_not_found', { requested_path: location.pathname });
  }

  /* ---------- 2. Click funnel & lead Key Events ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const placement = where(a);

    // Booking click -> click_book + generate_lead
    if (isBookingLink(a)) {
      const isDirectService = /\/services\//i.test(href);
      const serviceMatch = href.match(/\/services\/([^/?#]+)/i);
      const params = {
        cta_placement: placement,
        booking_url: href,
        service_slug: pageType === 'service' ? route : (serviceMatch ? serviceMatch[1] : 'general'),
        is_direct_service: isDirectService,
        link_text: (a.textContent || '').trim().slice(0, 80),
      };
      track('click_book', params, true);
      track('generate_lead', {
        lead_type: 'booking',
        lead_channel: 'setmore',
        cta_placement: placement,
        service_slug: params.service_slug,
        booking_url: href,
        currency: 'CZK',
        value: priceFrom,
      }, true);
      track('cta_click', { cta_placement: placement, cta_channel: 'book' }, true);
      return;
    }

    // Phone click -> click_call + generate_lead
    if (isPhoneLink(a)) {
      track('click_call', { cta_placement: placement, phone_number: href.replace(/^tel:/i, '') }, true);
      track('generate_lead', {
        lead_type: 'phone',
        lead_channel: 'tel',
        cta_placement: placement,
        service_slug: pageType === 'service' ? route : 'general',
      }, true);
      track('cta_click', { cta_placement: placement, cta_channel: 'call' }, true);
      return;
    }

    // Other [data-track] elements (directions, promo, reviews, language switch)
    const tracked = a.dataset.track;
    if (tracked) {
      if (tracked.startsWith('click_lang_')) {
        track('language_switch', { target_lang: tracked.replace('click_lang_', ''), link_url: href });
      } else {
        track(tracked, { cta_placement: placement, link_url: href }, /^https?:\/\//i.test(href));
      }
      return;
    }

    // Funnel navigation clicks: service cards, duo panels, blog cards, anchor chips
    if (a.classList.contains('svc') || a.classList.contains('duo-panel')) {
      track('click_service_card', { target_url: href, cta_placement: placement });
      return;
    }
    if (a.classList.contains('post-card')) {
      track('click_blog_card', { target_url: href, cta_placement: placement });
      return;
    }
    if (a.closest('.chips')) {
      track('price_anchor_click', { target_anchor: href });
      return;
    }
    if (/^https?:\/\//i.test(href) && !href.includes(location.hostname)) {
      track('outbound_click', { link_url: href, link_text: (a.textContent || '').trim().slice(0, 80) }, true);
    }
  });

  /* ---------- 3. Contact / inquiry form submission Key Event ---------- */
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form');
    if (!form) return;
    const formId = form.id || form.getAttribute('name') || 'contact_form';
    track('contact_form_submit', { form_id: formId, form_name: form.dataset.formName || formId }, true);
    track('generate_lead', {
      lead_type: 'form',
      lead_channel: 'contact_form',
      form_id: formId,
      cta_placement: where(form),
    }, true);
  });

  /* ---------- 4. FAQ accordion engagement ---------- */
  document.addEventListener('toggle', (e) => {
    const det = e.target;
    if (!det || det.tagName !== 'DETAILS' || !det.open || !det.classList.contains('faq-item')) return;
    const q = (det.querySelector('summary span') || det.querySelector('summary') || {}).textContent || '';
    track('faq_expand', { question_text: q.trim().slice(0, 120) });
  }, true);

  /* ---------- 5. Scroll depth milestones ---------- */
  const milestones = [25, 50, 75, 90];
  const firedScroll = new Set();
  const checkScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
    for (const m of milestones) {
      if (pct >= m && !firedScroll.has(m)) {
        firedScroll.add(m);
        track('scroll_depth', { percent_scrolled: m });
      }
    }
  };
  let scrollTimer = 0;
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = window.setTimeout(() => { scrollTimer = 0; checkScroll(); }, 250);
  }, { passive: true });

  /* ---------- 6. Sticky bar visibility (phones/tablets) ---------- */
  const bar = document.querySelector('[data-sticky-cta]');
  if (bar && 'IntersectionObserver' in window) {
    const targets = [...document.querySelectorAll('a[data-track="click_book"], a[data-track="click_call"]')]
      .filter((a) => !a.closest('.site-header, .sticky-cta, .mobile-nav'));
    const visible = new Set();
    const sync = () => bar.classList.toggle('is-away', visible.size > 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      sync();
    }, { rootMargin: '-72px 0px -64px 0px', threshold: 0.6 });
    targets.forEach((a) => io.observe(a));
  }
})();
