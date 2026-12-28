(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hub return button (?from=hub)
  const params = new URLSearchParams(window.location.search);
  const hubReturn = document.getElementById('hubReturn');
  if (hubReturn && params.get('from') === 'hub') {
    hubReturn.hidden = false;
  }

  // Catalogue data
  const CATALOG = {
    pains: [
      {
        id: 'miche-campagne',
        name: 'Miche de Campagne au Levain',
        weight: '850 g',
        price: 5.40,
        sliceable: true,
        batch: '07h00 · 16h30',
        desc: 'Notre pain signature à la mie crème alvéolée, acidité lactique douce et croûte profondément caramélisée.',
        comp: 'Farine T80 sur meule, seigle T130, levain liquide, sel de Guérande'
      },
      {
        id: 'tourte-seigle',
        name: 'Tourte de Seigle d’Auvergne',
        weight: '750 g',
        price: 5.90,
        sliceable: true,
        batch: '07h00',
        desc: '100 % seigle intégral sur meule de pierre, mie dense et parfumée au miel de châtaignier. Garde 5 jours.',
        comp: 'Seigle intégral bio, eau de source, levain de seigle'
      },
      {
        id: 'petit-epeautre',
        name: 'Pain au Petit Épeautre de Haute-Provence',
        weight: '600 g',
        price: 6.20,
        sliceable: true,
        batch: '11h30',
        desc: 'Céréale ancienne naturellement pauvre en gluten, notes de noisette grillée et mie dorée fondante.',
        comp: 'Petit épeautre IGP semi-complet, levain naturel, huile d’olive'
      },
      {
        id: 'pain-noix-figues',
        name: 'Pavé Noix du Dauphiné & Figues',
        weight: '500 g',
        price: 5.80,
        sliceable: true,
        batch: '11h30',
        desc: 'Généreusement garni de cerneaux de noix AOP torréfiés et de figues sèches coupées au couteau.',
        comp: 'Farine T80, noix AOP Grenoble, figues blanches, levain'
      },
      {
        id: 'baguette-ferment',
        name: 'Baguette de Tradition au Levain',
        weight: '260 g',
        price: 1.55,
        sliceable: false,
        batch: '07h00 · 11h30 · 16h30',
        desc: 'Pointage lent de 24 heures, pointe fine et croûte sonore, enfournée en continu selon nos trois fournées.',
        comp: 'Farine T65 Label Rouge, levain liquide, sel fin'
      }
    ],
    viennoiseries: [
      {
        id: 'croissant-aop',
        name: 'Croissant au Beurre de Baratte AOP',
        weight: '75 g',
        price: 1.85,
        sliceable: false,
        batch: '07h00',
        desc: 'Pâte levée feuilletée sur 48 heures au beurre Charentes-Poitou, alvéolage aérien et croûte fine.',
        comp: 'Farine T55, beurre AOP, lait cru fermier, œufs plein air'
      },
      {
        id: 'pain-chocolat',
        name: 'Pain au Chocolat Grand Cru 70 %',
        weight: '85 g',
        price: 2.05,
        sliceable: false,
        batch: '07h00',
        desc: 'Double bâton de chocolat noir de couverture origine Pérou dans notre feuilletage maison.',
        comp: 'Beurre AOP, chocolat noir 70 %, levain doux'
      },
      {
        id: 'roule-cardamome',
        name: 'Roulé Cardamome Verte & Zeste d’Orange',
        weight: '110 g',
        price: 3.10,
        sliceable: false,
        batch: '07h00',
        desc: 'Brioche feuilletée tressée main, cardamome moulue minute et léger sirop à la fleur d’oranger.',
        comp: 'Brioche au beurre, cardamome fraîche, sucre roux bio'
      },
      {
        id: 'brioche-praline',
        name: 'Brioche Lyonnaise aux Pralines Roses',
        weight: '380 g',
        price: 8.50,
        sliceable: false,
        batch: '07h00 · 11h30',
        desc: 'Mie filante longuement pétrie et éclats de pralines roses artisanales concassées à la main.',
        comp: 'Farine T45, beurre fermier, pralines roses, œufs bio'
      }
    ],
    formules: [
      {
        id: 'formule-focaccia',
        name: 'Formule Focaccia Romarin & Boisson',
        weight: 'Déjeuner',
        price: 10.90,
        sliceable: false,
        batch: '11h30',
        desc: 'Focaccia garnie de saison (tomme des Bauges, légumes rôtis, pesto d’herbes) + boisson artisanale ou cookie.',
        comp: 'Focaccia levain huile d’olive, garniture du jour'
      },
      {
        id: 'formule-baguette-jambon',
        name: 'Formule Tradition Jambon Fermier & Comté',
        weight: 'Déjeuner',
        price: 11.40,
        sliceable: false,
        batch: '11h30',
        desc: 'Baguette tradition tiède, beurre demi-sel, jambon blanc sans nitrite, Comté 18 mois + pâtisserie boulangère.',
        comp: 'Baguette tradition, charcuterie locale, fromage affiné'
      },
      {
        id: 'formule-veloute',
        name: 'Formule Bol Saison & Tartine au Levain',
        weight: 'Déjeuner',
        price: 12.50,
        sliceable: false,
        batch: '11h30',
        desc: 'Velouté de légumes du marché de la Croix-Rousse, grande tartine chaude sur miche de campagne et dessert.',
        comp: 'Légumes locaux bio, pain de campagne grillé'
      }
    ]
  };

  const BATCH_SLOTS = [
    { hour: 7, min: 0, label: '07h00', items: 'Miches de campagne, tourtes de seigle et viennoiseries chaudes' },
    { hour: 11, min: 30, label: '11h30', items: 'Petit épeautre, focaccias au romarin et formules déjeuner' },
    { hour: 16, min: 30, label: '16h30', items: 'Baguettes de tradition crépitantes et grandes miches du soir' }
  ];

  const PICKUP_WINDOWS = [
    { id: 'matin', label: '07h30 – 09h00', tag: 'Sortie 07h00', cutoffHour: 8, cutoffMin: 45 },
    { id: 'midi', label: '11h45 – 13h30', tag: 'Sortie 11h30', cutoffHour: 13, cutoffMin: 15 },
    { id: 'soir', label: '16h45 – 19h00', tag: 'Sortie 16h30', cutoffHour: 18, cutoffMin: 45 }
  ];

  // App state
  let activeCategory = 'pains';
  const sliceChoices = {}; // productId -> 'Entier' | 'Tranché'
  const cart = new Map(); // key `${id}::${slice}` -> { item, slice, qty }
  let selectedSlotId = null;
  let pickupDayLabel = "Aujourd'hui";

  // Helpers
  const formatPrice = (val) => `${val.toFixed(2).replace('.', ',')} €`;
  const pad2 = (n) => String(n).padStart(2, '0');

  const findProductById = (id) => {
    for (const list of Object.values(CATALOG)) {
      const found = list.find((item) => item.id === id);
      if (found) return found;
    }
    return null;
  };

  // Live Fournée Countdown against real system clock
  function updateFourneeCountdown() {
    const now = new Date();
    const clockEl = document.getElementById('liveSystemClock');
    if (clockEl) {
      clockEl.textContent = `${pad2(now.getHours())}h${pad2(now.getMinutes())}`;
    }

    const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    let activeHotBatch = null;
    let nextBatch = null;
    let secondsUntilNext = 0;

    for (const slot of BATCH_SLOTS) {
      const slotSec = slot.hour * 3600 + slot.min * 60;
      if (nowSeconds >= slotSec && nowSeconds < slotSec + 25 * 60) {
        activeHotBatch = slot;
      }
      if (nowSeconds < slotSec && !nextBatch) {
        nextBatch = slot;
        secondsUntilNext = slotSec - nowSeconds;
      }
    }

    let isTomorrow = false;
    if (!nextBatch) {
      isTomorrow = true;
      nextBatch = BATCH_SLOTS[0];
      secondsUntilNext = (24 * 3600 - nowSeconds) + (nextBatch.hour * 3600 + nextBatch.min * 60);
    }

    const hrs = Math.floor(secondsUntilNext / 3600);
    const mins = Math.floor((secondsUntilNext % 3600) / 60);
    const secs = secondsUntilNext % 60;

    const cdH = document.getElementById('cdHours');
    const cdM = document.getElementById('cdMinutes');
    const cdS = document.getElementById('cdSeconds');
    if (cdH) cdH.textContent = pad2(hrs);
    if (cdM) cdM.textContent = pad2(mins);
    if (cdS) cdS.textContent = pad2(secs);

    const stateLabel = document.getElementById('fourneeStateLabel');
    const dotEl = document.getElementById('fourneeStatusDot');
    const nextNote = document.getElementById('fourneeNextNote');

    if (activeHotBatch) {
      if (stateLabel) stateLabel.textContent = `Fournée de ${activeHotBatch.label} tout juste sortie`;
      if (dotEl) dotEl.classList.add('is-hot');
      if (nextNote) {
        nextNote.textContent = `Pains encore chauds au comptoir. Prochaine fournée à ${nextBatch.label} (${isTomorrow ? 'demain' : "aujourd'hui"}).`;
      }
    } else {
      if (stateLabel) stateLabel.textContent = isTomorrow ? 'Première fournée demain matin' : 'Prochaine sortie du four';
      if (dotEl) dotEl.classList.remove('is-hot');
      if (nextNote) {
        nextNote.textContent = `À ${nextBatch.label}${isTomorrow ? ' demain' : ''} : ${nextBatch.items}.`;
      }
    }

    // Highlight schedule rows
    document.querySelectorAll('.fournee-slot').forEach((row) => {
      const h = Number(row.dataset.slotHour);
      const m = Number(row.dataset.slotMin);
      const s = h * 3600 + m * 60;
      row.classList.remove('is-next', 'is-past');
      if (!isTomorrow && nextBatch && h === nextBatch.hour && m === nextBatch.min) {
        row.classList.add('is-next');
      } else if (isTomorrow && h === BATCH_SLOTS[0].hour) {
        row.classList.add('is-next');
      } else if (!isTomorrow && nowSeconds >= s + 25 * 60) {
        row.classList.add('is-past');
      }
    });
  }

  // Render Menu Catalogue
  function renderMenu() {
    const container = document.getElementById('menuList');
    if (!container) return;

    const items = CATALOG[activeCategory] || [];
    container.innerHTML = items.map((item) => {
      const currentSlice = item.sliceable ? (sliceChoices[item.id] || 'Entier') : '';
      const key = `${item.id}::${currentSlice}`;
      const existing = cart.get(key);
      const qty = existing ? existing.qty : 0;

      const sliceControl = item.sliceable
        ? `
          <div class="slice-toggle" role="group" aria-label="Option de tranchage pour ${item.name}">
            <button type="button" class="slice-btn ${currentSlice === 'Entier' ? 'is-active' : ''}" data-action="slice" data-id="${item.id}" data-slice="Entier">Entier</button>
            <button type="button" class="slice-btn ${currentSlice === 'Tranché' ? 'is-active' : ''}" data-action="slice" data-id="${item.id}" data-slice="Tranché">Tranché</button>
          </div>
        `
        : '';

      const actionControl = qty > 0
        ? `
          <div class="qty-stepper" aria-label="Quantité pour ${item.name}">
            <button type="button" data-action="dec" data-key="${key}" aria-label="Retirer un exemplaire">−</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" data-key="${key}" aria-label="Ajouter un exemplaire">+</button>
          </div>
        `
        : `
          <button type="button" class="add-btn" data-action="add" data-id="${item.id}">Ajouter au plateau</button>
        `;

      return `
        <article class="menu-item">
          <div>
            <div class="item-title-line">
              <h3 class="item-name">${item.name}</h3>
              <span class="item-weight">${item.weight}</span>
              <span class="item-batch-tag">Fournée ${item.batch}</span>
            </div>
            <p class="item-desc">${item.desc}</p>
            <p class="item-composition">${item.comp}</p>
          </div>
          <div class="item-controls">
            <span class="item-price">${formatPrice(item.price)}</span>
            ${sliceControl}
            ${actionControl}
          </div>
        </article>
      `;
    }).join('');
  }

  // Cart Operations
  function addToCart(productId) {
    const product = findProductById(productId);
    if (!product) return;
    const slice = product.sliceable ? (sliceChoices[product.id] || 'Entier') : '';
    const key = `${product.id}::${slice}`;
    if (cart.has(key)) {
      cart.get(key).qty += 1;
    } else {
      cart.set(key, { item: product, slice, qty: 1 });
    }
    renderMenu();
    renderTray();
    showToast(`${product.name}${slice ? ` (${slice.toLowerCase()})` : ''} ajouté au plateau`);
  }

  function updateQty(key, delta) {
    const entry = cart.get(key);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      cart.delete(key);
    }
    renderMenu();
    renderTray();
  }

  function getCartTotals() {
    let count = 0;
    let total = 0;
    for (const entry of cart.values()) {
      count += entry.qty;
      total += entry.item.price * entry.qty;
    }
    return { count, total };
  }

  function buildTrayLinesHTML() {
    if (cart.size === 0) {
      return '<p class="tray-empty">Votre plateau est vide. Choisissez vos pains au levain ou viennoiseries dans la carte pour réserver votre retrait.</p>';
    }
    const rows = [];
    for (const [key, entry] of cart.entries()) {
      const meta = entry.slice ? `${entry.item.weight} · ${entry.slice}` : entry.item.weight;
      rows.push(`
        <div class="tray-line">
          <div>
            <span class="tray-line-title">${entry.item.name}</span>
            <span class="tray-line-meta">${meta}</span>
          </div>
          <div class="tray-line-right">
            <div class="mini-qty">
              <button type="button" data-action="dec" data-key="${key}" aria-label="Diminuer la quantité">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-action="inc" data-key="${key}" aria-label="Augmenter la quantité">+</button>
            </div>
            <span class="tray-line-price">${formatPrice(entry.item.price * entry.qty)}</span>
          </div>
        </div>
      `);
    }
    return rows.join('');
  }

  function syncFloatingTrayBar() {
    const floatingBar = document.getElementById('floatingTrayBar');
    if (!floatingBar) return;
    const { count } = getCartTotals();
    floatingBar.hidden = count === 0 || window.scrollY < 320;
  }

  function renderTray() {
    const { count, total } = getCartTotals();
    const linesHtml = buildTrayLinesHTML();
    const countLabel = `${count} ${count > 1 ? 'articles' : 'article'}`;
    const totalLabel = formatPrice(total);

    const headerCount = document.getElementById('headerTrayCount');
    const sidebarCount = document.getElementById('sidebarTrayCount');
    const sidebarItems = document.getElementById('sidebarTrayItems');
    const sidebarTotal = document.getElementById('sidebarTrayTotal');
    const proceedBtn = document.getElementById('proceedCheckoutBtn');
    const drawerItems = document.getElementById('drawerTrayItems');
    const drawerTotal = document.getElementById('drawerTrayTotal');
    const confirmBtn = document.getElementById('confirmOrderBtn');
    const floatingBar = document.getElementById('floatingTrayBar');
    const floatingCount = document.getElementById('floatingTrayCount');
    const floatingTotal = document.getElementById('floatingTrayTotal');

    if (headerCount) headerCount.textContent = String(count);
    if (sidebarCount) sidebarCount.textContent = countLabel;
    if (sidebarItems) sidebarItems.innerHTML = linesHtml;
    if (sidebarTotal) sidebarTotal.textContent = totalLabel;
    if (proceedBtn) proceedBtn.disabled = count === 0;
    if (drawerItems) drawerItems.innerHTML = linesHtml;
    if (drawerTotal) drawerTotal.textContent = totalLabel;
    if (confirmBtn) confirmBtn.disabled = count === 0;

    if (floatingBar) {
      if (floatingCount) floatingCount.textContent = countLabel;
      if (floatingTotal) floatingTotal.textContent = totalLabel;
      syncFloatingTrayBar();
    }
  }

  // Pickup slots computed against current time
  function renderPickupSlots() {
    const grid = document.getElementById('pickupSlotsGrid');
    const hint = document.getElementById('pickupDayHint');
    if (!grid) return;

    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    const availableToday = PICKUP_WINDOWS.filter(
      (w) => nowMinutes < w.cutoffHour * 60 + w.cutoffMin
    );

    const forTomorrow = availableToday.length === 0;
    pickupDayLabel = forTomorrow ? 'Demain' : "Aujourd'hui";

    if (hint) {
      hint.textContent = forTomorrow
        ? 'Les créneaux du jour sont clos — réservation ouverte pour demain matin.'
        : "Retrait en boutique aujourd'hui sur le créneau choisi.";
    }

    if (!selectedSlotId || (!forTomorrow && !availableToday.some((w) => w.id === selectedSlotId))) {
      selectedSlotId = forTomorrow ? PICKUP_WINDOWS[0].id : availableToday[0].id;
    }

    grid.innerHTML = PICKUP_WINDOWS.map((w) => {
      const isDisabled = !forTomorrow && nowMinutes >= w.cutoffHour * 60 + w.cutoffMin;
      const isSelected = !isDisabled && selectedSlotId === w.id;
      return `
        <button type="button" class="slot-choice ${isSelected ? 'is-selected' : ''}" data-slot-id="${w.id}" ${isDisabled ? 'disabled' : ''}>
          ${w.label}
          <span>${w.tag}</span>
        </button>
      `;
    }).join('');
  }

  // Drawer Management
  const trayDrawer = document.getElementById('trayDrawer');
  const trayBackdrop = document.getElementById('trayBackdrop');
  const drawerOrderView = document.getElementById('drawerOrderView');
  const drawerReceiptView = document.getElementById('drawerReceiptView');

  function dismissToast() {
    const toast = document.getElementById('toast');
    clearTimeout(toastTimer);
    if (toast) toast.hidden = true;
  }

  function openTrayDrawer() {
    dismissToast();
    renderPickupSlots();
    renderTray();
    if (drawerOrderView) drawerOrderView.hidden = false;
    if (drawerReceiptView) drawerReceiptView.hidden = true;
    if (trayBackdrop) trayBackdrop.hidden = false;
    if (trayDrawer) {
      trayDrawer.classList.add('is-open');
      trayDrawer.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeTrayDrawer() {
    if (trayBackdrop) trayBackdrop.hidden = true;
    if (trayDrawer) {
      trayDrawer.classList.remove('is-open');
      trayDrawer.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  // Toast
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Event Delegation
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.menu-tab');
    if (tab) {
      activeCategory = tab.dataset.category;
      document.querySelectorAll('.menu-tab').forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      renderMenu();
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'slice') {
        sliceChoices[actionEl.dataset.id] = actionEl.dataset.slice;
        renderMenu();
      } else if (action === 'add') {
        addToCart(actionEl.dataset.id);
      } else if (action === 'inc') {
        updateQty(actionEl.dataset.key, 1);
      } else if (action === 'dec') {
        updateQty(actionEl.dataset.key, -1);
      }
      return;
    }

    const slotBtn = e.target.closest('.slot-choice');
    if (slotBtn && !slotBtn.disabled) {
      selectedSlotId = slotBtn.dataset.slotId;
      document.querySelectorAll('.slot-choice').forEach((btn) => {
        btn.classList.toggle('is-selected', btn === slotBtn);
      });
    }
  });

  // Drawer Triggers
  document.getElementById('openTrayBtn')?.addEventListener('click', openTrayDrawer);
  document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openTrayDrawer);
  document.getElementById('openTrayFromBar')?.addEventListener('click', openTrayDrawer);
  document.getElementById('closeTrayDrawer')?.addEventListener('click', closeTrayDrawer);
  trayBackdrop?.addEventListener('click', closeTrayDrawer);

  // Order Submission -> Instant Receipt
  const pickupForm = document.getElementById('pickupOrderForm');
  pickupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('pickupFormError');
    if (cart.size === 0) {
      if (errorEl) {
        errorEl.textContent = 'Ajoutez au moins un article à votre plateau avant de confirmer.';
        errorEl.hidden = false;
      }
      return;
    }

    const nameVal = document.getElementById('customerName')?.value.trim();
    const phoneVal = document.getElementById('customerPhone')?.value.trim();
    const noteVal = document.getElementById('customerNote')?.value.trim();

    if (!nameVal || !phoneVal) {
      if (errorEl) {
        errorEl.textContent = 'Merci d’indiquer votre nom et votre numéro de téléphone pour la mise de côté.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;

    const chosenWindow = PICKUP_WINDOWS.find((w) => w.id === selectedSlotId) || PICKUP_WINDOWS[0];
    const refNumber = `FRM-${Math.floor(1000 + Math.random() * 9000)}`;
    const { total } = getCartTotals();

    document.getElementById('receiptRef').textContent = refNumber;
    document.getElementById('receiptName').textContent = nameVal;
    document.getElementById('receiptSlot').textContent = `${pickupDayLabel} · ${chosenWindow.label}`;
    document.getElementById('receiptPhone').textContent = phoneVal;
    document.getElementById('receiptTotal').textContent = formatPrice(total);

    const linesEl = document.getElementById('receiptLines');
    linesEl.innerHTML = Array.from(cart.values()).map((entry) => {
      const sliceText = entry.slice ? ` (${entry.slice})` : '';
      return `<li><span>${entry.qty} × ${entry.item.name}${sliceText}</span><strong>${formatPrice(entry.item.price * entry.qty)}</strong></li>`;
    }).join('');

    const receiptNoteEl = document.getElementById('receiptNote');
    if (noteVal) {
      receiptNoteEl.textContent = `Note fournil : ${noteVal}`;
      receiptNoteEl.hidden = false;
    } else {
      receiptNoteEl.hidden = true;
    }

    if (drawerOrderView) drawerOrderView.hidden = true;
    if (drawerReceiptView) drawerReceiptView.hidden = false;
  });

  document.getElementById('printReceiptBtn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('newOrderBtn')?.addEventListener('click', () => {
    cart.clear();
    pickupForm?.reset();
    renderMenu();
    renderTray();
    closeTrayDrawer();
    showToast('Plateau réinitialisé pour une nouvelle commande');
  });

  // Mobile Menu Drawer
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const closeMobileMenu = document.getElementById('closeMobileMenu');

  function toggleMobileNav(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => toggleMobileNav(true));
  closeMobileMenu?.addEventListener('click', () => toggleMobileNav(false));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTrayDrawer();
      toggleMobileNav(false);
    }
  });

  // Header scroll state + floating tray bar visibility
  const siteHeader = document.getElementById('siteHeader');
  function handleHeaderScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 48);
    }
    syncFloatingTrayBar();
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Lenis + GSAP motion (safe: never traps content invisible)
  function initMotion() {
    if (prefersReducedMotion) return;

    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      const heroImg = document.getElementById('heroImg');
      if (heroImg) {
        window.gsap.to(heroImg, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      document.querySelectorAll('.reveal-up').forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 26, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true
            }
          }
        );
      });
    }
  }

  // Init
  updateFourneeCountdown();
  setInterval(updateFourneeCountdown, 1000);
  renderMenu();
  renderTray();
  renderPickupSlots();
  initMotion();
})();
