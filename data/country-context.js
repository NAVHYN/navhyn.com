(function () {
  var COUNTRY_HOME = {
    ca: '../canada-home/CanadaHome.html',
    'ca-fr': '../canada-home/CanadaHomeFr.html',
    fr: '../france-home/FranceHome.html',
    'fr-en': '../france-home/FranceHomeEn.html',
    ch: '../switzerland-home/SwitzerlandHome.html',
    'ch-en': '../switzerland-home/SwitzerlandHomeEn.html',
    us: '../usa-home/UsaHome.html'
  };

  var COUNTRY_EOR = {
    ca: '../service-eor/ServiceEor.html',
    fr: '../france-service-eor/FranceServiceEor.html',
    ch: '../switzerland-service-eor/SwitzerlandServiceEor.html',
    us: '../us-service-eor/UsServiceEor.html'
  };

  var COUNTRY_DIGITAL_HUB = {
    ca: '../digital-canada/DigitalCanada.html',
    fr: '../digital-france/DigitalFrance.html',
    ch: '../digital-switzerland/DigitalSwitzerland.html',
    us: '../digital-usa/DigitalUsa.html'
  };

  var DIGITAL_SERVICE_MAP = {
    ca: {
      'digital-service-software/DigitalServiceSoftware.html': 'digital-ca-software/DigitalCaSoftware.html',
      'digital-service-mobile/DigitalServiceMobile.html': 'digital-ca-mobile/DigitalCaMobile.html',
      'digital-service-web-ux/DigitalServiceWebUx.html': 'digital-ca-web-ux/DigitalCaWebUx.html',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo.html': 'digital-ca-marketing-seo/DigitalCaMarketingSeo.html',
      'digital-service-api-integration/DigitalServiceApiIntegration.html': 'digital-ca-api-integration/DigitalCaApiIntegration.html',
      'digital-service-it-consulting/DigitalServiceItConsulting.html': 'digital-ca-it-consulting/DigitalCaItConsulting.html'
    },
    fr: {
      'digital-service-software/DigitalServiceSoftware.html': 'digital-fr-software/DigitalFrSoftware.html',
      'digital-service-mobile/DigitalServiceMobile.html': 'digital-fr-mobile/DigitalFrMobile.html',
      'digital-service-web-ux/DigitalServiceWebUx.html': 'digital-fr-web-ux/DigitalFrWebUx.html',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo.html': 'digital-fr-marketing-seo/DigitalFrMarketingSeo.html',
      'digital-service-api-integration/DigitalServiceApiIntegration.html': 'digital-fr-api-integration/DigitalFrApiIntegration.html',
      'digital-service-it-consulting/DigitalServiceItConsulting.html': 'digital-fr-it-consulting/DigitalFrItConsulting.html'
    },
    ch: {
      'digital-service-software/DigitalServiceSoftware.html': 'digital-ch-software/DigitalChSoftware.html',
      'digital-service-mobile/DigitalServiceMobile.html': 'digital-ch-mobile/DigitalChMobile.html',
      'digital-service-web-ux/DigitalServiceWebUx.html': 'digital-ch-web-ux/DigitalChWebUx.html',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo.html': 'digital-ch-marketing-seo/DigitalChMarketingSeo.html',
      'digital-service-api-integration/DigitalServiceApiIntegration.html': 'digital-ch-api-integration/DigitalChApiIntegration.html',
      'digital-service-it-consulting/DigitalServiceItConsulting.html': 'digital-ch-it-consulting/DigitalChItConsulting.html'
    },
    us: {
      'digital-service-software/DigitalServiceSoftware.html': 'digital-us-software/DigitalUsSoftware.html',
      'digital-service-mobile/DigitalServiceMobile.html': 'digital-us-mobile/DigitalUsMobile.html',
      'digital-service-web-ux/DigitalServiceWebUx.html': 'digital-us-web-ux/DigitalUsWebUx.html',
      'digital-service-marketing-seo/DigitalServiceMarketingSeo.html': 'digital-us-marketing-seo/DigitalUsMarketingSeo.html',
      'digital-service-api-integration/DigitalServiceApiIntegration.html': 'digital-us-api-integration/DigitalUsApiIntegration.html',
      'digital-service-it-consulting/DigitalServiceItConsulting.html': 'digital-us-it-consulting/DigitalUsItConsulting.html'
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
      if (href === '../canada-home/CanadaHome.html') {
        a.setAttribute('href', targetHome);
      } else if (href === '../canada-home/CanadaHome.html#services') {
        a.setAttribute('href', targetDigitalHub);
      } else if (href === '../service-eor/ServiceEor.html') {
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
