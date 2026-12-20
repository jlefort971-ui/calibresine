'use strict';

/* ==========================================================================
   SHINING 3D FINDER — DONNÉES DU CATALOGUE
   --------------------------------------------------------------------------
   Ce fichier ne contient QUE des données : aucune logique d'affichage.
   Pour ajouter ou corriger un produit, il suffit de modifier ce fichier.
   L'affichage est géré par app.js.
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. LES SECTIONS (le menu)
   nom    : texte affiché dans le menu
   icone  : petite image du menu
   intro  : phrase affichée sous le titre de la section
   -------------------------------------------------------------------------- */
const SECTIONS = [
  { nom: "Caméras IOS", icone: "assets/Logo-elite.png",
    intro: "Scanners intra-oraux Aoralscan, filaires et sans fil." },
  { nom: "Kits IPG", icone: "assets/Logo-kit.png",
    intro: "Trouvez le kit de scanbodies et les vis adaptés à une marque d'implant." },
  { nom: "Impression 3D", icone: "assets/logo-print.png",
    intro: "Imprimantes AccuFab et Ceramix Nano, avec leur fiche technique." },
  { nom: "MetiSmile", icone: "assets/Logo-meti.png",
    intro: "Scanner facial 3D et analyse des mouvements mandibulaires." },
  { nom: "Cart", icone: "assets/logo-emotion.png",
    intro: "Chariots e-Motion tout-en-un pour Aoralscan Elite." },
  { nom: "Scanners labo", icone: "assets/Logo-Autoscan.png",
    intro: "Scanners de laboratoire AutoScan." },
  { nom: "Post-traitement", icone: "assets/Logo-poste-traitement.png",
    intro: "Lavage et post-polymérisation des pièces imprimées." },
  { nom: "Résines", icone: "assets/Logo-resines.png",
    intro: "Résines SHINING 3D, à filtrer par indication." }
];


/* --------------------------------------------------------------------------
   2. LES PRODUITS (caméras, imprimantes, MetiSmile, chariots, labo, post-traitement)
   section     : doit correspondre exactement au nom d'une section ci-dessus
   nom         : nom du produit
   ref         : référence fabricant
   description : courte phrase sous le nom
   image       : chemin de la photo dans le dossier assets/
   -------------------------------------------------------------------------- */
