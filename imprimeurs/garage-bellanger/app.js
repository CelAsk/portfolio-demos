(function () {
  'use strict';

  /* ---------- Floating Hub Return Button (?from=hub) ---------- */
  function initHubReturnButton() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('from') === 'hub') {
      const link = document.createElement('a');
      link.href = '../../index.html?niche=imprimeurs';
      link.className = 'hub-back-btn';
      link.textContent = '← Retour au portfolio';
      link.setAttribute('aria-label', 'Retourner au portfolio de démonstration');
      document.body.appendChild(link);
    }
  }

  /* ---------- Service Catalogue & Transparent Estimation Rules ---------- */
  const SERVICES = {
    revision: {
      id: 'revision',
      shortLabel: 'Révision constructeur',
      subLabel: 'dès 149 € TTC',
      title: 'Révision & Entretien Constructeur',
      duration: 'Demi-journée (3h)',
      priceByPowertrain: {
        thermique: '149 € – 245 € TTC',
        hybride: '169 € – 265 € TTC',
        electrique: '129 € – 175 € TTC'
      },
      includes: [
        'Huile homologuée constructeur & filtre à huile d’origine (ou contrôle circuit HV sur électrique)',
        '42 points de contrôle sécurité, niveaux et freinage',
        'Diagnostic électronique multimarque & remise à zéro indicateur',
        'Tampon carnet d’entretien : garantie constructeur 100 % préservée'
      ]
    },
    carrosserie: {
      id: 'carrosserie',
      shortLabel: 'Carrosserie & Peinture',
      subLabel: 'dès 220 € TTC / sinistre',
      title: 'Carrosserie & Peinture Cabine',
      duration: '1 à 3 jours ouvrés selon dégâts',
      priceByPowertrain: {
        thermique: '220 € – 480 € / élément (ou 0 € d’avance sinistre)',
        hybride: '220 € – 480 € / élément (mise en sécurité HV incluse)',
        electrique: '220 € – 480 € / élément (mise en sécurité HV incluse)'
      },
      includes: [
        'Chiffrage précis photo ou passage expert assurance à l’atelier',
        'Débosselage, préparation et peinture teinte constructeur par spectrophotomètre',
        'Gestion directe assurance (cession de créance — Loi Hamon)',
        'Garantie peinture et travaux de carrosserie 5 ans'
      ]
    },
    parebrise: {
      id: 'parebrise',
      shortLabel: 'Pare-brise & ADAS',
      subLabel: '0 € avance bris de glace',
      title: 'Pare-brise & Calibrage Caméra ADAS',
      duration: 'Demi-journée (séchage inclus)',
      priceByPowertrain: {
        thermique: '0 € d’avance de frais (hors franchise éventuelle)',
        hybride: '0 € d’avance de frais (hors franchise éventuelle)',
        electrique: '0 € d’avance de frais (hors franchise éventuelle)'
      },
      includes: [
        'Vitrage norme européenne Saint-Gobain / Pilkington identique à l’origine',
        'Calibrage statique ou dynamique des caméras ADAS avec rapport imprimé',
        'Déclaration directe auprès de votre compagnie d’assurance',
        'Aspiration complète de l’habitacle avant restitution'
      ]
    },
    electrique: {
      id: 'electrique',
      shortLabel: 'Entretien Hybride / Élec.',
      subLabel: 'dès 129 € TTC',
      title: 'Entretien Véhicule Hybride & Électrique',
      duration: '2h30 à 3h30',
      priceByPowertrain: {
        thermique: '149 € – 210 € TTC (forfait hybride léger)',
        hybride: '159 € – 240 € TTC',
        electrique: '129 € – 175 € TTC'
      },
      includes: [
        'Intervention par technicien habilité haute tension B2VL / BCL',
        'Rapport d’état de santé batterie (SOH) et contrôle câbles de charge',
        'Contrôle freinage régénératif, liquide de frein et filtre habitacle charbon actif',
        'Vérification trains roulants et usure pneumatiques spécifiques VE'
      ]
    },
    controle: {
      id: 'controle',
      shortLabel: 'Pré-contrôle & CT',
      subLabel: 'dès 89 € TTC',
      title: 'Pré-contrôle & Passage Contrôle Technique',
      duration: 'Demi-journée',
      priceByPowertrain: {
        thermique: '89 € – 115 € TTC (passage CT inclus)',
        hybride: '89 € – 115 € TTC (passage CT inclus)',
        electrique: '89 € – 109 € TTC (passage CT inclus)'
      },
      includes: [
        'Vérification préalable des points soumis à contre-visite',
        'Réglage optique des feux et contrôle pollution / éclairage',
        'Acheminement et passage par nos soins au centre partenaire de Saint-Avertin',
        'Devis immédiat uniquement si une pièce de sécurité doit être changée'
      ]
    },
    freinage: {
      id: 'freinage',
      shortLabel: 'Freinage, Pneus & Géométrie',
      subLabel: 'dès 115 € TTC',
      title: 'Freinage, Pneumatiques & Parallélisme Laser',
      duration: '1h30 à 2h30',
      priceByPowertrain: {
        thermique: '115 € – 290 € TTC selon essieu',
        hybride: '125 € – 310 € TTC selon essieu',
        electrique: '125 € – 310 € TTC selon essieu'
      },
      includes: [
        'Plaquettes et disques de frein qualité première monte (ATE, Bosch, Brembo)',
        'Contrôle du liquide de frein et purge si nécessaire',
        'Montage, équilibrage et contrôle géométrie sur banc laser',
        'Essai routier de validation avant remise des clés'
      ]
    }
  };

  const POWERTRAIN_LABELS = {
    thermique: 'Essence / Diesel',
    hybride: 'Hybride / Rechargeable',
    electrique: '100 % Électrique'
  };

  /* ---------- State ---------- */
  const state = {
    serviceId: 'revision',
    powertrain: 'thermique',
    courtesyCar: 'oui'
  };

  /* ---------- Render Service Chips ---------- */
  function renderServiceChips() {
    const container = document.getElementById('service-chips');
    if (!container) return;

    container.innerHTML = '';
    Object.keys(SERVICES).forEach(function (key) {
      const s = SERVICES[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'service-chip' + (state.serviceId === s.id ? ' is-active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(state.serviceId === s.id));
      btn.dataset.service = s.id;
      btn.innerHTML = '<strong>' + s.shortLabel + '</strong><span>' + s.subLabel + '</span>';

      btn.addEventListener('click', function () {
        selectService(s.id, false);
      });
      container.appendChild(btn);
    });
  }

  function selectService(serviceId, shouldScroll) {
    if (!SERVICES[serviceId]) return;
    state.serviceId = serviceId;

    // If user clicks hybrid/electric service, align powertrain thoughtfully if still thermal
    const powertrainSelect = document.getElementById('powertrain-select');
    if (serviceId === 'electrique' && state.powertrain === 'thermique' && powertrainSelect) {
      state.powertrain = 'hybride';
      powertrainSelect.value = 'hybride';
    }

    // Make sure live view is visible if previously confirmed
    const liveView = document.getElementById('estimate-live-view');
    const confView = document.getElementById('estimate-confirmed-view');
    if (liveView && confView && !confView.hidden) {
      confView.hidden = true;
      liveView.hidden = false;
    }

    renderServiceChips();
    updateEstimatePanel();

    if (shouldScroll) {
      const target = document.getElementById('rdv-atelier');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function updateEstimatePanel() {
    const service = SERVICES[state.serviceId];
    if (!service) return;

    const titleEl = document.getElementById('est-title');
    const priceEl = document.getElementById('est-price');
    const durationEl = document.getElementById('est-duration');
    const courtesyEl = document.getElementById('est-courtesy');
    const powertrainEl = document.getElementById('est-powertrain');
    const includesList = document.getElementById('est-includes-list');

    if (titleEl) titleEl.textContent = service.title;
    if (priceEl) priceEl.textContent = service.priceByPowertrain[state.powertrain] || service.priceByPowertrain.thermique;
    if (durationEl) durationEl.textContent = service.duration;
    if (courtesyEl) {
      courtesyEl.textContent = state.courtesyCar === 'oui'
        ? 'Inclus gratuitement (citadine réservée)'
        : 'Non demandé';
    }
    if (powertrainEl) powertrainEl.textContent = POWERTRAIN_LABELS[state.powertrain] || 'Essence / Diesel';

    if (includesList) {
      includesList.innerHTML = '';
      service.includes.forEach(function (line) {
        const li = document.createElement('li');
        li.textContent = line;
        includesList.appendChild(li);
      });
    }
  }

  /* ---------- Populate Upcoming Open Weekdays ---------- */
  function populateWorkshopDates() {
    const dateSelect = document.getElementById('rdv-date');
    if (!dateSelect) return;

    const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const monthNames = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

    dateSelect.innerHTML = '';
    const candidate = new Date();
    candidate.setDate(candidate.getDate() + 1);

    let added = 0;
    while (added < 10) {
      const dow = candidate.getDay();
      if (dow >= 1 && dow <= 5) { // Monday to Friday
        const label = dayNames[dow] + ' ' + candidate.getDate() + ' ' + monthNames[candidate.getMonth()];
        const opt = document.createElement('option');
        opt.value = label;
        opt.textContent = label;
        dateSelect.appendChild(opt);
        added += 1;
      }
      candidate.setDate(candidate.getDate() + 1);
    }
  }

  /* ---------- Form & Controls Wiring ---------- */
  function initControls() {
    // Service card buttons above
    document.querySelectorAll('.service-select-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const serviceId = btn.getAttribute('data-service');
        selectService(serviceId, true);
      });
    });

    // Powertrain select
    const powertrainSelect = document.getElementById('powertrain-select');
    if (powertrainSelect) {
      powertrainSelect.addEventListener('change', function () {
        state.powertrain = powertrainSelect.value;
        updateEstimatePanel();
      });
    }

    // Courtesy car toggle
    const toggleBtns = document.querySelectorAll('.toggle-option[data-courtesy]');
    toggleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.courtesyCar = btn.getAttribute('data-courtesy');
        toggleBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateEstimatePanel();
      });
    });

    // Form submit
    const form = document.getElementById('atelier-form');
    const errorEl = document.getElementById('booking-error');
    const liveView = document.getElementById('estimate-live-view');
    const confView = document.getElementById('estimate-confirmed-view');
    const resetBtn = document.getElementById('reset-booking-btn');

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }

        const vehicle = (document.getElementById('vehicle-input').value || '').trim();
        const clientName = (document.getElementById('client-name').value || '').trim();
        const clientPhone = (document.getElementById('client-phone').value || '').trim();
        const rdvDate = document.getElementById('rdv-date').value;
        const rdvSlot = document.getElementById('rdv-slot').value;

        if (vehicle.length < 3) {
          if (errorEl) {
            errorEl.textContent = 'Merci d’indiquer votre immatriculation (ex. GH-418-KT) ou le modèle de votre véhicule.';
            errorEl.hidden = false;
          }
          return;
        }

        if (clientName.length < 2) {
          if (errorEl) {
            errorEl.textContent = 'Merci de renseigner votre nom et prénom.';
            errorEl.hidden = false;
          }
          return;
        }

        if (clientPhone.replace(/\D/g, '').length < 8) {
          if (errorEl) {
            errorEl.textContent = 'Merci de renseigner un numéro de téléphone valide pour la confirmation SMS.';
            errorEl.hidden = false;
          }
          return;
        }

        const service = SERVICES[state.serviceId];
        const ref = 'BEL-37-' + String(Math.floor(1000 + Math.random() * 9000));

        document.getElementById('conf-ref').textContent = ref;
        document.getElementById('conf-service').textContent = service.title;
        document.getElementById('conf-vehicle').textContent = vehicle + ' (' + POWERTRAIN_LABELS[state.powertrain] + ')';
        document.getElementById('conf-when').textContent = rdvDate + ' · ' + rdvSlot;
        document.getElementById('conf-courtesy').textContent = state.courtesyCar === 'oui'
          ? 'Oui — véhicule de courtoisie gratuit réservé'
          : 'Non demandé';
        document.getElementById('conf-price').textContent = service.priceByPowertrain[state.powertrain];
        document.getElementById('conf-client').textContent = clientName + ' · ' + clientPhone;

        if (liveView) liveView.hidden = true;
        if (confView) confView.hidden = false;
        if (confView) confView.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (confView) confView.hidden = true;
        if (liveView) liveView.hidden = false;
      });
    }
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initHubReturnButton();
    initMobileNav();
    renderServiceChips();
    populateWorkshopDates();
    updateEstimatePanel();
    initControls();
  });
})();
