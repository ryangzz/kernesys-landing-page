/* =========================================================
   Google Analytics 4 (G-KST4F9BKCN)
   - Solo mide en kernesys.com: los deploy previews de Netlify
     y las pruebas locales no ensucian los reportes.
   - gtag.js se descarga cuando la página ya terminó de cargar
     (en un momento libre), para no afectar la velocidad.
     Lo que ocurra antes se guarda en dataLayer y se envía después.
   - Eventos:
       generate_lead       formulario enviado con éxito (en /gracias/ y /en/thank-you/)
       whatsapp_click      clic en un enlace a WhatsApp
       phone_click         clic en un enlace tel:
       email_click         clic en un enlace mailto:
       contact_form_click  clic en un enlace al formulario (#contact-us)
   ========================================================= */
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
  try {
    var lead = window.sessionStorage.getItem('kx_lead');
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

  /* ===== Carga diferida de gtag.js ===== */
  function loadGtag() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function whenIdle() {
    if (window.requestIdleCallback) window.requestIdleCallback(loadGtag, { timeout: 3000 });
    else window.setTimeout(loadGtag, 1);
  }
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle);
})();