const PRODUITS = [

  // ----- Caméras IOS
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan Elite Wireless",
    ref:         "À confirmer",
    description: "Scanner intraoral sans fil avec technologie IPG.",
    image:       "assets/shining elite ipg.jpg"
  },
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan Elf",
    ref:         "C001801",
    description: "Scanner intraoral.",
    image:       "assets/elf.png"
  },
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan Elite filaire",
    ref:         "À confirmer",
    description: "Scanner intraoral avec photogrammétrie IPG intégrée.",
    image:       "assets/ELITE FILAIRE .png"
  },
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan Elite Wireless Neo",
    ref:         "C011695",
    description: "Scanner intraoral sans fil. Configuration IPG à vérifier.",
    image:       "assets/neo.png"
  },
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan 3 filaire",
    ref:         "C3143",
    description: "Scanner intraoral filaire.",
    image:       "assets/aoral 3.png"
  },
  {
    section:     "Caméras IOS",
    nom:         "Aoralscan 3 Wireless",
    ref:         "C6267",
    description: "Scanner intraoral sans fil.",
    image:       "assets/aoral 3.png"
  },

  // ----- Impression 3D
  {
    section:     "Impression 3D",
    nom:         "AccuFab-Aris",
    ref:         "C011740",
    description: "Imprimante 3D dentaire.",
    image:       "assets/accufab aris.png"
  },
  {
    section:     "Impression 3D",
    nom:         "AccuFab-F1",
    ref:         "C010350",
    description: "Imprimante 3D dentaire.",
    image:       "assets/accufab-f1.png"
  },
  {
    section:     "Impression 3D",
    nom:         "AccuFab-CEL",
    ref:         "C8910",
    description: "Imprimante 3D dentaire.",
    image:       "assets/accufab cell.jpg"
  },
  {
    section:     "Impression 3D",
    nom:         "Ceramix Nano",
    ref:         "Pas de ref",
    description: "Équipement chaireside.",
    image:       "assets/ceramix nano.jpg"
  },

  // ----- MetiSmile
  {
    section:     "MetiSmile",
    nom:         "MetiSmile",
    ref:         "C6927",
    description: "Scanner facial 3D.",
    image:       "assets/metismile .png"
  },
  {
    section:     "MetiSmile",
    nom:         "MetiSmile-MR",
    ref:         "C010483",
    description: "Scanner facial avec suivi des mouvements mandibulaires.",
    image:       "assets/metismile MR.jpg"
  },

  // ----- Cart
  {
    section:     "Cart",
    nom:         "e-Motion HP Elite",
    ref:         "SS2.10.00.0017",
    description: "Chariot tout-en-un pour Aoralscan Elite.",
    image:       "assets/emotion.jpg"
  },
  {
    section:     "Cart",
    nom:         "e-Motion Mac Elite",
    ref:         "SS2.10.00.0005",
    description: "Chariot tout-en-un avec Mac mini pour Aoralscan Elite.",
    image:       "assets/emotion.jpg"
  },

  // ----- Scanners labo
  {
    section:     "Scanners labo",
    nom:         "AutoScan DS-EX Pro (H)",
    ref:         "C9385",
    description: "Scanner de laboratoire dentaire.",
    image:       "assets/autoscan ds ex pro(H).png"
  },
  {
    section:     "Scanners labo",
    nom:         "AutoScan DS-EX Pro (C)",
    ref:         "C9210",
    description: "Scanner de laboratoire dentaire.",
    image:       "assets/autoscan ds ex pro(c).png"
  },

  // ----- Post-traitement
  {
    section:     "Post-traitement",
    nom:         "FabWash",
    ref:         "C7126",
    description: "Station de lavage des impressions résine.",
    image:       "assets/fabwash.jpg"
  },
  {
    section:     "Post-traitement",
    nom:         "FabCure 2",
    ref:         "C5107",
    description: "Station de post-polymérisation.",
    image:       "assets/fab cure 2.jpg"
  },
  {
    section:     "Post-traitement",
    nom:         "FabCure N2",
    ref:         "C010443",
    description: "Station de post-polymérisation sous azote.",
    image:       "assets/fab cure 2N.jpg"
  }
];


/* --------------------------------------------------------------------------
   3. KITS IPG
   3a. Les accessoires IPG (affichés sous la liste des kits)
   -------------------------------------------------------------------------- */
const ACCESSOIRES_IPG = [
  {
    nom:         'Scanflags / Cap Scanbody',
    ref:         'Selon le set',
    description: 'Cap Scanbody pour photogrammétrie IPG.',
    image:       'assets/scanflag only.png'
  },
  {
    nom:         'Vis détachables',
    ref:         'Selon le set',
    description: 'Vis pour scanbodies codés IPG.',
    image:       'assets/visses.png'
  }
];

/* 3b. Référence de chaque kit (code du kit -> référence fabricant) */
const REFS_KITS = {
  "D48-A":     "ZA00300",
  "D48-B":     "ZA00299",
  "D48-C":     "ZA00298",
  "D48-D":     "ZA00297",
  "D48-E":     "ZA00296",
  "D48-F":     "ZA00295",
  "D48-G":     "ZA00294",
  "D48-H":     "ZA00293",
  "D48-I":     "ZA00309",
  "D48-J":     "ZA00310",
  "D48-K":     "ZA00343",
  "D48-L":     "ZA00342",
  "D43-A":     "ZA00352",
  "D35-A":     "ZA00355",
  "D35-B":     "ZA00351",
  "D48M2-A":   "ZA00350",
  "D43-B":     "ZA00439",
  "D40-A":     "ZA00398",
  "D38M2-A":   "ZA00441",
  "D40-B":     "À confirmer"
};

