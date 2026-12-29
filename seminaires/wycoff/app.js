(() => {
  'use strict';

  // 1. Preserve ?from=hub between index.html and rsvp.html & show hub return button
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

  // 2. Squarespace scroll-back transparent header behavior
  const header = document.getElementById('site-header');
  if (header) {
    let lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        const goingDown = y > lastY && y > 120;
        header.classList.toggle('is-hidden', goingDown);
        header.classList.toggle('is-scrolled', y > 40);
        lastY = y;
      },
      { passive: true }
    );
  }

  // 3. RSVP Form validation & confirmation
  const form = document.getElementById('wycoff-rsvp-form');
  const errorEl = document.getElementById('rsvp-error');
  const successBox = document.getElementById('rsvp-success');
  const successText = document.getElementById('rsvp-success-text');

  if (form && successBox && successText) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const first = document.getElementById('rsvp-first').value.trim();
      const last = document.getElementById('rsvp-last').value.trim();
      const email = document.getElementById('rsvp-email').value.trim();
      const phone = document.getElementById('rsvp-phone').value.trim();
      const attending = document.getElementById('rsvp-attending').value;
      const guest = document.getElementById('rsvp-guest').value.trim();

      if (!first || !last || !email || !phone || !attending || !guest) {
        errorEl.textContent = 'Veuillez renseigner tous les champs obligatoires avant d’envoyer votre RSVP.';
        errorEl.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = 'Veuillez saisir une adresse e-mail valide.';
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;
      form.hidden = true;
      const statusCopy =
        attending === 'Oui'
          ? `Votre présence est confirmée, ${first} ${last} (${phone} · ${guest}) — rendez-vous jeudi 17 décembre de 19 h à minuit au Pavillon des Arts pour la soirée de fin d’année Solis !`
          : attending === 'Non'
            ? `Merci pour votre retour, ${first} ${last}. Votre absence a bien été transmise à l’équipe organisatrice de la soirée Solis.`
            : `Merci ${first} ${last}, votre statut (« À confirmer ») a bien été enregistré pour la soirée de fin d’année Solis.`;
      successText.textContent = statusCopy;
      successBox.hidden = false;
    });
  }
})();
