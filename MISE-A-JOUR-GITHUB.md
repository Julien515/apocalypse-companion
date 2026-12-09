# Apocalypse Companion — paquet de mise à jour

Cette archive contient une copie complète du site à déposer à la racine du dépôt GitHub Pages.

## Installation recommandée
1. Téléchargez et décompressez `apocalypse-companion-github-update.zip`.
2. Faites d'abord une sauvegarde de votre dépôt GitHub actuel.
3. Dans `Julien515/apocalypse-companion`, remplacez les fichiers à la racine par ceux de l'archive.
4. Vérifiez que `catalogue-pdf.js`, `manifest.webmanifest`, `icon-192.png` et `icon-512.png` sont bien présents après le remplacement.
5. Validez avec **Commit changes**.
6. Ouvrez le site sur Safari. Fermez l'ancien onglet puis rouvrez le site si l'ancienne version reste en cache.

## Fonctionnalités livrées
- Armée → détachements → unités.
- Détachements de base et spéciaux relevés sur les pages photographiées.
- Contrôles de composition connus et rattachement des détachements spéciaux.
- Aptitudes de faction transcrites des pages photographiées.
- Ordres par détachement et par tour, restrictions Escadrille / Fortifications.
- Historique des ordres et phases de tour.
- Sauvegarde JSON export/import.

## Vérifications à effectuer après publication
- Créer une armée et un Bataillon.
- Ajouter des unités en choisissant leur rôle tactique exact.
- Vérifier les minima/maxima et l'aptitude de faction une fois la composition conforme.
- Créer une Escadrille et vérifier que seul Avance est sélectionnable.
- Créer un Réseau de fortifications et vérifier que seul Tir Ajusté est sélectionnable.
- Attribuer des ordres sur plusieurs tours, puis exporter et réimporter une sauvegarde JSON.

Les rôles tactiques des fiches de catalogue ne sont pas tous structurés : ils doivent être sélectionnés et vérifiés par le joueur. Les règles non visibles sur les photographies fournies (par exemple les détails de transports assignés et certains choix de commandement) ne sont pas inventées ni automatisées dans cette version.