/* 3c. Référence des vis détachables de chaque kit (lot de 9) */
const REFS_VIS = {
  "D48-A":     "ZA01028",
  "D48-B":     "ZA01029",
  "D48-C":     "ZA01030",
  "D48-D":     "ZA01031",
  "D48-E":     "ZA01032",
  "D48-F":     "ZA01034",
  "D48-G":     "ZA01033",
  "D48-H":     "ZA01035",
  "D48-I":     "ZA01036",
  "D48-J":     "ZA01037",
  "D48-K":     "ZA01070",
  "D48-L":     "ZA01069",
  "D43-A":     "ZA01179",
  "D35-A":     "ZA01180",
  "D35-B":     "ZA01181",
  "D48M2-A":   "ZA01182",
  "D43-B":     "ZA01230",
  "D40-A":     "ZA01231",
  "D38M2-A":   "ZA01232",
  "D40-B":     "À confirmer"
};

/* 3d. Compatibilités : [ marque d'implant , code du kit ]
   Une ligne = une correspondance. Une marque peut apparaître plusieurs fois. */
const COMPATIBILITES_IPG = [
  ["A2 Implant",                                     "D43-A"],
  ["AB Dent",                                        "D48-A"],
  ["Abutments4Life",                                 "D48-C"],
  ["ACH Medical",                                    "D48-A"],
  ["ADIN",                                           "D48-A"],
  ["AISER SA",                                       "D48-A"],
  ["Alpha Dent",                                     "D48-A"],
  ["Alphabio",                                       "D48-A"],
  ["Alphabio (Classic MUA)",                         "D48-I"],
  ["Alphabio (MUA 3,5 mm)",                          "D35-A"],
  ["Ankylos (Balance Base Abutment C)",              "D43-A"],
  ["Anthogyr",                                       "D48-A"],
  ["Anthogyr (Axiom Multi-Unit MU N)",               "D40-B"],
  ["Argon",                                          "D48-A"],
  ["ARUM Dentistry",                                 "D48-C"],
  ["ASTEM",                                          "D48-A"],
  ["Astra-EV",                                       "D48-A"],
  ["Astra-EV",                                       "D48-D"],
  ["Avinent",                                        "D48-A"],
  ["Avinent",                                        "D48-D"],
  ["Avinent (SLIM 3.6 Uniblock)",                    "D35-B"],
  ["B&B",                                            "D48-A"],
  ["B&B",                                            "D48-D"],
  ["B&B (Monoblock M16)",                            "D48-G"],
  ["BEGO",                                           "D48-F"],
  ["BHS30 (Slim MU Paltop Series)",                  "D40-A"],
  ["Bilimplant",                                     "D48-D"],
  ["Bio3",                                           "D43-B"],
  ["Bioconcept",                                     "D48-A"],
  ["BioHorizon",                                     "D48-A"],
  ["Bioinfinity",                                    "D48-A"],
  ["Bioinfinity",                                    "D48-D"],
  ["Biomax",                                         "D48-A"],
  ["Bioner",                                         "D48-A"],
  ["Bioner (MUA 3,5 mm)",                            "D35-A"],
  ["BIOSTI",                                         "D48-A"],
  ["BIOSTI",                                         "D48-D"],
  ["Biotech Dental",                                 "D48-A"],
  ["Bredent (copySKY uni.cone)",                     "D48-H"],
  ["BTI",                                            "D48-A"],
  ["BTI",                                            "D48-D"],
  ["BTI (certaines références MULTI-IM Ø3,5)",       "D35-A"],
  ["BTK",                                            "D48-A"],
  ["C-TECH",                                         "D48-A"],
  ["C-TECH (OMNI)",                                  "D48-C"],
  ["Camlog",                                         "D48-A"],
  ["Camlog (CON ELOG bar abutment 4,3 mm)",          "D43-B"],
  ["Cortex",                                         "D48-A"],
  ["Cowellmedi",                                     "D48-C"],
  ["CRS",                                            "D48-D"],
  ["Cybermed",                                       "D48-G"],
  ["Dentis",                                         "D48-A"],
  ["Dentium",                                        "D48-C"],
  ["DESS",                                           "D48-A"],
  ["DIO",                                            "D48-E"],
  ["Ditron",                                         "D48-A"],
  ["Ditron (tissue level)",                          "D48-K"],
  ["DTI",                                            "D48-A"],
  ["DTI",                                            "D48-D"],
  ["ETK / Lyra",                                     "D48-A"],
  ["Evoss Inplant",                                  "D48-G"],
  ["EXAKTUS",                                        "D48-A"],
  ["Forever",                                        "D48-A"],
  ["Galimplant",                                     "D48-A"],
  ["Galimplant (MUSR transepithelial Ø4,8 ROTA)",    "D48M2-A"],
  ["Global D (conique 4,3 mm, version standard)",    "D48-I"],
  ["Global D (conique 4,7 mm)",                      "D48-B"],
  ["GMI",                                            "D48-A"],
  ["HIOSSEN",                                        "D48-A"],
  ["i-LiNQ",                                         "D48-A"],
  ["IBODONTIT",                                      "D48-A"],
  ["ICX",                                            "D48-A"],
  ["IDI (IDUnit M1.6)",                              "D48-G"],
  ["iml",                                            "D48-A"],
  ["iml (+)",                                        "D48-G"],
  ["Implance-Aggressor",                             "D48-G"],
  ["Implant Direct (screw-indirect implant)",        "D48-K"],
  ["ImplantDirect",                                  "D48-A"],
  ["Implantswiss",                                   "D48-G"],
  ["Inserta (PROFILO MUA)",                          "D38M2-A"],
  ["IPD",                                            "D48-A"],
  ["IZEN",                                           "D48-A"],
  ["JDentalCare",                                    "D48-A"],
  ["Kinetical",                                      "D48-G"],
  ["LASAK",                                          "D48-A"],
  ["Macross",                                        "D48-G"],
  ["Mech & Human",                                   "D48-A"],
  ["Medentika",                                      "D48-A"],
  ["Megagen (AXA)",                                  "D48-L"],
  ["Megagen (N-type)",                               "D48-A"],
  ["Megagen (S-type)",                               "D48-B"],
  ["Meisinger",                                      "D48-A"],
  ["Meisinger",                                      "D48-D"],
  ["Microdent",                                      "D48-A"],
  ["Microdent",                                      "D48-D"],
  ["MIS",                                            "D48-G"],
  ["ML (Mini Pilar Plat 4.0)",                       "D48M2-A"],
  ["MODE",                                           "D48-A"],
  ["MPI",                                            "D48-A"],
  ["MPI",                                            "D48-D"],
  ["MSDI",                                           "D48-G"],
  ["Neo Biotech",                                    "D48-A"],
  ["Neodent",                                        "D48-A"],
  ["Neodent (GM Micro)",                             "D35-A"],
  ["Neokings",                                       "D48-A"],
  ["Neokings (Micro MUA)",                           "D35-A"],
  ["Neoss",                                          "D48M2-A"],
  ["New Ancorvis",                                   "D48-A"],
  ["Nobel Biocare",                                  "D48-A"],
  ["Noris",                                          "D48-A"],
  ["NOTCH",                                          "D48-A"],
  ["NTA",                                            "D48-A"],
  ["Nucleoss",                                       "D48-G"],
  ["Osstem",                                         "D48-A"],
  ["Paltop",                                         "D48-C"],
  ["Prodent Italia",                                 "D48-A"],
  ["Rex Implant",                                    "D48-G"],
  ["Ritter (vis 1.4)",                               "D48-A"],
  ["Ritter (vis 1.6)",                               "D48-G"],
  ["SGS Dental",                                     "D48-A"],
  ["SIC (barre et bridge)",                          "D48-J"],
  ["SIN",                                            "D48-A"],
  ["SIN (Conical Strong SW, hexagone interne)",      "D48-B"],
  ["SIS",                                            "D48-A"],
  ["Southern Implants",                              "D48-A"],
  ["Straumann (SRA Ø4,6, ancien et nouveau design)", "D48-D"],
  ["Surcam (PRO.GRIP)",                              "D48-C"],
  ["Surcam (PRO.SEAL)",                              "D48-A"],
  ["Sweden & Martina",                               "D48-A"],
  ["Thommen Medical",                                "D48-A"],
  ["Ticare",                                         "D48-A"],
  ["Trausim",                                        "D48-A"],
  ["Tree-Oss",                                       "D48-A"],
  ["TRI (matrix P37/P45)",                           "D48-A"],
  ["TRI (Performance line)",                         "D48-C"],
  ["TRINITY",                                        "D48-A"],
  ["VITRONEX",                                       "D48-A"],
  ["VP Innovato Holdings (iBASE)",                   "D48-G"],
  ["Warantec (IU et IT, InEx MUA 5.0)",              "D48M2-A"],
  ["Wego",                                           "D48-G"],
  ["XGATE",                                          "D48-A"],
  ["XIVE",                                           "D48-G"],
  ["ZimVie",                                         "D48-A"],
  ["Zirkonzahn",                                     "D48-G"]
];


