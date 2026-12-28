(() => {
  'use strict';

  /* =========================================================================
     HUB RETURN BUTTON (ONLY IF ?from=hub)
     ========================================================================= */
  const params = new URLSearchParams(window.location.search);
  if (params.get('from') === 'hub') {
    const backLink = document.createElement('a');
    backLink.href = '../../index.html?niche=traiteurs';
    backLink.className = 'hub-back-btn no-print';
    backLink.textContent = '← Retour au portfolio';
    document.body.appendChild(backLink);
  }

  /* =========================================================================
     MOBILE NAV
     ========================================================================= */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* =========================================================================
     DÉCOUVERTE DES 4 ESPACES
     ========================================================================= */
  const SPACES = {
    orangerie: {
      title: "L'Orangerie en pierre & verrière",
      img: '../../assets/img/n5_domaine_cypres_hero.jpg',
      alt: "L'Orangerie du Domaine des Cyprès ouverte sur les jardins",
      desc: "Baignée de lumière naturelle le jour et sublimée par une acoustique feutrée la nuit, notre Orangerie de 260 m² accueille vos dîners assis et soirées dansantes sans limite horaire, avec accès direct aux cuisines du chef.",
      facts: [
        { label: 'Surface', value: '260 m² d’un seul tenant' },
        { label: 'Capacité assise', value: 'Jusqu’à 220 convives' },
        { label: 'Cocktail debout', value: 'Jusqu’à 280 personnes' },
        { label: 'Limite horaire', value: 'Aucune à l’intérieur' }
      ],
      equip: [
        'Climatisation réversible silencieuse & chauffage sol',
        'Tables rondes ou banquet en chêne brut et chaises bistrot incluses',
        'Office traiteur attenant 75 m² et espace scénique modulable'
      ]
    },
    cour: {
      title: "La Cour d'Honneur pavée",
      img: '../../assets/img/n1_vera_bordeaux_hero.jpg',
      alt: "Dîner dressé dans la Cour d'Honneur en pierre blonde",
      desc: "Encadrée par la façade XVIIIe de la bastide et nos cyprès centenaires, la Cour d'Honneur se prête idéalement au vin d'honneur au soleil couchant ou aux grands dîners d'été sous les étoiles.",
      facts: [
        { label: 'Surface', value: '420 m² dallés de pierre' },
        { label: 'Cocktail / Cérémonie', value: 'Jusqu’à 250 convives' },
        { label: 'Exposition', value: 'Plein Sud-Ouest · coucher de soleil' },
        { label: 'Repli pluie', value: 'Préau couvert & Orangerie immédiate' }
      ],
      equip: [
        'Guirlandes guinguette blanc chaud déjà installées en saison',
        'Bornes électriques discrètes pour musiciens acoustiques & ateliers culinaires',
        'Salon de jardin en lin et parasols écru mis à disposition'
      ]
    },
    chambres: {
      title: 'Les 16 Chambres & Suites',
      img: '../../assets/img/gal_domaine_nuit.jpg',
      alt: 'Bastide illuminée de nuit accueillant les 16 chambres et suites du domaine',
      desc: "Réparties entre la Bastide historique (8 chambres dont la Suite des Mariés de 55 m²) et le Pavillon des Vignes (8 chambres contemporaines), nos chambres permettent d'héberger 38 proches sur place en toute sérénité.",
      facts: [
        { label: 'Capacité totale', value: '16 chambres · 38 couchages' },
        { label: 'Literie', value: 'King-size hôtelière · linge lin lavé' },
        { label: 'Petits-déjeuners', value: 'Servis en terrasse inclus' },
        { label: 'Check-out', value: 'Dimanche 16h00 (mariages)' }
      ],
      equip: [
        'Suite nuptiale avec baignoire îlot et loge préparatifs dédiée',
        'Chambres familiales communicantes & lits bébés sur demande',
        'Hôtels de charme partenaires à 8 minutes (60 chambres complémentaires)'
      ]
    },
    parc: {
      title: 'Le Parc de 4 hectares, Vignes & Piscine',
      img: '../../assets/img/gal_domaine_vignes.jpg',
      alt: 'Parc clos et vignobles environnants du Domaine des Cyprès',
      desc: "Un écrin entièrement clos mêlant allées de cyprès, prairie idéale pour les cérémonies laïques face aux vignes, potager du chef et bassin de nage chauffé de 18 mètres pour le brunch du dimanche.",
      facts: [
        { label: 'Superficie', value: '4 hectares entièrement clos' },
        { label: 'Bassin chauffé', value: '18 m × 5 m · plage pierre' },
        { label: 'Cérémonie laïque', value: 'Allée des Cyprès ou Belvédère' },
        { label: 'Stationnement', value: 'Parking privatif 90 véhicules' }
      ],
      equip: [
        'Bancs en bois brut et arche épurée mis à disposition pour la cérémonie',
        'Potager aromatique approvisionnant la table du domaine',
        'Accès PMR de plain-pied sur l’ensemble des espaces de réception'
      ]
    }
  };

  const spaceStage = document.getElementById('spaceStage');
  const spaceTabs = document.getElementById('spaceTabs');

  function renderSpace(key) {
    const sp = SPACES[key];
    if (!sp) return;
    spaceStage.innerHTML = `
      <figure class="space-media">
        <img src="${sp.img}" alt="${sp.alt}">
      </figure>
      <div class="space-info">
        <h3>${sp.title}</h3>
        <p>${sp.desc}</p>
        <div class="space-facts">
          ${sp.facts.map((f) => `<div><span>${f.label}</span><strong>${f.value}</strong></div>`).join('')}
        </div>
        <ul class="space-equip">
          ${sp.equip.map((e) => `<li>${e}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  spaceTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.space-tab');
    if (!btn) return;
    spaceTabs.querySelectorAll('.space-tab').forEach((t) => {
      const active = t === btn;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderSpace(btn.dataset.space);
  });

  renderSpace('orangerie');

  /* =========================================================================
     CALENDRIER 2027 (AVRIL À OCTOBRE — DATES EXACTES 2027 VEN–DIM)
     ========================================================================= */
  const WEEKENDS_2027 = [
    { id: '2027-04-02', month: 4, monthName: 'Avril', label: '2 – 4 avril 2027', season: 'mid', status: 'free' },
    { id: '2027-04-09', month: 4, monthName: 'Avril', label: '9 – 11 avril 2027', season: 'mid', status: 'free' },
    { id: '2027-04-16', month: 4, monthName: 'Avril', label: '16 – 18 avril 2027', season: 'mid', status: 'option' },
    { id: '2027-04-23', month: 4, monthName: 'Avril', label: '23 – 25 avril 2027', season: 'mid', status: 'booked' },
    { id: '2027-04-30', month: 4, monthName: 'Avril', label: '30 avr. – 2 mai 2027', season: 'mid', status: 'free' },

    { id: '2027-05-07', month: 5, monthName: 'Mai', label: '7 – 9 mai 2027', season: 'mid', status: 'booked' },
    { id: '2027-05-14', month: 5, monthName: 'Mai', label: '14 – 16 mai 2027', season: 'mid', status: 'booked' },
    { id: '2027-05-21', month: 5, monthName: 'Mai', label: '21 – 23 mai 2027', season: 'mid', status: 'free' },
    { id: '2027-05-28', month: 5, monthName: 'Mai', label: '28 – 30 mai 2027', season: 'mid', status: 'option' },

    { id: '2027-06-04', month: 6, monthName: 'Juin', label: '4 – 6 juin 2027', season: 'high', status: 'booked' },
    { id: '2027-06-11', month: 6, monthName: 'Juin', label: '11 – 13 juin 2027', season: 'high', status: 'booked' },
    { id: '2027-06-18', month: 6, monthName: 'Juin', label: '18 – 20 juin 2027', season: 'high', status: 'free' },
    { id: '2027-06-25', month: 6, monthName: 'Juin', label: '25 – 27 juin 2027', season: 'high', status: 'option' },

    { id: '2027-07-02', month: 7, monthName: 'Juillet', label: '2 – 4 juillet 2027', season: 'high', status: 'booked' },
    { id: '2027-07-09', month: 7, monthName: 'Juillet', label: '9 – 11 juillet 2027', season: 'high', status: 'free' },
    { id: '2027-07-16', month: 7, monthName: 'Juillet', label: '16 – 18 juillet 2027', season: 'high', status: 'booked' },
    { id: '2027-07-23', month: 7, monthName: 'Juillet', label: '23 – 25 juillet 2027', season: 'high', status: 'free' },
    { id: '2027-07-30', month: 7, monthName: 'Juillet', label: '30 juil. – 1 août 2027', season: 'high', status: 'free' },

    { id: '2027-08-06', month: 8, monthName: 'Août', label: '6 – 8 août 2027', season: 'high', status: 'free' },
    { id: '2027-08-13', month: 8, monthName: 'Août', label: '13 – 15 août 2027', season: 'high', status: 'booked' },
    { id: '2027-08-20', month: 8, monthName: 'Août', label: '20 – 22 août 2027', season: 'high', status: 'option' },
    { id: '2027-08-27', month: 8, monthName: 'Août', label: '27 – 29 août 2027', season: 'high', status: 'free' },

    { id: '2027-09-03', month: 9, monthName: 'Septembre', label: '3 – 5 sept. 2027', season: 'high', status: 'booked' },
    { id: '2027-09-10', month: 9, monthName: 'Septembre', label: '10 – 12 sept. 2027', season: 'high', status: 'free' },
    { id: '2027-09-17', month: 9, monthName: 'Septembre', label: '17 – 19 sept. 2027', season: 'high', status: 'booked' },
    { id: '2027-09-24', month: 9, monthName: 'Septembre', label: '24 – 26 sept. 2027', season: 'high', status: 'free' },

    { id: '2027-10-01', month: 10, monthName: 'Octobre', label: '1 – 3 oct. 2027', season: 'mid', status: 'free' },
    { id: '2027-10-08', month: 10, monthName: 'Octobre', label: '8 – 10 oct. 2027', season: 'mid', status: 'option' },
    { id: '2027-10-15', month: 10, monthName: 'Octobre', label: '15 – 17 oct. 2027', season: 'mid', status: 'free' },
    { id: '2027-10-22', month: 10, monthName: 'Octobre', label: '22 – 24 oct. 2027', season: 'mid', status: 'free' },
    { id: '2027-10-29', month: 10, monthName: 'Octobre', label: '29 – 31 oct. 2027', season: 'mid', status: 'free' }
  ];

  const STATUS_TEXT = {
    free: 'Libre',
    option: 'Option posée',
    booked: 'Réservé'
  };

  const state = {
    monthFilter: 'all',
    onlyFree: false,
    selectedWeekendId: '2027-06-18',
    format: 'mariage',
    guests: 120,
    lodging: 'full',
    menu: 'terroir',
    extras: new Set(['brunch'])
  };

  const weekendsGrid = document.getElementById('weekendsGrid');
  const selectedWeekendBanner = document.getElementById('selectedWeekendBanner');
  const monthTabs = document.getElementById('monthTabs');
  const onlyFreeToggle = document.getElementById('onlyFreeToggle');

  function getSelectedWeekend() {
    return WEEKENDS_2027.find((w) => w.id === state.selectedWeekendId) || WEEKENDS_2027[11];
  }

  function renderCalendar() {
    const filtered = WEEKENDS_2027.filter((wk) => {
      if (state.monthFilter !== 'all' && wk.month !== Number(state.monthFilter)) return false;
      if (state.onlyFree && wk.status !== 'free') return false;
      return true;
    });

    weekendsGrid.innerHTML = filtered
      .map((wk) => {
        const isSel = wk.id === state.selectedWeekendId;
        const disabled = wk.status === 'booked';
        const seasonTxt = wk.season === 'high' ? 'Haute saison' : 'Mi-saison (−1 500 €)';
        return `
          <button type="button"
            class="wk-card is-${wk.status}${isSel ? ' is-selected' : ''}"
            data-wk="${wk.id}"
            ${disabled ? 'disabled aria-disabled="true"' : ''}>
            <div class="wk-top">
              <span class="wk-month">${wk.monthName}</span>
              <span class="wk-status">${STATUS_TEXT[wk.status]}</span>
            </div>
            <span class="wk-dates">${wk.label}</span>
            <span class="wk-season">${seasonTxt}</span>
          </button>
        `;
      })
      .join('');

    const cur = getSelectedWeekend();
    const seasonDetail =
      cur.season === 'high'
        ? 'Tarif Haute Saison (Juin – Septembre)'
        : 'Tarif Mi-Saison (Avril, Mai & Octobre)';
    const optionNote =
      cur.status === 'option'
        ? ' — Option en cours (liste prioritaire ouverte).'
        : ' — Date libre, option gratuite possible après visite.';

    selectedWeekendBanner.innerHTML = `
      <div>
        Week-end sélectionné pour l'estimation : <strong>${cur.label}</strong> · ${seasonDetail}${optionNote}
      </div>
      <a href="#estimateur" class="btn btn-cypress btn-sm">Ajuster mon estimation</a>
    `;
  }

  monthTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.month-pill');
    if (!btn) return;
    state.monthFilter = btn.dataset.month;
    monthTabs.querySelectorAll('.month-pill').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    renderCalendar();
  });

  onlyFreeToggle.addEventListener('change', () => {
    state.onlyFree = onlyFreeToggle.checked;
    renderCalendar();
  });

  weekendsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.wk-card');
    if (!btn || btn.disabled) return;
    state.selectedWeekendId = btn.dataset.wk;
    renderCalendar();
    renderBudget();
  });

  /* =========================================================================
     ESTIMATEUR PRIVATISATION + RESTAURATION
     ========================================================================= */
  const FORMAT_LABELS = {
    mariage: 'Mariage Week-end (Ven–Dim)',
    seminaire: 'Séminaire Résidentiel (2j / 1n)',
    soiree: "Soirée d'Entreprise / Gala"
  };

  const MENUS = {
    cocktail: { label: 'Cocktail Dînatoire & Ateliers Sud-Ouest', priceTTC: 78, vat: 0.10 },
    terroir: { label: 'Dîner Terroir & Vignoble (3 temps)', priceTTC: 96, vat: 0.10 },
    gastro: { label: "Dîner Gastronomique de l'Orangerie (4 temps)", priceTTC: 126, vat: 0.10 }
  };

  const estGuestRange = document.getElementById('estGuestRange');
  const estGuestOut = document.getElementById('estGuestOut');
  const mariagePriceTag = document.getElementById('mariagePriceTag');
  const lodgingBastidePrice = document.getElementById('lodgingBastidePrice');
  const lodgingFullPrice = document.getElementById('lodgingFullPrice');

  const budgetRefEl = document.getElementById('budgetRef');
  const ctxWeekendEl = document.getElementById('ctxWeekend');
  const ctxFormatEl = document.getElementById('ctxFormat');
  const ctxGuestsEl = document.getElementById('ctxGuests');
  const ctxLodgingEl = document.getElementById('ctxLodging');
  const budgetLinesEl = document.getElementById('budgetLines');
  const budgetHTEl = document.getElementById('budgetHT');
  const budgetTVAEl = document.getElementById('budgetTVA');
  const budgetTTCEl = document.getElementById('budgetTTC');
  const budgetPerGuestEl = document.getElementById('budgetPerGuest');
  const visitRecapBox = document.getElementById('visitRecapBox');

  const fmtEUR = (v) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(Math.round(v));

  function renderBudget() {
    const wk = getSelectedWeekend();
    const isHigh = wk.season === 'high';
    const g = state.guests;

    // Venue pricing (TTC)
    const mariageTTC = isHigh ? 8900 : 7400;
    mariagePriceTag.textContent = `${fmtEUR(mariageTTC)} TTC (${isHigh ? 'haute saison' : 'mi-saison'})`;

    // Lodging pricing scales for 2 nights (mariage) vs 1 night (seminaire / soiree)
    const nights = state.format === 'mariage' ? 2 : 1;
    const bastideTTC = nights === 2 ? 2400 : 1350;
    const fullTTC = nights === 2 ? 4400 : 2500;
    lodgingBastidePrice.textContent = `${fmtEUR(bastideTTC)} TTC (${nights} nuit${nights > 1 ? 's' : ''})`;
    lodgingFullPrice.textContent = `${fmtEUR(fullTTC)} TTC (${nights} nuit${nights > 1 ? 's' : ''})`;

    const lines = [];

    if (state.format === 'mariage') {
      lines.push({
        label: 'Privatisation du Domaine (Ven. 15h – Dim. 16h)',
        sub: `${wk.label} · ${isHigh ? 'Haute saison' : 'Mi-saison'} · Orangerie, Cour & Parc`,
        ttc: mariageTTC,
        vat: 0.20
      });
    } else if (state.format === 'seminaire') {
      lines.push({
        label: 'Privatisation Séminaire (2 jours en semaine)',
        sub: 'Orangerie, sous-commissions, audiovisuel & pauses café incluses',
        ttc: 4200 * 1.2, // 4200 HT -> 5040 TTC
        vat: 0.20
      });
    } else {
      lines.push({
        label: "Privatisation Soirée d'Entreprise / Gala",
        sub: "Orangerie & Cour d'Honneur de 18h à 02h, mobilier inclus",
        ttc: 3400 * 1.2, // 3400 HT -> 4080 TTC
        vat: 0.20
      });
    }

    let lodgingSummary = 'Sans hébergement';
    if (state.lodging === 'bastide') {
      lodgingSummary = `Bastide · 8 ch. (${nights} nuit${nights > 1 ? 's' : ''})`;
      lines.push({
        label: 'Hébergement Bastide (8 chambres · 18 couchages)',
        sub: `${nights} nuit${nights > 1 ? 's' : ''} + petits-déjeuners terrasse inclus`,
        ttc: bastideTTC,
        vat: 0.10
      });
    } else if (state.lodging === 'full') {
      lodgingSummary = `16 chambres · 38 lits (${nights} nuit${nights > 1 ? 's' : ''})`;
      lines.push({
        label: 'Hébergement complet (16 chambres · 38 couchages)',
        sub: `${nights} nuit${nights > 1 ? 's' : ''} + petits-déjeuners terrasse inclus`,
        ttc: fullTTC,
        vat: 0.10
      });
    }

    const menuObj = MENUS[state.menu];
    lines.push({
      label: menuObj.label,
      sub: `${menuObj.priceTTC} € TTC × ${g} convives (service & brigade inclus)`,
      ttc: menuObj.priceTTC * g,
      vat: menuObj.vat
    });

    if (state.extras.has('brunch')) {
      lines.push({
        label: 'Brunch dominical autour de la piscine',
        sub: `36 € TTC × ${g} convives`,
        ttc: 36 * g,
        vat: 0.10
      });
    }

    if (state.extras.has('vins')) {
      lines.push({
        label: "Accords vins Entre-deux-Mers & Grands Crus",
        sub: `32 € TTC × ${g} convives`,
        ttc: 32 * g,
        vat: 0.20
      });
    }

    if (state.extras.has('lumiere')) {
      lines.push({
        label: 'Mise en lumière façade XVIIIe & sonorisation cour',
        sub: 'Installation, réglage et démontage inclus',
        ttc: 950,
        vat: 0.20
      });
    }

    let totalTTC = 0;
    let totalHT = 0;

    lines.forEach((l) => {
      totalTTC += l.ttc;
      totalHT += l.ttc / (1 + l.vat);
    });

    const totalTVA = totalTTC - totalHT;
    const ref = `DC-${wk.id.replace(/-/g, '').slice(2)}-${g}`;

    budgetRefEl.textContent = ref;
    ctxWeekendEl.textContent = `${wk.label} (${isHigh ? 'Haute saison' : 'Mi-saison'})`;
    ctxFormatEl.textContent = FORMAT_LABELS[state.format];
    ctxGuestsEl.textContent = `${g} personnes`;
    ctxLodgingEl.textContent = lodgingSummary;

    budgetLinesEl.innerHTML = lines
      .map(
        (l) => `
        <tr>
          <td>
            ${l.label}
            <span class="bline-sub">${l.sub}</span>
          </td>
          <td class="num">${fmtEUR(l.ttc)}</td>
        </tr>`
      )
      .join('');

    budgetHTEl.textContent = fmtEUR(totalHT);
    budgetTVAEl.textContent = fmtEUR(totalTVA);
    budgetTTCEl.textContent = fmtEUR(totalTTC);
    budgetPerGuestEl.textContent = `${fmtEUR(totalTTC / g)} TTC / pers.`;

    visitRecapBox.innerHTML = `
      <span class="visit-recap-tag">Dossier préparé pour votre visite (${ref})</span>
      <strong>${FORMAT_LABELS[state.format]} · ${wk.label}</strong><br>
      ${g} convives · ${lodgingSummary} · ${menuObj.label}<br>
      Budget global estimatif : <strong>${fmtEUR(totalTTC)} TTC</strong> (${fmtEUR(totalHT)} HT).
    `;
  }

  // Listeners Estimateur
  document.querySelectorAll('input[name="estFormat"]').forEach((r) => {
    r.addEventListener('change', () => {
      state.format = r.value;
      document.querySelectorAll('#estFormatGroup .est-card').forEach((c) => {
        c.classList.toggle('is-selected', c.querySelector('input').checked);
      });
      renderBudget();
    });
  });

  function setGuests(val) {
    const clamped = Math.max(40, Math.min(220, Math.round(val / 5) * 5));
    state.guests = clamped;
    estGuestRange.value = String(clamped);
    estGuestOut.textContent = String(clamped);
    renderBudget();
  }

  estGuestRange.addEventListener('input', () => setGuests(Number(estGuestRange.value)));
  document.getElementById('estMinus').addEventListener('click', () => setGuests(state.guests - 5));
  document.getElementById('estPlus').addEventListener('click', () => setGuests(state.guests + 5));

  document.querySelectorAll('input[name="estLodging"]').forEach((r) => {
    r.addEventListener('change', () => {
      state.lodging = r.value;
      document.querySelectorAll('#estLodgingGroup .est-card').forEach((c) => {
        c.classList.toggle('is-selected', c.querySelector('input').checked);
      });
      renderBudget();
    });
  });

  document.querySelectorAll('input[name="estMenu"]').forEach((r) => {
    r.addEventListener('change', () => {
      state.menu = r.value;
      document.querySelectorAll('#estMenuGroup .est-row-card').forEach((c) => {
        c.classList.toggle('is-selected', c.querySelector('input').checked);
      });
      renderBudget();
    });
  });

  document.querySelectorAll('input[name="estExtra"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.extras.add(cb.value);
      else state.extras.delete(cb.value);
      cb.closest('.est-check-card').classList.toggle('is-checked', cb.checked);
      renderBudget();
    });
  });

  document.getElementById('printEstimateBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('bookVisitFromEstBtn').addEventListener('click', () => {
    document.getElementById('visite').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const el = document.getElementById('visitName');
      if (el) el.focus();
    }, 500);
  });

  // Formulaire de visite privée
  const visitForm = document.getElementById('visitForm');
  const visitStatus = document.getElementById('visitStatus');

  visitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('visitName').value.trim();
    const email = document.getElementById('visitEmail').value.trim();
    const phone = document.getElementById('visitPhone').value.trim();
    const slot = document.getElementById('visitSlot').value;

    if (!name || !email || !email.includes('@') || !phone) {
      visitStatus.className = 'visit-status is-err';
      visitStatus.textContent = 'Merci de compléter votre nom, votre e-mail et votre numéro de téléphone.';
      return;
    }

    const wk = getSelectedWeekend();
    visitStatus.className = 'visit-status is-ok';
    visitStatus.textContent = `Merci ${name}. Votre visite privée (${slot}) pour le projet du ${wk.label} est pré-réservée sous la référence ${budgetRefEl.textContent}. Notre directrice de domaine vous confirme l'accès sous 24h.`;
    visitForm.reset();
  });

  // Init
  renderCalendar();
  renderBudget();
})();
