# Shining 3D Finder

**V3** : design glassy (verre dépoli), rail d'icônes (à gauche sur ordinateur, en bas sur téléphone), recherche globale `Ctrl + K` tolérante aux fautes.

Catalogue dentaire SHINING 3D en application web installable (PWA), hébergée sur Render.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La structure de la page |
| `styles.css` | Tout le visuel (couleurs en haut du fichier) |
| `data.js` | **Le catalogue** : produits, références, kits IPG, résines, fiches techniques |
| `app.js` | La logique, en 12 sections commentées : rail d'icônes, sections, fiches, copie des références, recherche globale |
| `sw.js` | Mode hors connexion (charge toujours la version en ligne en priorité) |
| `manifest.webmanifest` | Nom et icônes de l'app installée |
| `icons/` | Logo, icône d'écran d'accueil (iPhone et Android), favicon |
| `assets/` | Photos des produits |

Pour ajouter ou corriger un produit, modifiez seulement `data.js`.

## Mise en ligne (Render, site statique)

1. Remplacez **tout** le contenu du dépôt GitHub par le contenu de ce dossier
   (les fichiers doivent être à la racine du dépôt, pas dans un sous-dossier).
2. Réglages Render inchangés : Static Site, Build Command `echo ready`, Publish Directory `.`.
3. Commit, puis attendez le statut « Live ».

## Icône sur l'écran d'accueil

- **iPhone** : ouvrir le site dans Safari > bouton Partager > « Sur l'écran d'accueil ».
- **Android** : Chrome > menu ⋮ > « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Icône V3 : monogramme « S3D » avec barre de recherche « FINDER » (source modifiable : `icons/icon.svg`).

Si l'ancienne icône apparaît encore, supprimez le raccourci existant puis ajoutez-le à nouveau.

## Limites

Les correspondances kits IPG / marques d'implants ne sont pas certifiées. Les photos de kits, vis,
scanflags et chariots peuvent illustrer une famille plutôt qu'une variante précise.
La référence Ceramix Nano et sa catégorisation restent à vérifier.
