# Mise à jour – bibliothèque des unités

Cette version corrige l'affichage du catalogue dans les deux interfaces du projet :

- **Application Expo / mobile** : l'écran Bibliothèque lit maintenant le catalogue réel, avec recherche, filtre par faction, profils, rôle tactique, statut de validation et détails de fiche.
- **Application web / GitHub Pages** : les 1 150 fiches indexées sont chargées depuis `catalogue-pdf.js` dans `index.html`.
- **Cache** : version du service worker incrémentée afin de forcer le téléchargement des nouveaux fichiers.

## Publication
1. Remplacer les fichiers du dépôt avec le contenu de cette archive.
2. Vérifier que `catalogue.ts`, `catalogue-pdf.js`, `app/`, `index.tsx`, `index.html`, `app.js` et `sw.js` sont bien publiés.
3. Faire un commit et attendre le déploiement GitHub Pages / Expo.
4. Sur mobile, fermer puis rouvrir l'application. Sur le web, actualiser la page ; si nécessaire, vider les données du site pour retirer un ancien cache.

## Contrôle du catalogue
- 1 150 entrées dans le catalogue indexé après la mise à jour v10.
- 28 entrées Adepta Sororitas : 27 fiches du document français et 1 Sororitas Repressor du document anglais.
- Le rôle tactique est affiché comme validé uniquement lorsque le champ `roleVerified` est vrai.

Les transcriptions sources restent conservées. Les profils ou équipements non structurés ne sont pas déclarés comme complètement vérifiés.


## Correction v09 — bibliothèque qui reste visible
- Les sauvegardes locales anciennes ou mal formées sont normalisées au démarrage.
- La bibliothèque est affichée avant le rendu des autres écrans, afin qu'une erreur dans les armées ou les notes ne bloque plus le catalogue.
- Les erreurs des autres écrans sont isolées et consignées dans la console.
- Cache et fichiers CSS/JS versionnés en v09.

**Important pour GitHub :** ouvrir le dossier `apocalypse-companion-main` dans l'archive et téléverser ses fichiers directement à la racine du dépôt (`index.html`, `app.js`, `catalogue-pdf.js`, `sw.js`, etc.). Ne pas téléverser le dossier parent comme sous-dossier du dépôt.


## Mise à jour v10 — cinq recueils de fiches et rôles tactiques
- Ajout des fiches extraites des cinq PDF fournis : Adeptus Astartes, Adeptus Custodes, Adeptus Mechanicus, Agents of the Imperium et Astra Militarum.
- 203 nouvelles entrées ajoutées ; 2 fiches déjà présentes ont reçu le rôle tactique officiel issu du symbole de leur fiche.
- Catalogue total : 1 150 entrées au total.
- Les rôles tactiques officiels sont enregistrés dans `tacticalRole`, `roleVerified` et `roleSource`.
- Les fiches ajoutées conservent leur transcription PDF intégrale. Les profils et armements de ces nouvelles entrées ne sont pas encore tous structurés en champs séparés ; le texte source reste consultable.
- L’interface Bibliothèque affiche maintenant le rôle tactique et précise s’il est confirmé par le symbole officiel. Les PR non relevés sont signalés au lieu d’afficher une valeur inventée.
- Cache du site et versions des ressources passés en v10.


Correctif v12 : le catalogue PDF est exposé via `window.pdfCatalogue` afin que la bibliothèque charge les fiches et reconstruise la liste complète des factions. Le cache du service worker et les versions des scripts ont été incrémentés.


Version 13 : le catalogue PDF est embarqué dans app.js. Il n’est plus nécessaire de charger catalogue-pdf.js séparément pour alimenter le filtre des factions.


## Version 14 — intégration des recueils complémentaires

Catalogue conservé et enrichi avec les fiches extraites des 10 PDF complémentaires. Les fiches Dark Angels déjà présentes ne sont pas dupliquées. Les rôles tactiques des nouvelles entrées sont marqués « À vérifier » tant que le symbole officiel de chaque fiche n’a pas été contrôlé visuellement ; aucun rôle n’est inventé.


## Version 16 — intégration de 12 recueils supplémentaires

Import des fiches Harlequins, Heretic Astartes, Imperial Knights, Legiones Daemonica, Nécrons, Orks, Space Wolves, T’au Empire, Thousand Sons, Tyranids, Unaligned et Ynnari. Les doublons exacts faction/unité sont ignorés. Les transcriptions sources sont conservées ; les rôles tactiques et profils d’armes restent à vérifier/structurer lorsque non extraits automatiquement. Cache renouvelé en v16.


## Version 17 — attribution tactique du catalogue

Les rôles déjà vérifiés à partir des symboles officiels sont conservés. Les autres unités reçoivent une proposition tactique fondée sur les mots-clés, le nom et les éléments descriptifs de la fiche (personnage, transport, aéronef, fortification, unité lourde, cavalerie, unité de ligne). Les propositions restent explicitement non vérifiées et leur justification/confiance est stockée pour permettre une validation visuelle ultérieure.


