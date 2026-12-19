// ================================================================
//  CalibResin (version simple)
//  Lis ce fichier de haut en bas : chaque partie explique ce qu'elle fait.
//  Les lignes qui commencent par // sont des commentaires : l'ordinateur les ignore.
// ================================================================


// ---------------------------------------------------------------
// 1. PETITS OUTILS
// ---------------------------------------------------------------

// Trouve un élément de la page à partir de son id (ex. $('r-xy')).
function $(id) {
  return document.getElementById(id);
}

// Lit un nombre dans un champ de saisie.
// Accepte la virgule (12,5) comme le point (12.5). Renvoie NaN (« pas un nombre ») si le champ est vide.
function lire(id) {
  var texte = $(id).value.trim().replace(',', '.');
  if (texte === '') return NaN;
  return Number(texte);
}

// Transforme un nombre en texte avec une virgule (ex. 99.6016 -> "99,602").
function afficher(nombre, decimales) {
  return nombre.toFixed(decimales).replace('.', ',');
}

// Vrai si TOUS les nombres donnés sont de vrais nombres (aucun champ vide ou illisible).
function tousValides() {
  for (var i = 0; i < arguments.length; i++) {
    if (!isFinite(arguments[i])) return false;
  }
  return true;
}

// Fabrique le petit rectangle de résultat : un titre, une grosse valeur, un détail.
function boite(titre, valeur, detail) {
  return '<div class="boite"><small>' + titre + '</small><b>' + valeur + '</b>' +
         (detail ? '<small>' + detail + '</small>' : '') + '</div>';
}

// Message gris affiché tant qu'il manque des valeurs.
function message(texte) {
  return '<div class="erreur">' + texte + '</div>';
}


// ---------------------------------------------------------------
// 2. LES PAGES (boutons du haut)
// ---------------------------------------------------------------

var pages = ['guide', 'expo', 'piece', 'xy', 'z'];   // les noms de nos 5 pages

// Affiche la page demandée et cache les autres.
function montrer(nom) {
  for (var i = 0; i < pages.length; i++) {
    var estCellePage = (pages[i] === nom);
    $('page-' + pages[i]).hidden = !estCellePage;                       // cache ou montre la page
    $('btn-' + pages[i]).classList.toggle('actif', estCellePage);       // colore le bouton actif
  }
  window.scrollTo(0, 0);                                                // remonte en haut
}

// Relie chaque bouton à sa page : quand on clique, on appelle montrer().
pages.forEach(function (nom) {
  $('btn-' + nom).onclick = function () { montrer(nom); };
});


// ---------------------------------------------------------------
// 3. EXPOSITION DE LA RÉSINE
// ---------------------------------------------------------------
// Principe : l'épaisseur durcie suit une loi logarithmique du temps :
//     épaisseur = Dp × ln(temps / tc)
// Avec deux mesures (temps, épaisseur) on trouve Dp et tc, puis on en déduit le temps pour la couche voulue.

function calculerExposition() {
  var t1 = lire('e-t1'), c1 = lire('e-c1');       // première mesure : temps et épaisseur
  var t2 = lire('e-t2'), c2 = lire('e-c2');       // deuxième mesure
  var couche = lire('e-couche');                  // hauteur de couche de l'impression

  if (!tousValides(t1, c1, t2, c2, couche)) {
    $('r-expo').innerHTML = message('Entre les deux mesures (temps et épaisseur) pour voir le résultat.');
    return;
  }
  if (t1 <= 0 || t2 <= 0 || c1 <= 0 || c2 <= 0 || couche <= 0 || t1 === t2) {
    $('r-expo').innerHTML = message('Les valeurs doivent être positives et les deux temps différents.');
    return;
  }
  // On veut t1 < t2 : sinon on échange les deux mesures.
  if (t2 < t1) {
    var tmp = t1; t1 = t2; t2 = tmp;
    tmp = c1; c1 = c2; c2 = tmp;
  }
  if (c2 <= c1) {
    $('r-expo').innerHTML = message('Un temps plus long doit donner une épaisseur plus grande : vérifie tes mesures.');
    return;
  }

  var dp = (c2 - c1) / Math.log(t2 / t1);         // profondeur de pénétration de la lumière (mm)
  var tc = t1 * Math.exp(-c1 / dp);               // temps critique (s) : en dessous, rien ne durcit
  var cible = couche * 2;                         // on vise une épaisseur durcie de 2 fois la couche
  var temps = tc * Math.exp(cible / dp);          // temps d'exposition à régler dans le slicer

  $('r-expo').innerHTML =
    boite('Temps d\'exposition conseillé', afficher(temps, 2) + ' s', 'pour une couche de ' + afficher(couche, 3) + ' mm') +
    boite('Pénétration Dp', afficher(dp * 1000, 0) + ' µm', '') +
    boite('Temps critique', afficher(tc, 2) + ' s', '') +
    '<p class="note">Pour les premières couches (« base »), compte environ ' + afficher(temps * 6, 0) +
    ' à ' + afficher(temps * 12, 0) + ' s.</p>';
}


