# Apocalypse Companion

Application web progressive (PWA) dédiée à la préparation d'armées et au suivi des parties de **Warhammer 40,000 Apocalypse**.

| Élément | Valeur |
|---|---|
| Version | V94 |
| Type | Application web progressive (PWA) |
| Langue de l'interface | Français |
| Déploiement web | GitHub Pages |
| Dépôt source | [Julien515/apocalypse-companion](https://github.com/Julien515/apocalypse-companion) |
| Application publiée | [julien515.github.io/apocalypse-companion](https://julien515.github.io/apocalypse-companion/) |

> Projet indépendant et non officiel. Warhammer 40,000 et les éléments associés sont la propriété de leurs ayants droit.

## Présentation

Apocalypse Companion regroupe les outils nécessaires à la préparation d'une armée et à l'accompagnement d'une partie :

- gestion des armées, détachements et unités ;
- consultation du catalogue de fiches techniques ;
- configuration des effectifs et des équipements disponibles ;
- calcul et suivi de la puissance (PR) ;
- création de decks d'Atouts de Commandement ;
- suivi des tours, phases, ordres, pertes et notes de bataille ;
- consultation des règles spéciales et aptitudes communes.

L'application fonctionne sur ordinateur, tablette et smartphone. Elle peut être installée comme PWA depuis un navigateur compatible.


## Version V90 — suivi détaillé des unités en bataille

- Saisie de l’effectif initial et des points de vie par figurine.
- Enregistrement manuel des dégâts et estimation des figurines / PV restants à partir des valeurs renseignées.
- États tactiques sélectionnables : normal, réserve, hors de commandement ou retirée temporairement.
- Notes libres pour consigner des effets temporaires et rappels.
- Cases à cocher pour suivre les capacités déclarées comme utilisées.
- Réinitialisation individuelle du suivi et marquage d’une unité comme détruite sans la supprimer de la liste d’armée.
- Persistance locale et inclusion dans l’export / import JSON.

Les estimations affichées ne constituent pas une résolution de règles : elles dépendent des effectifs et caractéristiques saisis. Aucun jet de dé, test, sauvegarde ou action de jeu n’est automatisé.

## Version V94 — sauvegarde, restauration et historique local

- Export JSON étendu à l’ensemble des espaces de données applicatifs préfixés `ac_`, notamment armées, profils personnalisés, suivi de bataille, terrain et notes.
- Import compatible avec les sauvegardes historiques et le nouveau format complet.
- Validation du fichier et de la structure des armées avant remplacement des données locales.
- Création d’une copie locale de sécurité avant chaque import, avec commande de restauration du dernier état pré-import.
- Journal local limité aux 150 dernières opérations de persistance, avec date, espace de données et taille indicative. Le journal ne conserve pas de copie des valeurs précédentes.

L’export JSON reste nécessaire pour conserver une copie indépendante ou transférer les données vers un autre appareil. La copie pré-import est stockée dans le navigateur courant et ne remplace pas un export externe.

## Version V93 — gestion du terrain

- Registre des éléments de terrain associé à l’armée suivie : nom, catégorie, état d’utilisation et notes.
- Ajout et suppression des éléments sans modifier les données des unités.
- Rappel consultable des règles de Terrain défendable déjà présentes dans les références intégrées.
- Conservation locale et inclusion des éléments de terrain dans les sauvegardes JSON.
- Les catégories servent au classement : aucun effet de jeu, couvert, visibilité ou mouvement n’est calculé automatiquement. Les joueurs appliquent les règles de leur partie et confirment leurs décisions.

## Version V92 — assistant de bataille contextuel

- Panneau d’assistance actualisé selon l’étape active : Initiative, Ordres, Action ou Dégâts.
- Récapitulatif des détachements en attente d’ordre et des activations terminées.
- Accès direct aux profils et aptitudes pendant les activations, ainsi qu’au suivi des dégâts.
- Signalement des unités actives dont certaines catégories de données structurées sont absentes.
- Rappels repliables afin de conserver une interface de bataille lisible.
- Aucun jet, choix tactique, effet ou résultat de règle n’est automatisé ; les confirmations restent manuelles.

## Version V91 — audit de couverture de la base de données

- Indicateurs de présence des profils, armes, aptitudes, PR, rôles confirmés et références de page.
- Tableau de couverture par faction, avec accès direct au filtre correspondant.
- Filtres de contrôle pour isoler les fiches à vérifier et les champs structurés absents.
- Conservation des transcriptions sources : aucune valeur ou règle absente n’est générée automatiquement.
- Profils personnalisés exclus des indicateurs de couverture des fiches de référence.

Les indicateurs décrivent la structure disponible dans le catalogue. Ils ne certifient pas l’exactitude réglementaire d’une fiche ; la transcription et le PDF d’origine restent les références de vérification.

## Version V89 — optimisation de la construction d’armée

- Suivi manuel de l’état des unités, des effectifs, des dégâts et des capacités utilisées.
- Persistance locale et intégration dans les sauvegardes JSON.

## Version V89 — optimisation de la construction d’armée

- Indicateur de progression dynamique entre création, détachements, unités et vérification.
- Synchronisation du filtre de faction avec l’armée sélectionnée dans l’espace de préparation.
- Duplication rapide d’une unité configurée depuis le récapitulatif, avec conservation de ses options et de son effectif.
- Contrôle du quota de rôle avant duplication.
- Conservation de la structure de données et des sauvegardes locales existantes.

## Fonctionnalités

### Construction d'armée

La structure de données suit la hiérarchie **Armée → Détachements → Unités**.

- Création et sélection d'une armée active.
- Ajout et gestion des détachements depuis l'espace Préparation.
- Catalogue d'unités avec recherche et filtres disponibles.
- Contrôles de composition, quotas et limites intégrés à l'application.
- Calcul de la puissance par détachement et pour l'armée.
- Conservation des unités historiques qui nécessitent une réaffectation ou une vérification.

### Configuration des unités — V89

Chaque unité ajoutée à un détachement peut être modifiée depuis le récapitulatif de l'armée.

- Modification de l'effectif lorsque la fiche comporte cette donnée.
- Sélection des options d'équipement structurées dans le catalogue.
- Enregistrement de la configuration dans les données locales de l'armée.
- Actualisation du résumé et des valeurs de PR à partir des données disponibles.
- Conservation des configurations dans les exports JSON pris en charge par l'application.

Les options absentes ou insuffisamment structurées dans la source ne sont pas générées automatiquement. Une fiche incomplète doit être vérifiée dans son document de référence avant utilisation.

### Catalogue de fiches techniques

- Recherche et filtrage par faction.
- Consultation des profils, mots-clés, rôles tactiques et transcriptions disponibles.
- Distinction entre rôles tactiques confirmés et propositions restant à vérifier.
- Conservation du texte source lorsque l'extraction structurée est partielle.

La couverture et le niveau de structuration varient selon les fiches. La présence d'une transcription ne signifie pas que tous les profils, armes, options et aptitudes ont été vérifiés.

### Détachements et ordres

L'application prend en charge les détachements de base et plusieurs types de détachements spéciaux. Les contrôles de composition et les restrictions d'ordres sont appliqués selon les règles intégrées.

Ordres disponibles : **Avance**, **Assaut** et **Tir Ajusté**. Les restrictions spécifiques à certains types de détachement sont signalées dans l'interface.

### Decks d'Atouts de Commandement

- Association d'un deck à une armée.
- Construction d'un deck dans la limite de 30 cartes différentes, sans doublon.
- Filtrage selon les restrictions de faction et de sous-faction connues.
- Consultation des effets et des phases d'utilisation.
- Gestion du tirage pendant la bataille selon les mécanismes intégrés.

Les effets des cartes restent des références consultables : leur résolution en jeu demeure sous le contrôle du joueur.

### Suivi de bataille

- Suivi des tours et des phases.
- Attribution et suivi des ordres par détachement.
- Suivi des unités actives et des pertes sans suppression de la liste d'armée.
- Rappels de règles, profils et aptitudes disponibles.
- Notes et historique de bataille.
- Outils de suivi des dégâts, pions Explosion, transports et objectifs selon les modules disponibles.

## Principes de fonctionnement

1. Les jets de dés sont effectués physiquement par les joueurs. L'application peut indiquer les dés à lancer et enregistrer les résultats saisis, mais ne génère aucun résultat aléatoire.
2. Aucune action ni conséquence de règle n'est appliquée sans validation du joueur.
3. Les données de construction d'armée sont distinctes du suivi temporaire d'une bataille.
4. Les pertes en cours de partie ne suppriment pas les figurines de la liste d'armée.
5. Les données absentes des sources ne sont pas remplacées par des valeurs supposées.

## Architecture technique

La version distribuée comprend une interface web statique et les ressources nécessaires au fonctionnement PWA.

| Fichier | Responsabilité |
|---|---|
| `index.html` | Structure de l'interface et point d'entrée web |
| `app.js` | Logique applicative côté navigateur |
| `style.css` | Styles et mise en page responsive |
| `sw.js` | Service worker et stratégie de cache |
| `catalogue-pdf.js` | Catalogue de fiches techniques utilisé par l'interface web |
| `catalogue.ts` | Données du catalogue dans la structure TypeScript |
| `database.ts` | Accès et organisation des données |
| `factions.ts` | Référentiel des factions |
| `rules.ts` | Référentiel des règles |
| `types.ts` | Types partagés |
| `manifest.webmanifest` | Métadonnées d'installation PWA |
| `icon-192.png`, `icon-512.png` | Icônes de l'application |

Les fichiers d'une même archive constituent un ensemble cohérent et doivent être déployés dans la même version.

## Installation et déploiement

### Prérequis

- Un dépôt GitHub configuré pour GitHub Pages.
- Les droits d'écriture sur le dépôt.
- Une copie de sauvegarde des données locales avant une mise à jour majeure.

### Déploiement sur GitHub Pages

1. Télécharger puis décompresser l'archive de la version souhaitée.
2. Ouvrir le dépôt GitHub du projet.
3. Copier le contenu du dossier `apocalypse-companion-main` à la racine du dépôt. Ne pas ajouter un niveau de dossier supplémentaire.
4. Remplacer les fichiers de l'application par ceux de l'archive. Conserver l'ensemble des ressources fournies dans cette même archive.
5. Vérifier les changements, puis créer un commit et le pousser sur la branche publiée par GitHub Pages.
6. Attendre la fin du déploiement et ouvrir l'URL de l'application.
7. Si une ancienne version reste en cache, fermer puis rouvrir l'application ou actualiser les données du site dans le navigateur.

### Installation sur iOS

Ouvrir l'application dans Safari, utiliser la commande **Partager**, puis **Sur l'écran d'accueil**. Le libellé peut varier selon la version d'iOS.

## Données locales et sauvegardes

Les armées, decks et données de bataille sont stockés localement dans le navigateur, notamment via `localStorage`. Ils ne sont pas automatiquement synchronisés entre plusieurs appareils.

- Exporter régulièrement les données avec les fonctions de sauvegarde de l'application.
- Conserver les fichiers JSON d'export dans un emplacement distinct de l'appareil.
- Effectuer une sauvegarde avant toute mise à jour importante ou opération de nettoyage du navigateur.
- Ne pas effacer les données du site avant d'avoir vérifié qu'une sauvegarde exploitable est disponible.

## Qualité et limites des données

Le catalogue agrège des transcriptions et des données structurées provenant de documents de référence. Le niveau de complétude varie d'une fiche à l'autre.

- Certaines fiches disposent d'un profil de caractéristiques structuré, d'autres conservent principalement leur transcription source.
- Les profils d'armes, aptitudes, options d'équipement, coûts et règles de transport peuvent nécessiter une structuration ou une vérification complémentaire.
- Les rôles tactiques proposés automatiquement ne doivent pas être considérés comme confirmés sans indication de validation.
- Les règles de composition et interactions spéciales doivent être confrontées aux documents de référence applicables.

L'application constitue un outil d'organisation et d'aide au suivi ; elle ne remplace pas les documents de règles officiels.

## Licence et propriété intellectuelle

Ce projet est indépendant et n'est pas affilié à Games Workshop. Les marques, univers, illustrations et contenus Warhammer 40,000 restent la propriété de leurs détenteurs respectifs. Les données de référence sont utilisées pour un outil personnel d'aide au jeu ; vérifier les droits applicables avant toute redistribution de contenus tiers.


## Suivi des unités en bataille (V91)

Le tableau de bataille propose un suivi manuel par unité : effectif initial, points de vie par figurine, dégâts enregistrés, état tactique, notes et capacités marquées comme utilisées. Les valeurs restantes sont des estimations calculées à partir des valeurs saisies ; elles ne résolvent aucune règle et ne remplacent pas les décisions des joueurs. Une unité marquée détruite est retirée de la partie en cours sans être supprimée de la liste d’armée. Le suivi est stocké localement et inclus dans les sauvegardes JSON exportées.

Aucun jet de dé, test, sauvegarde ou résolution d’action n’est automatisé. Les joueurs effectuent physiquement les jets et saisissent les résultats utiles.


## V91 — Audit de couverture des fiches

La version 91 ajoute une vue d’audit de la base de données : indicateurs de présence des profils, armes, aptitudes, rangs de puissance, rôles confirmés et références de page ; synthèse par faction ; filtres pour retrouver les fiches à vérifier. Les transcriptions sources restent conservées. L’absence d’un champ structuré est signalée comme un point à contrôler et n’est pas interprétée comme une règle inexistante. Les profils personnalisés ne sont pas inclus dans les statistiques de couverture.
