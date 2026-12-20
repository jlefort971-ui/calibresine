'use strict';

/* ==========================================================================
   SHINING 3D FINDER — LOGIQUE DE L'APPLICATION (V3)
   --------------------------------------------------------------------------
   Ce fichier lit les données de data.js et construit l'affichage.
   Tous les éléments sont créés avec la fonction creer() : le texte est
   toujours inséré tel quel, sans risque de casser la page.

   Sommaire
     1.  Réglages
     2.  État de l'application (ce qui est sélectionné)
     3.  Petits outils (raccourcis, mémoire, recherche tolérante)
     4.  Icônes SVG
     5.  Rail d'icônes (navigation)
     6.  Morceaux d'affichage réutilisables (référence, photo, carte)
     7.  Affichage des sections
     8.  Fenêtre de fiche technique
     9.  Copier une référence
     10. Recherche globale (Ctrl + K)
     11. Clics et saisie
     12. Démarrage + mode hors connexion
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. RÉGLAGES
   -------------------------------------------------------------------------- */

// Libellés courts affichés sous les icônes du rail (place limitée).
// Le nom complet reste visible au survol et dans le titre de la page.
const LIBELLES_COURTS = {
  'Caméras IOS': 'Caméras',
  'Impression 3D': 'Impression',
  'Scanners labo': 'Labo',
  'Post-traitement': 'Post-trait.'
};

// Section affichée au tout premier lancement
const SECTION_PAR_DEFAUT = 'Kits IPG';

// Nombre maximum de résultats dans la recherche globale
const MAX_RESULTATS = 30;


/* --------------------------------------------------------------------------
   2. ÉTAT DE L'APPLICATION
   -------------------------------------------------------------------------- */

// Section affichée : on reprend la dernière ouverte si elle existe encore
let sectionActive = lireMemoire('section') || SECTION_PAR_DEFAUT;
if (!SECTIONS.some(section => section.nom === sectionActive)) {
  sectionActive = SECTION_PAR_DEFAUT;
}

// Texte tapé dans la recherche des kits IPG
let recherche = '';

// Indications sélectionnées dans la section Résines
const usagesCoches = new Set();

// Module MetiSmile ouvert (0, 1 ou 2)
let moduleActif = 0;

// Résultats et ligne sélectionnée dans la recherche globale
let resultatsPalette = [];
let indexPalette = 0;


/* --------------------------------------------------------------------------
   3. PETITS OUTILS
   -------------------------------------------------------------------------- */

// Raccourci pour trouver un élément de la page par son id
const $ = id => document.getElementById(id);

/**
 * Crée un élément HTML.
 * Exemple : creer('p', { classe: 'note', texte: 'Bonjour' })
 *   classe   : nom(s) de classe CSS
 *   texte    : texte affiché (inséré tel quel, jamais interprété comme du HTML)
 *   attributs: { nom: valeur }
 *   enfants  : liste d'éléments ou de textes à placer dedans
 */
function creer(balise, options = {}, enfants = []) {
  const element = document.createElement(balise);

  if (options.classe) element.className = options.classe;
  if (options.texte !== undefined) element.textContent = options.texte;

  for (const [nom, valeur] of Object.entries(options.attributs || {})) {
    element.setAttribute(nom, valeur);
  }

  for (const enfant of [].concat(enfants)) {
    if (enfant === null || enfant === undefined || enfant === false) continue;
    element.append(enfant);
  }

  return element;
}

// Met un texte en minuscules, sans accents ni ponctuation,
// pour comparer « Nobel-Biocare » et « nobel biocare » comme identiques
function normaliser(valeur) {
  return String(valeur ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')   // enlève les accents
    .replace(/[^a-z0-9]+/g, ' ')       // remplace la ponctuation par un espace
    .trim();
}

// Nombre de lettres à changer pour passer d'un mot à l'autre
// (distance de Levenshtein). Sert à tolérer les fautes de frappe.
function distance(a, b) {
  let precedente = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const courante = [i];
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      courante[j] = Math.min(
        courante[j - 1] + 1,          // ajout
        precedente[j] + 1,            // suppression
        precedente[j - 1] + cout      // remplacement
      );
    }
    precedente = courante;
  }

  return precedente[b.length];
}

