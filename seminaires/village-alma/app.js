'use strict';

(() => {
  /* ------------------------------------------------------------------------
     1. HUB RETURN (?from=hub) & DEMO RIBBON CLOSE
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const hubLink = document.getElementById('hub-return');
  if (hubLink && params.get('from') === 'hub') {
    hubLink.hidden = false;
  }

  const demoRibbon = document.getElementById('demo-ribbon');
  const closeRibbonBtn = document.getElementById('close-ribbon');
  if (closeRibbonBtn && demoRibbon) {
    closeRibbonBtn.addEventListener('click', () => {
      demoRibbon.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     2. MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');

  const setMobileOpen = (open) => {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(open));
  };

  if (mobileToggle) mobileToggle.addEventListener('click', () => setMobileOpen(true));
  if (mobileClose) mobileClose.addEventListener('click', () => setMobileOpen(false));
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) setMobileOpen(false);
    });
  }
  document.querySelectorAll('[data-close-mobile]').forEach((el) => {
    el.addEventListener('click', () => setMobileOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. LIVE TICKING COUNTDOWN (always ~42 days ahead for demo freshness)
     ------------------------------------------------------------------------ */
  const targetMs = Date.now() + 42 * 86400000 + 8 * 3600000 + 24 * 60000;
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

  const updateCountdown = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (cdDays) cdDays.textContent = String(d).padStart(3, '0');
    if (cdHours) cdHours.textContent = pad2(h);
    if (cdMins) cdMins.textContent = pad2(m);
    if (cdSecs) cdSecs.textContent = pad2(s);
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     4. INTERACTIVE SCHEDULE FILTER
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-pill');
  const slots = document.querySelectorAll('.slot');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      slots.forEach((slot) => {
        const match = target === 'all' || slot.dataset.cat === target;
        slot.classList.toggle('is-dimmed', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. LIVE-QUOTA ACTIVITIES SELECTOR (MAX 2, SYNCED TO RSVP FORM)
     ------------------------------------------------------------------------ */
  const activityCards = document.querySelectorAll('.activity-card');
  const counterEl = document.getElementById('selected-counter');
  const hintEl = document.getElementById('activities-hint');
  const activitiesInput = document.getElementById('f-activities');
  const selectedActivities = [];

  const syncActivitiesUI = () => {
    const count = selectedActivities.length;
    if (counterEl) {
      counterEl.textContent = `${count} / 2 ${count > 1 ? 'choisies' : 'choisie'}`;
    }
    if (activitiesInput) {
      activitiesInput.value = selectedActivities.join(' + ');
    }
    if (hintEl) {
      hintEl.textContent = count
        ? `Sélection enregistrée : ${selectedActivities.join(' · ')}`
        : 'Cliquez sur vos activités pour les pré-remplir dans votre Pass Village.';
    }
  };

  activityCards.forEach((card) => {
    card.addEventListener('click', () => {
      const name = card.dataset.activity;
      const max = Number(card.dataset.max || 40);
      let current = Number(card.dataset.current || 30);
      const idx = selectedActivities.indexOf(name);

      if (idx >= 0) {
        selectedActivities.splice(idx, 1);
        card.classList.remove('is-selected');
        current -= 1;
      } else {
        if (selectedActivities.length >= 2) {
          // Deselect oldest choice smoothly
          const removed = selectedActivities.shift();
          activityCards.forEach((other) => {
            if (other.dataset.activity === removed) {
              other.classList.remove('is-selected');
              const oMax = Number(other.dataset.max || 40);
              const oCur = Number(other.dataset.current || 30) - 1;
              other.dataset.current = String(oCur);
              const leftEl = other.querySelector('.seats-left');
              const barEl = other.querySelector('.act-bar span');
              if (leftEl) leftEl.textContent = String(Math.max(0, oMax - oCur));
              if (barEl) barEl.style.width = `${Math.min(100, Math.round((oCur / oMax) * 100))}%`;
            }
          });
        }
        selectedActivities.push(name);
        card.classList.add('is-selected');
        current += 1;
      }

      card.dataset.current = String(current);
      const seatsLeftEl = card.querySelector('.seats-left');
      const barFillEl = card.querySelector('.act-bar span');
      if (seatsLeftEl) seatsLeftEl.textContent = String(Math.max(0, max - current));
      if (barFillEl) barFillEl.style.width = `${Math.min(100, Math.round((current / max) * 100))}%`;

      syncActivitiesUI();
    });
  });

  /* ------------------------------------------------------------------------
     6. PRIVATE PHOTO VAULT (UNLOCK WITH ALMA26) + LIGHTBOX
     ------------------------------------------------------------------------ */
  const photos = [
    { src: 'img/village-alma-groupe.jpg', cap: 'Photo de famille · Les 350 collaborateurs devant le domaine' },
    { src: 'img/village-alma-keynote.jpg', cap: 'Keynote stratégique dans la salle de cinéma' },
    { src: 'img/village-alma-blasons.jpg', cap: 'Le « A » géant et les 32 blasons peints par les équipes' },
    { src: 'img/village-alma-jeux.jpg', cap: 'Remise de la Roue trophée des Jeux d’Alma' },
    { src: 'img/village-alma-enseigne.jpg', cap: 'Place du Marché · Enseigne ALMA et guirlandes guinguette' },
    { src: 'img/village-alma-illustration.jpg', cap: 'Affiche officielle illustrée du Village d’Alma' }
  ];

  const vaultForm = document.getElementById('vault-form');
  const vaultInput = document.getElementById('vault-input');
  const vaultGrid = document.getElementById('vault-grid');
  const vaultOverlay = document.getElementById('vault-overlay');
  const vaultStatus = document.getElementById('vault-status');
  const vaultError = document.getElementById('vault-error');
  const fillCodeBtn = document.getElementById('fill-demo-code');

  if (fillCodeBtn && vaultInput) {
    fillCodeBtn.addEventListener('click', () => {
      vaultInput.value = 'ALMA26';
      vaultInput.focus();
    });
  }

  if (vaultForm) {
    vaultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (vaultInput ? vaultInput.value : '').trim().toUpperCase();
      if (val === 'ALMA26') {
        if (vaultGrid) {
          vaultGrid.classList.remove('is-locked');
          vaultGrid.querySelectorAll('.vault-tile').forEach((tile) => {
            tile.disabled = false;
          });
        }
        if (vaultOverlay) vaultOverlay.hidden = true;
        if (vaultStatus) {
          vaultStatus.textContent = 'Album déverrouillé · 6 clichés HD';
          vaultStatus.classList.add('is-unlocked');
        }
        if (vaultError) vaultError.hidden = true;
      } else if (vaultError) {
        vaultError.textContent = 'Code incorrect. Essayez ALMA26 pour tester l’ouverture de l’album.';
        vaultError.hidden = false;
      }
    });
  }

  // Lightbox controls
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  let lbIndex = 0;

  const setLbPhoto = (idx) => {
    lbIndex = (idx + photos.length) % photos.length;
    if (lbImg) {
      lbImg.src = photos[lbIndex].src;
      lbImg.alt = photos[lbIndex].cap;
    }
    if (lbCap) lbCap.textContent = photos[lbIndex].cap;
  };

  const openLb = (idx) => {
    setLbPhoto(idx);
    if (lightbox) {
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }
  };

  const closeLb = () => {
    if (lightbox) {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };

  document.querySelectorAll('.vault-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      if (!tile.disabled) openLb(Number(tile.dataset.photoIdx || 0));
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lbPrev) lbPrev.addEventListener('click', () => setLbPhoto(lbIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => setLbPhoto(lbIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
  }

  /* ------------------------------------------------------------------------
     7. RSVP FORM -> DETERMINISTIC QR SVG PASS + .ICS + AGENCY CSV EXPORT
     ------------------------------------------------------------------------ */
  const buildQrSvg = (seedText, fg = '#1A1917') => {
    const size = 21;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || center;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isReserved = (r, c) =>
      (r < 8 && c < 8) ||
      (r < 8 && c >= size - 8) ||
      (r >= size - 8 && c < 8) ||
      r === 6 ||
      c === 6;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isReserved(r, c)) continue;
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 28) % 2 === 0;
      }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="${fg}"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Pass ${seedText}"><rect width="${size}" height="${size}" fill="#FAF5EC"/>${rects}</svg>`;
  };

  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpError = document.getElementById('rsvp-error');
  const passResult = document.getElementById('pass-result');
  const btnEdit = document.getElementById('btn-edit');
  const btnIcs = document.getElementById('btn-ics');
  const btnCsv = document.getElementById('btn-csv');
  const liveRegEl = document.getElementById('live-registered');
  const liveProgEl = document.getElementById('live-progress');
  let passData = null;
  let hasIncremented = false;

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const squad = document.getElementById('f-squad').value;
      const shuttle = document.getElementById('f-shuttle').value;
      const diet = document.getElementById('f-diet').value;
      const acts = selectedActivities.length ? selectedActivities.join(' · ') : 'Parcours libre au Village';

      if (!name || !email.includes('@') || !squad) {
        if (rsvpError) {
          rsvpError.textContent = 'Merci de renseigner votre nom, un email valide et votre pôle.';
          rsvpError.hidden = false;
        }
        return;
      }

      if (rsvpError) rsvpError.hidden = true;

      const codeNum = (Math.abs(Array.from(name + squad).reduce((a, c) => (a * 33 + c.charCodeAt(0)) | 0, 23)) % 9000) + 1000;
      const passId = `ALM-${codeNum}`;
      passData = { passId, name, email, squad, shuttle, diet, acts };

      document.getElementById('pass-code').textContent = passId;
      document.getElementById('pass-name').textContent = name;
      document.getElementById('pass-squad').textContent = squad;
      document.getElementById('pass-shuttle').textContent = shuttle;
      document.getElementById('pass-diet').textContent = diet;
      document.getElementById('pass-acts').textContent = acts;
      document.getElementById('pass-qr').innerHTML = buildQrSvg(`${passId}|${name}|${squad}`);

      if (!hasIncremented && liveRegEl && liveProgEl) {
        liveRegEl.textContent = '319';
        liveProgEl.style.width = '91.2%';
        hasIncremented = true;
      }

      rsvpForm.hidden = true;
      if (passResult) passResult.hidden = false;
    });
  }

  if (btnEdit) {
    btnEdit.addEventListener('click', () => {
      if (passResult) passResult.hidden = true;
      if (rsvpForm) rsvpForm.hidden = false;
    });
  }

  if (btnIcs) {
    btnIcs.addEventListener('click', () => {
      const label = passData ? `${passData.name} (${passData.passId})` : "Participant Le Village d'Alma";
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Le Village d Alma//Portail Participant//FR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:${passData ? passData.passId : 'ALM-2026'}@village-alma.demo`,
        'DTSTAMP:20261229T120000Z',
        'DTSTART:20270616T080000Z',
        'DTEND:20270618T133000Z',
        "SUMMARY:Le Village d'Alma — Offsite Annuel (350 collaborateurs)",
        'LOCATION:Domaine privatisé Le Village d’Alma, France',
        `DESCRIPTION:Pass nominatif : ${label}. Activités : ${passData ? passData.acts : 'Parcours libre'}.`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'le-village-dalma-pass.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Agency 45.8 CSV Export Demo (shows how cleanly RSVP/diet/activities land in Excel/Google Sheets)
  if (btnCsv) {
    btnCsv.addEventListener('click', () => {
      if (!passData) return;
      const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const headers = ['Pass_ID', 'Nom', 'Email', 'Pole', 'Navette', 'Regime_Allergies', 'Activites_Choisies'];
      const row = [passData.passId, passData.name, passData.email, passData.squad, passData.shuttle, passData.diet, passData.acts];
      const csv = '\uFEFF' + [headers.map(esc).join(';'), row.map(esc).join(';')].join('\r\n');

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `export-45-8-village-alma-${passData.passId}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLb();
      setMobileOpen(false);
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') setLbPhoto(lbIndex - 1);
      if (e.key === 'ArrowRight') setLbPhoto(lbIndex + 1);
    }
  });
})();
