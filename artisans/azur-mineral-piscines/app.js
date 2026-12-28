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
     2. Lenis Smooth Scroll + Sticky Header + Mobile Drawer
     -------------------------------------------------------------------------- */
  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    const rafLenis = (time) => {
      lenis.raf(time);
      requestAnimationFrame(rafLenis);
    };
    requestAnimationFrame(rafLenis);
  }

  const header = document.getElementById('site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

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
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) closeDrawer();
    });
  }

  /* --------------------------------------------------------------------------
     3. Configuration State & Pricing Engine
     -------------------------------------------------------------------------- */
  const DIMENSIONS = {
    '8x4': {
      label: '8 × 4 m',
      length: 8.0,
      width: 4.0,
      depth: 1.45,
      basePrice: 43500,
      delay: '8 à 9 sem.'
    },
    '10x4': {
      label: '10 × 4 m',
      length: 10.0,
      width: 4.0,
      depth: 1.45,
      basePrice: 48800,
      delay: '9 à 11 sem.'
    },
    '12x3.5': {
      label: '12 × 3,5 m Couloir',
      length: 12.0,
      width: 3.5,
      depth: 1.45,
      basePrice: 52400,
      delay: '10 à 12 sem.'
    }
  };

  const MEMBRANES = {
    anthracite: {
      label: 'Gris Anthracite',
      basinColor: 0x263139,
      stepColor: 0x32404a,
      waterColor: 0x194e5e,
      waterOpacity: 0.78,
      fbColor: '#1C4B59',
      priceDelta: 0
    },
    bali: {
      label: 'Vert Bali',
      basinColor: 0x214c47,
      stepColor: 0x2e645e,
      waterColor: 0x25746a,
      waterOpacity: 0.76,
      fbColor: '#297268',
      priceDelta: 1200
    },
    sable: {
      label: 'Sable Minéral',
      basinColor: 0xb9aa8d,
      stepColor: 0xc9bc9f,
      waterColor: 0x4ca1a8,
      waterOpacity: 0.72,
      fbColor: '#569FA6',
      priceDelta: 600
    },
    blanc: {
      label: 'Blanc Pur',
      basinColor: 0xdce4e8,
      stepColor: 0xeaf0f3,
      waterColor: 0x5ab7d2,
      waterOpacity: 0.68,
      fbColor: '#66BBD4',
      priceDelta: 0
    }
  };

  const COPINGS = {
    travertin: {
      label: 'Travertin adouci',
      copingColor: 0xdcd3c1,
      terraceColor: 0xcfc5b2,
      roughness: 0.82,
      pattern: 'stone',
      fbTerrace: '#D5CCB8',
      fbCoping: '#E3DBCA',
      priceDelta: 0
    },
    'pierre-bleue': {
      label: 'Pierre Bleue du Hainaut',
      copingColor: 0x525d66,
      terraceColor: 0x465059,
      roughness: 0.72,
      pattern: 'slate',
      fbTerrace: '#4E5861',
      fbCoping: '#606D77',
      priceDelta: 2400
    },
    ipe: {
      label: 'Bois Ipé massif',
      copingColor: 0x7a5136,
      terraceColor: 0x6b452d,
      roughness: 0.76,
      pattern: 'wood',
      fbTerrace: '#6D4830',
      fbCoping: '#865B3F',
      priceDelta: 3100
    }
  };

  const state = {
    dim: '10x4',
    membrane: 'anthracite',
    coping: 'travertin',
    shutter: true,
    heatpump: false,
    nightLed: false,
    autoRotate: true
  };

  const formatEuro = (val) => `${Math.round(val / 100) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + ' €';

  function computeEstimate() {
    const d = DIMENSIONS[state.dim];
    const m = MEMBRANES[state.membrane];
    const c = COPINGS[state.coping];
    let total = d.basePrice + m.priceDelta + c.priceDelta;
    if (state.shutter) total += 9400;
    if (state.heatpump) total += 4800;
    if (state.nightLed) total += 2600;
    const min = total;
    const max = Math.round(total * 1.11);
    const surface = d.length * d.width;
    const volume = Math.round(surface * d.depth);
    return { min, max, surface, volume, delay: d.delay };
  }

  /* --------------------------------------------------------------------------
     4. Procedural Canvas Textures (Stone / Slate / Wood Ipé)
     -------------------------------------------------------------------------- */
  function createMaterialTexture(kind) {
    const THREE = window.THREE;
    if (!THREE) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (kind === 'wood') {
      ctx.fillStyle = '#744c33';
      ctx.fillRect(0, 0, 256, 256);
      const planks = 8;
      const ph = 256 / planks;
      for (let i = 0; i < planks; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#7d5338' : '#6a442d';
        ctx.fillRect(0, i * ph, 256, ph - 2);
        ctx.fillStyle = '#3f2617';
        ctx.fillRect(0, (i + 1) * ph - 2, 256, 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.beginPath();
        ctx.moveTo(0, i * ph + ph * 0.4);
        ctx.lineTo(256, i * ph + ph * 0.45);
        ctx.stroke();
      }
    } else if (kind === 'slate') {
      ctx.fillStyle = '#4c5761';
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = 'rgba(18, 24, 30, 0.35)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 256; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
      }
      for (let x = 0; x < 256; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 256);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = '#d8cebc';
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = 'rgba(140, 125, 100, 0.08)';
      for (let i = 0; i < 60; i++) {
        ctx.fillRect((i * 37) % 240, (i * 53) % 240, 16, 4);
      }
      ctx.strokeStyle = 'rgba(90, 82, 68, 0.22)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 256; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
      }
      for (let x = 0; x < 256; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 256);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    return tex;
  }

  /* --------------------------------------------------------------------------
     5. Three.js Interactive 3D Pool Studio
     -------------------------------------------------------------------------- */
  const poolStudio = (() => {
    const canvas = document.getElementById('pool-canvas');
    const stage = document.getElementById('pool-stage');
    const fallback = document.getElementById('webgl-fallback');
    const THREE = window.THREE;

    if (!canvas || !stage || !THREE) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateNight: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (_err) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateNight: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    if (!renderer || !renderer.getContext()) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateNight: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c2231);
    scene.fog = new THREE.Fog(0x0c2231, 20, 44);

    const camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 100);

    // Camera spherical orbit state
    const orbit = {
      theta: 0.72,
      phi: 0.96,
      radius: 15.8,
      targetTheta: 0.72,
      targetPhi: 0.96,
      targetRadius: 15.8,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight(0xd9eef8, 0x263945, 0.78);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.38);
    sunLight.position.set(10, 14, 8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 36;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    sunLight.shadow.bias = -0.001;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x6fb7cb, 0.35);
    fillLight.position.set(-9, 6, -7);
    scene.add(fillLight);

    // Underwater lights container
    const underwaterLights = [];
    const ledBulbs = [];

    // Ground architectural plinth
    const groundGeo = new THREE.PlaneGeometry(56, 56);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x0b1c27, roughness: 0.95, metalness: 0.05 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.62;
    ground.receiveShadow = true;
    scene.add(ground);

    const poolRoot = new THREE.Group();
    scene.add(poolRoot);

    const textures = {
      stone: createMaterialTexture('stone'),
      slate: createMaterialTexture('slate'),
      wood: createMaterialTexture('wood')
    };

    let waterMesh = null;
    let waterBasePositions = null;
    let nightBlend = 0;

    function clearPoolGroup() {
      while (poolRoot.children.length > 0) {
        const obj = poolRoot.children[0];
        poolRoot.remove(obj);
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      }
      underwaterLights.forEach((l) => scene.remove(l));
      underwaterLights.length = 0;
      ledBulbs.length = 0;
      waterMesh = null;
      waterBasePositions = null;
    }

    function buildPool() {
      clearPoolGroup();

      const d = DIMENSIONS[state.dim];
      const m = MEMBRANES[state.membrane];
      const c = COPINGS[state.coping];

      // Scale 1m = 0.85 Three.js units so 12m pool fits comfortably
      const S = 0.82;
      const L = d.length * S;
      const W = d.width * S;
      const D = d.depth * S;
      const copingW = 0.36;
      const deckPadL = 2.1;
      const deckPadW = 2.0;

      const basinMat = new THREE.MeshStandardMaterial({
        color: m.basinColor,
        roughness: 0.42,
        metalness: 0.06
      });

      const stepMat = new THREE.MeshStandardMaterial({
        color: m.stepColor,
        roughness: 0.38,
        metalness: 0.05
      });

      const copingTex = textures[c.pattern] ? textures[c.pattern].clone() : null;
      if (copingTex) {
        copingTex.needsUpdate = true;
        copingTex.repeat.set(4, 2);
      }

      const copingMat = new THREE.MeshStandardMaterial({
        color: c.copingColor,
        map: copingTex,
        roughness: c.roughness,
        metalness: 0.05
      });

      const terraceTex = textures[c.pattern] ? textures[c.pattern].clone() : null;
      if (terraceTex) {
        terraceTex.needsUpdate = true;
        terraceTex.repeat.set(6, 4);
      }

      const terraceMat = new THREE.MeshStandardMaterial({
        color: c.terraceColor,
        map: terraceTex,
        roughness: Math.min(0.95, c.roughness + 0.06),
        metalness: 0.04
      });

      // Outer architectural foundation skirt
      const outerL = L + deckPadL * 2;
      const outerW = W + deckPadW * 2;
      const plinthMat = new THREE.MeshStandardMaterial({ color: 0x1a303d, roughness: 0.88 });
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(outerL, 1.56, outerW), plinthMat);
      plinth.position.set(0, -0.84, 0);
      plinth.receiveShadow = true;
      poolRoot.add(plinth);

      // 4 Terrace slabs framing the pool opening cleanly (no z-fighting!)
      const slabY = -0.04;
      const slabH = 0.12;
      const northSlab = new THREE.Mesh(new THREE.BoxGeometry(outerL, slabH, deckPadW), terraceMat);
      northSlab.position.set(0, slabY, -(W / 2 + deckPadW / 2));
      northSlab.receiveShadow = true;
      poolRoot.add(northSlab);

      const southSlab = new THREE.Mesh(new THREE.BoxGeometry(outerL, slabH, deckPadW), terraceMat);
      southSlab.position.set(0, slabY, W / 2 + deckPadW / 2);
      southSlab.receiveShadow = true;
      poolRoot.add(southSlab);

      const westSlab = new THREE.Mesh(new THREE.BoxGeometry(deckPadL, slabH, W), terraceMat);
      westSlab.position.set(-(L / 2 + deckPadL / 2), slabY, 0);
      westSlab.receiveShadow = true;
      poolRoot.add(westSlab);

      const eastSlab = new THREE.Mesh(new THREE.BoxGeometry(deckPadL, slabH, W), terraceMat);
      eastSlab.position.set(L / 2 + deckPadL / 2, slabY, 0);
      eastSlab.receiveShadow = true;
      poolRoot.add(eastSlab);

      // Raised Coping Stones around pool rim
      const copingH = 0.065;
      const copingY = 0.045;
      const cNorth = new THREE.Mesh(new THREE.BoxGeometry(L + copingW * 2, copingH, copingW), copingMat);
      cNorth.position.set(0, copingY, -(W / 2 + copingW / 2));
      cNorth.castShadow = true;
      cNorth.receiveShadow = true;
      poolRoot.add(cNorth);

      const cSouth = new THREE.Mesh(new THREE.BoxGeometry(L + copingW * 2, copingH, copingW), copingMat);
      cSouth.position.set(0, copingY, W / 2 + copingW / 2);
      cSouth.castShadow = true;
      cSouth.receiveShadow = true;
      poolRoot.add(cSouth);

      const cWest = new THREE.Mesh(new THREE.BoxGeometry(copingW, copingH, W), copingMat);
      cWest.position.set(-(L / 2 + copingW / 2), copingY, 0);
      cWest.castShadow = true;
      cWest.receiveShadow = true;
      poolRoot.add(cWest);

      const cEast = new THREE.Mesh(new THREE.BoxGeometry(copingW, copingH, W), copingMat);
      cEast.position.set(L / 2 + copingW / 2, copingY, 0);
      cEast.castShadow = true;
      cEast.receiveShadow = true;
      poolRoot.add(cEast);

      // Pool interior floor & 4 concrete basin walls
      const wallT = 0.08;
      const floor = new THREE.Mesh(new THREE.BoxGeometry(L, 0.1, W), basinMat);
      floor.position.set(0, -D, 0);
      floor.receiveShadow = true;
      poolRoot.add(floor);

      const wNorth = new THREE.Mesh(new THREE.BoxGeometry(L, D, wallT), basinMat);
      wNorth.position.set(0, -D / 2, -W / 2 + wallT / 2);
      wNorth.receiveShadow = true;
      poolRoot.add(wNorth);

      const wSouth = new THREE.Mesh(new THREE.BoxGeometry(L, D, wallT), basinMat);
      wSouth.position.set(0, -D / 2, W / 2 - wallT / 2);
      wSouth.receiveShadow = true;
      poolRoot.add(wSouth);

      const wWest = new THREE.Mesh(new THREE.BoxGeometry(wallT, D, W), basinMat);
      wWest.position.set(-L / 2 + wallT / 2, -D / 2, 0);
      wWest.receiveShadow = true;
      poolRoot.add(wWest);

      const wEast = new THREE.Mesh(new THREE.BoxGeometry(wallT, D, W), basinMat);
      wEast.position.set(L / 2 - wallT / 2, -D / 2, 0);
      wEast.receiveShadow = true;
      poolRoot.add(wEast);

      // Immersed Architectural Staircase (4 steps on west-north corner)
      const stepCount = 4;
      const stepDepth = 0.34;
      const stepWidth = Math.min(1.55, W * 0.48);
      for (let i = 0; i < stepCount; i++) {
        const sH = D - (i + 1) * (D / (stepCount + 1));
        const stepGeo = new THREE.BoxGeometry(stepDepth, sH, stepWidth);
        const step = new THREE.Mesh(stepGeo, stepMat);
        step.position.set(
          -L / 2 + wallT + stepDepth / 2 + i * stepDepth,
          -D + sH / 2,
          -W / 2 + wallT + stepWidth / 2
        );
        step.receiveShadow = true;
        poolRoot.add(step);
      }

      // Optional Submerged Roller Shutter Slatted Bench (East end)
      if (state.shutter) {
        const benchW = 0.74;
        const slatMat = new THREE.MeshStandardMaterial({
          color: 0x8d6342,
          roughness: 0.72,
          metalness: 0.04
        });
        const slatCount = 5;
        for (let s = 0; s < slatCount; s++) {
          const slat = new THREE.Mesh(
            new THREE.BoxGeometry(benchW / slatCount - 0.025, 0.045, W - wallT * 2.2),
            slatMat
          );
          slat.position.set(
            L / 2 - wallT - benchW + (s + 0.5) * (benchW / slatCount),
            -0.06,
            0
          );
          slat.castShadow = true;
          slat.receiveShadow = true;
          poolRoot.add(slat);
        }
        const beam = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, D * 0.9, W - wallT * 2),
          basinMat
        );
        beam.position.set(L / 2 - wallT - benchW, -D / 2 - 0.04, 0);
        poolRoot.add(beam);
      }

      // Mediterranean Limestone Low Feature Wall along north back edge
      const backWallMat = new THREE.MeshStandardMaterial({
        color: 0xd9d2c4,
        roughness: 0.9,
        metalness: 0.02
      });
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(outerL * 0.78, 1.05, 0.28), backWallMat);
      backWall.position.set(-outerL * 0.08, 0.52, -(W / 2 + deckPadW - 0.24));
      backWall.castShadow = true;
      backWall.receiveShadow = true;
      poolRoot.add(backWall);

      // Subtle architectural loungers on south terrace (minimalist silhouettes)
      const loungerFrameMat = new THREE.MeshStandardMaterial({ color: 0x222c34, roughness: 0.5, metalness: 0.4 });
      const cushionMat = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.9 });
      [-1.15, 0.15].forEach((offsetX) => {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 1.55), loungerFrameMat);
        frame.position.set(offsetX, 0.09, W / 2 + deckPadW * 0.58);
        frame.castShadow = true;
        poolRoot.add(frame);

        const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.07, 1.48), cushionMat);
        cushion.position.set(offsetX, 0.19, W / 2 + deckPadW * 0.58);
        cushion.castShadow = true;
        poolRoot.add(cushion);
      });

      // Optional Heat Pump acoustic unit discreetly behind feature wall
      if (state.heatpump) {
        const hpMat = new THREE.MeshStandardMaterial({ color: 0x333c44, roughness: 0.45, metalness: 0.35 });
        const hpBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.68, 0.42), hpMat);
        hpBox.position.set(outerL * 0.38, 0.36, -(W / 2 + deckPadW - 0.36));
        hpBox.castShadow = true;
        poolRoot.add(hpBox);

        const fanMat = new THREE.MeshStandardMaterial({ color: 0x141a1f, roughness: 0.7 });
        const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), fanMat);
        fan.rotation.x = Math.PI / 2;
        fan.position.set(outerL * 0.36, 0.38, -(W / 2 + deckPadW - 0.58));
        poolRoot.add(fan);
      }

      // Underwater LED spots along north wall (always present physically, lit in Night mode)
      const spotCount = d.length >= 12 ? 3 : 2;
      for (let i = 0; i < spotCount; i++) {
        const frac = (i + 1) / (spotCount + 1);
        const sx = -L / 2 + frac * L;
        const bulbMat = new THREE.MeshStandardMaterial({
          color: 0xb8eef6,
          emissive: 0x45e1f5,
          emissiveIntensity: state.nightLed ? 2.4 : 0.0,
          roughness: 0.2
        });
        const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 18), bulbMat);
        bulb.rotation.x = Math.PI / 2;
        bulb.position.set(sx, -0.52, -W / 2 + wallT + 0.01);
        poolRoot.add(bulb);
        ledBulbs.push(bulbMat);

        const pLight = new THREE.PointLight(0x52e0f5, state.nightLed ? 2.6 : 0, 7.5, 1.6);
        pLight.position.set(sx, -0.35, -W / 2 + 0.65);
        scene.add(pLight);
        underwaterLights.push(pLight);
      }

      // Animated Water Surface (subdivided plane for real sinusoidal ripples)
      const waterGeo = new THREE.PlaneGeometry(L - wallT * 1.9, W - wallT * 1.9, 44, 22);
      waterGeo.rotateX(-Math.PI / 2);
      waterBasePositions = new Float32Array(waterGeo.attributes.position.array);

      const waterMat = new THREE.MeshPhysicalMaterial({
        color: m.waterColor,
        transparent: true,
        opacity: m.waterOpacity,
        roughness: 0.09,
        metalness: 0.08,
        reflectivity: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08
      });

      waterMesh = new THREE.Mesh(waterGeo, waterMat);
      waterMesh.position.set(0, -0.11, 0);
      poolRoot.add(waterMesh);
    }

    function applyNightLighting(t) {
      // Smoothly interpolate between Mediterranean day (0) and Aegean twilight night (1)
      const dayBg = new THREE.Color(0x0f2b3d);
      const nightBg = new THREE.Color(0x040d15);
      const curBg = dayBg.lerp(nightBg, t);
      scene.background = curBg;
      scene.fog.color.copy(curBg);

      sunLight.intensity = 1.38 * (1 - t) + 0.16 * t;
      sunLight.color.setHex(t > 0.5 ? 0x6c8fb8 : 0xfff4e0);
      hemiLight.intensity = 0.78 * (1 - t) + 0.22 * t;
      fillLight.intensity = 0.35 * (1 - t) + 0.18 * t;

      underwaterLights.forEach((l) => {
        l.intensity = 2.75 * t;
      });
      ledBulbs.forEach((mat) => {
        mat.emissiveIntensity = 2.6 * t;
      });
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    buildPool();
    applyNightLighting(state.nightLed ? 1 : 0);
    resize();

    const resizeObs = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    if (resizeObs) resizeObs.observe(stage);
    else window.addEventListener('resize', resize);

    // Pointer drag orbit
    const stageHint = document.getElementById('stage-hint');
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      orbit.dragging = true;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
      if (stageHint) stageHint.classList.add('is-faded');
    });

    stage.addEventListener('pointermove', (e) => {
      if (!orbit.dragging) return;
      const dx = e.clientX - orbit.lastX;
      const dy = e.clientY - orbit.lastY;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      orbit.targetTheta -= dx * 0.0075;
      orbit.targetPhi = Math.max(0.32, Math.min(1.36, orbit.targetPhi - dy * 0.006));
    });

    const endDrag = () => { orbit.dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Animation loop
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (state.autoRotate && !orbit.dragging && !prefersReducedMotion) {
        orbit.targetTheta += 0.0018;
      }

      orbit.theta += (orbit.targetTheta - orbit.theta) * 0.08;
      orbit.phi += (orbit.targetPhi - orbit.phi) * 0.08;
      orbit.radius += (orbit.targetRadius - orbit.radius) * 0.08;

      camera.position.set(
        orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta),
        orbit.radius * Math.cos(orbit.phi),
        orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta)
      );
      camera.lookAt(0, -0.25, 0);

      // Smooth night lighting transition
      const targetNight = state.nightLed ? 1 : 0;
      if (Math.abs(nightBlend - targetNight) > 0.002) {
        nightBlend += (targetNight - nightBlend) * 0.08;
        applyNightLighting(nightBlend);
      }

      // Gentle sinusoidal water ripples
      if (waterMesh && waterBasePositions && !prefersReducedMotion) {
        const pos = waterMesh.geometry.attributes.position;
        const arr = pos.array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = waterBasePositions[i];
          const bz = waterBasePositions[i + 2];
          arr[i + 1] =
            Math.sin(bx * 1.45 + elapsed * 1.65) * 0.017 +
            Math.cos(bz * 1.9 - elapsed * 1.35) * 0.013;
        }
        pos.needsUpdate = true;
        waterMesh.geometry.computeVertexNormals();
      }

      renderer.render(scene, camera);
    }
    animate();

    return {
      rebuild: buildPool,
      resetCamera: () => {
        orbit.targetTheta = 0.72;
        orbit.targetPhi = 0.96;
        orbit.targetRadius = 15.8;
      },
      zoom: (delta) => {
        orbit.targetRadius = Math.max(9.5, Math.min(22, orbit.targetRadius + delta));
      }
    };
  })();

  /* --------------------------------------------------------------------------
     6. UI Sync (Controls, HUD, Fallback SVG, Contact Summary & A4 Print Sheet)
     -------------------------------------------------------------------------- */
  function syncUI() {
    const d = DIMENSIONS[state.dim];
    const m = MEMBRANES[state.membrane];
    const c = COPINGS[state.coping];
    const est = computeEstimate();

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('hud-dims', d.label);
    setText('hud-surface', `${est.surface.toFixed(1).replace('.', ',')} m²`);
    setText('hud-volume', `${est.volume} m³`);
    setText('membrane-label', m.label);
    setText('coping-label', c.label);
    setText('est-delay', `Chantier : ${est.delay}`);
    setText('est-price', `${formatEuro(est.min)} – ${formatEuro(est.max)}`);
    setText('footnote-extras', `Margelles ${c.label} · Membrane ${m.label}`);

    const dot = document.getElementById('scene-mode-dot');
    if (dot) dot.classList.toggle('is-night', state.nightLed);
    setText('scene-mode-label', state.nightLed ? 'Mode Crépuscule · LED sous-marines actives' : 'Lumière zénithale · Provence');

    // Sync SVG fallback colors if visible
    const fbWater = document.getElementById('fb-water');
    const fbTerrace = document.getElementById('fb-terrace');
    const fbCoping = document.getElementById('fb-coping');
    if (fbWater) fbWater.setAttribute('fill', m.fbColor);
    if (fbTerrace) fbTerrace.setAttribute('fill', c.fbTerrace);
    if (fbCoping) fbCoping.setAttribute('fill', c.fbCoping);

    // Options summary string
    const opts = [];
    if (state.shutter) opts.push('Volet immergé');
    if (state.heatpump) opts.push('Pompe à chaleur');
    if (state.nightLed) opts.push('Éclairage LED Nuit');
    const optStr = opts.length ? opts.join(' · ') : 'Équipement hydraulique standard';

    setText('summary-config-text', `${d.label} · Membrane ${m.label} · Margelles ${c.label} · ${optStr}`);
    setText('summary-config-budget', `Estimation : ${formatEuro(est.min)} – ${formatEuro(est.max)} TTC`);

    // Print A4 sheet sync
    setText('print-date', new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }));
    setText('p-dim', `${d.label} (profondeur ${d.depth.toFixed(2).replace('.', ',')} m fond plat)`);
    setText('p-surf', `${est.surface.toFixed(1).replace('.', ',')} m² · ${est.volume} m³`);
    setText('p-membrane', `${m.label} (membrane armée 150/100e)`);
    setText('p-coping', c.label);
    setText('p-options', optStr);
    setText('p-delay', est.delay);
    setText('p-price', `${formatEuro(est.min)} – ${formatEuro(est.max)} TTC`);
  }

  // Bind dimension buttons
  document.querySelectorAll('[data-dim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dim = btn.dataset.dim;
      document.querySelectorAll('[data-dim]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      poolStudio.rebuild();
      syncUI();
    });
  });

  // Bind membrane buttons
  document.querySelectorAll('[data-membrane]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.membrane = btn.dataset.membrane;
      document.querySelectorAll('[data-membrane]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      poolStudio.rebuild();
      syncUI();
    });
  });

  // Bind coping buttons
  document.querySelectorAll('[data-coping]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.coping = btn.dataset.coping;
      document.querySelectorAll('[data-coping]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      poolStudio.rebuild();
      syncUI();
    });
  });

  // Bind option checkboxes
  const optShutter = document.getElementById('opt-shutter');
  const optHeatpump = document.getElementById('opt-heatpump');
  const optNightLed = document.getElementById('opt-nightled');

  if (optShutter) {
    optShutter.addEventListener('change', () => {
      state.shutter = optShutter.checked;
      poolStudio.rebuild();
      syncUI();
    });
  }
  if (optHeatpump) {
    optHeatpump.addEventListener('change', () => {
      state.heatpump = optHeatpump.checked;
      poolStudio.rebuild();
      syncUI();
    });
  }
  if (optNightLed) {
    optNightLed.addEventListener('change', () => {
      state.nightLed = optNightLed.checked;
      syncUI();
    });
  }

  // Stage toolbar buttons
  const btnAuto = document.getElementById('btn-autorotate');
  if (btnAuto) {
    btnAuto.addEventListener('click', () => {
      state.autoRotate = !state.autoRotate;
      btnAuto.setAttribute('aria-pressed', String(state.autoRotate));
    });
  }
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnReset = document.getElementById('btn-reset-view');
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => poolStudio.zoom(-2.0));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => poolStudio.zoom(2.0));
  if (btnReset) btnReset.addEventListener('click', () => poolStudio.resetCamera());

  const btnPrint = document.getElementById('btn-print-study');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      syncUI();
      window.print();
    });
  }

  syncUI();

  /* --------------------------------------------------------------------------
     7. Asymmetric Gallery Architectural Lightbox
     -------------------------------------------------------------------------- */
  const PROJECTS = [
    {
      title: 'Bastide de Bonnieux',
      loc: 'Bonnieux · Lubéron · 2026',
      img: '../../assets/img/gal_pool_mineral.jpg',
      desc: 'Implantée en contrebas d’une bastide XVIIIe en pierre sèche, cette piscine miroir affleure la restanque pour refléter le massif du Grand Lubéron sans rupture visuelle.',
      specs: [
        ['Dimensions', '11,0 × 4,0 m · fond 1,50 m'],
        ['Structure', 'Béton projeté C35/45 monobloc'],
        ['Revêtement', 'Membrane armée Gris Anthracite'],
        ['Margelles', 'Pierre de Ménerbes bouchardée'],
        ['Traitement', 'Électrolyse sel doux & régulation pH']
      ]
    },
    {
      title: 'Mas de Gordes',
      loc: 'Gordes · Vaucluse · 2025',
      img: '../../assets/img/gal_pool_couloir.jpg',
      desc: 'Couloir de nage étiré le long d’une allée d’oliviers centenaires. L’escalier d’angle discret et le volet immergé sous caillebotis bois préservent la pureté géométrique du plan d’eau.',
      specs: [
        ['Dimensions', '14,0 × 3,2 m · fond 1,45 m'],
        ['Structure', 'Béton armé double nappe HA10'],
        ['Revêtement', 'Membrane Gris Ardoise 150/100e'],
        ['Margelles', 'Pierre Bleue du Hainaut flammée'],
        ['Chauffage', 'Pompe à chaleur Inverter 17 kW']
      ]
    },
    {
      title: 'Propriété de Puyricard',
      loc: 'Aix-en-Provence · 2025',
      img: '../../assets/img/gal_pool_jardin.jpg',
      desc: 'Conçue en dialogue étroit avec un paysagiste local, cette cuve teinte Vert Bali donne à l’eau des nuances d’étang minéral qui s’effacent dans le jardin méditerranéen.',
      specs: [
        ['Dimensions', '10,0 × 4,5 m · banquette immergée'],
        ['Structure', 'Béton projeté voie sèche'],
        ['Revêtement', 'Membrane armée Vert Bali'],
        ['Plages', 'Travertin 1er choix format 60×90'],
        ['Éclairage', '3 projecteurs LED blanc chaud 3000K']
      ]
    },
    {
      title: 'Domaine de Lourmarin',
      loc: 'Lourmarin · Lubéron · 2024',
      img: '../../assets/img/gal_pool_naturelle.jpg',
      desc: 'Un bassin lumineux au revêtement Sable Minéral qui restitue l’éclat des calanques provençales tout en offrant un confort acoustique de 36 dB en local enterré.',
      specs: [
        ['Dimensions', '9,0 × 4,0 m · fond 1,40 m'],
        ['Structure', 'Béton projeté C35/45'],
        ['Revêtement', 'Membrane Sable Minéral'],
        ['Margelles', 'Travertin adouci bords droits'],
        ['Couverture', 'Volet immergé lames polycarbonate']
      ]
    }
  ];

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbLoc = document.getElementById('lb-loc');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbSpecs = document.getElementById('lb-specs');
  let activeProject = 0;

  function openLightbox(index) {
    if (!lightbox) return;
    activeProject = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeProject];
    if (lbImg) { lbImg.src = p.img; lbImg.alt = p.title; }
    if (lbLoc) lbLoc.textContent = p.loc;
    if (lbTitle) lbTitle.textContent = p.title;
    if (lbDesc) lbDesc.textContent = p.desc;
    if (lbSpecs) {
      lbSpecs.innerHTML = p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    }
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    const idx = Number(card.dataset.projectIndex || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  const lbClose = document.getElementById('lb-close');
  const lbBackdrop = document.getElementById('lb-backdrop');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(activeProject - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(activeProject + 1));

  window.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeProject - 1);
    if (e.key === 'ArrowRight') openLightbox(activeProject + 1);
  });

  /* --------------------------------------------------------------------------
     8. Contact Form Validation & Feedback
     -------------------------------------------------------------------------- */
  const studyForm = document.getElementById('study-form');
  const formFeedback = document.getElementById('form-feedback');
  if (studyForm && formFeedback) {
    studyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = studyForm.elements.name.value.trim();
      const phone = studyForm.elements.phone.value.trim();
      const email = studyForm.elements.email.value.trim();
      const city = studyForm.elements.city.value.trim();
      if (!name || !phone || !email || !city) {
        formFeedback.textContent = 'Merci de renseigner votre nom, téléphone, e-mail et commune du projet.';
        return;
      }
      const d = DIMENSIONS[state.dim];
      formFeedback.textContent = `Demande enregistrée pour ${city} (bassin ${d.label}). Notre conducteur de travaux vous rappelle sous 24h ouvrées.`;
      studyForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     9. Subtle GSAP Motion (Never Leaves Elements Invisible)
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.spec-row, .project-card, .phase-list li').forEach((el) => {
      window.gsap.from(el, {
        y: 22,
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
