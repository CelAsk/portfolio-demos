'use strict';

(function () {
  const COURSES = [
    {
      id: 'po-sst-01',
      ref: 'PO-SST-01',
      category: 'SST & MAC SST',
      norm: 'INRS · Certificat SST',
      title: 'Sauveteur Secouriste du Travail (SST — Formation Initiale)',
      shortDesc:
        'Intervenir efficacement face à une situation d\'accident du travail et contribuer à la prévention des risques professionnels dans l\'entreprise.',
      hours: 14,
      durationLabel: '14 h (2 jours)',
      interPrice: 260,
      intraPrice: 1390,
      siteTravelFee: 140,
      maxGroup: 10,
      passRate: '99,1 %',
      recycling: 'MAC SST obligatoire tous les 24 mois (7 h).',
      updatedAt: '18/12/2026',
      accessDelay: '7 jours ouvrés en inter-entreprises ; 2 à 3 semaines en intra-entreprise.',
      audience: 'Tout salarié souhaitant acquérir les compétences de Sauveteur Secouriste du Travail (art. R.4224-15 du Code du travail).',
      prerequisites: 'Aucun prérequis. Maîtrise orale du français recommandée pour les mises en situation d\'alerte.',
      objectives: [
        'Situer son rôle de SST dans l\'organisation de la prévention et des secours de l\'entreprise.',
        'Protéger une zone d\'accident, examiner la victime, faire alerter les secours et secourir de manière adaptée.',
        'Repérer les situations dangereuses dans son environnement de travail et relayer les informations prévention.'
      ],
      program: [
        'Module 1 : Cadre juridique du SST et prévention des risques professionnels.',
        'Module 2 : Protéger, examiner, faire alerter — conduite à tenir face aux urgences vitales.',
        'Module 3 : Secourir — saignement abondant, étouffement, malaise, brûlures, plaies, arrêt cardiaque (RCP + DAE).',
        'Module 4 : Épreuves certificatives INRS (2 épreuves pratiques individuelles évaluées sur grille officielle).'
      ],
      methods:
        'Formateur certifié INRS. Mannequins adulte/enfant/nourrisson connectés, défibrillateurs de formation (DAE), kits de maquillage de plaies, plan d\'intervention SST remis à chaque stagiaire.',
      evaluation:
        'Évaluation certificative continue et 2 épreuves pratiques finales conformes à la grille INRS. Délivrance du certificat national SST valable 24 mois et de l\'attestation de réalisation.',
      sessions: [
        { date: '14-15 janv. 2027', seats: 4 },
        { date: '28-29 janv. 2027', seats: 7 }
      ]
    },
    {
      id: 'po-sst-02',
      ref: 'PO-SST-02',
      category: 'SST & MAC SST',
      norm: 'INRS · Recyclage 24 mois',
      title: 'Maintien et Actualisation des Compétences SST (MAC SST)',
      shortDesc:
        'Renouveler la validité du certificat SST pour 24 mois, actualiser les gestes d\'urgence et renforcer la démarche de prévention interne.',
      hours: 7,
      durationLabel: '7 h (1 jour)',
      interPrice: 165,
      intraPrice: 950,
      siteTravelFee: 110,
      maxGroup: 10,
      passRate: '99,4 %',
      recycling: 'À renouveler tous les 24 mois avant échéance du certificat.',
      updatedAt: '18/12/2026',
      accessDelay: '7 jours ouvrés en inter-entreprises ; 2 semaines en intra-entreprise.',
      audience: 'Salariés titulaires du certificat SST (ou certificat expiré souhaitant une remise à niveau réglementaire).',
      prerequisites: 'Être titulaire du certificat SST délivré par un organisme habilité par le réseau Assurance Maladie / INRS.',
      objectives: [
        'Maintenir ses compétences de secouriste à un niveau au moins équivalent à la formation initiale.',
        'Intégrer les dernières évolutions réglementaires et techniques des gestes de secours INRS.',
        'Analyser les retours d\'expérience terrain pour améliorer la prévention des risques dans l\'entreprise.'
      ],
      program: [
        'Retour d\'expérience sur les actions de secours et de prévention menées depuis la dernière certification.',
        'Actualisation des gestes d\'urgence (RCP, DAE, hémorragies, obstructions, traumatismes).',
        'Mises en situation d\'accident simulé et épreuves certificatives MAC SST INRS.'
      ],
      methods:
        'Ateliers 100 % opérationnels sur mannequins connectés avec feedback compression/ventilation, scénarios adaptés au secteur de l\'entreprise (atelier, chantier, entrepôt, bureaux).',
      evaluation:
        'Épreuves certificatives INRS (2 mises en situation évaluées). Renouvellement du certificat national SST pour 24 mois.',
      sessions: [
        { date: '21 janv. 2027', seats: 3 },
        { date: '4 févr. 2027', seats: 6 }
      ]
    },
    {
      id: 'po-elec-01',
      ref: 'PO-ELEC-01',
      category: 'Habilitation Électrique B0-BR-BC',
      norm: 'NF C 18-510 · Basse Tension',
      title: 'Habilitation Électrique Non-Électricien — B0 / H0 / H0V & BS / BE Manœuvre',
      shortDesc:
        'Sécuriser les interventions élémentaires en basse tension (remplacement d\'appareillage, réarmement, manœuvres) et travaux non électriques en zone à risque.',
      hours: 14,
      durationLabel: '14 h (2 jours)',
      interPrice: 340,
      intraPrice: 1580,
      siteTravelFee: 160,
      maxGroup: 10,
      passRate: '98,2 %',
      recycling: 'Recyclage recommandé tous les 3 ans (norme NF C 18-510).',
      updatedAt: '18/12/2026',
      accessDelay: '7 jours ouvrés en inter-entreprises ; 3 semaines en intra-entreprise.',
      audience: 'Agents de maintenance polyvalents, techniciens de chantier, gardiens, personnels intervenant à proximité d\'installations électriques.',
      prerequisites: 'Aucun prérequis électrique pour B0/H0/H0V. Notions élémentaires en électricité recommandées pour BS / BE Manœuvre.',
      objectives: [
        'Identifier les risques électriques, les zones d\'environnement et les limites d\'intervention des indices B0, H0, H0V, BS et BE Manœuvre.',
        'Appliquer la mise hors tension, vérifier l\'absence de tension (VAT) et poser une condamnation simple.',
        'Utiliser correctement les équipements de protection individuelle (EPI) et collective (EPC) adaptés.',
        'Réagir de manière sécurisée en cas d\'accident ou d\'incendie d\'origine électrique.'
      ],
      program: [
        'Jour 1 : Grandeurs électriques, effets du courant, domaines de tension, zones d\'environnement, rôles et limites d\'habilitation.',
        'Jour 2 : Procédure d\'intervention BS (mise hors tension, VAT, remplacement à l\'identique), manœuvres BE, travaux pratiques sur platines normées et épreuves finales.'
      ],
      methods:
        'Plateau électrique pédagogique de Saint-Herblain (armoires BT normées, vérificateurs d\'absence de tension, gants isolants, écrans faciaux) ou valise pédagogique mobile en intra.',
      evaluation:
        'Épreuve théorique (QCM normé NF C 18-510) + épreuve pratique sur armoire électrique. Remise à l\'employeur de l\'avis après formation et du projet de titre d\'habilitation.',
      sessions: [
        { date: '19-20 janv. 2027', seats: 5 },
        { date: '9-10 févr. 2027', seats: 8 }
      ]
    },
    {
      id: 'po-elec-02',
      ref: 'PO-ELEC-02',
      category: 'Habilitation Électrique B0-BR-BC',
      norm: 'NF C 18-510 · Électriciens',
      title: 'Habilitation Électrique Électriciens — B1V / B2V / BR / BC',
      shortDesc:
        'Exécuter des travaux au voisinage, réaliser des dépannages basse tension et assurer les consignations électriques en conformité stricte NF C 18-510.',
      hours: 21,
      durationLabel: '21 h (3 jours)',
      interPrice: 495,
      intraPrice: 2150,
      siteTravelFee: 190,
      maxGroup: 8,
      passRate: '97,8 %',
      recycling: 'Recyclage recommandé tous les 3 ans (10,5 h).',
      updatedAt: '18/12/2026',
      accessDelay: '10 jours ouvrés en inter-entreprises ; 3 semaines en intra-entreprise.',
      audience: 'Électriciens industriels, techniciens de maintenance, chargés de travaux (B2V), d\'intervention générale (BR) et de consignation (BC).',
      prerequisites: 'Compétences techniques attestées en électricité basse tension (diplôme ou expérience professionnelle en électrotechnique/maintenance).',
      objectives: [
        'Maîtriser les prescriptions de sécurité de la norme NF C 18-510 pour les opérations B1V, B2V, BR et BC.',
        'Réaliser une consignation complète en 1 ou 2 étapes et rédiger l\'attestation de consignation.',
        'Conduire des interventions de dépannage, mesurage et essais en sécurité avec EPI conformes.',
        'Encadrer les exécutants et baliser les zones de travail au voisinage de pièces nues sous tension.'
      ],
      program: [
        'Jour 1 : Risques électriques, régimes de neutre, zones d\'environnement, rôles B1V / B2V / BR / BC.',
        'Jour 2 : Consignation et déconsignation (BC), dépannage et connexion sous tension limitée (BR), documents réglementaires.',
        'Jour 3 : Mises en situation complètes sur cellules et armoires industrielles BT, QCM théorique et évaluation pratique individuelle.'
      ],
      methods:
        'Effectif limité à 8 stagiaires. Armoires électriques industrielles BT, multimètres CAT IV, VAT, tapis et nappes isolantes, cadenas de consignation.',
      evaluation:
        'Contrôle des connaissances théoriques + évaluation pratique individuelle sur armoire BT selon critères NF C 18-510. Avis après formation et titre pré-rempli transmis à l\'employeur.',
      sessions: [
        { date: '25-27 janv. 2027', seats: 2 },
        { date: '15-17 févr. 2027', seats: 6 }
      ]
    },
    {
      id: 'po-inc-01',
      ref: 'PO-INC-01',
      category: 'Incendie EPI',
      norm: 'Code du travail R.4227-28 · APSAD R6',
      title: 'Équipier de Première Intervention (EPI) & Manipulation Extincteurs',
      shortDesc:
        'Donner l\'alerte, attaquer un début d\'incendie sur feu réel avec l\'extincteur adapté et accompagner l\'évacuation des locaux en sécurité.',
      hours: 3.5,
      durationLabel: '3,5 h (0,5 jour)',
      interPrice: 130,
      intraPrice: 780,
      siteTravelFee: 120,
      maxGroup: 12,
      passRate: '99,8 %',
      recycling: 'Exercice et recyclage conseillés tous les 12 mois (art. R.4227-39).',
      updatedAt: '18/12/2026',
      accessDelay: '7 jours ouvrés en inter ; 10 jours ouvrés en intra avec unité mobile feu écologique.',
      audience: 'Tout salarié désigné Équipier de Première Intervention ou personnel souhaitant maîtriser les moyens de première extinction.',
      prerequisites: 'Aucun prérequis. Tenue de travail couvrante et chaussures fermées demandées pour la pratique feu réel.',
      objectives: [
        'Comprendre le mécanisme de naissance et propagation d\'un feu (classes de feux A, B, C, F).',
        'Choisir et manipuler efficacement les extincteurs (eau pulvérisée, CO2, poudre) et RIA.',
        'Appliquer les consignes d\'alarme, de mise en sécurité et d\'évacuation de son établissement.'
      ],
      program: [
        'Partie théorique (1 h 30) : triangle du feu, agents extincteurs, consignes internes et conduite d\'évacuation.',
        'Partie pratique (2 h 00) : extinction individuelle sur bac à flammes écologique gaz (feux secs, liquides, armoire électrique simulée) et visite des moyens de secours.'
      ],
      methods:
        'Formateur issu des services de secours. Générateur de flammes écologique au gaz propane (zéro résidu), extincteurs de formation eau + additif et CO2.',
      evaluation:
        'Évaluation pratique individuelle de la manipulation des extincteurs et du respect des distances de sécurité. Attestation de formation pour registre de sécurité incendie.',
      sessions: [
        { date: '18 janv. 2027 (matin)', seats: 6 },
        { date: '2 févr. 2027 (matin)', seats: 9 }
      ]
    },
    {
      id: 'po-haut-01',
      ref: 'PO-HAUT-01',
      category: 'Travail en hauteur',
      norm: 'CNAM R457 · Port du Harnais',
      title: 'Travail en Hauteur, Port du Harnais Antichute & Échafaudages Roulants (R457)',
      shortDesc:
        'Vérifier et porter son EPI antichute, choisir ses points d\'ancrage, calculer le tirant d\'air et monter/utiliser un échafaudage roulant en sécurité.',
      hours: 7,
      durationLabel: '7 h (1 jour)',
      interPrice: 245,
      intraPrice: 1290,
      siteTravelFee: 165,
      maxGroup: 8,
      passRate: '98,4 %',
      recycling: 'Actualisation recommandée tous les 3 ans.',
      updatedAt: '18/12/2026',
      accessDelay: '7 jours ouvrés en inter ; 2 à 3 semaines en intra-entreprise.',
      audience: 'Techniciens de maintenance industrielle, monteurs, couvreurs, opérateurs logistiques et BTP exposés au risque de chute de hauteur.',
      prerequisites: 'Aptitude médicale au travail en hauteur (absence de contre-indication au port du harnais). Chaussures de sécurité obligatoires.',
      objectives: [
        'Identifier les risques de chute de hauteur et privilégier les protections collectives.',
        'Contrôler avant utilisation, ajuster et porter un harnais antichute, longes et absorbeurs d\'énergie.',
        'Calculer le tirant d\'air et sécuriser ses déplacements sur lignes de vie ou points d\'ancrage EN 795.',
        'Monter, vérifier et utiliser un échafaudage roulant conformément à la recommandation CNAM R457.'
      ],
      program: [
        'Matin : Réglementation travail en hauteur, facteurs de chute, calcul du tirant d\'air, vérification des EPI (VGP), notices échafaudages R457.',
        'Après-midi : Port du harnais, déplacement sur structure sécurisée, ancrages temporaires, montage et réception d\'un échafaudage roulant sur notre tour pédagogique.'
      ],
      methods:
        'Tour pédagogique intérieure 6 m à Saint-Herblain avec ligne de vie verticale/horizontale, échafaudage roulant normé, lots de harnais EN 361 et antichutes à rappel automatique.',
      evaluation:
        'QCM de connaissances réglementaires + évaluation pratique individuelle (contrôle EPI, réglage harnais, parcours sécurisé, vérification échafaudage). Attestation de compétences.',
      sessions: [
        { date: '22 janv. 2027', seats: 3 },
        { date: '11 févr. 2027', seats: 5 }
      ]
    }
  ];

  // Barèmes horaires indicatifs OPCO 2026 (€ HT / heure / stagiaire)
  const OPCO_RATES = {
    opco2i: { label: 'OPCO 2i (Industrie)', pme: 28, eti: 16 },
    constructys: { label: 'Constructys (BTP)', pme: 32, eti: 18 },
    akto: { label: 'AKTO (Services & Logistique)', pme: 25, eti: 14 },
    atlas: { label: 'Atlas (Ingénierie)', pme: 24, eti: 12 },
    ocapiat: { label: 'OCAPIAT (Agroalimentaire)', pme: 29, eti: 15 },
    mobilites: { label: 'OPCO Mobilités', pme: 27, eti: 15 },
    none: { label: 'Autofinancement entreprise', pme: 0, eti: 0 }
  };

  let activeCategory = 'all';
  let lastFocused = null;
  let lastSimulationSummary = '';

  const coursesGrid = document.getElementById('courses-grid');
  const sessionsTbody = document.getElementById('sessions-tbody');
  const categoryButtons = document.querySelectorAll('#category-filters .cat-btn');

  // Estimateur DOM
  const simCourse = document.getElementById('sim-course');
  const simTrainees = document.getElementById('sim-trainees');
  const simTraineesVal = document.getElementById('sim-trainees-val');
  const simGroupNote = document.getElementById('sim-group-note');
  const btnMinus = document.getElementById('btn-minus');
  const btnPlus = document.getElementById('btn-plus');
  const simLocationRadios = document.querySelectorAll('input[name="simLocation"]');
  const simOpco = document.getElementById('sim-opco');
  const simSize = document.getElementById('sim-size');

  const resCourseTitle = document.getElementById('res-course-title');
  const resMeta = document.getElementById('res-meta');
  const resTotalCost = document.getElementById('res-total-cost');
  const resUnitCost = document.getElementById('res-unit-cost');
  const resOpcoLabel = document.getElementById('res-opco-label');
  const resOpcoAmount = document.getElementById('res-opco-amount');
  const resNetCost = document.getElementById('res-net-cost');
  const resBarOpco = document.getElementById('res-bar-opco');
  const resCoveragePct = document.getElementById('res-coverage-pct');
  const resModeTag = document.getElementById('res-mode-tag');

  // Modale DOM
  const programModal = document.getElementById('program-modal');
  const modalSheetBody = document.getElementById('modal-sheet-body');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const btnPrintModal = document.getElementById('btn-print-modal');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatEuro(amount) {
    return `${Math.round(amount).toLocaleString('fr-FR')} € HT`;
  }

  function getFilteredCourses() {
    if (activeCategory === 'all') return COURSES;
    return COURSES.filter((c) => c.category === activeCategory);
  }

  function renderCourses() {
    if (!coursesGrid) return;
    const list = getFilteredCourses();

    coursesGrid.innerHTML = list
      .map((course) => {
        const nextSess = course.sessions[0];
        return `
        <article class="course-card">
          <div>
            <div class="course-card__head">
              <span class="norm-tag">${escapeHtml(course.norm)}</span>
              <span class="ref-code">${escapeHtml(course.ref)} · MAJ ${escapeHtml(course.updatedAt)}</span>
            </div>
            <h3>${escapeHtml(course.title)}</h3>
            <p class="course-card__desc">${escapeHtml(course.shortDesc)}</p>

            <dl class="course-specs">
              <div>
                <dt>Durée</dt>
                <dd>${escapeHtml(course.durationLabel)}</dd>
              </div>
              <div>
                <dt>Inter / pers.</dt>
                <dd>${formatEuro(course.interPrice)}</dd>
              </div>
              <div>
                <dt>Réussite 2026</dt>
                <dd>${escapeHtml(course.passRate)}</dd>
              </div>
            </dl>

            <div class="next-session-strip">
              <span>Prochaine inter Nantes : <strong>${escapeHtml(nextSess.date)}</strong></span>
              <strong>${nextSess.seats} places restantes</strong>
            </div>
          </div>

          <div class="course-card__actions">
            <button type="button" class="btn btn--primary btn--sm" data-open-sheet="${escapeHtml(course.id)}">
              Fiche Qualiopi (Ind. 1)
            </button>
            <button type="button" class="btn btn--outline btn--sm" data-estimate-course="${escapeHtml(course.id)}">
              Estimer OPCO / Intra
            </button>
          </div>
        </article>
      `;
      })
      .join('');

    coursesGrid.querySelectorAll('[data-open-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const course = COURSES.find((c) => c.id === btn.dataset.openSheet);
        if (course) openModal(course, btn);
      });
    });

    coursesGrid.querySelectorAll('[data-estimate-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (simCourse) {
          simCourse.value = btn.dataset.estimateCourse;
          updateEstimator();
        }
        const simSection = document.getElementById('simulateur-opco');
        if (simSection) simSection.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderSessionsTable() {
    if (!sessionsTbody) return;
    const list = getFilteredCourses();
    const rows = [];

    list.forEach((course) => {
      course.sessions.forEach((sess) => {
        const pillClass = sess.seats <= 3 ? 'seats-pill seats-pill--low' : 'seats-pill seats-pill--ok';
        rows.push(`
          <tr>
            <td><strong>${escapeHtml(sess.date)}</strong></td>
            <td>${escapeHtml(course.title)}</td>
            <td>${escapeHtml(course.norm)}</td>
            <td>${escapeHtml(course.durationLabel)}</td>
            <td>${formatEuro(course.interPrice)}</td>
            <td><span class="${pillClass}">${sess.seats} places</span></td>
            <td>
              <button type="button" class="btn btn--outline btn--sm" data-reserve-course="${escapeHtml(course.id)}">
                Pré-inscrire
              </button>
            </td>
          </tr>
        `);
      });
    });

    sessionsTbody.innerHTML = rows.join('');

    sessionsTbody.querySelectorAll('[data-reserve-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (simCourse && simTrainees) {
          simCourse.value = btn.dataset.reserveCourse;
          simTrainees.value = '1';
          const centreRadio = document.querySelector('input[name="simLocation"][value="centre"]');
          if (centreRadio) centreRadio.checked = true;
          updateEstimator();
        }
        const simSection = document.getElementById('simulateur-opco');
        if (simSection) simSection.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      categoryButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCourses();
      renderSessionsTable();
    });
  });

  // Estimateur OPCO & Devis Intra
  function populateEstimatorSelect() {
    if (!simCourse) return;
    COURSES.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.title} (${c.durationLabel})`;
      simCourse.appendChild(opt);
    });
  }

  function updateEstimator() {
    if (!simCourse || !simTrainees) return;
    const course = COURSES.find((c) => c.id === simCourse.value) || COURSES[0];
    const trainees = Math.max(1, Math.min(12, parseInt(simTrainees.value, 10) || 1));
    const location = document.querySelector('input[name="simLocation"]:checked')?.value || 'centre';
    const opcoKey = simOpco ? simOpco.value : 'opco2i';
    const sizeKey = simSize ? simSize.value : 'pme';

    simTraineesVal.textContent = trainees > 1 ? `${trainees} salariés` : '1 salarié';

    // Calcul du nombre de groupes réglementaires
    const groupsNeeded = Math.ceil(trainees / course.maxGroup);
    let totalCost = 0;
    let modeLabel = '';

    if (location === 'site') {
      totalCost = groupsNeeded * (course.intraPrice + course.siteTravelFee);
      modeLabel =
        groupsNeeded > 1
          ? `Intra sur site (${groupsNeeded} groupes · déplacement matériel inclus)`
          : 'Intra sur votre site (déplacement & matériel inclus)';
    } else {
      const interTotal = trainees * course.interPrice;
      const intraCentreTotal = groupsNeeded * course.intraPrice;
      if (trainees >= 4 && intraCentreTotal < interTotal) {
        totalCost = intraCentreTotal;
        modeLabel =
          groupsNeeded > 1
            ? `Intra au centre Nantes (${groupsNeeded} groupes dédiés)`
            : 'Forfait groupe dédié — Centre Prev\'Ouest Nantes';
      } else {
        totalCost = interTotal;
        modeLabel = 'Inscription Inter-entreprises — Centre Nantes';
      }
    }

    if (simGroupNote) {
      if (groupsNeeded > 1) {
        simGroupNote.classList.add('is-warn');
        simGroupNote.textContent = `Plafond réglementaire ${course.norm} : ${course.maxGroup} stagiaires max/session. Le chiffrage intègre automatiquement ${groupsNeeded} groupes pour garantir la conformité.`;
      } else {
        simGroupNote.classList.remove('is-warn');
        simGroupNote.textContent = `Effectif conforme au plafond réglementaire (${course.maxGroup} stagiaires max par groupe).`;
      }
    }

    const opcoInfo = OPCO_RATES[opcoKey] || OPCO_RATES.none;
    const hourlyRate = opcoInfo[sizeKey] || 0;
    const maxOpcoEligible = trainees * course.hours * hourlyRate;
    const opcoCoverage = Math.min(totalCost, Math.round(maxOpcoEligible));
    const netCost = Math.max(0, totalCost - opcoCoverage);
    const coveragePct = totalCost > 0 ? Math.round((opcoCoverage / totalCost) * 100) : 0;
    const unitCost = totalCost / trainees;

    resCourseTitle.textContent = course.title;
    resMeta.textContent = `${trainees} ${trainees > 1 ? 'salariés' : 'salarié'} · ${course.durationLabel} · ${location === 'site' ? 'Sur votre site' : 'Centre Nantes'}`;
    resTotalCost.textContent = formatEuro(totalCost);
    resUnitCost.textContent = `${Math.round(unitCost).toLocaleString('fr-FR')} € HT`;
    resOpcoLabel.textContent =
      opcoKey === 'none'
        ? 'Prise en charge OPCO'
        : `Prise en charge estimée — ${opcoInfo.label}`;
    resOpcoAmount.textContent = opcoCoverage > 0 ? `- ${formatEuro(opcoCoverage)}` : '0 € HT';
    resNetCost.textContent = formatEuro(netCost);
    resBarOpco.style.width = `${coveragePct}%`;
    resCoveragePct.textContent = `Prise en charge estimée : ${coveragePct} %`;
    resModeTag.textContent = modeLabel;

    lastSimulationSummary = `${course.ref} (${trainees} pers., ${location === 'site' ? 'sur site' : 'centre Nantes'}, ${opcoInfo.label}) — Total ${formatEuro(totalCost)}, OPCO estimé ${formatEuro(opcoCoverage)}, reste à charge ${formatEuro(netCost)}`;
  }

  if (simCourse) simCourse.addEventListener('change', updateEstimator);
  if (simTrainees) simTrainees.addEventListener('input', updateEstimator);
  if (simOpco) simOpco.addEventListener('change', updateEstimator);
  if (simSize) simSize.addEventListener('change', updateEstimator);
  simLocationRadios.forEach((r) => r.addEventListener('change', updateEstimator));

  if (btnMinus && simTrainees) {
    btnMinus.addEventListener('click', () => {
      simTrainees.value = String(Math.max(1, parseInt(simTrainees.value, 10) - 1));
      updateEstimator();
    });
  }

  if (btnPlus && simTrainees) {
    btnPlus.addEventListener('click', () => {
      simTrainees.value = String(Math.min(12, parseInt(simTrainees.value, 10) + 1));
      updateEstimator();
    });
  }

  // Formulaire de demande de devis pré-rempli (Ind. 4)
  const quoteForm = document.getElementById('quote-form');
  const quoteFeedback = document.getElementById('quote-feedback');

  if (quoteForm && quoteFeedback) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = quoteForm.company.value.trim();
      const contact = quoteForm.contact.value.trim();
      const email = quoteForm.email.value.trim();

      if (!company || !contact || !email || !email.includes('@')) {
        quoteFeedback.className = 'feedback-msg feedback-msg--err';
        quoteFeedback.textContent = 'Merci de renseigner votre entreprise, votre nom et une adresse email professionnelle valide.';
        quoteFeedback.hidden = false;
        return;
      }

      const refId = `DEV-PO-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const pshNote = quoteForm.psh.checked
        ? ' Alerte confidentielle transmise à notre référent handicap Marc-Antoine Le Goff.'
        : '';

      quoteFeedback.className = 'feedback-msg feedback-msg--ok';
      quoteFeedback.innerHTML = `
        <strong>Dossier devis enregistré : ${escapeHtml(refId)}</strong><br>
        ${escapeHtml(contact)} (${escapeHtml(company)}), votre simulation (<em>${escapeHtml(lastSimulationSummary)}</em>) a été transmise à notre pôle administratif. Devis, convention et fiche programme Ind. 1 envoyés sous 24h ouvrées.${escapeHtml(pshNote)}
      `;
      quoteFeedback.hidden = false;
      quoteForm.reset();
    });
  }

  // Modale Fiche Programme Qualiopi Ind. 1
  function openModal(course, triggerEl) {
    if (!programModal || !modalSheetBody) return;
    lastFocused = triggerEl || document.activeElement;

    const objectivesHtml = course.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('');
    const programHtml = course.program.map((p) => `<li>${escapeHtml(p)}</li>`).join('');
    const sessionsHtml = course.sessions
      .map((s) => `${escapeHtml(s.date)} (${s.seats} places)`)
      .join(' · ');

    modalSheetBody.innerHTML = `
      <header class="sheet-head">
        <div>
          <p class="kicker" style="margin-bottom:0.2rem;">Prev'Ouest Formation · NDA 52 44 09832 44 · Certifié Qualiopi (Actions de formation)</p>
          <h2 id="modal-title">${escapeHtml(course.title)}</h2>
          <p style="margin:0;color:#526071;font-size:0.9rem;">Référentiel : ${escapeHtml(course.norm)} · Taux de réussite 2026 : ${escapeHtml(course.passRate)}</p>
        </div>
        <div style="text-align:right;font-size:0.82rem;color:#526071;white-space:nowrap;">
          <div><strong>Réf. ${escapeHtml(course.ref)}</strong></div>
          <div>MAJ : ${escapeHtml(course.updatedAt)}</div>
          <div>Conforme RNQ V10 — Ind. 1</div>
        </div>
      </header>

      <dl class="sheet-kpis">
        <div>
          <dt>Durée</dt>
          <dd>${escapeHtml(course.durationLabel)}</dd>
        </div>
        <div>
          <dt>Tarif Inter</dt>
          <dd>${formatEuro(course.interPrice)} / pers.</dd>
        </div>
        <div>
          <dt>Tarif Intra (groupe)</dt>
          <dd>${formatEuro(course.intraPrice)}</dd>
        </div>
        <div>
          <dt>Effectif max / groupe</dt>
          <dd>${course.maxGroup} stagiaires</dd>
        </div>
      </dl>

      <section class="sheet-block">
        <h3>Objectifs pédagogiques opérationnels</h3>
        <ul>${objectivesHtml}</ul>
      </section>

      <section class="sheet-block sheet-2col">
        <div>
          <h3>Public visé</h3>
          <p>${escapeHtml(course.audience)}</p>
        </div>
        <div>
          <h3>Prérequis</h3>
          <p>${escapeHtml(course.prerequisites)}</p>
        </div>
      </section>

      <section class="sheet-block">
        <h3>Contenu détaillé de la formation</h3>
        <ul>${programHtml}</ul>
      </section>

      <section class="sheet-block sheet-2col">
        <div>
          <h3>Délais d'accès &amp; prochaines sessions</h3>
          <p>${escapeHtml(course.accessDelay)}</p>
          <p><strong>Sessions inter Nantes :</strong> ${sessionsHtml}</p>
        </div>
        <div>
          <h3>Recyclage &amp; financements</h3>
          <p>${escapeHtml(course.recycling)}</p>
          <p>Éligible prise en charge OPCO (OPCO 2i, Constructys, AKTO, Atlas, OCAPIAT, Mobilités).</p>
        </div>
      </section>

      <section class="sheet-block sheet-2col">
        <div>
          <h3>Méthodes &amp; plateau technique</h3>
          <p>${escapeHtml(course.methods)}</p>
        </div>
        <div>
          <h3>Modalités d'évaluation &amp; sanction</h3>
          <p>${escapeHtml(course.evaluation)}</p>
        </div>
      </section>

      <section class="sheet-block">
        <h3>Accessibilité Handicap (Ind. 26)</h3>
        <p>
          Locaux de Saint-Herblain accessibles PMR. Toute situation de handicap fait l'objet d'une étude d'aménagement individualisée en lien avec notre référent handicap, <strong>Marc-Antoine Le Goff</strong> (02 40 63 19 45 · psh@prevouest-formation.fr), et si nécessaire la médecine du travail.
        </p>
      </section>

      <footer class="sheet-footer">
        <span>Prev'Ouest Formation SAS — SIRET 812 649 103 00031 — NDA 52 44 09832 44 (Pays de la Loire ; cet enregistrement ne vaut pas agrément de l'État) — Certificat Qualiopi n° FR-Q26-07814.</span>
        <button type="button" class="btn btn--amber btn--sm no-print" id="modal-to-estimator">Chiffrer avec l'estimateur OPCO</button>
      </footer>
    `;

    const toEstBtn = document.getElementById('modal-to-estimator');
    if (toEstBtn) {
      toEstBtn.addEventListener('click', () => {
        if (simCourse) {
          simCourse.value = course.id;
          updateEstimator();
        }
        closeModal();
        const est = document.getElementById('simulateur-opco');
        if (est) est.scrollIntoView({ behavior: 'smooth' });
      });
    }

    programModal.hidden = false;
    document.body.classList.add('modal-open');
    if (btnCloseModal) btnCloseModal.focus();
  }

  function closeModal() {
    if (!programModal || programModal.hidden) return;
    programModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
  if (programModal) {
    programModal.addEventListener('click', (e) => {
      if (e.target === programModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && programModal && !programModal.hidden) closeModal();
  });
  if (btnPrintModal) {
    btnPrintModal.addEventListener('click', () => window.print());
  }

  // Formulaire de réclamation horodaté (Ind. 30)
  const claimForm = document.getElementById('claim-form');
  const claimResult = document.getElementById('claim-result');

  if (claimForm && claimResult) {
    claimForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = claimForm.name.value.trim();
      const email = claimForm.email.value.trim();
      const details = claimForm.details.value.trim();

      if (!name || !email || !email.includes('@') || !details) {
        claimResult.className = 'ticket-result ticket-result--err';
        claimResult.textContent = 'Veuillez renseigner votre nom, un email valide et l\'exposé factuel de votre réclamation.';
        claimResult.hidden = false;
        return;
      }

      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const codeDate = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
      const ticket = `REC-PO-${codeDate}-${Math.floor(1000 + Math.random() * 9000)}`;
      const dateTxt = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} à ${pad(now.getHours())}h${pad(now.getMinutes())}`;

      claimResult.className = 'ticket-result ticket-result--ok';
      claimResult.innerHTML = `
        <strong>Réclamation enregistrée — Ticket ${escapeHtml(ticket)}</strong><br>
        Horodatage : ${escapeHtml(dateTxt)} · Déclarant : ${escapeHtml(name)} (${escapeHtml(claimForm.role.value)}) · Objet : ${escapeHtml(claimForm.topic.value)}.<br>
        Accusé de réception qualifié sous 48h ouvrées et plan d'action sous 10 jours ouvrés.
      `;
      claimResult.hidden = false;
      claimForm.reset();
    });
  }

  // Menu mobile
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bouton discret retour portfolio UNIQUEMENT si ?from=hub
  if (new URLSearchParams(window.location.search).get('from') === 'hub') {
    const backBtn = document.createElement('a');
    backBtn.href = '../../index.html?niche=qualiopi';
    backBtn.className = 'portfolio-back-btn';
    backBtn.textContent = '← Retour au portfolio';
    document.body.appendChild(backBtn);
  }

  populateEstimatorSelect();
  renderCourses();
  renderSessionsTable();
  updateEstimator();
})();