// Donne un score de correspondance entre un texte et une recherche.
// 0 = ne correspond pas. Plus le score est haut, meilleure est la correspondance.
// Chaque mot cherché doit se retrouver dans le texte, exactement ou avec
// 1 faute (mots de 4 à 6 lettres) ou 2 fautes (mots plus longs).
function score(texte, cherche) {
  const t = normaliser(texte);
  const c = normaliser(cherche);
  if (!c) return 1;
  if (t.startsWith(c)) return 100;
  if (t.includes(c)) return 80;

  const motsDuTexte = t.split(' ');
  let total = 0;

  for (const mot of c.split(' ')) {
    if (motsDuTexte.some(motTexte => motTexte.startsWith(mot))) { total += 60; continue; }
    if (motsDuTexte.some(motTexte => motTexte.includes(mot)))   { total += 45; continue; }

    const fautesPermises = mot.length < 4 ? 0 : mot.length <= 6 ? 1 : 2;
    const meilleure = Math.min(99, ...motsDuTexte.map(motTexte => distance(mot, motTexte)));
    if (meilleure > fautesPermises) return 0;
    total += 30 - meilleure * 8;
  }

  return total;
}

// Vrai si le texte correspond à la recherche
function correspond(texte, cherche) {
  return score(texte, cherche) > 0;
}

// Une référence est « connue » si ce n'est pas « À confirmer », « Pas de ref »…
function referenceConnue(ref) {
  return Boolean(ref) && !/^(à confirmer|pas de ref|selon)/i.test(ref);
}

// Mémoire du téléphone (dernière section ouverte).
// Protégée par try/catch : certains navigateurs privés la refusent.
function lireMemoire(cle) {
  try {
    return localStorage.getItem('s3d-' + cle);
  } catch {
    return null;
  }
}

function ecrireMemoire(cle, valeur) {
  try {
    localStorage.setItem('s3d-' + cle, valeur);
  } catch {
    /* sans effet */
  }
}

// Retrouve un produit (pour sa photo) quelle que soit sa section
function trouverProduit(nom) {
  return PRODUITS.find(p => p.nom === nom) ||
         RESINES.find(r => r.nom === nom) ||
         ACCESSOIRES_IPG.find(a => a.nom === nom);
}

// Écrit « 1 produit » ou « 12 produits »
function compter(nombre, singulier, pluriel) {
  return nombre + ' ' + (nombre > 1 ? pluriel : singulier);
}



/* --------------------------------------------------------------------------
   4. ICÔNES SVG (tracés simples de 24 × 24, style "ligne")
   -------------------------------------------------------------------------- */
const TRACES_ICONES = {
  menu:   '<path d="M4 6h16M4 12h16M4 18h16"/>',
  loupe:  '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
  copier: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  lien:   '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  kit:    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M7 12h.01M12 12h.01M17 12h.01M7 16h.01M12 16h.01M17 16h.01"/>'
};

// Code SVG d'une icône
function codeIcone(nom) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
    + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + (TRACES_ICONES[nom] || '')
    + '</svg>';
}

// Crée un <span class="icone"> contenant l'icône demandée
function icone(nom) {
  const span = creer('span', { classe: 'icone' });
  span.innerHTML = codeIcone(nom);   // contenu fixe, défini ci-dessus
  return span;
}

// Remplit les <span data-icone="..."> écrits dans index.html
function remplirIcones() {
  document.querySelectorAll('[data-icone]').forEach(span => {
    span.innerHTML = codeIcone(span.dataset.icone);
  });
}


/* --------------------------------------------------------------------------
   5. RAIL D'ICÔNES (NAVIGATION)
   Le rail est une barre étroite toujours visible : une icône + un libellé
   court par section. Sur ordinateur il est à gauche, sur téléphone en bas
   (la mise en place est gérée par le CSS).
   -------------------------------------------------------------------------- */

// Crée un bouton du rail
function boutonRail(nom, pastille) {
  const bouton = creer('button', {
    classe: 'rail__bouton',
    attributs: { type: 'button', 'data-section': nom, title: nom }
  }, [
    pastille,
    creer('span', { classe: 'rail__libelle', texte: LIBELLES_COURTS[nom] || nom })
  ]);

  if (nom === sectionActive) bouton.setAttribute('aria-current', 'page');
  return bouton;
}

