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
     2. SMOOTH SCROLL (LENIS) & HEADER STATE
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');

  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        window.requestAnimationFrame(raf);
      };
      window.requestAnimationFrame(raf);
    }
  }

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------------------------------------
     3. HERO PARALLAX (All content sections render at crisp opacity: 1)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    const heroImg = document.querySelector('.hero-img');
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
  }

  /* ------------------------------------------------------------------------
     4. LIVE TICKING COUNTDOWN TO 14 OCT 2027 09:00 CEST
     ------------------------------------------------------------------------ */
  const targetTimestamp = new Date('2027-10-14T09:00:00+02:00').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tickCountdown = () => {
    const diff = Math.max(0, targetTimestamp - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = String(days).padStart(3, '0');
    if (cdHours) cdHours.textContent = pad2(hours);
    if (cdMins) cdMins.textContent = pad2(mins);
    if (cdSecs) cdSecs.textContent = pad2(secs);
  };

  tickCountdown();
  window.setInterval(tickCountdown, 1000);

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 3-DAY SCHEDULE (J1 / J2 / J3)
     ------------------------------------------------------------------------ */
  const scheduleData = {
    j1: {
      photo: '../../assets/img/gal_speaker_stage1.jpg',
      alt: 'Conférence plénière sur scène devant les dirigeants',
      capTitle: 'Jour 1 · Salon Europe',
      capDesc: "Plénières d'ouverture et macro-arbitrages industriels",
      sessions: [
        {
          time: '09:00',
          title: 'Accueil lacustre & ouverture du sommet',
          meta: 'Salon Europe · Comité Méridien',
          detail: 'Remise des dossiers macroéconomiques 2028–2035 et cadrage Chatham House.'
        },
        {
          time: '09:30',
          title: 'Énergie alpine & souveraineté électrique européenne',
          meta: 'Plénière · Claire Delmas (Helvetia Énergie)',
          detail: 'Capacités de stockage hydraulique, contrats PPA long terme et sécurisation des sites industriels.'
        },
        {
          time: '11:30',
          title: 'Tables rondes sectorielles à 18 dirigeants',
          meta: 'Salons Mont-Blanc, Semnoz & Parmelan',
          detail: 'Trois ateliers simultanés : chaînes critiques, financement CAPEX et politique salariale Europe.'
        },
        {
          time: '14:00',
          title: 'Relocaliser sans sacrifier la marge : bilan sur 11 usines',
          meta: 'Salon Europe · Laurent Vassal (Vercors Mécanique)',
          detail: 'Retour chiffré sur la robotisation collaborative et les gains de productivité nette.'
        },
        {
          time: '19:30',
          title: "Traversée privée du lac & dîner d'ouverture",
          meta: "Embarcadère de l'Impérial · Tenue de ville",
          detail: 'Navigation crépusculaire vers la rive est suivie du dîner de bienvenue.'
        }
      ]
    },
    j2: {
      photo: '../../assets/img/gal_speaker_stage2.jpg',
      alt: 'Table ronde de dirigeants sur la scène principale',
      capTitle: 'Jour 2 · Ateliers & Capital',
      capDesc: 'Financement de la décarbonation et gouvernance industrielle',
      sessions: [
        {
          time: '09:15',
          title: 'Capital patient : structurer les co-investissements européens',
          meta: 'Salon Europe · Nadia Keïta (NordCap Infrastructures)',
          detail: 'Instruments de dette verte, alliances ETI-fonds souverains et gouvernance des consortiums.'
        },
        {
          time: '11:00',
          title: 'Rencontres bilatérales curatées',
          meta: 'Salons privés du premier étage',
          detail: 'Entretiens confidentiels de 35 minutes organisés à la demande entre pairs et investisseurs.'
        },
        {
          time: '14:30',
          title: 'Cybersécurité des infrastructures critiques',
          meta: 'Atelier à huis clos · Direction technique ANSSI & pairs',
          detail: 'Exercices de continuité opérationnelle et gouvernance de crise en comité exécutif.'
        },
        {
          time: '17:00',
          title: 'Marche stratégique sur le mont Veyrier (optionnel)',
          meta: 'Départ terrasse lac · Accompagnement guides locaux',
          detail: 'Échanges informels en petits groupes sur les hauteurs du lac.'
        },
        {
          time: '20:00',
          title: 'Dîner de gala sous les verrières',
          meta: 'Grande Rotonde · Impérial Palace',
          detail: 'Dîner gastronomique signé par le chef résident et conversation hors-micro.'
        }
      ]
    },
    j3: {
      photo: '../../assets/img/gal_seminaire_cocktail.jpg',
      alt: "Dîner de réception sur la terrasse face au lac d'Annecy et aux montagnes",
      capTitle: 'Jour 3 · Synthèse & Feuille de route',
      capDesc: 'IA critique en production et restitution des travaux',
      sessions: [
        {
          time: '09:00',
          title: 'Petit-déjeuner de restitution des rapporteurs',
          meta: 'Terrasse Lacustre · 6 rapporteurs sectoriels',
          detail: 'Synthèse écrite des propositions retenues durant les ateliers des deux premiers jours.'
        },
        {
          time: '10:00',
          title: 'Déployer une IA vérifiable dans les métiers critiques',
          meta: 'Salon Europe · Étienne Müller (Institut Léman)',
          detail: 'Auditabilité des modèles, maîtrise des données propriétaires et coûts réels d’inférence.'
        },
        {
          time: '11:45',
          title: 'Clôture du sommet & agenda du cercle 2028',
          meta: 'Salon Europe · Comité Méridien',
          detail: 'Adoption du mémorandum privé remis exclusivement aux 140 signataires.'
        },
        {
          time: '12:30',
          title: 'Déjeuner debout & départs navettes Genève / TGV',
          meta: 'Jardins du Palace · Navettes toutes les 20 min',
          detail: 'Derniers échanges avant les transferts coordonnés vers la gare et l’aéroport.'
        }
      ]
    }
  };

  const scheduleList = document.getElementById('schedule-list');
  const programmePhoto = document.getElementById('programme-photo');
  const programmeCaption = document.getElementById('programme-caption');
  const dayTabs = document.querySelectorAll('.day-tab');

  const renderDay = (dayKey) => {
    const day = scheduleData[dayKey];
    if (!day || !scheduleList) return;

    scheduleList.innerHTML = day.sessions
      .map(
        (s) => `
      <article class="schedule-row">
        <div class="sch-time">${s.time}</div>
        <div class="sch-body">
          <h3>${s.title}</h3>
          <p class="sch-meta">${s.meta}</p>
          <p class="sch-detail">${s.detail}</p>
        </div>
      </article>`
      )
      .join('');

    if (programmePhoto) {
      programmePhoto.style.opacity = '0.2';
      window.setTimeout(() => {
        programmePhoto.src = day.photo;
        programmePhoto.alt = day.alt;
        programmePhoto.style.opacity = '1';
      }, 150);
    }
    if (programmeCaption) {
      programmeCaption.innerHTML = `<strong>${day.capTitle}</strong><span>${day.capDesc}</span>`;
    }
  };

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dayTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderDay(tab.dataset.day);
    });
  });

  renderDay('j1');

  /* ------------------------------------------------------------------------
     6. SPEAKER BIO MODAL
     ------------------------------------------------------------------------ */
  const speakersData = {
    delmas: {
      name: 'Claire Delmas',
      role: 'Directrice Générale · Helvetia Énergie',
      slot: 'Jeudi 14 octobre · 09h30 · Salon Europe',
      img: '../../assets/img/gal_speaker_1.jpg',
      talk: 'Énergie alpine & souveraineté électrique européenne',
      bio: 'Ingénieure des Ponts et diplômée de l’ETH Zurich, Claire Delmas dirige Helvetia Énergie depuis 2021. Elle a conduit l’interconnexion de six stations de transfert d’énergie par pompage entre la Savoie et le Valais, sécurisant l’approvisionnement bas-carbone de 38 groupes industriels.',
      points: [
        'Structure réelle des prix électriques industriels à horizon 2032.',
        'Modèles de mutualisation de stockage hydraulique franco-suisse.',
        'Arbitrages réglementaires européens sur les contrats long terme.'
      ]
    },
    vassal: {
      name: 'Laurent Vassal',
      role: 'Président · Groupe Vercors Mécanique',
      slot: 'Jeudi 14 octobre · 14h00 · Salon Europe',
      img: '../../assets/img/gal_speaker_2.jpg',
      talk: 'Relocaliser sans sacrifier la marge : bilan sur 11 usines',
      bio: 'Entrepreneur industriel à la tête d’une ETI familiale devenue leader européen des composants mécatroniques (1 900 collaborateurs), Laurent Vassal a rapatrié 42 % de ses lignes critiques entre 2023 et 2026.',
      points: [
        'Coût complet comparé Asie vs arc alpin incluant stocks et délais.',
        'Formation interne des opérateurs aux cellules robotisées flexibles.',
        'Impact constaté sur la fidélisation des grands donneurs d’ordre.'
      ]
    },
    keita: {
      name: 'Nadia Keïta',
      role: 'Associée Senior · NordCap Infrastructures',
      slot: 'Vendredi 15 octobre · 09h15 · Salon Europe',
      img: '../../assets/img/gal_speaker_3.jpg',
      talk: 'Capital patient : structurer les co-investissements européens',
      bio: 'Après douze ans à la Banque Européenne d’Investissement puis en financement de projets à Francfort, Nadia Keïta gère chez NordCap un fonds de 2,8 Md€ dédié aux infrastructures de décarbonation industrielle.',
      points: [
        'Structuration de véhicules mixtes capitaux privés / garanties publiques.',
        'Critères bancaires décisifs pour boucler un tour de table en 9 mois.',
        'Retours d’expérience sur trois sites sidérurgiques et chimiques.'
      ]
    },
    muller: {
      name: 'Étienne Müller',
      role: 'Directeur Recherche IA · Institut Léman',
      slot: 'Samedi 16 octobre · 10h00 · Salon Europe',
      img: '../../assets/img/gal_speaker_4.jpg',
      talk: 'Déployer une IA vérifiable dans les métiers critiques',
      bio: 'Docteur en informatique distribuée et ancien architecte systèmes au CERN, Étienne Müller conseille les comités techniques de groupes aéronautiques et ferroviaires sur la fiabilité des modèles spécialisés.',
      points: [
        'Modèles souverains spécialisés vs grands modèles généralistes.',
        'Calcul du retour sur investissement complet (données, calcul, gouvernance).',
        'Certification et responsabilité juridique en environnement critique.'
      ]
    }
  };

  const speakerModal = document.getElementById('speaker-modal');
  const speakerModalClose = document.getElementById('speaker-modal-close');

  const openSpeakerModal = (id) => {
    const sp = speakersData[id];
    if (!sp || !speakerModal) return;

    document.getElementById('modal-speaker-img').src = sp.img;
    document.getElementById('modal-speaker-img').alt = `Portrait de ${sp.name}`;
    document.getElementById('modal-speaker-name').textContent = sp.name;
    document.getElementById('modal-speaker-role').textContent = sp.role;
    document.getElementById('modal-speaker-slot').textContent = sp.slot;
    document.getElementById('modal-speaker-talk').textContent = sp.talk;
    document.getElementById('modal-speaker-bio').textContent = sp.bio;
    document.getElementById('modal-speaker-points').innerHTML = sp.points
      .map((pt) => `<div class="modal-point">${pt}</div>`)
      .join('');

    speakerModal.classList.add('is-open');
    speakerModal.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
  };

  const closeSpeakerModal = () => {
    if (!speakerModal) return;
    speakerModal.classList.remove('is-open');
    speakerModal.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start();
  };

  document.querySelectorAll('.speaker-row').forEach((row) => {
    row.addEventListener('click', () => openSpeakerModal(row.dataset.speakerId));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSpeakerModal(row.dataset.speakerId);
      }
    });
  });

  if (speakerModalClose) speakerModalClose.addEventListener('click', closeSpeakerModal);
  if (speakerModal) {
    speakerModal.addEventListener('click', (e) => {
      if (e.target === speakerModal) closeSpeakerModal();
    });
  }

  /* ------------------------------------------------------------------------
     7. PRIVATE PHOTO VAULT (UNLOCK WITH ANNECY27) & LIGHTBOX
     ------------------------------------------------------------------------ */
  const vaultPhotos = [
    { src: '../../assets/img/gal_seminaire_cocktail.jpg', cap: 'Dîner sur la terrasse lacustre · Impérial Palace, Annecy' },
    { src: '../../assets/img/gal_speaker_stage1.jpg', cap: "Plénière d'ouverture · Salon Europe, Annecy" },
    { src: '../../assets/img/gal_speaker_stage2.jpg', cap: 'Table ronde · Souveraineté industrielle' },
    { src: '../../assets/img/gal_domaine_nuit.jpg', cap: 'Dîner de gala · Grande Rotonde, vendredi soir' }
  ];

  const vaultForm = document.getElementById('vault-form');
  const vaultCodeInput = document.getElementById('vault-code');
  const vaultError = document.getElementById('vault-error');
  const vaultGrid = document.getElementById('vault-grid');
  const vaultGate = document.getElementById('vault-gate');
  const vaultStatus = document.getElementById('vault-status');
  const vaultStatusText = document.getElementById('vault-status-text');
  const fillDemoCode = document.getElementById('fill-demo-code');

  const unlockVault = () => {
    if (vaultGrid) {
      vaultGrid.classList.remove('is-locked');
      vaultGrid.querySelectorAll('.vault-item').forEach((btn) => {
        btn.disabled = false;
      });
    }
    if (vaultGate) vaultGate.hidden = true;
    if (vaultStatus) vaultStatus.classList.add('is-unlocked');
    if (vaultStatusText) vaultStatusText.textContent = 'Galerie déverrouillée';
    if (vaultError) vaultError.hidden = true;
  };

  if (fillDemoCode && vaultCodeInput) {
    fillDemoCode.addEventListener('click', () => {
      vaultCodeInput.value = 'ANNECY27';
      vaultCodeInput.focus();
    });
  }

  if (vaultForm) {
    vaultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (vaultCodeInput ? vaultCodeInput.value : '').trim().toUpperCase();
      if (val === 'ANNECY27') {
        unlockVault();
      } else if (vaultError) {
        vaultError.textContent = 'Code non reconnu. Utilisez le code ANNECY27 figurant sur votre invitation.';
        vaultError.hidden = false;
      }
    });
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let currentPhotoIdx = 0;

  const showLightboxPhoto = (idx) => {
    currentPhotoIdx = (idx + vaultPhotos.length) % vaultPhotos.length;
    const item = vaultPhotos[currentPhotoIdx];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.cap;
    }
    if (lightboxCaption) lightboxCaption.textContent = item.cap;
  };

  const openLightbox = (idx) => {
    showLightboxPhoto(idx);
    if (lightbox) {
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      if (lenis) lenis.stop();
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      if (lenis) lenis.start();
    }
  };

  document.querySelectorAll('.vault-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) {
        openLightbox(Number(btn.dataset.lightboxIndex || 0));
      }
    });
  });

  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxPhoto(currentPhotoIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxPhoto(currentPhotoIdx + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     8. MOBILE DRAWER & RSVP SLIDE-OVER DRAWER (QR SVG + .ICS EXPORT)
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');

  const setMobileMenu = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (lenis) (open ? lenis.stop() : lenis.start());
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => setMobileMenu(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', () => setMobileMenu(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) setMobileMenu(false);
    });
  }
  document.querySelectorAll('[data-mobile-link]').forEach((a) => {
    a.addEventListener('click', () => setMobileMenu(false));
  });

  // RSVP Drawer
  const rsvpDrawer = document.getElementById('rsvp-drawer');
  const rsvpClose = document.getElementById('rsvp-close');
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpError = document.getElementById('rsvp-error');
  const rsvpPass = document.getElementById('rsvp-pass');
  const editRsvpBtn = document.getElementById('edit-rsvp-btn');
  const downloadIcsBtn = document.getElementById('download-ics-btn');

  let attendeeState = null;
  let hasIncrementedGauge = false;

  const setRsvpDrawer = (open) => {
    if (!rsvpDrawer) return;
    setMobileMenu(false);
    rsvpDrawer.classList.toggle('is-open', open);
    rsvpDrawer.setAttribute('aria-hidden', String(!open));
    if (lenis) (open ? lenis.stop() : lenis.start());
  };

  document.querySelectorAll('[data-open-rsvp]').forEach((btn) => {
    btn.addEventListener('click', () => setRsvpDrawer(true));
  });
  if (rsvpClose) rsvpClose.addEventListener('click', () => setRsvpDrawer(false));
  if (rsvpDrawer) {
    rsvpDrawer.addEventListener('click', (e) => {
      if (e.target === rsvpDrawer) setRsvpDrawer(false);
    });
  }

  // Deterministic scannable-style SVG QR Matrix generator (21x21 Version 1 structure)
  const buildQrSvg = (seedText, fg = '#0B1A1E') => {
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
    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ${seedText}"><rect width="${size}" height="${size}" fill="#FFFFFF"/>${rects}</svg>`;
  };

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvp-name').value.trim();
      const role = document.getElementById('rsvp-role').value.trim();
      const company = document.getElementById('rsvp-company').value.trim();
      const email = document.getElementById('rsvp-email').value.trim();
      const transfer = document.getElementById('rsvp-transfer').value;
      const diet = document.getElementById('rsvp-diet').value;
      const checkedDays = Array.from(rsvpForm.querySelectorAll('input[name="days"]:checked')).map((el) => el.value);

      if (!name || !role || !company || !email.includes('@') || checkedDays.length === 0) {
        if (rsvpError) {
          rsvpError.textContent = 'Merci de renseigner votre identité complète, un courriel valide et au moins une journée.';
          rsvpError.hidden = false;
        }
        return;
      }

      if (rsvpError) rsvpError.hidden = true;

      const numericHash = Math.abs(
        Array.from(name + email).reduce((acc, ch) => (acc * 33 + ch.charCodeAt(0)) | 0, 5381)
      ) % 9000 + 1000;
      const badgeId = `MRD-27-${numericHash}`;

      attendeeState = { name, role, company, email, transfer, diet, days: checkedDays, badgeId };

      document.getElementById('pass-id').textContent = badgeId;
      document.getElementById('pass-name').textContent = name;
      document.getElementById('pass-org').textContent = `${role} · ${company}`;
      document.getElementById('pass-days').textContent = checkedDays.join(' / ');
      document.getElementById('pass-transfer').textContent = transfer;
      document.getElementById('pass-qr').innerHTML = buildQrSvg(`${badgeId}|${name}|${company}`);

      rsvpForm.hidden = true;
      if (rsvpPass) rsvpPass.hidden = false;

      if (!hasIncrementedGauge) {
        hasIncrementedGauge = true;
        const countEl = document.getElementById('gauge-count');
        const fillEl = document.getElementById('gauge-fill');
        const wrapEl = document.getElementById('gauge-bar-wrap');
        if (countEl) countEl.textContent = '119';
        if (fillEl) fillEl.style.width = '85%';
        if (wrapEl) wrapEl.setAttribute('aria-valuenow', '119');
      }
    });
  }

  if (editRsvpBtn) {
    editRsvpBtn.addEventListener('click', () => {
      if (rsvpPass) rsvpPass.hidden = true;
      if (rsvpForm) rsvpForm.hidden = false;
    });
  }

  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener('click', () => {
      const holder = attendeeState ? `${attendeeState.name} (${attendeeState.badgeId})` : 'Participant accrédité';
      const icsLines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Meridien 27 Annecy//FR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:${attendeeState ? attendeeState.badgeId : 'MRD-27'}@meridien-annecy.fr`,
        'DTSTAMP:20261228T120000Z',
        'DTSTART:20271014T070000Z',
        'DTEND:20271016T130000Z',
        'SUMMARY:Sommet Direction Méridien 27 — Annecy',
        'LOCATION:Impérial Palace, Allée de l’Impérial, 74000 Annecy, France',
        `DESCRIPTION:Badge nominatif : ${holder}. Accueil lacustre à 09h00 au Salon Europe.`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meridien-annecy-2027.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* ------------------------------------------------------------------------
     9. FOOTER EMAIL COPY-ON-CLICK + KEYBOARD ESCAPE HANDLING
     ------------------------------------------------------------------------ */
  const copyMailLink = document.getElementById('copy-mail-link');
  const copyToast = document.getElementById('copy-toast');
  if (copyMailLink) {
    copyMailLink.addEventListener('click', (e) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        e.preventDefault();
        navigator.clipboard.writeText('direction@meridien-annecy.fr').then(() => {
          if (copyToast) {
            copyToast.textContent = 'Adresse copiée dans le presse-papiers.';
            window.setTimeout(() => {
              copyToast.textContent = '';
            }, 3000);
          }
        }).catch(() => {
          window.location.href = 'mailto:direction@meridien-annecy.fr';
        });
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSpeakerModal();
      closeLightbox();
      setRsvpDrawer(false);
      setMobileMenu(false);
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') showLightboxPhoto(currentPhotoIdx - 1);
      if (e.key === 'ArrowRight') showLightboxPhoto(currentPhotoIdx + 1);
    }
  });
})();
