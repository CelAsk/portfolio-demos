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
     CARTE DE SAISON INTERACTIVE
     ========================================================================= */
  const MENU_DATA = {
    'printemps-ete': {
      'Pièces Cocktail': [
        {
          title: 'Tartelette fine aux tomates anciennes & sablé parmesan',
          desc: 'Tomates cœur de bœuf et green zebra marinées à l’huile d’olive nouvelle, crème de chèvre frais de Banon et basilic citron.',
          origin: 'Maraîchers de Cavaillon & AOP Banon',
          allergens: 'Allergènes : gluten, lait',
          veg: true
        },
        {
          title: 'Ceviche de daurade royale à la pêche blanche',
          desc: 'Filet de ligne taillé minute, huile de verveine, zestes de citron jaune et fleur de sel de Camargue.',
          origin: 'Pêche de petit métier · Martigues',
          allergens: 'Allergènes : poisson',
          veg: false
        },
        {
          title: 'Fleur de courgette farcie à la brousse du Rove',
          desc: 'Beignet ultra-léger servi tiède, miel de lavande fine et menthe fraîche ciselée.',
          origin: 'Potager de la Durance · AOP Brousse du Rove',
          allergens: 'Allergènes : gluten, lait, œuf',
          veg: true
        },
        {
          title: 'Cromesquis d’agneau de Sisteron confit 14 heures',
          desc: 'Jus réduit au thym sauvage, mayonnaise légère à l’ail noir de la Drôme.',
          origin: 'IGP Agneau de Sisteron',
          allergens: 'Allergènes : gluten, œuf, moutarde',
          veg: false
        }
      ],
      'Entrées': [
        {
          title: 'Figues noires de Caromb rôties, burrata crémeuse & jambon cru',
          desc: 'Focaccia maison au romarin grillée au feu, émulsion d’huile d’olive AOP Vallée des Baux et vinaigre balsamique vieilli.',
          origin: 'Vergers de Caromb & Moulin Castelas',
          allergens: 'Allergènes : gluten, lait (version végétarienne sans jambon)',
          veg: false
        },
        {
          title: 'Carpaccio de melon charentais, asperges vertes & stracciatella',
          desc: 'Asperges croquantes de Mallemort, huile de pistache torréfiée, graines de fenouil sauvage et herbes du jardin.',
          origin: 'Ferme des Collines · Mallemort',
          allergens: 'Allergènes : lait, fruits à coque',
          veg: true
        },
        {
          title: 'Saint-Pierre de Méditerranée mariné, fenouil croquant & agrumes',
          desc: 'Bouillon glacé au safran du Luberon, huile vierge d’aneth et pickles d’oignons rouges.',
          origin: 'Criée de Port-de-Bouc',
          allergens: 'Allergènes : poisson',
          veg: false
        },
        {
          title: 'Artichauts violets poivrade en barigoule contemporaine',
          desc: 'Cœur fondant, tuile de pain au levain, coppa corse affinée ou noisettes torréfiées en option végétale.',
          origin: 'Maraîchage bio · Saint-Rémy-de-Provence',
          allergens: 'Allergènes : gluten, sulfites',
          veg: true
        }
      ],
      'Plats': [
        {
          title: 'Loup sauvage rôti sur peau, courgettes violon & vierge aux olives',
          desc: 'Écrasée de pommes de terre nouvelles à l’huile d’olive fruité vert, jus de bouillabaisse léger au safran.',
          origin: 'Méditerranée · Olives de Nyons',
          allergens: 'Allergènes : poisson, crustacés (jus)',
          veg: false
        },
        {
          title: 'Quasi de veau fermier cuit basse température, jus aux câpres & sauge',
          desc: 'Tian de légumes d’été confits au four à bois, mousseline de polenta crémeuse et olives taggiasche.',
          origin: 'Élevage fermier des Alpes de Haute-Provence',
          allergens: 'Allergènes : lait',
          veg: false
        },
        {
          title: 'Épaule d’agneau des Alpilles confite au brasero, aubergines fumées',
          desc: 'Caviar d’aubergine au tahini clair, pignons de pin dorés, jus court au romarin.',
          origin: 'Bergerie des Alpilles',
          allergens: 'Allergènes : sésame',
          veg: false
        },
        {
          title: 'Ravioles ouvertes aux girolles d’été, abricots rôtis & jus végétal',
          desc: 'Pâte fraîche roulée main, crème d’amande blanche de Provence, sauge frite et pignons.',
          origin: 'Cueillette Ventoux & Vergers du Vaucluse',
          allergens: 'Allergènes : gluten, fruits à coque · 100 % végétal',
          veg: true
        }
      ],
      'Pièces Montées & Desserts': [
        {
          title: 'Pièce montée traditionnelle de choux craquelin vanille Bourbon',
          desc: 'Choux garnis minute, caramel ambré tiré à la main, nougatine aux amandes de Provence et fleurs comestibles.',
          origin: 'Pâtisserie Maison Sauge · Claire Bastide',
          allergens: 'Allergènes : gluten, œuf, lait, fruits à coque',
          veg: true
        },
        {
          title: 'Pavlova craquante aux fraises de Carpentras & verveine fraîche',
          desc: 'Meringue suisse séchée lentement, chantilly légère au mascarpone et coulis de fruits rouges du matin.',
          origin: 'Fraise de Carpentras IGP',
          allergens: 'Allergènes : œuf, lait · Sans gluten',
          veg: true
        },
        {
          title: 'Tarte fine aux pêches blanches rôties & glace au lait d’amande',
          desc: 'Pâte feuilletée inversée au beurre de baratte, miel de garrigue et romarin infusé.',
          origin: 'Vergers de la Durance',
          allergens: 'Allergènes : gluten, lait, fruits à coque',
          veg: true
        },
        {
          title: 'Entremets signature abricot du Roussillon, pistache & fleur d’oranger',
          desc: 'Biscuit moelleux à la pistache verte, compotée d’abricots acidulée et mousse légère.',
          origin: 'Atelier L’Isle-sur-la-Sorgue',
          allergens: 'Allergènes : gluten, œuf, lait, fruits à coque',
          veg: true
        }
      ],
      'Brunch du Lendemain': [
        {
          title: 'Boulangerie matinale & fougasses provençales tièdes',
          desc: 'Croissants au beurre AOP, pains au levain naturel, fougasses aux olives noires et confitures de figues maison.',
          origin: 'Boulangerie partenaire d’Avignon',
          allergens: 'Allergènes : gluten, lait, œuf',
          veg: true
        },
        {
          title: 'Grandes salades du potager & œufs fermiers brouillés minute',
          desc: 'Salade de tomates anciennes et pastèque, taboulé d’herbes fraîches, œufs bio à la ciboulette et truffe d’été.',
          origin: 'Ferme des Collines · Vaucluse',
          allergens: 'Allergènes : œuf, gluten (selon salades)',
          veg: true
        },
        {
          title: 'Plateau de fromages affinés du Ventoux & charcuteries artisanales',
          desc: 'Banon en feuille de châtaignier, tomme de brebis, jambon blanc truffé et saucisson sec de pays.',
          origin: 'Fromagerie Lou Canesteou',
          allergens: 'Allergènes : lait',
          veg: false
        },
        {
          title: 'Bar à jus pressés à froid & café de spécialité',
          desc: 'Jus d’abricot-romarin, pastèque-menthe, citronnade maison peu sucrée et espresso fraîchement moulu.',
          origin: 'Torréfaction artisanale · Luberon',
          allergens: 'Sans allergènes majeurs · 100 % végétal',
          veg: true
        }
      ]
    },
    'automne-hiver': {
      'Pièces Cocktail': [
        {
          title: 'Velouté de potimarron rôti, noisettes du Piémont & crème de châtaigne',
          desc: 'Servi chaud en tasse de grès, huile de noisette vierge et copeaux de comté 24 mois.',
          origin: 'Potagers du Luberon',
          allergens: 'Allergènes : lait, fruits à coque',
          veg: true
        },
        {
          title: 'Blinis de sarrasin, truite fumée de l’Isle & crème raifort',
          desc: 'Truite élevée en eau de source de la Sorgue, œufs de truite et aneth frais.',
          origin: 'Pisciculture de la Sorgue',
          allergens: 'Allergènes : poisson, lait, œuf · Sans gluten',
          veg: false
        },
        {
          title: 'Feuilleté fin aux cèpes, persil plat & beurre demi-sel',
          desc: 'Pâte feuilletée pur beurre dorée juste avant l’envoi, duxelles forestière parfumée à l’échalote.',
          origin: 'Cueillette Cévennes & Ventoux',
          allergens: 'Allergènes : gluten, lait, œuf',
          veg: true
        },
        {
          title: 'Brioche toastée au foie gras de canard mi-cuit & chutney de coing',
          desc: 'Poivre long torréfié et fleur de sel, pain brioché maison.',
          origin: 'Ferme du Sud-Ouest · Coings de Provence',
          allergens: 'Allergènes : gluten, lait, œuf',
          veg: false
        }
      ],
      'Entrées': [
        {
          title: 'Noix de Saint-Jacques snackées, mousseline de céleri & truffe noire',
          desc: 'Émulsion au beurre noisette, éclats de châtaignes glacées et lamelles de tuber melanosporum.',
          origin: 'Pêche normande & Truffières de Richerenches',
          allergens: 'Allergènes : mollusques, lait',
          veg: false
        },
        {
          title: 'Tarte fine d’oignons doux des Cévennes confits & chèvre cendré',
          desc: 'Pâte brisée au petit épeautre de Haute-Provence, jeunes pousses amères et huile de noix.',
          origin: 'AOP Oignon doux des Cévennes',
          allergens: 'Allergènes : gluten, lait, fruits à coque',
          veg: true
        },
        {
          title: 'Pressé de volaille fermière, artichauts poivrade & vinaigrette truffée',
          desc: 'Pickles de moutarde ancienne et pain de campagne grillé au feu de bois.',
          origin: 'Volaille fermière de la Drôme',
          allergens: 'Allergènes : moutarde, gluten',
          veg: false
        },
        {
          title: 'Risotto de petit épeautre de Sault aux champignons des bois',
          desc: 'Bouillon de légumes rôtis infusé au thym, copeaux de vieux parmesan ou levure maltée en version végétale.',
          origin: 'IGP Petit Épeautre de Haute-Provence',
          allergens: 'Allergènes : gluten, lait (option végétale)',
          veg: true
        }
      ],
      'Plats': [
        {
          title: 'Suprême de pintade fermière rôti, jus corsé aux morilles & courge butternut',
          desc: 'Gratin dauphinois finement tranché à la muscade, légumes racines glacés au miel de châtaignier.',
          origin: 'Élevage plein air · Drôme Provençale',
          allergens: 'Allergènes : lait',
          veg: false
        },
        {
          title: 'Filet de bœuf charolais maturé, sauce Châteauneuf-du-Pape & échalotes confites',
          desc: 'Mille-feuille de pommes de terre fondantes, jeunes carottes fanes rôties au beurre sauge.',
          origin: 'Boucherie artisanale d’Avignon',
          allergens: 'Allergènes : lait, sulfites',
          veg: false
        },
        {
          title: 'Dos de cabillaud nacré, crème de topinambour & beurre blanc aux agrumes',
          desc: 'Poireaux crayons fondants, huile verte de persil et éclats de noisettes.',
          origin: 'Pêche durable Atlantique Nord-Est',
          allergens: 'Allergènes : poisson, lait, fruits à coque',
          veg: false
        },
        {
          title: 'Pithiviers végétal de potimarron, châtaignes & truffe noire du Vaucluse',
          desc: 'Feuilletage croustillant doré minute, jus végétal réduit au vin rouge et poivre de Timut.',
          origin: 'Truffières de Carpentras',
          allergens: 'Allergènes : gluten, sulfites · 100 % végétal',
          veg: true
        }
      ],
      'Pièces Montées & Desserts': [
        {
          title: 'Pièce montée de choux praliné noisette & caramel beurre salé',
          desc: 'Garnie avant le service, nougatine croquante aux noisettes torréfiées.',
          origin: 'Pâtisserie Maison Sauge · Claire Bastide',
          allergens: 'Allergènes : gluten, œuf, lait, fruits à coque',
          veg: true
        },
        {
          title: 'Poire Comice pochée aux épices douces, crémeux chocolat grand cru 70 %',
          desc: 'Sablé cacao fleur de sel et glace vanille de Madagascar.',
          origin: 'Vergers du Comtat · Chocolaterie Valrhona',
          allergens: 'Allergènes : gluten, œuf, lait',
          veg: true
        },
        {
          title: 'Mont-Blanc revisité à la châtaigne d’Ardèche & mandarine confite',
          desc: 'Meringue légère, vermicelles de marron peu sucrés et sorbet agrumes.',
          origin: 'AOP Châtaigne d’Ardèche',
          allergens: 'Allergènes : œuf, lait · Sans gluten',
          veg: true
        },
        {
          title: 'Tarte tatin de pommes du Lubéron servie tiède, crème crue',
          desc: 'Caramel blond, pâte feuilletée croustillante et pointe de cannelle.',
          origin: 'Vergers de Pertuis',
          allergens: 'Allergènes : gluten, lait',
          veg: true
        }
      ],
      'Brunch du Lendemain': [
        {
          title: 'Viennoiseries chaudes, brioche feuilletée & pâte à tartiner noisette maison',
          desc: 'Accompagnées de pains aux noix, beurre demi-sel de baratte et miel de lavande.',
          origin: 'Boulangerie partenaire d’Avignon',
          allergens: 'Allergènes : gluten, lait, œuf, fruits à coque',
          veg: true
        },
        {
          title: 'Œufs cocotte aux champignons de saison & velouté de courge',
          desc: 'Préparés minute, mouillettes de pain au levain grillé et herbes fraîches.',
          origin: 'Œufs bio du Vaucluse',
          allergens: 'Allergènes : œuf, lait, gluten',
          veg: true
        },
        {
          title: 'Fromages de montagne & charcuteries de pays',
          desc: 'Comté 24 mois, Saint-Marcellin affiné, terrine de campagne maison et pickles.',
          origin: 'Artisans Drôme & Vaucluse',
          allergens: 'Allergènes : lait, moutarde',
          veg: false
        },
        {
          title: 'Chocolat chaud grand cru, jus pomme-gingembre & thés d’origine',
          desc: 'Infusions bio de Provence, jus de pommes pressées des Alpes et café de spécialité.',
          origin: 'Torréfaction artisanale · Luberon',
          allergens: 'Allergènes : lait (chocolat chaud, option avoine)',
          veg: true
        }
      ]
    }
  };

  let activeSeason = 'printemps-ete';
  let activeCategory = 'Pièces Cocktail';
  let vegOnly = false;

  const menuCategoriesEl = document.getElementById('menuCategories');
  const menuBoardEl = document.getElementById('menuBoard');
  const vegOnlyToggle = document.getElementById('vegOnlyToggle');

  function renderCategories() {
    const categories = Object.keys(MENU_DATA[activeSeason]);
    if (!categories.includes(activeCategory)) {
      activeCategory = categories[0];
    }
    menuCategoriesEl.innerHTML = categories
      .map((cat) => {
        const isActive = cat === activeCategory;
        return `<button type="button" class="cat-tab${isActive ? ' is-active' : ''}" role="tab" aria-selected="${isActive}" data-cat="${cat}">${cat}</button>`;
      })
      .join('');
  }

  function renderDishes() {
    const dishes = MENU_DATA[activeSeason][activeCategory] || [];
    const filtered = vegOnly ? dishes.filter((d) => d.veg) : dishes;

    if (filtered.length === 0) {
      menuBoardEl.innerHTML = `<div class="menu-empty">Toutes nos créations de cette rubrique peuvent être déclinées en version végétale sur demande lors de la dégustation.</div>`;
      return;
    }

    menuBoardEl.innerHTML = filtered
      .map(
        (dish) => `
        <article class="dish-item">
          <div class="dish-header">
            <h3 class="dish-title">${dish.title}</h3>
            ${dish.veg ? '<span class="dish-badge">Végétal / Végé</span>' : ''}
          </div>
          <p class="dish-desc">${dish.desc}</p>
          <div class="dish-meta">
            <span class="dish-origin">${dish.origin}</span>
            <span class="dish-allergens">${dish.allergens}</span>
          </div>
        </article>`
      )
      .join('');
  }

  document.querySelectorAll('.season-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSeason = btn.dataset.season;
      document.querySelectorAll('.season-tab').forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCategories();
      renderDishes();
    });
  });

  menuCategoriesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategories();
    renderDishes();
  });

  vegOnlyToggle.addEventListener('change', () => {
    vegOnly = vegOnlyToggle.checked;
    renderDishes();
  });

  renderCategories();
  renderDishes();

  /* =========================================================================
     CONFIGURATEUR DE PRÉ-DEVIS MARIAGE & RÉCEPTION 2027
     ========================================================================= */
  const BOOKED_DATES_2027 = new Set([
    '2027-05-15', '2027-05-29', '2027-06-05', '2027-06-12', '2027-06-26',
    '2027-07-03', '2027-07-10', '2027-07-17', '2027-07-24',
    '2027-08-14', '2027-09-04', '2027-09-18'
  ]);

  const OPTION_DATES_2027 = new Set([
    '2027-05-22', '2027-07-31', '2027-08-28', '2027-09-11', '2027-10-02'
  ]);

  const EVENT_LABELS = {
    mariage: 'Mariage',
    bapteme: 'Baptême & Anniversaire',
    privee: 'Réception Privée'
  };

  const FORMULAS = {
    classique: { label: 'Cocktail 14 p. + Dîner 3 temps', priceHT: 98, vat: 0.10 },
    gastronomique: { label: 'Cocktail 18 p. + Dîner Gastro 4 temps', priceHT: 128, vat: 0.10 },
    brasero: { label: 'Buffet Provençal & Brasero', priceHT: 82, vat: 0.10 }
  };

  const WORKSHOPS = {
    jambon: { label: 'Atelier Découpe Jambon Bellota', priceHT: 12, vat: 0.10 },
    burrata: { label: 'Atelier Bar à Burrata & Figues', priceHT: 9, vat: 0.10 },
    huitres: { label: 'Atelier Écailler Huîtres de Bouzigues', priceHT: 14, vat: 0.10 }
  };

  const SERVICES = {
    brunch: { label: 'Brunch provençal du lendemain', priceHT: 34, vat: 0.10 },
    artsTable: { label: 'Arts de la table & nappage lin', priceHT: 16, vat: 0.20 },
    vins: { label: 'Accord vins de Provence & Rhône', priceHT: 29, vat: 0.20 }
  };

  const state = {
    eventType: 'mariage',
    date: '2027-06-19',
    guests: 110,
    formula: 'classique',
    workshops: new Set(),
    services: new Set(['artsTable', 'personnel'])
  };

  const eventDateInput = document.getElementById('eventDate');
  const availabilityBox = document.getElementById('availabilityBox');
  const guestRange = document.getElementById('guestRange');
  const guestOutput = document.getElementById('guestOutput');
  const guestMinus = document.getElementById('guestMinus');
  const guestPlus = document.getElementById('guestPlus');
  const staffPriceHint = document.getElementById('staffPriceHint');

  const quoteRefEl = document.getElementById('quoteRef');
  const summaryEventTypeEl = document.getElementById('summaryEventType');
  const summaryDateEl = document.getElementById('summaryDate');
  const summaryGuestsEl = document.getElementById('summaryGuests');
  const summaryAvailEl = document.getElementById('summaryAvail');
  const quoteLinesEl = document.getElementById('quoteLines');
  const totalHTEl = document.getElementById('totalHT');
  const tva10El = document.getElementById('tva10');
  const tva20El = document.getElementById('tva20');
  const tva20Row = document.getElementById('tva20Row');
  const totalTTCEl = document.getElementById('totalTTC');
  const perGuestDisplayEl = document.getElementById('perGuestDisplay');
  const tastingRecapBox = document.getElementById('tastingRecapBox');

  const fmtEuro = (val) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(Math.round(val));

  const fmtEuroPrecise = (val) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);

  function formatDateFR(iso) {
    if (!iso) return 'Date à définir';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const str = new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(dt);
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function findNearbyAvailableSaturdays(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const base = new Date(y, m - 1, d);
    const results = [];
    for (let offset = -28; offset <= 42 && results.length < 3; offset += 1) {
      if (offset === 0) continue;
      const cand = new Date(base);
      cand.setDate(base.getDate() + offset);
      if (cand.getFullYear() !== 2027) continue;
      if (cand.getDay() !== 6) continue; // Samedi
      const candIso = `${cand.getFullYear()}-${String(cand.getMonth() + 1).padStart(2, '0')}-${String(cand.getDate()).padStart(2, '0')}`;
      if (!BOOKED_DATES_2027.has(candIso) && !OPTION_DATES_2027.has(candIso)) {
        results.push(candIso);
      }
    }
    return results;
  }

  function getDateStatus(iso) {
    if (!iso) return { code: 'available', short: 'À confirmer' };
    if (BOOKED_DATES_2027.has(iso)) {
      return { code: 'booked', short: 'Déjà réservée' };
    }
    if (OPTION_DATES_2027.has(iso)) {
      return { code: 'option', short: 'Option en cours' };
    }
    return { code: 'available', short: 'Disponible' };
  }

  function renderAvailability() {
    const status = getDateStatus(state.date);
    const formatted = formatDateFR(state.date);
    availabilityBox.className = 'availability-box';

    if (status.code === 'available') {
      availabilityBox.classList.add('is-available');
      availabilityBox.innerHTML = `
        <span class="avail-title">Date disponible — ${formatted}</span>
        <span>Notre brigade est libre à cette date. Vous pouvez poser une option gratuite de 7 jours suite à votre demande de dégustation.</span>
      `;
    } else if (status.code === 'option') {
      const nearby = findNearbyAvailableSaturdays(state.date);
      availabilityBox.classList.add('is-option');
      availabilityBox.innerHTML = `
        <span class="avail-title">Option en cours — ${formatted}</span>
        <span>Une option est actuellement posée (échéance sous 5 jours). Vous pouvez vous inscrire en liste prioritaire ou sélectionner un samedi libre proche :</span>
        <div class="avail-suggestions">
          ${nearby.map((d) => `<button type="button" class="suggest-btn" data-suggest="${d}">${formatDateFR(d)}</button>`).join('')}
        </div>
      `;
    } else {
      const nearby = findNearbyAvailableSaturdays(state.date);
      availabilityBox.classList.add('is-booked');
      availabilityBox.innerHTML = `
        <span class="avail-title">Date déjà réservée — ${formatted}</span>
        <span>Maison Sauge n'assure qu'une seule réception par jour. Voici nos samedis disponibles les plus proches :</span>
        <div class="avail-suggestions">
          ${nearby.map((d) => `<button type="button" class="suggest-btn" data-suggest="${d}">${formatDateFR(d)}</button>`).join('')}
        </div>
      `;
    }

    document.querySelectorAll('.date-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.date === state.date);
    });
  }

  function computeStaffCostHT(guests) {
    // 1 Maître d'hôtel (440 €) + 1 serveur / 15 convives (290 €) + brigade cuisine (2 chefs + 1 chef suppl. / 70 convives à 360 €)
    const waiters = Math.max(2, Math.ceil(guests / 15));
    const chefs = 2 + Math.floor(guests / 70);
    const total = 440 + waiters * 290 + chefs * 360;
    return {
      total,
      detail: `1 MdH, ${waiters} serv., ${chefs} cuis.`
    };
  }

  function updateQuote() {
    const guests = state.guests;
    const formula = FORMULAS[state.formula];
    const staff = computeStaffCostHT(guests);
    staffPriceHint.textContent = `+${fmtEuro(staff.total)} HT (${staff.detail})`;

    const lines = [];
    lines.push({
      label: formula.label,
      sub: `${formula.priceHT} € HT × ${guests} pers.`,
      base: `${guests} pers.`,
      amountHT: formula.priceHT * guests,
      vat: formula.vat
    });

    state.workshops.forEach((key) => {
      const w = WORKSHOPS[key];
      if (!w) return;
      lines.push({
        label: w.label,
        sub: `${w.priceHT} € HT × ${guests} pers.`,
        base: `${guests} pers.`,
        amountHT: w.priceHT * guests,
        vat: w.vat
      });
    });

    ['brunch', 'artsTable', 'vins'].forEach((key) => {
      if (!state.services.has(key)) return;
      const s = SERVICES[key];
      lines.push({
        label: s.label,
        sub: `${s.priceHT} € HT × ${guests} pers.`,
        base: `${guests} pers.`,
        amountHT: s.priceHT * guests,
        vat: s.vat
      });
    });

    if (state.services.has('personnel')) {
      lines.push({
        label: 'Personnel de salle & brigade cuisine',
        sub: staff.detail,
        base: 'Forfait 10h',
        amountHT: staff.total,
        vat: 0.20
      });
    }

    let totalHT = 0;
    let tva10 = 0;
    let tva20 = 0;

    lines.forEach((line) => {
      totalHT += line.amountHT;
      if (line.vat === 0.10) {
        tva10 += line.amountHT * 0.10;
      } else {
        tva20 += line.amountHT * 0.20;
      }
    });

    const totalTTC = totalHT + tva10 + tva20;
    const perGuestHT = totalHT / guests;
    const perGuestTTC = totalTTC / guests;

    const refSuffix = (state.date || '2027-06-19').replace(/-/g, '').slice(2);
    quoteRefEl.textContent = `Réf. MS-${refSuffix}-${guests}`;

    const dateStatus = getDateStatus(state.date);
    summaryEventTypeEl.textContent = EVENT_LABELS[state.eventType];
    summaryDateEl.textContent = formatDateFR(state.date);
    summaryGuestsEl.textContent = `${guests} personnes`;
    summaryAvailEl.textContent = dateStatus.short;

    quoteLinesEl.innerHTML = lines
      .map(
        (l) => `
        <tr>
          <td>
            ${l.label}
            <span class="quote-line-sub">${l.sub}</span>
          </td>
          <td class="num">${l.base}</td>
          <td class="num">${fmtEuro(l.amountHT)}</td>
        </tr>`
      )
      .join('');

    totalHTEl.textContent = fmtEuro(totalHT);
    tva10El.textContent = fmtEuro(tva10);
    tva20El.textContent = fmtEuro(tva20);
    tva20Row.style.display = tva20 > 0 ? 'flex' : 'none';
    totalTTCEl.textContent = fmtEuro(totalTTC);
    perGuestDisplayEl.textContent = `${fmtEuroPrecise(perGuestHT)} HT · ${fmtEuroPrecise(perGuestTTC)} TTC`;

    // Sync tasting recap
    const selectedExtras = [
      ...Array.from(state.workshops).map((k) => WORKSHOPS[k].label),
      ...Array.from(state.services).map((k) =>
        k === 'personnel' ? `Personnel (${staff.detail})` : SERVICES[k].label
      )
    ];

    tastingRecapBox.innerHTML = `
      <span class="tasting-recap-title">Pré-devis joint à votre demande (${quoteRefEl.textContent})</span>
      <strong>${EVENT_LABELS[state.eventType]} · ${formatDateFR(state.date)} · ${guests} convives</strong><br>
      Formule : ${formula.label}<br>
      ${selectedExtras.length ? `Options : ${selectedExtras.join(', ')}<br>` : ''}
      Estimation actuelle : <strong>${fmtEuro(totalHT)} HT</strong> soit <strong>${fmtEuro(totalTTC)} TTC</strong> (${fmtEuroPrecise(perGuestTTC)} TTC / convive).
    `;
  }

  // Event listeners — Configurator
  document.querySelectorAll('input[name="eventType"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.eventType = radio.value;
      document.querySelectorAll('#eventTypeGroup .choice-card').forEach((card) => {
        card.classList.toggle('is-selected', card.querySelector('input').checked);
      });
      updateQuote();
    });
  });

  eventDateInput.addEventListener('change', () => {
    if (eventDateInput.value) {
      state.date = eventDateInput.value;
      renderAvailability();
      updateQuote();
    }
  });

  document.getElementById('quickDateList').addEventListener('click', (e) => {
    const chip = e.target.closest('.date-chip');
    if (!chip) return;
    state.date = chip.dataset.date;
    eventDateInput.value = state.date;
    renderAvailability();
    updateQuote();
  });

  availabilityBox.addEventListener('click', (e) => {
    const btn = e.target.closest('.suggest-btn');
    if (!btn) return;
    state.date = btn.dataset.suggest;
    eventDateInput.value = state.date;
    renderAvailability();
    updateQuote();
  });

  function setGuests(val) {
    const clamped = Math.max(30, Math.min(250, Math.round(val / 5) * 5));
    state.guests = clamped;
    guestRange.value = String(clamped);
    guestOutput.textContent = String(clamped);
    updateQuote();
  }

  guestRange.addEventListener('input', () => setGuests(Number(guestRange.value)));
  guestMinus.addEventListener('click', () => setGuests(state.guests - 5));
  guestPlus.addEventListener('click', () => setGuests(state.guests + 5));

  document.querySelectorAll('input[name="formula"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.formula = radio.value;
      document.querySelectorAll('#formulaGroup .formula-card').forEach((card) => {
        card.classList.toggle('is-selected', card.querySelector('input').checked);
      });
      updateQuote();
    });
  });

  document.querySelectorAll('input[name="workshop"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.workshops.add(cb.value);
      else state.workshops.delete(cb.value);
      cb.closest('.option-card').classList.toggle('is-checked', cb.checked);
      updateQuote();
    });
  });

  document.querySelectorAll('input[name="service"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.services.add(cb.value);
      else state.services.delete(cb.value);
      cb.closest('.option-card').classList.toggle('is-checked', cb.checked);
      updateQuote();
    });
  });

  document.getElementById('printQuoteBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('openTastingBtn').addEventListener('click', () => {
    document.getElementById('degustation').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameInput = document.getElementById('clientName');
      if (nameInput) nameInput.focus();
    }, 550);
  });

  /* =========================================================================
     FORMULAIRE DEMANDE DE DÉGUSTATION
     ========================================================================= */
  const tastingForm = document.getElementById('tastingForm');
  const tastingStatus = document.getElementById('tastingStatus');

  tastingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();

    if (!name || !email || !email.includes('@') || !phone) {
      tastingStatus.className = 'form-status is-error';
      tastingStatus.textContent = 'Merci de renseigner votre nom, une adresse e-mail valide et votre numéro de téléphone.';
      return;
    }

    tastingStatus.className = 'form-status is-success';
    tastingStatus.textContent = `Merci ${name}. Votre dossier (${quoteRefEl.textContent}) est enregistré : notre responsable réceptions vous rappelle sous 24h ouvrées pour fixer votre dégustation privée à L'Isle-sur-la-Sorgue.`;
    tastingForm.reset();
  });

  // Initial render
  renderAvailability();
  updateQuote();
})();