// Construit le rail : un bouton par section de data.js
function afficherMenu() {
  const sections = SECTIONS.map(section => boutonRail(section.nom,
    creer('span', { classe: 'rail__icone' }, [
      creer('img', { attributs: { src: section.icone, alt: '' } })
    ])
  ));

  $('menu').replaceChildren(...sections);

  // Sur téléphone, le rail défile horizontalement : on garde l'icône active visible
  $('menu').querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

// Change de section
function choisirSection(nom) {
  sectionActive = nom;
  recherche = '';
  ecrireMemoire('section', nom);

  afficherMenu();
  afficherSection();
  window.scrollTo({ top: 0 });
}


/* --------------------------------------------------------------------------
   6. MORCEAUX D'AFFICHAGE RÉUTILISABLES
   -------------------------------------------------------------------------- */

// La plaque de référence. Si la référence est connue, c'est un bouton
// qui la copie ; sinon, un simple cadre en pointillés.
function plaqueReference(ref, options = {}) {
  const libelle = options.libelle || 'Réf. fabricant';
  const petite = options.petite ? ' ref--petite' : '';

  const textes = creer('span', {}, [
    creer('span', { classe: 'ref__libelle', texte: libelle }),
    creer('span', { classe: 'ref__code', texte: ref || 'Non renseignée' })
  ]);

  if (!referenceConnue(ref)) {
    return creer('div', { classe: 'ref ref--inconnue' + petite }, [textes]);
  }

  const bouton = creer('button', {
    classe: 'ref' + petite,
    attributs: { type: 'button', 'data-copier': ref, 'aria-label': 'Copier la référence ' + ref }
  }, [textes]);

  // Le mot « Copier » n'apparaît que sur les grandes plaques
  if (!options.petite) {
    bouton.append(creer('span', { classe: 'ref__copier' }, [icone('copier'), 'Copier']));
  }

  return bouton;
}

// La photo d'une carte. Sur les chariots (Cart), elle s'agrandit au toucher.
function photoCarte(produit, agrandissable) {
  if (!produit.image) {
    return creer('div', { classe: 'carte__photo' }, [
      creer('span', { classe: 'carte__sans-photo', texte: 'Photo à venir' })
    ]);
  }

  const image = creer('img', {
    attributs: { src: produit.image, alt: produit.nom, loading: 'lazy' }
  });

  // Si la photo ne se charge pas, on affiche un texte à la place
  image.addEventListener('error', () => {
    image.replaceWith(creer('span', { classe: 'carte__sans-photo', texte: 'Photo indisponible' }));
  }, { once: true });

  if (agrandissable) {
    return creer('button', {
      classe: 'carte__photo',
      attributs: { type: 'button', 'data-zoom': produit.nom, 'aria-label': 'Agrandir la photo de ' + produit.nom }
    }, [image]);
  }

  return creer('div', { classe: 'carte__photo' }, [image]);
}

// Une carte produit complète
function carteProduit(produit) {
  // Y a-t-il une fiche détaillée pour ce produit ?
  const estImprimante = Boolean(FICHES_IMPRIMANTES[produit.nom]);
  const aUneFiche = estImprimante
    || Boolean(DESCRIPTIFS[produit.nom])
    || RESINES.some(r => r.nom === produit.nom);

  const boutonFiche = aUneFiche
    ? creer('button', {
        classe: 'bouton-fiche',
        texte: estImprimante ? 'Voir la fiche technique' : 'Voir le descriptif',
        attributs: { type: 'button', 'data-fiche': produit.nom }
      })
    : null;

  return creer('article', { classe: 'carte glass', attributs: { 'data-produit': produit.nom } }, [
    photoCarte(produit, sectionActive === 'Cart'),
    creer('div', { classe: 'carte__corps' }, [
      creer('h2', { classe: 'carte__nom', texte: produit.nom }),
      produit.usage ? creer('p', { classe: 'carte__usage', texte: produit.usage }) : null,
      creer('p', { classe: 'carte__texte', texte: produit.description }),
      creer('div', { classe: 'carte__bas' }, [plaqueReference(produit.ref), boutonFiche])
    ])
  ]);
}

// Une grille de cartes
function grilleProduits(produits) {
  return creer('div', { classe: 'grille' }, produits.map(carteProduit));
}


/* --------------------------------------------------------------------------
   7. AFFICHAGE DES SECTIONS
   -------------------------------------------------------------------------- */

// Point d'entrée : affiche la section active
function afficherSection() {
  const section = SECTIONS.find(s => s.nom === sectionActive);
  $('titre').textContent = section.nom;
  $('intro').textContent = section.intro;
  document.title = section.nom + ' · Shining 3D Finder';

  if (sectionActive === 'Kits IPG') afficherKitsIPG();
  else if (sectionActive === 'Résines') afficherResines();
  else afficherProduits();
}

// --- 7a. Sections « classiques » (caméras, imprimantes, chariots…) ---
function afficherProduits() {
  const produits = PRODUITS.filter(p => p.section === sectionActive);

  const contenu = [
    creer('p', { classe: 'compteur', texte: compter(produits.length, 'produit', 'produits') }),
    grilleProduits(produits)
  ];

  // La section MetiSmile a en plus ses trois modules en dessous
  if (sectionActive === 'MetiSmile') {
    contenu.push(creer('section', { attributs: { id: 'modules' } }));
  }

  $('contenu').replaceChildren(...contenu);

  if (sectionActive === 'MetiSmile') afficherModulesMetiSmile();
}

// --- 7b. Résines, avec filtres par indication ---
function afficherResines() {
  // Liste des indications, sans doublon, sans valeur vide
  const usages = [...new Set(RESINES.map(r => r.usage).filter(Boolean))];

  const filtres = usages.map(usage => creer('button', {
    classe: 'puce',
    texte: usage,
    attributs: { type: 'button', 'data-usage': usage, 'aria-pressed': String(usagesCoches.has(usage)) }
  }));

  $('contenu').replaceChildren(
    creer('div', { classe: 'filtres', attributs: { role: 'group', 'aria-label': 'Filtrer par indication' } }, filtres),
    creer('p', { classe: 'compteur', attributs: { id: 'compteur' } }),
    creer('div', { attributs: { id: 'grilleResines' } })
  );

  afficherListeResines();
}

// Ne redessine que la grille (les filtres restent en place)
function afficherListeResines() {
  const resines = RESINES.filter(r => usagesCoches.size === 0 || usagesCoches.has(r.usage));

  $('compteur').textContent = compter(resines.length, 'résine', 'résines');
  $('grilleResines').replaceChildren(grilleProduits(resines));

  // Met à jour l'apparence des puces
  document.querySelectorAll('[data-usage]').forEach(puce => {
    puce.setAttribute('aria-pressed', String(usagesCoches.has(puce.dataset.usage)));
  });
}

// --- 7c. Kits IPG : recherche par marque, tableau des kits, accessoires ---
function afficherKitsIPG() {
  // Champ de recherche
  const champ = creer('input', {
    classe: 'recherche__champ',
    attributs: {
      id: 'recherche',
      type: 'search',
      placeholder: "Marque d'implant, kit ou référence",
      'aria-label': "Rechercher une marque d'implant, un kit ou une référence",
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false'
    }
  });
  champ.value = recherche;

  // Tableau de tous les kits
  const lignes = Object.keys(REFS_KITS).map(code => creer('tr', {}, [
    creer('td', { texte: code }),
    creer('td', {}, [plaqueReference(REFS_KITS[code], { libelle: 'Kit', petite: true })]),
    creer('td', {}, [plaqueReference(REFS_VIS[code], { libelle: 'Vis ×9', petite: true })])
  ]));

  const tableau = creer('table', { classe: 'tableau-kits' }, [
    creer('thead', {}, [
      creer('tr', {}, [
        creer('th', { texte: 'Kit', attributs: { scope: 'col' } }),
        creer('th', { texte: 'Réf. kit', attributs: { scope: 'col' } }),
        creer('th', { texte: 'Réf. vis (lot de 9)', attributs: { scope: 'col' } })
      ])
    ]),
    creer('tbody', {}, lignes)
  ]);

  $('contenu').replaceChildren(
    creer('div', { classe: 'recherche glass' }, [icone('loupe'), champ]),
    creer('p', { classe: 'compteur', attributs: { id: 'compteur' } }),
    creer('div', { attributs: { id: 'resultatsIPG' } }),
    creer('h2', { classe: 'sous-titre', texte: 'Tous les kits' }),
    creer('div', { classe: 'tableau-conteneur glass' }, [tableau]),
    creer('h2', { classe: 'sous-titre', texte: 'Accessoires' }),
    grilleProduits(ACCESSOIRES_IPG)
  );

  afficherResultatsIPG();
}

// Ne redessine que la liste des résultats (le champ garde le clavier ouvert)
function afficherResultatsIPG() {
  const resultats = COMPATIBILITES_IPG.filter(([marque, kit]) =>
    correspond([marque, kit, REFS_KITS[kit], REFS_VIS[kit]].join(' '), recherche)
  );

  $('compteur').textContent = recherche
    ? compter(resultats.length, 'correspondance trouvée', 'correspondances trouvées')
    : compter(resultats.length, 'correspondance', 'correspondances');

  if (resultats.length === 0) {
    $('resultatsIPG').replaceChildren(creer('p', {
      classe: 'vide',
      texte: 'Aucune marque ne correspond à « ' + recherche + ' ». Essayez avec le seul nom de la marque, sans la gamme.'
    }));
    return;
  }

  const lignes = resultats.map(([marque, kit]) => {
    // « Alphabio (Classic MUA) » → marque « Alphabio », variante « Classic MUA »
    const morceaux = marque.match(/^(.*?)\s*\((.*)\)$/);
    const nom = morceaux ? morceaux[1] : marque;
    const variante = morceaux ? creer('span', { classe: 'compat__variante', texte: morceaux[2] }) : null;

    return creer('li', { classe: 'compat__ligne glass' }, [
      creer('span', { classe: 'compat__marque' }, [nom, variante]),
      creer('span', { classe: 'compat__kit', texte: kit }),
      plaqueReference(REFS_KITS[kit], { libelle: 'Kit', petite: true }),
      plaqueReference(REFS_VIS[kit], { libelle: 'Vis ×9', petite: true })
    ]);
  });

  $('resultatsIPG').replaceChildren(creer('ul', { classe: 'compat' }, lignes));
}

// --- 7d. Les trois modules MetiSmile ---
function afficherModulesMetiSmile() {
  const module = MODULES_METISMILE[moduleActif];

  const onglets = MODULES_METISMILE.map((m, index) => creer('button', {
    classe: 'modules__onglet',
    texte: m.titre,
    attributs: { type: 'button', role: 'tab', 'data-module': String(index), 'aria-selected': String(index === moduleActif) }
  }));

  $('modules').replaceChildren(
    creer('h2', { classe: 'sous-titre', texte: 'Ce que fait MetiSmile' }),
    creer('div', { classe: 'modules__onglets', attributs: { role: 'tablist', 'aria-label': 'Fonctions MetiSmile' } }, onglets),
    creer('div', { classe: 'modules__panneau glass', attributs: { role: 'tabpanel' } }, [
      creer('h3', { texte: module.titre }),
      creer('p', {}, [creer('strong', { texte: module.introduction })]),
      creer('p', { texte: module.description }),
      creer('h4', { texte: 'Fonctionnalités' }),
      creer('ul', {}, module.points.map(point => creer('li', { texte: point }))),
      creer('div', { classe: 'interet' }, [
        creer('strong', { texte: 'Intérêt clinique' }),
        creer('br'),
        module.interet
      ])
    ])
  );
}


/* --------------------------------------------------------------------------
   8. FENÊTRE DE FICHE TECHNIQUE
   -------------------------------------------------------------------------- */
const fenetre = $('fiche');

// Ouvre la fenêtre avec les éléments donnés
function ouvrirFenetre(elements) {
  const boutonFermer = creer('button', {
    classe: 'bouton',
    attributs: { type: 'button', 'data-fermer': '' }
  }, [icone('fermer'), 'Fermer']);

  fenetre.replaceChildren(
    creer('div', { classe: 'fiche__defilement' }, [
      creer('div', { classe: 'fiche__haut' }, [boutonFermer]),
      ...elements
    ])
  );

  if (typeof fenetre.showModal === 'function') fenetre.showModal();
  else fenetre.setAttribute('open', '');
}

function fermerFenetre() {
  if (typeof fenetre.close === 'function') fenetre.close();
  else fenetre.removeAttribute('open');
}

// Photo en haut de la fiche
function photoFiche(nom) {
  const produit = trouverProduit(nom);
  if (!produit || !produit.image) return null;
  return creer('div', { classe: 'fiche__photo' }, [
    creer('img', { attributs: { src: produit.image, alt: '' } })
  ]);
}

// Lien vers la documentation du fabricant
function lienDoc(url) {
  return creer('a', {
    classe: 'bouton bouton--principal',
    attributs: { href: url, target: '_blank', rel: 'noopener noreferrer' }
  }, [icone('lien'), 'Ouvrir la documentation fabricant']);
}

// Liste « libellé : valeur »
function listeSpecs(lignes) {
  return creer('dl', { classe: 'specs' }, lignes.flatMap(([libelle, valeur]) => [
    creer('dt', { texte: libelle }),
    creer('dd', { texte: valeur })
  ]));
}

// Choisit le bon modèle de fiche selon le produit
function ouvrirFiche(nom) {
  const imprimante = FICHES_IMPRIMANTES[nom];
  const resine = RESINES.find(r => r.nom === nom);
  const descriptif = DESCRIPTIFS[nom];
  const titre = creer('h2', { texte: nom, attributs: { id: 'fiche-titre' } });

  // --- Fiche d'une imprimante 3D ---
  if (imprimante) {
    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: imprimante.description }),
        creer('h3', { texte: 'Caractéristiques techniques' }),
        listeSpecs([
          ['Dimensions machine', imprimante.dimensions],
          ['Poids', imprimante.poids],
          ['Plateau / volume utile', imprimante.plateau],
          ['Technologie', imprimante.technologie],
          ['Précision', imprimante.precision],
          ['Épaisseur de couche', imprimante.couches],
          ['Équipements', imprimante.fonctions]
        ]),
        creer('h3', { texte: 'Applications' }),
        creer('ul', {}, imprimante.applications.map(a => creer('li', { texte: a }))),
        creer('h3', { texte: 'Résines' }),
        creer('p', { texte: imprimante.resines }),
        creer('p', { classe: 'note', texte: 'Vérifiez le profil machine/résine et le protocole fabricant.' }),
        lienDoc(imprimante.doc)
      ])
    ].filter(Boolean));
    return;
  }

  // --- Fiche d'une résine ---
  if (resine) {
    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: resine.description }),
        creer('h3', { texte: 'Utilisation' }),
        creer('p', { texte: resine.usage || 'Selon indication' }),
        creer('h3', { texte: 'À savoir' }),
        creer('p', { texte: 'Valider la compatibilité machine/résine et le post-traitement.' }),
        plaqueReference(resine.ref),
        creer('p'),
        lienDoc('https://support.shining3ddental.com/en/support/solutions')
      ])
    ].filter(Boolean));
    return;
  }

  // --- Fiche des autres produits ---
  if (descriptif) {
    const machine = DIMENSIONS_POST[nom];
    const dimensions = machine
      ? [
          creer('h3', { texte: 'Dimensions et encombrement' }),
          listeSpecs([
            ['Dimensions (L × P × H)', machine.dimensions],
            ['Poids', machine.poids]
          ]),
          creer('p', { classe: 'note', texte: machine.complement })
        ]
      : [];

    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: descriptif.description }),
        ...dimensions,
        creer('h3', { texte: 'Applications' }),
        creer('p', { texte: descriptif.applications }),
        creer('h3', { texte: 'À savoir' }),
        creer('p', { texte: descriptif.aSavoir }),
        lienDoc(descriptif.lien)
      ])
    ].filter(Boolean));
  }
}

