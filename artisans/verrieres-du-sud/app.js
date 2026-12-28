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

  /* Mobile menu */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Configuration constants (French 2026 installed TTC market rates) */
  const STRUCTURES = {
    pergola: {
      code: 'PERGOLA BIOCLIMATIQUE',
      label: 'Pergola bioclimatique lames orientables',
      baseFrame: 5200,
      sqmFrame: 310,
      sqmRoof: 320,
      installBase: 1950,
      installPerSqm: 55
    },
    veranda: {
      code: 'VÉRANDA EXTENSION RE2020',
      label: 'Véranda extension isolée RE2020',
      baseFrame: 12800,
      sqmFrame: 690,
      sqmRoof: 620,
      installBase: 3900,
      installPerSqm: 110
    },
    poolhouse: {
      code: 'POOL HOUSE & CARPORT SOLAIRE',
      label: 'Pool house & carport photovoltaïque',
      baseFrame: 9600,
      sqmFrame: 460,
      sqmRoof: 490,
      installBase: 2950,
      installPerSqm: 85
    }
  };

  const RAL_PALETTE = {
    anthracite: {
      label: 'Gris Anthracite RAL 7016',
      main: '#2E3339',
      light: '#454C55',
      dark: '#1F2328',
      stroke: '#15181B',
      louverFill: '#4B525C'
    },
    bronze: {
      label: 'Bronze Champagne Anodisé',
      main: '#9A7B4F',
      light: '#B59668',
      dark: '#755B37',
      stroke: '#564226',
      louverFill: '#AF9063'
    },
    blanc: {
      label: 'Blanc Mat RAL 9016',
      main: '#EFEFE9',
      light: '#FFFFFF',
      dark: '#D4D3CB',
      stroke: '#8D8C84',
      louverFill: '#E5E4DC'
    },
    noir: {
      label: 'Noir Sablé RAL 2100',
      main: '#1F2022',
      light: '#35373B',
      dark: '#121315',
      stroke: '#0B0C0D',
      louverFill: '#3A3C41'
    }
  };

  /* DOM references */
  const widthSlider = document.getElementById('widthSlider');
  const depthSlider = document.getElementById('depthSlider');
  const louverSlider = document.getElementById('louverAngle');
  const widthOut = document.getElementById('widthOut');
  const depthOut = document.getElementById('depthOut');
  const louverOut = document.getElementById('louverAngleOut');
  const sunControlWrap = document.getElementById('sunControlWrap');

  const optZip = document.getElementById('optZip');
  const optGlass = document.getElementById('optGlass');
  const optLed = document.getElementById('optLed');
  const optSensor = document.getElementById('optSensor');

  const bpCode = document.getElementById('bpCode');
  const bpTitle = document.getElementById('bpTitle');
  const bpRalDot = document.getElementById('bpRalDot');
  const bpRalLabel = document.getElementById('bpRalLabel');
  const bpPermitNote = document.getElementById('bpPermitNote');
  const svgCanvasWrap = document.getElementById('svgCanvasWrap');

  const quoteRange = document.getElementById('quoteRange');
  const quoteSub = document.getElementById('quoteSub');
  const lineStructure = document.getElementById('lineStructure');
  const lineRoof = document.getElementById('lineRoof');
  const lineOptions = document.getElementById('lineOptions');
  const lineInstall = document.getElementById('lineInstall');
  const quoteSpecsRecap = document.getElementById('quoteSpecsRecap');
  const printDateEl = document.getElementById('printDate');

  function formatEuro(amount) {
    const rounded = Math.round(amount / 100) * 100;
    return new Intl.NumberFormat('fr-FR').format(rounded) + ' €';
  }

  function formatFrNumber(num, decimals) {
    return num.toFixed(decimals).replace('.', ',');
  }

  function getRadio(name, fallback) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : fallback;
  }

  function getState() {
    return {
      structure: getRadio('structureType', 'pergola'),
      width: parseFloat(widthSlider.value),
      depth: parseFloat(depthSlider.value),
      mount: getRadio('mountType', 'adossee'),
      ral: getRadio('ralColor', 'anthracite'),
      louverAngle: parseInt(louverSlider.value, 10),
      zip: optZip.checked,
      glass: optGlass.checked,
      led: optLed.checked,
      sensor: optSensor.checked
    };
  }

  /* Architectural Isometric SVG Generator (updates in real time) */
  function renderArchitecturalSVG(state) {
    const pal = RAL_PALETTE[state.ral];
    const area = state.width * state.depth;

    /* Isometric projection helper: x = width (0..W), y = depth (0..D), z = height (0..H) */
    const H = 2.6;
    const scale = 37;
    const cosA = 0.87;
    const sinA = 0.36;
    const cosB = 0.78;
    const sinB = 0.42;

    /* Compute bounding box to center dynamically inside 680x390 viewBox */
    function rawProj(x, y, z) {
      return {
        px: x * cosA * scale - y * cosB * scale,
        py: x * sinA * scale + y * sinB * scale - z * scale
      };
    }

    const corners = [
      rawProj(0, 0, 0),
      rawProj(state.width, 0, 0),
      rawProj(0, state.depth, 0),
      rawProj(state.width, state.depth, 0),
      rawProj(0, 0, H),
      rawProj(state.width, state.depth, H)
    ];

    const minX = Math.min(...corners.map((c) => c.px));
    const maxX = Math.max(...corners.map((c) => c.px));
    const minY = Math.min(...corners.map((c) => c.py));
    const maxY = Math.max(...corners.map((c) => c.py));

    const offsetX = 340 - (minX + maxX) / 2 + (state.mount === 'adossee' ? 10 : 0);
    const offsetY = 198 - (minY + maxY) / 2;

    function pt(x, y, z) {
      const r = rawProj(x, y, z);
      return [Number((r.px + offsetX).toFixed(1)), Number((r.py + offsetY).toFixed(1))];
    }

    function poly(points) {
      return points.map((p) => p.join(',')).join(' ');
    }

    const W = state.width;
    const D = state.depth;

    /* Ground slab (slightly larger than footprint) */
    const pad = 0.45;
    const slab = [
      pt(-pad, -pad, 0),
      pt(W + pad, -pad, 0),
      pt(W + pad, D + pad, 0),
      pt(-pad, D + pad, 0)
    ];

    /* Ground footprint shadow */
    const shadowShift = state.structure === 'pergola'
      ? Math.max(0.08, Math.min(0.6, (state.louverAngle / 120) * 0.55))
      : 0.35;
    const shadowOpacity = state.structure === 'pergola'
      ? (0.16 - (state.louverAngle / 120) * 0.08).toFixed(2)
      : '0.16';
    const shadowPoly = [
      pt(0.1, 0.1, 0),
      pt(W + shadowShift, 0.1, 0),
      pt(W + shadowShift, D + shadowShift * 0.6, 0),
      pt(0.1, D + shadowShift * 0.6, 0)
    ];

    /* Back house facade wall when pose is "adossee" */
    let facadeMarkup = '';
    if (state.mount === 'adossee') {
      const wallH = H + 0.95;
      const wallExt = 0.85;
      const wallPts = [
        pt(-wallExt, 0, 0),
        pt(W + wallExt, 0, 0),
        pt(W + wallExt, 0, wallH),
        pt(-wallExt, 0, wallH)
      ];
      const wallTopPts = [
        pt(-wallExt, 0, wallH),
        pt(W + wallExt, 0, wallH),
        pt(W + wallExt, -0.35, wallH),
        pt(-wallExt, -0.35, wallH)
      ];
      /* Architectural window bay on house facade */
      const winX1 = Math.max(0.4, W * 0.18);
      const winX2 = Math.min(W - 0.4, W * 0.78);
      const winPts = [
        pt(winX1, 0, 0.08),
        pt(winX2, 0, 0.08),
        pt(winX2, 0, 2.15),
        pt(winX1, 0, 2.15)
      ];
      const winMid1 = pt((winX1 + winX2) / 2, 0, 0.08);
      const winMid2 = pt((winX1 + winX2) / 2, 0, 2.15);

      facadeMarkup = `
        <polygon points="${poly(wallPts)}" fill="#EAE8E1" stroke="#B7B4AA" stroke-width="1"/>
        <polygon points="${poly(wallTopPts)}" fill="#DCDAD2" stroke="#B7B4AA" stroke-width="0.9"/>
        <polygon points="${poly(winPts)}" fill="#D6DEE3" fill-opacity="0.65" stroke="#8C979E" stroke-width="1"/>
        <line x1="${winMid1[0]}" y1="${winMid1[1]}" x2="${winMid2[0]}" y2="${winMid2[1]}" stroke="#8C979E" stroke-width="1"/>
      `;
    }

    /* Posts builder */
    function drawPost(x, y) {
      const w = 0.14;
      const leftFace = [pt(x, y, 0), pt(x, y + w, 0), pt(x, y + w, H), pt(x, y, H)];
      const frontFace = [pt(x, y + w, 0), pt(x + w, y + w, 0), pt(x + w, y + w, H), pt(x, y + w, H)];
      const rightFace = [pt(x + w, y, 0), pt(x + w, y + w, 0), pt(x + w, y + w, H), pt(x + w, y, H)];
      return `
        <polygon points="${poly(leftFace)}" fill="${pal.dark}" stroke="${pal.stroke}" stroke-width="0.8"/>
        <polygon points="${poly(frontFace)}" fill="${pal.main}" stroke="${pal.stroke}" stroke-width="0.8"/>
        <polygon points="${poly(rightFace)}" fill="${pal.light}" stroke="${pal.stroke}" stroke-width="0.7"/>
      `;
    }

    /* Back posts (only if ilot) + intermediate post if width > 6m and ilot */
    let backPostsMarkup = '';
    if (state.mount === 'ilot') {
      backPostsMarkup += drawPost(0, 0);
      backPostsMarkup += drawPost(W - 0.14, 0);
    }

    /* Poolhouse enclosed technical storage module on right back corner */
    let poolhouseBoxMarkup = '';
    if (state.structure === 'poolhouse') {
      const boxW = Math.min(1.8, W * 0.34);
      const bx0 = W - boxW;
      const frontWall = [pt(bx0, D - 0.15, 0), pt(W - 0.08, D - 0.15, 0), pt(W - 0.08, D - 0.15, H - 0.18), pt(bx0, D - 0.15, H - 0.18)];
      const sideWall = [pt(bx0, 0.08, 0), pt(bx0, D - 0.15, 0), pt(bx0, D - 0.15, H - 0.18), pt(bx0, 0.08, H - 0.18)];
      let slats = '';
      for (let s = 1; s < 8; s++) {
        const sx = bx0 + (boxW * s) / 8;
        const a = pt(sx, D - 0.15, 0.05);
        const b = pt(sx, D - 0.15, H - 0.22);
        slats += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#8C6E45" stroke-width="0.9" stroke-opacity="0.75"/>`;
      }
      poolhouseBoxMarkup = `
        <polygon points="${poly(sideWall)}" fill="#C4A882" fill-opacity="0.82" stroke="${pal.stroke}" stroke-width="0.9"/>
        <polygon points="${poly(frontWall)}" fill="#B2936B" fill-opacity="0.9" stroke="${pal.stroke}" stroke-width="0.9"/>
        ${slats}
      `;
    }

    /* Glass sliding walls (for Veranda always, or Pergola/Poolhouse when optGlass enabled) */
    let enclosureMarkup = '';
    if (state.structure === 'veranda' || state.glass) {
      const frontGlass = [pt(0.14, D - 0.06, 0.04), pt(W - 0.14, D - 0.06, 0.04), pt(W - 0.14, D - 0.06, H - 0.2), pt(0.14, D - 0.06, H - 0.2)];
      const leftGlass = [pt(0.06, 0.14, 0.04), pt(0.06, D - 0.14, 0.04), pt(0.06, D - 0.14, H - 0.2), pt(0.06, 0.14, H - 0.2)];
      const panelCount = Math.max(2, Math.round(W / 1.6));
      let mullions = '';
      for (let i = 1; i < panelCount; i++) {
        const mx = (W * i) / panelCount;
        const m1 = pt(mx, D - 0.06, 0.04);
        const m2 = pt(mx, D - 0.06, H - 0.2);
        mullions += `<line x1="${m1[0]}" y1="${m1[1]}" x2="${m2[0]}" y2="${m2[1]}" stroke="${pal.main}" stroke-width="1.4"/>`;
      }
      const glint1 = pt(W * 0.22, D - 0.06, 0.5);
      const glint2 = pt(W * 0.34, D - 0.06, 1.9);
      enclosureMarkup += `
        <polygon points="${poly(leftGlass)}" fill="#BFD5DF" fill-opacity="0.34" stroke="${pal.main}" stroke-width="1"/>
        <polygon points="${poly(frontGlass)}" fill="#C6DCE6" fill-opacity="0.38" stroke="${pal.main}" stroke-width="1.1"/>
        ${mullions}
        <line x1="${glint1[0]}" y1="${glint1[1]}" x2="${glint2[0]}" y2="${glint2[1]}" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.65"/>
      `;
    }

    /* ZIP Screens on left & front upper half when enabled */
    if (state.zip) {
      const zipDrop = H * 0.54;
      const frontZip = [pt(0.14, D - 0.03, H - 0.22), pt(W - 0.14, D - 0.03, H - 0.22), pt(W - 0.14, D - 0.03, H - zipDrop), pt(0.14, D - 0.03, H - zipDrop)];
      const leftZip = [pt(0.03, 0.14, H - 0.22), pt(0.03, D - 0.14, H - 0.22), pt(0.03, D - 0.14, H - zipDrop), pt(0.03, 0.14, H - zipDrop)];
      enclosureMarkup += `
        <polygon points="${poly(leftZip)}" fill="${pal.dark}" fill-opacity="0.28" stroke="${pal.main}" stroke-width="0.8" stroke-dasharray="3 2"/>
        <polygon points="${poly(frontZip)}" fill="${pal.dark}" fill-opacity="0.32" stroke="${pal.main}" stroke-width="0.9"/>
      `;
    }

    /* Front posts */
    const frontPostsMarkup = drawPost(0, D - 0.14) + drawPost(W - 0.14, D - 0.14);

    /* Roof Fascia Beam (perimeter frame) */
    const beamH = 0.22;
    const zBot = H - beamH;
    const zTop = H;

    const beamFront = [pt(0, D, zBot), pt(W, D, zBot), pt(W, D, zTop), pt(0, D, zTop)];
    const beamLeft = [pt(0, 0, zBot), pt(0, D, zBot), pt(0, D, zTop), pt(0, 0, zTop)];
    const beamRight = [pt(W, 0, zBot), pt(W, D, zBot), pt(W, D, zTop), pt(W, 0, zTop)];
    const roofDeck = [pt(0.12, 0.12, zTop - 0.03), pt(W - 0.12, 0.12, zTop - 0.03), pt(W - 0.12, D - 0.12, zTop - 0.03), pt(0.12, D - 0.12, zTop - 0.03)];

    /* Roof Infill based on structure type */
    let roofInfill = '';
    if (state.structure === 'pergola') {
      const louverCount = Math.max(8, Math.round(W * 3.1));
      const tiltFactor = Math.cos((state.louverAngle * Math.PI) / 180);
      const bladeWidth = ((W - 0.28) / louverCount) * Math.max(0.28, Math.abs(tiltFactor) * 0.86);

      for (let i = 0; i < louverCount; i++) {
        const lx = 0.14 + (i * (W - 0.28)) / louverCount;
        const blade = [
          pt(lx, 0.12, zTop - 0.02),
          pt(lx + bladeWidth, 0.12, zTop - 0.02),
          pt(lx + bladeWidth, D - 0.12, zTop - 0.02),
          pt(lx, D - 0.12, zTop - 0.02)
        ];
        roofInfill += `<polygon points="${poly(blade)}" fill="${pal.louverFill}" stroke="${pal.stroke}" stroke-width="0.65"/>`;
      }
    } else if (state.structure === 'veranda') {
      /* Insulated roof + central glazed skylight + rafters */
      roofInfill += `<polygon points="${poly(roofDeck)}" fill="#DCE6EB" fill-opacity="0.82" stroke="${pal.stroke}" stroke-width="0.9"/>`;
      const rafters = Math.max(4, Math.round(W * 1.15));
      for (let r = 1; r < rafters; r++) {
        const rx = (W * r) / rafters;
        const a = pt(rx, 0.12, zTop - 0.01);
        const b = pt(rx, D - 0.12, zTop - 0.01);
        roofInfill += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${pal.main}" stroke-width="1.6"/>`;
      }
    } else {
      /* Solar photovoltaic panels grid */
      roofInfill += `<polygon points="${poly(roofDeck)}" fill="#23303E" stroke="${pal.stroke}" stroke-width="0.9"/>`;
      const cols = Math.max(3, Math.round(W * 0.9));
      const rows = Math.max(2, Math.round(D * 0.65));
      for (let c = 1; c < cols; c++) {
        const cx = 0.14 + ((W - 0.28) * c) / cols;
        const p1 = pt(cx, 0.14, zTop - 0.01);
        const p2 = pt(cx, D - 0.14, zTop - 0.01);
        roofInfill += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#8EA5B8" stroke-width="0.9" stroke-opacity="0.7"/>`;
      }
      for (let r = 1; r < rows; r++) {
        const ry = 0.14 + ((D - 0.28) * r) / rows;
        const p1 = pt(0.14, ry, zTop - 0.01);
        const p2 = pt(W - 0.14, ry, zTop - 0.01);
        roofInfill += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#8EA5B8" stroke-width="0.9" stroke-opacity="0.7"/>`;
      }
    }

    /* Warm LED perimeter strip under front & side fascia */
    let ledMarkup = '';
    if (state.led) {
      const l1 = pt(0.14, D - 0.04, zBot + 0.02);
      const l2 = pt(W - 0.14, D - 0.04, zBot + 0.02);
      const l3 = pt(0.04, 0.14, zBot + 0.02);
      const l4 = pt(0.04, D - 0.14, zBot + 0.02);
      ledMarkup = `
        <line x1="${l1[0]}" y1="${l1[1]}" x2="${l2[0]}" y2="${l2[1]}" stroke="#F2C879" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="${l3[0]}" y1="${l3[1]}" x2="${l4[0]}" y2="${l4[1]}" stroke="#F2C879" stroke-width="2.2" stroke-linecap="round"/>
      `;
    }

    /* Rain/Wind sensor mast on top front corner */
    let sensorMarkup = '';
    if (state.sensor) {
      const sBase = pt(W - 0.2, 0.15, zTop);
      const sTop = pt(W - 0.2, 0.15, zTop + 0.34);
      sensorMarkup = `
        <line x1="${sBase[0]}" y1="${sBase[1]}" x2="${sTop[0]}" y2="${sTop[1]}" stroke="#A48252" stroke-width="1.6"/>
        <circle cx="${sTop[0]}" cy="${sTop[1]}" r="4.2" fill="#A48252" stroke="#1B1E22" stroke-width="0.9"/>
      `;
    }

    /* Architectural Dimension Lines (Width L, Depth P, Height H) */
    const dimW1 = pt(0, D + 0.72, 0);
    const dimW2 = pt(W, D + 0.72, 0);
    const dimWmid = [(dimW1[0] + dimW2[0]) / 2, (dimW1[1] + dimW2[1]) / 2 + 16];

    const dimD1 = pt(-0.72, 0, 0);
    const dimD2 = pt(-0.72, D, 0);
    const dimDmid = [(dimD1[0] + dimD2[0]) / 2 - 22, (dimD1[1] + dimD2[1]) / 2 + 12];

    const dimH1 = pt(W + 0.55, D, 0);
    const dimH2 = pt(W + 0.55, D, H);
    const dimHmid = [dimH1[0] + 10, (dimH1[1] + dimH2[1]) / 2 + 4];

    svgCanvasWrap.innerHTML = `
      <svg viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" role="presentation">
        <defs>
          <marker id="tick" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1,7 L7,1" stroke="#585D63" stroke-width="1.4"/>
          </marker>
        </defs>

        <!-- Ground Terrace Slab -->
        <polygon points="${poly(slab)}" fill="#ECEAE3" stroke="#C7C4BA" stroke-width="1"/>
        <!-- Cast Shadow -->
        <polygon points="${poly(shadowPoly)}" fill="#1B1E22" fill-opacity="${shadowOpacity}"/>

        ${facadeMarkup}
        ${backPostsMarkup}
        ${poolhouseBoxMarkup}
        ${enclosureMarkup}
        ${frontPostsMarkup}

        <!-- Perimeter Aluminum Fascia & Roof -->
        <polygon points="${poly(beamLeft)}" fill="${pal.dark}" stroke="${pal.stroke}" stroke-width="0.9"/>
        <polygon points="${poly(beamRight)}" fill="${pal.light}" stroke="${pal.stroke}" stroke-width="0.9"/>
        ${roofInfill}
        <polygon points="${poly(beamFront)}" fill="${pal.main}" stroke="${pal.stroke}" stroke-width="1"/>
        ${ledMarkup}
        ${sensorMarkup}

        <!-- Width Dimension Line -->
        <line x1="${dimW1[0]}" y1="${dimW1[1]}" x2="${dimW2[0]}" y2="${dimW2[1]}" stroke="#585D63" stroke-width="1" marker-start="url(#tick)" marker-end="url(#tick)"/>
        <text x="${dimWmid[0]}" y="${dimWmid[1]}" text-anchor="middle" fill="#1B1E22" font-family="Outfit, sans-serif" font-size="12" font-weight="500">
          L = ${formatFrNumber(W, 2)} m
        </text>

        <!-- Depth Dimension Line -->
        <line x1="${dimD1[0]}" y1="${dimD1[1]}" x2="${dimD2[0]}" y2="${dimD2[1]}" stroke="#585D63" stroke-width="1" marker-start="url(#tick)" marker-end="url(#tick)"/>
        <text x="${dimDmid[0]}" y="${dimDmid[1]}" text-anchor="middle" fill="#1B1E22" font-family="Outfit, sans-serif" font-size="12" font-weight="500">
          P = ${formatFrNumber(D, 2)} m
        </text>

        <!-- Height Dimension Line -->
        <line x1="${dimH1[0]}" y1="${dimH1[1]}" x2="${dimH2[0]}" y2="${dimH2[1]}" stroke="#585D63" stroke-width="1" marker-start="url(#tick)" marker-end="url(#tick)"/>
        <text x="${dimHmid[0]}" y="${dimHmid[1]}" text-anchor="start" fill="#585D63" font-family="Outfit, sans-serif" font-size="11">
          H = 2,60 m
        </text>

        <!-- Surface Architectural Tag -->
        <g transform="translate(18, 20)">
          <rect x="0" y="0" width="128" height="44" fill="#FFFFFF" fill-opacity="0.92" stroke="#1B1E22" stroke-opacity="0.2"/>
          <text x="10" y="17" fill="#86683E" font-family="Outfit, sans-serif" font-size="9" font-weight="600" letter-spacing="1.2">EMPRISE AU SOL</text>
          <text x="10" y="34" fill="#1B1E22" font-family="Outfit, sans-serif" font-size="15" font-weight="600">${formatFrNumber(area, 1)} m²</text>
        </g>
      </svg>
    `;
  }

  /* Pricing & UI Update */
  function updateConfigurator() {
    const state = getState();
    const cfg = STRUCTURES[state.structure];
    const pal = RAL_PALETTE[state.ral];
    const area = state.width * state.depth;

    widthOut.textContent = `${formatFrNumber(state.width, 1)} m`;
    depthOut.textContent = `${formatFrNumber(state.depth, 1)} m`;

    /* Louver slider only shown for pergola */
    sunControlWrap.style.display = state.structure === 'pergola' ? 'flex' : 'none';
    const angleLabel = state.louverAngle === 0
      ? '0° (Fermé étanche)'
      : state.louverAngle <= 45
        ? `${state.louverAngle}° (Mi-ombre)`
        : state.louverAngle <= 90
          ? `${state.louverAngle}° (Ventilation haute)`
          : `${state.louverAngle}° (Plein soleil)`;
    louverOut.textContent = angleLabel;

    /* Blueprint header & regulatory note */
    const poseLabel = state.mount === 'adossee' ? 'Pose adossée' : 'Pose en îlot';
    bpCode.textContent = `PLAN ARCHITECTURAL · ${cfg.code}`;
    bpTitle.textContent = `${formatFrNumber(state.width, 2)} m × ${formatFrNumber(state.depth, 2)} m — ${formatFrNumber(area, 1)} m² · ${poseLabel}`;
    bpRalDot.style.background = pal.main;
    bpRalLabel.textContent = pal.label;

    let permitText = '';
    if (area <= 5) {
      permitText = `Surface ${formatFrNumber(area, 1)} m² · Aucune démarche (hors secteur protégé)`;
    } else if (area <= 20) {
      permitText = `Surface ${formatFrNumber(area, 1)} m² · Déclaration Préalable en mairie`;
    } else {
      permitText = `Surface ${formatFrNumber(area, 1)} m² · DP (zone U PLU ≤ 40 m²) ou Permis de Construire`;
    }
    bpPermitNote.textContent = permitText;

    /* Cost calculation (TTC installed FR 2026) */
    const mountAddon = state.mount === 'ilot' ? 1150 : 0;
    const structureCost = cfg.baseFrame + area * cfg.sqmFrame + mountAddon;
    const roofCost = area * cfg.sqmRoof;

    let optionsCost = 0;
    const optList = [];
    if (state.zip) {
      optionsCost += 2450;
      optList.push('Stores ZIP motorisés');
    }
    if (state.glass) {
      optionsCost += 4200;
      optList.push('Parois vitrées coulissantes');
    }
    if (state.led) {
      optionsCost += 1150;
      optList.push('Bandeaux LED');
    }
    if (state.sensor) {
      optionsCost += 680;
      optList.push('Capteur pluie/vent');
    }

    const installCost = cfg.installBase + area * cfg.installPerSqm;
    const midTotal = structureCost + roofCost + optionsCost + installCost;
    const lowTotal = midTotal * 0.93;
    const highTotal = midTotal * 1.07;

    quoteRange.textContent = `${formatEuro(lowTotal)} – ${formatEuro(highTotal)}`;
    quoteSub.textContent = `${cfg.label} (${formatFrNumber(area, 1)} m²) · Pose Qualibat incluse`;

    lineStructure.textContent = formatEuro(structureCost);
    lineRoof.textContent = formatEuro(roofCost);
    lineOptions.textContent = optionsCost > 0 ? formatEuro(optionsCost) : '0 €';
    lineInstall.textContent = formatEuro(installCost);

    const optText = optList.length ? optList.join(', ') : 'Aucune option complémentaire';
    quoteSpecsRecap.textContent = `${poseLabel} · ${pal.label} · Options : ${optText}.`;

    renderArchitecturalSVG(state);
  }

  /* Bind events */
  [widthSlider, depthSlider, louverSlider].forEach((el) => {
    el.addEventListener('input', updateConfigurator);
  });
  [optZip, optGlass, optLed, optSensor].forEach((el) => {
    el.addEventListener('change', updateConfigurator);
  });
  document.querySelectorAll('input[name="structureType"], input[name="mountType"], input[name="ralColor"]').forEach((radio) => {
    radio.addEventListener('change', updateConfigurator);
  });

  /* Quick structure buttons from Ranges section */
  document.querySelectorAll('.select-structure-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.structure;
      const radio = document.querySelector(`input[name="structureType"][value="${target}"]`);
      if (radio) {
        radio.checked = true;
        updateConfigurator();
        document.getElementById('configurateur').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* Print export */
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

  document.getElementById('printConfigBtn').addEventListener('click', triggerPrint);
  const printAfterBtn = document.getElementById('printAfterStudyBtn');
  if (printAfterBtn) printAfterBtn.addEventListener('click', triggerPrint);

  /* Sun study request form */
  const studyForm = document.getElementById('studyForm');
  const studyError = document.getElementById('studyError');
  const studySuccess = document.getElementById('studySuccess');
  const studySuccessText = document.getElementById('studySuccessText');

  studyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const orientation = document.getElementById('sunOrientation').value;
    const city = document.getElementById('studyCity').value.trim();
    const name = document.getElementById('studyName').value.trim();
    const phone = document.getElementById('studyPhone').value.trim();
    const email = document.getElementById('studyEmail').value.trim();

    if (!city || !name || !phone || !email || !email.includes('@')) {
      studyError.textContent = 'Merci de compléter la commune, votre nom, votre téléphone et une adresse email valide.';
      studyError.hidden = false;
      return;
    }

    studyError.hidden = true;
    const ref = 'AC-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    const state = getState();
    studySuccessText.textContent =
      `Dossier ${ref} enregistré pour ${name} à ${city} (façade ${orientation}, structure ${formatFrNumber(state.width, 1)} × ${formatFrNumber(state.depth, 1)} m). Notre chargé d’affaires de Pérols vous rappelle sous 24 h au ${phone} pour vous remettre votre simulation d’ensoleillement et planifier le métré.`;
    studyForm.hidden = true;
    studySuccess.hidden = false;
  });

  updateConfigurator();
})();
