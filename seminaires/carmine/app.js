(() => {
  'use strict';

  // 1. Preserve ?from=hub across Carmine internal subpages & show hub return button
  const params = new URLSearchParams(window.location.search);
  const fromHub = params.get('from') === 'hub';
  const hubReturn = document.getElementById('hub-return');
  if (fromHub) {
    if (hubReturn) hubReturn.hidden = false;
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('..') || href.startsWith('http')) return;
      const [file, hash] = href.split('#');
      link.setAttribute('href', `${file}?from=hub${hash ? `#${hash}` : ''}`);
    });
  }

  // 2. Mobile menu toggle
  const burger = document.getElementById('mobile-burger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu) {
    const toggleMenu = open => {
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('is-open')));
    mobileMenu.querySelectorAll('[data-close-menu]').forEach(el => {
      el.addEventListener('click', () => toggleMenu(false));
    });
  }

  // 3. Scroll reveal + Animated Orchid Pink Marker Highlight
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = Array.from(document.querySelectorAll('.cm-reveal'));
  const highlightEls = Array.from(document.querySelectorAll('[data-highlight]'));

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-in'));
    highlightEls.forEach(el => el.classList.add('is-highlighted'));
  } else {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            const hl = entry.target.querySelector('[data-highlight]');
            if (hl) hl.classList.add('is-highlighted');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 240px 0px' }
    );
    revealEls.forEach(el => io.observe(el));
  }

  // 4. Pill Quantity Steppers
  document.querySelectorAll('.pill-stepper').forEach(stepper => {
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

  // 5. Shared LocalStorage Cart across Carmine pages (index, speakers, schedule)
  const STORAGE_KEY = 'carmine_demo_cart_v1';
  let cart = [];
  try {
    cart = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]') || [];
  } catch {
    cart = [];
  }

  const saveCart = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  };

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
  const toastEl = document.getElementById('cm-toast');

  const formatEUR = amount =>
    amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  const showToast = msg => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  };

  const renderCart = () => {
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(totalCount);
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatEUR(totalPrice);
    if (confirmMsg) confirmMsg.hidden = true;

    if (!cartItemsRoot || !cartFoot) return;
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
          <div class="cart-item-meta">Quantité : ${item.qty}</div>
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
        saveCart();
        renderCart();
      });
    });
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

  document.querySelectorAll('.ticket-card').forEach(card => {
    const btn = card.querySelector('.add-to-cart-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const qty = parseInt(card.querySelector('.qty-val').textContent, 10) || 1;
      const id = card.dataset.productId;
      const name = card.dataset.productName;
      const price = parseFloat(card.dataset.productPrice);
      const existing = cart.find(i => i.id === id);
      if (existing) existing.qty += qty;
      else cart.push({ id, name, price, qty });
      saveCart();
      renderCart();
      showToast(`${qty} × ${name} ajouté au panier.`);
    });
  });

  if (openCartBtn) openCartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && cartDrawer && cartDrawer.classList.contains('is-open')) closeCart();
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const totalCount = cart.reduce((s, i) => s + i.qty, 0);
      confirmMsg.textContent = `Merci ! Votre commande de ${totalCount} billet${totalCount > 1 ? 's' : ''} pour Carmine Design Fest 2027 est confirmée (mode démonstration).`;
      confirmMsg.hidden = false;
    });
  }

  renderCart();
})();
