(() => {
  'use strict';

  const PROGRAMS = {
    'SST-INI': {
      code: 'SST-INI',
      family: 'SST',
      title: 'Sauveteur Secouriste du Travail — Formation Initiale',
      duration: '14 h · 2 jours',
      interPrice: 350,
      intraPrice: 1400,
      maxGroup: 10,
      validity: 'Certificat INRS valable 24 mois (MAC SST 7 h avant échéance)',
      audience: 'Tout salarié volontaire ou désigné par l’employeur pour intervenir en cas d’accident sur le lieu de travail.',
      prerequisites: 'Aucun prérequis technique ou médical préalable.',
      accessDelay: '5 jours ouvrés en inter-entreprises ; 72 h à 10 jours en intra sur site.',
      objectives: [
        'Situer son rôle de SST dans l’organisation des secours et de la prévention de l’entreprise.',
        'Protéger une zone d’accident, examiner une victime, faire alerter et secourir efficacement.',
        'Repérer les situations dangereuses et relayer les actions de prévention auprès de l’encadrement.'
      ],
      plateau: 'Mannequins adultes/enfants/nourrissons connectés, défibrillateur (DAE) de formation, kits de simulation d’hémorragies et brûlures, plan d’intervention INRS.',
      evaluation: 'Épreuves certificatives pratiques conformes à la grille INRS (2 mises en situation évaluées). Délivrance du certificat SST national.',
      accessibility: 'Centres PMR. Adaptations pédagogiques étudiées en amont avec Marc-Antoine Le Goff (psh@prevouest-formation.fr · 02 40 63 19 45) dans le respect du référentiel INRS.',
      results: 'Taux de certification 2026 : 99,1 % sur 340 stagiaires évalués.'
    },
    'SST-MAC': {
      code: 'SST-MAC',
      family: 'SST',
      title: 'Maintien & Actualisation des Compétences SST (Recyclage)',
      duration: '7 h · 1 jour',
      interPrice: 210,
      intraPrice: 820,
      maxGroup: 10,
      validity: 'Renouvellement certificat INRS pour 24 mois supplémentaires',
      audience: 'Salariés déjà titulaires d’un certificat SST souhaitant maintenir leur qualification réglementaire.',
      prerequisites: 'Être titulaire du certificat SST (ou MAC SST) — présentation de la carte SST à l’entrée.',
      accessDelay: '5 jours ouvrés en inter ; 72 h à 10 jours en intra.',
      objectives: [
        'Actualiser les gestes de secours conformément aux dernières recommandations INRS.',
        'Réaliser un retour d’expérience sur les situations à risques rencontrées en entreprise.',
        'Valider les compétences d’intervention d’urgence et de prévention terrain.'
      ],
      plateau: 'Mannequins de réanimation avec retour compression en direct, DAE pédagogique, matériel de dégagement d’urgence.',
      evaluation: 'Évaluation certificative continue et épreuve pratique de mise en situation (grille INRS).',
      accessibility: 'Locaux ERP PMR à Nantes, Rennes et Angers. Contact référent handicap : psh@prevouest-formation.fr.',
      results: 'Taux de renouvellement 2026 : 99,6 % sur 280 stagiaires.'
    },
    'R489-1A35': {
      code: 'R489-1A/3/5',
      family: 'CACES',
      title: 'CACES R489 — Chariots de manutention Cat. 1A, 3 & 5',
      duration: '21 h · 3 jours',
      interPrice: 890,
      intraPrice: 3100,
      maxGroup: 6,
      validity: 'Certificat CACES R489 valable 5 ans (autorisation de conduite employeur requise)',
      audience: 'Caristes, préparateurs de commandes, magasiniers et opérateurs logistiques.',
      prerequisites: 'Avoir 18 ans révolus, maîtriser la langue française (lecture consignes sécurité), aptitude médicale à la conduite d’engins et EPI (chaussures de sécurité, gilet haute visibilité).',
      accessDelay: '7 jours ouvrés en inter ; 10 jours en intra (sous réserve conformité du site testeur).',
      objectives: [
        'Vérifier la conformité réglementaire du chariot avant prise de poste (VGP, niveaux, organes de sécurité).',
        'Circuler en sécurité en charge et à vide, gerber et dégerber en palettier jusqu’à 6 mètres.',
        'Appliquer les règles de stabilité, plaques de charge et consignes de fin de poste.'
      ],
      plateau: 'Zone couverte de 1 800 m² certifiée OTC : chariots frontaux cat. 3, rétractables cat. 5, transpalettes cat. 1A, palettiers réels et charges calibrées.',
      evaluation: 'Tests théoriques (QCM 100 questions) et pratiques réalisés par un testeur indépendant certifié (OTC). Délivrance du certificat CACES R489.',
      accessibility: 'Étude préalable obligatoire avec le référent handicap et le médecin du travail pour compatibilité conduite d’engins.',
      results: 'Taux de réussite 2026 : 96,4 % sur 215 candidats évalués.'
    },
    'H0B0-BS': {
      code: 'H0B0-BS',
      family: 'ELEC',
      title: 'Habilitation Électrique NF C 18-510 — H0B0 / BS / BE Manœuvre',
      duration: '14 h · 2 jours',
      interPrice: 440,
      intraPrice: 1580,
      maxGroup: 10,
      validity: 'Recyclage recommandé tous les 3 ans (norme NF C 18-510)',
      audience: 'Agents de maintenance non-électriciens, gardiens, techniciens amenés à réaliser des interventions élémentaires ou manœuvres en basse tension.',
      prerequisites: 'Aucune qualification électrique préalable requise ; aptitude médicale et compréhension des consignes en français.',
      accessDelay: '5 jours ouvrés en inter ; 7 jours en intra.',
      objectives: [
        'Identifier les risques électriques, zones d’environnement et limites d’intervention BS / BE Manœuvre.',
        'Réaliser une mise hors tension pour son propre compte, une VAT et un remplacement à l’identique (prise, luminaire, fusible).',
        'Réagir face à un accident ou un incendie d’origine électrique.'
      ],
      plateau: 'Cellules basse tension pédagogiques consignables, EPI isolants (gants classe 0, écran facial), vérificateurs d’absence de tension (VAT) conformes.',
      evaluation: 'Contrôle théorique écrit et épreuve pratique sur platine pédagogique. Remise d’un avis d’habilitation nominatif à l’employeur.',
      accessibility: 'Locaux accessibles PMR ; adaptations matérielles et temps majoré possibles via le référent PSH.',
      results: 'Avis favorables délivrés en 2026 : 98,9 % sur 195 stagiaires.'
    },
    'EPI-INC': {
      code: 'EPI-INC',
      family: 'INCENDIE',
      title: 'Équipier de Première Intervention (EPI) & Manipulation Extincteurs',
      duration: '3,5 h · 0,5 jour',
      interPrice: 180,
      intraPrice: 680,
      maxGroup: 12,
      validity: 'Recyclage annuel recommandé (Code du travail art. R4227-28)',
      audience: 'Tout salarié désigné équipier de première intervention, guide-file ou serre-file.',
      prerequisites: 'Aucun prérequis.',
      accessDelay: '5 jours ouvrés en inter ; 72 h en intra (unité mobile feux réels sur parking entreprise).',
      objectives: [
        'Identifier les classes de feux et choisir l’agent extincteur adapté sans mise en danger.',
        'Éteindre un départ de feu réel sur bac écologique à l’aide d’extincteurs eau pulvérisée et CO2.',
        'Déclencher l’alarme et encadrer l’évacuation vers le point de rassemblement.'
      ],
      plateau: 'Aire feux réels bac gaz écologique sans fumée toxique, extincteurs pédagogiques à pression permanente et auxiliaire, déclencheurs manuels.',
      evaluation: 'Validation pratique individuelle de l’extinction sur feu réel et quiz consignes d’évacuation. Attestation de formation.',
      accessibility: 'Accessible à tout public ; adaptation possible de la gestuelle extincteur avec le référent PSH.',
      results: 'Satisfaction 2026 : 98,8 % sur 110 stagiaires.'
    }
  };

  const SESSIONS = [
    { id: 'S-44-01', code: 'SST-INI', city: 'Nantes', dates: '14–15 janv. 2027', seatsLeft: 2, seatsMax: 10 },
    { id: 'S-35-02', code: 'SST-MAC', city: 'Rennes', dates: '19 janv. 2027', seatsLeft: 3, seatsMax: 10 },
    { id: 'S-44-03', code: 'R489-1A35', city: 'Nantes', dates: '20–22 janv. 2027', seatsLeft: 1, seatsMax: 6 },
    { id: 'S-49-04', code: 'H0B0-BS', city: 'Angers', dates: '26–27 janv. 2027', seatsLeft: 5, seatsMax: 10 },
    { id: 'S-44-05', code: 'EPI-INC', city: 'Nantes', dates: '29 janv. 2027 (matin)', seatsLeft: 7, seatsMax: 12 },
    { id: 'S-35-06', code: 'R489-1A35', city: 'Rennes', dates: '3–5 févr. 2027', seatsLeft: 0, seatsMax: 6 },
    { id: 'S-49-07', code: 'SST-INI', city: 'Angers', dates: '9–10 févr. 2027', seatsLeft: 4, seatsMax: 10 },
    { id: 'S-44-08', code: 'H0B0-BS', city: 'Nantes', dates: '11–12 févr. 2027', seatsLeft: 2, seatsMax: 10 },
    { id: 'S-35-09', code: 'EPI-INC', city: 'Rennes', dates: '17 févr. 2027 (après-midi)', seatsLeft: 6, seatsMax: 12 },
    { id: 'S-49-10', code: 'SST-MAC', city: 'Angers', dates: '24 févr. 2027', seatsLeft: 3, seatsMax: 10 }
  ];

  const state = {
    city: 'all',
    cert: 'all',
    activeRnqCode: 'SST-INI',
    bookingUnitPrice: 350,
    bookingIsIntra: false,
    bookingIntraTotal: 0,
    arbCourse: 'SST-INI',
    arbCount: 5,
    lenis: null
  };

  const formatEur = (v) => `${Math.round(v).toLocaleString('fr-FR')} €`;

  // =========================================================================
  // 1. LIVE SESSIONS TABLE
  // =========================================================================
  const tbody = document.getElementById('sessions-tbody');
  const sessionsCount = document.getElementById('sessions-count');

  function renderSessions() {
    if (!tbody) return;
    const filtered = SESSIONS.filter((s) => {
      const prog = PROGRAMS[s.code];
      const cityOk = state.city === 'all' || s.city === state.city;
      const certOk = state.cert === 'all' || (prog && prog.family === state.cert);
      return cityOk && certOk;
    });

    if (sessionsCount) {
      sessionsCount.textContent = `${filtered.length} session${filtered.length > 1 ? 's' : ''} affichée${filtered.length > 1 ? 's' : ''}`;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr class="empty-row"><td colspan="6">Aucune session inter-entreprises ne correspond à ce filtre. Utilisez le module Intra ci-dessous pour planifier sur site sous 72 h.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((s) => {
      const p = PROGRAMS[s.code];
      const occupied = s.seatsMax - s.seatsLeft;
      const pct = Math.round((occupied / s.seatsMax) * 100);
      const isFull = s.seatsLeft === 0;
      const isLow = s.seatsLeft > 0 && s.seatsLeft <= 3;
      const stateCls = isFull ? 'is-full' : isLow ? 'is-low' : '';
      const seatLabel = isFull
        ? 'Complet'
        : `${s.seatsLeft} / ${s.seatsMax} place${s.seatsLeft > 1 ? 's' : ''} restante${s.seatsLeft > 1 ? 's' : ''}`;

      return `
        <tr>
          <td><span class="code-badge mono">${p.code}</span></td>
          <td>
            <span class="session-title">${p.title}</span>
            <div class="session-sub">
              <span class="mono">${p.duration}</span>
              <button type="button" class="link-rnq js-open-rnq" data-code="${s.code}">Fiche RNQ V10</button>
            </div>
          </td>
          <td>
            <span class="city-strong">${s.city}</span>
            <span class="date-sub mono">${s.dates}</span>
          </td>
          <td class="seats-cell">
            <div class="seats-label ${stateCls}">
              <span>${seatLabel}</span>
              <span class="mono">${pct}%</span>
            </div>
            <div class="seats-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
              <div class="seats-fill ${stateCls}" style="width: ${pct}%"></div>
            </div>
          </td>
          <td class="price-cell mono">${formatEur(p.interPrice)}</td>
          <td class="col-action">
            <button type="button" class="btn ${isFull ? 'btn-outline' : 'btn-signal'} btn-sm js-book-session" data-session-id="${s.id}" ${isFull ? 'disabled' : ''}>
              ${isFull ? 'Complet' : 'Réserver'}
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.js-open-rnq').forEach((btn) => {
      btn.addEventListener('click', () => openRnqDrawer(btn.dataset.code));
    });
    tbody.querySelectorAll('.js-book-session').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sess = SESSIONS.find((item) => item.id === btn.dataset.sessionId);
        if (sess) openBookingForSession(sess);
      });
    });
  }

  document.querySelectorAll('#city-filters .f-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.city = btn.dataset.city;
      document.querySelectorAll('#city-filters .f-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderSessions();
    });
  });

  document.querySelectorAll('#cert-filters .f-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cert = btn.dataset.cert;
      document.querySelectorAll('#cert-filters .f-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderSessions();
    });
  });

  // =========================================================================
  // 2. ARBITRE ÉCONOMIQUE INTER VS INTRA-ENTREPRISE (SLIDER 1–12 SALARIÉS)
  // =========================================================================
  const arbCourseSelect = document.getElementById('arb-course');
  const arbRange = document.getElementById('arb-headcount');
  const arbOut = document.getElementById('arb-headcount-out');

  function updateArbitre() {
    const p = PROGRAMS[state.arbCourse];
    if (!p) return;
    const n = state.arbCount;

    // Inter : coût unitaire * n ; Intra : forfait fixe (si n > maxGroup, 2e session ou majoration proportionnelle)
    const interTotal = p.interPrice * n;
    const groupsNeeded = Math.ceil(n / p.maxGroup);
    const intraTotal = p.intraPrice * groupsNeeded;
    const intraUnit = Math.round(intraTotal / n);

    const intraWins = intraTotal <= interTotal;
    const diff = Math.abs(interTotal - intraTotal);

    // Seuil de bascule exact (4 salariés par construction)
    const breakEven = Math.ceil(p.intraPrice / p.interPrice);

    if (arbOut) arbOut.textContent = `${n} salarié${n > 1 ? 's' : ''}`;

    const thresholdCopy = document.getElementById('arb-threshold-copy');
    if (thresholdCopy) {
      thresholdCopy.innerHTML = groupsNeeded > 1
        ? `Capacité max ${p.maxGroup} stagiaires/groupe : <strong class="mono">${groupsNeeded} groupes intra</strong> inclus dans le calcul (${p.code}).`
        : `Seuil de bascule exact pour ${p.code} : <strong class="mono">dès ${breakEven} salariés</strong>, le forfait intra sur site devient plus avantageux.`;
    }

    const verdictBar = document.getElementById('arb-verdict-bar');
    const verdictTag = document.getElementById('arb-verdict-tag');
    const savingsEl = document.getElementById('arb-savings');

    if (verdictBar) verdictBar.classList.toggle('is-inter-win', !intraWins);
    if (verdictTag) {
      verdictTag.textContent = intraWins
        ? 'RECOMMANDATION : INTRA SUR SITE'
        : 'RECOMMANDATION : INTER-ENTREPRISES';
    }
    if (savingsEl) {
      savingsEl.textContent = diff === 0
        ? 'Coût équivalent (Intra conseillé sur site)'
        : intraWins
          ? `Économie Intra : ${formatEur(diff)}`
          : `Économie Inter : ${formatEur(diff)}`;
    }

    document.getElementById('card-inter')?.classList.toggle('is-recommended', !intraWins);
    document.getElementById('card-intra')?.classList.toggle('is-recommended', intraWins);

    document.getElementById('arb-inter-total').textContent = formatEur(interTotal);
    document.getElementById('arb-inter-unit').textContent = `${formatEur(p.interPrice)} / salarié · ${n} inscrit${n > 1 ? 's' : ''}`;

    document.getElementById('arb-intra-total').textContent = formatEur(intraTotal);
    document.getElementById('arb-intra-unit').textContent = `Soit ${formatEur(intraUnit)} / salarié · max ${p.maxGroup} pers./groupe`;

    const maxCost = Math.max(interTotal, intraTotal, 1);
    document.getElementById('bar-inter').style.width = `${Math.round((interTotal / maxCost) * 100)}%`;
    document.getElementById('bar-intra').style.width = `${Math.round((intraTotal / maxCost) * 100)}%`;
  }

  arbCourseSelect?.addEventListener('change', (e) => {
    state.arbCourse = e.target.value;
    updateArbitre();
  });

  arbRange?.addEventListener('input', (e) => {
    state.arbCount = Number(e.target.value);
    updateArbitre();
  });

  document.getElementById('btn-arb-rnq')?.addEventListener('click', () => {
    openRnqDrawer(state.arbCourse);
  });

  document.getElementById('btn-arb-book')?.addEventListener('click', () => {
    const p = PROGRAMS[state.arbCourse];
    const n = state.arbCount;
    const interTotal = p.interPrice * n;
    const groupsNeeded = Math.ceil(n / p.maxGroup);
    const intraTotal = p.intraPrice * groupsNeeded;
    const intraWins = intraTotal <= interTotal;

    openBookingDrawer({
      modeTag: intraWins ? 'DEVIS INTRA SUR SITE' : 'PRÉ-INSCRIPTION INTER',
      summaryTitle: `${p.code} — ${p.title}`,
      summaryMeta: intraWins
        ? `Forfait Intra sur site (${groupsNeeded} groupe${groupsNeeded > 1 ? 's' : ''}) · Économie estimée ${formatEur(Math.max(0, interTotal - intraTotal))}`
        : `Format Inter-entreprises en centre · ${formatEur(p.interPrice)} net / stagiaire`,
      sessionField: intraWins
        ? `${p.code} · INTRA SUR SITE (${n} salariés)`
        : `${p.code} · INTER CENTRE (${n} salarié${n > 1 ? 's' : ''})`,
      seats: n,
      unitPrice: p.interPrice,
      isIntra: intraWins,
      intraTotal
    });
  });

  // =========================================================================
  // 3. PROGRAMS INDEX & RNQ V10 DRAWER + A4 PRINT
  // =========================================================================
  const programsList = document.getElementById('programs-list');
  function renderProgramsList() {
    if (!programsList) return;
    programsList.innerHTML = Object.entries(PROGRAMS).map(([key, p]) => `
      <article class="prog-item">
        <div><span class="code-badge mono">${p.code}</span></div>
        <div>
          <h3>${p.title}</h3>
          <p>${p.audience}</p>
          <p class="prog-meta mono">${p.duration} · Inter ${formatEur(p.interPrice)} · Intra ${formatEur(p.intraPrice)}</p>
        </div>
        <div>
          <button type="button" class="btn btn-outline btn-sm js-open-prog" data-code="${key}">Fiche RNQ V10</button>
        </div>
      </article>
    `).join('');

    programsList.querySelectorAll('.js-open-prog').forEach((btn) => {
      btn.addEventListener('click', () => openRnqDrawer(btn.dataset.code));
    });
  }

  const backdrop = document.getElementById('drawer-backdrop');
  const bookingDrawer = document.getElementById('booking-drawer');
  const rnqDrawer = document.getElementById('rnq-drawer');
  const rnqBody = document.getElementById('rnq-body');
  const printSheet = document.getElementById('print-sheet');

  function closeAllDrawers() {
    bookingDrawer?.classList.remove('is-open');
    bookingDrawer?.setAttribute('aria-hidden', 'true');
    rnqDrawer?.classList.remove('is-open');
    rnqDrawer?.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
    if (state.lenis) state.lenis.start();
  }

  function openRnqDrawer(codeKey) {
    const p = PROGRAMS[codeKey];
    if (!p || !rnqDrawer) return;
    closeAllDrawers();
    state.activeRnqCode = codeKey;

    document.getElementById('rnq-code').textContent = p.code;
    document.getElementById('rnq-title').textContent = p.title;

    rnqBody.innerHTML = `
      <dl class="rnq-spec-grid">
        <div>
          <dt>Durée réglementaire</dt>
          <dd class="mono">${p.duration}</dd>
        </div>
        <div>
          <dt>Tarifs nets (exo. TVA)</dt>
          <dd class="mono">Inter ${formatEur(p.interPrice)} · Intra ${formatEur(p.intraPrice)}</dd>
        </div>
        <div>
          <dt>Validité / Recyclage</dt>
          <dd>${p.validity}</dd>
        </div>
        <div>
          <dt>Délai d’accès</dt>
          <dd>${p.accessDelay}</dd>
        </div>
      </dl>

      <div class="rnq-block">
        <h3>Public visé &amp; prérequis</h3>
        <p><strong>Public :</strong> ${p.audience}</p>
        <p><strong>Prérequis :</strong> ${p.prerequisites}</p>
      </div>

      <div class="rnq-block">
        <h3>Objectifs opérationnels mesurables</h3>
        <ul>${p.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
      </div>

      <div class="rnq-block">
        <h3>Plateau technique &amp; moyens mobilisés</h3>
        <p>${p.plateau}</p>
      </div>

      <div class="rnq-block">
        <h3>Modalités d’évaluation certificative</h3>
        <p>${p.evaluation}</p>
      </div>

      <div class="rnq-block">
        <h3>Accessibilité PMR &amp; situation de handicap (Ind. 26)</h3>
        <p>${p.accessibility}</p>
      </div>

      <div class="rnq-block">
        <h3>Indicateurs de résultats 2026 (Ind. 2 &amp; 3)</h3>
        <p class="mono">${p.results}</p>
      </div>
    `;

    if (backdrop) backdrop.hidden = false;
    rnqDrawer.classList.add('is-open');
    rnqDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (state.lenis) state.lenis.stop();
  }

  document.getElementById('btn-print-rnq')?.addEventListener('click', () => {
    const p = PROGRAMS[state.activeRnqCode];
    if (!p || !printSheet) return;
    printSheet.innerHTML = `
      <div style="display:flex;justify-content:space-between;border-bottom:2px solid #000;padding-bottom:6pt;margin-bottom:10pt;">
        <div><strong>PRÉVOUEST FORMATIONS</strong> · Nantes / Rennes / Angers<br><span style="font-size:8.5pt;">Qualiopi Actions de formation (FR-Q26-07814) · NDA 52 44 09832 44</span></div>
        <div style="text-align:right;font-size:9pt;"><strong>Fiche RNQ V10 (Ind. 1)</strong><br>Code ${p.code}</div>
      </div>
      <h1>${p.title}</h1>
      <div class="p-grid">
        <div><strong>Durée :</strong> ${p.duration}</div>
        <div><strong>Tarifs nets :</strong> Inter ${formatEur(p.interPrice)} / Intra ${formatEur(p.intraPrice)}</div>
        <div><strong>Validité :</strong> ${p.validity}</div>
        <div><strong>Délai d’accès :</strong> ${p.accessDelay}</div>
      </div>
      <h2>Public &amp; prérequis</h2>
      <p><strong>Public :</strong> ${p.audience}<br><strong>Prérequis :</strong> ${p.prerequisites}</p>
      <h2>Objectifs opérationnels</h2>
      <ul>${p.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
      <h2>Plateau technique &amp; évaluation</h2>
      <p>${p.plateau}<br>${p.evaluation}</p>
      <h2>Accessibilité handicap &amp; indicateurs</h2>
      <p>${p.accessibility}<br>${p.results}</p>
      <div class="p-foot">PrévOuest Formation SAS · SIRET 812 649 103 00031 · 18 rue de la Johardière, 44800 Saint-Herblain · 02 40 63 19 40. L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État.</div>
    `;
    window.print();
  });

  document.getElementById('btn-print-cert')?.addEventListener('click', () => {
    if (!printSheet) return;
    printSheet.innerHTML = `
      <h1>Justificatif Qualiopi — N° FR-Q26-07814</h1>
      <p><strong>Organisme certificateur :</strong> APAVE Certification</p>
      <p><strong>Titulaire :</strong> PrévOuest Formation SAS · SIRET 812 649 103 00031 · NDA 52 44 09832 44</p>
      <p><strong>Catégorie certifiée :</strong> Actions de formation (L.6313-1 - 1°)</p>
      <p><strong>Validité :</strong> jusqu’au 30 novembre 2028 (audit de surveillance 2026 : 0 écart).</p>
      <p><strong>Habilitation INRS :</strong> n° 1482091/2025/SST · Organisme Testeur Certifié CACES R489.</p>
      <div class="p-foot">L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État.</div>
    `;
    window.print();
  });

  document.getElementById('btn-rnq-book')?.addEventListener('click', () => {
    const p = PROGRAMS[state.activeRnqCode];
    if (!p) return;
    openBookingDrawer({
      modeTag: 'PRÉ-INSCRIPTION FORMATION',
      summaryTitle: `${p.code} — ${p.title}`,
      summaryMeta: `${p.duration} · Inter ${formatEur(p.interPrice)} / stag. · Intra ${formatEur(p.intraPrice)}`,
      sessionField: `${p.code} · Prochaine session inter disponible`,
      seats: 1,
      unitPrice: p.interPrice,
      isIntra: false,
      intraTotal: p.intraPrice
    });
  });

  document.getElementById('btn-rnq-arb')?.addEventListener('click', () => {
    state.arbCourse = state.activeRnqCode;
    if (arbCourseSelect) arbCourseSelect.value = state.arbCourse;
    updateArbitre();
    closeAllDrawers();
    document.getElementById('arbitre')?.scrollIntoView({ behavior: 'smooth' });
  });

  // =========================================================================
  // 4. PRE-FILLED BOOKING DRAWER
  // =========================================================================
  const bSeats = document.getElementById('b-seats');
  const bEstimate = document.getElementById('b-estimate');
  const bookingStatus = document.getElementById('booking-status');

  function refreshBookingEstimate() {
    const seats = Math.max(1, Number(bSeats?.value || 1));
    const total = state.bookingIsIntra ? state.bookingIntraTotal : state.bookingUnitPrice * seats;
    if (bEstimate) bEstimate.value = formatEur(total);
  }

  function openBookingDrawer(opts) {
    closeAllDrawers();
    state.bookingUnitPrice = opts.unitPrice;
    state.bookingIsIntra = opts.isIntra;
    state.bookingIntraTotal = opts.intraTotal || 0;

    document.getElementById('booking-mode-tag').textContent = opts.modeTag;
    document.getElementById('b-sum-title').textContent = opts.summaryTitle;
    document.getElementById('b-sum-meta').textContent = opts.summaryMeta;
    document.getElementById('b-session').value = opts.sessionField;
    if (bSeats) {
      bSeats.value = String(opts.seats || 1);
      bSeats.max = String(opts.maxSeats || 12);
    }
    if (bookingStatus) bookingStatus.hidden = true;
    refreshBookingEstimate();

    if (backdrop) backdrop.hidden = false;
    bookingDrawer?.classList.add('is-open');
    bookingDrawer?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (state.lenis) state.lenis.stop();
  }

  function openBookingForSession(sess) {
    const p = PROGRAMS[sess.code];
    openBookingDrawer({
      modeTag: `SESSION INTER · ${sess.city.toUpperCase()}`,
      summaryTitle: `${p.code} — ${p.title}`,
      summaryMeta: `${sess.city} · ${sess.dates} · ${sess.seatsLeft} place(s) disponible(s) · ${formatEur(p.interPrice)} / stag.`,
      sessionField: `${p.code} · ${sess.city} — ${sess.dates} (${sess.id})`,
      seats: 1,
      maxSeats: sess.seatsLeft,
      unitPrice: p.interPrice,
      isIntra: false,
      intraTotal: p.intraPrice
    });
  }

  bSeats?.addEventListener('input', refreshBookingEstimate);

  document.getElementById('btn-header-book')?.addEventListener('click', () => openBookingForSession(SESSIONS[0]));
  document.getElementById('btn-mobile-book')?.addEventListener('click', () => {
    setMobileMenu(false);
    openBookingForSession(SESSIONS[0]);
  });
  document.getElementById('btn-close-booking')?.addEventListener('click', closeAllDrawers);
  document.getElementById('btn-close-rnq')?.addEventListener('click', closeAllDrawers);
  backdrop?.addEventListener('click', closeAllDrawers);

  document.getElementById('booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const company = document.getElementById('b-company').value.trim();
    const contact = document.getElementById('b-contact').value.trim();
    const email = document.getElementById('b-email').value.trim();
    const phone = document.getElementById('b-phone').value.trim();

    if (!company || !contact || !email || !email.includes('@') || !phone) {
      bookingStatus.hidden = false;
      bookingStatus.classList.add('is-error');
      bookingStatus.textContent = 'Merci de compléter les coordonnées entreprise, contact, courriel et téléphone.';
      return;
    }

    const ref = `PRE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    bookingStatus.hidden = false;
    bookingStatus.classList.remove('is-error');
    bookingStatus.textContent = `Pré-inscription enregistrée sous la référence ${ref} (${bEstimate.value}). Les places sont posées en option 48 h et votre convention Qualiopi est transmise sous 4 h ouvrées.`;
  });

  // =========================================================================
  // 5. COMPLAINT / QUALITY REGISTRY FORM
  // =========================================================================
  const complaintForm = document.getElementById('complaint-form');
  const complaintStatus = document.getElementById('complaint-status');

  complaintForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const company = document.getElementById('c-company').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const details = document.getElementById('c-details').value.trim();

    if (!name || !company || !email || !email.includes('@') || !details) {
      complaintStatus.hidden = false;
      complaintStatus.classList.add('is-error');
      complaintStatus.textContent = 'Merci de renseigner l’ensemble des champs obligatoires avant dépôt au registre qualité.';
      return;
    }

    const ticket = `QUAL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    complaintStatus.hidden = false;
    complaintStatus.classList.remove('is-error');
    complaintStatus.textContent = `Signalement inscrit au registre Qualiopi sous le n° ${ticket}. Accusé de réception sous 48 h ouvrées et réponse corrective écrite sous 8 jours ouvrés.`;
    complaintForm.reset();
  });

  // =========================================================================
  // 6. MOBILE MENU & KEYBOARD ESC
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setMobileMenu(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (state.lenis) open ? state.lenis.stop() : state.lenis.start();
  }

  menuToggle?.addEventListener('click', () => setMobileMenu(true));
  menuClose?.addEventListener('click', () => setMobileMenu(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) setMobileMenu(false);
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
      if (mobileDrawer?.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  // =========================================================================
  // 7. LENIS + GSAP SCROLLTRIGGER (STATIC AUDITED KPIS) + HUB BACK LINK
  // =========================================================================
  function initMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (window.Lenis) {
      state.lenis = new window.Lenis({ duration: 1.0, smoothWheel: true });
      if (window.gsap && window.ScrollTrigger) {
        state.lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((t) => state.lenis.raf(t * 1000));
        window.gsap.ticker.lagSmoothing(0);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray('.hero-frame, .plateau-box, .tech-panel').forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true }
        });
      });
    }
  }

  function initHubBackLink() {
    if (new URLSearchParams(window.location.search).get('from') === 'hub') {
      const link = document.createElement('a');
      link.className = 'hub-back-link';
      link.href = '../../index.html?niche=qualiopi';
      link.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <span>Retour au portfolio</span>
      `;
      document.body.appendChild(link);
    }
  }

  renderSessions();
  renderProgramsList();
  updateArbitre();
  initHubBackLink();
  window.addEventListener('load', initMotion);
})();
