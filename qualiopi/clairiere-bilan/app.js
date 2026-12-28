'use strict';

(function () {
  const FORMULAS = [
    {
      id: 'essentiel',
      ref: 'LC-BC-16',
      name: 'Essentiel',
      selectValue: 'Essentiel — 16h (1 650 €)',
      badge: 'Évolution ou validation',
      hours: '16 heures',
      rythm: '8 à 10 semaines (dont 12h d\'entretiens individuels + 4h guidées)',
      price: 1650,
      priceLabel: '1 650 €',
      featured: false,
      updatedAt: '12/12/2026',
      summary:
        'Un format concentré pour faire le point sur vos compétences, confirmer une mobilité interne ou sécuriser un projet déjà esquissé.',
      highlights: [
        '6 séances individuelles de 2h en cabinet ou visio',
        'Inventaire de valeurs, motivations et compétences clés',
        '2 pistes professionnelles approfondies et vérifiées',
        'Document de synthèse confidentiel + suivi à 6 mois inclus'
      ],
      audience: 'Salariés du secteur privé, demandeurs d\'emploi, indépendants et agents publics ayant déjà une première idée d\'évolution ou souhaitant faire un point ciblé.',
      prerequisites: 'Aucun prérequis de diplôme ou d\'ancienneté (hors conditions réglementaires éventuelles de mobilisation de certains financements).',
      accessDelay: '11 jours ouvrés obligatoires via Mon Compte Formation (CPF) ; 15 jours calendaires pour un financement hors CPF après entretien préliminaire.',
      objectives: [
        'Analyser son parcours professionnel et personnel afin d\'identifier ses compétences transférables et ses moteurs.',
        'Clarifier et vérifier la faisabilité d\'un projet d\'évolution interne, de mobilité ou de formation.',
        'Formaliser un plan d\'action réaliste à 6 et 12 mois avec étapes concrètes.'
      ],
      phasesDetail: [
        'Phase préliminaire (2h) : définition des objectifs, contractualisation et calendrier.',
        'Phase d\'investigation (10h) : analyse du parcours, tests d\'intérêts (RIASEC / valeurs), confrontation marché.',
        'Phase de conclusion (4h) : validation du projet, plan d\'action et remise de la synthèse écrite.'
      ],
      methods:
        'Entretiens individuels en face-à-face (Bordeaux Chartrons) ou visioconférence sécurisée, carnet de bord numérique personnel, questionnaires psychométriques validés (Strong / RIASEC), fiches ROME et données emploi Nouvelle-Aquitaine.',
      evaluation:
        'Auto-évaluation initiale des attentes, points d\'étape à chaque fin de phase, questionnaire de satisfaction à chaud en fin de bilan, remise de la synthèse et de l\'attestation de réalisation, entretien d\'évaluation à froid à 6 mois.'
    },
    {
      id: 'approfondi',
      ref: 'LC-BC-20',
      name: 'Approfondi',
      selectValue: 'Approfondi — 20h (2 050 €)',
      badge: 'Formule la plus choisie',
      hours: '20 heures',
      rythm: '10 à 12 semaines (dont 15h d\'entretiens individuels + 5h guidées)',
      price: 2050,
      priceLabel: '2 050 €',
      featured: true,
      updatedAt: '12/12/2026',
      summary:
        'Le format complet pour explorer plusieurs horizons, mener des enquêtes métiers sur le terrain et bâtir une reconversion solide.',
      highlights: [
        '8 séances individuelles (cabinet Chartrons ou visio)',
        'Test de personnalité professionnelle & intérêts validé',
        'Protocole d\'enquêtes métiers (3 à 4 entretiens terrain)',
        'Plan de financement formation + synthèse + suivi à 6 mois'
      ],
      audience: 'Toute personne active en questionnement profond, souhaitant ouvrir le champ des possibles et sécuriser une reconversion ou un changement de secteur.',
      prerequisites: 'Aucun prérequis académique. Disponibilité d\'environ 1h30 à 2h par semaine pour les recherches entre deux séances.',
      accessDelay: '11 jours ouvrés obligatoires via Mon Compte Formation (CPF) ; 15 jours calendaires hors CPF après entretien préliminaire gratuit.',
      objectives: [
        'Faire émerger l\'ensemble de ses aptitudes, valeurs, conditions d\'épanouissement et contraintes de vie.',
        'Explorer et comparer 2 à 3 pistes professionnelles nouvelles grâce à des enquêtes terrain encadrées.',
        'Construire un scénario principal et un plan B chiffrés (formation, financements PTP/CPF, calendrier).'
      ],
      phasesDetail: [
        'Phase préliminaire (2h) : recueil des attentes, cadre déontologique et planning personnalisé.',
        'Phase d\'investigation (14h) : bilan de parcours, test psychométrique, exploration de 3 pistes, préparation et débriefing d\'enquêtes métiers.',
        'Phase de conclusion (4h) : arbitrage final, rétroplanning, ingénierie de financement et synthèse écrite.'
      ],
      methods:
        'Accompagnement individuel par la même consultante du début à la fin, accès à notre bibliothèque métiers et réseau d\'ambassadeurs locaux pour les enquêtes terrain, outils d\'aide à la décision.',
      evaluation:
        'Grille d\'évaluation des objectifs en phase 1 et phase 3, validation conjointe du document de synthèse, questionnaire de satisfaction Qualiopi à chaud et bilan de passage à l\'action à 6 mois.'
    },
    {
      id: 'transition',
      ref: 'LC-BC-24',
      name: 'Transition & Création',
      selectValue: 'Transition & Création — 24h (2 450 €)',
      badge: 'Reconversion & Entrepreneuriat',
      hours: '24 heures',
      rythm: '12 à 16 semaines (dont 18h d\'entretiens individuels + 6h guidées)',
      price: 2450,
      priceLabel: '2 450 €',
      featured: false,
      updatedAt: '12/12/2026',
      summary:
        'La durée légale maximale (24h) pour les transitions exigeantes, les dossiers Projet de Transition Professionnelle ou la création d\'activité.',
      highlights: [
        '10 séances individuelles + atelier pitch / positionnement',
        'Étude approfondie de viabilité (statut, marché, modèle)',
        'Préparation dossier Transitions Pro (PTP) ou création',
        'Document de synthèse complet + suivi renforcé à 6 mois'
      ],
      audience: 'Salariés préparant une reconversion longue (dossier PTP / démission-reconversion), cadres en transition ou futurs indépendants et créateurs d\'entreprise.',
      prerequisites: 'Aucun prérequis. Recommandé lorsque le projet implique une création d\'activité, une reprise d\'études ou un changement complet de métier.',
      accessDelay: '11 jours ouvrés obligatoires via Mon Compte Formation (CPF) ; 15 jours calendaires hors CPF après entretien préliminaire gratuit.',
      objectives: [
        'Conduire une investigation complète des compétences, du profil entrepreneurial ou des exigences d\'un nouveau métier.',
        'Vérifier la viabilité économique, territoriale et financière du projet de reconversion ou de création.',
        'Préparer les arguments et pièces clés d\'un dossier de financement (Transitions Pro, démissionnaire) ou d\'un lancement d\'activité.'
      ],
      phasesDetail: [
        'Phase préliminaire (2h) : diagnostic de situation, enjeux personnels/financiers et plan de travail.',
        'Phase d\'investigation (16h) : bilan approfondi, enquêtes terrain, étude de faisabilité économique ou ingénierie de formation longue.',
        'Phase de conclusion (6h) : feuille de route 12 mois, pitch de présentation du projet, synthèse écrite et préparation du suivi.'
      ],
      methods:
        'Entretiens individuels de 2h, outils d\'analyse entrepreneuriale et de positionnement marché, simulations de soutenance de projet, carnet de synthèse détaillé remis en main propre ou PDF sécurisé.',
      evaluation:
        'Positionnement initial, validation d\'étape à mi-parcours, présentation structurée du plan d\'action final, évaluation à chaud, attestation de réalisation et entretien de suivi à 6 mois.'
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      key: 'status',
      question: '1. Quelle est votre situation professionnelle actuelle ?',
      options: [
        {
          value: 'salarie',
          title: 'Salarié(e) du secteur privé (CDI, CDD, intérim)',
          desc: 'Droit au CPF, au plan employeur ou au dispositif démission-reconversion.'
        },
        {
          value: 'demandeur',
          title: 'Demandeur d\'emploi inscrit à France Travail',
          desc: 'CPF mobilisable sans participation forfaitaire + abondement AIF possible.'
        },
        {
          value: 'independant',
          title: 'Indépendant, dirigeant TNS ou profession libérale',
          desc: 'CPF cumulé + fonds d\'assurance formation (FAFCEA, FIFPL, AGEFICE).'
        },
        {
          value: 'public',
          title: 'Agent de la fonction publique (État, territoriale, hospitalière)',
          desc: 'CPF Public (heures) ou Congé pour bilan de compétences pris en charge.'
        }
      ]
    },
    {
      key: 'cpf',
      question: '2. Quel est votre solde CPF estimé sur Mon Compte Formation ?',
      options: [
        {
          value: 'high',
          title: '2 100 € et plus',
          desc: 'Permet de couvrir intégralement les formules Essentiel ou Approfondi.'
        },
        {
          value: 'mid',
          title: 'Entre 1 000 € et 2 099 €',
          desc: 'Couvre une large part du bilan, complétable selon votre statut.'
        },
        {
          value: 'low',
          title: 'Moins de 1 000 € (ou je ne connais pas mon solde)',
          desc: 'Des dispositifs complémentaires ou alternatifs existent.'
        }
      ]
    },
    {
      key: 'urgency',
      question: '3. À quel horizon souhaitez-vous démarrer votre bilan ?',
      options: [
        {
          value: 'fast',
          title: 'Sous 2 à 3 semaines',
          desc: 'Dès la fin du délai légal de rétractation CPF (11 jours ouvrés).'
        },
        {
          value: 'medium',
          title: 'Dans 1 à 2 mois',
          desc: 'Laisse le temps de monter un abondement France Travail, FAF ou employeur.'
        },
        {
          value: 'explore',
          title: 'Je me renseigne pour plus tard',
          desc: 'Première prise d\'information sans urgence.'
        }
      ]
    },
    {
      key: 'formula',
      question: '4. Quelle formule correspond le mieux à votre besoin actuel ?',
      options: [
        {
          value: 'essentiel',
          title: 'Essentiel — 16 heures (1 650 €)',
          desc: 'Faire le point et valider une piste ou une évolution interne.'
        },
        {
          value: 'approfondi',
          title: 'Approfondi — 20 heures (2 050 €)',
          desc: 'Explorer plusieurs pistes de reconversion avec enquêtes métiers.'
        },
        {
          value: 'transition',
          title: 'Transition & Création — 24 heures (2 450 €)',
          desc: 'Reconversion complète, dossier PTP ou création d\'activité.'
        }
      ]
    }
  ];

  const SLOTS = [
    { id: 's1', day: 'Mardi 5 janv.', time: '09h30 – 10h15', consultant: 'Claire-Lise Vasseur' },
    { id: 's2', day: 'Mardi 5 janv.', time: '17h30 – 18h15', consultant: 'Thomas Béraud' },
    { id: 's3', day: 'Mercredi 6 janv.', time: '12h15 – 13h00', consultant: 'Claire-Lise Vasseur' },
    { id: 's4', day: 'Jeudi 7 janv.', time: '18h00 – 18h45', consultant: 'Thomas Béraud' },
    { id: 's5', day: 'Vendredi 8 janv.', time: '10h30 – 11h15', consultant: 'Claire-Lise Vasseur' },
    { id: 's6', day: 'Lundi 11 janv.', time: '14h00 – 14h45', consultant: 'Thomas Béraud' }
  ];

  // Participation forfaitaire légale CPF (revalorisée, exonérée pour demandeurs d'emploi et abondements employeur)
  const CPF_STATUTORY_FEE = 103.2;

  let quizStep = 0;
  let quizAnswers = {};
  let lastFocusedEl = null;

  const formulasGrid = document.getElementById('formulas-grid');
  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizProgressBar = document.getElementById('quiz-progress-bar');
  const quizBody = document.getElementById('quiz-body');
  const quizResult = document.getElementById('quiz-result');
  const quizResetBtn = document.getElementById('quiz-reset-btn');
  const slotsGrid = document.getElementById('slots-grid');
  const bkFormula = document.getElementById('bk-formula');
  const bkNote = document.getElementById('bk-note');

  const formulaModal = document.getElementById('formula-modal');
  const formulaDoc = document.getElementById('formula-doc');
  const btnCloseFormula = document.getElementById('btn-close-formula');
  const btnPrintFormula = document.getElementById('btn-print-formula');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatEuro(val) {
    const rounded = Math.round(val * 100) / 100;
    return rounded % 1 === 0
      ? `${rounded.toLocaleString('fr-FR')} €`
      : `${rounded.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
  }

  // Rendu des 3 Formules
  function renderFormulas() {
    if (!formulasGrid) return;

    formulasGrid.innerHTML = FORMULAS.map(
      (f) => `
      <article class="formula-card ${f.featured ? 'formula-card--featured' : ''}">
        <div>
          <p class="formula-card__tag">${escapeHtml(f.badge)}</p>
          <h3>${escapeHtml(f.name)}</h3>
          <div class="formula-card__price-row">
            <span class="formula-card__price">${escapeHtml(f.priceLabel)}</span>
            <span class="formula-card__duration">${escapeHtml(f.hours)}</span>
          </div>
          <p class="formula-card__desc">${escapeHtml(f.summary)}</p>
          <ul class="formula-card__list">
            ${f.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
          <p class="formula-card__legal">
            Délai légal CPF : 11 jours ouvrés · 3 phases réglementaires · Confidentialité absolue · MAJ ${escapeHtml(f.updatedAt)}
          </p>
        </div>

        <div class="formula-card__actions">
          <button type="button" class="btn ${f.featured ? 'btn--forest' : 'btn--soft'}" data-choose-formula="${escapeHtml(f.id)}">
            Choisir pour mon entretien gratuit
          </button>
          <button type="button" class="btn btn--soft btn--sm" data-open-formula="${escapeHtml(f.id)}">
            Fiche programme Qualiopi (Ind. 1)
          </button>
        </div>
      </article>
    `
    ).join('');

    formulasGrid.querySelectorAll('[data-open-formula]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const formula = FORMULAS.find((f) => f.id === btn.dataset.openFormula);
        if (formula) openFormulaModal(formula, btn);
      });
    });

    formulasGrid.querySelectorAll('[data-choose-formula]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const formula = FORMULAS.find((f) => f.id === btn.dataset.chooseFormula);
        if (formula && bkFormula) {
          bkFormula.value = formula.selectValue;
        }
        const bookingSection = document.getElementById('entretien-gratuit');
        if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // Modale Fiche Programme Bilan de Compétences (Ind. 1)
  function openFormulaModal(formula, triggerEl) {
    if (!formulaModal || !formulaDoc) return;
    lastFocusedEl = triggerEl || document.activeElement;

    formulaDoc.innerHTML = `
      <header class="fdoc-head">
        <div>
          <p class="eyebrow" style="margin-bottom:0.2rem;">La Clairière · NDA 75 33 14209 33 · Certifié Qualiopi (Bilans de compétences &amp; Actions de formation)</p>
          <h2 id="formula-modal-title">Bilan de Compétences — Formule ${escapeHtml(formula.name)}</h2>
          <p style="margin:0;color:#535A55;font-size:0.88rem;">Conforme aux articles L.6313-4 et R.6313-4 à R.6313-8 du Code du travail</p>
        </div>
        <div style="text-align:right;font-size:0.8rem;color:#535A55;white-space:nowrap;">
          <div><strong>Réf. ${escapeHtml(formula.ref)}</strong></div>
          <div>Mise à jour : ${escapeHtml(formula.updatedAt)}</div>
          <div>Conforme RNQ V10 — Ind. 1</div>
        </div>
      </header>

      <dl class="fdoc-summary">
        <div>
          <dt>Durée</dt>
          <dd>${escapeHtml(formula.hours)}</dd>
        </div>
        <div>
          <dt>Tarif net de taxe</dt>
          <dd>${escapeHtml(formula.priceLabel)}</dd>
        </div>
        <div>
          <dt>Délai d'accès CPF</dt>
          <dd>11 jours ouvrés</dd>
        </div>
        <div>
          <dt>Satisfaction 2026</dt>
          <dd>4,9 / 5 (148 pers.)</dd>
        </div>
      </dl>

      <section class="fdoc-sec">
        <h3>Objectifs du bilan de compétences</h3>
        <ul>${formula.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
      </section>

      <section class="fdoc-sec fdoc-2col">
        <div>
          <h3>Public visé</h3>
          <p>${escapeHtml(formula.audience)}</p>
        </div>
        <div>
          <h3>Prérequis</h3>
          <p>${escapeHtml(formula.prerequisites)}</p>
        </div>
      </section>

      <section class="fdoc-sec">
        <h3>Déroulement des 3 phases réglementaires &amp; rythme</h3>
        <p><strong>Rythme :</strong> ${escapeHtml(formula.rythm)}.</p>
        <ul>${formula.phasesDetail.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      </section>

      <section class="fdoc-sec fdoc-2col">
        <div>
          <h3>Délais d'accès &amp; confidentialité</h3>
          <p>${escapeHtml(formula.accessDelay)}</p>
          <p><strong>Confidentialité absolue :</strong> les résultats détaillés et la synthèse sont la propriété exclusive du bénéficiaire et ne peuvent être communiqués à un tiers sans son accord écrit.</p>
        </div>
        <div>
          <h3>Tarif &amp; financements</h3>
          <p><strong>${escapeHtml(formula.priceLabel)}</strong> nets de taxe (exonération TVA, art. 261-4-4° du CGI). Éligible CPF (Mon Compte Formation), AIF France Travail, FAFCEA/FIFPL/AGEFICE, Plan de développement des compétences et autofinancement.</p>
        </div>
      </section>

      <section class="fdoc-sec fdoc-2col">
        <div>
          <h3>Méthodes &amp; outils mobilisés</h3>
          <p>${escapeHtml(formula.methods)}</p>
        </div>
        <div>
          <h3>Modalités d'évaluation &amp; suivi</h3>
          <p>${escapeHtml(formula.evaluation)}</p>
        </div>
      </section>

      <section class="fdoc-sec">
        <h3>Accessibilité aux personnes en situation de handicap (Ind. 26)</h3>
        <p>
          Cabinet accessible PMR au rez-de-chaussée (27 rue Notre-Dame, Bordeaux Chartrons) ou accompagnement en visioconférence sous-titrée. Aménagements du rythme et des supports étudiés en amont avec notre référente handicap, <strong>Élodie Marchand</strong> : <strong>05 56 42 18 73</strong> ou <strong>referent-handicap@laclairiere-bilan.fr</strong>.
        </p>
      </section>

      <footer class="fdoc-footer">
        <span>La Clairière Conseil SAS — SIRET 903 487 215 00018 — NDA 75 33 14209 33 (Nouvelle-Aquitaine ; cet enregistrement ne vaut pas agrément de l'État) — Certificat Qualiopi n° FR-Q26-09231 (Bilans de compétences &amp; Actions de formation).</span>
        <button type="button" class="btn btn--forest btn--sm no-print" id="modal-book-formula">Réserver l'entretien gratuit</button>
      </footer>
    `;

    const bookBtn = document.getElementById('modal-book-formula');
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        if (bkFormula) bkFormula.value = formula.selectValue;
        closeFormulaModal();
        const section = document.getElementById('entretien-gratuit');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      });
    }

    formulaModal.hidden = false;
    document.body.classList.add('modal-open');
    if (btnCloseFormula) btnCloseFormula.focus();
  }

  function closeFormulaModal() {
    if (!formulaModal || formulaModal.hidden) return;
    formulaModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (btnCloseFormula) btnCloseFormula.addEventListener('click', closeFormulaModal);
  if (formulaModal) {
    formulaModal.addEventListener('click', (e) => {
      if (e.target === formulaModal) closeFormulaModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && formulaModal && !formulaModal.hidden) closeFormulaModal();
  });
  if (btnPrintFormula) {
    btnPrintFormula.addEventListener('click', () => window.print());
  }

  // Quiz interactif "Quel financement pour votre bilan ?"
  function renderQuizStep() {
    if (!quizBody || !quizResult) return;

    if (quizStep >= QUIZ_QUESTIONS.length) {
      renderQuizResult();
      return;
    }

    quizBody.hidden = false;
    quizResult.hidden = true;

    const current = QUIZ_QUESTIONS[quizStep];
    const pct = Math.round(((quizStep + 1) / QUIZ_QUESTIONS.length) * 100);
    quizStepLabel.textContent = `Question ${quizStep + 1} sur ${QUIZ_QUESTIONS.length}`;
    quizProgressBar.style.width = `${pct}%`;

    quizBody.innerHTML = `
      <h3 class="quiz-question">${escapeHtml(current.question)}</h3>
      <div class="quiz-options">
        ${current.options
          .map(
            (opt) => `
          <button type="button" class="quiz-option-btn" data-answer="${escapeHtml(opt.value)}">
            <strong>${escapeHtml(opt.title)}</strong>
            <span>${escapeHtml(opt.desc)}</span>
          </button>
        `
          )
          .join('')}
      </div>
      ${
        quizStep > 0
          ? `<div class="quiz-nav"><button type="button" class="text-btn" id="quiz-prev-btn">← Question précédente</button></div>`
          : ''
      }
    `;

    quizBody.querySelectorAll('[data-answer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizAnswers[current.key] = btn.dataset.answer;
        quizStep += 1;
        renderQuizStep();
      });
    });

    const prevBtn = document.getElementById('quiz-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        quizStep = Math.max(0, quizStep - 1);
        renderQuizStep();
      });
    }
  }

  function computeFinancingRecommendation() {
    const formula = FORMULAS.find((f) => f.id === quizAnswers.formula) || FORMULAS[1];
    const price = formula.price;
    const status = quizAnswers.status;
    const cpf = quizAnswers.cpf;
    const urgency = quizAnswers.urgency;

    const cpfEstimate = cpf === 'high' ? 2300 : cpf === 'mid' ? 1500 : 600;
    let title = '';
    let primaryDevice = '';
    let remainder = 0;
    let detail = '';
    let delayNote = 'Délai légal CPF : 11 jours ouvrés après validation sur Mon Compte Formation.';

    if (status === 'salarie') {
      if (cpfEstimate >= price) {
        title = 'CPF 100 % (hors temps de travail — confidentialité totale)';
        primaryDevice = 'Mon Compte Formation (CPF)';
        remainder = CPF_STATUTORY_FEE;
        detail = `Votre solde CPF couvre l'intégralité de la formule ${formula.name} (${formula.priceLabel}). Seule la participation forfaitaire légale obligatoire de ${formatEuro(CPF_STATUTORY_FEE)} reste à votre charge — ou 0 € si vous sollicitez un abondement de votre employeur ou passez par le Plan de développement des compétences.`;
      } else {
        const diff = Math.max(0, price - cpfEstimate);
        title = 'CPF + Abondement Employeur (ou Plan de développement des compétences)';
        primaryDevice = 'CPF + Co-financement / Plan employeur';
        remainder = urgency === 'fast' ? diff + CPF_STATUTORY_FEE : 0;
        detail =
          urgency === 'fast'
            ? `Votre CPF couvre environ ${formatEuro(cpfEstimate)}. Pour démarrer rapidement en toute confidentialité hors temps de travail, le complément estimé est d'environ ${formatEuro(diff + CPF_STATUTORY_FEE)} (échelonnement possible en 3 fois sans frais). Si vous souhaitez associer votre employeur, le Plan de développement des compétences permet un reste à charge de 0 €.`
            : `Votre CPF couvre environ ${formatEuro(cpfEstimate)}. Votre horizon de 1 à 2 mois permet de solliciter un abondement employeur ou une prise en charge intégrale via le Plan de développement des compétences (reste à charge estimé : 0 €).`;
      }
    } else if (status === 'demandeur') {
      if (cpfEstimate >= price) {
        title = 'CPF 100 % — Exonéré de participation forfaitaire';
        primaryDevice = 'Mon Compte Formation (CPF)';
        remainder = 0;
        detail = `En tant que demandeur d'emploi inscrit à France Travail, vous êtes légalement exonéré de la participation forfaitaire CPF. Votre solde couvre 100 % de la formule ${formula.name} (${formula.priceLabel}), soit un reste à charge de 0 €.`;
      } else {
        title = 'CPF + Abondement France Travail (AIF)';
        primaryDevice = 'CPF + Abondement AIF France Travail';
        remainder = 0;
        detail = `Vous mobilisez d'abord votre solde CPF (environ ${formatEuro(cpfEstimate)}) et nous déposons avec vous une demande d'abondement France Travail directement sur Mon Compte Formation pour le complément (${formatEuro(price - cpfEstimate)}). Exonéré de participation forfaitaire : reste à charge estimé 0 €.`;
        delayNote = 'Prévoyez 15 jours ouvrés pour la validation de l\'abondement France Travail + 11 jours ouvrés CPF.';
      }
    } else if (status === 'independant') {
      if (cpfEstimate >= price) {
        title = 'CPF 100 % Travailleur Indépendant (ou FAFCEA / FIFPL)';
        primaryDevice = 'CPF ou Fonds FAF (FAFCEA / FIFPL / AGEFICE)';
        remainder = CPF_STATUTORY_FEE;
        detail = `Votre CPF couvre la formule ${formula.name} (${formula.priceLabel}), avec la participation forfaitaire légale de ${formatEuro(CPF_STATUTORY_FEE)}. Selon votre code NAF et vos cotisations CFP, vous pouvez aussi mobiliser votre fonds d'assurance formation (FIFPL, FAFCEA ou AGEFICE) pour préserver votre CPF.`;
      } else {
        const fafSupport = Math.min(price - cpfEstimate, 1000);
        remainder = Math.max(0, price - cpfEstimate - fafSupport);
        title = 'Combinaison CPF + Fonds Indépendants (FAFCEA / FIFPL / AGEFICE)';
        primaryDevice = 'FAFCEA / FIFPL / AGEFICE + CPF';
        detail = `Nous vous accompagnons dans le montage de votre dossier auprès de votre fonds d'assurance formation (prise en charge estimée jusqu'à ${formatEuro(fafSupport)} selon barème annuel de votre branche), complété par votre CPF ou facturable en charge professionnelle déductible.`;
        delayNote = 'Délai d\'instruction FAF recommandé : 3 à 4 semaines avant le démarrage.';
      }
    } else {
      title = 'CPF Fonction Publique ou Congé pour Bilan de Compétences';
      primaryDevice = 'Employeur public / CPF Public';
      remainder = 0;
      detail = `Les agents publics peuvent mobiliser leurs heures CPF (converties par l'administration) ou un Congé pour bilan de compétences (décret n° 2007-1470). La Clairière établit la convention tripartite avec votre service RH pour une prise en charge jusqu'à 100 % (reste à charge estimé : 0 €).`;
      delayNote = 'Délai administratif recommandé auprès de votre service formation : 4 à 6 semaines.';
    }

    return { formula, title, primaryDevice, remainder, detail, delayNote };
  }

  function renderQuizResult() {
    const rec = computeFinancingRecommendation();
    quizStepLabel.textContent = 'Résultat de votre simulation';
    quizProgressBar.style.width = '100%';
    quizBody.hidden = true;
    quizResult.hidden = false;

    quizResult.innerHTML = `
      <div class="quiz-result-card">
        <p class="quiz-result-card__kicker">Dispositif recommandé pour votre profil</p>
        <h3>${escapeHtml(rec.title)}</h3>
        <p>${escapeHtml(rec.detail)}</p>

        <dl class="quiz-result-figures">
          <div>
            <dt>Formule sélectionnée</dt>
            <dd>${escapeHtml(rec.formula.name)} (${escapeHtml(rec.formula.hours)})</dd>
          </div>
          <div>
            <dt>Tarif net de taxe</dt>
            <dd>${escapeHtml(rec.formula.priceLabel)}</dd>
          </div>
          <div>
            <dt>Reste à charge estimé</dt>
            <dd>${formatEuro(rec.remainder)}</dd>
          </div>
        </dl>

        <p style="margin:0;font-size:0.84rem;color:#354E43;">
          <strong>Délai d'accès :</strong> ${escapeHtml(rec.delayNote)}
        </p>

        <div class="quiz-result-actions">
          <button type="button" class="btn btn--forest" id="quiz-to-booking">
            Réserver mon entretien gratuit avec cette simulation
          </button>
          <button type="button" class="btn btn--soft" id="quiz-restart-inline">
            Modifier mes réponses
          </button>
        </div>
      </div>
    `;

    const toBookingBtn = document.getElementById('quiz-to-booking');
    if (toBookingBtn) {
      toBookingBtn.addEventListener('click', () => {
        if (bkFormula) bkFormula.value = rec.formula.selectValue;
        if (bkNote) {
          bkNote.value = `Simulation financement : ${rec.primaryDevice} — Formule ${rec.formula.name} (${rec.formula.priceLabel}), reste à charge estimé ${formatEuro(rec.remainder)}.`;
        }
        const section = document.getElementById('entretien-gratuit');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const restartBtn = document.getElementById('quiz-restart-inline');
    if (restartBtn) {
      restartBtn.addEventListener('click', resetQuiz);
    }
  }

  function resetQuiz() {
    quizStep = 0;
    quizAnswers = {};
    renderQuizStep();
  }

  if (quizResetBtn) {
    quizResetBtn.addEventListener('click', resetQuiz);
  }

  // Créneaux Entretien Préliminaire Gratuit
  function renderSlots() {
    if (!slotsGrid) return;
    slotsGrid.innerHTML = SLOTS.map(
      (slot, index) => `
      <label class="slot-option">
        <input type="radio" name="meetingSlot" value="${escapeHtml(slot.day)} · ${escapeHtml(slot.time)} (${escapeHtml(slot.consultant)})" ${index === 0 ? 'checked' : ''}>
        <span>
          <strong>${escapeHtml(slot.day)} · ${escapeHtml(slot.time)}</strong>
          <small>Avec ${escapeHtml(slot.consultant)}</small>
        </span>
      </label>
    `
    ).join('');
  }

  // Soumission prise de RDV Entretien Préliminaire Gratuit
  const bookingForm = document.getElementById('booking-form');
  const bookingFeedback = document.getElementById('booking-feedback');

  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = bookingForm.name.value.trim();
      const email = bookingForm.email.value.trim();
      const phone = bookingForm.phone.value.trim();
      const mode = document.querySelector('input[name="meetingMode"]:checked')?.value || 'Cabinet Bordeaux Chartrons';
      const slot = document.querySelector('input[name="meetingSlot"]:checked')?.value || SLOTS[0].day;

      if (!name || !email || !email.includes('@') || !phone) {
        bookingFeedback.className = 'feedback-banner feedback-banner--err';
        bookingFeedback.textContent = 'Merci d\'indiquer votre nom, votre adresse email et un numéro de téléphone pour confirmer le rendez-vous.';
        bookingFeedback.hidden = false;
        return;
      }

      const ref = `RDV-LC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const pshTxt = bookingForm.psh.checked
        ? ' Votre souhait d\'échange confidentiel sur un aménagement PSH a bien été transmis à Élodie Marchand.'
        : '';

      bookingFeedback.className = 'feedback-banner feedback-banner--ok';
      bookingFeedback.innerHTML = `
        <strong>Entretien préliminaire gratuit confirmé — Réf. ${escapeHtml(ref)}</strong><br>
        Bonjour ${escapeHtml(name)}, votre créneau du <strong>${escapeHtml(slot)}</strong> (${escapeHtml(mode)}) est réservé. Cet entretien de 45 min est entièrement gratuit, confidentiel et sans engagement. Un récapitulatif vous est envoyé à ${escapeHtml(email)}.${escapeHtml(pshTxt)}
      `;
      bookingFeedback.hidden = false;
      bookingForm.reset();
      renderSlots();
    });
  }

  // Formulaire de réclamation horodaté (Ind. 30)
  const claimForm = document.getElementById('claim-form');
  const claimFeedback = document.getElementById('claim-feedback');

  if (claimForm && claimFeedback) {
    claimForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = claimForm.name.value.trim();
      const email = claimForm.email.value.trim();
      const message = claimForm.message.value.trim();

      if (!name || !email || !email.includes('@') || !message) {
        claimFeedback.className = 'feedback-banner feedback-banner--err';
        claimFeedback.textContent = 'Veuillez renseigner votre identité, un email valide et l\'objet détaillé de votre réclamation.';
        claimFeedback.hidden = false;
        return;
      }

      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
      const ticket = `REC-LC-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
      const dateStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} à ${pad(now.getHours())}h${pad(now.getMinutes())}`;

      claimFeedback.className = 'feedback-banner feedback-banner--ok';
      claimFeedback.innerHTML = `
        <strong>Réclamation enregistrée au registre qualité — Ticket ${escapeHtml(ticket)}</strong><br>
        Horodatage : ${escapeHtml(dateStr)} · Déclarant : ${escapeHtml(name)} (${escapeHtml(claimForm.role.value)}) · Sujet : ${escapeHtml(claimForm.subject.value)}.<br>
        Accusé de réception écrit sous 48h ouvrées et réponse motivée sous 10 jours ouvrés.
      `;
      claimFeedback.hidden = false;
      claimForm.reset();
    });
  }

  // Menu mobile
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bouton discret retour au portfolio UNIQUEMENT si ?from=hub
  if (new URLSearchParams(window.location.search).get('from') === 'hub') {
    const backBtn = document.createElement('a');
    backBtn.href = '../../index.html?niche=qualiopi';
    backBtn.className = 'portfolio-back-btn';
    backBtn.textContent = '← Retour au portfolio';
    document.body.appendChild(backBtn);
  }

  renderFormulas();
  renderQuizStep();
  renderSlots();
})();
