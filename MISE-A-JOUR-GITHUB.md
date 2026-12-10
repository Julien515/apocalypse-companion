# Mise à jour – bibliothèque des unités

Cette version corrige l'affichage du catalogue dans les deux interfaces du projet :

- **Application Expo / mobile** : l'écran Bibliothèque lit maintenant le catalogue réel, avec recherche, filtre par faction, profils, rôle tactique, statut de validation et détails de fiche.
- **Application web / GitHub Pages** : les 947 fiches indexées sont chargées depuis `catalogue-pdf.js` dans `index.html`.
- **Cache** : version du service worker incrémentée afin de forcer le téléchargement des nouveaux fichiers.

## Publication
1. Remplacer les fichiers du dépôt avec le contenu de cette archive.
2. Vérifier que `catalogue.ts`, `catalogue-pdf.js`, `app/`, `index.tsx`, `index.html`, `app.js` et `sw.js` sont bien publiés.
3. Faire un commit et attendre le déploiement GitHub Pages / Expo.
4. Sur mobile, fermer puis rouvrir l'application. Sur le web, actualiser la page ; si nécessaire, vider les données du site pour retirer un ancien cache.

## Contrôle du catalogue
- 947 entrées dans le catalogue indexé.
- 28 entrées Adepta Sororitas : 27 fiches du document français et 1 Sororitas Repressor du document anglais.
- Le rôle tactique est affiché comme validé uniquement lorsque le champ `roleVerified` est vrai.

Les transcriptions sources restent conservées. Les profils ou équipements non structurés ne sont pas déclarés comme complètement vérifiés.
