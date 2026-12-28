/* ==========================================================================
   DOMAINE DES CYPRÈS — Spaces Explorer, 2027-2028 Calendar, Estimator & Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Hub Back Link Visibility ---------- */
  const params = new URLSearchParams(window.location.search);
  const hubLink = document.getElementById('hub-back-link');
  if (hubLink && params.get('from') === 'hub') {
    hubLink.hidden = false;
  }

  /* ---------- 2. Header Scroll State & Mobile Drawer ---------- */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  /* ---------- 3. Interactive Estate Spaces Explorer ---------- */
  const SPACES = {
    orangerie: {
      name: "L'Orangerie",
      desc: "Baignée de lumière par ses sept grandes baies cintrées en acier noir, l'Orangerie conjugue volume cathédrale et acoustique maîtrisée. Elle accueille aussi bien vos dîners assis que la soirée dansante ou un repli élégant en cas de mistral.",
      photo: '../../assets/img/n5_domaine_cypres_hero.jpg',
      alt: "L'Orangerie du Domaine des Cyprès ouverte sur le parc",
      caption: "Verrière fer forgé & pierres des Baux — Ouverture complète sur les jardins",
      seated: '220 pers.',
      cocktail: '300 pers.',
      area: '320 m²',
      acoustic: "Isolation phonique intégrée, soirée DJ/Live autorisée jusqu'à 04h00 (98 dB intérieur).",
      lighting: "Variateurs LED chauds 2700 K, points d'accroche florale au faîtage, climatisation réversible discrète.",
      logistics: "Office traiteur attenant 65 m² avec chambres froides, accès plain-pied PMR et parking 120 véhicules."
    },
    cour: {
      name: 'La Cour des Cyprès',
      desc: "Bordée par la façade XVIIIe de la Bastide et protégée des vents dominants par une haie de cyprès centenaires, la Cour offre un théâtre minéral exceptionnel pour les grands dîners aux chandelles sous le ciel provençal.",
      photo: '../../assets/img/gal_domaine_nuit.jpg',
      alt: 'Dîner de réception en plein air dans La Cour des Cyprès à la nuit tombée',
      caption: "Cour pavée calcaire et guirlandes chaudes — Capacité grands dîners étoilés",
      seated: '280 pers.',
      cocktail: '340 pers.',
      area: '650 m²',
      acoustic: "Quartet acoustique, cocktail et discours sonorisés en extérieur jusqu'à 00h00 (bascule fluide dans l'Orangerie).",
      lighting: "Ciel de guirlandes basse tension 2400 K, mise en lumière des façades et oliviers anciens.",
      logistics: "Desserte directe depuis l'office traiteur, alimentation électrique triphasée 32 A dédiée aux orchestres."
    },
    bastide: {
      name: 'La Bastide · 18 Suites',
      desc: "Entièrement restaurée dans le respect des matériaux d'origine (tomettes anciennes, chaux brossée, linge en lin lavé), la Bastide réunit 18 suites climatisées pour loger jusqu'à 42 proches autour de la piscine chauffée.",
      photo: '../../assets/img/gal_domaine_vignes.jpg',
      alt: 'Vue panoramique sur les vignes et les Alpilles depuis La Bastide',
      caption: "18 suites climatisées avec vue vignes — Piscine chauffée 20 × 6 m privatisée",
      seated: '42 couchages',
      cocktail: '120 pers. piscine',
      area: '980 m²',
      acoustic: "Ailes nuits préservées du volume musical de l'Orangerie pour le confort des familles et enfants.",
      lighting: "Salons de préparation orientés plein sud pour la photographie, éclairage subaquatique du bassin le soir.",
      logistics: "Suite des Mariés de 75 m² avec terrasse privée, espace brunch piscine et bagagerie dès le vendredi 14h."
    }
  };

  const spaceTabs = document.querySelectorAll('.space-tab');
  const spacePanel = document.getElementById('space-panel');
  const spaceImg = document.getElementById('space-img');
  const spacePhotoCaption = document.getElementById('space-photo-caption');
  const spaceAreaPill = document.getElementById('space-area-pill');
  const spaceName = document.getElementById('space-name');
  const spaceDesc = document.getElementById('space-desc');
  const spaceSeated = document.getElementById('space-seated');
  const spaceCocktail = document.getElementById('space-cocktail');
  const spaceArea = document.getElementById('space-area');
  const specAcoustic = document.getElementById('spec-acoustic');
  const specLighting = document.getElementById('spec-lighting');
  const specLogistics = document.getElementById('spec-logistics');

  function renderSpace(key) {
    const data = SPACES[key];
    if (!data || !spacePanel) return;

    spacePanel.classList.add('is-switching');
    window.setTimeout(() => {
      if (spaceImg) {
        spaceImg.src = data.photo;
        spaceImg.alt = data.alt;
      }
      if (spacePhotoCaption) spacePhotoCaption.textContent = data.caption;
      if (spaceAreaPill) spaceAreaPill.textContent = data.area;
      if (spaceName) spaceName.textContent = data.name;
      if (spaceDesc) spaceDesc.textContent = data.desc;
      if (spaceSeated) spaceSeated.textContent = data.seated;
      if (spaceCocktail) spaceCocktail.textContent = data.cocktail;
      if (spaceArea) spaceArea.textContent = data.area;
      if (specAcoustic) specAcoustic.textContent = data.acoustic;
      if (specLighting) specLighting.textContent = data.lighting;
      if (specLogistics) specLogistics.textContent = data.logistics;
      spacePanel.classList.remove('is-switching');
    }, 100);
  }

  spaceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.space;
      spaceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderSpace(key);
    });
  });

  /* ---------- 4. Interactive 2027-2028 Weekend Availability Calendar ---------- */
  const MONTHS = ['Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre'];

  // Authentic Friday-Sunday weekends for May-Oct 2027 & 2028
  const CALENDAR_DATA = {
    2027: [
      {
        month: 'Mai', season: 'basse', seasonLabel: 'Moyenne Saison',
        weekends: [
          { id: '2027-05-07', label: 'Ven. 7 — Dim. 9 Mai 2027', status: 'booked' },
          { id: '2027-05-14', label: 'Ven. 14 — Dim. 16 Mai 2027', status: 'available' },
          { id: '2027-05-21', label: 'Ven. 21 — Dim. 23 Mai 2027', status: 'option' },
          { id: '2027-05-28', label: 'Ven. 28 — Dim. 30 Mai 2027', status: 'available' }
        ]
      },
      {
        month: 'Juin', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2027-06-04', label: 'Ven. 4 — Dim. 6 Juin 2027', status: 'booked' },
          { id: '2027-06-11', label: 'Ven. 11 — Dim. 13 Juin 2027', status: 'booked' },
          { id: '2027-06-18', label: 'Ven. 18 — Dim. 20 Juin 2027', status: 'option' },
          { id: '2027-06-25', label: 'Ven. 25 — Dim. 27 Juin 2027', status: 'available' }
        ]
      },
      {
        month: 'Juillet', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2027-07-02', label: 'Ven. 2 — Dim. 4 Juillet 2027', status: 'booked' },
          { id: '2027-07-09', label: 'Ven. 9 — Dim. 11 Juillet 2027', status: 'available' },
          { id: '2027-07-16', label: 'Ven. 16 — Dim. 18 Juillet 2027', status: 'booked' },
          { id: '2027-07-23', label: 'Ven. 23 — Dim. 25 Juillet 2027', status: 'option' },
          { id: '2027-07-30', label: 'Ven. 30 Juil. — Dim. 1 Août 2027', status: 'available' }
        ]
      },
      {
        month: 'Août', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2027-08-06', label: 'Ven. 6 — Dim. 8 Août 2027', status: 'booked' },
          { id: '2027-08-13', label: 'Ven. 13 — Dim. 15 Août 2027', status: 'available' },
          { id: '2027-08-20', label: 'Ven. 20 — Dim. 22 Août 2027', status: 'option' },
          { id: '2027-08-27', label: 'Ven. 27 — Dim. 29 Août 2027', status: 'available' }
        ]
      },
      {
        month: 'Septembre', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2027-09-03', label: 'Ven. 3 — Dim. 5 Sept. 2027', status: 'booked' },
          { id: '2027-09-10', label: 'Ven. 10 — Dim. 12 Sept. 2027', status: 'booked' },
          { id: '2027-09-17', label: 'Ven. 17 — Dim. 19 Sept. 2027', status: 'available' },
          { id: '2027-09-24', label: 'Ven. 24 — Dim. 26 Sept. 2027', status: 'option' }
        ]
      },
      {
        month: 'Octobre', season: 'basse', seasonLabel: 'Moyenne Saison',
        weekends: [
          { id: '2027-10-01', label: 'Ven. 1 — Dim. 3 Oct. 2027', status: 'available' },
          { id: '2027-10-08', label: 'Ven. 8 — Dim. 10 Oct. 2027', status: 'available' },
          { id: '2027-10-15', label: 'Ven. 15 — Dim. 17 Oct. 2027', status: 'option' },
          { id: '2027-10-22', label: 'Ven. 22 — Dim. 24 Oct. 2027', status: 'available' }
        ]
      }
    ],
    2028: [
      {
        month: 'Mai', season: 'basse', seasonLabel: 'Moyenne Saison',
        weekends: [
          { id: '2028-05-05', label: 'Ven. 5 — Dim. 7 Mai 2028', status: 'available' },
          { id: '2028-05-12', label: 'Ven. 12 — Dim. 14 Mai 2028', status: 'option' },
          { id: '2028-05-19', label: 'Ven. 19 — Dim. 21 Mai 2028', status: 'available' },
          { id: '2028-05-26', label: 'Ven. 26 — Dim. 28 Mai 2028', status: 'available' }
        ]
      },
      {
        month: 'Juin', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2028-06-02', label: 'Ven. 2 — Dim. 4 Juin 2028', status: 'booked' },
          { id: '2028-06-09', label: 'Ven. 9 — Dim. 11 Juin 2028', status: 'available' },
          { id: '2028-06-16', label: 'Ven. 16 — Dim. 18 Juin 2028', status: 'available' },
          { id: '2028-06-23', label: 'Ven. 23 — Dim. 25 Juin 2028', status: 'option' },
          { id: '2028-06-30', label: 'Ven. 30 Juin — Dim. 2 Juil. 2028', status: 'available' }
        ]
      },
      {
        month: 'Juillet', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2028-07-07', label: 'Ven. 7 — Dim. 9 Juillet 2028', status: 'available' },
          { id: '2028-07-14', label: 'Ven. 14 — Dim. 16 Juillet 2028', status: 'option' },
          { id: '2028-07-21', label: 'Ven. 21 — Dim. 23 Juillet 2028', status: 'available' },
          { id: '2028-07-28', label: 'Ven. 28 — Dim. 30 Juillet 2028', status: 'available' }
        ]
      },
      {
        month: 'Août', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2028-08-04', label: 'Ven. 4 — Dim. 6 Août 2028', status: 'available' },
          { id: '2028-08-11', label: 'Ven. 11 — Dim. 13 Août 2028', status: 'available' },
          { id: '2028-08-18', label: 'Ven. 18 — Dim. 20 Août 2028', status: 'booked' },
          { id: '2028-08-25', label: 'Ven. 25 — Dim. 27 Août 2028', status: 'available' }
        ]
      },
      {
        month: 'Septembre', season: 'haute', seasonLabel: 'Haute Saison',
        weekends: [
          { id: '2028-09-01', label: 'Ven. 1 — Dim. 3 Sept. 2028', status: 'booked' },
          { id: '2028-09-08', label: 'Ven. 8 — Dim. 10 Sept. 2028', status: 'option' },
          { id: '2028-09-15', label: 'Ven. 15 — Dim. 17 Sept. 2028', status: 'available' },
          { id: '2028-09-22', label: 'Ven. 22 — Dim. 24 Sept. 2028', status: 'available' },
          { id: '2028-09-29', label: 'Ven. 29 Sept. — Dim. 1 Oct. 2028', status: 'available' }
        ]
      },
      {
        month: 'Octobre', season: 'basse', seasonLabel: 'Moyenne Saison',
        weekends: [
          { id: '2028-10-06', label: 'Ven. 6 — Dim. 8 Oct. 2028', status: 'available' },
          { id: '2028-10-13', label: 'Ven. 13 — Dim. 15 Oct. 2028', status: 'available' },
          { id: '2028-10-20', label: 'Ven. 20 — Dim. 22 Oct. 2028', status: 'available' },
          { id: '2028-10-27', label: 'Ven. 27 — Dim. 29 Oct. 2028', status: 'available' }
        ]
      }
    ]
  };

  let activeYear = 2027;
  let activeMonthIndex = 0; // 0 = Mai ... 5 = Octobre
  let selectedWeekend = null; // { id, label, season, seasonLabel }

  const yearBtns = document.querySelectorAll('.year-btn');
  const monthPills = document.querySelectorAll('.month-pill');
  const monthPrev = document.getElementById('month-prev');
  const monthNext = document.getElementById('month-next');
  const calMonthTitle = document.getElementById('cal-month-title');
  const calSeasonBadge = document.getElementById('cal-season-badge');
  const weekendsGrid = document.getElementById('weekends-grid');
  const selectedWeekendBar = document.getElementById('selected-weekend-bar');
  const swbLabel = document.getElementById('swb-label');

  // Form & estimator synced elements
  const estWeekendDisplay = document.getElementById('est-weekend-display');
  const visitWeekendInput = document.getElementById('v-weekend');

  function statusMeta(status) {
    if (status === 'available') return { cls: 'avail', dot: 'dot-avail', text: 'Disponible' };
    if (status === 'option') return { cls: 'opt', dot: 'dot-opt', text: 'Option posée' };
    return { cls: 'booked', dot: 'dot-booked', text: 'Réservé' };
  }

  function renderCalendar() {
    const monthObj = CALENDAR_DATA[activeYear][activeMonthIndex];
    if (!monthObj || !weekendsGrid) return;

    if (calMonthTitle) calMonthTitle.textContent = `${monthObj.month} ${activeYear}`;
    if (calSeasonBadge) calSeasonBadge.textContent = monthObj.seasonLabel;

    yearBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.year) === activeYear));
    monthPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.month) === activeMonthIndex));

    if (monthPrev) monthPrev.disabled = activeYear === 2027 && activeMonthIndex === 0;
    if (monthNext) monthNext.disabled = activeYear === 2028 && activeMonthIndex === MONTHS.length - 1;

    weekendsGrid.innerHTML = monthObj.weekends
      .map((wk) => {
        const meta = statusMeta(wk.status);
        const isSel = selectedWeekend && selectedWeekend.id === wk.id;
        const cardCls = [
          'weekend-card',
          wk.status === 'available' ? 'is-available' : '',
          wk.status === 'option' ? 'is-option' : '',
          wk.status === 'booked' ? 'is-booked' : '',
          isSel ? 'is-selected' : ''
        ]
          .filter(Boolean)
          .join(' ');

        const actionHint =
          wk.status === 'available'
            ? isSel
              ? 'Sélectionné'
              : 'Sélectionner'
            : wk.status === 'option'
              ? 'Liste d’attente'
              : 'Complet';

        return `
          <button type="button" class="${cardCls}" data-wk-id="${wk.id}" ${wk.status !== 'available' ? 'disabled' : ''}>
            <span class="wk-status ${meta.cls}">
              <i class="dot ${meta.dot}"></i>${meta.text}
            </span>
            <span class="wk-dates num">${wk.label}</span>
            <span class="wk-meta">
              <span>${monthObj.seasonLabel}</span>
              <span class="wk-cta-hint">${actionHint}</span>
            </span>
          </button>`;
      })
      .join('');

    weekendsGrid.querySelectorAll('.weekend-card.is-available').forEach((card) => {
      card.addEventListener('click', () => {
        const wkId = card.dataset.wkId;
        const wk = monthObj.weekends.find((w) => w.id === wkId);
        if (!wk) return;
        selectWeekend({
          id: wk.id,
          label: wk.label,
          season: monthObj.season,
          seasonLabel: monthObj.seasonLabel
        });
      });
    });
  }

  function selectWeekend(wkObj) {
    selectedWeekend = wkObj;

    // 1. Update calendar ribbon
    if (selectedWeekendBar && swbLabel) {
      selectedWeekendBar.hidden = false;
      swbLabel.textContent = `${wkObj.label} (${wkObj.seasonLabel})`;
    }

    // 2. Pre-fill Estimator (season + weekend display)
    activeSeason = wkObj.season;
    syncSegmentButtons('#season-group', 'season', activeSeason);
    if (estWeekendDisplay) {
      estWeekendDisplay.textContent = `${wkObj.label} · ${wkObj.seasonLabel}`;
    }
    computeEstimate();

    // 3. Pre-fill Private Visit Request Form
    if (visitWeekendInput) {
      visitWeekendInput.value = wkObj.label;
    }

    renderCalendar();
  }

  yearBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeYear = Number(btn.dataset.year);
      renderCalendar();
    });
  });

  monthPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeMonthIndex = Number(pill.dataset.month);
      renderCalendar();
    });
  });

  if (monthPrev) {
    monthPrev.addEventListener('click', () => {
      if (activeMonthIndex > 0) {
        activeMonthIndex -= 1;
      } else if (activeYear === 2028) {
        activeYear = 2027;
        activeMonthIndex = MONTHS.length - 1;
      }
      renderCalendar();
    });
  }

  if (monthNext) {
    monthNext.addEventListener('click', () => {
      if (activeMonthIndex < MONTHS.length - 1) {
        activeMonthIndex += 1;
      } else if (activeYear === 2027) {
        activeYear = 2028;
        activeMonthIndex = 0;
      }
      renderCalendar();
    });
  }

  /* ---------- 5. Transparent Privatisation Estimator & Printable A4 Recap ---------- */
  const PRICING = {
    haute: {
      days2: 10900,
      days3: 12900,
      suites1: 4400,
      suites2: 7800
    },
    basse: {
      days2: 8600,
      days3: 10400,
      suites1: 3800,
      suites2: 6600
    }
  };

  let activeSeason = 'haute';
  let activeDays = 3;

  const seasonBtns = document.querySelectorAll('#season-group .est-seg-btn');
  const durationBtns = document.querySelectorAll('#duration-group .est-seg-btn');
  const suitesRadios = document.querySelectorAll('input[name="suites"]');
  const estCheckboxes = document.querySelectorAll('.est-check input[type="checkbox"]');
  const estNamesInput = document.getElementById('est-names');

  const priceSuites1 = document.getElementById('price-suites-1');
  const priceSuites2 = document.getElementById('price-suites-2');

  const recapToday = document.getElementById('recap-today');
  const recapEventKicker = document.getElementById('recap-event-kicker');
  const recapDateLabel = document.getElementById('recap-date-label');
  const recapSeasonLabel = document.getElementById('recap-season-label');
  const recapDurationLabel = document.getElementById('recap-duration-label');
  const recapNamesRow = document.getElementById('recap-names-row');
  const recapNamesVal = document.getElementById('recap-names-val');
  const recapTbody = document.getElementById('recap-tbody');
  const recapTotalTtc = document.getElementById('recap-total-ttc');
  const recapDeposit = document.getElementById('recap-deposit');

  if (recapToday) {
    const issuedDate = new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(new Date());
    recapToday.textContent = `Édité le ${issuedDate}`;
  }

  function formatEuroRound(amount) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function syncSegmentButtons(selector, dataKey, value) {
    document.querySelectorAll(`${selector} .est-seg-btn`).forEach((btn) => {
      btn.classList.toggle('is-active', String(btn.dataset[dataKey]) === String(value));
    });
  }

  function syncSuitesVisuals() {
    document.querySelectorAll('#suites-group .est-radio').forEach((row) => {
      const r = row.querySelector('input[type="radio"]');
      row.classList.toggle('is-selected', Boolean(r && r.checked));
    });
  }

  function computeEstimate() {
    const tier = PRICING[activeSeason];

    // Update displayed suite prices for chosen season
    if (priceSuites1) priceSuites1.textContent = formatEuroRound(tier.suites1);
    if (priceSuites2) priceSuites2.textContent = formatEuroRound(tier.suites2);

    const lines = [];

    // 1. Estate privatisation base
    const baseCost = activeDays === 3 ? tier.days3 : tier.days2;
    const seasonShort =
      activeSeason === 'haute' ? 'Haute Saison' : 'Moyenne & Basse Saison';
    const seasonHeading =
      activeSeason === 'haute'
        ? 'Haute Saison 2027–2028 · Juin à Sept.'
        : 'Moyenne Saison 2027–2028 · Avr., Mai, Oct.';
    const durText = activeDays === 3 ? '3 jours · Vendredi au Dimanche' : '2 jours · Samedi & Dimanche';

    lines.push({
      label: `Privatisation exclusive du Domaine (${durText})`,
      amount: baseCost
    });

    // 2. Bastide suites
    const checkedSuite = document.querySelector('input[name="suites"]:checked');
    const nights = checkedSuite ? Number(checkedSuite.value) : 2;
    if (nights === 2) {
      lines.push({
        label: 'La Bastide · 18 suites (2 nuits, petits-déjeuners inclus)',
        amount: tier.suites2
      });
    } else if (nights === 1) {
      lines.push({
        label: 'La Bastide · 18 suites (1 nuit, petits-déjeuners inclus)',
        amount: tier.suites1
      });
    } else {
      lines.push({
        label: 'Suite des Mariés & salons de préparation',
        amount: 0
      });
    }

    // 3. Optional extras
    estCheckboxes.forEach((cb) => {
      if (!cb.checked) return;
      lines.push({
        label: cb.dataset.label,
        amount: Number(cb.dataset.price || 0)
      });
    });

    let total = 0;
    if (recapTbody) {
      recapTbody.innerHTML = lines
        .map((item) => {
          total += item.amount;
          const amtText = item.amount === 0 ? 'Inclus' : formatEuroRound(item.amount);
          return `
            <tr>
              <td>${item.label}</td>
              <td class="num">${amtText}</td>
            </tr>`;
        })
        .join('');
    }

    if (recapEventKicker) {
      recapEventKicker.textContent = selectedWeekend
        ? 'Week-end de réception retenu'
        : 'Période de réception 2027–2028';
    }
    if (recapDateLabel) {
      recapDateLabel.textContent = selectedWeekend ? selectedWeekend.label : seasonHeading;
    }
    if (recapSeasonLabel) {
      recapSeasonLabel.textContent = selectedWeekend ? selectedWeekend.seasonLabel : seasonShort;
    }
    if (recapDurationLabel) {
      recapDurationLabel.textContent = durText;
    }

    const customNames = estNamesInput ? estNamesInput.value.trim() : '';
    if (recapNamesRow && recapNamesVal) {
      recapNamesRow.hidden = !customNames;
      recapNamesVal.textContent = customNames;
    }

    if (recapTotalTtc) recapTotalTtc.textContent = formatEuroRound(total);
    if (recapDeposit) recapDeposit.textContent = formatEuroRound(Math.round(total * 0.3));
  }

  seasonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSeason = btn.dataset.season;
      syncSegmentButtons('#season-group', 'season', activeSeason);
      computeEstimate();
    });
  });

  durationBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDays = Number(btn.dataset.days);
      syncSegmentButtons('#duration-group', 'days', activeDays);
      computeEstimate();
    });
  });

  suitesRadios.forEach((r) => {
    r.addEventListener('change', () => {
      syncSuitesVisuals();
      computeEstimate();
    });
  });

  estCheckboxes.forEach((cb) => cb.addEventListener('change', computeEstimate));
  if (estNamesInput) estNamesInput.addEventListener('input', computeEstimate);

  // Print A4 Recap
  const printRecapBtn = document.getElementById('btn-print-recap');
  if (printRecapBtn) {
    printRecapBtn.addEventListener('click', () => window.print());
  }

  // Send simulation summary to Private Visit Form
  const sendToVisitBtn = document.getElementById('btn-send-to-visit');
  if (sendToVisitBtn) {
    sendToVisitBtn.addEventListener('click', () => {
      const msgEl = document.getElementById('v-message');
      const namesEl = document.getElementById('v-names');
      if (namesEl && estNamesInput && estNamesInput.value.trim() && !namesEl.value.trim()) {
        namesEl.value = estNamesInput.value.trim();
      }
      if (msgEl) {
        const durLabel = activeDays === 3 ? '3 jours' : '2 jours';
        const totalStr = recapTotalTtc ? recapTotalTtc.textContent : '';
        const dateStr = selectedWeekend ? selectedWeekend.label : (activeSeason === 'haute' ? 'Haute Saison' : 'Moyenne Saison');
        msgEl.value = `Souhait de visite privée pour une privatisation ${durLabel} (${dateStr}). Estimation récapitulatif : ${totalStr} TTC.`;
      }
    });
  }

  // Init calendar & estimator
  renderCalendar();
  syncSuitesVisuals();
  computeEstimate();

  /* ---------- 6. Private Visit Form Submission ---------- */
  const visitForm = document.getElementById('visit-form');
  const vfFeedback = document.getElementById('vf-feedback');

  if (visitForm && vfFeedback) {
    visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const names = (document.getElementById('v-names').value || '').trim();
      const email = (document.getElementById('v-email').value || '').trim();
      const weekend = (document.getElementById('v-weekend').value || '').trim();

      if (!names || !email || !email.includes('@')) {
        vfFeedback.hidden = false;
        vfFeedback.textContent = 'Merci d’indiquer vos noms ainsi qu’une adresse email valide pour confirmer la visite privée.';
        return;
      }
      vfFeedback.hidden = false;
      const wkPart = weekend ? ` pour le créneau « ${weekend} »` : '';
      vfFeedback.textContent = `Merci ${names}. Votre demande de visite privée${wkPart} est bien transmise : notre direction des réceptions vous propose deux créneaux sous 24 heures à ${email}.`;
      visitForm.reset();
    });
  }

  /* ---------- 7. Lenis Smooth Scroll & GSAP Cinematic Motion ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => {
    if (prefersReduced) return;

    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      const heroImg = document.getElementById('hero-img');
      if (heroImg) {
        window.gsap.to(heroImg, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      window.gsap.from('.hero-editorial > *', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'opacity,transform'
      });

      document.querySelectorAll('.reveal-el').forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          }
        );
      });
    }
  });
})();
