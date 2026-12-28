(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hub return link (?from=hub)
  const params = new URLSearchParams(window.location.search);
  const hubReturn = document.getElementById('hubReturn');
  if (hubReturn && params.get('from') === 'hub') {
    hubReturn.hidden = false;
  }

  // Ritual Menu Data
  const RITUALS = {
    headspa: [
      {
        id: 'hs-signature',
        cat: 'headspa',
        name: 'Rituel Signature Verveine',
        botanicals: 'Hydrolat de verveine · Argile blanche · Camélia pressé à froid',
        desc: 'Diagnostic micro-caméra, exfoliation douce du cuir chevelu, massage crânien profond, vapeur tiède et cascade d’eau purifiée.',
        duration: 75,
        price: 115
      },
      {
        id: 'hs-detox',
        cat: 'headspa',
        name: 'Head Spa Détox Minérale',
        botanicals: 'Romarin de Provence · Charbon de bambou · Menthe poivrée',
        desc: 'Purification en profondeur pour cuirs chevelus asphyxiés ou sensibilisés, acupression nuque et épaules, rinçage floral.',
        duration: 60,
        price: 95
      },
      {
        id: 'hs-absolu',
        cat: 'headspa',
        name: 'Sanctuaire Absolu & Soin Longueurs',
        botanicals: 'Verveine odorante · Beurre de mangue · Infusion de calendula',
        desc: 'Notre soin le plus complet : protocole Head Spa intégral, bain d’huiles tièdes sous vapeur et soin restructurant des longueurs.',
        duration: 95,
        price: 145
      }
    ],
    coloration: [
      {
        id: 'col-voile',
        cat: 'coloration',
        name: 'Voile Végétal Lumière',
        botanicals: 'Henné neutre du Rajasthan · Camomille matricaire · Curcuma doux',
        desc: 'Soin gainant 100 % plantes qui ravive la brillance, réchauffe les reflets naturels et épaissit la fibre sans modifier la base.',
        duration: 90,
        price: 98
      },
      {
        id: 'col-couvrance',
        cat: 'coloration',
        name: 'Coloration Végétale Sur-Mesure',
        botanicals: 'Indigo bio · Garance · Brou de noix · Amla',
        desc: 'Formule de plantes tinctoriales préparée minute pour couvrir les cheveux blancs avec des nuances profondes et lumineuses.',
        duration: 120,
        price: 132
      },
      {
        id: 'col-argile',
        cat: 'coloration',
        name: 'Transition Détox Argile & Pigments',
        botanicals: 'Argile verte montmorillonite · Aloe vera · Plantes ayurvédiques',
        desc: 'Cataplasme détoxinant pour éliminer les résidus synthétiques avant votre première coloration végétale durable.',
        duration: 135,
        price: 148
      }
    ],
    coupe: [
      {
        id: 'cp-naturelle',
        cat: 'coupe',
        name: 'Coupe Sur-Mesure & Séchage Naturel',
        botanicals: 'Shampoing aux saponines végétales · Massage relaxant 10 min',
        desc: 'Coupe étudiée selon le mouvement spontané de votre chevelure, pour un tombé harmonieux facile à coiffer au quotidien.',
        duration: 60,
        price: 74
      },
      {
        id: 'cp-botanique',
        cat: 'coupe',
        name: 'Coupe & Cataplasme Botanique',
        botanicals: 'Huile de jojoba · Protéines de riz · Eau de fleur d’oranger',
        desc: 'Association d’une coupe architecturée et d’un enveloppement nourrissant sous serviette chaude.',
        duration: 85,
        price: 102
      },
      {
        id: 'cp-homme',
        cat: 'coupe',
        name: 'Coupe Masculine & Soin Cuir Chevelu',
        botanicals: 'Cèdre de l’Atlas · Sauge officinale · Argile douce',
        desc: 'Coupe ciseaux et rasoir, soin apaisant du cuir chevelu et massage crânien revitalisant.',
        duration: 45,
        price: 54
      }
    ]
  };

  const ALL_RITUALS = [
    ...RITUALS.headspa,
    ...RITUALS.coloration,
    ...RITUALS.coupe
  ];

  const PRACTITIONERS = [
    { id: 'any', name: 'Sans préférence', role: 'Première disponibilité' },
    { id: 'claire', name: 'Claire', role: 'Experte Head Spa' },
    { id: 'manon', name: 'Manon', role: 'Coloriste végétale' },
    { id: 'ines', name: 'Inès', role: 'Coupe & soin botanique' }
  ];

  const TIME_SLOTS = ['09h30', '11h00', '14h00', '15h30', '17h00'];

  // State
  let activeMenuCat = 'headspa';
  let drawerCat = 'headspa';
  let bookingStep = 1;
  let selectedRitualId = 'hs-signature';
  let selectedPractitionerId = 'any';
  let calWeekOffset = 0; // 0, 1, 2
  let selectedDateIso = null;
  let selectedTimeSlot = null;
  let confirmedBooking = null;

  // Gift card state
  let giftMode = 'ritual';
  let giftAmount = 120;
  let giftCode = `VRV-${Math.floor(1000 + Math.random() * 9000)}`;

  const findRitual = (id) => ALL_RITUALS.find((r) => r.id === id) || ALL_RITUALS[0];

  // Render Ritual Menu
  function renderRitualMenu() {
    const ledger = document.getElementById('ritualLedger');
    if (!ledger) return;
    const list = RITUALS[activeMenuCat] || [];

    ledger.innerHTML = list.map((r) => `
      <article class="ritual-row">
        <div>
          <h3 class="ritual-name">${r.name}</h3>
          <p class="ritual-botanicals">${r.botanicals}</p>
          <p class="ritual-desc">${r.desc}</p>
        </div>
        <span class="ritual-duration">${r.duration} min</span>
        <span class="ritual-price">${r.price} €</span>
        <button type="button" class="ritual-book-btn" data-book-ritual="${r.id}">Réserver</button>
      </article>
    `).join('');
  }

  // Gift Card Live Designer
  function initGiftDesigner() {
    const select = document.getElementById('giftRitualSelect');
    if (select) {
      select.innerHTML = ALL_RITUALS.map(
        (r) => `<option value="${r.id}">${r.name} (${r.duration} min — ${r.price} €)</option>`
      ).join('');
    }

    const validityDate = new Date();
    validityDate.setFullYear(validityDate.getFullYear() + 1);
    const validityText = `Valable jusqu'au ${validityDate.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}`;
    const previewValidity = document.getElementById('previewValidity');
    const previewCode = document.getElementById('previewCode');
    if (previewValidity) previewValidity.textContent = validityText;
    if (previewCode) previewCode.textContent = `N° ${giftCode}`;

    updateGiftPreview();
  }

  function updateGiftPreview() {
    const recipient = document.getElementById('giftRecipient')?.value.trim() || 'Élise';
    const sender = document.getElementById('giftSender')?.value.trim() || 'Claire & Thomas';
    const messageRaw = document.getElementById('giftMessage')?.value.trim() || "Une heure de calme absolu rien que pour toi, au cœur d'Aix.";
    const charCount = document.getElementById('giftMessage')?.value.length || 0;

    const charEl = document.getElementById('giftCharCount');
    if (charEl) charEl.textContent = `${charCount} / 140`;

    let offerText = '';
    if (giftMode === 'ritual') {
      const rId = document.getElementById('giftRitualSelect')?.value || ALL_RITUALS[0].id;
      const ritual = findRitual(rId);
      offerText = `${ritual.name} · ${ritual.duration} min — ${ritual.price} €`;
    } else {
      const amtVal = Math.max(40, Math.min(600, Number(document.getElementById('giftCustomAmount')?.value) || giftAmount));
      offerText = `Invitation libre d'une valeur de ${amtVal} €`;
    }

    document.getElementById('previewRecipient').textContent = recipient;
    document.getElementById('previewSender').textContent = sender;
    document.getElementById('previewOffer').textContent = offerText;
    document.getElementById('previewMessage').textContent = `« ${messageRaw} »`;
  }

  // Gift card events
  document.querySelectorAll('.gift-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      giftMode = btn.dataset.giftMode;
      document.querySelectorAll('.gift-mode-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('giftRitualField').hidden = giftMode !== 'ritual';
      document.getElementById('giftAmountField').hidden = giftMode !== 'amount';
      updateGiftPreview();
    });
  });

  document.getElementById('giftAmountPills')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.amount-pill');
    if (!pill) return;
    giftAmount = Number(pill.dataset.amount);
    document.getElementById('giftCustomAmount').value = String(giftAmount);
    document.querySelectorAll('.amount-pill').forEach((p) => p.classList.toggle('is-selected', p === pill));
    updateGiftPreview();
  });

  document.getElementById('giftCustomAmount')?.addEventListener('input', () => {
    const val = Number(document.getElementById('giftCustomAmount').value);
    document.querySelectorAll('.amount-pill').forEach((p) => {
      p.classList.toggle('is-selected', Number(p.dataset.amount) === val);
    });
    updateGiftPreview();
  });

  ['giftRitualSelect', 'giftRecipient', 'giftSender', 'giftMessage'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateGiftPreview);
    document.getElementById(id)?.addEventListener('change', updateGiftPreview);
  });

  document.querySelectorAll('.paper-swatch').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const theme = swatch.dataset.theme;
      document.querySelectorAll('.paper-swatch').forEach((s) => s.classList.toggle('is-selected', s === swatch));
      const card = document.getElementById('luxuryGiftCard');
      if (card) {
        card.classList.remove('theme-travertine', 'theme-bark', 'theme-clay');
        card.classList.add(`theme-${theme}`);
      }
    });
  });

  document.getElementById('printGiftBtn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('giftCardForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const conf = document.getElementById('giftConfirmation');
    const codeSpan = document.getElementById('giftConfirmCode');
    if (codeSpan) codeSpan.textContent = giftCode;
    if (conf) conf.hidden = false;
    showToast(`Carte cadeau ${giftCode} prête pour retrait ou envoi`);
  });

  // 3-Step Booking Slide-Over Drawer
  const bookingDrawer = document.getElementById('bookingDrawer');
  const bookingBackdrop = document.getElementById('bookingBackdrop');

  function openBookingDrawer(preselectedRitualId) {
    dismissToast();
    if (preselectedRitualId) {
      selectedRitualId = preselectedRitualId;
      const r = findRitual(preselectedRitualId);
      drawerCat = r.cat;
    }
    setBookingStep(1);
    renderDrawerRituals();
    renderPractitioners();
    renderCalendar();
    renderTimeSlots();

    if (bookingBackdrop) bookingBackdrop.hidden = false;
    if (bookingDrawer) {
      bookingDrawer.classList.add('is-open');
      bookingDrawer.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeBookingDrawer() {
    if (bookingBackdrop) bookingBackdrop.hidden = true;
    if (bookingDrawer) {
      bookingDrawer.classList.remove('is-open');
      bookingDrawer.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  function setBookingStep(step) {
    bookingStep = step;
    const captions = {
      1: 'Étape 1 sur 3 — Choix du rituel',
      2: 'Étape 2 sur 3 — Praticienne, date & créneau',
      3: 'Étape 3 sur 3 — Vos coordonnées & confirmation'
    };
    document.getElementById('drawerStepCaption').textContent = captions[step];

    document.querySelectorAll('.step-segment').forEach((seg) => {
      seg.classList.toggle('is-active', Number(seg.dataset.seg) <= step);
    });

    document.getElementById('bookingStep1').hidden = step !== 1;
    document.getElementById('bookingStep2').hidden = step !== 2;
    document.getElementById('bookingStep3').hidden = step !== 3;

    if (step === 3) {
      document.getElementById('bookingDetailsForm').hidden = false;
      document.getElementById('bookingConfirmedPanel').hidden = true;
      document.getElementById('step3RecapBox').hidden = false;
      updateStep3Recap();
    }
  }

  function renderDrawerRituals() {
    document.querySelectorAll('[data-drawer-cat]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.drawerCat === drawerCat);
    });

    const listEl = document.getElementById('drawerRitualList');
    if (listEl) {
      listEl.innerHTML = (RITUALS[drawerCat] || []).map((r) => {
        const isSelected = r.id === selectedRitualId;
        return `
          <button type="button" class="drawer-ritual-option ${isSelected ? 'is-selected' : ''}" data-select-ritual="${r.id}">
            <div>
              <strong>${r.name}</strong>
              <small>${r.duration} min · ${r.botanicals.split('·')[0].trim()}</small>
            </div>
            <span class="opt-price">${r.price} €</span>
          </button>
        `;
      }).join('');
    }

    const current = findRitual(selectedRitualId);
    document.getElementById('step1SelectedName').textContent = current.name;
    document.getElementById('step1SelectedMeta').textContent = `${current.duration} min · ${current.price} €`;
    document.getElementById('toStep2Btn').disabled = !selectedRitualId;
  }

  function renderPractitioners() {
    const grid = document.getElementById('practitionerGrid');
    if (!grid) return;
    grid.innerHTML = PRACTITIONERS.map((p) => `
      <button type="button" class="practitioner-btn ${p.id === selectedPractitionerId ? 'is-selected' : ''}" data-practitioner="${p.id}">
        <strong>${p.name}</strong>
        <span>${p.role}</span>
      </button>
    `).join('');
  }

  function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    const monthLabel = document.getElementById('calMonthLabel');
    const prevBtn = document.getElementById('calPrevWeek');
    const nextBtn = document.getElementById('calNextWeek');
    if (!grid) return;

    const base = new Date();
    base.setHours(12, 0, 0, 0);
    base.setDate(base.getDate() + 1 + calWeekOffset * 7);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const dayOfWeek = d.getDay(); // 0=Sun, 1=Mon (closed)
      const isClosed = dayOfWeek === 0 || dayOfWeek === 1;
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      days.push({
        date: d,
        iso,
        shortDay: d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''),
        num: d.getDate(),
        isClosed
      });
    }

    if (monthLabel) {
      const firstMonth = days[0].date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
      monthLabel.textContent = firstMonth.charAt(0).toUpperCase() + firstMonth.slice(1);
    }

    if (prevBtn) prevBtn.disabled = calWeekOffset <= 0;
    if (nextBtn) nextBtn.disabled = calWeekOffset >= 3;

    // Ensure valid selected date
    const validInView = days.find((d) => d.iso === selectedDateIso && !d.isClosed);
    if (!selectedDateIso || (!validInView && calWeekOffset === 0)) {
      const firstOpen = days.find((d) => !d.isClosed);
      if (firstOpen) selectedDateIso = firstOpen.iso;
    }

    grid.innerHTML = days.map((d) => `
      <button type="button" class="cal-day ${d.iso === selectedDateIso ? 'is-selected' : ''}" data-cal-date="${d.iso}" ${d.isClosed ? 'disabled' : ''}>
        <span class="day-name">${d.shortDay}</span>
        <span class="day-num">${d.num}</span>
      </button>
    `).join('');
  }

  function renderTimeSlots() {
    const grid = document.getElementById('timeSlotsGrid');
    const nextBtn = document.getElementById('toStep3Btn');
    if (!grid) return;

    if (!selectedTimeSlot) selectedTimeSlot = TIME_SLOTS[0];

    grid.innerHTML = TIME_SLOTS.map((slot) => `
      <button type="button" class="time-slot-btn ${slot === selectedTimeSlot ? 'is-selected' : ''}" data-slot-time="${slot}">
        ${slot}
      </button>
    `).join('');

    if (nextBtn) nextBtn.disabled = !(selectedDateIso && selectedTimeSlot);
  }

  function updateStep3Recap() {
    const ritual = findRitual(selectedRitualId);
    const practitioner = PRACTITIONERS.find((p) => p.id === selectedPractitionerId) || PRACTITIONERS[0];
    const dateNice = selectedDateIso
      ? new Date(`${selectedDateIso}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
      : '';

    document.getElementById('recapRitual').textContent = ritual.name;
    document.getElementById('recapPractitionerDate').textContent = `${practitioner.name} · ${dateNice} à ${selectedTimeSlot}`;
    document.getElementById('recapPriceDuration').textContent = `${ritual.duration} min · ${ritual.price} € TTC (règlement sur place)`;
  }

  // Event Delegation for Menu & Drawer
  document.addEventListener('click', (e) => {
    const ritualTab = e.target.closest('.ritual-tab');
    if (ritualTab) {
      activeMenuCat = ritualTab.dataset.cat;
      document.querySelectorAll('.ritual-tab').forEach((t) => {
        const active = t === ritualTab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRitualMenu();
      return;
    }

    const bookRitualBtn = e.target.closest('[data-book-ritual]');
    if (bookRitualBtn) {
      openBookingDrawer(bookRitualBtn.dataset.bookRitual);
      return;
    }

    const drawerCatBtn = e.target.closest('[data-drawer-cat]');
    if (drawerCatBtn) {
      drawerCat = drawerCatBtn.dataset.drawerCat;
      renderDrawerRituals();
      return;
    }

    const optBtn = e.target.closest('[data-select-ritual]');
    if (optBtn) {
      selectedRitualId = optBtn.dataset.selectRitual;
      renderDrawerRituals();
      return;
    }

    const pracBtn = e.target.closest('[data-practitioner]');
    if (pracBtn) {
      selectedPractitionerId = pracBtn.dataset.practitioner;
      renderPractitioners();
      return;
    }

    const calDayBtn = e.target.closest('[data-cal-date]');
    if (calDayBtn && !calDayBtn.disabled) {
      selectedDateIso = calDayBtn.dataset.calDate;
      renderCalendar();
      renderTimeSlots();
      return;
    }

    const slotBtn = e.target.closest('[data-slot-time]');
    if (slotBtn) {
      selectedTimeSlot = slotBtn.dataset.slotTime;
      renderTimeSlots();
    }
  });

  // Drawer step buttons
  document.getElementById('openBookingHeader')?.addEventListener('click', () => openBookingDrawer());
  document.getElementById('openBookingHero')?.addEventListener('click', () => openBookingDrawer());
  document.getElementById('openBookingFooter')?.addEventListener('click', () => openBookingDrawer());
  document.getElementById('openBookingMobile')?.addEventListener('click', () => {
    toggleMobileMenu(false);
    openBookingDrawer();
  });
  document.getElementById('closeBookingDrawer')?.addEventListener('click', closeBookingDrawer);
  document.getElementById('finishBookingBtn')?.addEventListener('click', closeBookingDrawer);
  bookingBackdrop?.addEventListener('click', closeBookingDrawer);

  document.getElementById('toStep2Btn')?.addEventListener('click', () => setBookingStep(2));
  document.getElementById('backToStep1Btn')?.addEventListener('click', () => setBookingStep(1));
  document.getElementById('toStep3Btn')?.addEventListener('click', () => setBookingStep(3));
  document.getElementById('backToStep2Btn')?.addEventListener('click', () => setBookingStep(2));

  document.getElementById('calPrevWeek')?.addEventListener('click', () => {
    if (calWeekOffset > 0) {
      calWeekOffset -= 1;
      renderCalendar();
    }
  });

  document.getElementById('calNextWeek')?.addEventListener('click', () => {
    if (calWeekOffset < 3) {
      calWeekOffset += 1;
      renderCalendar();
    }
  });

  // Step 3 Submission -> Confirmation + .ics
  document.getElementById('bookingDetailsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('bkFormError');
    const first = document.getElementById('bkFirstName')?.value.trim() || '';
    const last = document.getElementById('bkLastName')?.value.trim() || '';
    const email = document.getElementById('bkEmail')?.value.trim() || '';
    const phone = document.getElementById('bkPhone')?.value.trim() || '';

    if (!first || !last || !email || !phone) {
      errorEl.textContent = 'Merci de renseigner votre identité, votre email et votre numéro de téléphone.';
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    const ritual = findRitual(selectedRitualId);
    const practitioner = PRACTITIONERS.find((p) => p.id === selectedPractitionerId) || PRACTITIONERS[0];
    const ref = `AV-${Math.floor(1000 + Math.random() * 9000)}`;
    const dateFormatted = new Date(`${selectedDateIso}T12:00:00`).toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    document.getElementById('confirmedRef').textContent = ref;
    document.getElementById('confRitual').textContent = ritual.name;
    document.getElementById('confPractitioner').textContent = practitioner.name;
    document.getElementById('confDateTime').textContent = `${dateFormatted} à ${selectedTimeSlot}`;
    document.getElementById('confPrice').textContent = `${ritual.duration} min · ${ritual.price} €`;
    document.getElementById('confClient').textContent = `${first} ${last}`;

    confirmedBooking = {
      ref,
      ritual,
      practitioner: practitioner.name,
      dateIso: selectedDateIso,
      time: selectedTimeSlot
    };

    document.getElementById('bookingDetailsForm').hidden = true;
    document.getElementById('step3RecapBox').hidden = true;
    document.getElementById('bookingConfirmedPanel').hidden = false;
    showToast(`Rendez-vous ${ref} confirmé`);
  });

  // Real .ics download for Spa appointment
  document.getElementById('downloadSpaIcsBtn')?.addEventListener('click', () => {
    if (!confirmedBooking) return;
    const [hStr, mStr] = confirmedBooking.time.replace('h', ':').split(':');
    const startMins = Number(hStr) * 60 + Number(mStr);
    const endMins = startMins + confirmedBooking.ritual.duration;
    const pad2 = (n) => String(n).padStart(2, '0');
    const cleanDate = confirmedBooking.dateIso.replace(/-/g, '');
    const dtStart = `${cleanDate}T${pad2(Math.floor(startMins / 60))}${pad2(startMins % 60)}00`;
    const dtEnd = `${cleanDate}T${pad2(Math.floor(endMins / 60))}${pad2(endMins % 60)}00`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Atelier Verveine Aix-en-Provence//FR',
      'BEGIN:VEVENT',
      `UID:${confirmedBooking.ref}@atelier-verveine.fr`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:Atelier Verveine — ${confirmedBooking.ritual.name}`,
      `DESCRIPTION:Référence ${confirmedBooking.ref} · Praticienne : ${confirmedBooking.practitioner}`,
      'LOCATION:14 Rue Emeric David, 13100 Aix-en-Provence',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Atelier-Verveine-${confirmedBooking.ref}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Mobile Menu
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const closeMobileMenu = document.getElementById('closeMobileMenu');

  function toggleMobileMenu(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => toggleMobileMenu(true));
  closeMobileMenu?.addEventListener('click', () => toggleMobileMenu(false));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingDrawer();
      toggleMobileMenu(false);
    }
  });

  // Header scroll state
  const siteHeader = document.getElementById('siteHeader');
  function updateHeader() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 48);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Toast
  let toastTimer = null;
  function dismissToast() {
    const toast = document.getElementById('toast');
    clearTimeout(toastTimer);
    if (toast) toast.hidden = true;
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Lenis + GSAP Parallax (respects prefers-reduced-motion, never leaves opacity 0)
  function initMotion() {
    if (prefersReducedMotion) return;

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
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      const heroImg = document.getElementById('heroImg');
      if (heroImg) {
        window.gsap.to(heroImg, {
          yPercent: 12,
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
          { y: 24, opacity: 0.94 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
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

  // Initialize
  renderRitualMenu();
  initGiftDesigner();
  initMotion();
})();
