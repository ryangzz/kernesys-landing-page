/* =========================================================
   Google Analytics 4 (G-KST4F9BKCN)
   - Solo mide en kernesys.com: los deploy previews de Netlify
     y las pruebas locales no ensucian los reportes.
   - gtag.js se descarga con la primera interacción o 5 s después del load
     (ver abajo), para no afectar la velocidad.
     Lo que ocurra antes se guarda en dataLayer y se envía después.
   - Eventos:
       generate_lead       formulario enviado con éxito (en /gracias/ y /en/thank-you/)
       whatsapp_click      clic en un enlace a WhatsApp
       phone_click         clic en un enlace tel:
       email_click         clic en un enlace mailto:
       contact_form_click  clic en un enlace al formulario (#contact-us)
   ========================================================= */

/* =========================================================
   Origen de la visita (para el formulario de contacto)
   - Guarda en localStorage ('kx_src', 90 días) de dónde llegó la persona:
     parámetros UTM, identificadores de clic de anuncios (gclid, fbclid…),
     sitio de referencia y primera página que vio.
   - Modelo "último clic no directo": una visita con UTM, clic de anuncio
     o sitio externo reemplaza lo guardado; una visita directa no lo borra.
   - Corre en todas las páginas y en cualquier dominio (no envía nada);
     main.js lo agrega al formulario solo cuando la persona lo envía.
   ========================================================= */
(function () {
  var KEY = 'kx_src';
  var MAX_AGE = 90 * 24 * 60 * 60 * 1000;
  var PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'li_fat_id'];

  function bareHost(h) { return (h || '').toLowerCase().replace(/^www\./, ''); }

  try {
    var store = window.localStorage;
    var saved = null;
    try { saved = JSON.parse(store.getItem(KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && !(Date.now() - saved.ts < MAX_AGE)) saved = null;

    var query = new URLSearchParams(window.location.search);
    var found = {};
    var hasCampaign = false;
    PARAMS.forEach(function (p) {
      var v = query.get(p);
      if (v) { found[p] = v.slice(0, 150); hasCampaign = true; }
    });

    var referrer = '';
    if (document.referrer) {
      try {
        var ref = new URL(document.referrer);
        // Solo origen y ruta: la query de otro sitio puede traer datos personales.
        if (bareHost(ref.hostname) !== bareHost(window.location.hostname)) referrer = (ref.origin + ref.pathname).slice(0, 200);
      } catch (e) { /* referrer inválido */ }
    }

    if (hasCampaign || referrer || !saved) {
      var record = found;
      record.ts = Date.now();
      record.landing_page = window.location.pathname;
      if (referrer) record.referrer = referrer;
      store.setItem(KEY, JSON.stringify(record));
    }
  } catch (e) { /* localStorage bloqueado: el formulario se envía sin origen */ }
})();

(function () {
  var ID = 'G-KST4F9BKCN';
  var host = window.location.hostname;
  if (host !== 'kernesys.com' && host !== 'www.kernesys.com') return;

  var dataLayer = window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);

  /* ===== Formulario enviado: main.js deja una marca antes de ir a la página de gracias ===== */
  var lead = null;
  try {
    lead = window.sessionStorage.getItem('kx_lead');
    if (lead !== null) {
      window.sessionStorage.removeItem('kx_lead');
      gtag('event', 'generate_lead', { form_name: 'contacto', service: lead || '(sin especificar)' });
    }
  } catch (e) { /* sessionStorage bloqueado: no se mide el envío */ }

  /* ===== Clics en los medios de contacto ===== */
  function eventFor(href) {
    if (/^tel:/i.test(href)) return 'phone_click';
    if (/^mailto:/i.test(href)) return 'email_click';
    if (/(^https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp_click';
    if (/#contact-us$/.test(href)) return 'contact_form_click';
    return null;
  }

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var name = eventFor(link.getAttribute('href'));
    if (name) gtag('event', name, { link_text: (link.textContent || link.getAttribute('aria-label') || '').trim().slice(0, 100) });
  }, true);

  /* ===== Carga diferida de gtag.js =====
     Se descarga con la primera interacción (scroll, toque, tecla o mouse) o 5 s después
     del load, lo que ocurra primero, para que no compita con el arranque de la página.
     Si hay un envío del formulario pendiente de medir, se carga en cuanto termina el load. */
  var loaded = false;
  var TRIGGERS = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'mousemove'];
  function loadGtag() {
    if (loaded) return;
    loaded = true;
    TRIGGERS.forEach(function (t) { window.removeEventListener(t, loadSoon, true); });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function loadSoon() {
    if (window.requestIdleCallback) window.requestIdleCallback(loadGtag, { timeout: 2000 });
    else window.setTimeout(loadGtag, 1);
  }
  function afterLoad() {
    if (lead !== null) return loadSoon();
    TRIGGERS.forEach(function (t) { window.addEventListener(t, loadSoon, { capture: true, passive: true, once: true }); });
    window.setTimeout(loadSoon, 5000);
  }
  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad);
})();