// ---------------------------------------------------------------
// 4. ÉCHELLE XY ET COMPENSATION DE CONTOUR
// ---------------------------------------------------------------
// Sur chaque axe, la lumière diffuse un peu : la cote extérieure devient plus GRANDE et la cote intérieure plus PETITE.
// Avec s = échelle réelle et b = excès de chaque côté :
//     mesuré extérieur = théorique extérieur × s + 2b
//     mesuré intérieur = théorique intérieur × s − 2b
// En additionnant ces deux lignes, les « 2b » s'annulent et on trouve s. Ensuite on en déduit b.

function analyserAxe(nomExt, nomInt, mesExt, mesInt, echelleAppliquee) {
  var s = (mesExt + mesInt) / (nomExt + nomInt);        // échelle réelle (1 = parfait)
  var b = (mesExt - nomExt * s) / 2;                    // excès de contour par côté (mm)
  return {
    s: s,
    b: b,
    nouvelleEchelle: echelleAppliquee / s,              // échelle à régler dans le slicer (%)
    erreurExt: mesExt - nomExt,                         // écart brut de la cote extérieure
    erreurInt: mesInt - nomInt                          // écart brut de la cote intérieure
  };
}

function calculerXY() {
  // On lit les 12 champs.
  var nxe = lire('xy-nxe'), nxi = lire('xy-nxi'), mxe = lire('xy-mxe'), mxi = lire('xy-mxi');   // axe X
  var nye = lire('xy-nye'), nyi = lire('xy-nyi'), mye = lire('xy-mye'), myi = lire('xy-myi');   // axe Y
  var ax = lire('xy-ax'), ay = lire('xy-ay'), ac = lire('xy-ac');                                // réglages déjà appliqués

  var okX = tousValides(nxe, nxi, mxe, mxi, ax) && nxe > 0 && nxi > 0 && mxe > 0 && mxi > 0 && ax > 0;
  var okY = tousValides(nye, nyi, mye, myi, ay) && nye > 0 && nyi > 0 && mye > 0 && myi > 0 && ay > 0;
  if (!tousValides(ac)) ac = 0;                         // compensation vide = 0

  if (!okX && !okY) {
    $('r-xy').innerHTML = message('Entre les deux cotes mesurées (extérieure et intérieure) d\'au moins un axe.');
    return;
  }

  var html = '';
  var sommeB = 0, nombreB = 0;                          // pour faire la moyenne de b sur X et Y

  if (okX) {
    var x = analyserAxe(nxe, nxi, mxe, mxi, ax);
    html += boite('Nouvelle échelle X', afficher(x.nouvelleEchelle, 3) + ' %',
                  'écart extérieur ' + afficher(x.erreurExt, 3) + ' mm, intérieur ' + afficher(x.erreurInt, 3) + ' mm');
    sommeB += x.b; nombreB++;
  }
  if (okY) {
    var y = analyserAxe(nye, nyi, mye, myi, ay);
    html += boite('Nouvelle échelle Y', afficher(y.nouvelleEchelle, 3) + ' %',
                  'écart extérieur ' + afficher(y.erreurExt, 3) + ' mm, intérieur ' + afficher(y.erreurInt, 3) + ' mm');
    sommeB += y.b; nombreB++;
  }

  // Le slicer n'a qu'une seule compensation : on prend la moyenne de X et Y, qu'on ajoute à celle déjà appliquée.
  var compensation = ac + sommeB / nombreB;
  html += boite('Compensation de contour', afficher(compensation, 3) + ' mm',
                'par côté. Une valeur positive réduit les contours (« XY size compensation »).');
  html += '<p class="note">Applique ces valeurs dans ton slicer, réimprime la pièce, puis entre les nouvelles mesures ' +
          'en indiquant les réglages utilisés : le résultat doit converger en 1 à 2 passes.</p>';
  $('r-xy').innerHTML = html;
}


// ---------------------------------------------------------------
// 5. ÉCHELLE Z
// ---------------------------------------------------------------
// Avec deux hauteurs mesurées, on trace une droite : mesuré = s × théorique + décalage.
//   s        = erreur proportionnelle à la hauteur (l'échelle)
//   décalage = erreur constante (souvent due aux premières couches)

