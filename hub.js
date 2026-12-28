const NICHES = [
  {
    key: 'seminaires',
    number: '01',
    title: 'Portails Séminaires & Conventions B2B',
    clientTitle: 'Portails Digitaux pour Séminaires & Conventions',
    eyebrow: 'SPÉCIALITÉ ÉVÉNEMENTIEL CORPORATE · MARQUE BLANCHE',
    description: 'Mini-sites livrés en 48 h aux couleurs de chaque client : programme interactif, RSVP ateliers & allergies reliés au tableau de bord agence, pass QR, fichier calendrier et galerie photos post-événement.',
    roi: 'Offre partenaire 750 € HT/event — revendu 1 500 à 2 500 € HT sur le devis séminaire.',
    demos: [
      {
        title: 'Méridien Industries — Annecy',
        kicker: 'Convention annuelle · 180 cadres · Alpin éditorial',
        path: 'seminaires/meridien-annecy/index.html',
        img: 'assets/img/n1_meridien_annecy_hero.jpg',
        summary: 'Portail complet 3 jours au bord du lac d’Annecy avec gestion fine des ateliers, navettes et hébergements.',
        features: [
          'Programme filtrable sur 3 jours (Plénières, Ateliers, Soirées)',
          'RSVP intelligent avec compteurs de places temps réel & pass QR',
          'Export calendrier (.ics) + galerie souvenir protégée (code ANNECY27)'
        ]
      },
      {
        title: 'Maison Véra — Saint-Émilion',
        kicker: 'Rencontres commerciales · 65 directeurs · Vignoble',
        path: 'seminaires/atelier-solaire-bordeaux/index.html',
        img: 'assets/img/n1_vera_bordeaux_hero.jpg',
        summary: 'Expérience immersive 48 h dans un château viticole : choix d’activités team building, dégustation et dîner de gala.',
        features: [
          'Sélecteur d’équipe Team Building (Rallye 2CV, Assemblage, Accords)',
          'Préférences culinaires, transferts TGV & confirmation nominative',
          'Trombinoscope intervenants & logistique complète'
        ]
      },
      {
        title: 'Forum Nordia — Euratechnologies Lille',
        kicker: 'Forum Direction & Innovation · 240 participants · Design suisse',
        path: 'seminaires/sommet-nord-lille/index.html',
        img: 'assets/img/n1_sommet_lille_hero.jpg',
        summary: 'Convention multi-salles avec agenda sur-mesure à composer et espace replays/supports post-conférence.',
        features: [
          'Constructeur « Mon Parcours » multi-salles avec alerte chevauchement',
          'Accréditation express et génération immédiate de badge QR',
          'Onglets Replays, Slides PDF et FAQ accès TGV Lille-Europe'
        ]
      }
    ]
  },
  {
    key: 'qualiopi',
    number: '02',
    title: 'Sites & Catalogues Conformes Qualiopi V10',
    clientTitle: 'Sites & Catalogues Conformes Qualiopi V10',
    eyebrow: 'SPÉCIALITÉ ORGANISMES DE FORMATION & BILANS DE COMPÉTENCES',
    description: 'Catalogues structurés conçus pour passer sereinement les audits Qualiopi V10 (Indicateurs 1, 2, 3, 4, 26 et 30) tout en convertissant davantage d’entreprises et de bénéficiaires CPF/OPCO.',
    roi: '1 seul financement OPCO/CPF sécurisé (3 000 à 15 000 €) rentabilise 3 ans de site conforme.',
    demos: [
      {
        title: 'Cap Direction Formation',
        kicker: 'Management & RH · Lyon · Cabinet conseil',
        path: 'qualiopi/cap-direction/index.html',
        img: 'assets/img/n2_cap_direction_hero.jpg',
        summary: 'Catalogue de 6 parcours certifiés avec fiches programmes imprimables 100 % conformes à l’Indicateur 1.',
        features: [
          'Fiches programmes modales complètes (11 mentions RNQ + export PDF)',
          'Tableau d’indicateurs de résultats datés (Ind. 2 : 97,4 % satisfaction)',
          'Recueil besoins (Ind. 4), Référent Handicap (Ind. 26) & Réclamation (Ind. 30)'
        ]
      },
      {
        title: 'Prev’Ouest Formation',
        kicker: 'SST, Incendie & Habilitations Électriques · Nantes',
        path: 'qualiopi/atelier-securite-pro/index.html',
        img: 'assets/img/n2_prevouest_hero.jpg',
        summary: 'Portail sécurité industrielle orienté DRH/QSE avec calendrier inter-entreprises et estimation financement OPCO.',
        features: [
          'Catalogue filtrable par habilitation + places restantes inter',
          'Simulateur de coût intra-entreprise & prise en charge OPCO',
          'Conformité Qualiopi complète, n° NDA et taux de réussite 98,6 %'
        ]
      },
      {
        title: 'La Clairière — Bilans & VAE',
        kicker: 'Bilans de compétences & Reconversion · Bordeaux',
        path: 'qualiopi/clairiere-bilan/index.html',
        img: 'assets/img/n2_clairiere_bilan_hero.jpg',
        summary: 'Univers apaisant et humain avec parcours d’éligibilité CPF et prise de rendez-vous d’entretien préliminaire gratuit.',
        features: [
          'Quiz interactif d’éligibilité CPF, France Travail, FIFPL & plan employeur',
          '3 formules 16 h / 20 h / 24 h avec délais légaux CPF (11 jours ouvrés)',
          'Indicateurs bénéficiaires (4,9/5), accessibilité PSH et réclamation'
        ]
      }
    ]
  },
  {
    key: 'imprimeurs',
    number: '03',
    title: 'Pôle Web Express Marque Blanche (Imprimeurs & Enseignistes)',
    clientTitle: 'Sites Vitrines Locaux « Print-to-Web » Livrés en 5 Jours',
    eyebrow: 'SPÉCIALITÉ ARTISANS & COMMERCES DE PROXIMITÉ · MARQUE BLANCHE',
    description: 'À partir de la charte graphique, de l’enseigne ou du flyer déjà conçu pour votre client, nous déployons en 5 jours un site local élégant, rapide et conçu pour déclencher appels, commandes et rendez-vous.',
    roi: 'Achat marque blanche 650 € HT — revendu 1 400 à 1 800 € HT + marge récurrente mensuelle.',
    demos: [
      {
        title: 'Maison Ferment — Boulangerie',
        kicker: 'Boulangerie au levain naturel · Annecy Vieille Ville',
        path: 'imprimeurs/boulangerie-ferment/index.html',
        img: 'assets/img/n3_boulangerie_ferment_hero.jpg',
        summary: 'Vitrine chaleureuse inspirée Le Fooding avec calendrier des fournées et pré-commande retrait boutique.',
        features: [
          'Carte interactive du fournil + calendrier des pains spéciaux par jour',
          'Module de pré-commande pains, tartes & plateaux entreprise',
          'Statut Ouvert/Fermé dynamique, horaires et avis Google 4,9/5'
        ]
      },
      {
        title: 'Carrosserie & Mécanique Bellanger',
        kicker: 'Atelier indépendant toutes marques · Tours',
        path: 'imprimeurs/garage-bellanger/index.html',
        img: 'assets/img/n3_garage_bellanger_hero.jpg',
        summary: 'Site d’atelier propre et rassurant avec tarifs transparents, libre choix Loi Hamon et prise de RDV express.',
        features: [
          'Grille prestations transparente (garantie constructeur préservée)',
          'Estimateur rapide + prise de RDV atelier & véhicule de courtoisie',
          'Rappel Loi Hamon assurances & avis clients vérifiés'
        ]
      },
      {
        title: 'Atelier Verveine — Coiffure Végétale',
        kicker: 'Salon botanique & Head Spa · Toulouse Carmes',
        path: 'imprimeurs/atelier-verveine/index.html',
        img: 'assets/img/n3_atelier_verveine_hero.jpg',
        summary: 'Atmosphère organique apaisante avec carte des rituels végétaux et réservation de créneau en 3 clics.',
        features: [
          'Carte des rituels & colorations 100 % végétales filtrable par soin',
          'Réservation de créneau en ligne (prestation, coiffeuse, horaire)',
          'Philosophie plantes bio Occitanie & accès quartier Carmes'
        ]
      }
    ]
  },
  {
    key: 'artisans',
    number: '04',
    title: 'Sites + Simulateurs de Devis (Piscines, Paysage & Pergolas)',
    clientTitle: 'Sites & Simulateurs de Projets Extérieurs Haut de Gamme',
    eyebrow: 'SPÉCIALITÉ PISCINISTES, PAYSAGISTES & VÉRANDALISTES',
    description: 'Des sites architecturaux équipés d’un véritable simulateur de budget interactif pour capter vos propres leads qualifiés (sans partager le contact avec 3 concurrents sur un comparateur).',
    roi: '1 seul chantier signé (15 000 à 45 000 €) rentabilise plus de 5 ans de site et de maintenance.',
    demos: [
      {
        title: 'Azur & Minéral — Piscines Béton',
        kicker: 'Piscines sur-mesure & couloirs de nage · Aix-en-Provence',
        path: 'artisans/azur-mineral-piscines/index.html',
        img: 'assets/img/n4_azur_mineral_hero.jpg',
        summary: 'Direction artistique Côté Sud + simulateur de budget piscine en 5 étapes avec fiche récapitulative imprimable.',
        features: [
          'Simulateur 5 étapes (bassin, dimensions, revêtement, options, terrain)',
          'Fourchette réaliste marché FR 2026 ventilée par poste + export PDF',
          'Galerie réalisations filtrable avec fiches techniques par chantier'
        ]
      },
      {
        title: 'Terres & Bosquets — Paysagiste',
        kicker: 'Architecture de jardin & terrasses · Lyon & Monts d’Or',
        path: 'artisans/terres-et-bosquets/index.html',
        img: 'assets/img/n4_terres_bosquets_hero.jpg',
        summary: 'Études de cas chiffrées et estimateur complet d’aménagement extérieur (terrasse, murets, plantations, éclairage).',
        features: [
          'Estimateur interactif multi-postes (m², bois/pierre, végétal, éclairage)',
          'Ventilation transparente Étude 3D / Maçonnerie / Terrasse / Végétal',
          'Prise de RDV visite d’étude sur site & récapitulatif imprimable'
        ]
      },
      {
        title: 'Atelier Clairière — Pergolas & Vérandas',
        kicker: 'Pergolas bioclimatiques & extensions alu · Montpellier',
        path: 'artisans/verrieres-du-sud/index.html',
        img: 'assets/img/n4_verrieres_sud_hero.jpg',
        summary: 'Configurateur architectural interactif avec plan SVG dynamique aux dimensions et coloris RAL choisis.',
        features: [
          'Configurateur L × P avec schéma SVG dynamique + teintes RAL en direct',
          'Options stores ZIP, parois vitrées, LED, pose adossée ou îlot',
          'Budget TTC posé calculé en temps réel + demande d’étude solaire'
        ]
      }
    ]
  },
  {
    key: 'traiteurs',
    number: '05',
    title: 'Sites + Configurateurs Pré-Devis (Traiteurs & Domaines)',
    clientTitle: 'Sites Gastronomiques & Configurateurs de Réception',
    eyebrow: 'SPÉCIALITÉ TRAITEURS ÉVÉNEMENTIELS & LIEUX DE RÉCEPTION',
    description: 'Des cartes de saison lisibles sur mobile et un configurateur d’événement qui sort un pré-devis chiffré en 60 secondes — fini les 8 heures par semaine perdues à chiffrer des demandes hors budget.',
    roi: '1 seul mariage (6 000–12 000 €) ou 2 cocktails corporate rentabilisent l’investissement dès le mois 1.',
    demos: [
      {
        title: 'Maison Sauge — Traiteur Mariages',
        kicker: 'Gastronomie de réception · Avignon & Luberon',
        path: 'traiteurs/maison-sauge/index.html',
        img: 'assets/img/n5_maison_sauge_hero.jpg',
        summary: 'Univers provençal raffiné avec cartes Printemps/Été & Automne/Hiver et configurateur de pré-devis mariage.',
        features: [
          'Vérification instantanée de disponibilité de date 2027',
          'Configurateur convives (30–250), formules, ateliers live & brunch',
          'Calcul prix/convive + total HT/TTC + fiche pré-devis imprimable'
        ]
      },
      {
        title: 'La Table des Halles — Corporate',
        kicker: 'Cocktails, plateaux & séminaires · Paris & IDF',
        path: 'traiteurs/table-des-halles/index.html',
        img: 'assets/img/gal_catering_cocktail.jpg',
        summary: 'Bistro-chic parisien taillé pour les office managers : pré-devis corporate HT/TTC immédiat pour validation achats.',
        features: [
          'Catalogue corporate (petits-déjeuners, plateaux, cocktails 12–24 p.)',
          'Calculateur instantané HT / TVA 10% & 20% / TTC selon zone livraison',
          'Options vaisselle porcelaine zéro-déchet & maître d’hôtel'
        ]
      },
      {
        title: 'Domaine des Cyprès — Bastide & Table',
        kicker: 'Orangerie 220 pers & 38 couchages · Bordeaux',
        path: 'traiteurs/domaine-des-cypres/index.html',
        img: 'assets/img/n5_domaine_cypres_hero.jpg',
        summary: 'Présentation des espaces, calendrier des week-ends 2027 libres et estimateur privatisation + restauration.',
        features: [
          'Calendrier interactif des disponibilités 2027 (libre / option / réservé)',
          'Estimateur Mariage week-end, Séminaire résidentiel ou Soirée',
          'Prise de rendez-vous visite privée du domaine'
        ]
      }
    ]
  }
];

