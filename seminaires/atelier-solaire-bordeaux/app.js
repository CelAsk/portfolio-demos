(function () {
  'use strict';

  /* ---------- Conditional Hub Back Button ---------- */
  function initHubBackButton() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('from') === 'hub') {
      const link = document.createElement('a');
      link.href = '../../index.html?niche=seminaires';
      link.className = 'hub-back-btn';
      link.textContent = '\u2190 Retour au portfolio';
      document.body.appendChild(link);
    }
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Parcours 48h ---------- */
  const PARCOURS = {
    day1: [
      {
        hour: '10h00',
        place: 'Cour d\'Honneur',
        title: 'Accueil café & viennoiseries girondines',
        desc: 'Arrivée des navettes privées depuis la gare Bordeaux Saint-Jean et remise du carnet de séjour.'
      },
      {
        hour: '10h30',
        place: 'L\'Orangerie',
        title: 'Plénière stratégique 2027–2028',
        desc: 'Ouverture par Camille Delmas et Antoine Larcher : perspectives commerciales, lancement de la collection automne et programme partenaires.'
      },
      {
        hour: '12h45',
        place: 'Terrasse des Cyprès',
        title: 'Déjeuner de saison en plein air',
        desc: 'Cuisine du marché signée par le chef résident du domaine, face aux premiers rangs de merlot.'
      },
      {
        hour: '14h30',
        place: 'Coteaux & Chais',
        title: 'Expériences Team Building au choix',
        desc: 'Rallye 2CV dans les vignes de Saint-Émilion, assemblage d\'une cuvée privée au chai ou atelier accords mets & vins en équipe.'
      },
      {
        hour: '17h30',
        place: 'Chai à Barriques',
        title: 'Dégustation Grand Cru commentée',
        desc: 'Verticale de trois millésimes du Château de la Pierrière animée par Sébastien Bardeau (alternative infusions botaniques & jus de raisin de parcelle).'
      },
      {
        hour: '20h00',
        place: 'Cour d\'Honneur',
        title: 'Dîner aux chandelles dans la cour',
        desc: 'Grande tablée d\'été sous les pierres blondes, musique acoustique et remise des distinctions partenaires.'
      }
    ],
    day2: [
      {
        hour: '08h30',
        place: 'Salon des Colonnes',
        title: 'Petit-déjeuner au château',
        desc: 'Produits fermiers de Dordogne et cafés de spécialité avant la reprise des travaux.'
      },
      {
        hour: '09h30',
        place: 'L\'Orangerie',
        title: 'Conférence invitée : L\'expérience client en 2027',
        desc: 'Restitution de l\'étude menée par Hélène Marceau suivie d\'un échange ouvert avec les directeurs régionaux.'
      },
      {
        hour: '11h00',
        place: 'Salons du Parc',
        title: 'Tables rondes régionales & plans d\'action',
        desc: 'Quatre cercles d\'échanges par bassin géographique pour définir les priorités terrain du second semestre.'
      },
      {
        hour: '13h00',
        place: 'Table du Chai',
        title: 'Déjeuner de clôture & restitution',
        desc: 'Synthèse conviviale des engagements communs et remise des bouteilles assemblées la veille.'
      },
      {
        hour: '15h15',
        place: 'Grille d\'Honneur',
        title: 'Départ des navettes vers Bordeaux Saint-Jean',
        desc: 'Arrivée prévue en gare à 16h00 pour les correspondances TGV vers Paris, Lyon et Lille.'
      }
    ]
  };

  function initParcours() {
    const timelineEl = document.getElementById('parcours-timeline');
    const tabs = document.querySelectorAll('.parcours-tab');
    if (!timelineEl) return;

    function renderDay(key) {
      const items = PARCOURS[key] || [];
      timelineEl.innerHTML = items
        .map(
          (item) => `
          <article class="timeline-item">
            <div class="timeline-hour">${item.hour}</div>
            <div>
              <span class="timeline-place">${item.place}</span>
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
          </article>`
        )
        .join('');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        renderDay(tab.dataset.day);
      });
    });

    renderDay('day1');
  }

  /* ---------- Activities & Live Capacity ---------- */
  const ACTIVITIES = [
    {
      id: 'rallye-2cv',
      name: 'Rallye Vignoble en 2CV',
      desc: 'Parcours d\'orientation par équipages de 4 sur les routes de Saint-Émilion et Pomerol, étapes patrimoine et photo.',
      capacity: 24,
      taken: 17
    },
    {
      id: 'assemblage-cuvee',
      name: 'Assemblage de Cuvée Privée',
      desc: 'Création de votre propre assemblage Merlot / Cabernet Franc au chai, mise en bouteille et étiquetage d\'équipe.',
      capacity: 22,
      taken: 14
    },
    {
      id: 'accords-mets-vins',
      name: 'Atelier Accords Mets & Vins',
      desc: 'Dégustation sensorielle conduite avec le chef et le maître de chai (options accords sans alcool incluses).',
      capacity: 19,
      taken: 16
    }
  ];

  let selectedActivityId = ACTIVITIES[0].id;
  let committedActivityId = null;
  let currentBooking = null;

  function remainingFor(act) {
    const extra = committedActivityId === act.id ? 1 : 0;
    return Math.max(0, act.capacity - act.taken - extra);
  }

  function renderActivities() {
    const grid = document.getElementById('activity-grid');
    if (!grid) return;

    grid.innerHTML = ACTIVITIES.map((act) => {
      const isSelected = act.id === selectedActivityId;
      const rem = remainingFor(act);
      const occupied = act.capacity - rem;
      const pct = Math.min(100, Math.round((occupied / act.capacity) * 100));
      const scarce = rem <= 4;

      return `
        <label class="activity-card ${isSelected ? 'is-selected' : ''}">
          <input type="radio" name="activity" value="${act.id}" ${isSelected ? 'checked' : ''}>
          <span>
            <span class="activity-name">${act.name}</span>
            <span class="activity-desc">${act.desc}</span>
          </span>
          <span class="activity-gauge">
            <span class="gauge-label ${scarce ? 'is-scarce' : ''}">${rem} / ${act.capacity} places</span>
            <span class="gauge-track">
              <span class="gauge-fill ${scarce ? 'is-scarce' : ''}" style="width: ${pct}%"></span>
            </span>
          </span>
        </label>
      `;
    }).join('');

    grid.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        selectedActivityId = radio.value;
        renderActivities();
      });
    });
  }

  /* ---------- ICS Export ---------- */
  function escapeIcs(text) {
    return String(text)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function downloadVeraIcs(booking) {
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const desc = [
      `Référence : ${booking.ref}`,
      `Invité : ${booking.firstName} ${booking.lastName} — ${booking.region}`,
      `Activité Team Building : ${booking.activityName} (${booking.team})`,
      `Dégustation : ${booking.beverage}`,
      `Hébergement : ${booking.roomSummary}`,
      `Transfert : ${booking.transfer}`
    ].join('\\n');

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Maison Vera//Rencontres Saint-Emilion 2027//FR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${booking.ref}@maison-vera.fr`,
      `DTSTAMP:${nowStamp}`,
      'DTSTART:20270522T080000Z',
      'DTEND:20270523T140000Z',
      'SUMMARY:Rencontres Commerciales Maison Véra — Saint-Émilion',
      `LOCATION:${escapeIcs('Château de la Pierrière, 33330 Saint-Émilion')}`,
      `DESCRIPTION:${desc}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maison-vera-saint-emilion-2027-${booking.ref.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ---------- RSVP Handling ---------- */
  function initRsvp() {
    const form = document.getElementById('vera-rsvp-form');
    const roomSelect = document.getElementById('v-room');
    const roommateField = document.getElementById('roommate-field');
    const errorEl = document.getElementById('vera-error');
    const standby = document.getElementById('invitation-standby');
    const card = document.getElementById('invitation-card');
    if (!form) return;

    renderActivities();

    roomSelect.addEventListener('change', () => {
      const isShared = roomSelect.value.toLowerCase().includes('partagée');
      roommateField.hidden = !isShared;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const firstName = form.firstName.value.trim();
      const lastName = form.lastName.value.trim();
      const email = form.email.value.trim();
      const region = form.region.value.trim();
      const beverage = form.beverage.value;
      const allergies = form.allergies.value.trim() || 'Aucune précision particulière';
      const room = form.room.value;
      const roommate = form.roommate ? form.roommate.value.trim() : '';
      const transfer = form.transfer.value;
      const teamInput = form.querySelector('input[name="team"]:checked');
      const team = teamInput ? teamInput.value : 'Affectation libre';

      const errs = [];
      if (!firstName || !lastName) errs.push('Merci d\'indiquer votre prénom et votre nom.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errs.push('Merci de renseigner un e-mail professionnel valide.');
      }
      if (!region) errs.push('Merci de sélectionner votre direction régionale ou statut partenaire.');

      if (errs.length > 0) {
        errorEl.textContent = errs.join(' ');
        errorEl.hidden = false;
        return;
      }

      committedActivityId = selectedActivityId;
      renderActivities();

      const activityObj = ACTIVITIES.find((a) => a.id === committedActivityId) || ACTIVITIES[0];
      const seed = (firstName + lastName + email).split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 100);
      const ref = `MV-SE-${(seed % 899) + 100}`;
      const roomSummary = roommate && room.toLowerCase().includes('partagée') ? `${room} (${roommate})` : room;

      currentBooking = {
        ref,
        firstName,
        lastName,
        email,
        region,
        activityName: activityObj.name,
        team,
        beverage,
        allergies,
        roomSummary,
        transfer
      };

      document.getElementById('conf-ref').textContent = ref;
      document.getElementById('conf-name').textContent = `${firstName} ${lastName}`;
      document.getElementById('conf-region').textContent = region;
      document.getElementById('conf-activity').textContent = activityObj.name;
      document.getElementById('conf-team').textContent = team;
      document.getElementById('conf-beverage').textContent = beverage;
      document.getElementById('conf-allergies').textContent = allergies;
      document.getElementById('conf-room').textContent = roomSummary;
      document.getElementById('conf-transfer').textContent = transfer;

      standby.hidden = true;
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    document.getElementById('btn-vera-ics').addEventListener('click', () => {
      if (currentBooking) downloadVeraIcs(currentBooking);
    });

    document.getElementById('btn-vera-print').addEventListener('click', () => {
      window.print();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHubBackButton();
    initMobileNav();
    initParcours();
    initRsvp();
  });
})();