/* --------------------------------------------------------------------------
   4. RÉSINES
   usage : sert aussi aux filtres (cases à cocher) de la section Résines
   -------------------------------------------------------------------------- */
const RESINES = [
  {
    nom:         "DM12",
    ref:         "M00002049",
    usage:       "Modèles",
    image:       "assets/DM12.jpg",
    description: "Résine pour modèles dentaires."
  },
  {
    nom:         "DM03",
    ref:         "M00003009",
    usage:       "Modèles",
    image:       "assets/DM03.jpg",
    description: "Résine pour modèles dentaires."
  },
  {
    nom:         "DM01",
    ref:         "M00004602",
    usage:       "Modèles",
    image:       "assets/DM01.jpg",
    description: "Résine pour modèles dentaires."
  },
  {
    nom:         "RM11",
    ref:         "M00005047",
    usage:       "Modèles",
    image:       "assets/RM11.jpg",
    description: "Résine pour modèles."
  },
  {
    nom:         "DC12",
    ref:         "M00002467",
    usage:       "Coulée et armatures",
    image:       "assets/DC12.jpg",
    description: "Résine pour coulée et armatures."
  },
  {
    nom:         "OD02",
    ref:         "M00002465",
    usage:       "Modèles orthodontiques",
    image:       "assets/OD02.jpg",
    description: "Résine pour modèles orthodontiques."
  },
  {
    nom:         "SG01",
    ref:         "M00002406",
    usage:       "Guides chirurgicaux",
    image:       "assets/SG01.jpg",
    description: "Résine pour guides chirurgicaux."
  },
  {
    nom:         "TN11",
    ref:         "Selon teinte",
    usage:       "Provisoires et restaurations",
    image:       "assets/TR01.jpg",
    description: "Résine pour provisoires et restaurations."
  },
  {
    nom:         "Saremco Crowntec",
    ref:         "A1, A2, A3, A3.5, B1, Snow White",
    usage:       "",
    image:       "assets/caremco crowntec.jpg",
    description: "Matériau de restauration selon indications SAREMCO."
  },
  {
    nom:         "CB12",
    ref:         "A1/A2/A3/A3.5/B1/B2/B3",
    usage:       "Provisoires et restaurations",
    image:       "assets/CB12.png",
    description: "Résine pour provisoires et restaurations."
  },
  {
    nom:         "DT02-LRP",
    ref:         "M00004722",
    usage:       "Prothèses amovibles",
    image:       "assets/DT02.jpg",
    description: "Résine pour prothèses amovibles, variante LRP."
  },
  {
    nom:         "DT02-LT",
    ref:         "M00004723",
    usage:       "Prothèses amovibles",
    image:       "assets/DT02.jpg",
    description: "Résine pour prothèses amovibles, variante LT."
  },
  {
    nom:         "DT02-OR",
    ref:         "M00004724",
    usage:       "Prothèses amovibles",
    image:       "assets/DT02.jpg",
    description: "Résine pour prothèses amovibles, variante OR."
  }
];


