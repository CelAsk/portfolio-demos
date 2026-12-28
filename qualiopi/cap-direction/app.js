(() => {
  'use strict';

  const COURSES = [
    {
      id: 'CD-LEAD-01',
      category: 'leadership',
      categoryLabel: 'Leadership',
      title: 'Leadership décisionnel & posture de dirigeant',
      summary: 'Structurer ses arbitrages sous contrainte, clarifier sa délégation et ancrer une autorité lisible auprès des équipes de direction.',
      duration: '14 h · 2 jours',
      hours: 14,
      formatKey: 'inter2',
      cities: 'Paris 8e · Lyon 6e',
      nextDate: '22–23 janv. 2027',
      price: 1950,
      intraPrice: 5400,
      audience: 'Dirigeants de PME/ETI, directeurs généraux adjoints, directeurs de business unit.',
      prerequisites: 'Exercer une responsabilité de direction ou encadrer une équipe de managers depuis au moins 2 ans.',
      accessDelay: '14 jours ouvrés après validation de la convention et de l’entretien de positionnement amont.',
      objectives: [
        'Diagnostiquer son style de décision et identifier les biais cognitifs en situation d’incertitude.',
        'Formuler un cadre de délégation contractuel distinguant autonomie, contrôle et escalade.',
        'Conduire un entretien d’arbitrage exigeant tout en préservant l’engagement des cadres clés.'
      ],
      methods: 'Apports méthodologiques ciblés (25 %), analyses de cas issus des participants (45 %), simulations filmées et débriefing entre pairs (30 %). Support remis au format numérique et papier.',
      evaluation: 'Positionnement individuel à J-10, mises en situation évaluées sur grille critériée en fin de parcours, évaluation à chaud (Ind. 2), attestation de réalisation et suivi d’application à J+60.',
      accessibility: 'Locaux ERP accessibles PMR à Paris 8e et Lyon 6e. Étude d’aménagements dédiés avec la Référente Handicap Claire Delacroix (handicap@cap-direction.fr · 04 72 83 19 42).',
      indicators: 'Satisfaction 2026 : 98,1 % · Assiduité : 99,4 % · 94 participants évalués.',
      days: [
        { title: 'Jour 1 — Cartographie des décisions et cadre d’autorité', detail: 'Matrice d’arbitrage sous incertitude, posture du dirigeant, détection des zones de flou organisationnel, étude de deux cas réels.' },
        { title: 'Jour 2 — Délégation contractuelle et communication d’alignement', detail: 'Architecture de délégation, gestion des résistances managériales, plan d’action personnel à 90 jours.' }
      ]
    },
    {
      id: 'CD-LEAD-02',
      category: 'leadership',
      categoryLabel: 'Leadership',
      title: 'Manager des managers en phase de croissance',
      summary: 'Passer du management opérationnel direct à l’animation d’une ligne managériale autonome sans perte de qualité ni surcharge décisionnelle.',
      duration: '14 h · 2 jours',
      hours: 14,
      formatKey: 'inter2',
      cities: 'Lyon 6e · Paris 8e',
      nextDate: '4–5 févr. 2027',
      price: 1950,
      intraPrice: 5400,
      audience: 'Directeurs opérationnels, directeurs de site, responsables de départements encadrant des N-1 managers.',
      prerequisites: 'Encadrer au minimum deux responsables d’équipe ou chefs de service.',
      accessDelay: '14 jours ouvrés entre l’inscription validée et le début de session.',
      objectives: [
        'Mettre en place un rituel de pilotage hebdomadaire centré sur les écarts et les arbitrages.',
        'Accompagner la montée en autonomie de ses N-1 sans se substituer à eux auprès des équipes terrain.',
        'Harmoniser les pratiques d’évaluation et de recadrage sur l’ensemble du périmètre.'
      ],
      methods: 'Co-développement structuré, ateliers de conception de rituels managériaux, jeux de rôles sur entretiens de recadrage N-1.',
      evaluation: 'Quiz de positionnement initial, étude de cas pratique notée en binôme, grille d’auto-évaluation des acquis et bilan à 60 jours.',
      accessibility: 'Salles accessibles PMR. Adaptations pédagogiques, temps majoré ou supports contrastés sur sollicitation auprès de Claire Delacroix.',
      indicators: 'Satisfaction 2026 : 96,9 % · Assiduité : 98,8 % · 78 participants évalués.',
      days: [
        { title: 'Jour 1 — Redéfinir la valeur ajoutée du N+2', detail: 'Sortir du réflexe pompier, structurer la subsidiarité, calibrer les indicateurs de pilotage sans micro-management.' },
        { title: 'Jour 2 — Aligner et développer ses managers relais', detail: 'Conduire des entretiens de responsabilisation, réguler les tensions inter-services, formaliser la feuille de route trimestrielle.' }
      ]
    },
    {
      id: 'CD-COMEX-01',
      category: 'comex',
      categoryLabel: 'Comex',
      title: 'Alignement stratégique et dynamique de Comex',
      summary: 'Transformer une réunion de reporting en instance de décision collective, réduire les silos et sécuriser l’exécution du plan à 3 ans.',
      duration: '21 h · 3 jours',
      hours: 21,
      formatKey: 'comex3',
      cities: 'Paris 8e · Intra',
      nextDate: '10–12 févr. 2027',
      price: 2850,
      intraPrice: 7800,
      audience: 'Membres de comité de direction, PDG, DG, directeurs financiers, industriels, commerciaux et RH.',
      prerequisites: 'Siéger dans un comité de direction ou préparer son intégration au Comex.',
      accessDelay: '14 jours ouvrés (ou 21 jours pour un déploiement intra sur-mesure incluant entretiens individuels).',
      objectives: [
        'Refondre l’ordre du jour et les règles de décision d’un Comex pour consacrer 70 % du temps à l’arbitrage.',
        'Identifier et lever les non-dits inter-directions qui freinent la mise en œuvre stratégique.',
        'Décliner un cap stratégique en trois priorités trimestrielles mesurables et partagées.'
      ],
      methods: 'Diagnostic de maturité de gouvernance, simulation de séance de Comex sous contrainte de crise, atelier de charte décisionnelle.',
      evaluation: 'Audit initial des pratiques de gouvernance, élaboration d’une charte de fonctionnement évaluée par l’intervenant, suivi post-session à J+60.',
      accessibility: 'Locaux PMR et possibilité d’intervention intra sur site adapté. Contact référente handicap : handicap@cap-direction.fr.',
      indicators: 'Satisfaction 2026 : 98,4 % · Assiduité : 99,5 % · 66 participants évalués.',
      days: [
        { title: 'Jour 1 — Architecture d’un Comex décisionnel', detail: 'Séparer l’information de l’arbitrage, règles de préparation des dossiers, responsabilités solidaires.' },
        { title: 'Jour 2 — Réguler les désaccords productifs', detail: 'Sortir du consensus mou, traiter les conflits de ressources entre directions, simulation de crise.' },
        { title: 'Jour 3 — De la décision à la cascade managériale', detail: 'Communication unifiée post-Comex, suivi des engagements trimestriels, revue de gouvernance.' }
      ]
    },
    {
      id: 'CD-COMEX-02',
      category: 'comex',
      categoryLabel: 'Comex',
      title: 'Gouvernance financière et arbitrage d’investissement',
      summary: 'Maîtriser les leviers de création de valeur, lire un bilan sous l’angle du cash et défendre une décision d’investissement devant actionnaires ou banquiers.',
      duration: '21 h · 3 jours',
      hours: 21,
      formatKey: 'comex3',
      cities: 'Paris 8e · Lyon 6e',
      nextDate: '3–5 mars 2027',
      price: 2850,
      intraPrice: 7800,
      audience: 'Dirigeants non-financiers, directeurs de BU, membres de Comex impliqués dans les budgets et CAPEX.',
      prerequisites: 'Avoir la responsabilité d’un centre de profit ou participer aux arbitrages budgétaires annuels.',
      accessDelay: '14 jours ouvrés après signature de la convention.',
      objectives: [
        'Analyser rapidement la rentabilité opérationnelle, le BFR et la génération de trésorerie d’une activité.',
        'Évaluer un dossier d’investissement (VAN, TRI, délai de récupération) avec scénarios de sensibilité.',
        'Présenter un arbitrage budgétaire argumenté devant un conseil d’administration ou un comité bancaire.'
      ],
      methods: 'Études de comptes réels anonymisés d’ETI, modélisation sur cas chiffré, soutenance orale devant un jury de pairs.',
      evaluation: 'Test diagnostic comptable amont, soutenance d’un cas d’arbitrage CAPEX évaluée sur grille, attestation d’acquis.',
      accessibility: 'Locaux conformes PMR, supports numériques accessibles (PDF balisés, police agrandie sur demande).',
      indicators: 'Satisfaction 2026 : 97,2 % · Assiduité : 99,0 % · 58 participants évalués.',
      days: [
        { title: 'Jour 1 — Lecture stratégique du compte de résultat et du cash', detail: 'EBE, capacité d’autofinancement, pilotage du BFR, signaux faibles de tension de trésorerie.' },
        { title: 'Jour 2 — Arbitrages CAPEX et financement de croissance', detail: 'Coût du capital, critères de sélection d’investissement, effets de levier et covenants.' },
        { title: 'Jour 3 — Soutenance et dialogue actionnarial', detail: 'Préparation d’un dossier de comité d’investissement, mise en situation de soutenance et débriefing.' }
      ]
    },
    {
      id: 'CD-TRANS-01',
      category: 'transformation',
      categoryLabel: 'Transformation',
      title: 'Conduire une transformation organisationnelle',
      summary: 'Séquencer un projet de réorganisation, d’intégration post-acquisition ou de bascule numérique sans rupture opérationnelle ni démobilisation.',
      duration: '14 h · 2 jours',
      hours: 14,
      formatKey: 'inter2',
      cities: 'Lyon 6e · Paris 8e',
      nextDate: '18–19 mars 2027',
      price: 1950,
      intraPrice: 5400,
      audience: 'Dirigeants, DRH, directeurs de transformation, chefs de programmes stratégiques.',
      prerequisites: 'Piloter ou sponsoriser un projet de transformation touchant au moins 20 collaborateurs.',
      accessDelay: '14 jours ouvrés après confirmation d’inscription.',
      objectives: [
        'Cartographier les parties prenantes, les zones d’impact métier et les risques de rupture opérationnelle.',
        'Concevoir un plan de déploiement phasé associant managers intermédiaires et relais terrain.',
        'Piloter l’adoption par des indicateurs concrets d’usage et ajuster le dispositif en continu.'
      ],
      methods: 'Travail direct sur le projet réel de chaque participant, boîte à outils de conduite du changement, retours d’expérience sectoriels.',
      evaluation: 'Diagnostic projet initial, présentation du plan de conduite de transformation en fin de J2, point d’avancement à J+60.',
      accessibility: 'Sites PMR Paris et Lyon. Aménagements individuels étudiés avant session par la référente handicap.',
      indicators: 'Satisfaction 2026 : 97,0 % · Assiduité : 99,2 % · 64 participants évalués.',
      days: [
        { title: 'Jour 1 — Cadrage des impacts et stratégie d’alliance', detail: 'Analyse des pertes et gains par population, identification des sponsors et des points de blocage.' },
        { title: 'Jour 2 — Séquençage, communication et ancrage', detail: 'Feuille de route de transition sur 6 mois, dispositifs d’accompagnement managérial, indicateurs d’adoption.' }
      ]
    },
    {
      id: 'CD-TRANS-02',
      category: 'transformation',
      categoryLabel: 'Transformation',
      title: 'Dialogue social et négociation en contexte tendu',
      summary: 'Préparer une négociation d’accord collectif ou une consultation CSE sensible avec méthode, sécurité juridique et maîtrise de la relation.',
      duration: '14 h · 2 jours',
      hours: 14,
      formatKey: 'inter2',
      cities: 'Paris 8e · Lyon 6e',
      nextDate: '1–2 avr. 2027',
      price: 1950,
      intraPrice: 5400,
      audience: 'DRH, directeurs de site, dirigeants présidant le CSE, responsables relations sociales.',
      prerequisites: 'Participer à la conduite des instances représentatives du personnel ou aux négociations collectives.',
      accessDelay: '14 jours ouvrés entre validation administrative et entrée en session.',
      objectives: [
        'Structurer une feuille de route de négociation (mandat, zone d’accord, scénarios de repli).',
        'Conduire une séance de CSE tendue en maintenant un cadre factuel, respectueux et juridiquement sécurisé.',
        'Sécuriser la rédaction des accords et la communication auprès des salariés.'
      ],
      methods: 'Co-animation par un ex-DRH industriel et un avocat en droit social, simulations réalistes de séances CSE et négociations NAO/réorganisation.',
      evaluation: 'Questionnaire de positionnement juridique, mise en situation de négociation évaluée, synthèse individuelle d’acquis.',
      accessibility: 'Accès PMR intégral. Adaptation possible des mises en situation et supports sur demande auprès de Claire Delacroix.',
      indicators: 'Satisfaction 2026 : 96,8 % · Assiduité : 98,9 % · 52 participants évalués.',
      days: [
        { title: 'Jour 1 — Stratégie de négociation et sécurisation juridique', detail: 'Préparation du mandat, calendrier social, obligations d’information-consultation, gestion des expertises.' },
        { title: 'Jour 2 — Conduite de séance sensible et sortie par le haut', detail: 'Simulations filmées de négociation tendue, techniques de désescalade, formalisation de l’accord.' }
      ]
    }
  ];

  // Paramètres indicatifs OPCO 2026-2027
  const OPCO_PROFILES = {
    atlas: { label: 'ATLAS', smallRate: 0.72, smallCap: 95, medRate: 0.42, medCap: 60, largeRate: 0.18, largeCap: 35 },
    opco2i: { label: 'OPCO 2i', smallRate: 0.68, smallCap: 90, medRate: 0.45, medCap: 65, largeRate: 0.22, largeCap: 40 },
    opcoep: { label: 'OPCO EP', smallRate: 0.75, smallCap: 95, medRate: 0.38, medCap: 55, largeRate: 0.15, largeCap: 30 },
    akto: { label: 'AKTO', smallRate: 0.65, smallCap: 85, medRate: 0.40, medCap: 55, largeRate: 0.16, largeCap: 30 },
    afdas: { label: 'AFDAS', smallRate: 0.70, smallCap: 90, medRate: 0.40, medCap: 58, largeRate: 0.18, largeCap: 32 }
  };

  const FORMATS = {
    inter2: { label: 'Inter-entreprises 2 jours', hours: 14, unitPrice: 1950, isGroup: false },
    comex3: { label: 'Parcours Comex 3 jours', hours: 21, unitPrice: 2850, isGroup: false },
    intra2: { label: 'Intra sur-mesure 2 jours', hours: 14, groupPrice: 5400, isGroup: true }
  };

  const SIZE_INFO = {
    small: {
      label: 'Moins de 50 salariés',
      device: 'Plan de Développement PDC',
      hint: 'Éligible aux fonds mutualisés du Plan de Développement des Compétences (prise en charge majorée).'
    },
    medium: {
      label: '50 à 299 salariés',
      device: 'Co-financement OPCO / FNE',
      hint: 'Mobilisation des dispositifs thématiques de branche, FNE-Formation ou versements conventionnels.'
    },
    large: {
      label: '300 salariés et +',
      device: 'Plan interne & dispositifs ciblés',
      hint: 'Financement principal sur budget formation interne, complété selon accords de branche ou transitions.'
    }
  };

  const state = {
    filter: 'all',
    activeCourse: null,
    sim: {
      size: 'small',
      opco: 'atlas',
      format: 'inter2',
      participants: 3
    },
    lastSimSnapshot: null,
    lenis: null
  };

  const formatEur = (val) => `${Math.round(val).toLocaleString('fr-FR')} €`;

  // =========================================================================
  // 1. CATALOGUE EXPLORER & SLIDE-OVER RNQ V10 DRAWER
  // =========================================================================
  const catalogueList = document.getElementById('catalogue-list');
  const filterButtons = document.querySelectorAll('#catalogue-filters .filter-tab');
  const drawer = document.getElementById('rnq-drawer');
  const drawerBackdrop = document.getElementById('rnq-backdrop');
  const drawerCode = document.getElementById('drawer-code');
  const drawerBody = document.getElementById('drawer-body');
  const printSheet = document.getElementById('print-sheet');

  function renderCatalogue() {
    if (!catalogueList) return;
    const filtered = state.filter === 'all'
      ? COURSES
      : COURSES.filter((c) => c.category === state.filter);

    catalogueList.innerHTML = filtered.map((c) => `
      <article class="course-row" data-course-id="${c.id}">
        <div class="course-meta-col">
          <span class="course-ref">${c.id}</span>
          <span class="course-cat">${c.categoryLabel}</span>
        </div>
        <div class="course-main">
          <h3>${c.title}</h3>
          <p>${c.summary}</p>
        </div>
        <div class="course-logistics">
          <strong>${c.duration}</strong>
          <span>${c.cities}</span><br>
          <span>Prochaine : ${c.nextDate}</span>
        </div>
        <div class="course-price">
          ${formatEur(c.price)}
          <span>net / pers. (intra ${formatEur(c.intraPrice)})</span>
        </div>
        <div class="course-action">
          <button type="button" class="btn btn-outline btn-sm js-open-rnq" data-id="${c.id}">
            Consulter la fiche RNQ
          </button>
        </div>
      </article>
    `).join('');

    catalogueList.querySelectorAll('.js-open-rnq').forEach((btn) => {
      btn.addEventListener('click', () => openRnqDrawer(btn.dataset.id));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderCatalogue();
    });
  });

  function openRnqDrawer(courseId) {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course || !drawer) return;
    state.activeCourse = course;
    drawerCode.textContent = course.id;

    drawerBody.innerHTML = `
      <div class="drawer-header-block">
        <h2 id="drawer-title">${course.title}</h2>
        <p>${course.summary}</p>
      </div>

      <dl class="drawer-specs">
        <div class="drawer-spec-cell">
          <dt>Durée &amp; format</dt>
          <dd>${course.duration} · Présentiel (6 à 12 pairs)</dd>
        </div>
        <div class="drawer-spec-cell">
          <dt>Tarif net de taxe</dt>
          <dd>${formatEur(course.price)} / pers. · Intra ${formatEur(course.intraPrice)}</dd>
        </div>
        <div class="drawer-spec-cell">
          <dt>Villes &amp; prochaine session</dt>
          <dd>${course.cities} · ${course.nextDate}</dd>
        </div>
        <div class="drawer-spec-cell">
          <dt>Délai d’accès</dt>
          <dd>${course.accessDelay}</dd>
        </div>
      </dl>

      <div class="drawer-sec">
        <h3>Public visé &amp; prérequis</h3>
        <p><strong>Public :</strong> ${course.audience}</p>
        <p style="margin-top:8px;"><strong>Prérequis :</strong> ${course.prerequisites}</p>
      </div>

      <div class="drawer-sec">
        <h3>Objectifs pédagogiques mesurables</h3>
        <ul>
          ${course.objectives.map((o) => `<li>${o}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-sec">
        <h3>Programme détaillé</h3>
        <div class="drawer-days">
          ${course.days.map((d) => `
            <div class="drawer-day">
              <strong>${d.title}</strong>
              <p>${d.detail}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="drawer-sec">
        <h3>Méthodes mobilisées &amp; modalités d’évaluation</h3>
        <p><strong>Pédagogie :</strong> ${course.methods}</p>
        <p style="margin-top:8px;"><strong>Évaluation :</strong> ${course.evaluation}</p>
      </div>

      <div class="drawer-sec">
        <h3>Accessibilité PMR &amp; situation de handicap (Ind. 26)</h3>
        <p>${course.accessibility}</p>
      </div>

      <div class="drawer-sec">
        <h3>Indicateurs de résultats du module (Ind. 2)</h3>
        <p class="tabular">${course.indicators}</p>
      </div>
    `;

    drawerBackdrop.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (state.lenis) state.lenis.stop();
    const closeBtn = document.getElementById('btn-close-rnq');
    if (closeBtn) closeBtn.focus();
  }

  function closeRnqDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (state.lenis) state.lenis.start();
  }

  document.getElementById('btn-close-rnq')?.addEventListener('click', closeRnqDrawer);
  drawerBackdrop?.addEventListener('click', closeRnqDrawer);

  document.getElementById('btn-print-rnq')?.addEventListener('click', () => {
    const c = state.activeCourse;
    if (!c || !printSheet) return;
    printSheet.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #000;padding-bottom:8pt;margin-bottom:12pt;">
        <div>
          <strong>CAP DIRECTION FORMATION</strong> · Paris 8e &amp; Lyon 6e<br>
          <span style="font-size:8.5pt;">Certifié Qualiopi Actions de formation (N° FR-Q26-04192) · NDA 84 69 21408 69</span>
        </div>
        <div style="text-align:right;font-size:9pt;"><strong>Fiche Programme RNQ V10</strong><br>Réf. ${c.id}</div>
      </div>
      <h1>${c.title}</h1>
      <p>${c.summary}</p>
      <div class="p-meta">
        <div><strong>Durée :</strong> ${c.duration}</div>
        <div><strong>Tarif net (exo. TVA) :</strong> ${formatEur(c.price)} / pers. (Intra ${formatEur(c.intraPrice)})</div>
        <div><strong>Lieux &amp; session :</strong> ${c.cities} · ${c.nextDate}</div>
        <div><strong>Délai d’accès :</strong> ${c.accessDelay}</div>
      </div>
      <h2>Public visé et prérequis</h2>
      <p><strong>Public :</strong> ${c.audience}<br><strong>Prérequis :</strong> ${c.prerequisites}</p>
      <h2>Objectifs pédagogiques mesurables</h2>
      <ul>${c.objectives.map((o) => `<li>${o}</li>`).join('')}</ul>
      <h2>Programme séquencé</h2>
      ${c.days.map((d) => `<p><strong>${d.title}</strong> — ${d.detail}</p>`).join('')}
      <h2>Méthodes pédagogiques et évaluation</h2>
      <p>${c.methods} ${c.evaluation}</p>
      <h2>Accessibilité handicap et indicateurs</h2>
      <p>${c.accessibility}<br>${c.indicators}</p>
      <div class="p-foot">
        Cap Direction Formation SAS · SIRET 849 312 508 00024 · 19 cours Vitton, 69006 Lyon · 04 72 83 19 40 · conseil@cap-direction.fr<br>
        L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État. Document actualisé en décembre 2026.
      </div>
    `;
    window.print();
  });

  document.getElementById('btn-drawer-inquire')?.addEventListener('click', () => {
    const c = state.activeCourse;
    closeRnqDrawer();
    const progSelect = document.getElementById('f-program');
    const typeSelect = document.getElementById('f-type');
    if (progSelect && c) {
      const match = Array.from(progSelect.options).find((o) => o.value.startsWith(c.id));
      if (match) progSelect.value = match.value;
    }
    if (typeSelect) typeSelect.value = 'devis';
    document.getElementById('contact-demande')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-drawer-sim')?.addEventListener('click', () => {
    const c = state.activeCourse;
    closeRnqDrawer();
    if (c && c.formatKey) {
      setSimFormat(c.formatKey);
    }
    document.getElementById('simulateur')?.scrollIntoView({ behavior: 'smooth' });
  });

  // =========================================================================
  // 2. SIMULATEUR FINANCEMENT OPCO / PLAN DE DÉVELOPPEMENT
  // =========================================================================
  const simSizeBtns = document.querySelectorAll('#sim-size-group .seg-btn');
  const simFormatBtns = document.querySelectorAll('#sim-format-group .seg-btn');
  const simOpcoSelect = document.getElementById('sim-opco');
  const simRange = document.getElementById('sim-participants');
  const simParticipantsOut = document.getElementById('sim-participants-val');

  function setSimFormat(formatKey) {
    state.sim.format = formatKey;
    simFormatBtns.forEach((b) => {
      const active = b.dataset.format === formatKey;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-checked', String(active));
    });
    updateSimulator();
  }

  function updateSimulator() {
    const { size, opco, format, participants } = state.sim;
    const profile = OPCO_PROFILES[opco];
    const fmt = FORMATS[format];
    const sizeMeta = SIZE_INFO[size];

    const totalHours = fmt.hours * participants;
    const totalCost = fmt.isGroup ? fmt.groupPrice : fmt.unitPrice * participants;
    const perPerson = totalCost / participants;

    let rate = profile.smallRate;
    let hourlyCap = profile.smallCap;
    if (size === 'medium') {
      rate = profile.medRate;
      hourlyCap = profile.medCap;
    } else if (size === 'large') {
      rate = profile.largeRate;
      hourlyCap = profile.largeCap;
    }

    const capLimit = totalHours * hourlyCap;
    const rawOpco = Math.min(totalCost * rate, capLimit);
    const opcoAmount = Math.round(rawOpco);
    const companyAmount = Math.max(0, Math.round(totalCost - opcoAmount));

    const opcoPct = totalCost > 0 ? Math.round((opcoAmount / totalCost) * 100) : 0;
    const companyPct = 100 - opcoPct;

    state.lastSimSnapshot = {
      sizeLabel: sizeMeta.label,
      device: sizeMeta.device,
      opcoLabel: profile.label,
      formatLabel: fmt.label,
      participants,
      totalHours,
      totalCost,
      perPerson,
      opcoAmount,
      companyAmount,
      opcoPct,
      companyPct,
      hourlyCap
    };

    if (simParticipantsOut) {
      simParticipantsOut.textContent = `${participants} participant${participants > 1 ? 's' : ''}`;
    }
    const hintEl = document.getElementById('sim-size-hint');
    if (hintEl) hintEl.textContent = sizeMeta.hint;

    const tagEl = document.getElementById('sim-device-tag');
    if (tagEl) tagEl.textContent = `${profile.label} · ${sizeMeta.device}`;

    const totalEl = document.getElementById('sim-total-cost');
    if (totalEl) totalEl.textContent = formatEur(totalCost);

    const perEl = document.getElementById('sim-per-person');
    if (perEl) {
      perEl.textContent = `Soit ${formatEur(perPerson)} net par participant · ${totalHours} h cumulées`;
    }

    const opcoPctEl = document.getElementById('sim-opco-pct');
    const compPctEl = document.getElementById('sim-company-pct');
    const barOpco = document.getElementById('sim-bar-opco');
    const barCompany = document.getElementById('sim-bar-company');

    if (opcoPctEl) opcoPctEl.textContent = `${opcoPct} %`;
    if (compPctEl) compPctEl.textContent = `${companyPct} %`;
    if (barOpco) barOpco.style.width = `${opcoPct}%`;
    if (barCompany) barCompany.style.width = `${companyPct}%`;

    const opcoEurEl = document.getElementById('sim-opco-eur');
    const compEurEl = document.getElementById('sim-company-eur');
    const capEl = document.getElementById('sim-hourly-cap');

    if (opcoEurEl) opcoEurEl.textContent = formatEur(opcoAmount);
    if (compEurEl) compEurEl.textContent = formatEur(companyAmount);
    if (capEl) capEl.textContent = `${hourlyCap} € / h / stagiaire`;
  }

  simSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sim.size = btn.dataset.size;
      simSizeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateSimulator();
    });
  });

  simFormatBtns.forEach((btn) => {
    btn.addEventListener('click', () => setSimFormat(btn.dataset.format));
  });

  simOpcoSelect?.addEventListener('change', (e) => {
    state.sim.opco = e.target.value;
    updateSimulator();
  });

  simRange?.addEventListener('input', (e) => {
    state.sim.participants = Number(e.target.value);
    updateSimulator();
  });

  document.getElementById('btn-sim-inquire')?.addEventListener('click', () => {
    const s = state.lastSimSnapshot;
    const msg = document.getElementById('f-message');
    const typeSelect = document.getElementById('f-type');
    if (typeSelect) typeSelect.value = state.sim.format === 'intra2' ? 'intra' : 'devis';
    if (msg && s) {
      msg.value = `Simulation OPCO (${s.opcoLabel}, ${s.sizeLabel}) — ${s.formatLabel} pour ${s.participants} participant(s). Coût global estimé : ${formatEur(s.totalCost)} (OPCO ${s.opcoPct} % / reste à charge ${formatEur(s.companyAmount)}). Merci de me transmettre la convention et le devis officiel.`;
    }
    document.getElementById('contact-demande')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-sim-print')?.addEventListener('click', () => {
    const s = state.lastSimSnapshot;
    if (!s || !printSheet) return;
    printSheet.innerHTML = `
      <div style="border-bottom:2px solid #000;padding-bottom:8pt;margin-bottom:14pt;">
        <strong>CAP DIRECTION FORMATION</strong> — Simulation de financement OPCO<br>
        <span style="font-size:8.5pt;">Certifié Qualiopi Actions de formation (N° FR-Q26-04192) · NDA 84 69 21408 69</span>
      </div>
      <h1>Estimation budgétaire &amp; financement ${s.opcoLabel}</h1>
      <div class="p-meta">
        <div><strong>Effectif entreprise :</strong> ${s.sizeLabel}</div>
        <div><strong>Dispositif mobilisé :</strong> ${s.device}</div>
        <div><strong>Format retenu :</strong> ${s.formatLabel}</div>
        <div><strong>Effectif à former :</strong> ${s.participants} participant(s) (${s.totalHours} h cumulées)</div>
      </div>
      <h2>Synthèse financière (exonérée de TVA — art. 261-4-4° CGI)</h2>
      <p><strong>Coût pédagogique total :</strong> ${formatEur(s.totalCost)} (${formatEur(s.perPerson)} / participant)</p>
      <p><strong>Prise en charge ${s.opcoLabel} estimée (${s.opcoPct} %) :</strong> ${formatEur(s.opcoAmount)} (plafond horaire retenu : ${s.hourlyCap} € / h)</p>
      <p><strong>Reste à charge net entreprise (${s.companyPct} %) :</strong> ${formatEur(s.companyAmount)}</p>
      <div class="p-foot">
        Simulation non contractuelle basée sur les barèmes indicatifs OPCO 2026–2027. Contact financement : conseil@cap-direction.fr · 04 72 83 19 40.
      </div>
    `;
    window.print();
  });

  // =========================================================================
  // 3. CERTIFICAT MODAL & GOVERNANCE / COMPLAINT FORM
  // =========================================================================
  const certModal = document.getElementById('cert-modal');
  function openCertModal() {
    if (!certModal) return;
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (state.lenis) state.lenis.stop();
  }
  function closeCertModal() {
    if (!certModal) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (state.lenis) state.lenis.start();
  }

  document.getElementById('btn-open-cert')?.addEventListener('click', openCertModal);
  document.getElementById('btn-close-cert')?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });
  document.getElementById('btn-print-cert')?.addEventListener('click', () => {
    if (!printSheet) return;
    printSheet.innerHTML = `
      <h1>Certificat Qualiopi — N° FR-Q26-04192</h1>
      <p><strong>Organisme certificateur :</strong> Bureau Veritas Certification France</p>
      <p><strong>Titulaire :</strong> Cap Direction Formation SAS — SIREN 849 312 508 — NDA 84 69 21408 69</p>
      <p><strong>Catégorie d’action certifiée :</strong> Actions de formation (L.6313-1 - 1°)</p>
      <p><strong>Validité :</strong> du 15 octobre 2025 au 14 octobre 2028 (audit de surveillance novembre 2026 : 0 écart).</p>
      <div class="p-foot">L’enregistrement de la déclaration d’activité ne vaut pas agrément de l’État.</div>
    `;
    window.print();
  });

  const govForm = document.getElementById('governance-form');
  const formFeedback = document.getElementById('form-feedback');
  govForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const company = document.getElementById('f-company').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const message = document.getElementById('f-message').value.trim();
    const type = document.getElementById('f-type').value;

    if (!name || !company || !email || !email.includes('@') || !message) {
      formFeedback.hidden = false;
      formFeedback.classList.add('is-error');
      formFeedback.textContent = 'Merci de renseigner votre nom, entreprise, courriel professionnel et l’objet détaillé de votre démarche.';
      return;
    }

    const prefix = type === 'reclamation' ? 'REC' : type === 'handicap' ? 'PSH' : 'DEM';
    const ref = `${prefix}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    formFeedback.hidden = false;
    formFeedback.classList.remove('is-error');

    if (type === 'reclamation') {
      formFeedback.textContent = `Réclamation enregistrée au registre qualité sous la référence ${ref}. Un accusé de réception formel vous est adressé sous 48 h ouvrées et une réponse écrite motivée sous 10 jours ouvrés.`;
    } else if (type === 'handicap') {
      formFeedback.textContent = `Dossier transmis à Claire Delacroix, Référente Handicap (réf. ${ref}). Elle vous contactera sous 48 h ouvrées pour étudier les aménagements adaptés.`;
    } else {
      formFeedback.textContent = `Demande enregistrée sous la référence ${ref}. Votre conseiller Cap Direction vous transmet le programme détaillé et le devis OPCO sous 24 h ouvrées.`;
    }
    govForm.reset();
  });

  // =========================================================================
  // 4. MOBILE MENU & KEYBOARD ESC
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
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('is-open')) closeRnqDrawer();
      if (certModal && !certModal.hidden) closeCertModal();
      if (mobileDrawer?.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  // =========================================================================
  // 5. LENIS + GSAP SCROLLTRIGGER (ZERO OPACITY-0 TRAPS, STATIC AUDITED KPIS)
  // =========================================================================
  function initMotion() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (window.Lenis) {
      state.lenis = new window.Lenis({
        duration: 1.05,
        smoothWheel: true
      });
      if (window.gsap && window.ScrollTrigger) {
        state.lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          state.lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          state.lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      // Subtle architectural vertical lift (elements stay fully opaque, never trapped at opacity 0)
      gsap.utils.toArray('.hero-frame, .method-media, .gov-block').forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        });
      });
    }
  }

  // =========================================================================
  // 6. FLOATING ?from=hub BACK LINK
  // =========================================================================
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

  // Init
  renderCatalogue();
  updateSimulator();
  initHubBackLink();
  window.addEventListener('load', initMotion);
})();
