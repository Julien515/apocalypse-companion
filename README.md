# Apocalypse Companion — mise à jour détachements et ordres

Application web progressive (PWA) en français, utilisable sur iPhone via Safari et installable sur l'écran d'accueil.

## Nouveautés de cette version

- Hiérarchie de construction : **Armée → Détachements → Unités**.
- Choix manuel du type de détachement par le joueur.
- Détachements de base : Bataillon, Fer de Lance et Éclaireurs.
- Détachements spéciaux : Avant-garde, Patrouille, Escadrille, Super-lourd, État-major suprême, Réseau de fortifications, Auxiliaire super-lourd et Ad Hoc.
- Contrôles de composition minimum/maximum, limites d'exemplaires et rattachement des détachements spéciaux à un détachement de base.
- Aptitudes de faction issues des pages 52–53 transmises, affichées sur les détachements lorsque la faction est reconnue.
- Ordres par détachement et par tour : Avance, Assaut et Tir Ajusté.
- Restrictions d'ordre connues : Escadrille = Avance ; Réseau de fortifications = Tir Ajusté.
- Historique des ordres, phases de tour et notes de bataille.
- Calcul de la puissance par détachement et par armée.
- Export et import JSON des armées, détachements, unités, notes et historique des ordres.

## Installation sur GitHub Pages

1. Décompresser l'archive.
2. Ouvrir le dépôt GitHub `Julien515/apocalypse-companion`.
3. Remplacer les fichiers à la racine par ceux de cette archive (`index.html`, `style.css`, `app.js`, `sw.js`, `README.md`).
4. **Conserver `catalogue-pdf.js`, `manifest.webmanifest`, `icon-192.png` et `icon-512.png`** : ils sont inclus dans l'archive pour faciliter un remplacement complet et préserver le catalogue.
5. Commit les changements. GitHub Pages republiera le site.
6. Sur iPhone, fermer l'ancien onglet Safari puis rouvrir le site pour charger le nouveau cache PWA.

Site : https://julien515.github.io/apocalypse-companion/

## Données et limites à connaître

- Les anciennes unités enregistrées dans une armée sont conservées et migrées dans la rubrique « unités non affectées ». Il faut les affecter à un détachement et vérifier leur rôle tactique.
- Les fiches ajoutées depuis les cinq nouveaux PDF disposent d'un rôle tactique confirmé par le symbole officiel. Les fiches plus anciennes sans symbole indexé restent « À définir » et doivent être vérifiées sur leur document de référence.
- Les 203 nouvelles fiches conservent leur transcription intégrale ; le profil de base a été structuré lorsqu'il était lisible. Les profils d'armes et options ne sont pas encore tous convertis en champs séparés.
- Les règles de détachement sont transcrites depuis les photographies fournies. Certaines règles détaillées (notamment les transports assignés, les Maîtres de Guerre, les ordres complets et les interactions spéciales) nécessitent encore les pages de référence correspondantes avant automatisation.
- Les aptitudes de faction sont affichées comme aide de jeu. L'application ne résout pas automatiquement les effets de jeu ni les jets de dés.
- Les données sont stockées dans `localStorage` sur l'appareil. Effacer les données du site ou changer de navigateur peut les supprimer : effectuer une sauvegarde du navigateur avant une mise à jour majeure.

Projet indépendant, non officiel. Warhammer 40,000 et ses éléments associés appartiennent à leurs ayants droit.


## Intégration Adepta Sororitas (première série)
- 27 fiches françaises extraites de *Adepta Sororitas – Gardiennes de la Foi* (pages 2 à 28).
- Fiche Sororitas Repressor enrichie depuis le PDF officiel anglais de 2 pages.
- Les rôles tactiques des fiches Sororitas sont renseignés à partir du symbole imprimé sur chaque fiche et marqués comme validés.
- Les profils de caractéristiques et les mots-clés sont structurés ; les transcriptions sources intégrales sont conservées.
- Les armes/options des 27 fiches françaises restent à structurer et vérifier avant d'être présentées comme données complètes.
- Lorsqu'une fiche possède un rôle tactique validé, l'ajout à un détachement utilise automatiquement ce rôle officiel.


## Mise à jour v10 — nouvelles factions et rôles tactiques
- Catalogue porté à 1 150 entrées.
- 203 nouvelles fiches ajoutées depuis les PDF Adeptus Astartes, Adeptus Custodes, Adeptus Mechanicus, Agents of the Imperium et Astra Militarum.
- Deux fiches déjà présentes ont reçu le rôle tactique confirmé par leur symbole officiel.
- Les fiches ajoutées conservent le texte intégral de leur page source ; le profil de base est structuré lorsqu’il a pu être extrait sans ambiguïté. Les profils d’armes/options ne sont pas encore tous convertis en champs séparés.
- La bibliothèque affiche le rôle tactique et son statut de confirmation.


## V86 — Création d’armée fluide (système hybride)

- Création rapide d’une armée directement dans l’espace Préparation.
- Sélection d’une armée active et ajout d’un détachement sans quitter la page.
- Conservation du catalogue filtrable et de la configuration des unités.
- Résumé de l’armée maintenu à portée de vue sur grand écran, replacé au-dessus du catalogue sur mobile.
- Ajout d’une unité sans fenêtre d’alerte bloquante ; confirmation discrète dans l’interface.
- Les règles de compatibilité, quotas et validations existantes restent en place.
- Les données sont toujours enregistrées localement dans le navigateur.

## V87 — Configuration des unités depuis le récapitulatif

- Chaque unité déjà ajoutée à un détachement possède désormais un panneau « Modifier effectif et équipement » dans le récapitulatif.
- Les choix d'effectif et les options structurées par la fiche source sont préchargés depuis la configuration enregistrée.
- Le joueur peut ajuster les choix puis enregistrer ; le coût PR, l'effectif et l'équipement affichés dans l'armée sont actualisés.
- Les choix sont conservés dans les données locales de l'armée et inclus dans les sauvegardes JSON existantes.
- Les champs qui ne sont pas structurés dans la fiche source ne sont pas inventés ; les informations manquantes restent signalées.
- Le numéro de cache du service worker passe à V87 pour éviter de conserver les anciens fichiers après mise à jour.