function calculerZ() {
  var h1 = lire('z-h1'), m1 = lire('z-m1'), h2 = lire('z-h2'), m2 = lire('z-m2'), a = lire('z-a');

  if (!tousValides(h1, m1, h2, m2, a) || h1 <= 0 || m1 <= 0 || h2 <= 0 || m2 <= 0 || a <= 0 || h1 === h2) {
    $('r-z').innerHTML = message('Entre les deux hauteurs théoriques et leurs mesures.');
    return;
  }

  var s = (m2 - m1) / (h2 - h1);                 // pente de la droite = échelle réelle
  var decalage = m1 - s * h1;                    // erreur constante (mm)
  var nouvelleEchelle = a / s;                   // échelle Z à régler (%)

  var html = boite('Nouvelle échelle Z', afficher(nouvelleEchelle, 3) + ' %', 'échelle mesurée : ' + afficher(s, 4)) +
             boite('Décalage constant', afficher(decalage, 3) + ' mm', '');
  if (decalage > 0.05) {
    html += '<p class="note">Tes pièces sont trop hautes d\'une valeur constante : vérifie l\'exposition des couches de base et le nombre de couches de base.</p>';
  } else if (decalage < -0.05) {
    html += '<p class="note">Tes pièces sont trop basses d\'une valeur constante : vérifie le niveau du plateau et l\'exposition de base.</p>';
  }
  $('r-z').innerHTML = html;
}


// ---------------------------------------------------------------
// 6. PIÈCE DE TEST (fichier STL)
// ---------------------------------------------------------------
// Un fichier STL est une liste de triangles. Chaque triangle = 3 points (x, y, z) en mm.
// On fabrique les triangles, puis on les écrit au format STL « binaire ».

var triangles = [];                                         // la liste de tous les triangles

// Ajoute un triangle à la liste.
function triangle(a, b, c) { triangles.push([a, b, c]); }
// Ajoute un quadrilatère (= 2 triangles).
function carre(a, b, c, d) { triangle(a, b, c); triangle(a, c, d); }

