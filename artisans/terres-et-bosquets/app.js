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

  /* Mobile nav */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Estimator elements */
  const gardenAreaEl = document.getElementById('gardenArea');
  const gardenAreaOut = document.getElementById('gardenAreaOut');
  const terraceAreaEl = document.getElementById('terraceArea');
  const terraceAreaOut = document.getElementById('terraceAreaOut');
  const wallMetersEl = document.getElementById('wallMeters');
  const wallMetersOut = document.getElementById('wallMetersOut');
  const optFenceEl = document.getElementById('optFence');
  const optLawnEl = document.getElementById('optLawn');
  const optIrrigationEl = document.getElementById('optIrrigation');
  const optLightingEl = document.getElementById('optLighting');

  const fencePriceHint = document.getElementById('fencePriceHint');
  const lawnPriceHint = document.getElementById('lawnPriceHint');
  const irrigationPriceHint = document.getElementById('irrigationPriceHint');

  const budgetRangeEl = document.getElementById('budgetRange');
  const budgetMetaEl = document.getElementById('budgetMeta');
  const costStudyEl = document.getElementById('costStudy');
  const costMasonryEl = document.getElementById('costMasonry');
  const costTerraceEl = document.getElementById('costTerrace');
  const costPlantsEl = document.getElementById('costPlants');
  const barStudyEl = document.getElementById('barStudy');
  const barMasonryEl = document.getElementById('barMasonry');
  const barTerraceEl = document.getElementById('barTerrace');
  const barPlantsEl = document.getElementById('barPlants');
  const sheetSummaryTextEl = document.getElementById('sheetSummaryText');
  const printDateEl = document.getElementById('printDate');

  const TERRACE_RATES = {
    ipe: { label: 'bois exotique Ipé', rate: 235 },
    gres: { label: 'grès cérame sur plots', rate: 170 },
    pierre: { label: 'pierre naturelle dorée', rate: 220 }
  };

  const PLANT_RATES = {
    epure: { label: 'massifs épurés', base: 2200, perSqm: 9 },
    equilibre: { label: 'massifs équilibrés & sujets', base: 3600, perSqm: 14 },
    foisonnant: { label: 'palette foisonnante & sujets adultes', base: 5800, perSqm: 21 }
  };

  const OUTDOOR_LIVING = {
    none: { label: '', cost: 0 },
    brasero: { label: 'espace brasero en pierre sèche', cost: 4900 },
    cuisine: { label: 'cuisine d’été maçonnée', cost: 11800 }
  };

  function formatEuro(value) {
    const rounded = Math.round(value / 100) * 100;
    return new Intl.NumberFormat('fr-FR').format(rounded) + ' €';
  }

  function getSelectedRadio(name, fallback) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : fallback;
  }

  function updateEstimator() {
    const gardenArea = Number(gardenAreaEl.value);
    const terraceArea = Number(terraceAreaEl.value);
    const wallMeters = Number(wallMetersEl.value);
    const terraceMatKey = getSelectedRadio('terraceMaterial', 'ipe');
    const plantDensityKey = getSelectedRadio('plantDensity', 'equilibre');
    const outdoorKey = getSelectedRadio('outdoorLiving', 'none');

    const optFence = optFenceEl.checked;
    const optLawn = optLawnEl.checked;
    const optIrrigation = optIrrigationEl.checked;
    const optLighting = optLightingEl.checked;

    gardenAreaOut.textContent = `${new Intl.NumberFormat('fr-FR').format(gardenArea)} m²`;
    terraceAreaOut.textContent = `${terraceArea} m²`;
    wallMetersOut.textContent = `${wallMeters} ml`;

    /* Dynamic option prices scaled to garden size */
    const effectiveLawnArea = Math.max(25, Math.round((gardenArea - terraceArea) * 0.52));
    const fenceCost = Math.round((2400 + Math.sqrt(gardenArea) * 105) / 100) * 100;
    const lawnCost = Math.round((1100 + effectiveLawnArea * 14) / 100) * 100;
    const irrigationCost = Math.round((1400 + gardenArea * 3.8) / 100) * 100;
    const lightingCost = 2600;

    fencePriceHint.textContent = `+ ${formatEuro(fenceCost)}`;
    lawnPriceHint.textContent = `+ ${formatEuro(lawnCost)}`;
    irrigationPriceHint.textContent = `+ ${formatEuro(irrigationCost)}`;

    /* 4-post breakdown (FR 2026 landscaping rates) */
    const studyCost = gardenArea <= 250 ? 1800 : gardenArea <= 700 ? 2400 : 3200;

    const earthworkBase = 1600 + gardenArea * 4.2;
    const wallCost = wallMeters * 390;
    const outdoorCost = OUTDOOR_LIVING[outdoorKey].cost;
    const masonryTotal = earthworkBase + wallCost + (optFence ? fenceCost : 0) + outdoorCost;

    const terraceTotal = terraceArea * TERRACE_RATES[terraceMatKey].rate;

    const plantCfg = PLANT_RATES[plantDensityKey];
    const plantsBase = plantCfg.base + Math.min(gardenArea, 1100) * plantCfg.perSqm;
    const vegetalTotal =
      plantsBase +
      (optLawn ? lawnCost : 0) +
      (optIrrigation ? irrigationCost : 0) +
      (optLighting ? lightingCost : 0);

    const midTotal = studyCost + masonryTotal + terraceTotal + vegetalTotal;
    const lowTotal = midTotal * 0.92;
    const highTotal = midTotal * 1.08;

    const weeksMin = Math.max(2, Math.round(midTotal / 12500));
    const weeksMax = weeksMin + (midTotal > 45000 ? 2 : 1);

    budgetRangeEl.textContent = `${formatEuro(lowTotal)} – ${formatEuro(highTotal)}`;
    budgetMetaEl.textContent = `Jardin de ${new Intl.NumberFormat('fr-FR').format(gardenArea)} m² · Durée estimée : ${weeksMin} à ${weeksMax} semaines`;

    costStudyEl.textContent = formatEuro(studyCost);
    costMasonryEl.textContent = formatEuro(masonryTotal);
    costTerraceEl.textContent = formatEuro(terraceTotal);
    costPlantsEl.textContent = formatEuro(vegetalTotal);

    /* Stacked bar widths */
    const safeTotal = Math.max(1, midTotal);
    barStudyEl.style.width = `${(studyCost / safeTotal) * 100}%`;
    barMasonryEl.style.width = `${(masonryTotal / safeTotal) * 100}%`;
    barTerraceEl.style.width = `${(terraceTotal / safeTotal) * 100}%`;
    barPlantsEl.style.width = `${(vegetalTotal / safeTotal) * 100}%`;

    /* Human-readable summary for screen & print */
    const parts = [];
    if (terraceArea > 0) parts.push(`${terraceArea} m² de terrasse en ${TERRACE_RATES[terraceMatKey].label}`);
    if (wallMeters > 0) parts.push(`${wallMeters} ml de murets pierre sèche`);
    if (optFence) parts.push('clôture paysagère');
    parts.push(plantCfg.label);
    if (optLawn) parts.push('gazon / prairie');
    if (optIrrigation) parts.push('arrosage enterré');
    if (optLighting) parts.push('éclairage LED 12V');
    if (outdoorKey !== 'none') parts.push(OUTDOOR_LIVING[outdoorKey].label);

    sheetSummaryTextEl.textContent = `Configuration sélectionnée : ${parts.join(', ')}. L’étude paysagère 3D est déduite en cas de réalisation.`;
  }

  /* Bind all estimator inputs */
  [gardenAreaEl, terraceAreaEl, wallMetersEl].forEach((el) => {
    el.addEventListener('input', updateEstimator);
  });
  [optFenceEl, optLawnEl, optIrrigationEl, optLightingEl].forEach((el) => {
    el.addEventListener('change', updateEstimator);
  });
  document.querySelectorAll('input[name="terraceMaterial"], input[name="plantDensity"], input[name="outdoorLiving"]').forEach((radio) => {
    radio.addEventListener('change', updateEstimator);
  });

  /* Case study presets */
  const PRESETS = {
    'monts-dor': {
      gardenArea: 650,
      terraceArea: 55,
      terraceMaterial: 'ipe',
      wallMeters: 22,
      fence: false,
      plantDensity: 'equilibre',
      lawn: true,
      irrigation: true,
      lighting: true,
      outdoorLiving: 'none'
    },
    ecully: {
      gardenArea: 400,
      terraceArea: 42,
      terraceMaterial: 'gres',
      wallMeters: 6,
      fence: true,
      plantDensity: 'equilibre',
      lawn: true,
      irrigation: true,
      lighting: true,
      outdoorLiving: 'none'
    },
    villefranche: {
      gardenArea: 900,
      terraceArea: 70,
      terraceMaterial: 'pierre',
      wallMeters: 28,
      fence: false,
      plantDensity: 'foisonnant',
      lawn: true,
      irrigation: true,
      lighting: true,
      outdoorLiving: 'cuisine'
    }
  };

  document.querySelectorAll('.load-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS[btn.dataset.preset];
      if (!p) return;
      gardenAreaEl.value = p.gardenArea;
      terraceAreaEl.value = Math.round(p.terraceArea / 5) * 5;
      wallMetersEl.value = p.wallMeters;
      optFenceEl.checked = p.fence;
      optLawnEl.checked = p.lawn;
      optIrrigationEl.checked = p.irrigation;
      optLightingEl.checked = p.lighting;

      const matRadio = document.querySelector(`input[name="terraceMaterial"][value="${p.terraceMaterial}"]`);
      if (matRadio) matRadio.checked = true;
      const plantRadio = document.querySelector(`input[name="plantDensity"][value="${p.plantDensity}"]`);
      if (plantRadio) plantRadio.checked = true;
      const outRadio = document.querySelector(`input[name="outdoorLiving"][value="${p.outdoorLiving}"]`);
      if (outRadio) outRadio.checked = true;

      updateEstimator();
      document.getElementById('estimateur').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* Print handlers */
  function triggerPrint() {
    if (printDateEl) {
      printDateEl.textContent = new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });
    }
    window.print();
  }

  document.getElementById('printRecapBtn').addEventListener('click', triggerPrint);
  const printAfterBtn = document.getElementById('printAfterBookingBtn');
  if (printAfterBtn) printAfterBtn.addEventListener('click', triggerPrint);

  /* Site visit booking form */
  const visitForm = document.getElementById('visitForm');
  const visitError = document.getElementById('visitError');
  const visitSuccess = document.getElementById('visitSuccess');
  const visitSuccessText = document.getElementById('visitSuccessText');

  visitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('visitCity').value.trim();
    const terrain = document.getElementById('visitTerrain').value;
    const timing = document.getElementById('visitTiming').value;
    const name = document.getElementById('visitName').value.trim();
    const phone = document.getElementById('visitPhone').value.trim();
    const email = document.getElementById('visitEmail').value.trim();

    if (!city || !name || !phone || !email || !email.includes('@')) {
      visitError.textContent = 'Merci de compléter la commune, votre nom, votre téléphone et une adresse email valide.';
      visitError.hidden = false;
      return;
    }

    visitError.hidden = true;
    const ref = 'TB-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    visitSuccessText.textContent =
      `Merci ${name}. Votre dossier ${ref} (${terrain.toLowerCase()} à ${city}, horizon ${timing}) a été transmis à notre bureau d’étude de Saint-Didier-au-Mont-d’Or. Nous vous rappelons sous 24 h au ${phone} pour fixer la visite sur site.`;
    visitForm.hidden = true;
    visitSuccess.hidden = false;
  });

  updateEstimator();
})();