/* --------------------------------------------------------------------------
   5. FICHES TECHNIQUES DES IMPRIMANTES
   La clé (ex. 'AccuFab-Aris') doit être identique au nom du produit.
   -------------------------------------------------------------------------- */
const FICHES_IMPRIMANTES = {

  "AccuFab-Aris": {
    description:  "Imprimante LCD 4K compacte pour les travaux dentaires au cabinet.",
    dimensions:   "257 × 236 × 364 mm",
    poids:        "8,5 kg",
    plateau:      "Surface : 130 × 80 mm (hauteur utile à vérifier)",
    technologie:  "LCD 4K, 405 nm",
    precision:    "Pixel 34 µm",
    couches:      "50 à 100 µm",
    fonctions:    "Plateau chauffant à 30 °C, nivellement automatique, USB / Wi-Fi / Ethernet.",
    applications: [
      "Modèles dentaires et orthodontiques",
      "Guides chirurgicaux",
      "Gouttières et attelles",
      "Restaurations et prothèses selon profils validés"
    ],
    resines:      "Modèles, guides chirurgicaux, gouttières, provisoires et prothèses. Vérifier chaque profil dans AccuWare / SHINING Flow.",
    doc:          "https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-aris"
  },

  "AccuFab-F1": {
    description:  "Imprimante DLP haute précision pour restaurations et résines chargées.",
    dimensions:   "330 × 350 × 575 mm",
    poids:        "23 kg",
    plateau:      "144 × 81 × 75 mm",
    technologie:  "DLP, 405 nm",
    precision:    "±25 µm",
    couches:      "50 à 100 µm",
    fonctions:    "Double chauffage, USB / Wi-Fi / Ethernet.",
    applications: [
      "Couronnes et bridges",
      "Restaurations définitives et provisoires",
      "Guides chirurgicaux",
      "Gouttières et attelles",
      "Prothèses All-on-X"
    ],
    resines:      "Résines permanentes chargées en céramique, provisoires, guides, gouttières et modèles avec profil validé.",
    doc:          "https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-f1"
  },

  "AccuFab-CEL": {
    description:  "Imprimante LCD polyvalente pour cabinet et laboratoire.",
    dimensions:   "360 × 360 × 530 mm",
    poids:        "22 kg",
    plateau:      "Petit : 70 × 70 × 180 mm ; grand : 192 × 120 × 180 mm",
    technologie:  "LCD / CPL, 405 nm",
    precision:    "35 µm",
    couches:      "50 à 100 µm",
    fonctions:    "Contrôle température et humidité, USB / Wi-Fi / Ethernet.",
    applications: [
      "Modèles et orthodontie",
      "Guides chirurgicaux",
      "Couronnes et bridges",
      "Gouttières",
      "Prothèses amovibles"
    ],
    resines:      "Gamme SHINING Dent et partenaires selon profils validés.",
    doc:          "https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-cel"
  },

  "Ceramix Nano": {
    description:  "Micro-imprimante à capsules pour restaurations au fauteuil.",
    dimensions:   "87 × 131 × 275,5 mm",
    poids:        "2 kg",
    plateau:      "Jusqu’à 3 couronnes par capsule ; bridge jusqu’à 38 mm selon indication.",
    technologie:  "APS, 405 nm",
    precision:    "Selon protocole et matériau",
    couches:      "50 à 100 µm",
    fonctions:    "Capsules pré-dosées, polymérisation intégrée.",
    applications: [
      "Couronnes provisoires",
      "Facettes définitives",
      "Inlays / onlays définitifs",
      "Bridges courts selon indication"
    ],
    resines:      "Capsules LumiCera et SAREMCO CROWNTEC selon indication et disponibilité ; flacons classiques non interchangeables.",
    doc:          "https://www.shining3ddental.com/fr/imprimante-3d-dentaire/ceramix-nano"
  }
};


