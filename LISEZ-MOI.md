# CalibResin – version simple

## Les fichiers (à lire dans cet ordre)
| Fichier | Rôle |
|---|---|
| `index.html` | Le contenu des 5 pages (Guide, Exposition, Pièce, XY, Z). Chaque ligne est commentée. |
| `style.css` | Les couleurs et la mise en page. |
| `app.js` | Le « cerveau » : calculs, création du STL, navigation. À lire de haut en bas, 8 parties numérotées. |
| `sw.js` | Fait marcher l'app sans internet. |
| `manifest.webmanifest` + `icons/` | Rendent l'app installable sur téléphone. |
| `mesure-xy.gif` et `mesure-z.gif` | Les animations « comment mesurer » (page XY et page Z). |
| `confidentialite.html` | Page obligatoire pour la publicité. |

## Mettre sur Render (gratuit)
1. Crée un dépôt sur GitHub et envoie-y **le contenu** de ce dossier (`index.html` doit être à la racine du dépôt).
2. Sur Render : **New + → Static Site**, choisis ton dépôt.
3. Renseigne :
   - **Build Command** : laisse vide (si Render l'exige, écris `echo ok`)
   - **Publish Directory** : `.` (un simple point)
4. Clique sur **Create Static Site**. Au bout d'une minute, tu as une adresse en `onrender.com`.

## Modifier le site plus tard
Change un fichier dans GitHub : Render redéploie tout seul. Si tu modifies un fichier de l'app, change aussi
`NOM_CACHE` dans `sw.js` (v1 → v2), sinon les visiteurs peuvent garder l'ancienne version en mémoire.

## Publicité
Dans `index.html`, en haut, une ligne AdSense est en commentaire : enlève les commentaires et mets ton identifiant `ca-pub-…`
quand ton compte est validé. N'oublie pas d'écrire ton e-mail dans `confidentialite.html`.
Rappel : AdSense demande en pratique un domaine à toi ; une adresse `onrender.com` sert à tester.