// Un pavé droit plein (utilisé pour les colonnes Z).
function pave(x0, y0, z0, x1, y1, z1) {
  carre([x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]);   // dessous
  carre([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);   // dessus
  carre([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);   // face avant
  carre([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]);   // face arrière
  carre([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]);   // face gauche
  carre([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]);   // face droite
}

// Un cadre rectangulaire creux : extérieur de (0,0) à (X,Y), parois d'épaisseur « e », hauteur « h ».
function cadre(X, Y, e, h) {
  var ix0 = e, iy0 = e, ix1 = X - e, iy1 = Y - e;                   // coins du trou intérieur
  // 4 parois extérieures
  carre([0, 0, 0], [X, 0, 0], [X, 0, h], [0, 0, h]);
  carre([X, Y, 0], [0, Y, 0], [0, Y, h], [X, Y, h]);
  carre([0, Y, 0], [0, 0, 0], [0, 0, h], [0, Y, h]);
  carre([X, 0, 0], [X, Y, 0], [X, Y, h], [X, 0, h]);
  // 4 parois intérieures (tournées vers le trou)
  carre([ix0, iy0, 0], [ix0, iy0, h], [ix1, iy0, h], [ix1, iy0, 0]);
  carre([ix1, iy1, 0], [ix1, iy1, h], [ix0, iy1, h], [ix0, iy1, 0]);
  carre([ix0, iy1, 0], [ix0, iy1, h], [ix0, iy0, h], [ix0, iy0, 0]);
  carre([ix1, iy0, 0], [ix1, iy0, h], [ix1, iy1, h], [ix1, iy1, 0]);
  // dessus et dessous : 4 trapèzes chacun (la bande autour du trou)
  var A = [0, 0], B = [X, 0], E = [X, Y], G = [0, Y];               // coins extérieurs
  var D = [ix0, iy0], C = [ix1, iy0], F = [ix1, iy1], H = [ix0, iy1]; // coins intérieurs
  var bandes = [[A, B, C, D], [B, E, F, C], [E, G, H, F], [G, A, D, H]];
  bandes.forEach(function (p) {
    carre([p[0][0], p[0][1], h], [p[1][0], p[1][1], h], [p[2][0], p[2][1], h], [p[3][0], p[3][1], h]);   // dessus
    carre([p[3][0], p[3][1], 0], [p[2][0], p[2][1], 0], [p[1][0], p[1][1], 0], [p[0][0], p[0][1], 0]);   // dessous
  });
}

// Construit toute la pièce de test : le cadre, puis les deux colonnes à droite.
function construirePiece(X, Y, paroi, hauteur) {
  triangles = [];                                                    // on repart d'une liste vide
  cadre(X, Y, paroi, hauteur);
  pave(X + 8, 0, 0, X + 18, 10, 10);                                 // colonne de 10 mm de haut
  pave(X + 22, 0, 0, X + 32, 10, 30);                                // colonne de 30 mm de haut
  return { largeur: X + 32, profondeur: Y };                         // taille totale de la pièce
}

// Écrit les triangles au format STL binaire.
function fabriquerSTL(largeur, profondeur) {
  var octets = new ArrayBuffer(84 + triangles.length * 50);          // 84 octets d'en-tête + 50 par triangle
  var vue = new DataView(octets);
  vue.setUint32(80, triangles.length, true);                         // nombre de triangles
  var pos = 84;
  triangles.forEach(function (t) {
    // Direction de la face (« normale »), calculée avec un produit vectoriel.
    var ux = t[1][0] - t[0][0], uy = t[1][1] - t[0][1], uz = t[1][2] - t[0][2];
    var vx = t[2][0] - t[0][0], vy = t[2][1] - t[0][1], vz = t[2][2] - t[0][2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    var longueur = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    vue.setFloat32(pos, nx / longueur, true); vue.setFloat32(pos + 4, ny / longueur, true); vue.setFloat32(pos + 8, nz / longueur, true);
    pos += 12;
    // Les 3 points du triangle, centrés sur le plateau (on retire la moitié de la taille en X et Y).
    for (var i = 0; i < 3; i++) {
      vue.setFloat32(pos, t[i][0] - largeur / 2, true);
      vue.setFloat32(pos + 4, t[i][1] - profondeur / 2, true);
      vue.setFloat32(pos + 8, t[i][2], true);
      pos += 12;
    }
    pos += 2;                                                        // 2 octets inutilisés à la fin de chaque triangle
  });
  return octets;
}

// Quand on clique sur « Télécharger » : on vérifie les valeurs, on fabrique le fichier, on le télécharge.
$('btn-stl').onclick = function () {
  var X = lire('p-x'), Y = lire('p-y'), paroi = lire('p-paroi'), h = lire('p-h');
  var valide = tousValides(X, Y, paroi, h) && X >= 20 && X <= 120 && Y >= 20 && Y <= 120 &&
               paroi >= 1.5 && paroi <= 10 && paroi * 2 + 4 < Math.min(X, Y) && h >= 3 && h <= 40;
  if (!valide) {
    $('m-stl').textContent = 'Valeurs hors limites : extérieur 20 à 120 mm, paroi 1,5 à 10 mm, hauteur 3 à 40 mm.';
    return;
  }
  var taille = construirePiece(X, Y, paroi, h);
  var fichier = new Blob([fabriquerSTL(taille.largeur, taille.profondeur)], { type: 'model/stl' });
  var lien = document.createElement('a');                            // un lien invisible...
  lien.href = URL.createObjectURL(fichier);
  lien.download = 'calibresin-' + X + 'x' + Y + '.stl';              // ...avec le nom du fichier
  lien.click();                                                      // ...sur lequel on clique pour télécharger
  $('m-stl').textContent = 'Pièce de ' + afficher(taille.largeur, 0) + ' × ' + afficher(taille.profondeur, 0) +
                           ' mm. Importe-la dans ton slicer sans la tourner ni la mettre à l\'échelle.';
};


// ---------------------------------------------------------------
// 7. SE SOUVENIR DES VALEURS ET RECALCULER
// ---------------------------------------------------------------

function toutCalculer() {
  calculerExposition();
  calculerXY();
  calculerZ();
}

// Pour chaque champ de la page :
document.querySelectorAll('input').forEach(function (champ) {
  var memoire = localStorage.getItem('calibresin-' + champ.id);     // valeur gardée la dernière fois
  if (memoire !== null) champ.value = memoire;                      // on la remet dans le champ
  champ.addEventListener('input', function () {                     // à chaque frappe :
    localStorage.setItem('calibresin-' + champ.id, champ.value);    //   on garde la valeur
    toutCalculer();                                                 //   et on recalcule
  });
});

toutCalculer();                                                     // premier calcul au chargement
montrer('guide');                                                   // on commence sur la page Guide


// ---------------------------------------------------------------
// 8. MODE HORS LIGNE (service worker)
// ---------------------------------------------------------------
// Le fichier sw.js garde l'application en mémoire pour qu'elle marche sans internet.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
