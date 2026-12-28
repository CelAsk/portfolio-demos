'use strict';

(() => {
  /* ------------------------------------------------------------------------
     1. HUB FLOATING RETURN LINK (?from=hub)
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const hubLink = document.getElementById('hub-return');
  if (hubLink && params.get('from') === 'hub') {
    hubLink.hidden = false;
  }

  /* ------------------------------------------------------------------------
     2. NATIVE SCROLL (No Lenis interception, no opacity:0 reveal traps)
     ------------------------------------------------------------------------ */
  // All sections render immediately at crisp opacity: 1 with native scrolling.

  /* ------------------------------------------------------------------------
     3. LIVE TICKING COUNTDOWN TO 24 JUNE 2027 09:00 CEST
     ------------------------------------------------------------------------ */
  const targetMs = new Date('2027-06-24T09:00:00+02:00').getTime();
  const elDays = document.getElementById('b-days');
  const elHours = document.getElementById('b-hours');
  const elMins = document.getElementById('b-mins');
  const elSecs = document.getElementById('b-secs');
  const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

  const updateCountdown = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    if (elDays) elDays.textContent = String(d).padStart(3, '0');
    if (elHours) elHours.textContent = pad2(h);
    if (elMins) elMins.textContent = pad2(m);
    if (elSecs) elSecs.textContent = pad2(s);
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     4. RIGHT-GUTTER 5-DOT NAVIGATION RAIL ACTIVE OBSERVER
     ------------------------------------------------------------------------ */
  const railDots = document.querySelectorAll('.rail-dot');
  const trackedIds = ['hero', 'apropos', 'programme', 'sejour', 'accreditation'];
  const trackedSections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            railDots.forEach((dot) => {
              dot.classList.toggle('is-active', dot.dataset.section === activeId);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );
    trackedSections.forEach((sec) => io.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. MOBILE MENU DRAWER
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
  document.querySelectorAll('[data-close-mobile]').forEach((a) => {
    a.addEventListener('click', () => setMobileOpen(false));
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE TRACK FILTER ON 3-COLUMN DAY MATRIX
     ------------------------------------------------------------------------ */
  const trackBtns = document.querySelectorAll('.track-btn');
  const slotItems = document.querySelectorAll('.slot-item');

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.track;
      trackBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      slotItems.forEach((item) => {
        const match = selected === 'all' || item.dataset.track === selected;
        item.classList.toggle('is-filtered-out', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. PHOTO ARCHIVES VAULT (UNLOCK WITH BORDEAUX27) & LIGHTBOX
     ------------------------------------------------------------------------ */
  const bPhotos = [
    { src: '../../assets/img/gal_domaine_vignes.jpg', cap: "Allée des graves · Matinée d'ouverture" },
    { src: '../../assets/img/gal_seminaire_cocktail.jpg', cap: "Cocktail des pôles · Cour d'honneur" },
    { src: '../../assets/img/gal_domaine_nuit.jpg', cap: 'Banquet du vendredi soir · Chai' },
    { src: '../../assets/img/n1_vera_bordeaux_hero.jpg', cap: "Façade Sud · Lumière de fin d'après-midi" }
  ];

  const vaultForm = document.getElementById('b-vault-form');
  const vaultInput = document.getElementById('b-vault-input');
  const vaultGrid = document.getElementById('b-vault-grid');
  const vaultOverlay = document.getElementById('b-vault-overlay');
  const vaultBadge = document.getElementById('b-vault-badge');
  const vaultError = document.getElementById('b-vault-error');
  const fillCodeBtn = document.getElementById('b-fill-code');

  if (fillCodeBtn && vaultInput) {
    fillCodeBtn.addEventListener('click', () => {
      vaultInput.value = 'BORDEAUX27';
      vaultInput.focus();
    });
  }

  if (vaultForm) {
    vaultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (vaultInput ? vaultInput.value : '').trim().toUpperCase();
      if (val === 'BORDEAUX27') {
        if (vaultGrid) {
          vaultGrid.classList.remove('is-locked');
          vaultGrid.querySelectorAll('.b-vault-card').forEach((btn) => {
            btn.disabled = false;
          });
        }
        if (vaultOverlay) vaultOverlay.hidden = true;
        if (vaultBadge) {
          vaultBadge.textContent = 'Déverrouillé';
          vaultBadge.classList.add('is-open');
        }
        if (vaultError) vaultError.hidden = true;
      } else if (vaultError) {
        vaultError.textContent = 'Code incorrect. Essayez BORDEAUX27 pour accéder aux archives.';
        vaultError.hidden = false;
      }
    });
  }

  // Lightbox
  const lb = document.getElementById('b-lightbox');
  const lbImg = document.getElementById('b-lb-img');
  const lbCap = document.getElementById('b-lb-cap');
  let lbIndex = 0;

  const setLbPhoto = (idx) => {
    lbIndex = (idx + bPhotos.length) % bPhotos.length;
    if (lbImg) {
      lbImg.src = bPhotos[lbIndex].src;
      lbImg.alt = bPhotos[lbIndex].cap;
    }
    if (lbCap) lbCap.textContent = bPhotos[lbIndex].cap;
  };

  const openLb = (idx) => {
    setLbPhoto(idx);
    if (lb) {
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
    }
  };

  const closeLb = () => {
    if (lb) {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
    }
  };

  document.querySelectorAll('.b-vault-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) openLb(Number(btn.dataset.bPhoto || 0));
    });
  });

  const lbCloseBtn = document.getElementById('b-lb-close');
  const lbPrevBtn = document.getElementById('b-lb-prev');
  const lbNextBtn = document.getElementById('b-lb-next');
  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLb);
  if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => setLbPhoto(lbIndex - 1));
  if (lbNextBtn) lbNextBtn.addEventListener('click', () => setLbPhoto(lbIndex + 1));
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLb();
    });
  }

  /* ------------------------------------------------------------------------
     8. UNDERLINE-ONLY ACCREDITATION FORM -> QR SVG PASS + .ICS DOWNLOAD
     ------------------------------------------------------------------------ */
  const buildQrSvg = (seedText, fg = '#08254F') => {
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
        hash ^= (r * 29 + c * 13) & 0xff;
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
    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ${seedText}"><rect width="${size}" height="${size}" fill="#FAF8EE"/>${rects}</svg>`;
  };

  const rsvpForm = document.getElementById('b-rsvp-form');
  const rsvpError = document.getElementById('b-rsvp-error');
  const passPanel = document.getElementById('b-pass-panel');
  const editPassBtn = document.getElementById('b-edit-pass');
  const downloadIcsBtn = document.getElementById('b-download-ics');
  let guestPass = null;

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('b-name').value.trim();
      const team = document.getElementById('b-team').value.trim();
      const email = document.getElementById('b-email').value.trim();
      const track = document.getElementById('b-track').value;
      const shuttle = document.getElementById('b-shuttle').value;

      if (!name || !team || !email.includes('@')) {
        if (rsvpError) {
          rsvpError.textContent = 'Merci de renseigner votre nom, votre pôle et une adresse courriel valide.';
          rsvpError.hidden = false;
        }
        return;
      }

      if (rsvpError) rsvpError.hidden = true;

      const codeNum = (Math.abs(Array.from(name + team).reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 17)) % 9000) + 1000;
      const passId = `SOL-27-${codeNum}`;
      guestPass = { name, team, email, track, shuttle, passId };

      document.getElementById('b-pass-code').textContent = passId;
      document.getElementById('b-pass-name').textContent = name;
      document.getElementById('b-pass-team').textContent = team;
      document.getElementById('b-pass-track').textContent = track;
      document.getElementById('b-pass-shuttle').textContent = shuttle;
      document.getElementById('b-pass-qr').innerHTML = buildQrSvg(`${passId}|${name}|${team}`);

      rsvpForm.hidden = true;
      if (passPanel) passPanel.hidden = false;
    });
  }

  if (editPassBtn) {
    editPassBtn.addEventListener('click', () => {
      if (passPanel) passPanel.hidden = true;
      if (rsvpForm) rsvpForm.hidden = false;
    });
  }

  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener('click', () => {
      const label = guestPass ? `${guestPass.name} (${guestPass.passId})` : 'Participant Atelier Solaire';
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Atelier Solaire 27 Bordeaux//FR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:${guestPass ? guestPass.passId : 'SOL-27'}@atelier-solaire.fr`,
        'DTSTAMP:20261228T120000Z',
        'DTSTART:20270624T073000Z',
        'DTEND:20270626T130000Z',
        'SUMMARY:Convention Annuelle Atelier Solaire 27 — Bordeaux',
        'LOCATION:Château Lagrange, Pessac-Léognan, 33650 Bordeaux, France',
        `DESCRIPTION:Pass nominatif : ${label}. Accueil navettes gare Bordeaux Saint-Jean dès 08h30.`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'atelier-solaire-bordeaux-2027.ics';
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
    } else if (lb && lb.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') setLbPhoto(lbIndex - 1);
      if (e.key === 'ArrowRight') setLbPhoto(lbIndex + 1);
    }
  });
})();