// Photo agrandie (chariots e-Motion)
function agrandirPhoto(nom) {
  const produit = trouverProduit(nom);
  if (!produit) return;

  ouvrirFenetre([
    creer('div', { classe: 'fiche__photo fiche__photo--grande' }, [
      creer('img', { attributs: { src: produit.image, alt: nom } })
    ]),
    creer('div', { classe: 'fiche__corps' }, [
      creer('h2', { texte: nom, attributs: { id: 'fiche-titre' } })
    ])
  ]);
}


/* --------------------------------------------------------------------------
   9. COPIER UNE RÉFÉRENCE
   -------------------------------------------------------------------------- */
let minuteurToast;

function afficherToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(minuteurToast);
  minuteurToast = setTimeout(() => toast.classList.remove('visible'), 1800);
}

async function copier(texte) {
  try {
    await navigator.clipboard.writeText(texte);
  } catch {
    // Méthode de secours pour les anciens navigateurs
    const zone = document.createElement('textarea');
    zone.value = texte;
    zone.setAttribute('readonly', '');
    zone.style.position = 'fixed';
    zone.style.opacity = '0';
    document.body.appendChild(zone);
    zone.select();
    document.execCommand('copy');
    zone.remove();
  }
  afficherToast(texte + ' copiée');
}