/* --------------------------------------------------------------------------
   6. DESCRIPTIFS DES AUTRES PRODUITS
   description  : ce que c'est
   applications : à quoi ça sert
   aSavoir      : conseil ou caractéristiques
   lien         : documentation fabricant
   -------------------------------------------------------------------------- */
const DESCRIPTIFS = {

  "Aoralscan Elite filaire": {
    description:  "Scanner intraoral filaire avec photogrammétrie IPG.",
    applications: "Empreintes dentaires et flux implantaires All-on-X.",
    aSavoir:      "Contrôler les kits IPG et la configuration logicielle.",
    lien:         "https://www.shining3ddental.com/fr/scanner-intra-oral"
  },

  "Aoralscan Elite Wireless": {
    description:  "Scanner intraoral sans fil avec IPG.",
    applications: "Empreintes et implants All-on-X.",
    aSavoir:      "Vérifier les kits IPG selon le pilier MUA.",
    lien:         "https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elite-wireless"
  },

  "Aoralscan 3 filaire": {
    description:  "Scanner intraoral filaire.",
    applications: "Couronnes, bridges, implants et orthodontie.",
    aSavoir:      "Pas de fonction IPG annoncée.",
    lien:         "https://www.shining3ddental.com/fr/scanner-intra-oral"
  },

  "Aoralscan 3 Wireless": {
    description:  "Scanner intraoral sans fil.",
    applications: "Restaurations, implantologie et orthodontie.",
    aSavoir:      "Vérifier les spécifications fabricant.",
    lien:         "https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-3-wireless"
  },

  "Aoralscan Elf": {
    description:  "Scanner intraoral compact USB-C.",
    applications: "Empreintes et occlusion.",
    aSavoir:      "Vérifier les embouts compatibles.",
    lien:         "https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elf"
  },

  "Aoralscan Elite Wireless Neo": {
    description:  "Scanner intraoral sans fil de la gamme Elite.",
    applications: "Empreintes dentaires.",
    aSavoir:      "Fonctionnalités IPG selon configuration à confirmer.",
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  },

  "AutoScan DS-EX Pro (H)": {
    description:  "Scanner de laboratoire.",
    applications: "Numérisation de modèles et dies.",
    aSavoir: `Caractéristiques techniques :

• Deux caméras 5MP
• Précision annoncée de 8 µm
• Scan des faux-moignons (Post & Core)
• Mode HDR pour les matériaux translucides
• Adapté aux travaux implantaires exigeants`,
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  },

  "AutoScan DS-EX Pro (C)": {
    description:  "Scanner de laboratoire.",
    applications: "Numérisation de modèles dentaires.",
    aSavoir: `Caractéristiques techniques :

• Deux caméras 2.4 MP
• Précision annoncée de 10 µm
• Scan des modèles, dies et empreintes
• Scan des textures couleur
• Scan d'articulateurs statique et dynamique
• Ne prend pas en charge le workflow Post & Core`,
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  },

  "FabWash": {
    description:  "Station automatisée de lavage des impressions 3D dentaires.",
    applications: "Nettoyage des pièces imprimées afin d’éliminer la résine non polymérisée avant la post-polymérisation.",
    aSavoir:      "Utiliser les solvants compatibles et respecter les durées de lavage recommandées pour chaque résine.",
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  },

  "FabCure 2": {
    description:  "Station de post-polymérisation UV pour les impressions 3D dentaires.",
    applications: "Post-polymérisation des modèles, guides chirurgicaux, gouttières et autres pièces selon les matériaux compatibles.",
    aSavoir:      "Finaliser la polymérisation après lavage et séchage. Respecter les programmes validés pour chaque résine.",
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  },

  "FabCure N2": {
    description:  "Station de post-polymérisation sous atmosphère d’azote.",
    applications: "Post-polymérisation des restaurations dentaires et autres résines compatibles.",
    aSavoir:      "L’azote contribue à limiter l’inhibition de polymérisation par l’oxygène en surface. Respecter les programmes validés.",
    lien:         "https://support.shining3ddental.com/en/support/solutions"
  }
};


