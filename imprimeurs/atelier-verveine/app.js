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

  /* ---------- Data: Rituels & Plantes ---------- */
  const RITUALS = [
    // Coupes & Soins
    {
      id: 'coupe-signature',
      category: 'coupes',
      categoryLabel: 'Coupes & Soins',
      name: 'Coupe Signature & Soin Argile Blanche',
      duration: '1h00',
      price: 64,
      plants: 'Argile blanche du Velay, hydrolat de verveine citronnée bio, huile de noisette',
      desc: 'Diagnostic morphologique, bain détoxifiant à l’argile douce, massage crânien relaxant, coupe sur cheveux secs ou mouillés et coiffage naturel.'
    },
    {
      id: 'coupe-boucles',
      category: 'coupes',
      categoryLabel: 'Coupes & Soins',
      name: 'Coupe Cheveux Bouclés à Sec & Bain Hydratant',
      duration: '1h15',
      price: 74,
      plants: 'Aloe vera bio, poudre de guimauve, gel de graines de lin pressé',
      desc: 'Sculpture boucle par boucle à sec pour respecter le ressort naturel, suivie d’un soin gainant végétal et séchage diffuseur doux.'
    },
    {
      id: 'soin-botanique',
      category: 'coupes',
      categoryLabel: 'Coupes & Soins',
      name: 'Soin Cataplasme Brillance au Henné Neutre',
      duration: '1h00',
      price: 58,
      plants: 'Henné neutre (Cassia), poudre d’amla, camomille matricaire',
      desc: 'Enveloppement fortifiant non colorant qui gaine la fibre, referme les écailles et redonne souplesse aux cheveux fins ou sensibilisés.'
    },
    {
      id: 'coupe-homme-botanique',
      category: 'coupes',
      categoryLabel: 'Coupes & Soins',
      name: 'Coupe Courte & Friction Tonique au Romarin',
      duration: '45 min',
      price: 44,
      plants: 'Hydrolat de romarin du Lauragais, argile verte douce, menthe poivrée',
      desc: 'Coupe aux ciseaux et finitions naturelles, shampoing apaisant et massage du cuir chevelu stimulant.'
    },

    // Coloration 100 % Végétale
    {
      id: 'colo-1-temps',
      category: 'coloration',
      categoryLabel: 'Coloration 100 % Végétale',
      name: 'Coloration 100 % Végétale — 1 Application',
      duration: '1h45',
      price: 98,
      plants: 'Camomille romaine, curcuma, henné neutre & cuivré bio, brou de noix',
      desc: 'Idéale pour raviver une teinte, illuminer des reflets dorés ou cuivrés et couvrir jusqu’à 40 % de cheveux blancs en transparence.'
    },
    {
      id: 'colo-2-temps',
      category: 'coloration',
      categoryLabel: 'Coloration 100 % Végétale',
      name: 'Coloration Végétale Couverture Intense — 2 Temps',
      duration: '2h30',
      price: 132,
      plants: 'Henné du Rajasthan, indigo pur, katam, garance et poudre d’hibiscus',
      desc: 'Double cataplasme sur mesure permettant une couverture harmonieuse et durable des cheveux blancs vers les châtains et bruns profonds.'
    },
    {
      id: 'balayage-argile',
      category: 'coloration',
      categoryLabel: 'Coloration 100 % Végétale',
      name: 'Éclaircissement Doux à l’Argile & Patine Plantes',
      duration: '2h15',
      price: 128,
      plants: 'Argile blanche minérale sans ammoniaque, camomille, huile de jojoba',
      desc: 'Voiles lumineux effet retour de vacances réalisés à l’air libre, suivis d’une patine botanique pour préserver la douceur de la fibre.'
    },
    {
      id: 'transition-detox',
      category: 'coloration',
      categoryLabel: 'Coloration 100 % Végétale',
      name: 'Rituel Transition Végétale (Masque Détox + Diagnostic)',
      duration: '1h15',
      price: 68,
      plants: 'Argile blanche du Velay, charbon de bambou, hydrolat de lavande fine',
      desc: 'Étape préparatoire douce recommandée avant une première coloration végétale pour libérer le cheveu des silicones et résidus chimiques.'
    },

    // Head Spa Japonais
    {
      id: 'headspa-essentiel',
      category: 'headspa',
      categoryLabel: 'Head Spa Japonais',
      name: 'Head Spa Japonais — Parenthèse Apaisante',
      duration: '1h00',
      price: 89,
      plants: 'Huile de camélia, argile blanche, hydrolat de verveine & fleur d’oranger',
      desc: 'Analyse du cuir chevelu au microscope, brossage manuel, gommage doux, massage crânien profond, arche d’eau tiède et brume vapeur.'
    },
    {
      id: 'headspa-signature',
      category: 'headspa',
      categoryLabel: 'Head Spa Japonais',
      name: 'Grand Rituel Head Spa Verveine & Nuque',
      duration: '1h30',
      price: 124,
      plants: 'Verveine du Lauragais, camomille romaine, henné neutre, huile de sésame bio',
      desc: 'Soin complet du cuir chevelu et des longueurs en alcôve calme : diagnostic micro-caméra, cataplasme botanique, drainage cervical et séchage naturel.'
    },
    {
      id: 'headspa-coupe',
      category: 'headspa',
      categoryLabel: 'Head Spa Japonais',
      name: 'Head Spa Essentiel + Coupe Signature',
      duration: '1h45',
      price: 138,
      plants: 'Argile blanche, romarin officinal, huile de jojoba pressée à froid',
      desc: 'L’alliance de notre rituel d’eau japonais et d’une coupe personnalisée pour ressortir détendue et coiffée.'
    },

    // Forfaits Mariée
    {
      id: 'mariee-boheme',
      category: 'mariee',
      categoryLabel: 'Forfaits Mariée',
      name: 'Forfait Mariée Naturelle (Essai 1h30 + Jour J)',
      duration: '3h00 (en 2 RDV)',
      price: 210,
      plants: 'Brume coiffante à l’aloe vera, cire végétale d’abeille & karité bio',
      desc: 'Un premier rendez-vous d’essai au calme pour définir votre attache ou chignon souple, puis la mise en beauté le matin du mariage.'
    },
    {
      id: 'mariee-eclat',
      category: 'mariee',
      categoryLabel: 'Forfaits Mariée',
      name: 'Forfait Mariée & Préparation Botanique',
      duration: '4h15 (en 3 RDV)',
      price: 275,
      plants: 'Henné neutre brillance, argile blanche, hydrolat de rose de Damas',
      desc: 'Inclut un Head Spa préparatoire 10 jours avant le mariage pour la brillance des longueurs, l’essai coiffure et la coiffure du Jour J.'
    }
  ];

  const STYLISTS = {
    camille: {
      name: 'Camille',
      slotsByWeekday: {
        2: ['09h30', '11h00', '14h00', '16h30'],
        3: ['10h00', '13h30', '15h30', '17h00'],
        4: ['09h30', '11h30', '15h00', '18h00'],
        5: ['09h30', '11h00', '14h30', '16h30'],
        6: ['09h00', '11h00', '14h00']
      }
    },
    ines: {
      name: 'Inès',
      slotsByWeekday: {
        2: ['10h00', '11h30', '14h30', '16h00'],
        3: ['09h30', '11h00', '14h00', '16h30'],
        4: ['10h30', '14h00', '16h30', '18h15'],
        5: ['09h30', '13h30', '15h30', '17h00'],
        6: ['09h30', '11h30', '14h30', '15h45']
      }
    },
    any: {
      name: 'Sans préférence (Camille ou Inès)'
    }
  };

  /* ---------- State ---------- */
  const state = {
    activeCategory: 'coupes',
    ritualId: 'coupe-signature',
    stylistId: 'camille',
    selectedDayIndex: 0,
    selectedSlot: '',
    openDays: []
  };

  function getRitual(id) {
    return RITUALS.find(function (r) { return r.id === id; }) || RITUALS[0];
  }

  /* ---------- Render Filterable Rituals Menu ---------- */
  function renderRituals(category) {
    state.activeCategory = category;
    const list = document.getElementById('rituals-list');
    if (!list) return;

    const items = RITUALS.filter(function (r) { return r.category === category; });
    list.innerHTML = '';

    items.forEach(function (ritual) {
      const row = document.createElement('article');
      row.className = 'ritual-row';

      const main = document.createElement('div');
      main.className = 'ritual-main';
      main.innerHTML =
        '<h3>' + ritual.name + '</h3>' +
        '<p class="ritual-desc">' + ritual.desc + '</p>' +
        '<p class="ritual-plants"><span>Plantes &amp; actifs</span>' + ritual.plants + '</p>';

      const aside = document.createElement('div');
      aside.className = 'ritual-aside';

      const pricing = document.createElement('div');
      pricing.className = 'ritual-pricing';
      pricing.innerHTML =
        '<span class="ritual-price">' + ritual.price + ' €</span>' +
        '<span class="ritual-duration">' + ritual.duration + '</span>';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ritual-choose-btn';
      btn.textContent = 'Choisir ce rituel';
      btn.addEventListener('click', function () {
        selectRitualForBooking(ritual.id, true);
      });

      aside.appendChild(pricing);
      aside.appendChild(btn);

      row.appendChild(main);
      row.appendChild(aside);
      list.appendChild(row);
    });
  }

  function initRitualTabs() {
    const tabs = document.querySelectorAll('.ritual-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const cat = tab.getAttribute('data-category');
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderRituals(cat);
      });
    });
    renderRituals(state.activeCategory);
  }

  /* ---------- Build Open Days (Tue–Sat) ---------- */
  function buildOpenDays() {
    const dowShort = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'];
    const dowFull = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

    const days = [];
    const d = new Date();
    d.setDate(d.getDate() + 1);

    while (days.length < 5) {
      const dow = d.getDay();
      if (dow >= 2 && dow <= 6) { // Tuesday to Saturday
        days.push({
          weekday: dow,
          shortDow: dowShort[dow],
          shortDate: d.getDate() + ' ' + months[d.getMonth()],
          fullLabel: dowFull[dow] + ' ' + d.getDate() + ' ' + months[d.getMonth()]
        });
      }
      d.setDate(d.getDate() + 1);
    }
    state.openDays = days;
  }

  function getSlotsForDayAndStylist(weekday, stylistId) {
    if (stylistId === 'camille') {
      return STYLISTS.camille.slotsByWeekday[weekday] || [];
    }
    if (stylistId === 'ines') {
      return STYLISTS.ines.slotsByWeekday[weekday] || [];
    }
    // Merge unique sorted slots from both stylists
    const combined = (STYLISTS.camille.slotsByWeekday[weekday] || [])
      .concat(STYLISTS.ines.slotsByWeekday[weekday] || []);
    const unique = Array.from(new Set(combined));
    unique.sort();
    return unique;
  }

  /* ---------- Render Booking Controls ---------- */
  function populateRitualSelect() {
    const select = document.getElementById('booking-ritual-select');
    if (!select) return;

    select.innerHTML = '';
    const groups = [
      { key: 'coupes', label: 'Coupes & Soins' },
      { key: 'coloration', label: 'Coloration 100 % Végétale' },
      { key: 'headspa', label: 'Head Spa Japonais' },
      { key: 'mariee', label: 'Forfaits Mariée' }
    ];

    groups.forEach(function (g) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = g.label;
      RITUALS.filter(function (r) { return r.category === g.key; }).forEach(function (r) {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name + ' (' + r.duration + ' · ' + r.price + ' €)';
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    });

    select.value = state.ritualId;
    select.addEventListener('change', function () {
      selectRitualForBooking(select.value, false);
    });
  }

  function selectRitualForBooking(ritualId, shouldScroll) {
    const ritual = getRitual(ritualId);
    state.ritualId = ritual.id;

    const select = document.getElementById('booking-ritual-select');
    if (select) select.value = ritual.id;

    // Suggest specialist gently if headspa selected and user hasn't picked Inès yet
    if (ritual.category === 'headspa' && state.stylistId === 'camille') {
      setStylist('ines');
    }

    // Ensure summary live view is visible if user picks another ritual after confirming
    const liveView = document.getElementById('summary-live');
    const confView = document.getElementById('summary-confirmed');
    if (liveView && confView && !confView.hidden) {
      confView.hidden = true;
      liveView.hidden = false;
    }

    updateBookingSummary();

    if (shouldScroll) {
      const target = document.getElementById('reservation');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function setStylist(stylistId) {
    if (!STYLISTS[stylistId]) return;
    state.stylistId = stylistId;

    document.querySelectorAll('.stylist-card').forEach(function (btn) {
      const active = btn.getAttribute('data-stylist') === stylistId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    renderSlots();
    updateBookingSummary();
  }

  function renderDayPicker() {
    const container = document.getElementById('day-picker');
    if (!container) return;

    container.innerHTML = '';
    state.openDays.forEach(function (dayObj, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-pill' + (idx === state.selectedDayIndex ? ' is-active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(idx === state.selectedDayIndex));
      btn.innerHTML =
        '<span class="day-pill-dow">' + dayObj.shortDow + '</span>' +
        '<span class="day-pill-date">' + dayObj.shortDate + '</span>';

      btn.addEventListener('click', function () {
        state.selectedDayIndex = idx;
        renderDayPicker();
        renderSlots();
        updateBookingSummary();
      });

      container.appendChild(btn);
    });
  }

  function renderSlots() {
    const container = document.getElementById('slot-picker');
    if (!container) return;

    const currentDay = state.openDays[state.selectedDayIndex];
    if (!currentDay) return;

    const slots = getSlotsForDayAndStylist(currentDay.weekday, state.stylistId);
    if (slots.indexOf(state.selectedSlot) === -1) {
      state.selectedSlot = slots[0] || '';
    }

    container.innerHTML = '';
    if (slots.length === 0) {
      container.innerHTML = '<p class="slot-empty">Aucun créneau disponible ce jour pour cette praticienne.</p>';
      return;
    }

    slots.forEach(function (slot) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (slot === state.selectedSlot ? ' is-active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(slot === state.selectedSlot));
      btn.textContent = slot;

      btn.addEventListener('click', function () {
        state.selectedSlot = slot;
        renderSlots();
        updateBookingSummary();
      });

      container.appendChild(btn);
    });
  }

  function updateBookingSummary() {
    const ritual = getRitual(state.ritualId);
    const dayObj = state.openDays[state.selectedDayIndex];

    const metaEl = document.getElementById('selected-ritual-meta');
    if (metaEl) {
      metaEl.textContent = 'Durée : ' + ritual.duration + ' · Plantes : ' + ritual.plants;
    }

    const nameEl = document.getElementById('sum-ritual-name');
    const plantsEl = document.getElementById('sum-plants');
    const durationEl = document.getElementById('sum-duration');
    const stylistEl = document.getElementById('sum-stylist');
    const whenEl = document.getElementById('sum-when');
    const priceEl = document.getElementById('sum-price');

    if (nameEl) nameEl.textContent = ritual.name;
    if (plantsEl) plantsEl.textContent = 'Plantes : ' + ritual.plants;
    if (durationEl) durationEl.textContent = ritual.duration;
    if (stylistEl) stylistEl.textContent = STYLISTS[state.stylistId].name;
    if (whenEl) {
      whenEl.textContent = dayObj && state.selectedSlot
        ? dayObj.fullLabel + ' à ' + state.selectedSlot
        : 'Sélectionnez un créneau';
    }
    if (priceEl) priceEl.textContent = ritual.price + ' €';
  }

  function initBookingInteractions() {
    document.querySelectorAll('.stylist-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setStylist(btn.getAttribute('data-stylist'));
      });
    });

    const form = document.getElementById('verveine-booking-form');
    const errorEl = document.getElementById('booking-error');
    const liveView = document.getElementById('summary-live');
    const confView = document.getElementById('summary-confirmed');
    const anotherBtn = document.getElementById('book-another-btn');

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }

        const guestName = (document.getElementById('guest-name').value || '').trim();
        const guestPhone = (document.getElementById('guest-phone').value || '').trim();
        const guestEmail = (document.getElementById('guest-email').value || '').trim();

        if (!state.selectedSlot) {
          if (errorEl) {
            errorEl.textContent = 'Merci de sélectionner un créneau horaire disponible.';
            errorEl.hidden = false;
          }
          return;
        }

        if (guestName.length < 2) {
          if (errorEl) {
            errorEl.textContent = 'Merci d’indiquer votre prénom et votre nom.';
            errorEl.hidden = false;
          }
          return;
        }

        if (guestPhone.replace(/\D/g, '').length < 8) {
          if (errorEl) {
            errorEl.textContent = 'Merci de renseigner un numéro de téléphone mobile valide.';
            errorEl.hidden = false;
          }
          return;
        }

        if (!guestEmail.includes('@') || !guestEmail.includes('.')) {
          if (errorEl) {
            errorEl.textContent = 'Merci de renseigner une adresse email valide.';
            errorEl.hidden = false;
          }
          return;
        }

        const ritual = getRitual(state.ritualId);
        const dayObj = state.openDays[state.selectedDayIndex];
        const refCode = 'VERV-31-' + String(Math.floor(1000 + Math.random() * 9000));
        const assignedStylist = state.stylistId === 'any'
          ? (ritual.category === 'headspa' ? 'Inès (attribuée)' : 'Camille (attribuée)')
          : STYLISTS[state.stylistId].name;

        document.getElementById('conf-code').textContent = refCode;
        document.getElementById('conf-ritual').textContent = ritual.name;
        document.getElementById('conf-stylist').textContent = assignedStylist;
        document.getElementById('conf-when').textContent = dayObj.fullLabel + ' à ' + state.selectedSlot;
        document.getElementById('conf-price').textContent = ritual.duration + ' · ' + ritual.price + ' €';
        document.getElementById('conf-guest').textContent = guestName + ' (' + guestPhone + ')';

        if (liveView) liveView.hidden = true;
        if (confView) confView.hidden = false;
        if (confView) confView.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    if (anotherBtn) {
      anotherBtn.addEventListener('click', function () {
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
    initRitualTabs();
    buildOpenDays();
    populateRitualSelect();
    renderDayPicker();
    renderSlots();
    updateBookingSummary();
    initBookingInteractions();
  });
})();