/* --------------------------------------------------------------------------
   10. RECHERCHE GLOBALE (Ctrl + K)
   Cherche dans tous les produits, toutes les résines et toutes les
   marques d'implants, avec tolérance aux fautes de frappe.
   -------------------------------------------------------------------------- */

// Construit la liste de tout ce qu'on peut trouver
function construireIndex() {
  const index = [];

  PRODUITS.forEach(p => index.push({
    type: 'produit',
    titre: p.nom,
    detail: p.section + ' · ' + p.ref,
    texte: [p.nom, p.ref, p.section, p.description].join(' '),
    image: p.image,
    section: p.section
  }));

  RESINES.forEach(r => index.push({
    type: 'produit',
    titre: r.nom,
    detail: 'Résine · ' + (r.usage || 'Selon indication') + ' · ' + r.ref,
    texte: [r.nom, r.ref, r.usage, r.description, 'résine'].join(' '),
    image: r.image,
    section: 'Résines'
  }));

  COMPATIBILITES_IPG.forEach(([marque, kit]) => index.push({
    type: 'marque',
    titre: marque,
    detail: 'Kit IPG ' + kit + ' · ' + REFS_KITS[kit] + ' · vis ' + REFS_VIS[kit],
    texte: [marque, kit, REFS_KITS[kit], REFS_VIS[kit]].join(' '),
    image: null,
    section: 'Kits IPG'
  }));

  return index;
}