/* --------------------------------------------------------------------------
   7. DIMENSIONS DES MACHINES DE POST-TRAITEMENT (largeur × profondeur × hauteur)
   -------------------------------------------------------------------------- */
const DIMENSIONS_POST = {

  "FabWash": {
    dimensions: "340 × 303 × 450 mm",
    poids:      "15 kg",
    complement: "Hauteur avec couvercle ouvert : 750 mm. Taille maximale des pièces : 199 × 124 × 180 mm."
  },

  "FabCure 2": {
    dimensions: "290 × 290 × 367,5 mm",
    poids:      "10,5 kg",
    complement: "Volume de polymérisation : diamètre 210 mm × hauteur 180 mm."
  },

  "FabCure N2": {
    dimensions: "346 × 307 × 308 mm",
    poids:      "15,5 kg",
    complement: "Plateau tournant : diamètre 150 mm. Hauteur maximale des pièces : 72 mm."
  }
};


/* --------------------------------------------------------------------------
   8. LES TROIS MODULES METISMILE (affichés sous les fiches produits)
   -------------------------------------------------------------------------- */
const MODULES_METISMILE = [
  {
    titre:        "Suivi des mouvements mandibulaires",
    introduction: "Enregistrement en 3D des mouvements réels de la mandibule du patient.",
    description:  "Le praticien place les marqueurs sur le patient et enregistre les déplacements mandibulaires.",
    points:       [
      "Ouverture et fermeture de la bouche",
      "Propulsion mandibulaire",
      "Latéralité droite",
      "Latéralité gauche",
      "Mouvements en occlusion"
    ],
    interet:      "Obtenir une représentation numérique du fonctionnement mandibulaire plutôt que de travailler uniquement avec une empreinte statique."
  },
  {
    titre:        "Analyse des trajectoires mandibulaires",
    introduction: "Analyse et visualisation détaillée des mouvements mandibulaires.",
    description:  "Le logiciel permet d’étudier les trajectoires et les déplacements dans différents plans anatomiques.",
    points:       [
      "Étude des trajectoires des condyles",
      "Observation des déplacements des incisives",
      "Analyse des mouvements dans les différents plans anatomiques",
      "Étude de la symétrie des mouvements",
      "Superposition des données CBCT pour enrichir l’analyse anatomique"
    ],
    interet:      "Aider le praticien à étudier les troubles de l’ATM, les déséquilibres fonctionnels et les problématiques occlusales complexes, notamment en réhabilitation occlusale."
  },
  {
    titre:        "Relation intermaxillaire optimale",
    introduction: "Détermination d’une relation intermaxillaire adaptée au patient pour préparer une restauration prothétique.",
    description:  "Deux grandes applications selon la situation clinique :",
    points:       [
      "Patient denté : aider à déterminer une relation intermaxillaire pour les gouttières et les réhabilitations occlusales",
      "Patient édenté : faciliter la détermination de la relation entre les arcades pour les prothèses complètes"
    ],
    interet:      "Faciliter le transfert des informations vers le laboratoire et les logiciels de conception."
  }
];
