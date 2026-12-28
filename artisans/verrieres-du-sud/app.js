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
      duration: 1.0,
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
     3. Configuration State & Pricing
     -------------------------------------------------------------------------- */
  const RAL_FINISHES = {
    '7016': {
      code: 'RAL 7016',
      name: 'RAL 7016 Anthracite',
      color: 0x363c42,
      metalness: 0.48,
      roughness: 0.36,
      fbHex: '#3B424B',
      delta: 0
    },
    '9016': {
      code: 'RAL 9016',
      name: 'RAL 9016 Blanc pur',
      color: 0xe6e8e5,
      metalness: 0.25,
      roughness: 0.28,
      fbHex: '#E0E3E0',
      delta: 0
    },
    '2100': {
      code: 'NOIR 2100',
      name: 'Noir Sablé 2100',
      color: 0x1d2024,
      metalness: 0.56,
      roughness: 0.44,
      fbHex: '#20242A',
      delta: 450
    },
    bronze: {
      code: 'BRONZE',
      name: 'Bronze Architectural',
      color: 0x5c4938,
      metalness: 0.62,
      roughness: 0.34,
      fbHex: '#5C4938',
      delta: 750
    }
  };

  const state = {
    angle: 45,
    width: 5.0,
    depth: 3.5,
    ral: '7016',
    led: false,
    zip: false,
    autoRotate: false
  };

  const formatEuro = (val) => `${Math.round(val / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + ' €';

  function computePricing() {
    const area = state.width * state.depth;
    const ral = RAL_FINISHES[state.ral];
    let base = 4600 + area * 685 + ral.delta;
    if (state.width >= 6.5) base += 1200; // reinforced beam section
    if (state.led) base += 1450;
    if (state.zip) base += 3200;
    const min = Math.round(base);
    const max = Math.round(base * 1.10);
    return { area, min, max };
  }

  /* --------------------------------------------------------------------------
     4. Procedural Architectural Wood/Stone Terrace Texture
     -------------------------------------------------------------------------- */
  function createTerraceTexture() {
    const THREE = window.THREE;
    if (!THREE) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#c8c3b8';
    ctx.fillRect(0, 0, 512, 512);

    // Large architectural porcelain/stone tiles
    const step = 128;
    for (let y = 0; y < 512; y += step) {
      for (let x = 0; x < 512; x += step) {
        const shade = ((x + y) / step) % 2 === 0 ? '#cbc6bb' : '#c3beb3';
        ctx.fillStyle = shade;
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
    ctx.strokeStyle = 'rgba(40, 44, 52, 0.26)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += step) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2.5);
    return tex;
  }

  /* --------------------------------------------------------------------------
     5. Three.js Interactive 3D Bioclimatic Pergola Studio (14 Rotating Louvers)
     -------------------------------------------------------------------------- */
  const pergolaStudio = (() => {
    const canvas = document.getElementById('pergola-canvas');
    const stage = document.getElementById('pergola-stage');
    const fallback = document.getElementById('webgl-fallback');
    const THREE = window.THREE;

    if (!canvas || !stage || !THREE) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateMaterial: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (_err) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateMaterial: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    if (!renderer || !renderer.getContext()) {
      if (fallback) fallback.hidden = false;
      return { rebuild: () => {}, updateMaterial: () => {}, resetCamera: () => {}, zoom: () => {} };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x141923);
    scene.fog = new THREE.Fog(0x141923, 18, 42);

    const camera = new THREE.PerspectiveCamera(35, 16 / 10, 0.1, 100);

    const orbit = {
      theta: 0.82,
      phi: 1.08,
      radius: 12.2,
      targetTheta: 0.82,
      targetPhi: 1.08,
      targetRadius: 12.2,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    // Lighting rig (Solar directional casts crisp dynamic shadows through all 14 louvers!)
    const hemiLight = new THREE.HemisphereLight(0xeef5fc, 0x262c36, 0.72);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.85);
    sunLight.position.set(7.5, 12.5, 6.2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 32;
    sunLight.shadow.camera.left = -9;
    sunLight.shadow.camera.right = 9;
    sunLight.shadow.camera.top = 9;
    sunLight.shadow.camera.bottom = -9;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x88a8cc, 0.32);
    rimLight.position.set(-8, 5, -7);
    scene.add(rimLight);

    // Subtle dark studio ground plane
    const studioFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 54),
      new THREE.MeshStandardMaterial({ color: 0x0f131a, roughness: 0.94, metalness: 0.05 })
    );
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.18;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);

    const terraceTex = createTerraceTexture();

    // Shared aluminum material updated live by RAL selector
    const initRal = RAL_FINISHES[state.ral];
    const aluMat = new THREE.MeshStandardMaterial({
      color: initRal.color,
      metalness: initRal.metalness,
      roughness: initRal.roughness
    });

    const ledStripMat = new THREE.MeshStandardMaterial({
      color: 0xffefc9,
      emissive: 0xffc46b,
      emissiveIntensity: 0,
      roughness: 0.25
    });

    const zipFabricMat = new THREE.MeshStandardMaterial({
      color: 0x2b3037,
      transparent: true,
      opacity: 0.72,
      roughness: 0.88,
      metalness: 0.04,
      side: THREE.DoubleSide
    });

    const pergolaGroup = new THREE.Group();
    scene.add(pergolaGroup);

    let louvers = [];
    let zipScreens = [];
    let ledLights = [];
    let currentAngleRad = (state.angle * Math.PI) / 180;
    let currentZipProgress = 0;
    let currentNightBlend = 0;

    const LOUVER_COUNT = 14;
    const HEIGHT = 2.65;
    const POST_SIZE = 0.16;
    const BEAM_H = 0.24;
    const BEAM_T = 0.14;

    function clearGroup() {
      while (pergolaGroup.children.length > 0) {
        const obj = pergolaGroup.children[0];
        pergolaGroup.remove(obj);
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material !== aluMat && obj.material !== ledStripMat && obj.material !== zipFabricMat) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      }
      ledLights.forEach((l) => scene.remove(l));
      ledLights = [];
      louvers = [];
      zipScreens = [];
    }

    function buildPergola() {
      clearGroup();

      const W = state.width; // X axis (3.0 -> 7.0)
      const D = state.depth; // Z axis (3.0 -> 5.0)

      // Architectural terrace deck (receives crisp dynamic shadows from the 14 blades!)
      const deckW = W + 2.4;
      const deckD = D + 2.2;
      const deckMat = new THREE.MeshStandardMaterial({
        color: 0xd6d1c6,
        map: terraceTex,
        roughness: 0.84,
        metalness: 0.03
      });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.18, deckD), deckMat);
      deck.position.set(0, -0.09, 0.15);
      deck.receiveShadow = true;
      pergolaGroup.add(deck);

      // Subtle architectural villa backdrop wall behind North side (-Z)
      const wallMat = new THREE.MeshStandardMaterial({ color: 0xe3dfd6, roughness: 0.9, metalness: 0.02 });
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(deckW + 1.2, 3.45, 0.26), wallMat);
      backWall.position.set(0, 1.72, -D / 2 - 0.58);
      backWall.receiveShadow = true;
      pergolaGroup.add(backWall);

      // Minimalist sliding glass window accent on backdrop wall
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x162230,
        roughness: 0.12,
        metalness: 0.65
      });
      const glassPane = new THREE.Mesh(new THREE.BoxGeometry(Math.min(W * 0.72, 4.2), 2.35, 0.06), glassMat);
      glassPane.position.set(0, 1.22, -D / 2 - 0.43);
      pergolaGroup.add(glassPane);

      // Minimalist outdoor table + chairs under pergola to show scale & shadow interplay
      const tableMat = new THREE.MeshStandardMaterial({ color: 0x8a6547, roughness: 0.75 });
      const metalLegMat = new THREE.MeshStandardMaterial({ color: 0x20252b, roughness: 0.45, metalness: 0.5 });
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(Math.min(2.1, W * 0.48), 0.06, 0.95), tableMat);
      tableTop.position.set(0, 0.74, 0.05);
      tableTop.castShadow = true;
      tableTop.receiveShadow = true;
      pergolaGroup.add(tableTop);

      [-0.85, 0.85].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.78), metalLegMat);
        leg.position.set(lx * Math.min(1, W / 4.2), 0.36, 0.05);
        leg.castShadow = true;
        pergolaGroup.add(leg);
      });

      // 4 Extruded Aluminum Posts (150x150mm)
      const postX = W / 2 - POST_SIZE / 2;
      const postZ = D / 2 - POST_SIZE / 2;
      const postCoords = [
        [-postX, -postZ],
        [postX, -postZ],
        [-postX, postZ],
        [postX, postZ]
      ];
      postCoords.forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(POST_SIZE, HEIGHT, POST_SIZE), aluMat);
        post.position.set(px, HEIGHT / 2, pz);
        post.castShadow = true;
        post.receiveShadow = true;
        pergolaGroup.add(post);

        // Base mounting plate
        const plate = new THREE.Mesh(new THREE.BoxGeometry(POST_SIZE + 0.06, 0.025, POST_SIZE + 0.06), aluMat);
        plate.position.set(px, 0.012, pz);
        pergolaGroup.add(plate);
      });

      // 4 Perimeter Fascia Beams
      const beamY = HEIGHT - BEAM_H / 2;
      const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(W, BEAM_H, BEAM_T), aluMat);
      frontBeam.position.set(0, beamY, D / 2 - BEAM_T / 2);
      frontBeam.castShadow = true;
      frontBeam.receiveShadow = true;
      pergolaGroup.add(frontBeam);

      const backBeam = new THREE.Mesh(new THREE.BoxGeometry(W, BEAM_H, BEAM_T), aluMat);
      backBeam.position.set(0, beamY, -D / 2 + BEAM_T / 2);
      backBeam.castShadow = true;
      backBeam.receiveShadow = true;
      pergolaGroup.add(backBeam);

      const leftBeam = new THREE.Mesh(new THREE.BoxGeometry(BEAM_T, BEAM_H, D - BEAM_T * 2), aluMat);
      leftBeam.position.set(-W / 2 + BEAM_T / 2, beamY, 0);
      leftBeam.castShadow = true;
      leftBeam.receiveShadow = true;
      pergolaGroup.add(leftBeam);

      const rightBeam = new THREE.Mesh(new THREE.BoxGeometry(BEAM_T, BEAM_H, D - BEAM_T * 2), aluMat);
      rightBeam.position.set(W / 2 - BEAM_T / 2, beamY, 0);
      rightBeam.castShadow = true;
      rightBeam.receiveShadow = true;
      pergolaGroup.add(rightBeam);

      // 14 Individual Rotating Bioclimatic Aluminum Louvers spanning along X (depth) or Z
      // Spanning along X (width) distributed cleanly along Z (depth) OR spanning along Z distributed along X.
      // Distributing 14 blades along X (width) so each blade runs along Z (depth) looks ultra-clean and scales smoothly!
      const innerW = W - BEAM_T * 2;
      const innerD = D - BEAM_T * 2 - 0.04;
      const pitch = innerW / LOUVER_COUNT;
      const bladeChord = pitch * 0.96; // overlaps/seals cleanly at 0°!
      const bladeThick = 0.036;
      const louverY = HEIGHT - 0.095;

      const bladeGeo = new THREE.BoxGeometry(bladeChord, bladeThick, innerD);
      for (let i = 0; i < LOUVER_COUNT; i++) {
        const bx = -innerW / 2 + (i + 0.5) * pitch;
        const blade = new THREE.Mesh(bladeGeo, aluMat);
        blade.position.set(bx, louverY, 0);
        blade.rotation.z = currentAngleRad;
        blade.castShadow = true;
        blade.receiveShadow = true;
        pergolaGroup.add(blade);
        louvers.push(blade);
      }

      // Perimeter LED strips tucked inside the inner beam lip
      const ledY = HEIGHT - BEAM_H + 0.03;
      const ledFront = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.025, 0.025), ledStripMat);
      ledFront.position.set(0, ledY, D / 2 - BEAM_T - 0.01);
      pergolaGroup.add(ledFront);

      const ledBack = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.025, 0.025), ledStripMat);
      ledBack.position.set(0, ledY, -D / 2 + BEAM_T + 0.01);
      pergolaGroup.add(ledBack);

      const ledLeft = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, innerD), ledStripMat);
      ledLeft.position.set(-W / 2 + BEAM_T + 0.01, ledY, 0);
      pergolaGroup.add(ledLeft);

      const ledRight = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, innerD), ledStripMat);
      ledRight.position.set(W / 2 - BEAM_T - 0.01, ledY, 0);
      pergolaGroup.add(ledRight);

      // Real warm perimeter PointLights for evening mode
      const lightOffsets = [
        [-W * 0.28, 0],
        [W * 0.28, 0]
      ];
      lightOffsets.forEach(([lx, lz]) => {
        const pt = new THREE.PointLight(0xffbe6b, 0, 9.5, 1.5);
        pt.position.set(lx, HEIGHT - 0.28, lz);
        scene.add(pt);
        ledLights.push(pt);
      });

      // Animated Zip Side Screens (West & East/Front-Right sides)
      const screenMaxH = HEIGHT - BEAM_H - 0.05;
      // West screen (along Z at -W/2)
      const westZip = new THREE.Mesh(new THREE.PlaneGeometry(D - POST_SIZE * 2, screenMaxH), zipFabricMat);
      westZip.rotation.y = Math.PI / 2;
      westZip.position.set(-W / 2 + POST_SIZE / 2, HEIGHT - BEAM_H, 0);
      pergolaGroup.add(westZip);

      // Front-right / East screen (along Z at +W/2)
      const eastZip = new THREE.Mesh(new THREE.PlaneGeometry(D - POST_SIZE * 2, screenMaxH), zipFabricMat);
      eastZip.rotation.y = -Math.PI / 2;
      eastZip.position.set(W / 2 - POST_SIZE / 2, HEIGHT - BEAM_H, 0);
      pergolaGroup.add(eastZip);

      // Bottom weighted aluminum bar for each Zip screen
      const westBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, D - POST_SIZE * 2), aluMat);
      westBar.position.set(-W / 2 + POST_SIZE / 2, HEIGHT - BEAM_H, 0);
      pergolaGroup.add(westBar);

      const eastBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, D - POST_SIZE * 2), aluMat);
      eastBar.position.set(W / 2 - POST_SIZE / 2, HEIGHT - BEAM_H, 0);
      pergolaGroup.add(eastBar);

      zipScreens = [
        { mesh: westZip, bar: westBar, maxH: screenMaxH },
        { mesh: eastZip, bar: eastBar, maxH: screenMaxH }
      ];

      applyZipProgress(currentZipProgress);
    }

    function applyZipProgress(p) {
      const clamped = Math.max(0.001, Math.min(1, p));
      const topY = HEIGHT - BEAM_H;
      zipScreens.forEach(({ mesh, bar, maxH }) => {
        const drop = maxH * clamped;
        mesh.scale.y = clamped;
        mesh.position.y = topY - drop / 2;
        mesh.visible = p > 0.015;
        bar.position.y = topY - drop;
        bar.visible = p > 0.015;
      });
    }

    function applyEveningMode(t) {
      const dayBg = new THREE.Color(0x141a24);
      const nightBg = new THREE.Color(0x07090f);
      const cur = dayBg.lerp(nightBg, t);
      scene.background = cur;
      scene.fog.color.copy(cur);

      // Also adjust solar transmission slightly with louver openness during day
      const openFactor = Math.sin(Math.min(Math.PI, currentAngleRad));
      sunLight.intensity = (1.65 + openFactor * 0.45) * (1 - t) + 0.14 * t;
      sunLight.color.setHex(t > 0.5 ? 0x6f8db8 : 0xfff1d6);
      hemiLight.intensity = 0.72 * (1 - t) + 0.2 * t;
      rimLight.intensity = 0.32 * (1 - t) + 0.14 * t;

      ledStripMat.emissiveIntensity = 3.2 * t;
      ledLights.forEach((l) => {
        l.intensity = 2.6 * t;
      });
    }

    function updateMaterial() {
      const r = RAL_FINISHES[state.ral];
      aluMat.color.setHex(r.color);
      aluMat.metalness = r.metalness;
      aluMat.roughness = r.roughness;
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    buildPergola();
    applyEveningMode(0);
    resize();

    const resizeObs = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    if (resizeObs) resizeObs.observe(stage);
    else window.addEventListener('resize', resize);

    // Drag to orbit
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
      orbit.targetPhi = Math.max(0.32, Math.min(1.42, orbit.targetPhi - dy * 0.006));
    });

    const endDrag = () => { orbit.dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    function animate() {
      requestAnimationFrame(animate);

      if (state.autoRotate && !orbit.dragging && !prefersReducedMotion) {
        orbit.targetTheta += 0.0022;
      }

      orbit.theta += (orbit.targetTheta - orbit.theta) * 0.08;
      orbit.phi += (orbit.targetPhi - orbit.phi) * 0.08;
      orbit.radius += (orbit.targetRadius - orbit.radius) * 0.08;

      camera.position.set(
        orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta),
        orbit.radius * Math.cos(orbit.phi) + 0.9,
        orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta)
      );
      camera.lookAt(0, 1.15, 0);

      // Smooth louver rotation for all 14 blades
      const targetRad = (state.angle * Math.PI) / 180;
      if (Math.abs(currentAngleRad - targetRad) > 0.001) {
        currentAngleRad += (targetRad - currentAngleRad) * 0.14;
        for (let i = 0; i < louvers.length; i++) {
          louvers[i].rotation.z = currentAngleRad;
        }
        applyEveningMode(currentNightBlend);
      }

      // Smooth Zip screen deployment
      const targetZip = state.zip ? 0.88 : 0;
      if (Math.abs(currentZipProgress - targetZip) > 0.002) {
        currentZipProgress += (targetZip - currentZipProgress) * 0.1;
        applyZipProgress(currentZipProgress);
      }

      // Smooth Evening LED transition
      const targetNight = state.led ? 1 : 0;
      if (Math.abs(currentNightBlend - targetNight) > 0.002) {
        currentNightBlend += (targetNight - currentNightBlend) * 0.09;
        applyEveningMode(currentNightBlend);
      }

      renderer.render(scene, camera);
    }
    animate();

    return {
      rebuild: buildPergola,
      updateMaterial,
      resetCamera: () => {
        orbit.targetTheta = 0.82;
        orbit.targetPhi = 1.08;
        orbit.targetRadius = 12.2;
      },
      zoom: (delta) => {
        orbit.targetRadius = Math.max(7.2, Math.min(18.5, orbit.targetRadius + delta));
      }
    };
  })();

  /* --------------------------------------------------------------------------
     6. Synchronize UI, Telemetry, Fallback SVG & A4 Technical Datasheet
     -------------------------------------------------------------------------- */
  function describeAngle(deg) {
    if (deg <= 5) return 'Fermé étanche · Pluie';
    if (deg <= 55) return `Ombrage modulé · ${deg}°`;
    if (deg <= 100) return `Ventilation naturelle · ${deg}°`;
    return `Soleil maximal · ${deg}°`;
  }

  function syncUI() {
    const ral = RAL_FINISHES[state.ral];
    const p = computePricing();
    const wStr = state.width.toFixed(1).replace('.', ',');
    const dStr = state.depth.toFixed(1).replace('.', ',');
    const areaStr = p.area.toFixed(2).replace('.', ',');

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText('val-angle', `${state.angle}°`);
    setText('val-width', `${wStr} m`);
    setText('val-depth', `${dStr} m`);
    setText('val-surface', `${areaStr} m²`);
    setText('val-ral-name', ral.name);
    setText('val-price', `${formatEuro(p.min)} – ${formatEuro(p.max)}`);

    setText('tele-angle', `LAMES ${state.angle}°`);
    setText('tele-area', `${p.area.toFixed(1).replace('.', ',')} m²`);
    setText('tele-ral', ral.code);

    const sunDot = document.getElementById('sun-dot');
    if (sunDot) sunDot.classList.toggle('is-night', state.led);
    setText('hud-mode-text', state.led ? `Mode Soirée LED 3000K · ${state.angle}°` : describeAngle(state.angle));

    setText(
      'stage-struct-note',
      state.width >= 6.5
        ? '4 POTEAUX · POUTRE RENFORCÉE GRANDE PORTÉE'
        : '4 POTEAUX · PORTÉE LIBRE SANS RENFORT'
    );

    // Sync angle preset active states
    document.querySelectorAll('[data-angle]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.angle) === state.angle);
    });

    // Fallback SVG color sync
    const fbFrame = document.getElementById('fb-frame');
    if (fbFrame) fbFrame.setAttribute('stroke', ral.fbHex);

    // Options text
    const opts = [];
    if (state.led) opts.push('LED périmétrique 3000K');
    if (state.zip) opts.push('2 Stores Zip motorisés');
    const optsStr = opts.length ? opts.join(' · ') : 'Motorisation Somfy IO standard';

    // Contact summary sync
    setText(
      'contact-config-line',
      `${wStr} × ${dStr} m (${areaStr} m²) · Lames ${state.angle}° · ${ral.name}${opts.length ? ' · ' + optsStr : ''}`
    );
    setText('contact-config-price', `${formatEuro(p.min)} – ${formatEuro(p.max)} TTC posée`);

    // A4 Print Sheet sync
    setText('pt-date', new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }));
    setText('pt-dims', `${wStr} m × ${dStr} m (${areaStr} m²)`);
    setText('pt-angle', `${state.angle}° (course totale 0°–135°)`);
    setText('pt-ral', `${ral.name} — Qualicoat Classe 2`);
    setText('pt-opts', optsStr);
    setText('pt-price', `${formatEuro(p.min)} – ${formatEuro(p.max)} TTC`);
  }

  // Bind sliders
  const angleInput = document.getElementById('ctrl-angle');
  const widthInput = document.getElementById('ctrl-width');
  const depthInput = document.getElementById('ctrl-depth');

  if (angleInput) {
    angleInput.addEventListener('input', () => {
      state.angle = Number(angleInput.value);
      syncUI();
    });
  }

  document.querySelectorAll('[data-angle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.angle = Number(btn.dataset.angle);
      if (angleInput) angleInput.value = String(state.angle);
      syncUI();
    });
  });

  if (widthInput) {
    widthInput.addEventListener('input', () => {
      state.width = Number(widthInput.value);
      pergolaStudio.rebuild();
      syncUI();
    });
  }

  if (depthInput) {
    depthInput.addEventListener('input', () => {
      state.depth = Number(depthInput.value);
      pergolaStudio.rebuild();
      syncUI();
    });
  }

  // Bind RAL buttons
  document.querySelectorAll('[data-ral]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ral = btn.dataset.ral;
      document.querySelectorAll('[data-ral]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      pergolaStudio.updateMaterial();
      syncUI();
    });
  });

  // Bind LED & Zip toggles
  const optLed = document.getElementById('opt-led');
  const optZip = document.getElementById('opt-zip');
  if (optLed) {
    optLed.addEventListener('change', () => {
      state.led = optLed.checked;
      syncUI();
    });
  }
  if (optZip) {
    optZip.addEventListener('change', () => {
      state.zip = optZip.checked;
      syncUI();
    });
  }

  // HUD Camera controls
  const btnAuto = document.getElementById('btn-autorotate');
  if (btnAuto) {
    btnAuto.addEventListener('click', () => {
      state.autoRotate = !state.autoRotate;
      btnAuto.setAttribute('aria-pressed', String(state.autoRotate));
    });
  }
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnReset = document.getElementById('btn-reset-cam');
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => pergolaStudio.zoom(-1.8));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => pergolaStudio.zoom(1.8));
  if (btnReset) btnReset.addEventListener('click', () => pergolaStudio.resetCamera());

  const btnPrint = document.getElementById('btn-print-spec');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      syncUI();
      window.print();
    });
  }

  syncUI();

  /* --------------------------------------------------------------------------
     7. Contact Form Validation
     -------------------------------------------------------------------------- */
  const techForm = document.getElementById('tech-form');
  const techFeedback = document.getElementById('tech-feedback');
  if (techForm && techFeedback) {
    techForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = techForm.elements.name.value.trim();
      const phone = techForm.elements.phone.value.trim();
      const email = techForm.elements.email.value.trim();
      const city = techForm.elements.city.value.trim();
      if (!name || !phone || !email || !city) {
        techFeedback.textContent = 'Merci de renseigner votre nom, téléphone, e-mail et commune.';
        return;
      }
      techFeedback.textContent = `Demande de métré enregistrée pour ${city} (pergola ${state.width.toFixed(1).replace('.', ',')} × ${state.depth.toFixed(1).replace('.', ',')} m). Réponse sous 48h ouvrées.`;
      techForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     8. Subtle GSAP Motion (Safe Visibility)
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.protocol-grid li, .tech-table tr, .diptych-main, .diptych-detail').forEach((el) => {
      window.gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true
        }
      });
    });
  }
})();