const INDEX_RECHERCHE = construireIndex();

function ouvrirPalette() {
  if (!$('palette').open) $('palette').showModal();
  $('paletteChamp').select();
  afficherPalette();
}

function fermerPalette() {
  $('palette').close();
}

function afficherPalette() {
  const cherche = $('paletteChamp').value.trim();

  // Sans recherche : raccourcis vers les sections
  if (!cherche) {
    resultatsPalette = SECTIONS.map(section => ({
      type: 'section',
      titre: section.nom,
      detail: section.intro,
      image: section.icone,
      section: section.nom
    }));
    $('paletteEtat').textContent = 'Tapez un nom, une référence ou une marque · ↑ ↓ pour naviguer · Entrée pour ouvrir';
  } else {
    resultatsPalette = INDEX_RECHERCHE
      .map(entree => ({ ...entree, points: score(entree.texte, cherche) + (normaliser(entree.titre).startsWith(normaliser(cherche)) ? 50 : 0) }))
      .filter(entree => entree.points > 0)
      .sort((a, b) => b.points - a.points || a.titre.localeCompare(b.titre, 'fr'))
      .slice(0, MAX_RESULTATS);

    $('paletteEtat').textContent = resultatsPalette.length
      ? compter(resultatsPalette.length, 'résultat', 'résultats') + ' · fautes de frappe tolérées'
      : 'Aucun résultat. Essayez un terme plus court.';
  }

  indexPalette = Math.min(indexPalette, Math.max(0, resultatsPalette.length - 1));

  $('paletteResultats').replaceChildren(...resultatsPalette.map((resultat, index) => {
    const vignette = creer('span', { classe: 'palette__vignette' });
    if (resultat.image) vignette.append(creer('img', { attributs: { src: resultat.image, alt: '' } }));
    else vignette.append(icone('kit'));

    return creer('li', {
      classe: index === indexPalette ? 'selection' : '',
      attributs: { role: 'option', 'aria-selected': String(index === indexPalette) }
    }, [
      creer('button', { attributs: { type: 'button', 'data-index': String(index) } }, [
        vignette,
        creer('span', { classe: 'palette__texte' }, [
          creer('span', { classe: 'palette__titre', texte: resultat.titre }),
          creer('span', { classe: 'palette__detail', texte: resultat.detail })
        ])
      ])
    ]);
  }));
}

