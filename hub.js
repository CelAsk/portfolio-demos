const NICHES = [
  {
    key: 'seminaires',
    number: '01',
    title: 'Portails Séminaires & Conventions B2B',
    clientTitle: 'Portails Digitaux pour Séminaires & Conventions',
    description: 'Mini-sites livrés en 48 h aux couleurs de chaque événement : compte à rebours temps réel, scénographie 3D WebGL, programme filtrable, RSVP avec pass QR SVG, export calendrier (.ics) et galerie privée.',
    roi: 'Offre partenaire 750 € HT/event — revendu 1 500 à 2 500 € HT sur le devis séminaire.',
    demos: [
      {
        title: 'Méridien Direction — Annecy',
        meta: 'Convention annuelle · 140 cadres · Direction émeraude-noir',
        tag: 'Compte à rebours live + QR Pass',
        path: 'seminaires/meridien-annecy/index.html',
        img: 'assets/img/n1_meridien_annecy_hero.jpg',
        summary: 'Portail éditorial 3 jours au bord du lac d’Annecy avec transitions chromatiques fluides, speakers N&B et accréditation immédiate.',
        features: [
          'Compte à rebours temps réel (J : H : M : S) & jauge de places en direct',
          'Agenda 3 jours interactif + tiroir RSVP générant badge QR SVG & .ics',
          'Coffre photo privé post-événement déblocable (code ANNECY27)'
        ]
      },
      {
        title: 'Atelier Solaire — Bordeaux',
        meta: 'Convention équipe · 110 collaborateurs · Architecture affiche',
        tag: 'Matrice 3 jours + Compte à rebours',
        path: 'seminaires/atelier-solaire-bordeaux/index.html',
        img: 'assets/img/n1_vera_bordeaux_hero.jpg',
        summary: 'Direction affiche encadrée sable-olive et bleu ciel chanfreiné avec navigation verticale latérale et parcours équipe.',
        features: [
          'Héro affiche chanfreinée avec décompte temps réel vers le 24 juin 2027',
          'Matrice programme 3 colonnes filtrable par parcours & séjour château',
          'Formulaire d’accréditation minimaliste à filets soulignés + coffre BORDEAUX27'
        ]
      },
      {
        title: 'Sommet Nordia — Lille Grand Palais',
        meta: 'Forum Industrie & IA · 450 dirigeants · Scène WebGL 3D',
        tag: '3D WebGL + Index 90°',
        path: 'seminaires/sommet-nord-lille/index.html',
        img: 'assets/img/n1_sommet_lille_hero.jpg',
        summary: 'Conférence tech bleu nuit et violet électrique chirurgical avec relief 3D Three.js interactif et grille speakers éditoriale.',
        features: [
          'Scène topographique 3D Three.js réactive au curseur + compte à rebours live',
          'Portraits N&B en quinconce avec index verticaux pivotés à 90°',
          'Configurateur de pass (Dirigeant / Équipe / Presse) + QR SVG & .ics'
        ]
      },
      {
        title: 'SINGULARITY — Festival & Horizon',
        meta: 'Festival Tech & Musique · Brutalisme N&B · Marquees masqués',
        tag: 'Marquee 3D + Billetterie live',
        path: 'seminaires/singularity/index.html',
        img: 'assets/img/n1_singularity_hero.jpg',
        summary: 'Direction monochrome radicale à typographie ultra-condensée, montagne détourée au-dessus d’un marquee géant, collage cosmique et billetterie 4 niveaux.',
        features: [
          'Héro à marquee géant fondu sur les bords masqué par un sommet alpin détouré',
          'Collage éditorial 24 colonnes à parallaxe subtile et coordonnées circulaires',
          'Grille de 4 pass sans gouttière, prévente merchandising et tiroir panier live'
        ]
      },
      {
        title: 'Carmine Design Fest 2027',
        meta: 'Festival Design & Art · Brooklyn · Crème, Chartreuse & Rose',
        tag: 'Multi-pages + Masques SVG',
        path: 'seminaires/carmine/index.html',
        img: 'assets/img/n1_carmine_hero.jpg',
        summary: 'Identité graphique audacieuse en Manrope à badges SVG superposés, bandeaux défilants, sections split sticky et sous-pages Conférenciers & Programme.',
        features: [
          'Héro à 3 formes géométriques SVG cliquables + surlignage rose animé au scroll',
          'Cartes billetterie bicolores (Rose Orchidée & Chartreuse) reliées au panier',
          'Sous-pages complètes Conférenciers (portraits masqués SVG) et Programme 2 jours'
        ]
      },
      {
        title: 'Soirée Annuelle Solis — Fin d’année',
        meta: 'Soirée de fin d’année d’entreprise · Paris · Lavande & Archivo Black',
        tag: 'Découpe vague SVG + RSVP dédié',
        path: 'seminaires/wycoff/index.html',
        img: 'assets/img/n1_wycoff_hero.jpg',
        summary: 'Mini-site d’invitation clé en main pour fête de fin d’année d’entreprise : typographie Archivo Black monumentale, découpe vague SVG et confirmation RSVP collaborateurs.',
        features: [
          'Héro festif plein cadre découpé par une onde SVG et bouton RSVP pêche inversé',
          'Mise en page éditoriale alternée 4:5 (date, lieu parisien) et bloc diagonal RS / VP',
          'Page RSVP collaborateurs dédiée (service, présence, régime / +1) avec confirmation live'
        ]
      }
    ]
  },
  {
    key: 'qualiopi',
    number: '02',
    title: 'Sites & Catalogues Conformes Qualiopi V10',
    clientTitle: 'Sites & Catalogues Conformes Qualiopi V10',
    description: 'Catalogues éditoriaux pensés pour passer sereinement les audits Qualiopi RNQ V10 (Indicateurs 1, 2, 4, 26 et 30) tout en convertissant entreprises, DRH et bénéficiaires CPF/OPCO.',
    roi: '1 seul financement OPCO/CPF sécurisé (3 000 à 15 000 €) rentabilise 3 ans de site conforme.',
    demos: [
      {
        title: 'Cap Direction — Executive',
        meta: 'Leadership & Comex · Paris & Lyon · Éditorial suisse',
        tag: 'Simulateur OPCO + Fiches V10',
        path: 'qualiopi/cap-direction/index.html',
        img: 'assets/img/n2_cap_direction_hero.jpg',
        summary: 'Catalogue exécutif cobalt et monochrome doté de fiches programmes RNQ V10 en tiroir latéral et d’un simulateur OPCO animé.',
        features: [
          'Tiroir latéral RNQ V10 complet (11 mentions obligatoires + impression A4)',
          'Simulateur OPCO interactif avec barre de prise en charge ventilée en €',
          'Indicateurs datés (97,4 % satisfaction), référent handicap & réclamation'
        ]
      },
      {
        title: 'PrévOuest — Sécurité Pro',
        meta: 'SST, CACES & Risques industriels · Nantes & Rennes',
        tag: 'Sessions live + Arbitre Intra',
        path: 'qualiopi/atelier-securite-pro/index.html',
        img: 'assets/img/n2_prevouest_hero.jpg',
        summary: 'Interface industrielle haute lisibilité avec calendrier multi-villes en temps réel et comparateur économique Inter vs Intra.',
        features: [
          'Calendrier filtrable Nantes / Rennes / Angers avec jauge de places restantes',
          'Arbitre Inter vs Intra (1 à 12 salariés) calculant l’économie exacte en €',
          'Conformité Qualiopi complète, codes INRS/CACES et pré-inscription directe'
        ]
      },
      {
        title: 'Clairière Bilan — Parcours CPF',
        meta: 'Bilans de compétences & Reconversion · Bordeaux & Visio',
        tag: 'Diagnostic CPF 4 étapes',
        path: 'qualiopi/clairiere-bilan/index.html',
        img: 'assets/img/n2_clairiere_bilan_hero.jpg',
        summary: 'Direction nordique apaisante intégrant un diagnostic CPF guidé, le calcul transparent du reste à charge et la réservation d’entretien.',
        features: [
          'Diagnostic interactif 4 étapes avec calcul participation CPF (102,23 €)',
          'Séquence des 3 phases légales du bilan et indicateurs 98,2 % recommandation',
          'Sélecteur de créneau entretien préliminaire gratuit + fichier .ics'
        ]
      }
    ]
  },
  {
    key: 'imprimeurs',
    number: '03',
    title: 'Commerces & Artisans Locaux (Marque Blanche Imprimeurs)',
    clientTitle: 'Sites Vitrines Locaux « Print-to-Web » Livrés en 5 Jours',
    description: 'Déclinés en 5 jours à partir de l’identité visuelle ou de l’enseigne du commerce : chaque métier reçoit une vraie direction artistique dédiée et un parcours direct de commande ou prise de rendez-vous.',
    roi: 'Achat marque blanche 650 € HT — revendu 1 400 à 1 800 € HT + marge récurrente mensuelle.',
    demos: [
      {
        title: 'Boulangerie Ferment',
        meta: 'Levain naturel & farines anciennes · Lyon Croix-Rousse',
        tag: 'Compteur fournée + Click & Collect',
        path: 'imprimeurs/boulangerie-ferment/index.html',
        img: 'assets/img/n3_boulangerie_ferment_hero.jpg',
        summary: 'Magazine artisanal aux tons farine et fournil sombre avec décompte réel de la prochaine fournée et panier Click & Collect.',
        features: [
          'Décompte en direct jusqu’à la prochaine fournée chaude (7h, 11h30, 16h30)',
          'Commandeur Click & Collect avec choix entier/tranché et créneau de retrait',
          'Filière meunière sur meule de pierre et reçu de commande instantané'
        ]
      },
      {
        title: 'Atelier Bellanger — Automobile',
        meta: 'Mécanique & préparation · Rennes · Studio sombre',
        tag: 'Sélecteur véhicule SVG',
        path: 'imprimeurs/garage-bellanger/index.html',
        img: 'assets/img/gal_garage_studio.jpg',
        summary: 'Direction studio automobile carbone et rouge compte-tours avec schéma véhicule interactif et forfaits transparents TTC.',
        features: [
          'Plan technique SVG cliquable (freinage, distribution, révision, géométrie)',
          'Affichage immédiat du forfait TTC garanti constructeur et durée atelier',
          'Prise de RDV express avec immatriculation et véhicule de courtoisie'
        ]
      },
      {
        title: 'Atelier Verveine — Head Spa',
        meta: 'Coiffure végétale & soins botaniques · Aix-en-Provence',
        tag: 'Réservation 3 étapes + Carte cadeau',
        path: 'imprimeurs/atelier-verveine/index.html',
        img: 'assets/img/n3_atelier_verveine_hero.jpg',
        summary: 'Sanctuaire travertin et sauge alliant carte des rituels filtrable, tiroir de réservation 3 étapes et carte cadeau personnalisable en direct.',
        features: [
          'Carte des rituels Head Spa & coloration végétale à filets éditoriaux',
          'Tiroir de réservation 3 étapes (soin, praticienne, créneau + .ics)',
          'Studio carte cadeau temps réel avec aperçu nominatif imprimable'
        ]
      }
    ]
  },
  {
    key: 'artisans',
    number: '04',
    title: 'Artisans Haut Panier : Piscines, Paysage & Pergolas',
    clientTitle: 'Sites & Configurateurs 3D pour Projets Extérieurs',
    description: 'Des vitrines architecturales équipées de configurateurs 3D Three.js et comparateurs Avant/Après interactifs pour capter des demandes qualifiées à fort panier moyen en direct.',
    roi: '1 seul chantier signé (15 000 à 45 000 €) rentabilise plus de 5 ans de site et de maintenance.',
    demos: [
      {
        title: 'Azur Minéral — Piscines Béton',
        meta: 'Couloirs de nage & bassins architecturés · Aix / Lubéron',
        tag: 'Configurateur 3D Three.js',
        path: 'artisans/azur-mineral-piscines/index.html',
        img: 'assets/img/n4_azur_mineral_hero.jpg',
        summary: 'Monographie méditerranéenne dotée d’une visionneuse 3D temps réel du bassin avec eau animée, choix de membrane et mode LED nocturne.',
        features: [
          'Bassin 3D interactif orbitable (dimensions, membrane, margelle, mode nuit LED)',
          'Fourchette budgétaire TTC synchronisée en temps réel + dossier A4 imprimable',
          'Galerie réalisations plein-cadre avec lightbox et garantie décennale'
        ]
      },
      {
        title: 'Terres & Bosquets — Paysagistes',
        meta: 'Architecture de jardin · Versailles & Yvelines',
        tag: 'Slider Avant/Après + 4 Saisons',
        path: 'artisans/terres-et-bosquets/index.html',
        img: 'assets/img/n4_terres_bosquets_hero.jpg',
        summary: 'Galerie botanique muséale équipée d’un rideau Avant/Après glissable, d’une palette végétale 4 saisons et d’un simulateur chiffré.',
        features: [
          'Comparateur Avant/Après manipulable à la souris, au doigt et au clavier',
          'Explorateur végétal 4 saisons (floraisons, teintes, essences adaptées)',
          'Simulateur d’aménagement multi-postes avec export récapitulatif A4'
        ]
      },
      {
        title: 'Verrières du Sud — Pergolas Alu',
        meta: 'Pergolas bioclimatiques · Montpellier / Occitanie',
        tag: 'Pergola 3D + Lames orientables',
        path: 'artisans/verrieres-du-sud/index.html',
        img: 'assets/img/n4_verrieres_sud_hero.jpg',
        summary: 'Minimalisme industriel et configurateur 3D Three.js où chaque lame aluminium pivote de 0° à 135° avec ombres solaires en direct.',
        features: [
          'Modèle 3D interactif : orientation des lames 0°–135°, largeur/avancée, teintes RAL',
          'Toggles 3D en direct pour éclairage LED soirée et stores ZIP latéraux',
          'Estimation budgétaire posée + fiche technique A4 imprimable'
        ]
      }
    ]
  },
  {
    key: 'traiteurs',
    number: '05',
    title: 'Traiteurs Gastronomiques & Domaines Événementiels',
    clientTitle: 'Sites Gastronomiques & Configurateurs de Réception',
    description: 'Direction artistique hôtellerie-gastronomie avec cartes interactives, calendriers de disponibilités 2027–2028 et configurateurs de pré-devis HT/TTC pour qualifier instantanément mariages et réceptions.',
    roi: '1 seul mariage (6 000–12 000 €) ou 2 cocktails corporate rentabilisent le site dès le mois 1.',
    demos: [
      {
        title: 'Maison Sauge — Haute Gastronomie',
        meta: 'Réceptions privées & mariages · Paris & Île-de-France',
        tag: 'Menus vivants + Pro-Forma A4',
        path: 'traiteurs/maison-sauge/index.html',
        img: 'assets/img/n5_maison_sauge_hero.jpg',
        summary: 'Écrin noir obsidienne et laiton champagne avec livre de menus saisonniers (bascule 100 % végétale) et chiffrage instantané.',
        features: [
          'Livre de menus interactif (Cocktail, Dîner 4 temps, Brunch) + filtre végétal',
          'Configurateur 40 à 300 convives avec accord mets-vins & arts de la table',
          'Ventilation €/convive, HT, TVA et TTC + pro-forma A4 imprimable'
        ]
      },
      {
        title: 'Table des Halles — Corporate',
        meta: 'Cocktails & plateaux direction · Lyon Presqu’île',
        tag: 'Constructeur B2B HT/TTC',
        path: 'traiteurs/table-des-halles/index.html',
        img: 'assets/img/gal_catering_cocktail.jpg',
        summary: 'Bistronomie moderniste lie-de-vin taillée pour les office managers : calcul B2B immédiat avec livraison Lyon et ventilation TVA.',
        features: [
          'Constructeur quantités sur 4 gammes (COMEX, coffrets, cocktail 18 p., ateliers)',
          'Calcul automatique HT / TVA 10 % & 20 % / TTC selon zone de livraison',
          'Barre récapitulative fixe et devis express prêt pour validation achats'
        ]
      },
      {
        title: 'Domaine des Cyprès — Provence',
        meta: 'Orangerie 220 pers. & 18 suites · Alpilles',
        tag: 'Calendrier 2027-2028 + Espaces',
        path: 'traiteurs/domaine-des-cypres/index.html',
        img: 'assets/img/n5_domaine_cypres_hero.jpg',
        summary: 'Cinéma architectural provençal avec explorateur des espaces, calendrier interactif des week-ends 2027–2028 et estimateur privatisation.',
        features: [
          'Calendrier mois par mois 2027–2028 cliquable (Disponible / Option / Réservé)',
          'Explorateur des 3 espaces (Orangerie, Cour des Cyprès, Bastide 18 suites)',
          'Estimateur privatisation transparent + demande de visite pré-remplie'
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
const filterWrap = document.getElementById('filter-wrap');
const heroMeta = document.getElementById('hero-meta');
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
    filterWrap.hidden = false;
    filterBar.hidden = false;
    viewAllLink.hidden = true;
    if (crmLink) crmLink.hidden = !isLocalHost;
    return;
  }
  const niche = NICHES.find(n => n.key === lockedNiche);
  filterWrap.hidden = true;
  filterBar.hidden = true;
  heroMeta.hidden = true;
  copyNicheBtn.hidden = true;
  viewAllLink.hidden = true;
  if (crmLink) crmLink.hidden = true;
  document.title = `${niche.clientTitle} — Sélection de Réalisations`;
  document.getElementById('brand-name').innerHTML = `${niche.clientTitle}<span class="brand-dot" aria-hidden="true"></span>`;
  document.getElementById('brand-sub').textContent = 'Sélection privée de démonstrations interactives';
  document.getElementById('brand-link').removeAttribute('href');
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
        copyText(url.href, 'Lien vitrine prospect (spécialité seule) copié.');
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
            <div class="niche-index">${niche.number} / 05 — ${niche.demos.length} démonstrations interactives</div>
            <h2>${niche.title}</h2>
            <p class="niche-desc">${niche.description}</p>
            <div class="niche-roi"><strong>Argument ROI :</strong> ${niche.roi}</div>
          </div>
          <button type="button" class="btn-outline-dark share-niche-btn" data-niche="${niche.key}">
            Copier lien vitrine « ${niche.key} »
          </button>
        </div>
      ` : ''}
      <div class="cards-grid">
        ${niche.demos.map(d => `
          <article class="demo-card">
            <a class="demo-thumb" href="${d.path}${isClientView ? '' : '?from=hub'}">
              <img src="${d.img}" alt="${d.title}" loading="lazy" />
              <span class="demo-tag">${d.tag}</span>
            </a>
            <div class="demo-body">
              <div class="demo-meta">${d.meta}</div>
              <h3 class="demo-title">${d.title}</h3>
              <p class="demo-summary">${d.summary}</p>
              <ul class="demo-features">
                ${d.features.map(f => `<li>${f}</li>`).join('')}
              </ul>
              <div class="demo-actions">
                <a class="btn-primary" href="${d.path}${isClientView ? '' : '?from=hub'}">Ouvrir la démo</a>
                ${!isClientView ? `<button type="button" class="btn-secondary copy-direct-btn" data-path="${d.path}" title="Copier le lien sans mention portfolio">Lien prospect</button>` : ''}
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
      copyText(buildAbsoluteUrl(btn.dataset.path), 'Lien direct prospect copié (sans mention portfolio).');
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
