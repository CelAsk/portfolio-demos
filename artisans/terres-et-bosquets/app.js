(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Hub Back Link (?from=hub)
     -------------------------------------------------------------------------- */
  const hubReturn = document.getElementById('hub-return');
  if (hubReturn && new URLSearchParams(window.location.search).get('from') === 'hub') {
    hubReturn.hidden = false;
  }

  /* --------------------------------------------------------------------------
     2. Lenis Smooth Scroll & Mobile Drawer
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    const lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) closeDrawer();
    });
  }

  /* --------------------------------------------------------------------------
     3. Interactive Draggable Before / After Transformation Slider
     -------------------------------------------------------------------------- */
  const CASE_STUDIES = {
    'saint-nom': {
      title: 'Villa Saint-Nom-la-Bretèche',
      beforeImg: '../../assets/img/gal_jardin_avant.jpg',
      afterImg: '../../assets/img/n4_terres_bosquets_hero.jpg',
      afterTag: 'Après · Saint-Nom (950 m²)',
      desc: 'Parcelle de construction neuve livrée en terre de remblai compactée. Nous avons restructuré les niveaux par un muret en pierre calcaire, tracé une allée drainante et planté 420 sujets vivaces et arbustifs pour créer de l’intimité dès le premier printemps.',
      surface: '950 m²',
      duration: '11 semaines',
      mineral: 'Terrasse calcaire 65 m² & pas japonais',
      water: 'Cuve enterrée 5 000 L + goutte-à-goutte',
      species: [
        ['Carpinus betulus', 'Charme en cépée architecturée'],
        ['Hydrangea paniculata', 'Hortensia paniculé blanc'],
        ['Stipa tenuissima', 'Cheveux d’ange dorés'],
        ['Cornus kousa', 'Cornouiller du Japon'],
        ['Thymus serpyllum', 'Thym serpolet couvre-sol']
      ]
    },
    louveciennes: {
      title: 'Domaine de Louveciennes',
      beforeImg: '../../assets/img/gal_jardin_avant.jpg',
      afterImg: '../../assets/img/gal_pool_jardin.jpg',
      afterTag: 'Après · Jardin, terrasse bois & bassin',
      desc: 'Jardin paysager, terrasse bois & intégration bassin · Domaine de Louveciennes. Requalification complète d’une propriété arborée autour d’un deck en bois grisé, d’un muret en pierre sèche et de margelles minérales fondues dans la végétation.',
      surface: '1 400 m²',
      duration: '16 semaines',
      mineral: 'Terrasse bois 85 m², muret pierre sèche & margelles',
      water: 'Arrosage multizone piloté par sonde sol',
      species: [
        ['Quercus ilex', 'Chêne vert en tige légère'],
        ['Lavandula angustifolia', 'Lavande vraie officinale'],
        ['Pennisetum alopecuroides', 'Herbe aux écouvillons'],
        ['Agapanthus umbellatus', 'Agapanthe bleue rustique'],
        ['Amelanchier lamarckii', 'Amélanchier du Canada']
      ]
    }
  };

  const viewport = document.getElementById('compare-viewport');
  const beforeLayer = document.getElementById('compare-before-layer');
  const divider = document.getElementById('compare-divider');
  const pctReadout = document.getElementById('compare-pct');

  let splitPos = 50; // percentage of BEFORE visible on the left

  function setSplit(pct) {
    splitPos = Math.max(0, Math.min(100, pct));
    if (beforeLayer) {
      beforeLayer.style.clipPath = `inset(0 ${100 - splitPos}% 0 0)`;
    }
    if (divider) {
      divider.style.left = `${splitPos}%`;
      divider.setAttribute('aria-valuenow', String(Math.round(splitPos)));
    }
    if (pctReadout) {
      const b = Math.round(splitPos);
      pctReadout.textContent = `${b} % Avant · ${100 - b} % Après`;
    }
  }

  function updateFromClientX(clientX) {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(pct);
  }

  if (viewport && divider) {
    let dragging = false;

    viewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = () => { dragging = false; };
    viewport.addEventListener('pointerup', stopDrag);
    viewport.addEventListener('pointercancel', stopDrag);

    divider.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 4;
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(splitPos - step); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(splitPos + step); }
      else if (e.key === 'Home') { e.preventDefault(); setSplit(0); }
      else if (e.key === 'End') { e.preventDefault(); setSplit(100); }
    });
  }

  function loadCase(key) {
    const c = CASE_STUDIES[key];
    if (!c) return;
    const beforeImg = document.getElementById('compare-before-img');
    const afterImg = document.getElementById('compare-after-img');
    const afterTag = document.getElementById('compare-after-tag');
    const title = document.getElementById('case-title');
    const desc = document.getElementById('case-desc');
    const surface = document.getElementById('case-surface');
    const duration = document.getElementById('case-duration');
    const mineral = document.getElementById('case-mineral');
    const water = document.getElementById('case-water');
    const list = document.getElementById('case-species-list');

    if (beforeImg) beforeImg.src = c.beforeImg;
    if (afterImg) afterImg.src = c.afterImg;
    if (afterTag) afterTag.textContent = c.afterTag;
    if (title) title.textContent = c.title;
    if (desc) desc.textContent = c.desc;
    if (surface) surface.textContent = c.surface;
    if (duration) duration.textContent = c.duration;
    if (mineral) mineral.textContent = c.mineral;
    if (water) water.textContent = c.water;
    if (list) {
      list.innerHTML = c.species.map(([latin, common]) => `<li><em>${latin}</em> — ${common}</li>`).join('');
    }
    setSplit(50);
  }

  document.querySelectorAll('[data-case]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-case]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      loadCase(tab.dataset.case);
    });
  });

  setSplit(50);

  /* --------------------------------------------------------------------------
     4. 4-Season Botanical Palette Explorer
     -------------------------------------------------------------------------- */
  const SEASONS = {
    printemps: {
      months: 'Mars · Avril · Mai',
      light: 'Lumière oblique claire · Sol humide',
      headline: 'Éveil des bulbes, jeunes pousses vert tendre et floraisons blanches.',
      story: 'Les cépées d’amélanchiers ouvrent la saison d’une nuée blanche avant même l’apparition des feuilles, relayées par les narcisses botaniques et les jeunes frondes de fougères sous couvert d’arbres.',
      care: 'Taille légère des graminées sèches début mars, paillage organique en BRF de 6 cm pour retenir la fraîcheur printanière.',
      swatches: [
        { name: 'Blanc Amélanchier', hex: '#F3F2EC' },
        { name: 'Bourgeon Charme', hex: '#8AB17D' },
        { name: 'Feuille Sauge', hex: '#5D7B63' },
        { name: 'Terre d’Humus', hex: '#3D352C' }
      ],
      species: [
        ['Amelanchier lamarckii', 'Amélanchier du Canada', '4,5 m · Cépée', 'Floraison vaporeuse blanche dès avril'],
        ['Narcissus poeticus', 'Narcisse des poètes', '0,35 m · Bulbe', 'Naturalisé en prairie fleurie légère'],
        ['Epimedium × versicolor', 'Fleur des elfes', '0,30 m · Couvre-sol', 'Feuillage jeune cuivré puis vert tendre'],
        ['Viburnum plicatum', 'Viorne de Chine', '2,5 m · Arbuste', 'Branches étagées couvertes d’ombelles blanches']
      ]
    },
    ete: {
      months: 'Juin · Juillet · Août',
      light: 'Soleil zénithal · Ombre portée dense',
      headline: 'Strates d’ombre fraîche, épis de graminées et bleus lavande.',
      story: 'Le jardin bascule vers les feuillages gris-argentés et les floraisons sobres en eau. Les panicules d’hydrangeas éclairent les coins ombragés pendant que les graminées ondulent à la brise du soir.',
      care: 'Arrosage goutte-à-goutte nocturne espacé pour encourager un enracinement profond ; tonte haute (7 cm) préservant la rosée.',
      swatches: [
        { name: 'Bleu Agapanthe', hex: '#5E7AA6' },
        { name: 'Blé Stipa', hex: '#D1BC85' },
        { name: 'Vert Cyprès', hex: '#2F4D3A' },
        { name: 'Calcaire Solaire', hex: '#E3DFD3' }
      ],
      species: [
        ['Hydrangea paniculata', 'Hortensia Limelight', '2,2 m · Arbuste', 'Grandes panicules vert anis virant crème'],
        ['Stipa tenuissima', 'Cheveux d’ange', '0,60 m · Graminée', 'Mouvement soyeux et tolérance au sec'],
        ['Agapanthus praecox', 'Agapanthe bleue', '0,85 m · Vivace', 'Ombelles architecturales bleu profond'],
        ['Perovskia atriplicifolia', 'Sauge de Russie', '1,1 m · Sous-arbrisseau', 'Feuillage argenté aromatique et brume violette']
      ]
    },
    automne: {
      months: 'Septembre · Octobre · Novembre',
      light: 'Lumière rasante ambrée · Brumes matinales',
      headline: 'Feuillages pourpres, bruns tabac et floraisons tardives d’asters.',
      story: 'Sous le soleil bas d’octobre, les cornouillers et érables s’embrasent pendant que les graminées sèches capturent les gouttes de rosée. Le jardin offre alors sa plus grande richesse chromatique.',
      care: 'Conservation des tiges sèches de graminées et sédums jusqu’en février pour la faune auxiliaire et la silhouette d’hiver.',
      swatches: [
        { name: 'Cuivre Cornouiller', hex: '#B95E38' },
        { name: 'Ocre Fougère', hex: '#C9984A' },
        { name: 'Pourpre Sédum', hex: '#6E3638' },
        { name: 'Écorce Humide', hex: '#3B3027' }
      ],
      species: [
        ['Cornus kousa', 'Cornouiller du Japon', '4,0 m · Petit arbre', 'Feuillage rouge carmin et fruits décoratifs'],
        ['Miscanthus sinensis', 'Roseau de Chine', '1,8 m · Graminée', 'Plumeaux argentés illuminés à contre-jour'],
        ['Aster amellus', 'Aster d’automne', '0,60 m · Vivace', 'Floraison tardive violet doux mellifère'],
        ['Sedum spectabile', 'Orpin d’automne', '0,50 m · Vivace', 'Cymes rose cuivré virant chocolat']
      ]
    },
    hiver: {
      months: 'Décembre · Janvier · Février',
      light: 'Clarté minérale · Givre matinal',
      headline: 'Architecture des écorces, persistants sculptés et hellébores.',
      story: 'Lorsque les feuillages caducs tombent, la charpente du jardin apparaît : troncs cannelés des charmes, nuages taillés d’osmanthus, pierre sèche et floraisons d’hellébores au cœur de janvier.',
      care: 'Plantation des arbres racines nues et taille douce de formation hors période de gel ; vérification du drainage des allées.',
      swatches: [
        { name: 'Givre Ardoise', hex: '#8FA8B5' },
        { name: 'Écorce Bouleau', hex: '#DDDAD2' },
        { name: 'Vert If Persistant', hex: '#23352B' },
        { name: 'Pierre Humide', hex: '#5D6661' }
      ],
      species: [
        ['Betula utilis Jacquemontii', 'Bouleau de l’Himalaya', '6,5 m · Cépée', 'Écorce blanc craie lumineuse sous ciel gris'],
        ['Helleborus niger', 'Rose de Noël', '0,35 m · Vivace', 'Fleurs blanc pur de décembre à mars'],
        ['Osmanthus × burkwoodii', 'Osmanthus persistant', '2,0 m · Nuage taillé', 'Masses vert sombre structurant les vues'],
        ['Cornus sanguinea', 'Cornouiller sanguin', '1,8 m · Arbuste', 'Rameaux nus jaune orangé et rouge flamme']
      ]
    }
  };

  const seasonSection = document.getElementById('quatre-saisons');

  function renderSeason(key) {
    const s = SEASONS[key];
    if (!s) return;
    if (seasonSection) seasonSection.setAttribute('data-season', key);

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('season-months', s.months);
    setText('season-light', s.light);
    setText('season-headline', s.headline);
    setText('season-story', s.story);
    setText('season-care-text', s.care);

    const swatchesEl = document.getElementById('season-swatches');
    if (swatchesEl) {
      swatchesEl.innerHTML = s.swatches.map((sw) => `
        <div class="palette-swatch">
          <div class="swatch-block" style="background:${sw.hex}"></div>
          <span class="swatch-name">${sw.name}</span>
          <span class="swatch-hex">${sw.hex}</span>
        </div>
      `).join('');
    }

    const rowsEl = document.getElementById('season-species-rows');
    if (rowsEl) {
      rowsEl.innerHTML = s.species.map(([latin, common, height, note]) => `
        <div class="species-row">
          <div>
            <span class="species-latin">${latin}</span>
            <span class="species-common">${common}</span>
          </div>
          <span class="species-height">${height}</span>
          <span class="species-note">${note}</span>
        </div>
      `).join('');
    }
  }

  document.querySelectorAll('[data-season-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-season-btn]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderSeason(btn.dataset.seasonBtn);
    });
  });

  renderSeason('printemps');

  /* --------------------------------------------------------------------------
     5. Simulateur d'Aménagement Paysager + Impression A4
     -------------------------------------------------------------------------- */
  const simState = {
    area: 650,
    terrace: 'calcaire',
    planting: 'equilibre',
    irrigation: true,
    lighting: true,
    wall: false
  };

  const TERRACE_MAP = {
    none: { label: 'Allées gravillonnées drainantes', cost: 4200, weeks: 1 },
    calcaire: { label: 'Pierre calcaire 45 m²', cost: 11800, weeks: 2 },
    mixte: { label: 'Terrasse grès & bois 85 m²', cost: 21500, weeks: 3 }
  };

  const PLANTING_MAP = {
    vivaces: { label: 'Massifs vivaces & graminées', perSqm: 8.5 },
    equilibre: { label: 'Cépées & massifs structurés', perSqm: 13.0 },
    mature: { label: 'Arbres matures & sous-bois', perSqm: 20.5 }
  };

  const formatEuro = (val) => `${Math.round(val / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + ' €';

  function updateSimulator() {
    const t = TERRACE_MAP[simState.terrace];
    const p = PLANTING_MAP[simState.planting];

    const soilCost = Math.round(simState.area * 15);
    const mineralCost = t.cost;
    const plantsCost = Math.round(simState.area * p.perSqm);

    let equipCost = 0;
    const optList = [];
    if (simState.irrigation) {
      equipCost += Math.round(2400 + simState.area * 2.2);
      optList.push('Arrosage enterré');
    }
    if (simState.lighting) {
      equipCost += 3200;
      optList.push('Éclairage 2700K');
    }
    if (simState.wall) {
      equipCost += 6800;
      optList.push('Muret pierre sèche 12 ml');
    }

    const totalMin = soilCost + mineralCost + plantsCost + equipCost;
    const totalMax = Math.round(totalMin * 1.15);

    const baseWeeks = Math.max(4, Math.round(simState.area / 180)) + t.weeks + (simState.wall ? 2 : 0);
    const durationStr = `${baseWeeks} à ${baseWeeks + 2} sem.`;

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    const areaFmt = `${simState.area.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} m²`;
    setText('sim-area-val', areaFmt);
    setText('sim-duration', `Durée estimée : ${durationStr}`);
    setText('sim-total', `${formatEuro(totalMin)} – ${formatEuro(totalMax)}`);
    setText('bd-soil', formatEuro(soilCost));
    setText('bd-mineral', formatEuro(mineralCost));
    setText('bd-plants', formatEuro(plantsCost));
    setText('bd-equip', formatEuro(equipCost));

    const optText = optList.length ? optList.join(' · ') : 'Sans équipement additionnel';
    setText('contact-sim-line', `${areaFmt} · ${t.label} · ${p.label} · ${optText}`);
    setText('contact-sim-budget', `${formatEuro(totalMin)} – ${formatEuro(totalMax)} TTC`);

    // Sync Print A4
    setText('pr-date', new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }));
    setText('pr-area', areaFmt);
    setText('pr-terrace', t.label);
    setText('pr-planting', p.label);
    setText('pr-options', optText);
    setText('pr-duration', durationStr);
    setText('pr-total', `${formatEuro(totalMin)} – ${formatEuro(totalMax)} TTC`);
    setText('pr-soil', formatEuro(soilCost));
    setText('pr-mineral', formatEuro(mineralCost));
    setText('pr-plants', formatEuro(plantsCost));
    setText('pr-equip', formatEuro(equipCost));
  }

  const areaInput = document.getElementById('sim-area');
  if (areaInput) {
    areaInput.addEventListener('input', () => {
      simState.area = Number(areaInput.value);
      updateSimulator();
    });
  }

  document.querySelectorAll('[data-terrace]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simState.terrace = btn.dataset.terrace;
      document.querySelectorAll('[data-terrace]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateSimulator();
    });
  });

  document.querySelectorAll('[data-planting]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simState.planting = btn.dataset.planting;
      document.querySelectorAll('[data-planting]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateSimulator();
    });
  });

  const bindCheck = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      simState[key] = el.checked;
      updateSimulator();
    });
  };
  bindCheck('sim-irrigation', 'irrigation');
  bindCheck('sim-lighting', 'lighting');
  bindCheck('sim-wall', 'wall');

  const btnPrint = document.getElementById('btn-print-landscape');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      updateSimulator();
      window.print();
    });
  }

  updateSimulator();

  /* --------------------------------------------------------------------------
     6. Contact Form
     -------------------------------------------------------------------------- */
  const visitForm = document.getElementById('visit-form');
  const visitFeedback = document.getElementById('visit-feedback');
  if (visitForm && visitFeedback) {
    visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = visitForm.elements.name.value.trim();
      const phone = visitForm.elements.phone.value.trim();
      const email = visitForm.elements.email.value.trim();
      const city = visitForm.elements.city.value.trim();
      if (!name || !phone || !email || !city) {
        visitFeedback.textContent = 'Merci de compléter votre nom, téléphone, e-mail et commune.';
        return;
      }
      visitFeedback.textContent = `Merci ${name}. Votre demande de visite à ${city} (${simState.area} m²) est transmise à l’atelier.`;
      visitForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     7. GSAP Scroll Motion (Safe Visibility)
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.steps-list li, .case-dossier, .sim-summary').forEach((el) => {
      window.gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      });
    });
  }
})();
