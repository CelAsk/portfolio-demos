(() => {
  'use strict';

  /* Floating return to portfolio hub button (only if ?from=hub) */
  const params = new URLSearchParams(window.location.search);
  if (params.get('from') === 'hub') {
    const backLink = document.createElement('a');
    backLink.href = '../../index.html?niche=artisans';
    backLink.className = 'hub-back-btn';
    backLink.textContent = '← Retour au portfolio';
    document.body.appendChild(backLink);
  }

  /* Mobile menu toggle */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Realizations data */
  const PROJECTS = [
    {
      id: 'puyricard-couloir',
      title: 'Couloir de la Touloubre',
      city: 'Puyricard',
      category: 'couloir',
      categoryLabel: 'Couloir de nage',
      image: '../../assets/img/gal_pool_mineral.jpg',
      dimensions: '12 × 3,5 m',
      finish: 'Membrane armée gris ardoise',
      duration: '8 semaines',
      budget: '46 500 € TTC',
      filtration: 'Électrolyse sel & régulation pH',
      description: 'Implanté en limite de restanque face aux oliviers, ce couloir de nage en béton banché intègre un volet immergé dissimulé sous un caillebotis en travertin vieilli.',
      preset: { poolType: 'couloir', dimensions: '12x3.5', finish: 'membrane', plage: 35 }
    },
    {
      id: 'lourmarin-miroir',
      title: 'Bastide du Luberon',
      city: 'Lourmarin',
      category: 'miroir',
      categoryLabel: 'Bassin Miroir',
      image: '../../assets/img/n4_azur_mineral_hero.jpg',
      dimensions: '10 × 4 m',
      finish: 'Enduit minéral sable',
      duration: '10 semaines',
      budget: '64 000 € TTC',
      filtration: 'Bac tampon enterré · Pompe vitesse variable',
      description: 'Un miroir d’eau affleurant la terrasse en pierre calcaire locale. La goulotte périphérique dissimulée sous les dalles offre une lecture architecturale parfaitement plane.',
      preset: { poolType: 'miroir', dimensions: '10x4', finish: 'enduit', plage: 50 }
    },
    {
      id: 'venelles-contemporain',
      title: 'Villa Sainte-Victoire',
      city: 'Venelles',
      category: 'couloir',
      categoryLabel: 'Couloir de nage',
      image: '../../assets/img/gal_pool_couloir.jpg',
      dimensions: '10 × 4 m',
      finish: 'Pierre de Bali Sukabumi',
      duration: '9 semaines',
      budget: '58 400 € TTC',
      filtration: 'Pompe à chaleur Full Inverter & Sel',
      description: 'Bassin aux lignes tendues revêtu de pierre volcanique Sukabumi, créant une teinte émeraude profonde qui s’accorde aux cyprès et aux façades contemporaines.',
      preset: { poolType: 'couloir', dimensions: '10x4', finish: 'bali', plage: 40 }
    },
    {
      id: 'eguilles-renovation',
      title: 'Mas des Cyprès',
      city: 'Éguilles',
      category: 'renovation',
      categoryLabel: 'Rénovation',
      image: '../../assets/img/gal_pool_jardin.jpg',
      dimensions: '8 × 4 m',
      finish: 'Enduit minéral sable',
      duration: '5 semaines',
      budget: '29 800 € TTC',
      filtration: 'Reprise hydraulique complète & volet immergé',
      description: 'Reprise totale d’un bassin des années 90 : création d’une banquette immergée, remplacement du réseau hydraulique, reprise d’étanchéité et plages neuves en travertin.',
      preset: { poolType: 'traditionnelle', dimensions: '8x4', finish: 'enduit', plage: 30 }
    },
    {
      id: 'st-marc-naturel',
      title: 'Bassin des Roches Blanches',
      city: 'Saint-Marc-Jaumegarde',
      category: 'naturel',
      categoryLabel: 'Bassin Naturel',
      image: '../../assets/img/gal_pool_naturelle.jpg',
      dimensions: '8 × 4 m',
      finish: 'Pierre de Bali Sukabumi',
      duration: '9 semaines',
      budget: '54 200 € TTC',
      filtration: 'Filtration minérale & UV basse consommation',
      description: 'Intégration organique au pied d’un affleurement calcaire avec enrochements secs, eau traitée sans chlore chimique et palette végétale méditerranéenne.',
      preset: { poolType: 'traditionnelle', dimensions: '8x4', finish: 'bali', plage: 25 }
    },
    {
      id: 'rognes-miroir',
      title: 'Terrasse de Rognes',
      city: 'Rognes',
      category: 'miroir',
      categoryLabel: 'Bassin Miroir',
      image: '../../assets/img/n4_terres_bosquets_hero.jpg',
      dimensions: '6 × 3 m',
      finish: 'Membrane armée gris ardoise',
      duration: '8 semaines',
      budget: '47 900 € TTC',
      filtration: 'Débordement 4 côtés · PAC Inverter',
      description: 'Bassin miroir de dimensions maîtrisées inséré dans un jardin en pierre sèche et bois, optimisé pour une faible empreinte hydrique et un chauffage rapide hors saison.',
      preset: { poolType: 'miroir', dimensions: '6x3', finish: 'membrane', plage: 25 }
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalSimBtn = document.getElementById('modalSimBtn');
  let activeProject = null;

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    projectsGrid.innerHTML = '';

    filtered.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="project-thumb">
          <img src="${project.image}" alt="${project.title} à ${project.city}" loading="lazy">
          <span class="project-tag">${project.categoryLabel}</span>
        </div>
        <div class="project-meta">
          <div class="project-top">
            <h3 class="project-title">${project.title}</h3>
            <span class="project-city">${project.city}</span>
          </div>
          <p class="project-specs-line">${project.dimensions} · ${project.finish} · ${project.duration}</p>
          <button type="button" class="project-link">Consulter la fiche technique</button>
        </div>
      `;
      card.addEventListener('click', () => openProjectModal(project));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(project);
        }
      });
      projectsGrid.appendChild(card);
    });
  }

  function openProjectModal(project) {
    activeProject = project;
    modalImg.src = project.image;
    modalImg.alt = `${project.title} — ${project.city}`;
    modalCategory.textContent = `${project.categoryLabel} · ${project.city}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;
    modalSpecs.innerHTML = `
      <div><dt>Dimensions</dt><dd>${project.dimensions}</dd></div>
      <div><dt>Revêtement</dt><dd>${project.finish}</dd></div>
      <div><dt>Durée travaux</dt><dd>${project.duration}</dd></div>
      <div><dt>Budget indicatif</dt><dd>${project.budget}</dd></div>
      <div><dt>Hydraulique</dt><dd>${project.filtration}</dd></div>
      <div><dt>Commune</dt><dd>${project.city} (13 / 84)</dd></div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeProjectModal();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('all');

  /* =========================================================
     5-STEP POOL BUDGET SIMULATOR (French 2026 market pricing)
     ========================================================= */
  const POOL_TYPES = {
    traditionnelle: {
      label: 'Piscine béton armé traditionnelle',
      structureBase: 16200,
      hydraulicBase: 4600,
      weeks: [6, 8]
    },
    couloir: {
      label: 'Couloir de nage architectural',
      structureBase: 19000,
      hydraulicBase: 5100,
      weeks: [7, 9]
    },
    miroir: {
      label: 'Piscine miroir à débordement',
      structureBase: 26400,
      hydraulicBase: 8200,
      weeks: [9, 11]
    },
    mini: {
      label: 'Mini-piscine < 10 m² sans DP',
      structureBase: 12200,
      hydraulicBase: 3600,
      weeks: [4, 6]
    }
  };

  const DIMENSIONS = {
    '4x2.4': { label: '4 × 2,4 m', area: 9.6, surfaceFactor: 0.72, earthwork: 2600 },
    '6x3': { label: '6 × 3 m', area: 18, surfaceFactor: 0.86, earthwork: 3400 },
    '8x4': { label: '8 × 4 m', area: 32, surfaceFactor: 1.0, earthwork: 4500 },
    '10x4': { label: '10 × 4 m', area: 40, surfaceFactor: 1.17, earthwork: 5600 },
    '12x3.5': { label: '12 × 3,5 m', area: 42, surfaceFactor: 1.22, earthwork: 5900 }
  };

  const FINISHES = {
    membrane: { label: 'Membrane armée gris ardoise', perSqm: 85, baseAddon: 1800 },
    enduit: { label: 'Enduit minéral sable', perSqm: 165, baseAddon: 2900 },
    bali: { label: 'Pierre de Bali Sukabumi', perSqm: 315, baseAddon: 4200 }
  };

  const ACCESS_MODIFIERS = {
    facile: { label: 'Accès aisé (> 2,5 m)', cost: 0 },
    restreint: { label: 'Accès restreint (< 2 m, mini-pelle)', cost: 2400 },
    pente: { label: 'Terrain en pente / restanque', cost: 4800 }
  };

  const form = document.getElementById('poolSimulatorForm');
  const resultPanel = document.getElementById('resultPanel');
  const stepPanels = document.querySelectorAll('[data-step-panel]');
  const stepPills = document.querySelectorAll('.step-pill');
  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');
  const submitBtn = document.getElementById('submitSimBtn');
  const plageInput = document.getElementById('plageSurface');
  const plageOutput = document.getElementById('plageOutput');
  const dimHelper = document.getElementById('dimHelper');
  const formError = document.getElementById('formError');

  let currentStep = 1;

  function formatEuro(amount) {
    const rounded = Math.round(amount / 100) * 100;
    return new Intl.NumberFormat('fr-FR').format(rounded) + ' €';
  }

  function getFormState() {
    const poolType = form.querySelector('input[name="poolType"]:checked')?.value || 'traditionnelle';
    const dimensions = form.querySelector('input[name="dimensions"]:checked')?.value || '8x4';
    const finish = form.querySelector('input[name="finish"]:checked')?.value || 'membrane';
    const optVolet = document.getElementById('optVolet').checked;
    const optPac = document.getElementById('optPac').checked;
    const optSel = document.getElementById('optSel').checked;
    const plage = Number(plageInput.value) || 0;
    const siteAccess = document.getElementById('siteAccess').value;
    const horizon = document.getElementById('projectHorizon').value;
    const city = document.getElementById('clientCity').value.trim();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const email = document.getElementById('clientEmail').value.trim();

    return {
      poolType,
      dimensions,
      finish,
      optVolet,
      optPac,
      optSel,
      plage,
      siteAccess,
      horizon,
      city,
      name,
      phone,
      email
    };
  }

  function syncDimensionOptions() {
    const poolType = form.querySelector('input[name="poolType"]:checked')?.value || 'traditionnelle';
    const dimCards = document.querySelectorAll('[data-dim-option]');

    if (poolType === 'mini') {
      dimCards.forEach((card) => {
        const key = card.dataset.dimOption;
        card.classList.toggle('is-hidden', key !== '4x2.4');
      });
      const miniRadio = form.querySelector('input[name="dimensions"][value="4x2.4"]');
      if (miniRadio) miniRadio.checked = true;
      dimHelper.textContent = 'Format réglementaire inférieur à 10 m² : dispensé de déclaration préalable hors secteur classé ou ABF.';
    } else {
      dimCards.forEach((card) => {
        const key = card.dataset.dimOption;
        card.classList.toggle('is-hidden', key === '4x2.4');
      });
      const checkedDim = form.querySelector('input[name="dimensions"]:checked');
      if (!checkedDim || checkedDim.value === '4x2.4') {
        const fallback = poolType === 'couloir' ? '12x3.5' : '8x4';
        const target = form.querySelector(`input[name="dimensions"][value="${fallback}"]`);
        if (target) target.checked = true;
      }
      dimHelper.textContent = 'Les dimensions déterminent le volume de terrassement, la surface de revêtement et la puissance de filtration.';
    }
  }

  function calculateEstimate(state) {
    const typeCfg = POOL_TYPES[state.poolType];
    const dimCfg = DIMENSIONS[state.dimensions];
    const finishCfg = FINISHES[state.finish];
    const accessCfg = ACCESS_MODIFIERS[state.siteAccess];

    const earthworkTotal = dimCfg.earthwork + accessCfg.cost;
    const structureTotal = Math.round(typeCfg.structureBase * dimCfg.surfaceFactor);
    const finishTotal = Math.round(finishCfg.baseAddon + finishCfg.perSqm * dimCfg.area);
    const hydraulicTotal = typeCfg.hydraulicBase;

    const voletCost = state.optVolet ? (state.poolType === 'mini' ? 5400 : 7800) : 0;
    const pacCost = state.optPac ? 3400 : 0;
    const selCost = state.optSel ? 2650 : 0;
    const equipmentTotal = voletCost + pacCost + selCost;

    const plageTotal = state.plage * 175;
    const studiesPermit = state.poolType === 'mini' ? 950 : 1650;

    const midTotal = earthworkTotal + structureTotal + finishTotal + hydraulicTotal + equipmentTotal + plageTotal + studiesPermit;
    const lowTotal = midTotal * 0.93;
    const highTotal = midTotal * 1.07;

    let minWeeks = typeCfg.weeks[0];
    let maxWeeks = typeCfg.weeks[1];
    if (state.plage >= 40) {
      minWeeks += 1;
      maxWeeks += 1;
    }
    if (state.siteAccess === 'pente') {
      maxWeeks += 1;
    }

    const permitLabel = dimCfg.area <= 10
      ? 'Dispensé de DP (hors ABF)'
      : 'Déclaration Préalable (1 mois)';

    const lines = [
      {
        post: 'Terrassement & préparation terrain',
        detail: `${dimCfg.label} · ${accessCfg.label}`,
        cost: earthworkTotal
      },
      {
        post: 'Structure béton armé & maçonnerie',
        detail: `${typeCfg.label} · Radier & parois banchées`,
        cost: structureTotal
      },
      {
        post: 'Hydraulique & local technique',
        detail: 'Filtration sable/verre, pompe vitesse variable, pièces à sceller',
        cost: hydraulicTotal
      },
      {
        post: 'Revêtement & étanchéité',
        detail: finishCfg.label,
        cost: finishTotal
      }
    ];

    if (equipmentTotal > 0) {
      const optNames = [];
      if (state.optVolet) optNames.push('Volet immergé');
      if (state.optPac) optNames.push('PAC Full Inverter');
      if (state.optSel) optNames.push('Électrolyseur sel & pH');
      lines.push({
        post: 'Équipements confort & sécurité',
        detail: optNames.join(' · '),
        cost: equipmentTotal
      });
    }

    if (plageTotal > 0) {
      lines.push({
        post: 'Plage minérale en travertin',
        detail: `${state.plage} m² sur dalle béton armé (pose & joints compris)`,
        cost: plageTotal
      });
    }

    lines.push({
      post: 'Étude, urbanisme & assurance décennale',
      detail: `${permitLabel} · Mise en eau & formation`,
      cost: studiesPermit
    });

    return {
      lowTotal,
      highTotal,
      midTotal,
      durationText: `${minWeeks} à ${maxWeeks} semaines`,
      permitLabel,
      lines
    };
  }

  function updateLiveSummary() {
    const state = getFormState();
    const est = calculateEstimate(state);
    const typeCfg = POOL_TYPES[state.poolType];
    const dimCfg = DIMENSIONS[state.dimensions];
    const finishCfg = FINISHES[state.finish];

    plageOutput.textContent = `${state.plage} m²`;
    document.getElementById('liveRange').textContent = `${formatEuro(est.lowTotal)} – ${formatEuro(est.highTotal)}`;
    document.getElementById('sumType').textContent = typeCfg.label;
    document.getElementById('sumDim').textContent = `${dimCfg.label} (${dimCfg.area} m²)`;
    document.getElementById('sumFinish').textContent = finishCfg.label;
    document.getElementById('sumPlage').textContent = state.plage > 0 ? `${state.plage} m²` : 'Sans plage';

    const opts = [];
    if (state.optVolet) opts.push('Volet immergé');
    if (state.optPac) opts.push('PAC Inverter');
    if (state.optSel) opts.push('Sel & pH');
    document.getElementById('sumOptions').textContent = opts.length ? opts.join(', ') : 'Aucun équipement optionnel';
    document.getElementById('sumDuration').textContent = est.durationText;
  }

  function goToStep(step) {
    currentStep = Math.max(1, Math.min(5, step));
    stepPanels.forEach((panel) => {
      panel.classList.toggle('is-active', Number(panel.dataset.stepPanel) === currentStep);
    });
    stepPills.forEach((pill) => {
      const idx = Number(pill.dataset.step);
      pill.classList.toggle('is-active', idx === currentStep);
      pill.classList.toggle('is-done', idx < currentStep);
    });

    prevBtn.hidden = currentStep === 1;
    nextBtn.hidden = currentStep === 5;
    submitBtn.hidden = currentStep !== 5;
    formError.hidden = true;
  }

  prevBtn.addEventListener('click', () => goToStep(currentStep - 1));
  nextBtn.addEventListener('click', () => goToStep(currentStep + 1));

  stepPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      if (!resultPanel.hidden) {
        resultPanel.hidden = true;
        form.hidden = false;
      }
      goToStep(Number(pill.dataset.step));
    });
  });

  form.addEventListener('change', (e) => {
    if (e.target.name === 'poolType') {
      syncDimensionOptions();
    }
    updateLiveSummary();
  });

  plageInput.addEventListener('input', updateLiveSummary);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const state = getFormState();

    if (!state.city || !state.name || !state.phone || !state.email || !state.email.includes('@')) {
      formError.textContent = 'Merci de renseigner votre commune, nom, téléphone et adresse email valide afin d’éditer votre fiche d’estimation.';
      formError.hidden = false;
      return;
    }

    const est = calculateEstimate(state);
    const ref = 'AM-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    const todayStr = new Date().toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    document.getElementById('refNumber').textContent = ref;
    document.getElementById('resultMeta').textContent = `${state.name} · ${state.city} · Horizon : ${state.horizon}`;
    document.getElementById('finalRange').textContent = `${formatEuro(est.lowTotal)} – ${formatEuro(est.highTotal)} TTC`;
    document.getElementById('finalDuration').textContent = est.durationText;
    document.getElementById('finalPermit').textContent = est.permitLabel;
    document.getElementById('estimateDate').textContent = todayStr;

    const tbody = document.getElementById('breakdownBody');
    tbody.innerHTML = '';
    est.lines.forEach((line) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${line.post}</strong></td>
        <td>${line.detail}</td>
        <td class="num">${formatEuro(line.cost)}</td>
      `;
      tbody.appendChild(tr);
    });

    document.getElementById('visitConfirmText').textContent =
      `Votre dossier ${ref} a bien été transmis à notre conducteur de travaux basé à Aix-en-Provence. Nous vous contacterons sous 24 heures ouvrées au ${state.phone} (${state.email}) pour convenir d’une visite technique gratuite sur votre terrain à ${state.city}.`;

    form.hidden = true;
    resultPanel.hidden = false;
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('printEstimateBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('editEstimateBtn').addEventListener('click', () => {
    resultPanel.hidden = true;
    form.hidden = false;
    goToStep(1);
  });

  /* Connect gallery modal button to pre-fill simulator */
  if (modalSimBtn) {
    modalSimBtn.addEventListener('click', () => {
      if (!activeProject) return;
      const preset = activeProject.preset;
      const typeRadio = form.querySelector(`input[name="poolType"][value="${preset.poolType}"]`);
      if (typeRadio) typeRadio.checked = true;
      syncDimensionOptions();

      const dimRadio = form.querySelector(`input[name="dimensions"][value="${preset.dimensions}"]`);
      if (dimRadio) dimRadio.checked = true;

      const finishRadio = form.querySelector(`input[name="finish"][value="${preset.finish}"]`);
      if (finishRadio) finishRadio.checked = true;

      plageInput.value = preset.plage;
      resultPanel.hidden = true;
      form.hidden = false;
      goToStep(1);
      updateLiveSummary();
      closeProjectModal();
      document.getElementById('simulateur').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* Initialize simulator state */
  syncDimensionOptions();
  updateLiveSummary();
})();