// Déplace la ligne sélectionnée avec les flèches
function deplacerSelection(pas) {
  if (!resultatsPalette.length) return;
  indexPalette = (indexPalette + pas + resultatsPalette.length) % resultatsPalette.length;
  afficherPalette();
  document.querySelector('#paletteResultats li.selection')?.scrollIntoView({ block: 'nearest' });
}

// Ouvre le résultat choisi
function choisirResultat(index) {
  const resultat = resultatsPalette[index];
  if (!resultat) return;
  fermerPalette();

  // Une marque d'implant : on ouvre Kits IPG avec la recherche remplie
  if (resultat.type === 'marque') {
    choisirSection('Kits IPG');
    recherche = resultat.titre;
    afficherKitsIPG();
    return;
  }

  // Une section ou un produit : on ouvre la section
  if (resultat.section !== sectionActive) choisirSection(resultat.section);
  if (resultat.type !== 'produit') return;

  // Résines : on enlève les filtres pour être sûr de voir la carte
  if (resultat.section === 'Résines' && usagesCoches.size) {
    usagesCoches.clear();
    afficherListeResines();
  }

  // On fait défiler jusqu'à la carte et on la met en évidence
  requestAnimationFrame(() => {
    const carte = document.querySelector('[data-produit="' + CSS.escape(resultat.titre) + '"]');
    if (!carte) return;
    carte.scrollIntoView({ behavior: 'smooth', block: 'center' });
    carte.classList.remove('flash');
    void carte.offsetWidth;     // relance l'animation
    carte.classList.add('flash');
  });
}