const params = new URLSearchParams(window.location.search);
const lockedNiche = params.get('niche');
const isClientView = Boolean(lockedNiche && NICHES.some(n => n.key === lockedNiche));
let activeFilter = isClientView ? lockedNiche : 'all';

const sectionsRoot = document.getElementById('sections-root');
const filterBar = document.getElementById('filter-bar');
const copyNicheBtn = document.getElementById('copy-niche-link-btn');
const viewAllLink = document.getElementById('view-all-link');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  showToast(label);
}

function buildAbsoluteUrl(relPath) {
  return new URL(relPath, window.location.href).href;
}

function applyClientHeader() {
  const crmLink = document.getElementById('crm-link');
  const isLocalHost = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
  if (!isClientView) {
    filterBar.hidden = false;
    viewAllLink.hidden = true;
    if (crmLink) crmLink.hidden = !isLocalHost;
    return;
  }
  const niche = NICHES.find(n => n.key === lockedNiche);
  filterBar.hidden = true;
  copyNicheBtn.hidden = true;
  viewAllLink.hidden = true;
  if (crmLink) crmLink.hidden = true;
  document.title = `${niche.clientTitle} — Sélection de Réalisations`;
  document.getElementById('brand-name').textContent = niche.clientTitle;
  document.getElementById('brand-sub').textContent = 'Sélection privée de démonstrations interactives';
  document.getElementById('hero-eyebrow').textContent = niche.eyebrow;
  document.getElementById('hero-title').textContent = niche.clientTitle;
  document.getElementById('hero-lead').textContent = niche.description;
  document.getElementById('footer-hint').hidden = true;
}

