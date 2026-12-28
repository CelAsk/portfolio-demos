'use strict';

(() => {
  /* ------------------------------------------------------------------------
     1. HUB FLOATING RETURN LINK (?from=hub)
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const hubLink = document.getElementById('hub-return');
  if (hubLink && params.get('from') === 'hub') {
    hubLink.hidden = false;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     2. NATIVE SCROLL & NON-BLOCKING GSAP MOTION (No Lenis wheel interception)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll('.reveal-snl').forEach((el) => {
      window.gsap.fromTo(
        el,
        { y: 18 },
        {
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true
          }
        }
      );
    });
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE THREE.JS WEBGL 3D WIREFRAME CONTOUR TERRAIN & SPHERE
     ------------------------------------------------------------------------ */
  const initWebGLHero = () => {
    const canvas = document.getElementById('snl-webgl');
    if (!canvas || typeof window.THREE === 'undefined') return;

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const heroEl = document.getElementById('hero');
    const getSize = () => ({
      w: heroEl ? heroEl.clientWidth : window.innerWidth,
      h: heroEl ? heroEl.clientHeight : window.innerHeight
    });

    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b132b, 0.036);

    const camera = new THREE.PerspectiveCamera(46, w / Math.max(h, 1), 0.1, 120);
    camera.position.set(0, 4.2, 14.5);
    camera.lookAt(0, 0.5, 0);

    // 1) Topographic Wireframe Contour Terrain Plane
    const planeGeo = new THREE.PlaneGeometry(34, 24, 52, 36);
    planeGeo.rotateX(-Math.PI / 2.25);

    const posAttr = planeGeo.attributes.position;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y =
        Math.sin(x * 0.28) * Math.cos(z * 0.32) * 1.15 +
        Math.sin((x + z) * 0.18) * 0.65;
      posAttr.setY(i, y);
      baseY[i] = y;
    }
    posAttr.needsUpdate = true;

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x3b4d7a,
      wireframe: true,
      transparent: true,
      opacity: 0.42
    });
    const terrain = new THREE.Mesh(planeGeo, terrainMat);
    terrain.position.set(0, -2.8, -1.5);
    scene.add(terrain);

    // 2) Suspended Geodesic Wireframe Sphere + Surgical Electric Violet Orbital Ring
    const sphereGroup = new THREE.Group();
    sphereGroup.position.set(4.6, 1.35, -1.2);

    const icoGeo = new THREE.IcosahedronGeometry(3.25, 2);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x8f00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    sphereGroup.add(icoMesh);

    const innerGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xcbd1de,
      wireframe: true,
      transparent: true,
      opacity: 0.34
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sphereGroup.add(innerMesh);

    const ringGeo = new THREE.RingGeometry(4.1, 4.14, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8f00ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    ring.rotation.y = 0.25;
    sphereGroup.add(ring);

    scene.add(sphereGroup);

    // Pointer tracking with smooth damping
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const onPointerMove = (clientX, clientY) => {
      pointer.targetX = (clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.targetY = (clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    window.addEventListener('pointermove', (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches && e.touches[0]) {
          onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );

    const handleResize = () => {
      const sz = getSize();
      camera.aspect = sz.w / Math.max(sz.h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(sz.w, sz.h, false);
      sphereGroup.position.x = sz.w < 820 ? 1.4 : 4.6;
      sphereGroup.scale.setScalar(sz.w < 820 ? 0.72 : 1);
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    const clock = new THREE.Clock();
    let isHeroVisible = true;
    if ('IntersectionObserver' in window && heroEl) {
      const obs = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.01 }
      );
      obs.observe(heroEl);
    }

    const renderOnce = (elapsed) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Subtle live wave modulation on terrain vertices
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const wave = Math.sin(x * 0.34 + elapsed * 0.65) * Math.cos(z * 0.3 + elapsed * 0.45) * 0.38;
        posAttr.setY(i, baseY[i] + wave);
      }
      posAttr.needsUpdate = true;

      icoMesh.rotation.y = elapsed * 0.14 + pointer.x * 0.55;
      icoMesh.rotation.x = elapsed * 0.08 + pointer.y * 0.35;
      innerMesh.rotation.y = -elapsed * 0.2 + pointer.x * 0.3;
      ring.rotation.z = elapsed * 0.12;

      camera.position.x = pointer.x * 1.15;
      camera.position.y = 4.2 - pointer.y * 0.7;
      camera.lookAt(0, 0.35, 0);

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderOnce(0);
      return;
    }

    const animate = () => {
      window.requestAnimationFrame(animate);
      if (!isHeroVisible) return;
      renderOnce(clock.getElapsedTime());
    };
    animate();
  };

  initWebGLHero();

  /* ------------------------------------------------------------------------
     4. LIVE TICKING COUNTDOWN TO 18 NOV 2027 08:30 CET
     ------------------------------------------------------------------------ */
  const targetMs = new Date('2027-11-18T08:30:00+01:00').getTime();
  const cdEl = document.getElementById('snl-cd');
  const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tickCountdown = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (cdEl) {
      cdEl.textContent = `${String(d).padStart(3, '0')}J : ${pad2(h)}H : ${pad2(m)}M : ${pad2(s)}S`;
    }
  };
  tickCountdown();
  window.setInterval(tickCountdown, 1000);

  /* ------------------------------------------------------------------------
     5. MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const burgerBtn = document.getElementById('snl-burger');
  const drawer = document.getElementById('snl-mobile-drawer');
  const drawerClose = document.getElementById('snl-drawer-close');

  const setDrawerOpen = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (burgerBtn) burgerBtn.setAttribute('aria-expanded', String(open));
  };

  if (burgerBtn) burgerBtn.addEventListener('click', () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setDrawerOpen(false);
    });
  }
  document.querySelectorAll('[data-snl-close]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     6. AGENDA ROOM FILTER (Auditorium Vauban / Lab EuraTechnologies)
     ------------------------------------------------------------------------ */
  const roomTabs = document.querySelectorAll('.room-tab');
  const agendaRows = document.querySelectorAll('.agenda-row');

  roomTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const room = tab.dataset.room;
      roomTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      agendaRows.forEach((row) => {
        row.classList.toggle('is-hidden', room !== 'all' && row.dataset.room !== room);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. INTERACTIVE TICKET PASS CONFIGURATOR + QR SVG + .ICS EXPORT
     ------------------------------------------------------------------------ */
  const tierConfig = {
    dirigeant: { label: 'PASS DIRIGEANT', unitPrice: 690, maxQty: 10 },
    equipe: { label: 'PASS ÉQUIPE (×3)', unitPrice: 1650, maxQty: 6 },
    presse: { label: 'PASS PRESSE', unitPrice: 0, maxQty: 1 }
  };

  let activeTier = 'dirigeant';
  let quantity = 1;
  let issuedPass = null;

  const tierCards = document.querySelectorAll('.tier-card');
  const qtyControl = document.getElementById('qty-control');
  const qtyValEl = document.getElementById('qty-value');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const priceHtEl = document.getElementById('price-ht');
  const priceTvaEl = document.getElementById('price-tva');
  const priceTtcEl = document.getElementById('price-ttc');

  const formatEur = (val) =>
    val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  const syncPricing = () => {
    const cfg = tierConfig[activeTier];
    if (quantity > cfg.maxQty) quantity = cfg.maxQty;
    if (quantity < 1) quantity = 1;

    if (qtyValEl) qtyValEl.textContent = String(quantity);
    if (qtyControl) qtyControl.style.opacity = cfg.unitPrice === 0 ? '0.45' : '1';

    const ht = cfg.unitPrice * quantity;
    const tva = ht * 0.2;
    const ttc = ht + tva;

    if (priceHtEl) priceHtEl.textContent = formatEur(ht);
    if (priceTvaEl) priceTvaEl.textContent = formatEur(tva);
    if (priceTtcEl) priceTtcEl.textContent = ht === 0 ? 'Offert (vérifié)' : formatEur(ttc);
  };

  tierCards.forEach((card) => {
    card.addEventListener('click', () => {
      activeTier = card.dataset.tier;
      tierCards.forEach((c) => {
        const sel = c === card;
        c.classList.toggle('is-selected', sel);
        c.setAttribute('aria-checked', String(sel));
      });
      if (activeTier === 'presse') quantity = 1;
      syncPricing();
    });
  });

  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      if (activeTier === 'presse') return;
      quantity = Math.max(1, quantity - 1);
      syncPricing();
    });
  }

  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      if (activeTier === 'presse') return;
      quantity = Math.min(tierConfig[activeTier].maxQty, quantity + 1);
      syncPricing();
    });
  }

  syncPricing();

  // Deterministic SVG QR generator with Navy modules & surgical Violet finder cores
  const buildSnlQrSvg = (seedText) => {
    const size = 21;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));
    const accent = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || center;
          if (center) accent[r0 + r][c0 + c] = true;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isReserved = (r, c) =>
      (r < 8 && c < 8) ||
      (r < 8 && c >= size - 8) ||
      (r >= size - 8 && c < 8) ||
      r === 6 ||
      c === 6;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isReserved(r, c)) continue;
        hash ^= (r * 37 + c * 19) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 28) % 2 === 0;
      }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          const fill = accent[r][c] ? '#8F00FF' : '#0B132B';
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="${fill}"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ${seedText}"><rect width="${size}" height="${size}" fill="#FFFFFF"/>${rects}</svg>`;
  };

  const passForm = document.getElementById('snl-pass-form');
  const formError = document.getElementById('snl-form-error');
  const issuedPanel = document.getElementById('snl-issued-pass');
  const resetPassBtn = document.getElementById('snl-reset-pass');
  const downloadIcsBtn = document.getElementById('snl-download-ics');

  if (passForm) {
    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('snl-name').value.trim();
      const role = document.getElementById('snl-role').value.trim();
      const company = document.getElementById('snl-company').value.trim();
      const email = document.getElementById('snl-email').value.trim();
      const roomPref = document.getElementById('snl-room-pref').value;

      if (!name || !role || !company || !email.includes('@')) {
        if (formError) {
          formError.textContent = 'Merci de compléter votre nom, fonction, organisation et courriel professionnel.';
          formError.hidden = false;
        }
        return;
      }

      if (formError) formError.hidden = true;

      const cfg = tierConfig[activeTier];
      const ttc = cfg.unitPrice * quantity * 1.2;
      const totalLabel = cfg.unitPrice === 0 ? 'Accréditation Presse (0 €)' : `${formatEur(ttc)} TTC (×${quantity})`;
      const numCode = (Math.abs(Array.from(name + company).reduce((a, c) => (a * 33 + c.charCodeAt(0)) | 0, 5381)) % 9000) + 1000;
      const badgeId = `SNL-27-${numCode}`;

      issuedPass = { name, role, company, email, roomPref, tierLabel: cfg.label, totalLabel, badgeId };

      document.getElementById('out-tier').textContent = cfg.label;
      document.getElementById('out-id').textContent = badgeId;
      document.getElementById('out-name').textContent = name;
      document.getElementById('out-org').textContent = `${role} · ${company}`;
      document.getElementById('out-total').textContent = totalLabel;
      document.getElementById('out-qr').innerHTML = buildSnlQrSvg(`${badgeId}|${name}|${cfg.label}`);

      passForm.hidden = true;
      if (issuedPanel) issuedPanel.hidden = false;
    });
  }

  if (resetPassBtn) {
    resetPassBtn.addEventListener('click', () => {
      if (issuedPanel) issuedPanel.hidden = true;
      if (passForm) passForm.hidden = false;
    });
  }

  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener('click', () => {
      const holder = issuedPass ? `${issuedPass.name} (${issuedPass.badgeId} · ${issuedPass.tierLabel})` : 'Participant SNL.';
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//SNL Sommet Industrie IA Lille//FR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:${issuedPass ? issuedPass.badgeId : 'SNL-27'}@sommet-nord-lille.fr`,
        'DTSTAMP:20261228T120000Z',
        'DTSTART:20271118T073000Z',
        'DTEND:20271118T193000Z',
        'SUMMARY:SNL. — Sommet Industrie & IA du Nord · Lille',
        'LOCATION:Lille Grand Palais, 1 Boulevard des Cités Unies, 59777 Lille, France',
        `DESCRIPTION:Accréditation : ${holder}. Accueil café dès 08h30, keynote d'ouverture Auditorium Vauban à 09h00.`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sommet-nord-lille-2027.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawerOpen(false);
    }
  });
})();
