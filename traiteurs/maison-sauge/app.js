/* ==========================================================================
   MAISON SAUGE — Interactive Menu Book, Live Reception Configurator & Motion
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

  /* ---------- 3. Interactive Seasonal Menu Book ---------- */
  const MENU_DATA = {
    cocktail: {
      title: 'Cocktail Dînatoire',
      price: '78 €',
      formulaKey: 'cocktail',
      photo: '../../assets/img/gal_catering_cocktail.jpg',
      photoAlt: 'Pièces cocktails salées et dressage Maison Sauge',
      orientation: 'landscape',
      noteClassic: '18 pièces salées & sucrées par convive, 2 ateliers minute animés par nos chefs, plateaux ardoise et laiton brossé.',
      noteVegetal: '18 pièces 100 % végétales de saison, 2 ateliers botaniques minute, jus réduits sans produit animal.',
      classic: [
        {
          chapter: 'Pièces Froides',
          count: '6 pièces',
          items: [
            { name: 'Tartare de bar de ligne au cédrat confit', detail: 'Sablé au sarrasin torréfié, huile d’aneth sauvage' },
            { name: 'Pressé de canard fermier & figue noire rôtie', detail: 'Pain d’épices au miel de châtaignier, poivre de Timut' },
            { name: 'Noix de Saint-Jacques de Granville marinée', detail: 'Crème crue au raifort frais, œufs de truite' }
          ]
        },
        {
          chapter: 'Pièces Chaudes & Ateliers Minute',
          count: '8 pièces',
          items: [
            { name: 'Croquette fondante de joue de bœuf braisée 18h', detail: 'Condiment moutarde violette de Brive, sauge frite' },
            { name: 'Atelier minute : Risotto Carnaroli à la truffe noire Melanosporum', detail: 'Servi dans sa meule de Parmesan 36 mois' },
            { name: 'Velouté de châtaigne d’Ardèche & lard de Colonnata', detail: 'Écume légère de céleri-rave' }
          ]
        },
        {
          chapter: 'Pièces Sucrées',
          count: '4 pièces',
          items: [
            { name: 'Tartelette fine poire Comice & fève tonka', detail: 'Pâte sucrée au beurre demi-sel de baratte' },
            { name: 'Chou craquelin praliné noisette du Piémont', detail: 'Cœur coulant fleur de sel' }
          ]
        }
      ],
      vegetal: [
        {
          chapter: 'Pièces Froides Végétales',
          count: '6 pièces',
          items: [
            { name: 'Tartare de betterave chioggia fumée au bois de hêtre', detail: 'Sablé sarrasin torréfié, crème d’amande au raifort', tag: '100 % Végétal' },
            { name: 'Millefeuille de céleri-rave & figue noire rôtie', detail: 'Pralin de graines de courge, vinaigre de sureau', tag: '100 % Végétal' },
            { name: 'Ceviche de cœur de palmier & agrumes de Corse', detail: 'Lait de tigre au yuzu, coriandre fraîche', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Pièces Chaudes & Ateliers Minute',
          count: '8 pièces',
          items: [
            { name: 'Croquette fondante de pleurotes rôtis & échalote confite', detail: 'Condiment moutarde violette, sauge croustillante', tag: '100 % Végétal' },
            { name: 'Atelier minute : Risotto Carnaroli aux cèpes & truffe noire', detail: 'Émulsion noisette torréfiée et jus de champignons corsé', tag: '100 % Végétal' },
            { name: 'Velouté de châtaigne d’Ardèche & huile de noix vierge', detail: 'Croutons au levain de petit épeautre', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Pièces Sucrées Végétales',
          count: '4 pièces',
          items: [
            { name: 'Tartelette poire Comice rôtie & fève tonka', detail: 'Pâte sablée à l’huile d’olive douce de Provence', tag: '100 % Végétal' },
            { name: 'Ganache montée chocolat noir 70 % & praliné noisette', detail: 'Tuile fine de grué de cacao', tag: '100 % Végétal' }
          ]
        }
      ]
    },

    diner: {
      title: 'Dîner Assis 4 Temps',
      price: '135 €',
      formulaKey: 'diner',
      photo: '../../assets/img/gal_catering_buffet.jpg',
      photoAlt: 'Assiette gastronomique dressée à la minute sur porcelaine blanche pour dîner assis 4 temps',
      orientation: 'landscape',
      noteClassic: 'Service à l’assiette synchronisé, pain au levain naturel et beurre demi-sel moulé, mignardises au café.',
      noteVegetal: 'Menu gastronomique 4 temps entièrement végétal, sauces montées aux huiles infusées et réductions de légumes rôtis.',
      classic: [
        {
          chapter: 'Mise en Bouche & Entrée',
          count: 'Temps 1 & 2',
          items: [
            { name: 'Royale de potimarron rôti, noisettes torréfiées & huile de truffe', detail: 'Servie tiède en tasse de porcelaine' },
            { name: 'Saint-Jacques snackées, mousseline de panais & beurre blanc au champagne', detail: 'Caviar d’Aquitaine et pousses de cerfeuil' }
          ]
        },
        {
          chapter: 'Plat Principal',
          count: 'Temps 3',
          items: [
            { name: 'Suprême de volaille jaune des Landes contisé à la truffe noire', detail: 'Jus court au vin jaune, millefeuille de topinambour et salsifis glacés' }
          ]
        },
        {
          chapter: 'Fromage & Dessert',
          count: 'Temps 4',
          items: [
            { name: 'Brie de Meaux affiné farci à la truffe & mesclun d’herbes', detail: 'Pain aux noix tiédi au four' },
            { name: 'Vacherin contemporain marron glacé, mandarine & meringue croquante', detail: 'Émulsion vanille bourbon de Madagascar' }
          ]
        }
      ],
      vegetal: [
        {
          chapter: 'Mise en Bouche & Entrée',
          count: 'Temps 1 & 2',
          items: [
            { name: 'Velouté de potimarron rôti, crème d’avoine infusée à la sauge', detail: 'Graines de courge caramélisées au sel fumé', tag: '100 % Végétal' },
            { name: 'Céleri-rave cuit en croûte de sel, truffe noire & noisette', detail: 'Émulsion légère au champagne et herbes fraîches', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Plat Principal',
          count: 'Temps 3',
          items: [
            { name: 'Pithiviers de champignons des bois, châtaignes & épinards tombés', detail: 'Jus végétal corsé au vin jaune, millefeuille de topinambour', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Assiette Affinée & Dessert',
          count: 'Temps 4',
          items: [
            { name: 'Affiné de noix de cajou au poivre noir & chutney de poire', detail: 'Pain au levain de seigle et noix', tag: '100 % Végétal' },
            { name: 'Poire pochée aux épices douces, crémeux chocolat noir & sorbet mandarine', detail: 'Meringue légère d’aquafaba à la vanille', tag: '100 % Végétal' }
          ]
        }
      ]
    },

    brunch: {
      title: 'Brunch du Lendemain',
      price: '54 €',
      formulaKey: 'diner_brunch',
      photo: '../../assets/img/gal_catering_table2.jpg',
      photoAlt: 'Table de brunch gastronomique et assiettes de saison Maison Sauge',
      orientation: 'landscape',
      noteClassic: 'Dressé en grandes tablées conviviales, comprenant boissons chaudes de spécialité, jus pressés à froid et boulangerie au levain.',
      noteVegetal: 'Grandes tablées 100 % végétales, laits végétaux barista, viennoiseries feuilletées au beurre végétal artisanal.',
      classic: [
        {
          chapter: 'Boulangerie & Matin',
          count: 'À discrétion',
          items: [
            { name: 'Croissants au beurre AOP, pains au chocolat & brioches feuilletées', detail: 'Confitures de verger cuites au chaudron, miel d’acacia' },
            { name: 'Œufs fermiers brouillés à la ciboulette & truite fumée maison', detail: 'Blini tiède au sarrasin et crème épaisse' }
          ]
        },
        {
          chapter: 'Pièces Salées & Salades de Saison',
          count: 'Buffet froid & chaud',
          items: [
            { name: 'Quiche fine aux poireaux fondants et Comté 24 mois', detail: 'Pâte brisée maison au beurre demi-sel' },
            { name: 'Salade de fenouil croquant, agrumes, burrata des Pouilles & pistaches', detail: 'Huile d’olive première pression à froid' }
          ]
        },
        {
          chapter: 'Douceurs & Boissons',
          count: 'Bar dédié',
          items: [
            { name: 'Salade de fruits d’hiver infusée à la verveine & financiers noisette', detail: 'Jus pressés minute orange-gingembre et pomme-céleri' }
          ]
        }
      ],
      vegetal: [
        {
          chapter: 'Boulangerie Végétale & Matin',
          count: 'À discrétion',
          items: [
            { name: 'Brioches tressées à la fleur d’oranger & pains au levain ancien', detail: 'Pâte à tartiner noisette maison, confitures de saison', tag: '100 % Végétal' },
            { name: 'Tofu soyeux brouillé au curcuma frais & carotte fumée façon gravlax', detail: 'Blini de sarrasin et crème citronnée à l’aneth', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Buffet Salé de Saison',
          count: 'Buffet froid & chaud',
          items: [
            { name: 'Tarte rustique aux poireaux caramélisés, amandes effilées & thym', detail: 'Pâte brisée à l’huile d’olive et farine T80', tag: '100 % Végétal' },
            { name: 'Salade de fenouil croquant, agrumes, stracciatella d’amande & pistaches', detail: 'Vinaigrette au miel de pissenlit', tag: '100 % Végétal' }
          ]
        },
        {
          chapter: 'Douceurs & Bar à Jus',
          count: 'Bar dédié',
          items: [
            { name: 'Granola maison aux graines torréfiées, yaourt coco & fruits rôtis', detail: 'Café de spécialité lait d’avoine barista, jus pressés à froid', tag: '100 % Végétal' }
          ]
        }
      ]
    }
  };

  let activeMenuKey = 'cocktail';
  let isVegetal = false;

  const menuPagesEl = document.getElementById('menu-pages');
  const menuTabs = document.querySelectorAll('.menu-tab');
  const vegetalToggle = document.getElementById('vegetal-toggle');
  const vegetalStatusLabel = document.getElementById('vegetal-status-label');
  const menuPhotoWrap = document.getElementById('menu-photo-wrap');
  const menuPhoto = document.getElementById('menu-photo');
  const menuDietBadge = document.getElementById('menu-diet-badge');
  const menuSummaryTitle = document.getElementById('menu-summary-title');
  const menuSummaryPrice = document.getElementById('menu-summary-price');
  const menuSummaryNote = document.getElementById('menu-summary-note');
  const selectMenuBtn = document.getElementById('select-menu-for-quote');

  function renderMenuBook() {
    const data = MENU_DATA[activeMenuKey];
    if (!data || !menuPagesEl) return;

    const chapters = isVegetal ? data.vegetal : data.classic;
    menuPagesEl.classList.add('is-swapping');

    window.setTimeout(() => {
      menuPagesEl.innerHTML = chapters
        .map(
          (chap) => `
          <div class="menu-chapter">
            <h3 class="menu-chapter-title">
              <span>${chap.chapter}</span>
              <span class="menu-chapter-count">${chap.count}</span>
            </h3>
            <ul class="dish-list">
              ${chap.items
                .map(
                  (item) => `
                <li class="dish-item">
                  <div>
                    <div class="dish-name">${item.name}</div>
                    <div class="dish-detail">${item.detail}</div>
                  </div>
                  ${item.tag ? `<span class="dish-tag">${item.tag}</span>` : ''}
                </li>`
                )
                .join('')}
            </ul>
          </div>`
        )
        .join('');
      menuPagesEl.classList.remove('is-swapping');
    }, 110);

    if (menuPhoto && menuPhotoWrap) {
      menuPhoto.src = data.photo;
      menuPhoto.alt = data.photoAlt;
      menuPhotoWrap.classList.toggle('is-portrait', data.orientation === 'portrait');
      menuPhotoWrap.classList.toggle('is-landscape', data.orientation === 'landscape');
    }

    if (menuSummaryTitle) menuSummaryTitle.textContent = data.title;
    if (menuSummaryPrice) menuSummaryPrice.textContent = data.price;
    if (menuSummaryNote) {
      menuSummaryNote.textContent = isVegetal ? data.noteVegetal : data.noteClassic;
    }
    if (menuDietBadge) {
      menuDietBadge.textContent = isVegetal ? 'Écriture 100 % Végétale' : 'Création de saison';
      menuDietBadge.classList.toggle('is-vegetal', isVegetal);
    }
    if (vegetalStatusLabel) {
      vegetalStatusLabel.textContent = isVegetal ? 'Mode 100 % Végétal actif' : 'Carte Classique';
    }
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeMenuKey = tab.dataset.menu;
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderMenuBook();
    });
  });

  if (vegetalToggle) {
    vegetalToggle.addEventListener('click', () => {
      isVegetal = !isVegetal;
      vegetalToggle.setAttribute('aria-checked', String(isVegetal));
      const cfgVegetal = document.getElementById('cfg-vegetal');
      if (cfgVegetal) {
        cfgVegetal.checked = isVegetal;
        computeProForma();
      }
      renderMenuBook();
    });
  }

  if (selectMenuBtn) {
    selectMenuBtn.addEventListener('click', () => {
      const data = MENU_DATA[activeMenuKey];
      if (!data) return;
      const targetRadio = document.querySelector(`input[name="formula"][value="${data.formulaKey}"]`);
      if (targetRadio) {
        targetRadio.checked = true;
        syncRadioVisuals('#formula-group');
      }
      const cfgVegetal = document.getElementById('cfg-vegetal');
      if (cfgVegetal) cfgVegetal.checked = isVegetal;
      computeProForma();
      const cfgSection = document.getElementById('configurateur');
      if (cfgSection) cfgSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderMenuBook();

  /* ---------- 4. Live Reception Configurator & Pro-Forma A4 ---------- */
  const guestSlider = document.getElementById('guest-slider');
  const guestCountVal = document.getElementById('guest-count-val');
  const eventTypeBtns = document.querySelectorAll('#event-type-group .seg-btn');
  const quickGuestBtns = document.querySelectorAll('.quick-guest');
  const cfgVegetalCheck = document.getElementById('cfg-vegetal');

  const pfClientInput = document.getElementById('pf-client');
  const pfDateInput = document.getElementById('pf-date');
  const pfVenueInput = document.getElementById('pf-venue');

  const outEventType = document.getElementById('out-event-type');
  const outGuests = document.getElementById('out-guests');
  const outClient = document.getElementById('out-client');
  const pfClientRow = document.getElementById('pf-client-row');
  const outDateVenue = document.getElementById('out-date-venue');
  const pfDateRow = document.getElementById('pf-date-row');
  const outPerGuestHt = document.getElementById('out-per-guest-ht');
  const outPerGuestTtc = document.getElementById('out-per-guest-ttc');
  const proformaLines = document.getElementById('proforma-lines');
  const outTotalHt = document.getElementById('out-total-ht');
  const outTva10 = document.getElementById('out-tva-10');
  const outTva20 = document.getElementById('out-tva-20');
  const outTotalTtc = document.getElementById('out-total-ttc');
  const pfToday = document.getElementById('pf-today');

  let selectedEventType = 'Dîner de Gala';

  if (pfToday) {
    pfToday.textContent = new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(new Date());
  }

  function formatEuro(amount) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function syncRadioVisuals(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    container.querySelectorAll('.choice-row').forEach((row) => {
      const input = row.querySelector('input[type="radio"]');
      row.classList.toggle('is-selected', Boolean(input && input.checked));
    });
  }

  function computeProForma() {
    const guests = Number(guestSlider ? guestSlider.value : 120);
    if (guestCountVal) guestCountVal.textContent = String(guests);
    if (outEventType) outEventType.textContent = selectedEventType;
    if (outGuests) outGuests.textContent = `${guests} personnes`;

    // Client optional meta
    const clientVal = pfClientInput ? pfClientInput.value.trim() : '';
    const dateVal = pfDateInput ? pfDateInput.value.trim() : '';
    const venueVal = pfVenueInput ? pfVenueInput.value.trim() : '';
    if (pfClientRow && outClient) {
      pfClientRow.hidden = !clientVal;
      outClient.textContent = clientVal;
    }
    const combinedDateVenue = [dateVal, venueVal].filter(Boolean).join(' · ');
    if (pfDateRow && outDateVenue) {
      pfDateRow.hidden = !combinedDateVenue;
      outDateVenue.textContent = combinedDateVenue;
    }

    const lines = [];

    // 1. Formula (TVA 10% restauration)
    const formulaInput = document.querySelector('input[name="formula"]:checked');
    if (formulaInput) {
      const unit = Number(formulaInput.dataset.price || 135);
      const isVeg = Boolean(cfgVegetalCheck && cfgVegetalCheck.checked);
      const label = formulaInput.dataset.label + (isVeg ? ' — Option 100 % Végétale' : '');
      lines.push({
        label,
        sub: `${guests} convives × ${unit} € HT`,
        taxRate: 0.10,
        ht: guests * unit
      });
    }

    // 2. Wine pairing
    const wineInput = document.querySelector('input[name="wine"]:checked');
    if (wineInput) {
      const unit = Number(wineInput.dataset.price || 0);
      const taxRate = Number(wineInput.dataset.tax || 0.20);
      lines.push({
        label: wineInput.dataset.label,
        sub: `${guests} convives × ${unit} € HT`,
        taxRate,
        ht: guests * unit
      });
    }

    // 3. Checkbox options
    document.querySelectorAll('.option-check input[type="checkbox"]').forEach((cb) => {
      if (!cb.checked) return;
      const mode = cb.dataset.mode;
      const price = Number(cb.dataset.price || 0);
      const taxRate = Number(cb.dataset.tax || 0.20);
      const nameEl = cb.closest('.option-check').querySelector('.option-name');
      const label = nameEl ? nameEl.textContent.trim() : 'Option';

      if (mode === 'per_guest') {
        lines.push({
          label,
          sub: `${guests} convives × ${price} € HT`,
          taxRate,
          ht: guests * price
        });
      } else {
        lines.push({
          label,
          sub: 'Forfait réception',
          taxRate,
          ht: price
        });
      }
    });

    let totalHt = 0;
    let tva10 = 0;
    let tva20 = 0;

    if (proformaLines) {
      proformaLines.innerHTML = lines
        .map((item) => {
          totalHt += item.ht;
          if (item.taxRate === 0.10) {
            tva10 += item.ht * 0.10;
          } else {
            tva20 += item.ht * 0.20;
          }
          const taxPct = Math.round(item.taxRate * 100);
          return `
            <tr>
              <td>
                ${item.label}
                <span class="line-sub">${item.sub}</span>
              </td>
              <td class="num">${taxPct} %</td>
              <td class="num">${formatEuro(item.ht)}</td>
            </tr>`;
        })
        .join('');
    }

    const totalTtc = totalHt + tva10 + tva20;
    const perGuestHt = totalHt / guests;
    const perGuestTtc = totalTtc / guests;

    if (outPerGuestHt) outPerGuestHt.textContent = `${formatEuro(perGuestHt)} HT`;
    if (outPerGuestTtc) outPerGuestTtc.textContent = `${formatEuro(perGuestTtc)} TTC`;
    if (outTotalHt) outTotalHt.textContent = formatEuro(totalHt);
    if (outTva10) outTva10.textContent = formatEuro(tva10);
    if (outTva20) outTva20.textContent = formatEuro(tva20);
    if (outTotalTtc) outTotalTtc.textContent = formatEuro(totalTtc);
  }

  eventTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedEventType = btn.dataset.event;
      eventTypeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      computeProForma();
    });
  });

  if (guestSlider) {
    guestSlider.addEventListener('input', computeProForma);
  }

  quickGuestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (guestSlider) {
        guestSlider.value = btn.dataset.guests;
        computeProForma();
      }
    });
  });

  document.querySelectorAll('input[name="formula"]').forEach((input) => {
    input.addEventListener('change', () => {
      syncRadioVisuals('#formula-group');
      computeProForma();
    });
  });

  document.querySelectorAll('input[name="wine"]').forEach((input) => {
    input.addEventListener('change', () => {
      syncRadioVisuals('#wine-group');
      computeProForma();
    });
  });

  document.querySelectorAll('.option-check input[type="checkbox"], #cfg-vegetal').forEach((cb) => {
    cb.addEventListener('change', computeProForma);
  });

  [pfClientInput, pfDateInput, pfVenueInput].forEach((el) => {
    if (el) el.addEventListener('input', computeProForma);
  });

  // Initialize radio visuals & totals
  syncRadioVisuals('#formula-group');
  syncRadioVisuals('#wine-group');
  computeProForma();

  // Print A4 Pro-Forma
  const printBtn = document.getElementById('btn-print-proforma');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Prefill tasting form from configurator
  const prefillTastingBtn = document.getElementById('btn-prefill-tasting');
  if (prefillTastingBtn) {
    prefillTastingBtn.addEventListener('click', () => {
      const notesEl = document.getElementById('f-notes');
      const dateEl = document.getElementById('f-date');
      const formulaInput = document.querySelector('input[name="formula"]:checked');
      const guests = guestSlider ? guestSlider.value : '120';
      const totalTtc = outTotalTtc ? outTotalTtc.textContent : '';
      if (notesEl && formulaInput) {
        const vegText = cfgVegetalCheck && cfgVegetalCheck.checked ? ' (100 % végétal)' : '';
        notesEl.value = `${selectedEventType} pour ${guests} convives — ${formulaInput.dataset.label}${vegText}. Estimation pro-forma : ${totalTtc}.`;
      }
      if (dateEl && pfDateInput && pfDateInput.value.trim()) {
        dateEl.value = pfDateInput.value.trim();
      }
    });
  }

  /* ---------- 5. Tasting Form Submission ---------- */
  const tastingForm = document.getElementById('tasting-form');
  const formFeedback = document.getElementById('form-feedback');

  if (tastingForm && formFeedback) {
    tastingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('f-name').value || '').trim();
      const email = (document.getElementById('f-email').value || '').trim();
      if (!name || !email || !email.includes('@')) {
        formFeedback.hidden = false;
        formFeedback.textContent = 'Merci de renseigner votre nom ainsi qu’une adresse email valide pour organiser la dégustation.';
        return;
      }
      formFeedback.hidden = false;
      formFeedback.textContent = `Merci ${name}. Votre demande de dégustation privée est enregistrée : notre directeur de réception vous contactera sous 24 heures ouvrées à l’adresse ${email}.`;
      tastingForm.reset();
    });
  }

  /* ---------- 6. Lenis Smooth Scroll & GSAP Editorial Motion ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => {
    if (prefersReduced) return;

    // Lenis
    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.15,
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

    // GSAP subtle entrance & hero parallax (never leaves content stuck invisible)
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

      document.querySelectorAll('.reveal-block').forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 26, opacity: 0.92 },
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
