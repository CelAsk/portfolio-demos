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
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Multi-Room Agenda Data ---------- */
  const SESSIONS = [
    {
      id: 's-ouverture',
      start: 540, // 09:00
      end: 615,   // 10:15
      timeLabel: '09:00 – 10:15',
      room: 'Grande Halle',
      title: 'Plénière d\'ouverture : Architecture Groupe Nordia 2027–2030',
      desc: 'Cap stratégique des cinq filiales, allocation des investissements numériques et feuille de route sobriété énergétique.',
      speaker: 'Benoît Deschamps, Président Groupe Nordia'
    },
    {
      id: 's-halle-1045',
      start: 645, // 10:45
      end: 720,   // 12:00
      timeLabel: '10:45 – 12:00',
      room: 'Grande Halle',
      title: 'Gouvernance des données inter-filiales : bilan an 1',
      desc: 'Standardisation des référentiels clients, sécurité des échanges et gains de réactivité commerciale mesurés.',
      speaker: 'Nadia Benali, Directrice Data Groupe'
    },
    {
      id: 's-brique-1045',
      start: 645,
      end: 720,
      timeLabel: '10:45 – 12:00',
      room: 'Salle Brique',
      title: 'Décarbonation du fret & plateformes logistiques bas-carbone',
      desc: 'Électrification des flottes régionales, report modal ferroviaire et pilotage énergétique des 34 sites.',
      speaker: 'Olivier Van Der Berg, DG Nordia Logistique'
    },
    {
      id: 's-lab-1045',
      start: 645,
      end: 720,
      timeLabel: '10:45 – 12:00',
      room: 'Studio Lab',
      title: 'Atelier IA générative pour les équipes achats & juridique',
      desc: 'Démonstration en direct sur appels d\'offres réels, cadre de confidentialité et limites d\'usage.',
      speaker: 'Équipe Nordia Digital & Lab Juridique'
    },
    {
      id: 's-halle-1400',
      start: 840, // 14:00
      end: 915,   // 15:15
      timeLabel: '14:00 – 15:15',
      room: 'Grande Halle',
      title: 'Pilotage de la performance opérationnelle en temps réel',
      desc: 'Comment nos directions de sites exploitent les tableaux de bord unifiés sans alourdir le reporting.',
      speaker: 'Sandrine Lefebvre, Directrice Financière'
    },
    {
      id: 's-brique-1400',
      start: 840,
      end: 915,
      timeLabel: '14:00 – 15:15',
      room: 'Salle Brique',
      title: 'Réhabilitation des actifs immobiliers industriels',
      desc: 'Rénovation thermique, autoconsommation photovoltaïque en toiture et valorisation patrimoniale.',
      speaker: 'François-Xavier Caron, Nordia Immobilier'
    },
    {
      id: 's-lab-1400',
      start: 840,
      end: 915,
      timeLabel: '14:00 – 15:15',
      room: 'Studio Lab',
      title: 'Cybersécurité industrielle : exercice de crise dirigé',
      desc: 'Simulation d\'incident sur chaîne d\'exploitation, protocole de décision COMEX et continuité d\'activité.',
      speaker: 'Romain Delattre, RSSI Groupe'
    },
    {
      id: 's-halle-1545',
      start: 945, // 15:45
      end: 1020,  // 17:00
      timeLabel: '15:45 – 17:00',
      room: 'Grande Halle',
      title: 'Table ronde : Manager la transformation sans fatigue organisationnelle',
      desc: 'Quatre directeurs d\'entités partagent sans détour leurs arbitrages, freins rencontrés et rituels efficaces.',
      speaker: 'Direction RH & Directeurs de filiales'
    },
    {
      id: 's-brique-1545',
      start: 945,
      end: 1020,
      timeLabel: '15:45 – 17:00',
      room: 'Salle Brique',
      title: 'Réseaux de chaleur & contrats d\'approvisionnement long terme',
      desc: 'Sécurisation tarifaire 2027–2032 et synergies entre Nordia Énergie et les collectivités des Hauts-de-France.',
      speaker: 'Valérie Dutoit, Nordia Énergie'
    },
    {
      id: 's-lab-1545',
      start: 945,
      end: 1020,
      timeLabel: '15:45 – 17:00',
      room: 'Studio Lab',
      title: 'Design de services internes : simplifier les outils métiers',
      desc: 'Méthodologie terrain pour supprimer les irritants quotidiens des équipes opérationnelles en 90 jours.',
      speaker: 'Clara Moreau, Lead Produit Nordia Digital'
    },
    {
      id: 's-cloture',
      start: 1035, // 17:15
      end: 1095,   // 18:15
      timeLabel: '17:15 – 18:15',
      room: 'Grande Halle',
      title: 'Synthèse, feuille de route Q2–Q4 & clôture du Forum',
      desc: 'Arbitrages retenus de la journée, calendrier des comités filiales et ouverture du cocktail networking.',
      speaker: 'Comité de Direction Groupe Nordia'
    }
  ];

  // Pre-select opening keynote to make the drawer immediately understandable if opened
  const selectedIds = new Set(['s-ouverture']);
  let activeRoom = 'all';
  let currentBadge = null;

  function findConflicts(idsSet) {
    const chosen = SESSIONS.filter((s) => idsSet.has(s.id)).sort((a, b) => a.start - b.start);
    const conflictIds = new Set();
    const conflictPairs = [];

    for (let i = 0; i < chosen.length; i++) {
      for (let j = i + 1; j < chosen.length; j++) {
        const a = chosen[i];
        const b = chosen[j];
        if (a.start < b.end && b.start < a.end) {
          conflictIds.add(a.id);
          conflictIds.add(b.id);
          conflictPairs.push(`${a.timeLabel} (${a.room} / ${b.room})`);
        }
      }
    }
    return { conflictIds, conflictPairs };
  }

  function roomClass(room) {
    if (room === 'Grande Halle') return 'room-halle';
    if (room === 'Salle Brique') return 'room-brique';
    return 'room-lab';
  }

  function renderAgenda() {
    const container = document.getElementById('agenda-slots');
    if (!container) return;

    const { conflictIds } = findConflicts(selectedIds);
    const visible = SESSIONS.filter((s) => activeRoom === 'all' || s.room === activeRoom);

    // Group by timeLabel preserving chronological order
    const slotMap = new Map();
    visible.forEach((session) => {
      if (!slotMap.has(session.timeLabel)) {
        slotMap.set(session.timeLabel, []);
      }
      slotMap.get(session.timeLabel).push(session);
    });

    const html = [];
    slotMap.forEach((items, timeLabel) => {
      const isSingle = items.length === 1;
      const slotNote = isSingle ? 'Session commune' : `${items.length} pistes en parallèle`;

      html.push(`
        <div class="slot-group">
          <div class="slot-header">
            <span class="slot-time-label">${timeLabel}</span>
            <span class="slot-note">${slotNote}</span>
          </div>
          <div class="slot-cards ${isSingle ? 'is-single' : ''}">
            ${items
              .map((s) => {
                const isSel = selectedIds.has(s.id);
                const hasConflict = isSel && conflictIds.has(s.id);
                return `
                  <article class="session-card ${isSel ? 'is-selected' : ''} ${hasConflict ? 'has-conflict' : ''}">
                    <div>
                      <div class="session-top">
                        <span class="session-room ${roomClass(s.room)}">${s.room}</span>
                        <span class="session-time-badge">${s.timeLabel}</span>
                      </div>
                      <h3>${s.title}</h3>
                      <p class="session-desc">${s.desc}</p>
                      <p class="session-speaker">${s.speaker}</p>
                      ${
                        hasConflict
                          ? `<p class="session-conflict-flag">Chevauchement horaire détecté (${s.timeLabel})</p>`
                          : ''
                      }
                    </div>
                    <button type="button" class="session-toggle-btn" data-session-id="${s.id}">
                      ${isSel ? 'Retirer de mon parcours' : '+ Ajouter à mon parcours'}
                    </button>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `);
    });

    container.innerHTML = html.join('');

    container.querySelectorAll('.session-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sessionId;
        if (selectedIds.has(id)) {
          selectedIds.delete(id);
        } else {
          selectedIds.add(id);
        }
        syncAllParcoursViews();
      });
    });
  }

  function renderDrawer() {
    const count = selectedIds.size;
    document.getElementById('header-parcours-count').textContent = String(count);
    document.getElementById('inline-parcours-count').textContent = String(count);
    document.getElementById('drawer-count').textContent = String(count);

    const { conflictIds, conflictPairs } = findConflicts(selectedIds);
    const hasConflicts = conflictIds.size > 0;

    document.getElementById('agenda-conflict-indicator').hidden = !hasConflicts;
    const banner = document.getElementById('drawer-conflict-banner');
    banner.hidden = !hasConflicts;
    if (hasConflicts) {
      const uniquePairs = Array.from(new Set(conflictPairs));
      document.getElementById('drawer-conflict-text').textContent =
        `Vous avez sélectionné plusieurs sessions simultanées sur : ${uniquePairs.join(', ')}. Retirez une conférence pour obtenir un parcours sans conflit.`;
    }

    const listEl = document.getElementById('drawer-list');
    const chosen = SESSIONS.filter((s) => selectedIds.has(s.id)).sort((a, b) => a.start - b.start);

    if (chosen.length === 0) {
      listEl.innerHTML =
        '<p class="drawer-empty">Votre parcours est vide. Ajoutez des conférences depuis l\'agenda multi-salles pour composer votre journée du 18 mars.</p>';
    } else {
      listEl.innerHTML = chosen
        .map((s) => {
          const isConf = conflictIds.has(s.id);
          return `
            <div class="drawer-item ${isConf ? 'is-conflict' : ''}">
              <div class="drawer-item-top">
                <span class="drawer-item-time">${s.timeLabel}</span>
                <span class="drawer-item-room">${s.room}</span>
              </div>
              <h4>${s.title}</h4>
              <p class="drawer-item-meta">${s.speaker}${isConf ? ' · Conflit horaire' : ''}</p>
              <button type="button" class="drawer-remove-btn" data-remove-id="${s.id}">Retirer</button>
            </div>
          `;
        })
        .join('');

      listEl.querySelectorAll('.drawer-remove-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedIds.delete(btn.dataset.removeId);
          syncAllParcoursViews();
        });
      });
    }

    // Also update badge parcours note if badge is displayed
    const badgeNote = document.getElementById('badge-parcours-note');
    if (badgeNote) {
      badgeNote.textContent =
        count > 0
          ? `Parcours lié : ${count} ${count > 1 ? 'conférences sélectionnées' : 'conférence sélectionnée'}${hasConflicts ? ' (chevauchement à arbitrer)' : ' (sans conflit)'}.`
          : 'Aucune conférence ajoutée au parcours pour le moment.';
    }

    // Update print itinerary sheet
    const printEl = document.getElementById('print-itinerary-content');
    if (printEl) {
      if (chosen.length === 0) {
        printEl.innerHTML = '<p>Aucune session sélectionnée.</p>';
      } else {
        printEl.innerHTML = chosen
          .map(
            (s) => `
            <div class="print-row">
              <strong>${s.timeLabel} — ${s.room}</strong><br>
              <span>${s.title}</span><br>
              <small>${s.speaker}</small>
            </div>`
          )
          .join('');
      }
    }
  }

  function syncAllParcoursViews() {
    renderAgenda();
    renderDrawer();
  }

  function initAgendaAndDrawer() {
    document.querySelectorAll('.room-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.room-tab').forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        activeRoom = tab.dataset.room;
        renderAgenda();
      });
    });

    const drawer = document.getElementById('parcours-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const openBtn = document.getElementById('open-drawer-btn');
    const inlineOpenBtn = document.getElementById('inline-open-drawer');
    const closeBtn = document.getElementById('close-drawer-btn');

    function openDrawer() {
      drawer.hidden = false;
      backdrop.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.hidden = true;
      backdrop.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openDrawer);
    inlineOpenBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
      }
    });

    document.getElementById('btn-clear-parcours').addEventListener('click', () => {
      selectedIds.clear();
      syncAllParcoursViews();
    });

    document.getElementById('btn-print-parcours').addEventListener('click', () => {
      document.body.classList.remove('print-mode-badge');
      document.body.classList.add('print-mode-parcours');
      window.print();
      document.body.classList.remove('print-mode-parcours');
    });

    document.getElementById('btn-parcours-ics').addEventListener('click', () => {
      downloadNordiaIcs();
    });

    syncAllParcoursViews();
  }

  /* ---------- ICS Generator for Personalized Schedule ---------- */
  function minutesToUtcStamp(minutes) {
    // Lille on 18 March 2027 is CET (UTC+1), subtract 60 minutes for UTC
    const utcMin = minutes - 60;
    const h = String(Math.floor(utcMin / 60)).padStart(2, '0');
    const m = String(utcMin % 60).padStart(2, '0');
    return `20270318T${h}${m}00Z`;
  }

  function downloadNordiaIcs() {
    const chosen = SESSIONS.filter((s) => selectedIds.has(s.id)).sort((a, b) => a.start - b.start);
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const events = [];

    if (chosen.length === 0) {
      events.push(
        [
          'BEGIN:VEVENT',
          'UID:forum-nordia-2027@groupe-nordia.fr',
          `DTSTAMP:${nowStamp}`,
          'DTSTART:20270318T080000Z',
          'DTEND:20270318T171500Z',
          'SUMMARY:Forum Direction & Transformation — Groupe Nordia',
          'LOCATION:Euratechnologies\\, 165 Avenue de Bretagne\\, 59000 Lille',
          'END:VEVENT'
        ].join('\r\n')
      );
    } else {
      chosen.forEach((s) => {
        events.push(
          [
            'BEGIN:VEVENT',
            `UID:${s.id}-2027@groupe-nordia.fr`,
            `DTSTAMP:${nowStamp}`,
            `DTSTART:${minutesToUtcStamp(s.start)}`,
            `DTEND:${minutesToUtcStamp(s.end)}`,
            `SUMMARY:${s.title.replace(/,/g, '\\,')}`,
            `LOCATION:${s.room} — Euratechnologies Lille`,
            `DESCRIPTION:${s.speaker.replace(/,/g, '\\,')}`,
            'END:VEVENT'
          ].join('\r\n')
        );
      });
    }

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Groupe Nordia//Forum Transformation 2027//FR',
      'CALSCALE:GREGORIAN',
      ...events,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'parcours-forum-nordia-lille-2027.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ---------- Deterministic SVG QR Code ---------- */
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
          rects.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" fill="#111111"/>`);
        }
      }
    }

    const view = size + 2;
    return `<svg viewBox="0 0 ${view} ${view}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ${payload}"><rect width="${view}" height="${view}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
  }

  /* ---------- Express Accreditation ---------- */
  function initAccreditation() {
    const form = document.getElementById('accred-form');
    const errorEl = document.getElementById('accred-error');
    const emptyEl = document.getElementById('badge-empty');
    const cardEl = document.getElementById('badge-card');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const firstName = form.firstName.value.trim();
      const lastName = form.lastName.value.trim();
      const email = form.email.value.trim();
      const entity = form.entity.value.trim();
      const role = form.role.value.trim();
      const lunch = form.lunch.value;
      const cocktail = form.cocktail.checked;

      const errs = [];
      if (!firstName || !lastName) errs.push('Veuillez saisir votre prénom et votre nom.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errs.push('Veuillez indiquer une adresse e-mail professionnelle valide.');
      }
      if (!entity) errs.push('Veuillez sélectionner votre filiale ou entité.');
      if (!role) errs.push('Veuillez préciser votre fonction.');

      if (errs.length > 0) {
        errorEl.textContent = errs.join(' ');
        errorEl.hidden = false;
        return;
      }

      const code = (hashSeed(`${firstName}${lastName}${email}`) % 8999) + 1000;
      const badgeId = `NRD-27-${code}`;
      currentBadge = { badgeId, firstName, lastName, email, entity, role, lunch, cocktail };

      document.getElementById('badge-id').textContent = badgeId;
      document.getElementById('badge-name').textContent = `${firstName} ${lastName}`;
      document.getElementById('badge-role').textContent = role;
      document.getElementById('badge-entity').textContent = entity;
      document.getElementById('badge-lunch').textContent = lunch;
      document.getElementById('badge-cocktail').textContent = cocktail ? 'Confirmé (18h15)' : 'Non inscrit';
      document.getElementById('badge-qr').innerHTML = generateQrSvg(`${badgeId}|${email}|LILLE27`);

      emptyEl.hidden = true;
      cardEl.hidden = false;
      syncAllParcoursViews();
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    document.getElementById('btn-print-badge').addEventListener('click', () => {
      document.body.classList.remove('print-mode-parcours');
      document.body.classList.add('print-mode-badge');
      window.print();
      document.body.classList.remove('print-mode-badge');
    });

    document.getElementById('btn-badge-ics').addEventListener('click', () => {
      downloadNordiaIcs();
    });
  }

  /* ---------- Resources, Slides Preview & FAQ ---------- */
  const SLIDES_DATA = [
    {
      code: 'DOC-01',
      title: 'Plénière d\'ouverture — Plan Nordia 2027–2030',
      speaker: 'Benoît Deschamps · Direction Générale',
      meta: '28 slides · PDF 4,2 Mo',
      summary: 'Présentation de cadrage exposant les quatre chantiers prioritaires communs aux cinq filiales pour la période 2027–2030.',
      points: [
        'Allocation de 42 M€ aux investissements numériques et industriels bas-carbone.',
        'Unification des indicateurs de qualité de service sur les 34 sites européens.',
        'Calendrier de déploiement trimestriel par filiale.'
      ]
    },
    {
      code: 'DOC-02',
      title: 'Référentiel Data & Gouvernance inter-filiales',
      speaker: 'Nadia Benali · Direction Data Groupe',
      meta: '22 slides · PDF 3,1 Mo',
      summary: 'Architecture cible des flux de données clients et fournisseurs, règles de qualité et indicateurs d\'adoption mesurés depuis janvier 2026.',
      points: [
        'Réduction de 35 % des ressaisies manuelles sur les contrats grands comptes.',
        'Catalogue de 140 jeux de données certifiés accessibles aux directions métiers.',
        'Feuille de route sécurité et conformité AI Act.'
      ]
    },
    {
      code: 'DOC-03',
      title: 'Trajectoire Fret & Plateformes Bas-Carbone',
      speaker: 'Olivier Van Der Berg · Nordia Logistique',
      meta: '19 slides · PDF 5,4 Mo',
      summary: 'Retour chiffré sur l\'électrification des liaisons régionales Hauts-de-France / Benelux et le pilotage thermique des entrepôts.',
      points: [
        '18 poids lourds électriques en exploitation quotidienne depuis fin 2026.',
        'Économie mesurée de 14 % sur la facture énergétique des sites équipés.',
        'Partenariat rail-route Lille-Dourges à compter de septembre 2027.'
      ]
    },
    {
      code: 'DOC-04',
      title: 'Guide Pratique Participant — Plan des 3 salles',
      speaker: 'Cellule Organisation Forum Nordia',
      meta: '8 pages · PDF 1,6 Mo',
      summary: 'Plan détaillé de la Blanchisserie Euratechnologies, localisation des espaces café, zones de travail silencieux et contacts d\'urgence.',
      points: [
        'Grande Halle (rez-de-chaussée), Salle Brique (niveau 1 aile Nord), Studio Lab (niveau 1 aile Sud).',
        'Espace appels confidentiels disponible sur réservation rapide à l\'accueil.',
        'Vestiaire sécurisé ouvert en continu de 08h15 à 20h15.'
      ]
    }
  ];

  const FAQ_DATA = [
    {
      q: 'Comment rejoindre Euratechnologies depuis la gare TGV Lille-Europe ?',
      a: 'Prenez le métro Ligne 2 (direction Saint-Philibert) directement depuis la station Gare Lille-Europe jusqu\'à l\'arrêt Bois Blancs (11 minutes, un train toutes les 3 minutes). Marchez ensuite 6 minutes le long de l\'avenue de Bretagne jusqu\'à la Blanchisserie. Des navettes électriques Nordia assurent également un départ direct depuis le parvis Lille-Europe à 08h05 et 08h25.'
    },
    {
      q: 'Qu\'en est-il depuis la gare Lille-Flandres ?',
      a: 'La gare Lille-Flandres se trouve à une station de Lille-Europe sur la même Ligne 2 du métro (direction Saint-Philibert, arrêt Bois Blancs, 13 minutes au total). En taxi ou VTC, comptez 10 à 15 minutes selon la circulation matinale.'
    },
    {
      q: 'Un parking est-il réservé aux participants venant en voiture ?',
      a: 'Oui. Le parking silo Euratechnologies (rue des Mégissiers, à 150 mètres de l\'entrée principale) dispose de 90 places pré-réservées pour le Groupe Nordia. Présentez votre badge d\'accréditation au départ pour la prise en charge du ticket de sortie.'
    },
    {
      q: 'À quelle heure ouvrent les portes et où déposer ses bagages ?',
      a: 'L\'accueil et le café matinal ouvrent dès 08h15 dans l\'atrium de la Grande Halle. Un vestiaire gardienné dédié aux valises cabine et effets personnels est accessible gratuitement toute la journée jusqu\'à 20h15.'
    },
    {
      q: 'Le réseau Wi-Fi et des espaces d\'appels sont-ils disponibles sur place ?',
      a: 'Un réseau Wi-Fi dédié à haut débit (« Nordia-Forum-27 ») couvre l\'ensemble des trois salles. Six cabines acoustiques sont installées en mezzanine de la Grande Halle pour vos appels urgents entre deux conférences.'
    }
  ];

  function downloadSlideBrief(slide) {
    const content = [
      `GROUPE NORDIA — FORUM DIRECTION & TRANSFORMATION (18 MARS 2027)`,
      `Support : ${slide.code} — ${slide.title}`,
      `Intervenant : ${slide.speaker}`,
      `Format complet : ${slide.meta}`,
      '',
      `SYNTHÈSE :`,
      slide.summary,
      '',
      `POINTS CLÉS :`,
      ...slide.points.map((p) => `- ${p}`),
      '',
      `Document de démonstration — Intranet Groupe Nordia.`
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slide.code.toLowerCase()}-forum-nordia-2027.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initResources() {
    // Tabs
    const tabs = document.querySelectorAll('.resource-tab');
    const panels = document.querySelectorAll('.resource-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        panels.forEach((p) => {
          p.hidden = p.id !== tab.dataset.panel;
        });
      });
    });

    // Slides List
    const slidesEl = document.getElementById('slides-list');
    const previewBox = document.getElementById('slide-preview-box');
    const previewTitle = document.getElementById('preview-title');
    const previewSummary = document.getElementById('preview-summary');
    const previewPoints = document.getElementById('preview-points');

    if (slidesEl) {
      slidesEl.innerHTML = SLIDES_DATA.map(
        (s, idx) => `
        <div class="slide-row">
          <span class="slide-code">${s.code}</span>
          <div class="slide-info">
            <strong>${s.title}</strong>
            <span>${s.speaker}</span>
          </div>
          <span class="slide-meta">${s.meta}</span>
          <div class="slide-actions">
            <button type="button" class="btn btn-outline-sm" data-preview="${idx}">Aperçu</button>
            <button type="button" class="btn btn-black" style="padding:0.62rem 0.9rem;font-size:0.8rem;" data-download="${idx}">Télécharger</button>
          </div>
        </div>`
      ).join('');

      slidesEl.querySelectorAll('[data-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = SLIDES_DATA[Number(btn.dataset.preview)];
          previewTitle.textContent = `${item.code} · ${item.title}`;
          previewSummary.textContent = item.summary;
          previewPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
          previewBox.hidden = false;
          previewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      slidesEl.querySelectorAll('[data-download]').forEach((btn) => {
        btn.addEventListener('click', () => {
          downloadSlideBrief(SLIDES_DATA[Number(btn.dataset.download)]);
        });
      });

      document.getElementById('close-preview-btn').addEventListener('click', () => {
        previewBox.hidden = true;
      });
    }

    // FAQ Accordion
    const faqEl = document.getElementById('faq-list');
    if (faqEl) {
      faqEl.innerHTML = FAQ_DATA.map(
        (item, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" data-faq-index="${idx}">
            <span>${item.q}</span>
            <span class="faq-sign" aria-hidden="true">${idx === 0 ? '\u2212' : '+'}</span>
          </button>
          <div class="faq-answer" ${idx === 0 ? '' : 'hidden'}>${item.a}</div>
        </div>`
      ).join('');

      faqEl.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          const answer = btn.nextElementSibling;
          const sign = btn.querySelector('.faq-sign');
          btn.setAttribute('aria-expanded', String(!expanded));
          answer.hidden = expanded;
          sign.textContent = expanded ? '+' : '\u2212';
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHubBackButton();
    initMobileNav();
    initAgendaAndDrawer();
    initAccreditation();
    initResources();
  });
})();
