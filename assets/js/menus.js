
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  function loadAnalyticsTools() {
    if (window.__optionalAnalyticsLoaded) return;
    window.__optionalAnalyticsLoaded = true;

    // Google Analytics 4
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', 'G-ST41F5JCFV');

    const ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-ST41F5JCFV';
    document.head.appendChild(ga);

    // Inspectlet session recording
    window.__insp = window.__insp || [];
    window.__insp.push(['wid', 1323336460]);
    const loadInspectlet = function() {
      if (typeof window.__inspld !== 'undefined') return;
      window.__inspld = 1;
      const insp = document.createElement('script');
      insp.type = 'text/javascript';
      insp.async = true;
      insp.id = 'inspsync';
      insp.src = (document.location.protocol === 'https:' ? 'https' : 'http') +
        '://cdn.inspectlet.com/inspectlet.js?wid=1323336460&r=' +
        Math.floor(new Date().getTime() / 3600000);
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(insp, firstScript);
    };
    setTimeout(loadInspectlet, 0);
  }

  const banner = document.querySelector('.cookie-banner');
  const savedChoice = localStorage.getItem('cookie-choice');

  if (savedChoice === 'accepted') {
    loadAnalyticsTools();
  } else if (banner && !savedChoice) {
    banner.style.display = 'block';
  }

  document.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const choice = button.dataset.cookieChoice;
      localStorage.setItem('cookie-choice', choice);
      if (banner) banner.style.display = 'none';
      if (choice === 'accepted') loadAnalyticsTools();
    });
  });
});
