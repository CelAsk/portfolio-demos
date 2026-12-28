(() => {
  'use strict';

  const LEGAL_CPF_FEE = 102.23;

  const FORMULAS = {
    essentiel: {
      code: 'CB-18H',
      title: 'Bilan de Compétences — Formule Essentiel (18 heures)',
      shortTitle: 'Parcours Essentiel — 18 heures',
      hours: '18 heures (12 h d’entretiens + 6 h travail guidé)',
      durationWeeks: '6 à 8 semaines',
      price: 1850,
      audience: 'Salariés, cadres, indépendants ou demandeurs d’emploi souhaitant confirmer une évolution professionnelle ou un repositionnement ciblé.',
      prerequisites: 'Aucun prérequis de diplôme. Entretien préliminaire gratuit obligatoire afin de valider l’adéquation de la prestation à votre besoin.',
      accessDelay: '11 jours ouvrés légaux pour toute inscription via Mon Compte Formation (CPF) ; 7 jours ouvrés hors CPF.',
      objectives: [
        'Analyser vos compétences professionnelles, réalisations marquantes et aptitudes transférables.',
        'Confirmer une piste d’évolution ou de mobilité cohérente avec vos motivations et contraintes.',
        'Élaborer un plan d’action opérationnel à 6 et 18 mois accompagné d’une synthèse écrite confidentielle.'
      ],
      phases: [
        'Phase préliminaire (2 h) : analyse du besoin, cadre déontologique, définition des objectifs et du planning.',
        'Phase d’investigation (13 h) : portefeuille de compétences, valeurs, confrontation marché et validation de piste.',
        'Phase de conclusion (3 h) : plan d’action concret, remise de la synthèse confidentielle, suivi à 6 mois inclus.'
      ],
      methods: 'Entretiens individuels dédiés avec la même consultante, tests validés (intérêts, valeurs, personnalité), espace documentaire privé.',
      evaluation: 'Grilles d’avancement à chaque phase, remise du document de synthèse (propriété exclusive du bénéficiaire), questionnaire satisfaction à chaud et suivi à 6 mois.',
      accessibility: 'Cabinet ERP accessible PMR à Bordeaux Chartrons (Tram B). Séances visio avec sous-titrage en direct et supports adaptés sur simple demande auprès de Camille Verneuil (psh@clairiere-bilan.fr · 05 56 44 28 19).',
      indicators: 'Recommandation 2026 : 98,2 % · Projet engagé à 6 mois : 84 % · Complétion : 99,4 %.'
    },
    integral: {
      code: 'CB-24H',
      title: 'Bilan de Compétences — Formule Intégral (24 heures)',
      shortTitle: 'Parcours Intégral — 24 heures',
      hours: '24 heures (16 h d’entretiens + 8 h travail & enquêtes)',
      durationWeeks: '8 à 12 semaines',
      price: 2290,
      audience: 'Professionnels en reconversion complète, projet de création/reprise d’activité ou repositionnement approfondi.',
      prerequisites: 'Aucun prérequis académique. Entretien préliminaire gratuit de 30 minutes avant contractualisation.',
      accessDelay: '11 jours ouvrés légaux sur Mon Compte Formation (CPF) ; 7 jours ouvrés en financement employeur ou personnel.',
      objectives: [
        'Explorer en profondeur vos compétences, motivations intrinsèques et conditions d’équilibre durable.',
        'Construire et confronter 2 à 3 scénarios métiers par des enquêtes terrain et l’analyse du marché régional.',
        'Sécuriser le financement de votre transition (CPF, Projet de Transition Professionnelle, France Travail) et formaliser votre feuille de route.'
      ],
      phases: [
        'Phase préliminaire (3 h) : exploration du parcours, formalisation des attentes, calendrier personnalisé.',
        'Phase d’investigation (17 h) : bilan complet compétences/valeurs, exploration pistes, enquêtes métier et étude de faisabilité.',
        'Phase de conclusion (4 h) : arbitrage du projet prioritaire, plan d’action détaillé, document de synthèse confidentiel et suivi à 6 mois.'
      ],
      methods: '16 h d’entretiens individuels approfondis, inventaires psychométriques, guides d’enquêtes métiers, veille financements transitions.',
      evaluation: 'Validation jalonnée des 3 phases réglementaires (art. R6313-4), remise de la synthèse confidentielle, enquête à chaud et entretien de suivi à 6 mois.',
      accessibility: 'Locaux PMR Bordeaux Chartrons et visio accessible. Référente Handicap : Camille Verneuil (psh@clairiere-bilan.fr · 05 56 44 28 19).',
      indicators: 'Recommandation 2026 : 98,2 % · Projet engagé à 6 mois : 84 % · Complétion : 99,4 %.'
    }
  };

  const SLOTS_DAYS = [
    { iso: '2027-01-12', shortDay: 'Mar.', shortDate: '12 janv.', fullLabel: 'Mardi 12 janvier 2027', times: ['09:00', '12:30', '17:30', '18:30'] },
    { iso: '2027-01-14', shortDay: 'Jeu.', shortDate: '14 janv.', fullLabel: 'Jeudi 14 janvier 2027', times: ['09:30', '12:30', '14:00', '18:00'] },
    { iso: '2027-01-15', shortDay: 'Ven.', shortDate: '15 janv.', fullLabel: 'Vendredi 15 janvier 2027', times: ['09:00', '11:00', '12:30', '16:30'] },
    { iso: '2027-01-19', shortDay: 'Mar.', shortDate: '19 janv.', fullLabel: 'Mardi 19 janvier 2027', times: ['08:30', '12:30', '17:30', '18:30'] },
    { iso: '2027-01-21', shortDay: 'Jeu.', shortDate: '21 janv.', fullLabel: 'Jeudi 21 janvier 2027', times: ['10:00', '12:30', '15:00', '18:00'] }
  ];

  const STEP_TITLES = {
    1: 'Votre situation professionnelle actuelle',
    2: 'Votre objectif prioritaire',
    3: 'Le rythme qui respecte votre agenda',
    4: 'Votre solde CPF estimé',
    5: 'Votre recommandation & chiffrage transparent'
  };

  const state = {
    step: 1,
    answers: {
      status: 'salarie',
      goal: 'reconversion',
      pace: 'equilibre',
      cpfBalance: 1900
    },
    recommendedKey: 'integral',
    lastDiagnosticSummary: '',
    activeRnqKey: 'integral',
    booking: {
      mode: 'Visioconférence sécurisée',
      dayIndex: 0,
      time: '12:30',
      confirmedRef: '',
      firstname: '',
      lastname: '',
      email: ''
    },
    lenis: null
  };

  const fmtEurExact = (val) => `${val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
  const fmtEurInt = (val) => `${Math.round(val).toLocaleString('fr-FR')} €`;

  // =========================================================================
  // 1. 4-STEP GUIDED CPF DIAGNOSTIC QUIZ
  // =========================================================================
  const quizSteps = document.querySelectorAll('.quiz-step');
  const quizResult = document.getElementById('quiz-result');
  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizStepTitle = document.getElementById('quiz-step-title');
  const quizFill = document.getElementById('quiz-fill');
  const btnPrev = document.getElementById('btn-quiz-prev');
  const quizNavBar = document.getElementById('quiz-nav-bar');
  const cpfRange = document.getElementById('cpf-balance');
  const cpfOut = document.getElementById('cpf-balance-out');

  function showStep(stepNum) {
    state.step = stepNum;
    const isResult = stepNum === 5;

    quizSteps.forEach((el) => {
      el.hidden = Number(el.dataset.step) !== stepNum;
    });
    if (quizResult) quizResult.hidden = !isResult;
    if (quizNavBar) quizNavBar.hidden = isResult;

    if (quizStepLabel) {
      quizStepLabel.textContent = isResult ? 'Synthèse personnalisée' : `Étape ${stepNum} sur 4`;
    }
    if (quizStepTitle) {
      quizStepTitle.textContent = STEP_TITLES[stepNum] || '';
    }
    if (quizFill) {
      quizFill.style.width = `${isResult ? 100 : stepNum * 25}%`;
    }
    if (btnPrev) {
      btnPrev.disabled = stepNum <= 1;
    }

    // Highlight previously chosen cards
    document.querySelectorAll('.choice-card').forEach((card) => {
      const k = card.dataset.key;
      const v = card.dataset.val;
      card.classList.toggle('is-selected', state.answers[k] === v);
    });
  }

  document.querySelectorAll('.choice-card').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.key;
      const val = card.dataset.val;
      state.answers[key] = val;

      // Smooth step progression
      const currentStep = Number(card.closest('.quiz-step')?.dataset.step || 1);
      showStep(currentStep + 1);
    });
  });

  cpfRange?.addEventListener('input', (e) => {
    state.answers.cpfBalance = Number(e.target.value);
    if (cpfOut) cpfOut.textContent = fmtEurInt(state.answers.cpfBalance);
  });

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = Number(btn.dataset.cpf);
      state.answers.cpfBalance = v;
      if (cpfRange) cpfRange.value = String(v);
      if (cpfOut) cpfOut.textContent = fmtEurInt(v);
    });
  });

  btnPrev?.addEventListener('click', () => {
    if (state.step > 1) showStep(state.step - 1);
  });

  function computeDiagnostic() {
    const { status, goal, pace, cpfBalance } = state.answers;

    // Choix formule : 24h Intégral pour reconversion, création, cadre ou besoin approfondi ; 18h Essentiel pour évolution ciblée
    const recommendIntegral = goal === 'reconversion' || goal === 'creation' || goal === 'alignement' || status === 'cadre';
    const key = recommendIntegral ? 'integral' : 'essentiel';
    state.recommendedKey = key;
    const f = FORMULAS[key];

    // Participation forfaitaire légale CPF : 102,23 € (exonérée pour les demandeurs d'emploi inscrits à France Travail)
    const isExempt = status === 'demandeur';
    const legalFee = isExempt ? 0 : LEGAL_CPF_FEE;

    // Part finançable par CPF = min(solde CPF, tarif - legalFee)
    const maxCpfEligible = Math.max(0, f.price - legalFee);
    const cpfUsed = Math.min(cpfBalance, maxCpfEligible);
    const remainingBeyondFee = Math.max(0, maxCpfEligible - cpfUsed);
    const totalOutOfPocket = legalFee + remainingBeyondFee;

    const statusLabels = {
      salarie: 'Salarié du privé',
      cadre: 'Cadre / dirigeant',
      demandeur: 'Demandeur d’emploi (France Travail)',
      independant: 'Indépendant / libéral'
    };
    const paceLabels = {
      concentre: '6 à 8 semaines (soutenu)',
      equilibre: '8 à 12 semaines (équilibré)',
      'hors-temps': 'Hors temps de travail (12h30 / soir / samedi)'
    };

    document.getElementById('res-formula-title').textContent = f.shortTitle;
    document.getElementById('res-rationale').textContent = recommendIntegral
      ? `Pour un projet de ${goal === 'creation' ? 'création d’activité' : goal === 'alignement' ? 'réalignement professionnel' : 'reconversion'}, le format légal de 24 heures offre le temps nécessaire aux enquêtes métiers et à la sécurisation financière.`
      : `Pour une évolution ciblée ou un repositionnement dans votre domaine, les 18 heures de la formule Essentiel suffisent à clarifier vos atouts et bâtir un plan d’action solide.`;

    const pointsEl = document.getElementById('res-points');
    pointsEl.innerHTML = `
      <li><strong>Statut :</strong> ${statusLabels[status]}</li>
      <li><strong>Rythme retenu :</strong> ${paceLabels[pace]}</li>
      <li><strong>Volume :</strong> ${f.hours}</li>
      <li><strong>Confidentialité :</strong> 100 % protégée (aucune information transmise à l’employeur hors temps de travail)</li>
    `;

    document.getElementById('res-total-price').textContent = fmtEurExact(f.price);
    document.getElementById('res-cpf-used').textContent = fmtEurExact(cpfUsed);
    document.getElementById('res-legal-fee').textContent = isExempt ? '0,00 € (exonéré)' : fmtEurExact(legalFee);
    document.getElementById('res-out-of-pocket').textContent = fmtEurExact(totalOutOfPocket);

    const legalNoteEl = document.getElementById('res-legal-note');
    if (isExempt) {
      legalNoteEl.textContent = remainingBeyondFee > 0
        ? `En tant que demandeur d’emploi inscrit à France Travail, vous êtes légalement exonéré(e) de la participation forfaitaire de 102,23 €. Le complément de ${fmtEurExact(remainingBeyondFee)} peut faire l’objet d’une demande d’abondement France Travail (AIF) directement depuis Mon Compte Formation.`
        : `Bonne nouvelle : votre solde CPF couvre 100 % du bilan et votre statut de demandeur d’emploi vous exonère légalement de la participation forfaitaire de 102,23 €. Reste à charge : 0,00 €.`;
    } else {
      legalNoteEl.textContent = remainingBeyondFee > 0
        ? `La participation forfaitaire légale CPF est de 102,23 € (sauf exonération C2P, AT/MP ou prise en charge employeur). Pour le complément de ${fmtEurExact(remainingBeyondFee)}, nous étudions ensemble l’abondement employeur/OPCO ou un échelonnement sans frais.`
        : `Votre solde CPF couvre intégralement le coût pédagogique. Seule la participation forfaitaire légale obligatoire de 102,23 € reste à régler sur Mon Compte Formation (sauf exonération légale C2P / abondement employeur).`;
    }

    state.lastDiagnosticSummary = `Diagnostic CPF : ${f.shortTitle} · Statut : ${statusLabels[status]} · Rythme : ${paceLabels[pace]} · Solde CPF estimé : ${fmtEurInt(cpfBalance)} (reste à charge estimé : ${fmtEurExact(totalOutOfPocket)}).`;
    showStep(5);
  }

  document.getElementById('btn-show-result')?.addEventListener('click', computeDiagnostic);
  document.getElementById('btn-quiz-restart')?.addEventListener('click', () => showStep(1));

  document.getElementById('btn-res-book')?.addEventListener('click', () => {
    const notes = document.getElementById('r-notes');
    if (notes && state.lastDiagnosticSummary) {
      notes.value = state.lastDiagnosticSummary;
    }
    document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-res-rnq')?.addEventListener('click', () => {
    openRnqDrawer(state.recommendedKey);
  });

  // =========================================================================
  // 2. RNQ V10 DRAWER & A4 PRINT
  // =========================================================================
  const rnqBackdrop = document.getElementById('rnq-backdrop');
  const rnqDrawer = document.getElementById('rnq-drawer');
  const rnqBody = document.getElementById('rnq-body');
  const printSheet = document.getElementById('print-sheet');

  function openRnqDrawer(key) {
    const f = FORMULAS[key];
    if (!f || !rnqDrawer) return;
    state.activeRnqKey = key;

    document.getElementById('rnq-code').textContent = `${f.code} · RNQ V10 (Ind. 1)`;
    document.getElementById('rnq-title').textContent = f.title;

    rnqBody.innerHTML = `
      <dl class="rnq-dl tabular">
        <div>
          <dt>Volume &amp; durée</dt>
          <dd>${f.hours}</dd>
        </div>
        <div>
          <dt>Tarif net (exo. TVA)</dt>
          <dd>${fmtEurInt(f.price)} · Éligible CPF</dd>
        </div>
        <div>
          <dt>Cadence moyenne</dt>
          <dd>${f.durationWeeks}</dd>
        </div>
        <div>
          <dt>Délai d’accès</dt>
          <dd>${f.accessDelay}</dd>
        </div>
      </dl>

      <div class="rnq-sec">
        <h3>Public visé &amp; prérequis</h3>
        <p><strong>Public :</strong> ${f.audience}</p>
        <p><strong>Prérequis :</strong> ${f.prerequisites}</p>
      </div>

      <div class="rnq-sec">
        <h3>Objectifs du bilan de compétences</h3>
        <ul>${f.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
      </div>

      <div class="rnq-sec">
        <h3>Déroulé des 3 phases réglementaires (art. R6313-4)</h3>
        <ul>${f.phases.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>

      <div class="rnq-sec">
        <h3>Méthodes mobilisées &amp; évaluation</h3>
        <p><strong>Méthodes :</strong> ${f.methods}</p>
        <p><strong>Évaluation &amp; synthèse :</strong> ${f.evaluation}</p>
      </div>

      <div class="rnq-sec">
        <h3>Accessibilité handicap &amp; indicateurs (Ind. 2 &amp; 26)</h3>
        <p>${f.accessibility}</p>
        <p class="tabular"><strong>Indicateurs 2026 :</strong> ${f.indicators}</p>
      </div>
    `;

    rnqBackdrop.hidden = false;
    rnqDrawer.classList.add('is-open');
    rnqDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (state.lenis) state.lenis.stop();
  }

  function closeRnqDrawer() {
    rnqDrawer?.classList.remove('is-open');
    rnqDrawer?.setAttribute('aria-hidden', 'true');
    if (rnqBackdrop) rnqBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (state.lenis) state.lenis.start();
  }

  document.querySelectorAll('.js-open-rnq').forEach((btn) => {
    btn.addEventListener('click', () => openRnqDrawer(btn.dataset.formula));
  });

  document.querySelectorAll('.js-prefill-formula').forEach((link) => {
    link.addEventListener('click', () => {
      const notes = document.getElementById('r-notes');
      if (notes) notes.value = `Intérêt pour la ${link.dataset.formula}.`;
    });
  });

  document.getElementById('btn-close-rnq')?.addEventListener('click', closeRnqDrawer);
  rnqBackdrop?.addEventListener('click', closeRnqDrawer);

  document.getElementById('btn-rnq-book')?.addEventListener('click', () => {
    const f = FORMULAS[state.activeRnqKey];
    closeRnqDrawer();
    const notes = document.getElementById('r-notes');
    if (notes && f) notes.value = `Souhait d’échanger sur : ${f.title} (${fmtEurInt(f.price)}).`;
    document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-print-rnq')?.addEventListener('click', () => {
    const f = FORMULAS[state.activeRnqKey];
    if (!f || !printSheet) return;
    printSheet.innerHTML = `
      <div style="display:flex;justify-content:space-between;border-bottom:2px solid #000;padding-bottom:6pt;margin-bottom:10pt;">
        <div><strong>CLAIRIÈRE BILAN</strong> · Bordeaux Chartrons &amp; Visio<br><span style="font-size:8.5pt;">Qualiopi Bilans de compétences (FR-Q26-09341) · NDA 75 33 14820 33</span></div>
        <div style="text-align:right;font-size:9pt;"><strong>Fiche Programme RNQ V10</strong><br>${f.code}</div>
      </div>
      <h1>${f.title}</h1>
      <div class="p-meta">
        <div><strong>Volume :</strong> ${f.hours}</div>
        <div><strong>Tarif net (exo. TVA) :</strong> ${fmtEurInt(f.price)} (Éligible CPF)</div>
        <div><strong>Durée moyenne :</strong> ${f.durationWeeks}</div>
        <div><strong>Délai d’accès :</strong> ${f.accessDelay}</div>
      </div>
      <h2>Public &amp; prérequis</h2>
      <p><strong>Public :</strong> ${f.audience}<br><strong>Prérequis :</strong> ${f.prerequisites}</p>
      <h2>Objectifs</h2>
      <ul>${f.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
      <h2>Les 3 phases réglementaires (art. R6313-4)</h2>
      <ul>${f.phases.map((p) => `<li>${p}</li>`).join('')}</ul>
      <h2>Méthodes, confidentialité &amp; accessibilité</h2>
      <p>${f.methods} ${f.evaluation}<br>${f.accessibility}</p>
      <div class="p-foot">Clairière Bilan SASU · SIRET 894 217 650 00018 · 28 cours Balguerie-Stuttenberg, 33300 Bordeaux · 05 56 44 28 18 · bonjour@clairiere-bilan.fr. L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État.</div>
    `;
    window.print();
  });

  document.getElementById('btn-print-cert')?.addEventListener('click', () => {
    if (!printSheet) return;
    printSheet.innerHTML = `
      <h1>Certificat Qualiopi — N° FR-Q26-09341</h1>
      <p><strong>Organisme certificateur :</strong> ICPF Certification</p>
      <p><strong>Titulaire :</strong> Clairière Bilan SASU · SIRET 894 217 650 00018 · NDA 75 33 14820 33</p>
      <p><strong>Catégorie certifiée :</strong> Bilans de compétences (L.6313-1 - 2°)</p>
      <p><strong>Validité :</strong> jusqu’au 20 septembre 2028.</p>
      <div class="p-foot">L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État.</div>
    `;
    window.print();
  });

  // =========================================================================
  // 3. INTERACTIVE 30-MIN DISCOVERY CALL SLOT PICKER + REAL .ICS DOWNLOAD
  // =========================================================================
  const daysGrid = document.getElementById('days-grid');
  const timesGrid = document.getElementById('times-grid');
  const slotSummary = document.getElementById('slot-summary-text');

  function updateSlotSummary() {
    const day = SLOTS_DAYS[state.booking.dayIndex];
    if (slotSummary && day) {
      slotSummary.textContent = `${day.fullLabel} à ${state.booking.time.replace(':', 'h')} — ${state.booking.mode}`;
    }
  }

  function renderTimes() {
    if (!timesGrid) return;
    const day = SLOTS_DAYS[state.booking.dayIndex];
    if (!day.times.includes(state.booking.time)) {
      state.booking.time = day.times[0];
    }
    timesGrid.innerHTML = day.times.map((t) => `
      <button type="button" class="time-btn ${t === state.booking.time ? 'is-active' : ''}" data-time="${t}">
        ${t.replace(':', 'h')}
      </button>
    `).join('');

    timesGrid.querySelectorAll('.time-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.booking.time = btn.dataset.time;
        renderTimes();
        updateSlotSummary();
      });
    });
  }

  function renderDays() {
    if (!daysGrid) return;
    daysGrid.innerHTML = SLOTS_DAYS.map((d, idx) => `
      <button type="button" class="day-btn ${idx === state.booking.dayIndex ? 'is-active' : ''}" data-idx="${idx}">
        <span>${d.shortDay}</span>
        <strong>${d.shortDate}</strong>
      </button>
    `).join('');

    daysGrid.querySelectorAll('.day-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.booking.dayIndex = Number(btn.dataset.idx);
        renderDays();
        renderTimes();
        updateSlotSummary();
      });
    });
  }

  document.querySelectorAll('#mode-switch .mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.booking.mode = btn.dataset.mode;
      document.querySelectorAll('#mode-switch .mode-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateSlotSummary();
    });
  });

  const rdvForm = document.getElementById('rdv-form');
  const rdvConfirmation = document.getElementById('rdv-confirmation');

  rdvForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstname = document.getElementById('r-firstname').value.trim();
    const lastname = document.getElementById('r-lastname').value.trim();
    const email = document.getElementById('r-email').value.trim();
    const phone = document.getElementById('r-phone').value.trim();

    if (!firstname || !lastname || !email || !email.includes('@') || !phone) {
      alert('Merci de renseigner votre prénom, nom, courriel personnel et téléphone pour confirmer le créneau.');
      return;
    }

    const ref = `RDV-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    state.booking.confirmedRef = ref;
    state.booking.firstname = firstname;
    state.booking.lastname = lastname;
    state.booking.email = email;

    const day = SLOTS_DAYS[state.booking.dayIndex];
    document.getElementById('conf-ref').textContent = ref;
    document.getElementById('conf-title').textContent = `Merci ${firstname}, votre entretien est confirmé.`;
    document.getElementById('conf-details').textContent = `${day.fullLabel} à ${state.booking.time.replace(':', 'h')} (30 min · gratuit) en ${state.booking.mode} avec Camille Verneuil. Un récapitulatif confidentiel est adressé à ${email}.`;

    rdvForm.hidden = true;
    rdvConfirmation.hidden = false;
  });

  document.getElementById('btn-new-slot')?.addEventListener('click', () => {
    rdvConfirmation.hidden = true;
    rdvForm.hidden = false;
  });

  function downloadIcs() {
    const day = SLOTS_DAYS[state.booking.dayIndex];
    const [hh, mm] = state.booking.time.split(':').map(Number);
    const dateCompact = day.iso.replace(/-/g, '');
    const pad = (n) => String(n).padStart(2, '0');

    const startMinutes = hh * 60 + mm;
    const endMinutes = startMinutes + 30;
    const endH = Math.floor(endMinutes / 60);
    const endM = endMinutes % 60;

    const dtStart = `${dateCompact}T${pad(hh)}${pad(mm)}00`;
    const dtEnd = `${dateCompact}T${pad(endH)}${pad(endM)}00`;
    const location = state.booking.mode.includes('Cabinet')
      ? 'Clairiere Bilan - 28 cours Balguerie-Stuttenberg, 33300 Bordeaux'
      : 'Visioconference securisee Clairiere Bilan (lien envoye par courriel)';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Clairiere Bilan//Entretien Preliminaire//FR',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${state.booking.confirmedRef || 'RDV-CLAIRIERE'}@clairiere-bilan.fr`,
      `DTSTAMP:20261228T120000Z`,
      `DTSTART;TZID=Europe/Paris:${dtStart}`,
      `DTEND;TZID=Europe/Paris:${dtEnd}`,
      'SUMMARY:Entretien preliminaire Bilan de Competences - Clairiere Bilan',
      `LOCATION:${location}`,
      `DESCRIPTION:Entretien decouverte gratuit et confidentiel (30 min) avec Camille Verneuil. Ref: ${state.booking.confirmedRef}. Contact: 05 56 44 28 18.`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `entretien-clairiere-bilan-${day.iso}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.getElementById('btn-download-ics')?.addEventListener('click', downloadIcs);

  // =========================================================================
  // 4. COMPLAINT FORM (IND. 30)
  // =========================================================================
  const complaintForm = document.getElementById('complaint-form');
  const complaintStatus = document.getElementById('complaint-status');

  complaintForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const msg = document.getElementById('c-msg').value.trim();

    if (!name || !email || !email.includes('@') || !msg) {
      complaintStatus.hidden = false;
      complaintStatus.classList.add('is-error');
      complaintStatus.textContent = 'Merci de renseigner votre nom, votre courriel et l’objet précis de votre démarche.';
      return;
    }

    const ref = `REC-CB-${Math.floor(1000 + Math.random() * 9000)}`;
    complaintStatus.hidden = false;
    complaintStatus.classList.remove('is-error');
    complaintStatus.textContent = `Message enregistré au registre qualité sous la référence ${ref}. Un accusé de réception vous est transmis sous 48 h ouvrées et une réponse écrite sous 10 jours ouvrés.`;
    complaintForm.reset();
  });

  // =========================================================================
  // 5. MOBILE MENU & KEYBOARD ESC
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
      if (rnqDrawer?.classList.contains('is-open')) closeRnqDrawer();
      if (mobileDrawer?.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  // =========================================================================
  // 6. LENIS + GSAP SCROLLTRIGGER (STATIC AUDITED KPIS) + HUB BACK LINK
  // =========================================================================
  function initMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (window.Lenis) {
      state.lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
      if (window.gsap && window.ScrollTrigger) {
        state.lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((t) => state.lenis.raf(t * 1000));
        window.gsap.ticker.lagSmoothing(0);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray('.hero-figure, .quiz-shell, .formula-col, .slot-picker').forEach((el) => {
        gsap.from(el, {
          y: 20,
          duration: 0.75,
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

  showStep(1);
  renderDays();
  renderTimes();
  updateSlotSummary();
  initHubBackLink();
  window.addEventListener('load', initMotion);
})();
