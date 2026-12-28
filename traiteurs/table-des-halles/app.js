/* ==========================================================================
   TABLE DES HALLES — Live B2B Corporate Event Order Builder & Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Hub Back Link Visibility ---------- */
  const params = new URLSearchParams(window.location.search);
  const hubLink = document.getElementById('hub-back-link');
  if (hubLink && params.get('from') === 'hub') {
    hubLink.hidden = false;
  }

  /* ---------- 2. Mobile Drawer ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  /* ---------- 3. Live B2B Corporate Order Builder ---------- */
  const productRows = Array.from(document.querySelectorAll('.product-row'));
  const deliveryZoneSelect = document.getElementById('delivery-zone');
  const deliveryDateInput = document.getElementById('delivery-date');
  const slotBtns = document.querySelectorAll('#slot-pills .slot-btn');

  const companyInput = document.getElementById('b2b-company');
  const contactInput = document.getElementById('b2b-contact');
  const poInput = document.getElementById('b2b-po');

  // Output references
  const headerTotalHt = document.getElementById('header-total-ht');
  const quoteDateNow = document.getElementById('quote-date-now');
  const outZone = document.getElementById('out-zone');
  const outSlot = document.getElementById('out-slot');
  const outCompanyRow = document.getElementById('out-company-row');
  const outCompany = document.getElementById('out-company');
  const outContactRow = document.getElementById('out-contact-row');
  const outContact = document.getElementById('out-contact');

  const outTotalPortions = document.getElementById('out-total-portions');
  const outPerPerson = document.getElementById('out-per-person');
  const quoteTbody = document.getElementById('quote-tbody');
  const emptyOrderMsg = document.getElementById('empty-order-msg');

  const outSubHt = document.getElementById('out-sub-ht');
  const outDeliveryHt = document.getElementById('out-delivery-ht');
  const outTotalHt = document.getElementById('out-total-ht');
  const outTva = document.getElementById('out-tva');
  const outTotalTtc = document.getElementById('out-total-ttc');

  // Sticky bar references
  const stickyBar = document.getElementById('sticky-bar');
  const stickyQty = document.getElementById('sticky-qty');
  const stickyPp = document.getElementById('sticky-pp');
  const stickyHt = document.getElementById('sticky-ht');
  const stickyTtc = document.getElementById('sticky-ttc');

  let selectedSlot = '11h30 — 12h30';
  let currentTotalPortions = 0;
  let hasModifiedOrder = false;
  let isBuilderInView = false;

  const builderSection = document.getElementById('commande');

  function updateStickyBarVisibility() {
    if (!stickyBar) return;
    const pastHero = window.scrollY > 420;
    const shouldShow = currentTotalPortions > 0 && (pastHero || isBuilderInView || hasModifiedOrder);
    stickyBar.classList.toggle('is-hidden', !shouldShow);
  }

  if (builderSection && typeof window.IntersectionObserver === 'function') {
    const builderObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isBuilderInView = entry.isIntersecting;
        });
        updateStickyBarVisibility();
      },
      { threshold: 0.05 }
    );
    builderObserver.observe(builderSection);
  }
  window.addEventListener('scroll', updateStickyBarVisibility, { passive: true });

  // Default date to +3 days
  if (deliveryDateInput) {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    deliveryDateInput.value = d.toISOString().slice(0, 10);
  }

  if (quoteDateNow) {
    quoteDateNow.textContent = new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(new Date());
  }

  function formatEuro(val) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  }

  function clampQty(raw) {
    const n = parseInt(raw, 10);
    if (Number.isNaN(n) || n < 0) return 0;
    return Math.min(n, 500);
  }

  function computeOrder() {
    let subHt = 0;
    let totalPortions = 0;
    const activeLines = [];

    productRows.forEach((row) => {
      const input = row.querySelector('.qty-input');
      const qty = clampQty(input ? input.value : 0);
      if (input && String(qty) !== input.value) {
        input.value = String(qty);
      }

      row.classList.toggle('has-qty', qty > 0);

      if (qty > 0) {
        const name = row.dataset.name;
        const unit = Number(row.dataset.price || 0);
        const lineHt = qty * unit;
        subHt += lineHt;
        totalPortions += qty;
        activeLines.push({ name, qty, unit, lineHt });
      }
    });

    // Delivery calculation
    let deliveryFee = 0;
    let zoneLabel = "Lyon Presqu'île & Part-Dieu";
    let freeDelivery = false;

    if (deliveryZoneSelect) {
      const opt = deliveryZoneSelect.options[deliveryZoneSelect.selectedIndex];
      const baseFee = Number(opt.value || 0);
      const freeThreshold = Number(opt.dataset.freeOver || 0);
      zoneLabel = opt.dataset.label || opt.textContent;

      if (totalPortions === 0 || baseFee === 0) {
        deliveryFee = 0;
      } else if (freeThreshold > 0 && subHt >= freeThreshold) {
        deliveryFee = 0;
        freeDelivery = true;
      } else {
        deliveryFee = baseFee;
      }
    }

    const totalHt = subHt + deliveryFee;
    const tva10 = totalHt * 0.10;
    const totalTtc = totalHt + tva10;
    const perPersonHt = totalPortions > 0 ? totalHt / totalPortions : 0;

    // Render table
    if (quoteTbody && emptyOrderMsg) {
      if (activeLines.length === 0) {
        quoteTbody.innerHTML = '';
        emptyOrderMsg.hidden = false;
      } else {
        emptyOrderMsg.hidden = true;
        quoteTbody.innerHTML = activeLines
          .map(
            (l) => `
            <tr>
              <td>${l.name}</td>
              <td class="num">${l.qty}</td>
              <td class="num">${formatEuro(l.lineHt)}</td>
            </tr>`
          )
          .join('');
      }
    }

    // Metadata
    if (outZone) outZone.textContent = zoneLabel;
    if (outSlot) {
      const dateStr = deliveryDateInput && deliveryDateInput.value
        ? new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(new Date(deliveryDateInput.value + 'T12:00:00'))
        : '';
      outSlot.textContent = dateStr ? `${dateStr} · ${selectedSlot}` : selectedSlot;
    }

    const compVal = companyInput ? companyInput.value.trim() : '';
    const contactVal = [contactInput ? contactInput.value.trim() : '', poInput ? poInput.value.trim() : '']
      .filter(Boolean)
      .join(' · ');

    if (outCompanyRow && outCompany) {
      outCompanyRow.hidden = !compVal;
      outCompany.textContent = compVal;
    }
    if (outContactRow && outContact) {
      outContactRow.hidden = !contactVal;
      outContact.textContent = contactVal;
    }

    // Figures
    if (outTotalPortions) {
      outTotalPortions.textContent =
        totalPortions > 0 ? `${totalPortions} portions au total` : 'Aucune sélection';
    }
    if (outPerPerson) outPerPerson.textContent = `${formatEuro(perPersonHt)} HT`;
    if (outSubHt) outSubHt.textContent = formatEuro(subHt);
    if (outDeliveryHt) {
      if (totalPortions === 0) {
        outDeliveryHt.textContent = '0,00 €';
      } else if (deliveryFee === 0) {
        outDeliveryHt.textContent = freeDelivery ? 'Offert (seuil atteint)' : 'Offert';
      } else {
        outDeliveryHt.textContent = formatEuro(deliveryFee);
      }
    }
    if (outTotalHt) outTotalHt.textContent = formatEuro(totalHt);
    if (outTva) outTva.textContent = formatEuro(tva10);
    if (outTotalTtc) outTotalTtc.textContent = formatEuro(totalTtc);
    if (headerTotalHt) headerTotalHt.textContent = `${Math.round(totalHt)} € HT`;

    // Sticky bar update
    currentTotalPortions = totalPortions;
    updateStickyBarVisibility();
    if (stickyQty) stickyQty.textContent = `${totalPortions} portions`;
    if (stickyPp) stickyPp.textContent = `${formatEuro(perPersonHt)} HT / pers.`;
    if (stickyHt) stickyHt.textContent = `${formatEuro(totalHt)} HT`;
    if (stickyTtc) stickyTtc.textContent = `${formatEuro(totalTtc)} TTC`;
  }

  // Bind steppers & quick-add buttons
  productRows.forEach((row) => {
    const input = row.querySelector('.qty-input');
    const minVal = Number(row.dataset.min || 1);

    row.querySelectorAll('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = clampQty(input.value);
        if (btn.dataset.action === 'inc') {
          input.value = String(current === 0 ? minVal : Math.min(current + 5, 500));
        } else {
          const next = current - 5;
          input.value = String(next < minVal ? 0 : next);
        }
        hasModifiedOrder = true;
        computeOrder();
      });
    });

    row.querySelectorAll('.q-add').forEach((btn) => {
      btn.addEventListener('click', () => {
        const add = Number(btn.dataset.add || 10);
        const current = clampQty(input.value);
        input.value = String(Math.min(current + add, 500));
        hasModifiedOrder = true;
        computeOrder();
      });
    });

    if (input) {
      input.addEventListener('input', () => {
        hasModifiedOrder = true;
        computeOrder();
      });
    }
  });

  // Scenario presets
  const PRESETS = {
    comex: { comex: 18, coffret: 18, cocktail: 0, atelier: 0 },
    cocktail: { comex: 0, coffret: 0, cocktail: 60, atelier: 30 }
  };

  document.querySelectorAll('.preset-chip[data-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cfg = PRESETS[chip.dataset.preset];
      if (!cfg) return;
      productRows.forEach((row) => {
        const input = row.querySelector('.qty-input');
        const id = row.dataset.id;
        if (input && Object.prototype.hasOwnProperty.call(cfg, id)) {
          input.value = String(cfg[id]);
        }
      });
      hasModifiedOrder = true;
      computeOrder();
    });
  });

  const resetBtn = document.getElementById('btn-reset-order');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      productRows.forEach((row) => {
        const input = row.querySelector('.qty-input');
        if (input) input.value = '0';
      });
      hasModifiedOrder = true;
      computeOrder();
    });
  }

  // Delivery zone, date, slots, company meta
  if (deliveryZoneSelect) deliveryZoneSelect.addEventListener('change', computeOrder);
  if (deliveryDateInput) deliveryDateInput.addEventListener('change', computeOrder);

  slotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSlot = btn.dataset.slot;
      slotBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      computeOrder();
    });
  });

  [companyInput, contactInput, poInput].forEach((el) => {
    if (el) el.addEventListener('input', computeOrder);
  });

  // Print Express B2B Quote A4
  const printBtns = [
    document.getElementById('btn-print-quote'),
    document.getElementById('sticky-print-btn')
  ];
  printBtns.forEach((btn) => {
    if (btn) {
      btn.addEventListener('click', () => {
        window.print();
      });
    }
  });

  // Pre-order validation message
  const validateBtn = document.getElementById('btn-validate-order');
  const quoteConfirm = document.getElementById('quote-confirm');
  if (validateBtn && quoteConfirm) {
    validateBtn.addEventListener('click', () => {
      const totalPortions = productRows.reduce((sum, row) => {
        const input = row.querySelector('.qty-input');
        return sum + clampQty(input ? input.value : 0);
      }, 0);

      quoteConfirm.hidden = false;
      if (totalPortions === 0) {
        quoteConfirm.textContent = 'Ajoutez au moins une gamme pour réserver un créneau de livraison.';
        return;
      }
      const refNum = Math.floor(1000 + Math.random() * 9000);
      quoteConfirm.textContent = `Option enregistrée sous la référence TDH-2027-${refNum} (${totalPortions} portions, créneau ${selectedSlot}). Notre bureau B2B Lyon Presqu’île confirme votre bon de commande sous 2 heures.`;
    });
  }

  computeOrder();

  /* ---------- 4. Lenis Smooth Scroll & GSAP Motion ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => {
    if (prefersReduced) return;

    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      window.gsap.from('.hero-main-block > *', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform'
      });

      document.querySelectorAll('.reveal-item').forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          }
        );
      });
    }
  });
})();
