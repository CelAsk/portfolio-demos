(() => {
  'use strict';

  // 1. Show hub return link only when navigated from ?from=hub
  const params = new URLSearchParams(window.location.search);
  const hubReturn = document.getElementById('hub-return');
  if (hubReturn && params.get('from') === 'hub') {
    hubReturn.hidden = false;
  }

  // 2. Squarespace-style staggered scroll reveal (.preFade -> .fadeIn, 0.9s ease)
  const preFadeEls = Array.from(document.querySelectorAll('.preFade'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    preFadeEls.forEach(el => el.classList.add('fadeIn'));
  } else {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const rawDelay = parseFloat(el.dataset.delay || '0');
            // Clamp per-viewport stagger so scrolled sections feel crisp like Squarespace
            const delayMs = Math.min(rawDelay % 160, 140);
            el.style.transitionDelay = `${delayMs}ms`;
            el.classList.add('fadeIn');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 220px 0px' }
    );
    preFadeEls.forEach(el => observer.observe(el));
  }

  // 3. Subtle layered depth parallax on Hero mountain & Section 2 collage
  if (!reducedMotion) {
    const mountain = document.getElementById('hero-mountain');
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    let ticking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      if (mountain && scrollY < vh * 1.4) {
        mountain.style.transform = `translate3d(0, ${(scrollY * 0.08).toFixed(1)}px, 0)`;
      }

      if (window.innerWidth > 820) {
        parallaxEls.forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > -100 && rect.top < vh + 100) {
            const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
            const factor = parseFloat(el.dataset.parallax || '0');
            el.style.transform = `translate3d(0, ${(centerOffset * factor * 140).toFixed(1)}px, 0)`;
          }
        });
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 4. Quantity Steppers (Passes + T-Shirt)
  document.querySelectorAll('.qty-stepper').forEach(stepper => {
    const dec = stepper.querySelector('.qty-dec');
    const inc = stepper.querySelector('.qty-inc');
    const valEl = stepper.querySelector('.qty-val');
    let qty = 1;

    const sync = () => {
      valEl.textContent = String(qty);
      dec.disabled = qty <= 1;
    };

    dec.addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        sync();
      }
    });

    inc.addEventListener('click', () => {
      if (qty < 20) {
        qty += 1;
        sync();
      }
    });
  });

  // 5. Interactive Cart State & Slide-Over Drawer
  const cart = [];
  const cartCountEl = document.getElementById('cart-count');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsRoot = document.getElementById('cart-items-root');
  const cartFoot = document.getElementById('cart-foot');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const confirmMsg = document.getElementById('cart-confirm-msg');
  const toastEl = document.getElementById('sg-toast');

  const formatEUR = amount =>
    amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  const showToast = msg => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  };

  const openCart = () => {
    cartBackdrop.hidden = false;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    openCartBtn.setAttribute('aria-expanded', 'true');
  };

  const closeCart = () => {
    cartBackdrop.hidden = true;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    openCartBtn.setAttribute('aria-expanded', 'false');
  };

  const renderCart = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCountEl.textContent = String(totalCount);
    cartSubtotalEl.textContent = formatEUR(totalPrice);
    confirmMsg.hidden = true;

    if (cart.length === 0) {
      cartItemsRoot.innerHTML = '<p class="cart-empty">Votre panier est vide.</p>';
      cartFoot.hidden = true;
      return;
    }

    cartFoot.hidden = false;
    cartItemsRoot.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">${item.variant ? `Taille : ${item.variant} · ` : ''}Qté : ${item.qty}</div>
        </div>
        <div class="cart-item-right">
          <div class="cart-item-price">${formatEUR(item.price * item.qty)}</div>
          <button type="button" class="cart-remove-btn" data-remove="${idx}">Retirer</button>
        </div>
      </div>
    `
      )
      .join('');

    cartItemsRoot.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        cart.splice(Number(btn.dataset.remove), 1);
        renderCart();
      });
    });
  };

  const addItem = ({ id, name, price, qty, variant = '' }) => {
    const key = `${id}__${variant}`;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ key, id, name, price, qty, variant });
    }
    renderCart();
    showToast(`${qty} × ${name}${variant ? ` (${variant})` : ''} ajouté au panier.`);
  };

  // Pass cards "S'inscrire"
  document.querySelectorAll('.pass-card').forEach(card => {
    const btn = card.querySelector('.add-to-cart-trigger');
    btn.addEventListener('click', () => {
      const qty = parseInt(card.querySelector('.qty-val').textContent, 10) || 1;
      addItem({
        id: card.dataset.productId,
        name: card.dataset.productName,
        price: parseFloat(card.dataset.productPrice),
        qty
      });
    });
  });

  // T-Shirt presale "AJOUTER AU PANIER"
  const tshirtBlock = document.querySelector('.tshirt-block');
  const sizeSelect = document.getElementById('tshirt-size');
  const sizeError = document.getElementById('size-error');
  const tshirtAddBtn = document.getElementById('tshirt-add-btn');

  if (tshirtBlock && tshirtAddBtn) {
    sizeSelect.addEventListener('change', () => {
      if (sizeSelect.value) sizeError.hidden = true;
    });

    tshirtAddBtn.addEventListener('click', () => {
      if (!sizeSelect.value) {
        sizeError.hidden = false;
        sizeSelect.focus();
        return;
      }
      sizeError.hidden = true;
      const qty = parseInt(tshirtBlock.querySelector('.qty-val').textContent, 10) || 1;
      addItem({
        id: tshirtBlock.dataset.productId,
        name: tshirtBlock.dataset.productName,
        price: parseFloat(tshirtBlock.dataset.productPrice),
        qty,
        variant: sizeSelect.value
      });
    });
  }

  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && cartDrawer.classList.contains('is-open')) closeCart();
  });

  checkoutBtn.addEventListener('click', () => {
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    confirmMsg.textContent = `Pré-réservation enregistrée (${totalCount} article${totalCount > 1 ? 's' : ''}). Vos pass Singularity sont prêts pour la démonstration.`;
    confirmMsg.hidden = false;
  });
})();
