(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hub return link (?from=hub)
  const params = new URLSearchParams(window.location.search);
  const hubReturn = document.getElementById('hubReturn');
  if (hubReturn && params.get('from') === 'hub') {
    hubReturn.hidden = false;
  }

  // 5 Maintenance Zones Data
  const ZONES = {
    freinage: {
      id: 'freinage',
      code: 'Z1 — FREINAGE',
      ref: 'REF. BLG-FR01',
      title: 'Forfait Freinage Avant ou Arrière',
      shortTitle: 'Freinage (disques + plaquettes)',
      desc: 'Remplacement des disques ventilés, plaquettes céramique faible poussière et contrôle complet du circuit hydraulique.',
      price: 289,
      durationMin: 90,
      durationLabel: '1h30',
      warranty: 'PIÈCES BREMBO / ATE · 24 MOIS',
      includes: [
        'Jeu de 2 disques ventilés + 4 plaquettes qualité origine',
        'Nettoyage et graissage haute température des étriers',
        'Contrôle du point d’ébullition du liquide de frein DOT 4',
        'Réinitialisation du témoin d’usure et essai routier'
      ]
    },
    distribution: {
      id: 'distribution',
      code: 'Z2 — DISTRIBUTION',
      ref: 'REF. BLG-DS02',
      title: 'Kit Distribution & Pompe à Eau',
      shortTitle: 'Kit Distribution + Pompe à eau',
      desc: 'Remplacement préventif de la courroie ou du kit chaîne de distribution selon préconisations constructeur exactes.',
      price: 640,
      durationMin: 240,
      durationLabel: '4h00',
      warranty: 'GARANTIE MOTEUR 24 MOIS',
      includes: [
        'Kit complet courroie, galets tendeurs et enrouleurs SKF / Gates',
        'Pompe à eau neuve et purge complète liquide de refroidissement',
        'Remplacement courroie d’accessoires et contrôle poulie damper',
        'Calage de précision à l’outillage spécifique constructeur'
      ]
    },
    revision: {
      id: 'revision',
      code: 'Z3 — RÉVISION CONSTRUCTEUR',
      ref: 'REF. BLG-RV03',
      title: 'Révision Constructeur Complète',
      shortTitle: 'Révision Constructeur (38 pts)',
      desc: 'Entretien périodique officiel préservant intégralement la garantie constructeur avec mise à jour du carnet numérique.',
      price: 219,
      durationMin: 75,
      durationLabel: '1h15',
      warranty: 'GARANTIE CONSTRUCTEUR PRÉSERVÉE',
      includes: [
        'Vidange huile 100 % synthèse homologuée (norme constructeur)',
        'Remplacement filtre à huile, filtre habitacle charbon actif & joint',
        'Contrôle 38 points de sécurité + rapport photo envoyé par SMS',
        'Remise à zéro de l’indicateur d’entretien et mise à niveau fluides'
      ]
    },
    geometrie: {
      id: 'geometrie',
      code: 'Z4 — GÉOMÉTRIE & PNEUS',
      ref: 'REF. BLG-GM04',
      title: 'Géométrie Laser 3D & Train Roulant',
      shortTitle: 'Géométrie 3D + Parallélisme',
      desc: 'Réglage millimétrique du parallélisme, du carrossage et de la chasse sur banc optique haute précision 4 roues.',
      price: 109,
      durationMin: 60,
      durationLabel: '1h00',
      warranty: 'RAPPORT AVANT / APRÈS FOURNI',
      includes: [
        'Mesure optique 3D des trains avant et arrière',
        'Réglage du parallélisme et alignement du capteur d’angle volant',
        'Inspection rotules, silentblocs, amortisseurs et usure pneus',
        'Impression du relevé géométrique avant / après intervention'
      ]
    },
    diagnostic: {
      id: 'diagnostic',
      code: 'Z5 — DIAGNOSTIC ÉLECTRONIQUE',
      ref: 'REF. BLG-DG05',
      title: 'Diagnostic Électronique & Calculateurs',
      shortTitle: 'Diagnostic Électronique ECU',
      desc: 'Lecture complète des calculateurs moteur, boîte, ABS/ESP, FAP et calibration des capteurs embarqués.',
      price: 79,
      durationMin: 45,
      durationLabel: '0h45',
      warranty: 'DÉDUIT SI RÉPARATION ATELIER',
      includes: [
        'Scan intégral multi-calculateurs via valise constructeur',
        'Analyse des paramètres temps réel (injection, turbo, batterie HV)',
        'Effacement défauts vérifiés et contrôle circuit de charge',
        'Compte-rendu technique détaillé et devis chiffré immédiat'
      ]
    }
  };

  // State
  let activeZoneId = 'freinage';
  const selectedOps = new Set();
  let selectedDropoffTime = '08h00';
  let lastBookingData = null;

  const CHECK_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  const formatEuro = (n) => `${n.toLocaleString('fr-FR')} €`;

  const formatTotalDuration = (mins) => {
    if (!mins) return 'À définir';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h}h00` : `${h}h${String(m).padStart(2, '0')}`;
  };

  // Set default booking date to next weekday
  function setDefaultDate() {
    const dateInput = document.getElementById('dateInput');
    if (!dateInput) return;
    const d = new Date();
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0) {
      d.setDate(d.getDate() + 1);
    }
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    dateInput.min = iso;
    dateInput.value = iso;
  }

  const ZONE_ALIASES = {
    z1: 'freinage',
    z2: 'distribution',
    z3: 'revision',
    z4: 'geometrie',
    z5: 'diagnostic'
  };

  const resolveZoneId = (raw) => ZONE_ALIASES[raw] || raw;

  // Render active zone on SVG + Forfait Panel
  function selectZone(rawZoneId) {
    const zoneId = resolveZoneId(rawZoneId);
    const zone = ZONES[zoneId];
    if (!zone) return;
    activeZoneId = zoneId;

    // Update tabs
    document.querySelectorAll('.zone-tab').forEach((tab) => {
      const isActive = resolveZoneId(tab.dataset.zone) === zoneId;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    // Update SVG visual layers
    document.querySelectorAll('.car-zone-visual').forEach((group) => {
      group.classList.toggle('is-active', resolveZoneId(group.dataset.zoneVisual) === zoneId);
    });

    // Update SVG interactive hit hotspots
    document.querySelectorAll('.zone-hotspot').forEach((hotspot) => {
      const isActive = resolveZoneId(hotspot.dataset.zone) === zoneId;
      hotspot.classList.toggle('is-active', isActive);
      hotspot.setAttribute('aria-pressed', String(isActive));
    });

    // Update blueprint status line
    const activeCode = document.getElementById('blueprintActiveCode');
    if (activeCode) activeCode.textContent = `ZONE ACTIVE : ${zone.code}`;

    // Update Forfait Panel
    document.getElementById('forfaitRef').textContent = zone.ref;
    document.getElementById('forfaitWarranty').textContent = zone.warranty;
    document.getElementById('forfaitTitle').textContent = zone.title;
    document.getElementById('forfaitDesc').textContent = zone.desc;
    document.getElementById('forfaitPrice').textContent = formatEuro(zone.price);
    document.getElementById('forfaitDuration').textContent = zone.durationLabel;

    const checklist = document.getElementById('forfaitChecklist');
    if (checklist) {
      checklist.innerHTML = zone.includes
        .map((line) => `<li>${CHECK_SVG}<span>${line}</span></li>`)
        .join('');
    }

    syncForfaitActionBtn();
  }

  function syncForfaitActionBtn() {
    const btn = document.getElementById('toggleZoneBookingBtn');
    const jumpLink = document.getElementById('jumpToBookingLink');
    const inlineCount = document.getElementById('selectedOpsInlineCount');

    const isSelected = selectedOps.has(activeZoneId);
    if (btn) {
      btn.classList.toggle('btn-added', isSelected);
      btn.classList.toggle('btn-crimson', !isSelected);
      btn.innerHTML = isSelected
        ? `${CHECK_SVG}<span>Ajouté au RDV (retirer)</span>`
        : 'Ajouter au RDV';
    }

    if (jumpLink) {
      jumpLink.hidden = selectedOps.size === 0;
    }
    if (inlineCount) {
      inlineCount.textContent = String(selectedOps.size);
    }
  }

  function toggleOperation(zoneId) {
    const zone = ZONES[zoneId];
    if (!zone) return;
    if (selectedOps.has(zoneId)) {
      selectedOps.delete(zoneId);
      showToast(`${zone.shortTitle} retiré du RDV`);
    } else {
      selectedOps.add(zoneId);
      showToast(`${zone.shortTitle} ajouté à votre RDV`);
    }
    syncForfaitActionBtn();
    renderBookingSummary();
  }

  function renderBookingSummary() {
    const listEl = document.getElementById('selectedOpsList');
    const chipsEl = document.getElementById('quickAddChips');
    const headerCount = document.getElementById('headerRdvCount');
    const summaryCount = document.getElementById('summaryOpsCount');
    const summaryDuration = document.getElementById('summaryDuration');
    const summaryTotal = document.getElementById('summaryTotalPrice');
    const courtesyToggle = document.getElementById('courtesyToggle');
    const summaryCourtesy = document.getElementById('summaryCourtesyStatus');

    const opsArray = Array.from(selectedOps).map((id) => ZONES[id]).filter(Boolean);
    const totalEuro = opsArray.reduce((sum, z) => sum + z.price, 0);
    const totalMins = opsArray.reduce((sum, z) => sum + z.durationMin, 0);

    if (headerCount) headerCount.textContent = String(opsArray.length);
    if (summaryCount) summaryCount.textContent = `${opsArray.length} ${opsArray.length > 1 ? 'FORFAITS' : 'FORFAIT'}`;
    if (summaryDuration) summaryDuration.textContent = formatTotalDuration(totalMins);
    if (summaryTotal) summaryTotal.textContent = opsArray.length ? formatEuro(totalEuro) : 'Sur devis';
    if (summaryCourtesy && courtesyToggle) {
      summaryCourtesy.textContent = courtesyToggle.checked ? 'Inclus · 0 €' : 'Non demandé';
    }

    if (listEl) {
      if (opsArray.length === 0) {
        listEl.innerHTML = '<p class="ops-empty">Aucun forfait sélectionné pour le moment. Cliquez sur une zone du véhicule ci-dessus ou choisissez une opération rapide ci-dessous.</p>';
      } else {
        listEl.innerHTML = opsArray.map((z) => `
          <div class="selected-op-row">
            <div>
              <strong>${z.shortTitle}</strong>
              <small class="mono">${z.ref} · ${z.durationLabel}</small>
            </div>
            <div class="op-right">
              <span class="mono">${formatEuro(z.price)}</span>
              <button type="button" class="op-remove-btn" data-remove-op="${z.id}" aria-label="Retirer ${z.shortTitle}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        `).join('');
      }
    }

    if (chipsEl) {
      chipsEl.innerHTML = Object.values(ZONES).map((z) => {
        const active = selectedOps.has(z.id);
        return `<button type="button" class="quick-chip ${active ? 'is-selected' : ''}" data-quick-op="${z.id}">${active ? '✓ ' : '+ '}${z.shortTitle}</button>`;
      }).join('');
    }
  }

  // Auto-format French SIV license plate (AA-123-BB)
  const plateInput = document.getElementById('plateInput');
  plateInput?.addEventListener('input', () => {
    const raw = plateInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
    let formatted = raw;
    if (raw.length > 5) {
      formatted = `${raw.slice(0, 2)}-${raw.slice(2, 5)}-${raw.slice(5)}`;
    } else if (raw.length > 2) {
      formatted = `${raw.slice(0, 2)}-${raw.slice(2)}`;
    }
    plateInput.value = formatted;
  });

  // Event Listeners
  document.querySelectorAll('.zone-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectZone(tab.dataset.zone));
  });

  document.querySelectorAll('.zone-hotspot').forEach((hotspot) => {
    hotspot.addEventListener('click', () => selectZone(hotspot.dataset.zone));
    hotspot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectZone(hotspot.dataset.zone);
      }
    });
  });

  document.getElementById('toggleZoneBookingBtn')?.addEventListener('click', () => {
    toggleOperation(activeZoneId);
  });

  document.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-op]');
    if (removeBtn) {
      toggleOperation(removeBtn.dataset.removeOp);
      return;
    }

    const chipBtn = e.target.closest('[data-quick-op]');
    if (chipBtn) {
      toggleOperation(chipBtn.dataset.quickOp);
      return;
    }

    const slotBtn = e.target.closest('.slot-pill');
    if (slotBtn) {
      selectedDropoffTime = slotBtn.dataset.time;
      document.querySelectorAll('.slot-pill').forEach((btn) => {
        btn.classList.toggle('is-selected', btn === slotBtn);
      });
    }
  });

  document.getElementById('courtesyToggle')?.addEventListener('change', renderBookingSummary);

  // Express Booking Submit
  const bookingForm = document.getElementById('workshopBookingForm');
  const bookingConfirm = document.getElementById('bookingConfirmation');

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('bookingError');
    const plate = plateInput?.value.trim() || '';
    const model = document.getElementById('modelInput')?.value.trim() || '';
    const dateVal = document.getElementById('dateInput')?.value || '';
    const clientName = document.getElementById('clientName')?.value.trim() || '';
    const clientPhone = document.getElementById('clientPhone')?.value.trim() || '';
    const courtesy = Boolean(document.getElementById('courtesyToggle')?.checked);

    if (!plate && !model) {
      errorEl.textContent = 'Merci de renseigner votre immatriculation ou le modèle du véhicule.';
      errorEl.hidden = false;
      return;
    }
    if (!dateVal || !clientName || !clientPhone) {
      errorEl.textContent = 'Merci de compléter la date, votre nom et votre téléphone mobile.';
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    const opsArray = Array.from(selectedOps).map((id) => ZONES[id]).filter(Boolean);
    const totalEuro = opsArray.reduce((sum, z) => sum + z.price, 0);
    const dossier = `BLG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const vehicleLabel = [plate, model].filter(Boolean).join(' · ');
    const formattedDate = new Date(`${dateVal}T09:00:00`).toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const opsLabel = opsArray.length
      ? opsArray.map((z) => z.shortTitle).join(', ')
      : 'Contrôle atelier & devis personnalisé';

    document.getElementById('confirmDossier').textContent = `DOSSIER ${dossier}`;
    document.getElementById('confirmVehicle').textContent = vehicleLabel;
    document.getElementById('confirmDateTime').textContent = `${formattedDate} à ${selectedDropoffTime}`;
    document.getElementById('confirmCourtesy').textContent = courtesy ? 'Citadine réservée (0 €)' : 'Non souhaité';
    document.getElementById('confirmOps').textContent = opsLabel;
    document.getElementById('confirmPrice').textContent = opsArray.length ? `${formatEuro(totalEuro)} TTC` : 'Devis gratuit avant travaux';
    document.getElementById('confirmClient').textContent = `${clientName} · ${clientPhone}`;

    lastBookingData = {
      dossier,
      dateVal,
      time: selectedDropoffTime,
      vehicleLabel,
      opsLabel
    };

    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
    showToast(`Dossier ${dossier} confirmé`);
  });

  document.getElementById('resetBookingBtn')?.addEventListener('click', () => {
    bookingConfirm.hidden = true;
    bookingForm.hidden = false;
  });

  // Real .ics calendar download
  document.getElementById('downloadIcsBtn')?.addEventListener('click', () => {
    if (!lastBookingData) return;
    const [hStr, mStr] = lastBookingData.time.replace('h', ':').split(':');
    const cleanDate = lastBookingData.dateVal.replace(/-/g, '');
    const startH = String(Number(hStr)).padStart(2, '0');
    const startM = String(Number(mStr)).padStart(2, '0');
    const endH = String(Number(hStr) + 1).padStart(2, '0');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Atelier Bellanger Rennes//FR',
      'BEGIN:VEVENT',
      `UID:${lastBookingData.dossier}@bellanger-rennes.fr`,
      `DTSTART:${cleanDate}T${startH}${startM}00`,
      `DTEND:${cleanDate}T${endH}${startM}00`,
      `SUMMARY:Atelier Bellanger — ${lastBookingData.vehicleLabel}`,
      `DESCRIPTION:Dossier ${lastBookingData.dossier} — ${lastBookingData.opsLabel}`,
      'LOCATION:18 Rue des Veyettes, 35000 Rennes',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lastBookingData.dossier}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Mobile Menu Drawer
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const closeMobileMenu = document.getElementById('closeMobileMenu');

  function setMobileMenu(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => setMobileMenu(true));
  closeMobileMenu?.addEventListener('click', () => setMobileMenu(false));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileMenu(false);
  });

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2500);
  }

  // Lenis + GSAP (safe: never stuck invisible)
  function initMotion() {
    if (prefersReducedMotion) return;

    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.0,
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
          yPercent: 8,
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
          { y: 22, opacity: 0.94 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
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
  setDefaultDate();
  selectZone('freinage');
  renderBookingSummary();
  initMotion();
})();