function render() {
  const list = activeFilter === 'all' ? NICHES : NICHES.filter(n => n.key === activeFilter);
  sectionsRoot.innerHTML = '';

  if (!isClientView) {
    if (activeFilter !== 'all') {
      copyNicheBtn.hidden = false;
      copyNicheBtn.onclick = () => {
        const url = new URL(window.location.href);
        url.searchParams.set('niche', activeFilter);
        copyText(url.href, 'Lien vitrine prospect (niche seule) copié.');
      };
    } else {
      copyNicheBtn.hidden = true;
    }
  }

  list.forEach(niche => {
    const section = document.createElement('section');
    section.className = 'niche-block';
    section.innerHTML = `
      ${!isClientView ? `
        <div class="niche-header">
          <div>
            <div class="niche-meta">Niche ${niche.number} · 3 démonstrations interactives</div>
            <h2>${niche.title}</h2>
            <p class="niche-desc">${niche.description}</p>
            <div class="niche-roi"><strong>Argument ROI :</strong> ${niche.roi}</div>
          </div>
          <button type="button" class="btn-outline share-niche-btn" data-niche="${niche.key}">
            Copier lien vitrine « ${niche.key} »
          </button>
        </div>
      ` : ''}
      <div class="cards-grid">
        ${niche.demos.map(d => `
          <article class="demo-card">
            <a class="demo-thumb" href="${d.path}${isClientView ? '' : '?from=hub'}">
              <img src="${d.img}" alt="${d.title}" loading="lazy" />
            </a>
            <div class="demo-body">
              <div class="demo-kicker">${d.kicker}</div>
              <h3 class="demo-title">${d.title}</h3>
              <p class="demo-summary">${d.summary}</p>
              <ul class="demo-features">
                ${d.features.map(f => `<li>${f}</li>`).join('')}
              </ul>
              <div class="demo-actions">
                <a class="btn-primary" href="${d.path}${isClientView ? '' : '?from=hub'}">Ouvrir la démo</a>
                ${!isClientView ? `<button type="button" class="btn-outline copy-direct-btn" data-path="${d.path}" title="Copier le lien sans mention portfolio">Lien prospect</button>` : ''}
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
    sectionsRoot.appendChild(section);
  });

  sectionsRoot.querySelectorAll('.copy-direct-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      copyText(buildAbsoluteUrl(btn.dataset.path), 'Lien direct prospect copié (sans bandeau portfolio).');
    });
  });

  sectionsRoot.querySelectorAll('.share-niche-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = new URL('index.html', window.location.href);
      url.searchParams.set('niche', btn.dataset.niche);
      copyText(url.href, `Lien vitrine dédiée « ${btn.dataset.niche} » copié.`);
    });
  });
}

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.niche;
    document.querySelectorAll('.filter-tab').forEach(t => {
      const active = t.dataset.niche === activeFilter;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    render();
  });
});

applyClientHeader();
render();
