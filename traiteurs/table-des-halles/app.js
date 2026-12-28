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
     CATALOGUE CORPORATE INTERACTIF
     ========================================================================= */
  const CATALOGUE = {
    'petits-dejeuners': [
      {
        title: 'Accueil Café de Spécialité',
        price: '12 €',
        unit: 'HT / pers.',
        desc: 'Pour lancements de réunions dès 7h30 en salle de conseil.',
        items: [
          'Mini-viennoiseries pur beurre AOP (2 pièces)',
          'Café de spécialité torréfié à Paris & thés Dammann',
          'Jus d’orange pressé minute & eau filtrée'
        ],
        tags: ['Min. 10 pers.', 'Végétarien', 'Livraison dès 7h30'],
        formatKey: 'petitdej'
      },
      {
        title: 'Petit-Déjeuner des Halles',
        price: '16 €',
        unit: 'HT / pers.',
        desc: 'Notre formule matinale complète, équilibrée et généreuse.',
        items: [
          'Viennoiseries artisanales & brioche feuilletée',
          'Salade de fruits frais de saison taillés à l’aube',
          'Yaourt fermier granola maison, café & jus pressés'
        ],
        tags: ['Min. 10 pers.', 'Best-seller matin', 'Option végane'],
        formatKey: 'petitdej'
      },
      {
        title: 'Brunch de Direction Salé & Sucré',
        price: '24 €',
        unit: 'HT / pers.',
        desc: 'Format renforcé pour conseils d’administration et assemblées matinales.',
        items: [
          'Brioches salées saumon fumé, comté 18 mois & avocat',
          'Choux praliné, financiers noisette & fruits découpés',
          'Café de spécialité, thés bio & jus pressés à froid'
        ],
        tags: ['Min. 15 pers.', 'Sans porc possible', 'Porcelaine incluse'],
        formatKey: 'petitdej'
      }
    ],
    plateaux: [
      {
        title: 'Le Plateau Bistrot',
        price: '29 €',
        unit: 'HT / pers.',
        desc: 'Les grands classiques du marché parisiens servis froids ou à réchauffer.',
        items: [
          'Poireaux vinaigrette aux noisettes torréfiées',
          'Suprême de volaille fermière, jus réduit & légumes glacés',
          'Saint-Nectaire fermier & tartelette chocolat noir'
        ],
        tags: ['Min. 10 pers.', 'Coffret porcelaine', 'Pain au levain inclus'],
        formatKey: 'plateau'
      },
      {
        title: 'Le Plateau Végétal de Saison',
        price: '29 €',
        unit: 'HT / pers.',
        desc: '100 % végétarien (déclinable végan & sans gluten) sans aucun compromis gourmand.',
        items: [
          'Velouté froid de petits pois, menthe & burrata',
          'Tarte fine potimarron rôti, châtaignes & herbes fraîches',
          'Comté affiné & pavlova aux agrumes'
        ],
        tags: ['Végétarien', 'Option sans gluten', 'Zéro plastique'],
        formatKey: 'plateau'
      },
      {
        title: 'Le Plateau Direction',
        price: '36 €',
        unit: 'HT / pers.',
        desc: 'Produits nobles pour déjeuners clients et comités exécutifs.',
        items: [
          'Carpaccio de Saint-Jacques, huile de mandarine & radis',
          'Quasi de veau basse température ou cabillaud nacré',
          'Brie de Meaux truffé & Paris-Brest praliné maison'
        ],
        tags: ['Min. 10 pers.', 'Assiettes porcelaine', 'Menu nominatif'],
        formatKey: 'plateau'
      }
    ],
    cocktails: [
      {
        title: 'Cocktail Déjeunatoire 12 pièces',
        price: '28 €',
        unit: 'HT / pers.',
        desc: 'Format agile pour vernissages, pauses déjeuner courtes et inaugurations.',
        items: [
          '9 pièces salées froides (navettes, tartelettes, brochettes)',
          '3 mignardises pâtissières de saison',
          'Dressé sur plateaux ardoise & porcelaine prêts à poser'
        ],
        tags: ['Min. 15 pers.', '30 % végétarien', 'Installation rapide'],
        formatKey: 'cocktail12'
      },
      {
        title: 'Cocktail Déjeunatoire 18 pièces',
        price: '39 €',
        unit: 'HT / pers.',
        desc: 'Équivalent d’un déjeuner complet debout, plébiscité par nos clients parisiens.',
        items: [
          '10 pièces salées froides + 3 pièces chaudes ou cassolettes',
          '5 pièces sucrées (choux vanille, tartelettes citron, financiers)',
          'Étiquettes allergènes et serviettes incluses'
        ],
        tags: ['Best-seller B2B', 'Équivalent repas', '15 à 300 pers.'],
        formatKey: 'cocktail18'
      },
      {
        title: 'Cocktail Dînatoire 24 pièces',
        price: '52 €',
        unit: 'HT / pers.',
        desc: 'Pour soirées clients, vœux annuels et remises de prix.',
        items: [
          '14 pièces salées signature + 4 cassolettes chaudes',
          '6 créations sucrées haute pâtisserie',
          'Recommandé avec maître d’hôtel et forfait vins/champagne'
        ],
        tags: ['Soirée prestige', 'Chaud & froid', 'Maître d’hôtel conseillé'],
        formatKey: 'cocktail24'
      }
    ],
    seminaire: [
      {
        title: 'Journée d’Étude Essentielle',
        price: '56 €',
        unit: 'HT / pers.',
        desc: 'Toute la restauration d’une journée de travail en une seule livraison coordonnée.',
        items: [
          'Accueil café & viennoiseries à 8h30',
          'Plateaux-repas de saison livrés à 12h15',
          'Pause sucrée de 16h (cookies, fruits, café & thés)'
        ],
        tags: ['Min. 15 pers.', '1 facture unique', '2 créneaux livraison'],
        formatKey: 'seminaire'
      },
      {
        title: 'Journée Séminaire Complète',
        price: '64 €',
        unit: 'HT / pers.',
        desc: 'Accueil matinal, pause gourmande, cocktail déjeunatoire 18 pièces et goûter.',
        items: [
          'Petit-déjeuner des Halles + pause café mi-matinée',
          'Cocktail déjeunatoire 18 pièces (salé & sucré)',
          'Pause après-midi pâtissière & jus pressés'
        ],
        tags: ['Best-seller séminaire', '15 à 300 pers.', 'Zéro déchet'],
        formatKey: 'seminaire'
      },
      {
        title: 'Séminaire + Afterwork Dirigeants',
        price: '84 €',
        unit: 'HT / pers.',
        desc: 'Enchaînez journée d’étude et verre de clôture sans changer de prestataire.',
        items: [
          'Journée Séminaire Complète (matin, déjeuner, pause)',
          'Planches fromages affinés & pièces salées à 18h30',
          'Accompagnement vins bio ou champagne en option'
        ],
        tags: ['Min. 20 pers.', 'Service continu', 'Maître d’hôtel dispo'],
        formatKey: 'seminaire'
      }
    ]
  };

  let activeCat = 'petits-dejeuners';
  const catalogueGrid = document.getElementById('catalogueGrid');
  const catalogueTabs = document.getElementById('catalogueTabs');

  function renderCatalogue() {
    const list = CATALOGUE[activeCat] || [];
    catalogueGrid.innerHTML = list
      .map(
        (item) => `
        <article class="cat-card">
          <div>
            <div class="cat-card-top">
              <h3>${item.title}</h3>
              <span class="cat-price">${item.price} <small>${item.unit}</small></span>
            </div>
            <p class="cat-desc">${item.desc}</p>
            <ul class="cat-items">
              ${item.items.map((li) => `<li>${li}</li>`).join('')}
            </ul>
          </div>
          <div class="cat-card-footer">
            <div class="cat-tags">
              ${item.tags.map((t) => `<span class="cat-tag">${t}</span>`).join('')}
            </div>
            <button type="button" class="cat-select-btn" data-select-format="${item.formatKey}">
              Sélectionner dans le pré-devis
            </button>
          </div>
        </article>`
      )
      .join('');
  }

  catalogueTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    catalogueTabs.querySelectorAll('.cat-tab').forEach((t) => {
      const active = t === btn;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderCatalogue();
  });

  /* =========================================================================
     CONFIGURATEUR & PRO-FORMA ACHATS
     ========================================================================= */
  const FORMATS = {
    petitdej: { label: 'Petit-Déjeuner des Halles', priceHT: 16, vat: 0.10 },
    plateau: { label: 'Plateaux-Repas de Saison', priceHT: 32, vat: 0.10 },
    cocktail12: { label: 'Cocktail Déjeunatoire 12 pièces', priceHT: 28, vat: 0.10 },
    cocktail18: { label: 'Cocktail Déjeunatoire 18 pièces', priceHT: 39, vat: 0.10 },
    cocktail24: { label: 'Cocktail Dînatoire 24 pièces', priceHT: 52, vat: 0.10 },
    seminaire: { label: 'Journée Séminaire Complète', priceHT: 64, vat: 0.10 }
  };

  const DRINKS = {
    cafe: { label: 'Café de spécialité & thés Dammann', priceHT: 5.5, vat: 0.10 },
    jus: { label: 'Jus pressés & eaux micro-filtrées', priceHT: 6.0, vat: 0.10 },
    vins: { label: 'Sélection Vins de Propriété', priceHT: 11.0, vat: 0.20 },
    champagne: { label: 'Champagne de Vigneron Brut', priceHT: 18.0, vat: 0.20 }
  };

  const ZONES = {
    paris: { label: 'Livraison Paris intra-muros', priceHT: 35, freeAboveHT: 800 },
    defense: { label: 'Livraison La Défense / 92 Nord', priceHT: 55, freeAboveHT: null },
    idf: { label: 'Livraison Première Couronne & IDF', priceHT: 85, freeAboveHT: null }
  };

  const state = {
    count: 45,
    format: 'cocktail18',
    drinks: new Set(['cafe', 'jus']),
    extras: new Set(['porcelaine']),
    zone: 'paris',
    company: '',
    date: '2027-02-18',
    slot: '11h45 – 12h15',
    dietary: ''
  };

  const headcountNumber = document.getElementById('headcountNumber');
  const headcountRange = document.getElementById('headcountRange');
  const quickCounts = document.getElementById('quickCounts');
  const maitreDetailText = document.getElementById('maitreDetailText');
  const maitrePriceText = document.getElementById('maitrePriceText');
  const parisCostLabel = document.getElementById('parisCostLabel');

  const proformaRefEl = document.getElementById('proformaRef');
  const metaCompanyEl = document.getElementById('metaCompany');
  const metaCountEl = document.getElementById('metaCount');
  const metaScheduleEl = document.getElementById('metaSchedule');
  const metaDietaryEl = document.getElementById('metaDietary');
  const proformaLinesEl = document.getElementById('proformaLines');
  const sumHTEl = document.getElementById('sumHT');
  const sumTVA10El = document.getElementById('sumTVA10');
  const sumTVA20El = document.getElementById('sumTVA20');
  const rowTVA20 = document.getElementById('rowTVA20');
  const sumTTCEl = document.getElementById('sumTTC');
  const unitCostDisplayEl = document.getElementById('unitCostDisplay');
  const actionFeedbackEl = document.getElementById('actionFeedback');

  const fmtEUR = (n) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(n);

  function formatShortDate(iso) {
    if (!iso) return 'Date à définir';
    const [y, m, d] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(y, m - 1, d));
  }

  let latestComputed = null;

  function computeAndRender() {
    const n = state.count;
    const fmt = FORMATS[state.format];

    // Maître d'hôtel scaling: 1 per 40 guests, 260 € HT each (4h)
    const staffCount = Math.max(1, Math.ceil(n / 40));
    const staffCostHT = staffCount * 260;
    maitreDetailText.textContent = `${staffCount} maître${staffCount > 1 ? 's' : ''} d'hôtel dédié${staffCount > 1 ? 's' : ''} (vacation 4h, mise en place & débarrassage) · TVA 20 %`;
    maitrePriceText.textContent = `+${staffCostHT} € HT`;

    const lines = [];
    lines.push({
      label: fmt.label,
      detail: `${fmtEUR(fmt.priceHT)} HT × ${n} pers.`,
      vat: fmt.vat,
      amountHT: fmt.priceHT * n
    });

    ['cafe', 'jus', 'vins', 'champagne'].forEach((key) => {
      if (!state.drinks.has(key)) return;
      const d = DRINKS[key];
      lines.push({
        label: d.label,
        detail: `${fmtEUR(d.priceHT)} HT × ${n} pers.`,
        vat: d.vat,
        amountHT: d.priceHT * n
      });
    });

    if (state.extras.has('porcelaine')) {
      lines.push({
        label: 'Vaisselle porcelaine zéro-déchet & reprise J+1',
        detail: `${fmtEUR(4.5)} HT × ${n} pers.`,
        vat: 0.20,
        amountHT: 4.5 * n
      });
    }

    if (state.extras.has('maitre')) {
      lines.push({
        label: `Maître${staffCount > 1 ? 's' : ''} d'hôtel & dressage sur site`,
        detail: `${staffCount} × vacation 4h`,
        vat: 0.20,
        amountHT: staffCostHT
      });
    }

    const subtotalBeforeDelivery = lines.reduce((acc, l) => acc + l.amountHT, 0);
    const zoneObj = ZONES[state.zone];
    const parisFree = subtotalBeforeDelivery >= ZONES.paris.freeAboveHT;
    parisCostLabel.textContent = parisFree
      ? 'Offerte (seuil 800 € HT atteint)'
      : '35 € HT (offert dès 800 € HT)';

    const deliveryCostHT =
      state.zone === 'paris' && parisFree ? 0 : zoneObj.priceHT;

    lines.push({
      label: zoneObj.label,
      detail: deliveryCostHT === 0 ? 'Franco de port Paris appliqué' : 'Véhicule électrique réfrigéré',
      vat: 0.20,
      amountHT: deliveryCostHT
    });

    let totalHT = 0;
    let tva10 = 0;
    let tva20 = 0;

    lines.forEach((l) => {
      totalHT += l.amountHT;
      if (l.vat === 0.10) tva10 += l.amountHT * 0.10;
      else tva20 += l.amountHT * 0.20;
    });

    const totalTTC = totalHT + tva10 + tva20;
    const refCode = `TH-${(state.date || '2027-02-18').replace(/-/g, '').slice(2, 6)}-${String(n).padStart(3, '0')}`;

    latestComputed = { refCode, lines, totalHT, tva10, tva20, totalTTC };

    proformaRefEl.textContent = refCode;
    metaCompanyEl.textContent = state.company.trim() || 'Entreprise (à préciser)';
    metaCountEl.textContent = `${n} collaborateurs`;
    metaScheduleEl.textContent = `${formatShortDate(state.date)} · ${state.slot}`;
    metaDietaryEl.textContent = state.dietary.trim() || 'Standard (adaptable J−1)';

    proformaLinesEl.innerHTML = lines
      .map(
        (l) => `
        <tr>
          <td>
            ${l.label}
            <span class="line-detail">${l.detail}</span>
          </td>
          <td class="num">${Math.round(l.vat * 100)} %</td>
          <td class="num">${l.amountHT === 0 ? 'Offert' : fmtEUR(l.amountHT)}</td>
        </tr>`
      )
      .join('');

    sumHTEl.textContent = fmtEUR(totalHT);
    sumTVA10El.textContent = fmtEUR(tva10);
    sumTVA20El.textContent = fmtEUR(tva20);
    rowTVA20.style.display = tva20 > 0 ? 'flex' : 'none';
    sumTTCEl.textContent = fmtEUR(totalTTC);
    unitCostDisplayEl.textContent = `${fmtEUR(totalHT / n)} HT · ${fmtEUR(totalTTC / n)} TTC`;
  }

  function setCount(val) {
    const clamped = Math.max(10, Math.min(300, Math.round(val)));
    state.count = clamped;
    headcountNumber.value = String(clamped);
    headcountRange.value = String(clamped);
    quickCounts.querySelectorAll('.count-chip').forEach((chip) => {
      chip.classList.toggle('is-active', Number(chip.dataset.count) === clamped);
    });
    computeAndRender();
  }

  headcountRange.addEventListener('input', () => setCount(Number(headcountRange.value)));
  headcountNumber.addEventListener('input', () => {
    const v = Number(headcountNumber.value);
    if (!Number.isNaN(v) && v >= 10 && v <= 300) {
      state.count = v;
      headcountRange.value = String(v);
      quickCounts.querySelectorAll('.count-chip').forEach((chip) => {
        chip.classList.toggle('is-active', Number(chip.dataset.count) === v);
      });
      computeAndRender();
    }
  });
  headcountNumber.addEventListener('blur', () => setCount(Number(headcountNumber.value) || 10));

  quickCounts.addEventListener('click', (e) => {
    const chip = e.target.closest('.count-chip');
    if (!chip) return;
    setCount(Number(chip.dataset.count));
  });

  function selectFormat(key) {
    if (!FORMATS[key]) return;
    state.format = key;
    document.querySelectorAll('input[name="format"]').forEach((r) => {
      r.checked = r.value === key;
      r.closest('.format-option').classList.toggle('is-selected', r.checked);
    });
    computeAndRender();
  }

  document.querySelectorAll('input[name="format"]').forEach((radio) => {
    radio.addEventListener('change', () => selectFormat(radio.value));
  });

  catalogueGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-format]');
    if (!btn) return;
    selectFormat(btn.dataset.selectFormat);
    document.getElementById('configurateur').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('input[name="drink"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.drinks.add(cb.value);
      else state.drinks.delete(cb.value);
      cb.closest('.check-option').classList.toggle('is-checked', cb.checked);
      computeAndRender();
    });
  });

  document.querySelectorAll('input[name="extra"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.extras.add(cb.value);
      else state.extras.delete(cb.value);
      cb.closest('.check-option').classList.toggle('is-checked', cb.checked);
      computeAndRender();
    });
  });

  document.querySelectorAll('input[name="zone"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.zone = radio.value;
      document.querySelectorAll('#zoneGroup .zone-card').forEach((card) => {
        card.classList.toggle('is-selected', card.querySelector('input').checked);
      });
      computeAndRender();
    });
  });

  document.getElementById('companyName').addEventListener('input', (e) => {
    state.company = e.target.value;
    computeAndRender();
  });

  document.getElementById('eventDateB2B').addEventListener('change', (e) => {
    state.date = e.target.value;
    computeAndRender();
  });

  document.getElementById('eventSlot').addEventListener('change', (e) => {
    state.slot = e.target.value;
    computeAndRender();
  });

  document.getElementById('dietaryNotes').addEventListener('input', (e) => {
    state.dietary = e.target.value;
    computeAndRender();
  });

  // Actions Pro-Forma
  document.getElementById('printProformaBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('copySummaryBtn').addEventListener('click', () => {
    if (!latestComputed) return;
    const { refCode, lines, totalHT, tva10, tva20, totalTTC } = latestComputed;
    const textLines = [
      `PRÉ-DEVIS LA TABLE DES HALLES (${refCode})`,
      `Client : ${state.company.trim() || 'À préciser'} | Effectif : ${state.count} pers.`,
      `Date : ${formatShortDate(state.date)} (${state.slot})`,
      '---',
      ...lines.map((l) => `- ${l.label} (${l.detail}) : ${l.amountHT === 0 ? 'Offert' : fmtEUR(l.amountHT)} HT [TVA ${Math.round(l.vat * 100)}%]`),
      '---',
      `Total HT : ${fmtEUR(totalHT)}`,
      `TVA 10 % : ${fmtEUR(tva10)} | TVA 20 % : ${fmtEUR(tva20)}`,
      `Total TTC : ${fmtEUR(totalTTC)} (${fmtEUR(totalTTC / state.count)} TTC / pers.)`
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textLines).then(() => {
        actionFeedbackEl.textContent = 'Récapitulatif copié dans le presse-papiers — prêt à coller dans un e-mail ou Teams/Slack.';
      }).catch(() => {
        actionFeedbackEl.textContent = 'Copie directe indisponible sur ce navigateur : utilisez le bouton Imprimer / PDF.';
      });
    } else {
      actionFeedbackEl.textContent = 'Copie directe indisponible : utilisez le bouton Imprimer / Exporter PDF Achats.';
    }
  });

  document.getElementById('requestOrderBtn').addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const el = document.getElementById('contactName');
      if (el) el.focus();
    }, 500);
  });

  // Formulaire de confirmation B2B
  const b2bConfirmForm = document.getElementById('b2bConfirmForm');
  const b2bFormStatus = document.getElementById('b2bFormStatus');

  b2bConfirmForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();

    if (!name || !email || !email.includes('@') || !phone) {
      b2bFormStatus.className = 'form-msg is-err';
      b2bFormStatus.textContent = 'Merci de renseigner votre nom, votre e-mail professionnel et votre téléphone.';
      return;
    }

    const ref = latestComputed ? latestComputed.refCode : 'TH-2027';
    b2bFormStatus.className = 'form-msg is-ok';
    b2bFormStatus.textContent = `Demande enregistrée (${ref}) pour ${name}. Un chargé de compte entreprises vous confirme la disponibilité du créneau sous 2 heures ouvrées.`;
    b2bConfirmForm.reset();
  });

  // Init
  renderCatalogue();
  computeAndRender();
})();
