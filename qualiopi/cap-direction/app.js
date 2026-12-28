'use strict';

(function () {
  const COURSES = [
    {
      id: 'cd-mgt-01',
      ref: 'CD-MGT-01',
      version: 'v4.2',
      updatedAt: '15/12/2026',
      theme: 'Management',
      formats: ['Inter', 'Intra'],
      title: 'Manager de proximité : posture, délégation et courage managérial',
      summary:
        'Structurer son autorité légitime, cadrer les attentes sans micro-manager et conduire des échanges exigeants avec son équipe.',
      duration: '21 heures (3 jours)',
      nextSession: '20-22 janvier 2027 (Lyon 6e)',
      priceInter: '1 650 € HT / stagiaire',
      priceIntra: '4 200 € HT / groupe (jusqu\'à 10 pers.)',
      financing: 'Éligible OPCO et Plan de développement des compétences (TVA 20 % ou exonération selon convention).',
      accessDelay: '15 jours ouvrés en inter-entreprises (sous réserve de places) ; 3 à 5 semaines en intra après signature de la convention.',
      audience: 'Managers de proximité, chefs d\'équipe, responsables de service ou cadres nouvellement nommés en PME et ETI.',
      prerequisites: 'Exercer ou prendre prochainement une fonction d\'encadrement hiérarchique ou fonctionnel (minimum 1 collaborateur).',
      objectives: [
        'Clarifier sa posture managériale et situer son périmètre de responsabilité face à la direction et à l\'équipe.',
        'Déléguer des missions en structurant objectifs, niveau d\'autonomie et points de contrôle.',
        'Conduire un entretien de feedback positif ou de recadrage factuel à l\'aide d\'une grille structurée.',
        'Réguler les tensions interpersonnelles et prévenir les désengagements précoces.'
      ],
      modules: [
        {
          title: 'Jour 1 — Posture du manager & pilotage individuel',
          detail: 'Diagnostic de ses styles de management, fixation d\'objectifs mesurables, rituels hebdomadaires utiles.'
        },
        {
          title: 'Jour 2 — Délégation responsable & feedback exigeant',
          detail: 'Matrice de délégation, conduite d\'un recadrage factuel (méthode DESC adaptée), ateliers filmés sur cas réels.'
        },
        {
          title: 'Jour 3 — Dynamique collective & plan d\'action 90 jours',
          detail: 'Animation de réunions décisionnelles, gestion des situations délicates, rédaction de la feuille de route individuelle.'
        }
      ],
      methods:
        'Apports méthodologiques ciblés (30 %) et entraînements pratiques (70 %) : mises en situation issues des réalités des participants, grilles d\'entretien remises en version papier et numérique, salle équipée vidéo-projection à Lyon 6e.',
      evaluation:
        'Questionnaire de positionnement envoyé 10 jours avant la session ; évaluations formatives lors des jeux de rôles ; quiz de validation des acquis et évaluation à chaud en fin de J3 ; attestation de fin de formation et certificat de réalisation ; bilan à froid à 90 jours.',
      satisfaction: '98,1 % de satisfaction (118 stagiaires en 2026)'
    },
    {
      id: 'cd-rh-02',
      ref: 'CD-RH-02',
      version: 'v3.8',
      updatedAt: '15/12/2026',
      theme: 'RH',
      formats: ['Inter', 'Intra', 'Distanciel'],
      title: 'Mener les entretiens professionnels, annuels et de recadrage',
      summary:
        'Maîtriser le cadre légal des entretiens obligatoires et transformer ces rendez-vous en leviers de fidélisation et de clarté managériale.',
      duration: '14 heures (2 jours)',
      nextSession: '4-5 février 2027 (Lyon 6e ou Visio)',
      priceInter: '1 190 € HT / stagiaire',
      priceIntra: '2 950 € HT / groupe (jusqu\'à 10 pers.)',
      financing: 'Éligible financement OPCO et Plan de développement des compétences.',
      accessDelay: '15 jours ouvrés en inter-entreprises ou distanciel ; 3 semaines en intra-entreprise.',
      audience: 'Responsables RH, managers opérationnels, dirigeants de PME conduisant les entretiens annuels et professionnels.',
      prerequisites: 'Aucun prérequis académique. Être amené à préparer ou conduire des entretiens individuels de collaborateurs.',
      objectives: [
        'Distinguer obligations légales de l\'entretien professionnel (art. L.6315-1) et finalités de l\'entretien annuel d\'évaluation.',
        'Préparer et structurer un entretien objectif fondé sur des faits observables et des critères partagés.',
        'Formuler des axes de progrès clairs, recueillir les besoins en formation et rédiger un compte rendu exploitable.',
        'Gérer les objections, le désaccord ou la charge émotionnelle pendant un entretien sensible.'
      ],
      modules: [
        {
          title: 'Jour 1 — Cadre légal & conduite d\'un entretien structuré',
          detail: 'Obligations employeur, bilan à 6 ans, préparation des grilles, techniques d\'écoute active et de questionnement.'
        },
        {
          title: 'Jour 2 — Entretiens sensibles & plans de développement',
          detail: 'Simulations d\'entretiens annuels difficiles, recadrage constructif, formalisation des engagements écrits.'
        }
      ],
      methods:
        'Études de grilles réelles anonymisées, binômes d\'entraînement avec débriefing croisé, livret de trames d\'entretiens prêtes à l\'emploi. En distanciel : classe virtuelle synchrone (Zoom Pro / Teams) avec sous-salles d\'exercices.',
      evaluation:
        'Positionnement amont, grille d\'observation critériée sur deux entretiens simulés, questionnaire de validation des connaissances juridiques et méthodologiques, certificat de réalisation.',
      satisfaction: '97,6 % de satisfaction (94 stagiaires en 2026)'
    },
    {
      id: 'cd-chg-03',
      ref: 'CD-CHG-03',
      version: 'v2.9',
      updatedAt: '15/12/2026',
      theme: 'Conduite du changement',
      formats: ['Inter', 'Intra'],
      title: 'Piloter une transformation d\'équipe sans perdre l\'engagement',
      summary:
        'Accompagner une réorganisation, un nouvel outil métier ou une croissance rapide en mobilisant les relais internes et en traitant les résistances.',
      duration: '14 heures (2 jours)',
      nextSession: '11-12 février 2027 (Lyon 6e)',
      priceInter: '1 280 € HT / stagiaire',
      priceIntra: '3 100 € HT / groupe (jusqu\'à 10 pers.)',
      financing: 'Éligible financement OPCO et Plan de développement des compétences.',
      accessDelay: '15 jours ouvrés en inter ; 4 semaines en intra après entretien de cadrage.',
      audience: 'Directeurs de service, chefs de projet transformation, DRH et managers impliqués dans un projet de changement organisationnel.',
      prerequisites: 'Avoir un projet de transformation en cours ou prévu dans les 6 prochains mois (cas fil rouge travaillé en séance).',
      objectives: [
        'Cartographier les parties prenantes, les impacts métiers et les zones de résistance prévisibles.',
        'Construire un plan de communication et de concertation adapté à chaque étape du changement.',
        'Identifier et outiller les managers relais pour sécuriser l\'appropriation sur le terrain.',
        'Définir des indicateurs simples d\'adoption et ajuster le dispositif en continu.'
      ],
      modules: [
        {
          title: 'Jour 1 — Diagnostic d\'impact & lecture des résistances',
          detail: 'Courbe du changement, matrice des alliés et freins, analyse des impacts humains sur le cas réel de chaque stagiaire.'
        },
        {
          title: 'Jour 2 — Plan de déploiement & animation des relais',
          detail: 'Séquencement des annonces, ateliers participatifs d\'appropriation, tableau de bord de suivi à 3 et 6 mois.'
        }
      ],
      methods:
        'Travail en sous-groupes sur les projets réels des participants, canevas de cartographie d\'impacts, co-développement encadré par un consultant senior en organisation.',
      evaluation:
        'Diagnostic initial avant session, soutenance courte du plan de conduite du changement devant le groupe avec grille d\'évaluation formateur, attestation de réalisation.',
      satisfaction: '96,8 % de satisfaction (62 stagiaires en 2026)'
    },
    {
      id: 'cd-rh-04',
      ref: 'CD-RH-04',
      version: 'v3.1',
      updatedAt: '15/12/2026',
      theme: 'RH',
      formats: ['Intra', 'Distanciel'],
      title: 'Recruter sans biais et structurer l\'intégration (Onboarding PME)',
      summary:
        'Fiabiliser vos recrutements, sécuriser la non-discrimination légale et réduire le turnover pendant la période d\'essai.',
      duration: '14 heures (2 jours)',
      nextSession: '25-26 février 2027 (Classe virtuelle)',
      priceInter: '1 150 € HT / stagiaire',
      priceIntra: '2 850 € HT / groupe (jusqu\'à 10 pers.)',
      financing: 'Éligible OPCO (notamment actions de professionnalisation RH PME < 50 salariés).',
      accessDelay: '15 jours ouvrés en classe virtuelle ; 3 semaines en intra-entreprise.',
      audience: 'Chargés de recrutement, RRH, dirigeants de PME et managers opérationnels participant aux entretiens d\'embauche.',
      prerequisites: 'Aucun prérequis spécifique. Connaissance basique du processus de recrutement en entreprise souhaitable.',
      objectives: [
        'Définir un besoin de recrutement en compétences observables et rédiger une offre attractive conforme au cadre légal.',
        'Conduire un entretien structuré évitant les biais cognitifs et les critères discriminatoires (art. L.1132-1).',
        'Évaluer objectivement les candidats à l\'aide d\'une scorecard partagée entre RH et managers.',
        'Bâtir un parcours d\'intégration sur 90 jours incluant points d\'étape et suivi de période d\'essai.'
      ],
      modules: [
        {
          title: 'Jour 1 — Définition du poste, cadre légal & entretien structuré',
          detail: 'Prévention des discriminations, grille de compétences, questions comportementales (méthode STAR), mises en situation.'
        },
        {
          title: 'Jour 2 — Aide à la décision & parcours d\'intégration 90 jours',
          detail: 'Grille de scoring multi-évaluateurs, annonce de décision, feuille de route J-15 à J+90 et rôle du parrain interne.'
        }
      ],
      methods:
        'Ateliers de rédaction d\'annonces, simulations d\'entretiens de recrutement, kit complet de scorecards et checklists d\'onboarding transmis au format éditable.',
      evaluation:
        'Positionnement amont, analyse critique d\'une grille d\'entretien, mise en situation évaluée et quiz réglementaire non-discrimination.',
      satisfaction: '97,2 % de satisfaction (54 stagiaires en 2026)'
    },
    {
      id: 'cd-com-05',
      ref: 'CD-COM-05',
      version: 'v4.0',
      updatedAt: '15/12/2026',
      theme: 'Commercial',
      formats: ['Inter', 'Intra'],
      title: 'Négociation commerciale B2B complexe & défense de la marge',
      summary:
        'Préparer vos négociations à forts enjeux, répondre aux acheteurs professionnels et concéder uniquement contre contreparties mesurées.',
      duration: '21 heures (3 jours)',
      nextSession: '9-11 mars 2027 (Lyon 6e)',
      priceInter: '1 720 € HT / stagiaire',
      priceIntra: '4 350 € HT / groupe (jusqu\'à 8 pers.)',
      financing: 'Éligible financement OPCO et Plan de développement des compétences.',
      accessDelay: '15 jours ouvrés en inter-entreprises ; 4 semaines en intra-entreprise.',
      audience: 'Responsables grands comptes, ingénieurs d\'affaires, directeurs commerciaux et dirigeants vendant en cycle B2B.',
      prerequisites: 'Disposer d\'au moins 1 an d\'expérience en vente B2B ou en négociation de contrats de prestations/équipements.',
      objectives: [
        'Structurer une préparation de négociation intégrant MESORE, point de rupture et cartographie des décideurs.',
        'Défendre la valeur ajoutée de son offre face aux tactiques de pression tarifaire des acheteurs.',
        'Piloter un tableau de concessions/contreparties protégeant la marge nette du contrat.',
        'Conclure et verrouiller les engagements écrits sans céder en fin de parcours.'
      ],
      modules: [
        {
          title: 'Jour 1 — Architecture de la négociation & valeur perçue',
          detail: 'Préparation stratégique, calcul du coût des concessions, identification des leviers non tarifaires.'
        },
        {
          title: 'Jour 2 — Tactiques acheteurs & simulations haute fidélité',
          detail: 'Décryptage des 8 tactiques classiques d\'achat, simulations filmées face à un acheteur exigeant, débriefing individuel.'
        },
        {
          title: 'Jour 3 — Négociation multi-interlocuteurs & verrouillage',
          detail: 'Gestion d\'un comité de décision, conclusion contractuelle, ancrage sur deux dossiers réels en cours.'
        }
      ],
      methods:
        'Effectif volontairement réduit à 8 personnes. Simulations intensives basées sur les offres réelles des participants, enregistrement vidéo commenté et grille de calcul de marge.',
      evaluation:
        'Auto-positionnement amont, grille d\'évaluation comportementale sur 2 négociations simulées (préparation, argumentation, préservation marge), attestation de fin de formation.',
      satisfaction: '97,9 % de satisfaction (48 stagiaires en 2026)'
    },
    {
      id: 'cd-mgt-06',
      ref: 'CD-MGT-06',
      version: 'v2.5',
      updatedAt: '15/12/2026',
      theme: 'Management',
      formats: ['Intra', 'Inter'],
      title: 'Direction de PME : gouvernance, CODIR et alignement stratégique',
      summary:
        'Professionnaliser le fonctionnement de votre comité de direction, clarifier les arbitrages et aligner les priorités annuelles.',
      duration: '14 heures (2 jours)',
      nextSession: '18-19 mars 2027 (Lyon 6e)',
      priceInter: '1 580 € HT / stagiaire',
      priceIntra: '3 900 € HT / CODIR (jusqu\'à 8 membres)',
      financing: 'Éligible financement OPCO (volet dirigeants salariés / cadres dirigeants) et plan de formation.',
      accessDelay: '15 jours ouvrés en inter ; 4 à 6 semaines en intra pour un CODIR complet.',
      audience: 'Dirigeants de PME/ETI, directeurs généraux adjoints et membres de comités de direction.',
      prerequisites: 'Exercer une responsabilité de direction générale ou siéger au sein d\'un CODIR / comité de pilotage.',
      objectives: [
        'Définir la charte de fonctionnement, le rythme et les règles de décision d\'un comité de direction efficace.',
        'Distinguer temps opérationnel et temps stratégique pour éviter l\'enlisement des réunions CODIR.',
        'Décliner 3 à 5 priorités trimestrielles mesurables et aligner les responsables de pôles.',
        'Renforcer la solidarité de décision et le relais managérial vers les équipes.'
      ],
      modules: [
        {
          title: 'Jour 1 — Diagnostic de gouvernance & clarification des rôles',
          detail: 'Audit express des pratiques CODIR, responsabilités croisées, gestion des désaccords constructifs en comité.'
        },
        {
          title: 'Jour 2 — Feuille de route stratégique & rituels de pilotage',
          detail: 'Architecture des indicateurs clés, conduite d\'arbitrages, charte d\'engagements CODIR immédiatement applicable.'
        }
      ],
      methods:
        'Animation par un ancien dirigeant d\'ETI et consultant en gouvernance. Ateliers d\'alignement, matrices RACI de direction et études de cas de PME industrielles et de services.',
      evaluation:
        'Entretien préparatoire individuel avant session, production d\'une charte CODIR et d\'un tableau d\'indicateurs validés en fin de J2, suivi à 90 jours.',
      satisfaction: '96,5 % de satisfaction (36 dirigeants en 2026)'
    }
  ];

  let activeTheme = 'all';
  let activeFormat = 'all';
  let lastFocusedEl = null;

  const coursesGrid = document.getElementById('courses-grid');
  const catalogCount = document.getElementById('catalog-count');
  const themeButtons = document.querySelectorAll('#theme-filters .filter-btn');
  const formatButtons = document.querySelectorAll('#format-filters .filter-btn');
  const needCourseSelect = document.getElementById('need-course');
  const programModal = document.getElementById('program-modal');
  const programDocument = document.getElementById('program-document');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const btnPrintSheet = document.getElementById('btn-print-sheet');

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function populateCourseSelect() {
    if (!needCourseSelect) return;
    COURSES.forEach((course) => {
      const option = document.createElement('option');
      option.value = `${course.ref} — ${course.title}`;
      option.textContent = `${course.ref} · ${course.title} (${course.duration})`;
      needCourseSelect.appendChild(option);
    });
    const customOption = document.createElement('option');
    customOption.value = 'Parcours sur mesure / Ingénierie pédagogique';
    customOption.textContent = 'Besoin spécifique — Ingénierie sur mesure';
    needCourseSelect.appendChild(customOption);
  }

  function formatLabels(formats) {
    const map = {
      Inter: 'Inter-entreprises',
      Intra: 'Intra-entreprise',
      Distanciel: 'Distanciel'
    };
    return formats
      .map((f) => `<span class="format-tag">${escapeHtml(map[f] || f)}</span>`)
      .join('');
  }

  function renderCourses() {
    if (!coursesGrid) return;

    const filtered = COURSES.filter((course) => {
      const themeMatch = activeTheme === 'all' || course.theme === activeTheme;
      const formatMatch = activeFormat === 'all' || course.formats.includes(activeFormat);
      return themeMatch && formatMatch;
    });

    if (catalogCount) {
      const label = filtered.length > 1 ? 'programmes disponibles' : 'programme disponible';
      catalogCount.textContent = `${filtered.length} ${label}`;
    }

    if (filtered.length === 0) {
      coursesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Aucun programme ne correspond à cette combinaison</h3>
          <p>Tous nos parcours peuvent être adaptés en intra-entreprise ou en classe virtuelle sur mesure.</p>
          <button type="button" class="btn btn--secondary btn--sm" id="reset-filters-btn">Réinitialiser les filtres</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeTheme = 'all';
          activeFormat = 'all';
          syncFilterButtons();
          renderCourses();
        });
      }
      return;
    }

    coursesGrid.innerHTML = filtered
      .map(
        (course) => `
        <article class="course-card">
          <div>
            <div class="course-card__top">
              <span class="course-card__theme">${escapeHtml(course.theme)}</span>
              <span class="course-card__ref">Réf. ${escapeHtml(course.ref)} · MAJ ${escapeHtml(course.updatedAt)}</span>
            </div>
            <h3 class="course-card__title">${escapeHtml(course.title)}</h3>
            <p class="course-card__summary">${escapeHtml(course.summary)}</p>

            <dl class="course-card__specs">
              <div>
                <dt>Durée</dt>
                <dd>${escapeHtml(course.duration)}</dd>
              </div>
              <div>
                <dt>Tarif Inter</dt>
                <dd>${escapeHtml(course.priceInter.replace(' / stagiaire', ''))}</dd>
              </div>
              <div>
                <dt>Tarif Intra</dt>
                <dd>${escapeHtml(course.priceIntra.split(' / ')[0])}</dd>
              </div>
            </dl>

            <div class="course-card__formats" aria-label="Formats disponibles">
              ${formatLabels(course.formats)}
            </div>
          </div>

          <div class="course-card__footer">
            <span class="course-card__session">Prochaine session : ${escapeHtml(course.nextSession)}</span>
            <button type="button" class="btn btn--primary btn--sm" data-open-course="${escapeHtml(course.id)}">
              Fiche Qualiopi (Ind. 1)
            </button>
          </div>
        </article>
      `
      )
      .join('');

    coursesGrid.querySelectorAll('[data-open-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const course = COURSES.find((c) => c.id === btn.dataset.openCourse);
        if (course) openProgramModal(course, btn);
      });
    });
  }

  function syncFilterButtons() {
    themeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.theme === activeTheme);
    });
    formatButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.format === activeFormat);
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTheme = btn.dataset.theme;
      syncFilterButtons();
      renderCourses();
    });
  });

  formatButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFormat = btn.dataset.format;
      syncFilterButtons();
      renderCourses();
    });
  });

  function openProgramModal(course, triggerEl) {
    if (!programModal || !programDocument) return;
    lastFocusedEl = triggerEl || document.activeElement;

    const objectivesHtml = course.objectives
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const modulesHtml = course.modules
      .map(
        (mod) => `
        <div class="doc-module">
          <strong>${escapeHtml(mod.title)}</strong>
          <p>${escapeHtml(mod.detail)}</p>
        </div>
      `
      )
      .join('');

    programDocument.innerHTML = `
      <header class="doc-header">
        <div>
          <p class="doc-header__org">Cap Direction Formation · NDA 84 69 18421 69 · Certifié Qualiopi (Actions de formation)</p>
          <h2 id="modal-program-title">${escapeHtml(course.title)}</h2>
          <p style="margin:0;color:#566171;font-size:0.88rem;">Domaine : ${escapeHtml(course.theme)} · ${escapeHtml(course.satisfaction)}</p>
        </div>
        <div class="doc-header__meta">
          <div><strong>Réf. ${escapeHtml(course.ref)}</strong> (${escapeHtml(course.version)})</div>
          <div>Mise à jour : ${escapeHtml(course.updatedAt)}</div>
          <div>Fiche conforme RNQ V10 — Ind. 1</div>
        </div>
      </header>

      <dl class="doc-summary-grid">
        <div>
          <dt>Durée</dt>
          <dd>${escapeHtml(course.duration)}</dd>
        </div>
        <div>
          <dt>Formats</dt>
          <dd>${escapeHtml(course.formats.join(' / '))}</dd>
        </div>
        <div>
          <dt>Tarif Inter</dt>
          <dd>${escapeHtml(course.priceInter)}</dd>
        </div>
        <div>
          <dt>Tarif Intra</dt>
          <dd>${escapeHtml(course.priceIntra)}</dd>
        </div>
      </dl>

      <section class="doc-section">
        <h3>Objectifs pédagogiques opérationnels et évaluables</h3>
        <p>À l'issue de la formation, le stagiaire sera capable de :</p>
        <ul>${objectivesHtml}</ul>
      </section>

      <section class="doc-section doc-two-col">
        <div>
          <h3>Public visé</h3>
          <p>${escapeHtml(course.audience)}</p>
        </div>
        <div>
          <h3>Prérequis</h3>
          <p>${escapeHtml(course.prerequisites)}</p>
        </div>
      </section>

      <section class="doc-section">
        <h3>Programme détaillé</h3>
        <div class="doc-modules">${modulesHtml}</div>
      </section>

      <section class="doc-section doc-two-col">
        <div>
          <h3>Délais &amp; modalités d'accès</h3>
          <p>${escapeHtml(course.accessDelay)}</p>
          <p>Prochaine session inter programmée : <strong>${escapeHtml(course.nextSession)}</strong>.</p>
        </div>
        <div>
          <h3>Tarifs &amp; financements</h3>
          <p><strong>Inter :</strong> ${escapeHtml(course.priceInter)}<br><strong>Intra :</strong> ${escapeHtml(course.priceIntra)}</p>
          <p>${escapeHtml(course.financing)}</p>
        </div>
      </section>

      <section class="doc-section doc-two-col">
        <div>
          <h3>Méthodes pédagogiques &amp; moyens techniques</h3>
          <p>${escapeHtml(course.methods)}</p>
        </div>
        <div>
          <h3>Modalités d'évaluation &amp; sanction</h3>
          <p>${escapeHtml(course.evaluation)}</p>
        </div>
      </section>

      <section class="doc-section">
        <h3>Accessibilité aux personnes en situation de handicap (Ind. 26)</h3>
        <p>
          Nos locaux (42 cours Franklin Roosevelt, Lyon 6e) sont accessibles aux personnes à mobilité réduite. Pour toute situation de handicap nécessitant une adaptation pédagogique, technique ou organisationnelle, contactez notre référente handicap, <strong>Claire Delorme</strong>, dès l'inscription : <strong>04 72 18 44 12</strong> ou <strong>handicap@capdirection-formation.fr</strong> (réponse sous 48h ouvrées).
        </p>
      </section>

      <footer class="doc-footer-actions">
        <div class="doc-legal-stamp">
          Cap Direction Formation SAS — SIRET 894 312 508 00024 — NDA 84 69 18421 69 (Auvergne-Rhône-Alpes ; cet enregistrement ne vaut pas agrément de l'État) — Certificat Qualiopi n° FR-Q26-04198 (Actions de formation).
        </div>
        <button type="button" class="btn btn--primary btn--sm no-print" id="btn-request-this-course">
          Demander un devis / Recueil de besoin
        </button>
      </footer>
    `;

    const requestBtn = document.getElementById('btn-request-this-course');
    if (requestBtn) {
      requestBtn.addEventListener('click', () => {
        if (needCourseSelect) {
          needCourseSelect.value = `${course.ref} — ${course.title}`;
        }
        closeProgramModal();
        const needsSection = document.getElementById('recueil-besoins');
        if (needsSection) {
          needsSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    programModal.hidden = false;
    document.body.classList.add('modal-open');
    if (btnCloseModal) btnCloseModal.focus();
  }

  function closeProgramModal() {
    if (!programModal || programModal.hidden) return;
    programModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeProgramModal);
  }

  if (programModal) {
    programModal.addEventListener('click', (event) => {
      if (event.target === programModal) closeProgramModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && programModal && !programModal.hidden) {
      closeProgramModal();
    }
  });

  if (btnPrintSheet) {
    btnPrintSheet.addEventListener('click', () => {
      window.print();
    });
  }

  // Onglets Qualité (Handicap / Réclamation / Certificat)
  const tabButtons = document.querySelectorAll('[data-quality-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateQualityTab(tabName) {
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.qualityTab === tabName;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    tabPanels.forEach((panel) => {
      const isTarget = panel.id === `panel-${tabName}`;
      panel.classList.toggle('is-active', isTarget);
      panel.hidden = !isTarget;
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateQualityTab(btn.dataset.qualityTab));
  });

  document.querySelectorAll('[data-open-quality-tab]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetTab = trigger.dataset.openQualityTab;
      activateQualityTab(targetTab);
      const section = document.getElementById('qualite-psh');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Formulaire Recueil des Besoins (Ind. 4)
  const needsForm = document.getElementById('needs-form');
  const needsFeedback = document.getElementById('needs-feedback');

  if (needsForm && needsFeedback) {
    needsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = needsForm.company.value.trim();
      const name = needsForm.name.value.trim();
      const email = needsForm.email.value.trim();
      const course = needsForm.course.value.trim();
      const context = needsForm.context.value.trim();

      if (!company || !name || !email || !email.includes('@') || !course || !context) {
        needsFeedback.className = 'form-feedback form-feedback--error';
        needsFeedback.innerHTML =
          'Merci de renseigner tous les champs obligatoires (entreprise, interlocuteur, email valide, formation et contexte).';
        needsFeedback.hidden = false;
        return;
      }

      const refNumber = `BES-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const pshMention = needsForm.psh.checked
        ? ' Une copie confidentielle a été orientée vers Claire Delorme (Référente Handicap).'
        : '';

      needsFeedback.className = 'form-feedback form-feedback--success';
      needsFeedback.innerHTML = `
        <strong>Recueil des besoins enregistré — Dossier ${escapeHtml(refNumber)}</strong><br>
        Merci ${escapeHtml(name)} (${escapeHtml(company)}). Votre demande concernant <em>${escapeHtml(course)}</em> a bien été transmise à notre direction pédagogique. Un entretien de cadrage vous sera proposé sous 24h ouvrées.${escapeHtml(pshMention)}
      `;
      needsFeedback.hidden = false;
      needsForm.reset();
    });
  }

  // Registre de Réclamation Horodaté (Ind. 30)
  const claimForm = document.getElementById('claim-form');
  const claimTicket = document.getElementById('claim-ticket');

  if (claimForm && claimTicket) {
    claimForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = claimForm.name.value.trim();
      const email = claimForm.email.value.trim();
      const message = claimForm.message.value.trim();
      const role = claimForm.role.value;
      const category = claimForm.category.value;
      const session = claimForm.session.value.trim() || 'Non précisée';

      if (!name || !email || !email.includes('@') || !message) {
        claimTicket.className = 'form-feedback form-feedback--error';
        claimTicket.innerHTML =
          'Veuillez compléter votre identité, une adresse email valide et la description factuelle de la réclamation.';
        claimTicket.hidden = false;
        return;
      }

      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const stampCode = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
      const rand = String(Math.floor(1000 + Math.random() * 9000));
      const ticketId = `REC-CD-${stampCode}-${rand}`;
      const formattedDate = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} à ${pad(now.getHours())}h${pad(now.getMinutes())}`;

      claimTicket.className = 'ticket-box';
      claimTicket.innerHTML = `
        <p style="margin:0 0 0.3rem;font-weight:600;">Réclamation enregistrée au registre qualité (Ind. 30)</p>
        <div class="ticket-box__code">Ticket de suivi : ${escapeHtml(ticketId)}</div>
        <ul class="ticket-box__meta">
          <li><strong>Horodatage :</strong> ${escapeHtml(formattedDate)}</li>
          <li><strong>Déclarant :</strong> ${escapeHtml(name)} (${escapeHtml(role)}) — ${escapeHtml(email)}</li>
          <li><strong>Catégorie :</strong> ${escapeHtml(category)} · Session : ${escapeHtml(session)}</li>
        </ul>
        <p style="margin:0;">Accusé de réception qualifié sous 48 heures ouvrées et réponse motivée sous 10 jours ouvrés maximum.</p>
      `;
      claimTicket.hidden = false;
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
    const backLink = document.createElement('a');
    backLink.href = '../../index.html?niche=qualiopi';
    backLink.className = 'portfolio-back-btn';
    backLink.textContent = '← Retour au portfolio';
    document.body.appendChild(backLink);
  }

  populateCourseSelect();
  renderCourses();
})();
