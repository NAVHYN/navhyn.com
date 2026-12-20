(function () {
  var COUNTRY_HOME = {
    ca: '/canada-home/CanadaHome',
    'ca-fr': '/canada-home/CanadaHomeFr',
    fr: '/france-home/FranceHome',
    'fr-en': '/france-home/FranceHomeEn',
    ch: '/switzerland-home/SwitzerlandHome',
    'ch-en': '/switzerland-home/SwitzerlandHomeEn',
    us: '/usa-home/UsaHome'
  };

  var COUNTRY_EOR = {
    ca: '/service-eor/ServiceEor',
    fr: '/france-service-eor/FranceServiceEor',
    ch: '/switzerland-service-eor/SwitzerlandServiceEor',
    us: '/us-service-eor/UsServiceEor'
  };

  var COUNTRY_DIGITAL_HUB = {
    ca: '/digital-canada/DigitalCanada',
    fr: '/digital-france/DigitalFrance',
    ch: '/digital-switzerland/DigitalSwitzerland',
    us: '/digital-usa/DigitalUsa'
  };

  var DIGITAL_SERVICE_MAP = {
    ca: {
      'digital-service-software/DigitalServiceSoftware': 'digital-ca-software/DigitalCaSoftware',
      'digital-service-mobile/DigitalServiceMobile': 'digital-ca-mobile/DigitalCaMobile',
      'digital-service-web-ux/DigitalServiceWebUx': 'digital-ca-web-ux/DigitalCaWebUx',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo': 'digital-ca-marketing-seo/DigitalCaMarketingSeo',
      'digital-service-api-integration/DigitalServiceApiIntegration': 'digital-ca-api-integration/DigitalCaApiIntegration',
      'digital-service-it-consulting/DigitalServiceItConsulting': 'digital-ca-it-consulting/DigitalCaItConsulting'
    },
    fr: {
      'digital-service-software/DigitalServiceSoftware': 'digital-fr-software/DigitalFrSoftware',
      'digital-service-mobile/DigitalServiceMobile': 'digital-fr-mobile/DigitalFrMobile',
      'digital-service-web-ux/DigitalServiceWebUx': 'digital-fr-web-ux/DigitalFrWebUx',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo': 'digital-fr-marketing-seo/DigitalFrMarketingSeo',
      'digital-service-api-integration/DigitalServiceApiIntegration': 'digital-fr-api-integration/DigitalFrApiIntegration',
      'digital-service-it-consulting/DigitalServiceItConsulting': 'digital-fr-it-consulting/DigitalFrItConsulting'
    },
    ch: {
      'digital-service-software/DigitalServiceSoftware': 'digital-ch-software/DigitalChSoftware',
      'digital-service-mobile/DigitalServiceMobile': 'digital-ch-mobile/DigitalChMobile',
      'digital-service-web-ux/DigitalServiceWebUx': 'digital-ch-web-ux/DigitalChWebUx',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo': 'digital-ch-marketing-seo/DigitalChMarketingSeo',
      'digital-service-api-integration/DigitalServiceApiIntegration': 'digital-ch-api-integration/DigitalChApiIntegration',
      'digital-service-it-consulting/DigitalServiceItConsulting': 'digital-ch-it-consulting/DigitalChItConsulting'
    },
    us: {
      'digital-service-software/DigitalServiceSoftware': 'digital-us-software/DigitalUsSoftware',
      'digital-service-mobile/DigitalServiceMobile': 'digital-us-mobile/DigitalUsMobile',
      'digital-service-web-ux/DigitalServiceWebUx': 'digital-us-web-ux/DigitalUsWebUx',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo': 'digital-us-marketing-seo/DigitalUsMarketingSeo',
      'digital-service-api-integration/DigitalServiceApiIntegration': 'digital-us-api-integration/DigitalUsApiIntegration',
      'digital-service-it-consulting/DigitalServiceItConsulting': 'digital-us-it-consulting/DigitalUsItConsulting'
    }
  };

  function detectCountryFromPath() {
    var p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('canada-home') !== -1 || p.indexOf('/service-') !== -1 || p.indexOf('digital-canada') !== -1 || p.indexOf('digital-ca-') !== -1) return 'ca';
    if (p.indexOf('france-home') !== -1 || p.indexOf('france-service-') !== -1 || p.indexOf('digital-france') !== -1 || p.indexOf('digital-fr-') !== -1) return 'fr';
    if (p.indexOf('switzerland-home') !== -1 || p.indexOf('switzerland-service-') !== -1 || p.indexOf('ch-service-') !== -1 || p.indexOf('digital-switzerland') !== -1 || p.indexOf('digital-ch-') !== -1) return 'ch';
    if (p.indexOf('usa-home') !== -1 || p.indexOf('us-service-') !== -1 || p.indexOf('digital-usa') !== -1 || p.indexOf('digital-us-') !== -1) return 'us';
    return null;
  }

  var pageCountry = detectCountryFromPath();
  if (pageCountry) {
    try { localStorage.setItem('navhyn_country', pageCountry); } catch (e) {}
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var qCountry = (params.get('country') || '').toLowerCase();
  var qService = (params.get('service') || '').toLowerCase();
  if (!qCountry && /^digital-(ca|fr|ch|us)$/.test(qService)) {
    qCountry = qService.split('-')[1];
  }

  var activeCountry = null;
  if (qCountry === 'ca' || qCountry === 'fr' || qCountry === 'ch' || qCountry === 'us') {
    activeCountry = qCountry;
    try { localStorage.setItem('navhyn_country', activeCountry); } catch (e) {}
  } else {
    try { activeCountry = localStorage.getItem('navhyn_country'); } catch (e) {}
  }

  if (!activeCountry || !COUNTRY_HOME[activeCountry]) {
    var lang = (navigator.language || '').toLowerCase();
    if (lang.indexOf('fr-fr') === 0 || lang === 'fr') activeCountry = 'fr';
    else if (lang.indexOf('ch') !== -1) activeCountry = 'ch';
    else if (lang === 'en-us') activeCountry = 'us';
    else activeCountry = 'ca';
  }

  var targetHome = COUNTRY_HOME[activeCountry];
  var targetEor = COUNTRY_EOR[activeCountry];
  var targetDigitalHub = COUNTRY_DIGITAL_HUB[activeCountry];
  var dMap = DIGITAL_SERVICE_MAP[activeCountry] || {};

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (a.closest('nav[aria-label="Country selector"], nav[aria-label="Country hubs"], nav[aria-label="Hubs pays Digital"], nav[aria-label="Country service equivalents"], nav[aria-label="Équivalents par pays"]')) {
        return;
      }
      var txt = (a.textContent || '').trim();
      if (a.closest('footer') && (txt === 'Canada' || txt === 'France' || txt === 'Switzerland' || txt === 'Suisse' || txt === 'USA')) {
        return;
      }
      if (href === '../canada-home/CanadaHome') {
        a.setAttribute('href', targetHome);
      } else if (href === '../canada-home/CanadaHome#services') {
        a.setAttribute('href', targetDigitalHub);
      } else if (href === '../service-eor/ServiceEor') {
        a.setAttribute('href', targetEor);
      } else {
        Object.keys(dMap).forEach(function (gen) {
          if (href.indexOf(gen) !== -1) {
            a.setAttribute('href', href.replace(gen, dMap[gen]));
          }
        });
      }
    });

    var countrySel = document.getElementById('contact-country');
    if (countrySel && !params.get('country')) {
      countrySel.value = activeCountry;
    }
    var serviceSel = document.getElementById('contact-service');
    if (serviceSel && /^digital-(ca|fr|ch|us)$/.test(qService)) {
      serviceSel.value = 'digital-software';
    }
    var savedLang = null;
    try { savedLang = localStorage.getItem('navhyn_lang'); } catch (e) {}
    if (savedLang === 'en' || savedLang === 'fr') {
      if (!params.get('lang') && typeof window.setLang === 'function') {
        window.setLang(savedLang);
      }
    } else if ((activeCountry === 'fr' || activeCountry === 'ch') && !params.get('lang') && typeof window.setLang === 'function') {
      window.setLang('fr');
    }
  });
})();