## Version 34 — assistants de résolution des règles
- Ajout d'un assistant de phase de Dégâts : saisie des sauvegardes ratées, jet de Moral, total des dégâts, destruction et dégâts critiques.
- Ajout d'un suivi de score pour la mission Assaut apocalyptique, avec contrôle des objectifs et score cumulé.
- Ajout d'un contrôle simple de capacité des Transports.
- Ajout de rappels intégrés pour le Tir, le Combat, le Terrain Défendable et les Transports.
- Les saisies de ces modules sont conservées localement sur l'appareil.
- Les jets de dés restent effectués par les joueurs ; l'outil calcule uniquement les conséquences des résultats saisis.


## Version 35 — onglet Règles spéciales
- Création d'un onglet autonome « Règles spéciales », séparé du suivi de bataille.
- Déplacement des calculateurs de dégâts, mission et transports dans cet onglet.
- Ajout d'une synthèse consultable des règles photographiées : transports, tir, combat, phase de dégâts, terrain défendable et mission Assaut apocalyptique.
- Les règles sont présentées comme aide-mémoire ; les fiches techniques et le texte complet du livre restent prioritaires.


## Version 36 — dégâts par unité / figurine
- Remplacement du calculateur de dégâts global par une liste d'entrées par unité/figurine du Détachement.
- Pour chaque entrée : Commandement, Sauvegarde, Points de Vie, dégâts déjà subis, petits et grands pions Explosion.
- Génération des dés de sauvegarde à lancer (D12 pour chaque petit pion, D6 pour chaque grand pion).
- Indication du test de Moral : 1D6 + nombre total de pions Explosion, comparé au Commandement.
- Conservation locale des entrées et de leurs valeurs.


## Version 37 — aptitudes communes
- Ajout d'une section « Aptitudes communes » dans l'onglet Règles spéciales.
- Intégration des aptitudes visibles sur la page 51 fournie : Antiaérien, Barrage, Brasier, Découvert, Destructeur, Discrétion, Feu Sorcier, Frappe en Profondeur, Ignore les Dégâts, Infiltrateurs, Objectif Sécurisé, Sniper, Supersonique, Surcharge, Tir Rapide, Troupes de Terreur et Usage Unique.
- Ajout d'un champ de recherche filtrant les aptitudes par nom ou par contenu.


## Version 85 — structuration transversale du catalogue PDF

- Conservation des 1 498 fiches et de leurs transcriptions sources.
- Extraction automatique des profils d’armes sur les lignes de tableaux reconnues sans ambiguïté : 790 fiches disposent maintenant d’au moins un profil d’arme structuré (2 712 profils d’armes au total).
- Extraction des sections d’aptitudes : 1 244 fiches disposent maintenant d’aptitudes structurées.
- Ajout des variantes de profils liées aux effectifs lorsque plusieurs lignes de caractéristiques sont explicitement présentes : 223 fiches disposent de variantes. Le créateur d’armée relie le choix d’effectif au profil correspondant.
- Ajout d’un audit de structuration par fiche (`structureAudit`) avec la page source lorsqu’elle est connue et un indicateur de vérification manuelle requise.
- Les options d’équipement et les règles de transport restent consultables dans la transcription source et sont interprétées par le configurateur existant ; elles ne sont pas déclarées comme validées automatiquement.
- Les jets de dés restent manuels.
- Cache du service worker renouvelé en v85.

**Limites connues :** cette passe est une structuration automatique prudente, pas une validation visuelle intégrale des 1 498 fiches. Les profils non structurés, PR manquants, tableaux extraits en colonnes séparées et options complexes nécessitent encore un contrôle PDF ciblé. Ne pas considérer les champs marqués comme automatiquement structurés comme une certification officielle.

**Publication GitHub Pages :** téléverser le contenu du dossier `apocalypse-companion-main` à la racine du dépôt, puis effectuer un commit.


## V86 — Création d’armée fluide
1. Remplacez les fichiers du dépôt par le contenu de cette archive.
2. Conservez les fichiers de données et de sauvegarde existants.
3. Publiez le dépôt GitHub Pages comme d’habitude.
4. Rechargez l’application ; la version des fichiers CSS/JS est passée à V86 pour éviter le cache.

La création guidée se trouve dans l’onglet « Préparation ». Les anciens écrans de gestion des armées restent accessibles dans « Mes armées ».

## V87 — Configuration directe des unités

Cette version ajoute un panneau de modification à chaque unité présente dans le récapitulatif de l'armée. Déplier « Modifier effectif et équipement », ajuster les choix proposés par la fiche, puis cliquer sur « Enregistrer la configuration ». Les PR et le résumé de l'unité sont recalculés à partir des données structurées disponibles.

Les options absentes ou insuffisamment structurées dans la base ne sont pas reconstituées automatiquement. Vérifier les fiches signalées comme incomplètes avant d'utiliser leurs options en partie.
