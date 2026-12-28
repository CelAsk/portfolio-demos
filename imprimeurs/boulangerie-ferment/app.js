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

  /* ---------- Data: Carte du Fournil ---------- */
  const MENU_DATA = {
    pains: [
      {
        id: 'tourte-campagne',
        name: 'Tourte de campagne au levain',
        price: 5.40,
        meta: '800 g · Blé T80 & seigle sur meule',
        desc: 'Notre pain signature à fermentation 30 heures. Croûte bien cuite et mie crème, idéale avec les fromages de Savoie.'
      },
      {
        id: 'baguette-tradition',
        name: 'Baguette de tradition au levain',
        price: 1.45,
        meta: '250 g · Farine Label Rouge & levain liquide',
        desc: 'Pointage long en bac, façonnage à la main et cuisson régulière sur sole jusqu’à 17h30.'
      },
      {
        id: 'batard-graines',
        name: 'Bâtard aux cinq graines torréfiées',
        price: 4.60,
        meta: '500 g · Lin brun, tournesol, courge, sésame, pavot',
        desc: 'Graines trempées la veille pour garder une mie fondante et un parfum toasté très franc.'
      },
      {
        id: 'seigle-fermier',
        name: 'Pain de seigle fermier',
        price: 4.80,
        meta: '550 g · 85 % seigle biologique',
        desc: 'Mie dense et aromatique, notes de miel de châtaignier. Conservation cinq jours dans un linge.'
      },
      {
        id: 'khorasan-ancien',
        name: 'Pavé de blé ancien Khorasan',
        price: 5.90,
        meta: '600 g · Blé ancien bio · Faible en gluten moderne',
        desc: 'Mie dorée aux arômes de noisette douce, hydratée à 78 % pour une grande digestibilité.'
      },
      {
        id: 'focaccia-romarin',
        name: 'Focaccia huile d’olive & romarin',
        price: 4.20,
        meta: 'Part 280 g · Huile d’olive vierge extra & fleur de sel',
        desc: 'Pâte très hydratée au levain doux, romarin frais du jardin et sel de Camargue.'
      }
    ],
    viennoiseries: [
      {
        id: 'croissant-aop',
        name: 'Croissant pur beurre AOP',
        price: 1.70,
        meta: 'Beurre de baratte Charentes-Poitou',
        desc: 'Feuilletage lent sur trois jours, alvéolage aérien et croûte fine qui s’effeuille.'
      },
      {
        id: 'pain-chocolat',
        name: 'Pain au chocolat noir 70 %',
        price: 1.85,
        meta: 'Deux bâtons chocolat Valrhona',
        desc: 'Même pâte levée feuilletée au levain doux, équilibre juste entre beurre et cacao.'
      },
      {
        id: 'brioche-feuilletee',
        name: 'Brioche feuilletée vanille Bourbon',
        price: 3.40,
        meta: 'Œufs plein air de Haute-Savoie',
        desc: 'Cuite en cercle individuel pour un pourtour caramélisé et un cœur filant.'
      },
      {
        id: 'escargot-pistache',
        name: 'Roulé pistache & fleur d’oranger',
        price: 3.20,
        meta: 'Crème diplomate pistache torréfiée',
        desc: 'Pâte briochée feuilletée garnie de crème maison à la pistache de Sicile.'
      },
      {
        id: 'chausson-pommes',
        name: 'Chausson aux pommes de Savoie',
        price: 2.90,
        meta: 'Compotée maison en morceaux · IGP Savoie',
        desc: 'Feuilletage inversé doré au four, pommes Reinette cuites longuement à la vanille.'
      },
      {
        id: 'kouign-amann',
        name: 'Kouign-amann individuel',
        price: 3.10,
        meta: 'Beurre demi-sel & sucre de canne blond',
        desc: 'Caramélisé à cœur en moule fonte, servi tiède dès 8h00.'
      }
    ],
    patisseries: [
      {
        id: 'flan-vanille',
        name: 'Flan pâtissier à la vanille de Madagascar',
        price: 4.20,
        meta: 'La part · Pâte feuilletée inversée',
        desc: 'Appareil crémeux infusé à la gousse entière pendant 12 heures, cuisson vive en fin de four.'
      },
      {
        id: 'tarte-poires-amandes',
        name: 'Tarte fine aux poires & crème d’amande',
        price: 4.50,
        meta: 'La part · Poires de saison & amandes brutes',
        desc: 'Pâte sucrée au sarrasin torréfié, crème d’amande légère et poires fondantes.'
      },
      {
        id: 'paris-annecy',
        name: 'Paris-Annecy praliné noisette',
        price: 5.20,
        meta: 'Individuel · Praliné maison 60 % noisettes',
        desc: 'Chou craquelin, mousseline praliné et cœur coulant aux noisettes du Piémont.'
      },
      {
        id: 'tarte-partager',
        name: 'Tarte boulangère aux fruits (6 personnes)',
        price: 24.00,
        meta: 'Entière · Sur pré-commande recommandée',
        desc: 'Garniture selon le marché d’Annecy : poires-amandes, pommes rôties ou myrtilles des Alpes.'
      },
      {
        id: 'cake-citron-pavot',
        name: 'Cake citron bio & graines de pavot',
        price: 14.50,
        meta: 'Entier 450 g · Glaçage jus de citron frais',
        desc: 'Texture moelleuse au beurre noisette, imbibé d’un sirop léger au zeste de citron.'
      },
      {
        id: 'cookie-chocolat-sel',
        name: 'Cookie chocolat noir & fleur de sel',
        price: 2.80,
        meta: 'Farine T80 · Chunks 66 % & beurre noisette',
        desc: 'Bords croustillants, cœur fondant, préparé chaque matin.'
      }
    ],
    dejeuner: [
      {
        id: 'sandwich-tomme',
        name: 'Jambon blanc fermier & tomme de Savoie',
        price: 6.90,
        meta: 'Baguette tradition au levain · Beurre demi-sel',
        desc: 'Jambon artisanal sans nitrites, copeaux de tomme fermière et jeunes pousses d’épinard.'
      },
      {
        id: 'focaccia-legumes',
        name: 'Focaccia légumes rôtis & chèvre frais',
        price: 7.40,
        meta: 'Végétarien · Huile d’herbes & noix',
        desc: 'Courge rôtie au thym, fromage de chèvre des Bauges, pousses de roquette et noix concassées.'
      },
      {
        id: 'quiche-poireaux',
        name: 'Quiche poireaux fondants & comté 18 mois',
        price: 5.80,
        meta: 'Pâte brisée pur beurre · Servie tiède',
        desc: 'Poireaux de maraîchers locaux sués au beurre, appareil œufs fermiers et comté fruité.'
      },
      {
        id: 'formule-midi',
        name: 'Formule Midi complète',
        price: 11.90,
        meta: '1 sandwich ou quiche + 1 dessert + 1 boisson',
        desc: 'Au choix parmi la vitrine du jour, avec jus de pomme artisanal de Savoie ou eau pétillante.'
      }
    ]
  };

  /* ---------- Data: Plateaux Entreprise & Produits Pré-commande ---------- */
  const PREORDER_QUICK_IDS = [
    'tourte-campagne',
    'batard-graines',
    'seigle-fermier',
    'croissant-aop',
    'pain-chocolat',
    'tarte-partager',
    'cake-citron-pavot'
  ];

  const PRO_PLATTERS = [
    {
      id: 'plateau-matinee-10',
      name: 'Plateau Matinée Entreprise (10 personnes)',
      price: 38.00,
      meta: '10 mini-croissants + 10 mini-pains au chocolat + 2 brioches à partager',
      desc: 'Idéal pour réunions matinales à Annecy. Prêt dès 7h30 sur commande.'
    },
    {
      id: 'plateau-reunion-20',
      name: 'Grand Plateau Réunion (20 personnes)',
      price: 72.00,
      meta: '20 mini-croissants + 20 mini-pains au chocolat + 20 financiers ou cookies',
      desc: 'Livré en deux coffrets kraft rigides, serviettes et facture TVA incluses.'
    },
    {
      id: 'coffret-dejeuner-8',
      name: 'Coffret Déjeuner Équipe (8 personnes)',
      price: 68.00,
      meta: '16 demi-sandwiches assortis (dont 6 végétariens) + 8 parts de cake',
      desc: 'Préparé à 11h00 avec nos pains au levain du jour.'
    }
  ];

  /* Map lookup for all orderable products */
  const PRODUCT_MAP = {};
  Object.keys(MENU_DATA).forEach(function (cat) {
    MENU_DATA[cat].forEach(function (item) {
      PRODUCT_MAP[item.id] = item;
    });
  });
  PRO_PLATTERS.forEach(function (item) {
    PRODUCT_MAP[item.id] = item;
  });

  /* ---------- Data: Agenda des Fournées Spéciales ---------- */
  const BAKE_SCHEDULE = [
    {
      dayIndex: 2,
      label: 'Mardi',
      shortTag: 'Marché',
      note: 'Jour de marché Vieille Ville — premières fournées dès 7h00.',
      bakes: [
        {
          time: '07h30 · Fournée du marché',
          name: 'Pain au Maïs & Graines de Courge',
          desc: 'Farine de maïs torréfiée, mie jaune dorée très tendre et croûte craquante aux pépins de courge.'
        },
        {
          time: '10h30 · Sortie chaude',
          name: 'Fougasse aux Olives de Nyons & Romarin',
          desc: 'Pâte au levain façonnée à la main, olives noires entières et huile d’olive première pression.'
        }
      ]
    },
    {
      dayIndex: 3,
      label: 'Mercredi',
      shortTag: 'Seigle & Noix',
      note: 'La journée des pains de caractère et des fruits secs.',
      bakes: [
        {
          time: '08h00 · Classique du mercredi',
          name: 'Pain Seigle & Noix du Dauphiné AOP',
          desc: 'Cerneaux de noix légèrement grillés incorporés à une pâte au seigle fermier et miel de montagne.'
        },
        {
          time: '11h00 · En quantité limitée',
          name: 'Bâtard aux Figues Rôties',
          desc: 'Figues séchées réhydratées dans une infusion légère, parfait pour les plateaux de fromages.'
        }
      ]
    },
    {
      dayIndex: 4,
      label: 'Jeudi',
      shortTag: 'Blés anciens',
      note: 'Focus sur nos farines paysannes de Haute-Savoie.',
      bakes: [
        {
          time: '08h00 · Petit épeautre',
          name: 'Moule 100 % Petit Épeautre de Haute-Provence',
          desc: 'Cuisson en moule fonte, notes de blé doux et digestibilité remarquable.'
        },
        {
          time: '15h30 · Goûter boulangère',
          name: 'Pain au Lait Fermier & Pépites 70 %',
          desc: 'Tresse moelleuse au lait cru de la fruitière voisine et éclats de chocolat noir.'
        }
      ]
    },
    {
      dayIndex: 5,
      label: 'Vendredi',
      shortTag: 'Sarrasin & Cidre',
      note: 'Jour de marché Vieille Ville — fournées spéciales pour préparer le week-end.',
      bakes: [
        {
          time: '07h30 · Fournée spéciale',
          name: 'Tourte au Sarrasin Torréfié & Cidre de Savoie',
          desc: 'Kasha infusée la veille, parfum profond de blé noir qui accompagne beurre salé et poissons fumés.'
        },
        {
          time: '16h00 · Apéritif du vendredi',
          name: 'Ficelles Comté Affiné & Poivre Noir',
          desc: 'Ficelles croustillantes au levain parsemées de comté 18 mois râpé avant enfournement.'
        }
      ]
    },
    {
      dayIndex: 6,
      label: 'Samedi',
      shortTag: 'Brioche feuilletée',
      note: 'Grande journée du fournil : viennoiseries signatures et tartes entières.',
      bakes: [
        {
          time: '07h30 & 10h00 · Signature week-end',
          name: 'Brioche Feuilletée au Sucre Perlé & Vanille',
          desc: 'Façonnée en couronne de 450 g à partager au petit-déjeuner, feuilletage au beurre de baratte.'
        },
        {
          time: '09h30 · Pâtisserie du samedi',
          name: 'Gâteau de Savoie à la Farine de Châtaigne',
          desc: 'Recette traditionnelle allégée en sucre, croûte finement poudrée et cœur nuageux.'
        }
      ]
    },
    {
      dayIndex: 0,
      label: 'Dimanche',
      shortTag: 'Brioche & Flan',
      note: 'Ouvert de 7h30 à 13h30 pour les petits-déjeuners et déjeuners en famille.',
      bakes: [
        {
          time: '07h30 · Fournée dominicale',
          name: 'Brioche Feuilletée & Babka Praliné Noisette',
          desc: 'Tresse marbrée au praliné maison et éclats de noisettes torréfiées, cuite en moule long.'
        },
        {
          time: '08h30 · À partager à midi',
          name: 'Grande Tourte Familiale 1,5 kg',
          desc: 'Coupée à la demande au poids ou entière pour les grandes tablées du dimanche.'
        }
      ]
    }
  ];

  /* ---------- Utilities ---------- */
  function formatPrice(amount) {
    return amount.toFixed(2).replace('.', ',') + ' €';
  }

  /* ---------- Dynamic Open / Closed Indicator ---------- */
  function updateOpenStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const minutes = now.getHours() * 60 + now.getMinutes();

    let isOpen = false;
    let shortText = '';
    let detailText = '';

    if (day === 1) {
      isOpen = false;
      shortText = 'Fermé · Ouvre mardi 7h00';
      detailText = 'Le fournil est fermé le lundi (repos du levain). Prochaine ouverture mardi dès 7h00.';
    } else if (day === 0) {
      const openMin = 7 * 60 + 30;
      const closeMin = 13 * 60 + 30;
      if (minutes >= openMin && minutes < closeMin) {
        isOpen = true;
        shortText = 'Ouvert · Ferme à 13h30';
        detailText = 'Ouvert actuellement jusqu’à 13h30 (horaires du dimanche).';
      } else if (minutes < openMin) {
        isOpen = false;
        shortText = 'Fermé · Ouvre à 7h30';
        detailText = 'Ouverture dominicale imminente à 7h30 rue Sainte-Claire.';
      } else {
        isOpen = false;
        shortText = 'Fermé · Ouvre mardi 7h00';
        detailText = 'Le fournil est fermé pour la journée. Retrouvez-nous mardi dès 7h00.';
      }
    } else {
      const openMin = 7 * 60;
      const closeMin = 19 * 60 + 30;
      if (minutes >= openMin && minutes < closeMin) {
        isOpen = true;
        shortText = 'Ouvert · Ferme à 19h30';
        detailText = 'Ouvert actuellement sans interruption jusqu’à 19h30.';
      } else if (minutes < openMin) {
        isOpen = false;
        shortText = 'Fermé · Ouvre à 7h00';
        detailText = 'Les boulangers sont au fournil. Ouverture de la boutique à 7h00.';
      } else {
        isOpen = false;
        const nextOpen = day === 6 ? 'dimanche 7h30' : 'demain 7h00';
        shortText = 'Fermé · Ouvre ' + nextOpen;
        detailText = 'La boutique est fermée pour ce soir. Prochaine fournée ' + nextOpen + '.';
      }
    }

    const headerBadge = document.getElementById('header-open-status');
    if (headerBadge) {
      headerBadge.classList.toggle('is-open', isOpen);
      headerBadge.classList.toggle('is-closed', !isOpen);
      const label = headerBadge.querySelector('.status-label');
      if (label) label.textContent = shortText;
    }

    const infoBanner = document.getElementById('info-open-banner');
    if (infoBanner) {
      infoBanner.classList.toggle('is-open', isOpen);
      infoBanner.classList.toggle('is-closed', !isOpen);
      infoBanner.textContent = detailText;
    }

    const hoursRows = document.querySelectorAll('#hours-table > div[data-day]');
    hoursRows.forEach(function (row) {
      row.classList.toggle('is-today', Number(row.getAttribute('data-day')) === day);
    });
  }

  /* ---------- Interactive Menu ---------- */
  let activeCategory = 'pains';
  const cart = {}; // { productId: qty }

  function renderMenu(category) {
    activeCategory = category;
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const items = MENU_DATA[category] || [];
    grid.innerHTML = '';

    items.forEach(function (item) {
      const qty = cart[item.id] || 0;
      const article = document.createElement('article');
      article.className = 'menu-item';

      const top = document.createElement('div');
      top.innerHTML =
        '<div class="menu-item-top">' +
          '<h3 class="menu-item-title">' + item.name + '</h3>' +
          '<span class="menu-item-price">' + formatPrice(item.price) + '</span>' +
        '</div>' +
        '<p class="menu-item-desc">' + item.desc + '</p>';

      const foot = document.createElement('div');
      foot.className = 'menu-item-foot';

      const meta = document.createElement('span');
      meta.className = 'menu-item-meta';
      meta.textContent = item.meta;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'add-btn' + (qty > 0 ? ' is-added' : '');
      btn.textContent = qty > 0 ? 'Dans le panier (' + qty + ')' : '+ Pré-commander';
      btn.addEventListener('click', function () {
        changeCartQty(item.id, 1);
      });

      foot.appendChild(meta);
      foot.appendChild(btn);

      article.appendChild(top);
      article.appendChild(foot);
      grid.appendChild(article);
    });
  }

  function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const cat = tab.getAttribute('data-category');
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderMenu(cat);
      });
    });
    renderMenu(activeCategory);
  }

  /* ---------- Interactive Weekly Bake Schedule ---------- */
  function renderScheduleDay(dayIndex) {
    const entry = BAKE_SCHEDULE.find(function (d) { return d.dayIndex === dayIndex; }) || BAKE_SCHEDULE[0];
    const panel = document.getElementById('schedule-panel');
    if (!panel) return;

    const itemsHtml = entry.bakes.map(function (b) {
      return (
        '<div class="schedule-item">' +
          '<span class="schedule-time">' + b.time + '</span>' +
          '<h4>' + b.name + '</h4>' +
          '<p>' + b.desc + '</p>' +
        '</div>'
      );
    }).join('');

    panel.innerHTML =
      '<div class="schedule-header">' +
        '<h3>Fournées spéciales du ' + entry.label.toLowerCase() + '</h3>' +
        '<p>' + entry.note + '</p>' +
      '</div>' +
      '<div class="schedule-list">' + itemsHtml + '</div>';
  }

  function initSchedule() {
    const strip = document.getElementById('day-strip');
    if (!strip) return;

    const today = new Date().getDay();
    const defaultDay = today === 1 ? 2 : today; // If Monday, preview Tuesday

    strip.innerHTML = '';
    BAKE_SCHEDULE.forEach(function (entry) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-btn' + (entry.dayIndex === defaultDay ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(entry.dayIndex === defaultDay));
      btn.innerHTML =
        '<span class="day-btn-name">' + entry.label + '</span>' +
        '<span class="day-btn-tag">' + entry.shortTag + '</span>';

      btn.addEventListener('click', function () {
        strip.querySelectorAll('.day-btn').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderScheduleDay(entry.dayIndex);
      });

      strip.appendChild(btn);
    });

    renderScheduleDay(defaultDay);
  }

  /* ---------- Pre-order Click & Collect ---------- */
  function changeCartQty(productId, delta) {
    const next = (cart[productId] || 0) + delta;
    if (next <= 0) {
      delete cart[productId];
    } else {
      cart[productId] = Math.min(next, 25);
    }
    syncCartUI();
  }

  function createOrderRow(item) {
    const qty = cart[item.id] || 0;
    const row = document.createElement('div');
    row.className = 'order-row';

    const info = document.createElement('div');
    info.className = 'order-row-info';
    info.innerHTML =
      '<div class="order-row-name">' + item.name + '</div>' +
      '<div class="order-row-detail">' + item.meta + '</div>';

    const controls = document.createElement('div');
    controls.className = 'order-row-controls';

    const price = document.createElement('span');
    price.className = 'order-row-price';
    price.textContent = formatPrice(item.price);

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.textContent = '−';
    minusBtn.setAttribute('aria-label', 'Retirer un exemplaire de ' + item.name);
    minusBtn.addEventListener('click', function () {
      changeCartQty(item.id, -1);
    });

    const countSpan = document.createElement('span');
    countSpan.textContent = String(qty);

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.textContent = '+';
    plusBtn.setAttribute('aria-label', 'Ajouter un exemplaire de ' + item.name);
    plusBtn.addEventListener('click', function () {
      changeCartQty(item.id, 1);
    });

    stepper.appendChild(minusBtn);
    stepper.appendChild(countSpan);
    stepper.appendChild(plusBtn);

    controls.appendChild(price);
    controls.appendChild(stepper);

    row.appendChild(info);
    row.appendChild(controls);
    return row;
  }

  function renderOrderLists() {
    const quickContainer = document.getElementById('order-quick-list');
    const proContainer = document.getElementById('order-pro-list');

    if (quickContainer) {
      quickContainer.innerHTML = '';
      PREORDER_QUICK_IDS.forEach(function (id) {
        const item = PRODUCT_MAP[id];
        if (item) quickContainer.appendChild(createOrderRow(item));
      });
    }

    if (proContainer) {
      proContainer.innerHTML = '';
      PRO_PLATTERS.forEach(function (item) {
        proContainer.appendChild(createOrderRow(item));
      });
    }
  }

  function syncCartUI() {
    renderOrderLists();
    renderMenu(activeCategory);

    const cartContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const navBadge = document.getElementById('nav-cart-count');

    const ids = Object.keys(cart);
    let total = 0;
    let totalItems = 0;

    if (cartContainer) {
      if (ids.length === 0) {
        cartContainer.innerHTML = '<p class="cart-empty">Aucun article sélectionné pour le moment. Choisissez vos produits dans la carte ou ci-contre.</p>';
      } else {
        cartContainer.innerHTML = '';
        ids.forEach(function (id) {
          const item = PRODUCT_MAP[id];
          const qty = cart[id];
          if (!item || !qty) return;

          const lineTotal = item.price * qty;
          total += lineTotal;
          totalItems += qty;

          const line = document.createElement('div');
          line.className = 'cart-line';
          line.innerHTML =
            '<span class="cart-line-name"><span class="cart-line-qty">' + qty + '×</span>' + item.name + '</span>' +
            '<span>' + formatPrice(lineTotal) + '</span>';
          cartContainer.appendChild(line);
        });
      }
    }

    if (totalEl) totalEl.textContent = formatPrice(total);
    if (navBadge) {
      navBadge.textContent = String(totalItems);
      navBadge.hidden = totalItems === 0;
    }
  }

  function populatePickupDays() {
    const daySelect = document.getElementById('pickup-day');
    const slotSelect = document.getElementById('pickup-slot');
    if (!daySelect || !slotSelect) return;

    const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const monthNames = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

    daySelect.innerHTML = '';
    const candidate = new Date();
    candidate.setDate(candidate.getDate() + 1); // Start from tomorrow for guaranteed fresh bake

    let added = 0;
    while (added < 6) {
      if (candidate.getDay() !== 1) { // Exclude Monday (closed)
        const opt = document.createElement('option');
        const label = dayNames[candidate.getDay()] + ' ' + candidate.getDate() + ' ' + monthNames[candidate.getMonth()];
        opt.value = label;
        opt.textContent = label;
        opt.dataset.weekday = String(candidate.getDay());
        daySelect.appendChild(opt);
        added += 1;
      }
      candidate.setDate(candidate.getDate() + 1);
    }

    function updateSlots() {
      const selected = daySelect.options[daySelect.selectedIndex];
      const isSunday = selected && selected.dataset.weekday === '0';
      const slots = isSunday
        ? ['07h30 – 09h00', '09h00 – 11h00', '11h00 – 13h00']
        : ['07h30 – 09h00', '09h00 – 11h00', '11h00 – 13h00', '16h00 – 19h00'];

      slotSelect.innerHTML = '';
      slots.forEach(function (s) {
        const o = document.createElement('option');
        o.value = s;
        o.textContent = s;
        slotSelect.appendChild(o);
      });
    }

    daySelect.addEventListener('change', updateSlots);
    updateSlots();
  }

  function initOrderForm() {
    const form = document.getElementById('preorder-form');
    const clearBtn = document.getElementById('clear-cart-btn');
    const errorEl = document.getElementById('preorder-error');
    const formView = document.getElementById('order-form-view');
    const confView = document.getElementById('order-confirmation-view');
    const newOrderBtn = document.getElementById('new-order-btn');

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        Object.keys(cart).forEach(function (k) { delete cart[k]; });
        syncCartUI();
      });
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }

        const ids = Object.keys(cart);
        if (ids.length === 0) {
          if (errorEl) {
            errorEl.textContent = 'Ajoutez au moins un pain, une tarte ou un plateau avant de valider votre retrait.';
            errorEl.hidden = false;
          }
          return;
        }

        const name = (document.getElementById('customer-name').value || '').trim();
        const phone = (document.getElementById('customer-phone').value || '').trim();
        const pickupDay = document.getElementById('pickup-day').value;
        const pickupSlot = document.getElementById('pickup-slot').value;

        if (name.length < 2) {
          if (errorEl) {
            errorEl.textContent = 'Merci d’indiquer votre prénom et votre nom pour l’étiquette de retrait.';
            errorEl.hidden = false;
          }
          return;
        }

        if (phone.replace(/\D/g, '').length < 8) {
          if (errorEl) {
            errorEl.textContent = 'Merci de renseigner un numéro de téléphone valide.';
            errorEl.hidden = false;
          }
          return;
        }

        const orderCode = 'MF-' + String(Math.floor(1000 + Math.random() * 9000));
        document.getElementById('conf-order-id').textContent = orderCode;
        document.getElementById('conf-name').textContent = name + ' (' + phone + ')';
        document.getElementById('conf-when').textContent = pickupDay + ' · ' + pickupSlot;

        const confItems = document.getElementById('conf-items');
        confItems.innerHTML = '';
        let total = 0;
        ids.forEach(function (id) {
          const item = PRODUCT_MAP[id];
          const qty = cart[id];
          if (!item || !qty) return;
          const sub = item.price * qty;
          total += sub;
          const li = document.createElement('li');
          li.innerHTML = '<span>' + qty + '× ' + item.name + '</span><strong>' + formatPrice(sub) + '</strong>';
          confItems.appendChild(li);
        });
        document.getElementById('conf-total').textContent = formatPrice(total);

        if (formView) formView.hidden = true;
        if (confView) confView.hidden = false;
      });
    }

    if (newOrderBtn) {
      newOrderBtn.addEventListener('click', function () {
        Object.keys(cart).forEach(function (k) { delete cart[k]; });
        if (form) form.reset();
        populatePickupDays();
        syncCartUI();
        if (confView) confView.hidden = true;
        if (formView) formView.hidden = false;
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
    updateOpenStatus();
    initMenuTabs();
    initSchedule();
    populatePickupDays();
    // Pre-populate 1 signature loaf so visitor immediately sees the interactive cart working
    cart['tourte-campagne'] = 1;
    syncCartUI();
    initOrderForm();
  });
})();
