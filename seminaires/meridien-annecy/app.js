(function () {
  'use strict';

  /* ---------- Conditional Hub Back Button ---------- */
  function initHubBackButton() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('from') === 'hub') {
      const link = document.createElement('a');
      link.href = '../../index.html?niche=seminaires';
      link.className = 'hub-back-btn';
      link.textContent = '\u2190 Retour au portfolio';
      document.body.appendChild(link);
    }
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Programme Data & Filtering ---------- */
  const SCHEDULE_DAYS = {
    j1: {
      heading: 'Mercredi 14 octobre — Ouverture & Perspectives',
      sessions: [
        {
          time: '14:00 – 15:30',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Accueil café & remise des accréditations',
          desc: 'Arrivée des navettes Annecy TGV et Genève, dépôt des bagages à la conciergerie et café panoramique en terrasse.',
          location: 'Terrasse des Rives',
          speaker: 'Équipe Accueil Méridien'
        },
        {
          time: '15:45 – 17:30',
          category: 'pleniere',
          categoryLabel: 'Plénière',
          title: 'Plénière d\'ouverture : Cap Industriel 2030',
          desc: 'Bilan de l\'exercice écoulé, trajectoire financière triennale et investissements capacitaires sur nos onze sites européens.',
          location: 'Auditorium Veyrier',
          speaker: 'Henri-Paul Delacroix, PDG & Comité Exécutif'
        },
        {
          time: '17:45 – 19:00',
          category: 'pleniere',
          categoryLabel: 'Plénière',
          title: 'Regard extérieur : Souveraineté industrielle en Europe',
          desc: 'Conférence-débat consacrée aux chaînes d\'approvisionnement critiques et à la résilience énergétique des groupes manufacturiers.',
          location: 'Auditorium Veyrier',
          speaker: 'Pr. Claire-Lise Montet, Économiste industrielle'
        },
        {
          time: '19:30 – 22:30',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Cocktail d\'accueil & Dîner des Régions',
          desc: 'Dîner assis mettant à l\'honneur les producteurs de Haute-Savoie et les terroirs des régions d\'implantation du groupe.',
          location: 'Grande Verrière du Lac',
          speaker: 'Tables libres par affinités inter-sites'
        }
      ]
    },
    j2: {
      heading: 'Jeudi 15 octobre — Ateliers Opérationnels & Cohésion',
      sessions: [
        {
          time: '08:30 – 09:45',
          category: 'pleniere',
          categoryLabel: 'Plénière',
          title: 'Feuille de route Décarbonation & Excellence Opérationnelle',
          desc: 'Retour d\'expérience sur la ligne pilote de Chambéry et objectifs de réduction d\'intensité carbone Scope 1 & 2.',
          location: 'Auditorium Veyrier',
          speaker: 'Marc-Antoine Lemaire, Directeur Industriel'
        },
        {
          time: '10:15 – 12:15',
          category: 'atelier',
          categoryLabel: 'Ateliers',
          title: 'Ateliers thématiques — Séquence 1 (au choix)',
          desc: 'Travaux en groupes restreints de 25 personnes maximum : Usine bas-carbone, IA appliquée à la qualité, ou Fidélisation des métiers techniques.',
          location: 'Salons Semnoz, Tournette & Parmelan',
          speaker: 'Directeurs métiers & facilitateurs'
        },
        {
          time: '12:30 – 14:00',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Déjeuner buffet sur le parc',
          desc: 'Déjeuner léger face au lac et échanges informels entre équipes dirigeantes et directions fonctionnelles.',
          location: 'Pavillon du Parc',
          speaker: 'Service continu'
        },
        {
          time: '14:15 – 16:15',
          category: 'atelier',
          categoryLabel: 'Ateliers',
          title: 'Ateliers thématiques — Séquence 2 (au choix)',
          desc: 'Seconde session collaborative : Résilience achats & supply chain ou Conquête comptes clés Europe du Nord.',
          location: 'Salons Aravis & Bauges',
          speaker: 'Directeurs métiers & facilitateurs'
        },
        {
          time: '16:45 – 18:30',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Traversée privée sur le lac d\'Annecy',
          desc: 'Embarquement depuis le ponton privé de l\'hôtel vers la baie de Talloires. Temps libre et respiration alpine.',
          location: 'Ponton Les Rives du Lac',
          speaker: 'Bateau électrique privatisé'
        },
        {
          time: '20:00 – 23:30',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Dîner de Gala & Remise des Prix Innovation',
          desc: 'Soirée annuelle récompensant trois initiatives industrielles et managériales portées par les sites en 2027.',
          location: 'Salle du Belvédère',
          speaker: 'Tenue de soirée élégante'
        }
      ]
    },
    j3: {
      heading: 'Vendredi 16 octobre — Synthèse & Engagements',
      sessions: [
        {
          time: '09:00 – 10:30',
          category: 'atelier',
          categoryLabel: 'Ateliers',
          title: 'Restitution croisée des 5 ateliers',
          desc: 'Présentation synthétique des 15 décisions prioritaires retenues pour le plan d\'action 2028 par les rapporteurs de chaque groupe.',
          location: 'Auditorium Veyrier',
          speaker: 'Rapporteurs des ateliers'
        },
        {
          time: '10:45 – 12:15',
          category: 'pleniere',
          categoryLabel: 'Plénière',
          title: 'Plénière de clôture & Questions ouvertes au COMEX',
          desc: 'Session sans filtre de questions-réponses avec le Comité Exécutif et discours de clôture du Président.',
          location: 'Auditorium Veyrier',
          speaker: 'Comité Exécutif Méridien Industries'
        },
        {
          time: '12:15 – 13:45',
          category: 'convivialite',
          categoryLabel: 'Convivialité',
          title: 'Déjeuner de départ & Navettes retour',
          desc: 'Buffet déjeunatoire rapide ou panier repas sur demande. Départs des navettes vers Annecy TGV (13h45) et Genève (14h00).',
          location: 'Terrasse des Rives & Parvis',
          speaker: 'Conciergerie Méridien'
        }
      ]
    }
  };

  let activeDay = 'j1';
  let activeFilter = 'all';

  function renderSchedule() {
    const dayData = SCHEDULE_DAYS[activeDay];
    const listEl = document.getElementById('schedule-list');
    const titleEl = document.getElementById('schedule-day-title');
    const countEl = document.getElementById('schedule-count');
    if (!dayData || !listEl) return;

    titleEl.textContent = dayData.heading;
    const filtered = dayData.sessions.filter(
      (item) => activeFilter === 'all' || item.category === activeFilter
    );

    countEl.textContent = `${filtered.length} ${filtered.length > 1 ? 'temps forts affichés' : 'temps fort affiché'}`;

    if (filtered.length === 0) {
      listEl.innerHTML = '<p class="schedule-empty">Aucune session de cette catégorie n\'est programmée sur cette journée.</p>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (s) => `
        <article class="schedule-row">
          <div class="schedule-time">${s.time}</div>
          <div>
            <span class="schedule-cat">${s.categoryLabel}</span>
            <h3 class="schedule-title">${s.title}</h3>
            <p class="schedule-desc">${s.desc}</p>
          </div>
          <div class="schedule-meta">
            <span class="schedule-location">${s.location}</span>
            <span>${s.speaker}</span>
          </div>
        </article>`
      )
      .join('');
  }

  function initScheduleControls() {
    document.querySelectorAll('.day-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.day-tab').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        activeDay = btn.dataset.day;
        renderSchedule();
      });
    });

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeFilter = btn.dataset.filter;
        renderSchedule();
      });
    });

    renderSchedule();
  }

  /* ---------- Workshops & RSVP State ---------- */
  const WORKSHOPS = [
    {
      id: 'ws-decarbonation',
      title: 'Décarbonation industrielle & efficacité thermique',
      slot: 'Jeudi 10h15 · Salon Semnoz',
      capacity: 25,
      taken: 14
    },
    {
      id: 'ws-ia-qualite',
      title: 'Contrôle qualité prédictif & IA sur ligne',
      slot: 'Jeudi 10h15 · Salon Tournette',
      capacity: 25,
      taken: 22
    },
    {
      id: 'ws-talents',
      title: 'Fidélisation des techniciens & écoles internes',
      slot: 'Jeudi 10h15 · Salon Parmelan',
      capacity: 20,
      taken: 11
    },
    {
      id: 'ws-supply',
      title: 'Souveraineté achats & sécurisation supply chain',
      slot: 'Jeudi 14h15 · Salon Aravis',
      capacity: 25,
      taken: 18
    },
    {
      id: 'ws-europe',
      title: 'Développement grands comptes Europe du Nord',
      slot: 'Jeudi 14h15 · Salon Bauges',
      capacity: 20,
      taken: 19
    }
  ];

  const selectedWorkshopIds = new Set();
  let committedWorkshopIds = new Set();
  let currentRegistration = null;

  function getRemainingSeats(ws) {
    const livePending = selectedWorkshopIds.has(ws.id) && !committedWorkshopIds.has(ws.id) ? 1 : 0;
    const alreadyCommitted = committedWorkshopIds.has(ws.id) ? 1 : 0;
    return Math.max(0, ws.capacity - ws.taken - livePending - alreadyCommitted);
  }

  function renderWorkshops() {
    const container = document.getElementById('workshop-list');
    const counterEl = document.getElementById('workshop-counter');
    if (!container || !counterEl) return;

    const count = selectedWorkshopIds.size;
    counterEl.textContent = `${count} / 2 sélectionnés`;
    counterEl.classList.toggle('is-complete', count === 2);

    container.innerHTML = WORKSHOPS.map((ws) => {
      const isSelected = selectedWorkshopIds.has(ws.id);
      const remaining = getRemainingSeats(ws);
      const occupied = ws.capacity - remaining;
      const pct = Math.min(100, Math.round((occupied / ws.capacity) * 100));
      const isDisabled = !isSelected && (remaining === 0 || count >= 2);
      const isLow = remaining > 0 && remaining <= 4;
      const seatClass = remaining === 0 ? 'is-full' : isLow ? 'is-low' : '';
      const seatLabel =
        remaining === 0
          ? isSelected
            ? 'Dernière place réservée'
            : 'Complet'
          : `${remaining} / ${ws.capacity} places`;

      return `
        <label class="workshop-option ${isSelected ? 'is-selected' : ''} ${isDisabled ? 'is-disabled' : ''}">
          <input
            type="checkbox"
            name="workshops"
            value="${ws.id}"
            ${isSelected ? 'checked' : ''}
            ${isDisabled ? 'disabled' : ''}
          >
          <span>
            <span class="workshop-title">${ws.title}</span>
            <span class="workshop-sub">${ws.slot}</span>
          </span>
          <span class="workshop-seats">
            <span class="seats-text ${seatClass}">${seatLabel}</span>
            <span class="seats-bar">
              <span class="seats-bar-fill ${isLow || remaining === 0 ? 'is-low' : ''}" style="width: ${pct}%"></span>
            </span>
          </span>
        </label>
      `;
    }).join('');

    container.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.addEventListener('change', () => {
        if (input.checked) {
          if (selectedWorkshopIds.size < 2) {
            selectedWorkshopIds.add(input.value);
          }
        } else {
          selectedWorkshopIds.delete(input.value);
        }
        renderWorkshops();
      });
    });
  }

  /* ---------- Deterministic SVG QR Code Generator ---------- */
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function generateQrSvg(payload) {
    const size = 21;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    function drawFinder(r0, c0) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || center;
        }
      }
    }

    function isReserved(r, c) {
      if (r < 8 && c < 8) return true;
      if (r < 8 && c >= size - 8) return true;
      if (r >= size - 8 && c < 8) return true;
      if (r === 6 || c === 6) return true;
      return false;
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    let state = hashSeed(payload);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isReserved(r, c)) continue;
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        grid[r][c] = (state >>> 28) % 2 === 0;
      }
    }

    const rects = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" fill="#15202B"/>`);
        }
      }
    }

    const view = size + 2;
    return `<svg viewBox="0 0 ${view} ${view}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ${payload}"><rect width="${view}" height="${view}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
  }

  /* ---------- ICS Calendar File Generator ---------- */
  function escapeIcsText(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function downloadIcs(reg) {
    const wsNames = reg.workshops.map((w) => `- ${w.title} (${w.slot})`).join('\\n');
    const description = [
      `Pass Participant : ${reg.ref}`,
      `Participant : ${reg.firstName} ${reg.lastName} (${reg.department})`,
      `Ateliers sélectionnés :`,
      wsNames,
      `Navette : ${reg.shuttle}`,
      `Hébergement : ${reg.lodging}`,
      `Restauration : ${reg.diet}${reg.allergies ? ' — ' + reg.allergies : ''}`
    ].join('\\n');

    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Meridien Industries//Convention Annecy 2027//FR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${reg.ref}@meridien-industries.fr`,
      `DTSTAMP:${nowStamp}`,
      'DTSTART:20271014T120000Z',
      'DTEND:20271016T120000Z',
      'SUMMARY:Convention Annuelle Méridien Industries — Lac d\'Annecy',
      `LOCATION:${escapeIcsText('Hôtel Les Rives du Lac, 18 route du Port, 74290 Veyrier-du-Lac')}`,
      `DESCRIPTION:${description}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `convention-meridien-annecy-2027-${reg.ref.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initRsvpForm() {
    const form = document.getElementById('rsvp-form');
    const feedback = document.getElementById('form-feedback');
    const placeholder = document.getElementById('pass-placeholder');
    const passCard = document.getElementById('pass-card');
    if (!form) return;

    renderWorkshops();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.hidden = true;

      const firstName = form.firstName.value.trim();
      const lastName = form.lastName.value.trim();
      const email = form.email.value.trim();
      const department = form.department.value.trim();
      const shuttle = form.shuttle.value;
      const lodging = form.lodging.value;
      const diet = form.diet.value;
      const allergies = form.allergies.value.trim();

      const errors = [];
      if (!firstName || !lastName) errors.push('Veuillez renseigner votre prénom et votre nom.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Veuillez saisir une adresse e-mail professionnelle valide.');
      }
      if (!department) errors.push('Veuillez sélectionner votre direction ou site de rattachement.');
      if (selectedWorkshopIds.size !== 2) {
        errors.push('Veuillez sélectionner exactement deux ateliers pour finaliser votre parcours.');
      }

      if (errors.length > 0) {
        feedback.textContent = errors.join(' ');
        feedback.hidden = false;
        return;
      }

      // Commit seats cleanly
      committedWorkshopIds = new Set(selectedWorkshopIds);
      renderWorkshops();

      const chosenWorkshops = WORKSHOPS.filter((w) => committedWorkshopIds.has(w.id));
      const numericHash = (hashSeed(`${firstName}${lastName}${email}`) % 8999) + 1000;
      const ref = `MI-27-${numericHash}`;

      currentRegistration = {
        ref,
        firstName,
        lastName,
        email,
        department,
        workshops: chosenWorkshops,
        shuttle,
        lodging,
        diet,
        allergies
      };

      document.getElementById('pass-ref').textContent = ref;
      document.getElementById('pass-name').textContent = `${firstName} ${lastName}`;
      document.getElementById('pass-dept').textContent = department;
      document.getElementById('pass-email').textContent = email;
      document.getElementById('pass-shuttle').textContent = shuttle;
      document.getElementById('pass-lodging').textContent = lodging;
      document.getElementById('pass-diet').textContent = allergies ? `${diet} (${allergies})` : diet;

      const wsListEl = document.getElementById('pass-workshops');
      wsListEl.innerHTML = chosenWorkshops
        .map((w) => `<li><strong>${w.title}</strong><br><span style="color:#54606C;font-size:0.8rem;">${w.slot}</span></li>`)
        .join('');

      document.getElementById('pass-qr').innerHTML = generateQrSvg(`${ref}|${email}|ANNECY27`);

      placeholder.hidden = true;
      passCard.hidden = false;
      passCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    document.getElementById('btn-download-ics').addEventListener('click', () => {
      if (currentRegistration) downloadIcs(currentRegistration);
    });

    document.getElementById('btn-print-pass').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btn-edit-rsvp').addEventListener('click', () => {
      form.firstName.focus();
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- Post-Event Gallery & Lightbox ---------- */
  const GALLERY_CODE = 'ANNECY27';
  const GALLERY_PHOTOS = [
    {
      src: '../../assets/img/n1_meridien_annecy_hero.jpg',
      title: 'Ouverture sur la terrasse du lac',
      desc: 'Mercredi matin · Hôtel Les Rives du Lac, Veyrier-du-Lac'
    },
    {
      src: '../../assets/img/gal_seminaire_cocktail.jpg',
      title: 'Cocktail des régions & échanges COMEX',
      desc: 'Mercredi soir · Grande Verrière panoramique'
    },
    {
      src: '../../assets/img/gal_formation_atelier.jpg',
      title: 'Atelier Décarbonation & Excellence',
      desc: 'Jeudi matin · Travaux en groupes restreints, Salon Semnoz'
    },
    {
      src: '../../assets/img/gal_domaine_nuit.jpg',
      title: 'Soirée annuelle & Prix Innovation',
      desc: 'Jeudi soir · Dîner de gala au Belvédère'
    },
    {
      src: '../../assets/img/gal_domaine_vignes.jpg',
      title: 'Parenthèse alpine de fin de journée',
      desc: 'Jeudi fin d\'après-midi · Lumière d\'octobre sur les reliefs'
    }
  ];

  let lightboxIndex = 0;

  function renderLightbox() {
    const item = GALLERY_PHOTOS[lightboxIndex];
    if (!item) return;
    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.desc;
    document.getElementById('lightbox-counter').textContent = `${lightboxIndex + 1} / ${GALLERY_PHOTOS.length}`;
  }

  function openLightbox(index) {
    lightboxIndex = index;
    renderLightbox();
    const lb = document.getElementById('lightbox');
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  function initGallery() {
    const unlockForm = document.getElementById('gallery-unlock-form');
    const codeInput = document.getElementById('gallery-code');
    const errorEl = document.getElementById('gallery-error');
    const gate = document.getElementById('gallery-gate');
    const unlocked = document.getElementById('gallery-unlocked');
    const grid = document.getElementById('gallery-grid');
    const lockBtn = document.getElementById('btn-lock-gallery');

    if (!unlockForm || !grid) return;

    grid.innerHTML = GALLERY_PHOTOS.map(
      (photo, idx) => `
      <figure class="gallery-item" tabindex="0" role="button" aria-label="Agrandir : ${photo.title}" data-index="${idx}">
        <div class="gallery-img-wrap">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy">
        </div>
        <figcaption class="gallery-caption">
          <strong>${photo.title}</strong>
          <span>0${idx + 1}</span>
        </figcaption>
      </figure>`
    ).join('');

    grid.querySelectorAll('.gallery-item').forEach((item) => {
      const idx = Number(item.dataset.index);
      item.addEventListener('click', () => openLightbox(idx));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    unlockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = codeInput.value.trim().toUpperCase();
      if (val === GALLERY_CODE) {
        errorEl.hidden = true;
        gate.hidden = true;
        unlocked.hidden = false;
      } else {
        errorEl.textContent = 'Code non reconnu. Utilisez le code d\'accès communiqué (démo : ANNECY27).';
        errorEl.hidden = false;
      }
    });

    lockBtn.addEventListener('click', () => {
      unlocked.hidden = true;
      gate.hidden = false;
      codeInput.value = '';
    });

    // Lightbox events
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    lb.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);

    document.getElementById('lightbox-prev').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
      renderLightbox();
    });

    document.getElementById('lightbox-next').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % GALLERY_PHOTOS.length;
      renderLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        lightboxIndex = (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
        renderLightbox();
      }
      if (e.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + 1) % GALLERY_PHOTOS.length;
        renderLightbox();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHubBackButton();
    initMobileNav();
    initScheduleControls();
    initRsvpForm();
    initGallery();
  });
})();