/* --------------------------------------------------------------------------
   11. CLICS ET SAISIE
   Un seul « écouteur » par zone, qui regarde sur quoi on a cliqué.
   -------------------------------------------------------------------------- */
function brancherEvenements() {
  // Rail d'icônes

  $('menu').addEventListener('click', event => {
    const bouton = event.target.closest('[data-section]');
    if (bouton) choisirSection(bouton.dataset.section);
  });


  // Clic dans le contenu : copier, ouvrir une fiche, agrandir, filtre, module
  $('contenu').addEventListener('click', event => {
    const cible = event.target.closest('[data-copier], [data-fiche], [data-zoom], [data-module], [data-usage]');
    if (!cible) return;

    if (cible.dataset.copier) {
      copier(cible.dataset.copier);
    } else if (cible.dataset.fiche) {
      ouvrirFiche(cible.dataset.fiche);
    } else if (cible.dataset.zoom) {
      agrandirPhoto(cible.dataset.zoom);
    } else if (cible.dataset.usage) {
      const usage = cible.dataset.usage;
      usagesCoches.has(usage) ? usagesCoches.delete(usage) : usagesCoches.add(usage);
      afficherListeResines();
    } else if (cible.dataset.module !== undefined) {
      moduleActif = Number(cible.dataset.module);
      afficherModulesMetiSmile();
    }
  });

  // Saisie dans la recherche IPG
  $('contenu').addEventListener('input', event => {
    if (event.target.id !== 'recherche') return;
    recherche = event.target.value;
    afficherResultatsIPG();
  });

  // Fenêtre de fiche : bouton Fermer, référence copiable, ou fond sombre autour
  fenetre.addEventListener('click', event => {
    if (event.target === fenetre || event.target.closest('[data-fermer]')) {
      fermerFenetre();
      return;
    }
    const plaque = event.target.closest('[data-copier]');
    if (plaque) copier(plaque.dataset.copier);
  });

  // Recherche globale
  $('boutonRecherche').addEventListener('click', ouvrirPalette);
  $('paletteChamp').addEventListener('input', () => {
    indexPalette = 0;
    afficherPalette();
  });
  $('paletteResultats').addEventListener('click', event => {
    const bouton = event.target.closest('[data-index]');
    if (bouton) choisirResultat(Number(bouton.dataset.index));
  });
  $('palette').addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); deplacerSelection(1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); deplacerSelection(-1); }
    if (event.key === 'Enter') { event.preventDefault(); choisirResultat(indexPalette); }
  });
  $('palette').addEventListener('click', event => {
    if (event.target === $('palette')) fermerPalette();
  });

  // Raccourcis clavier : Ctrl/Cmd + K ou « / » ouvrent la recherche
  document.addEventListener('keydown', event => {
    const enTrainDeTaper = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      ouvrirPalette();
    } else if (event.key === '/' && !enTrainDeTaper) {
      event.preventDefault();
      ouvrirPalette();
    }
  });
}


/* --------------------------------------------------------------------------
   12. DÉMARRAGE + MODE HORS CONNEXION
   -------------------------------------------------------------------------- */
remplirIcones();
brancherEvenements();
afficherMenu();
afficherSection();

// Le service worker (sw.js) garde une copie de l'app pour l'ouvrir
// même sans réseau. Il charge toujours la version en ligne en priorité.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sans effet */ });
  });
}
