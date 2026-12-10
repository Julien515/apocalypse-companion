# Apocalypse Companion

Application web progressive (PWA) en français pour préparer des armées et accompagner les parties de Warhammer 40,000 Apocalypse.

- **Dépôt GitHub :** https://github.com/Julien515/apocalypse-companion
- **Application publiée :** https://julien515.github.io/apocalypse-companion/
- **Version de référence documentée :** V54
- **Public visé :** utilisation sur ordinateur, tablette et smartphone, notamment iPhone via Safari.

> Projet indépendant et non officiel. Warhammer 40,000 et les éléments associés appartiennent à leurs ayants droit.

---

## Sommaire

- [Objectif du projet](#objectif-du-projet)
- [Onglets de l'application](#onglets-de-lapplication)
- [Fonctionnalités disponibles](#fonctionnalités-disponibles)
- [Création et gestion des armées](#création-et-gestion-des-armées)
- [Atouts de Commandement et decks](#atouts-de-commandement-et-decks)
- [Assistant de bataille](#assistant-de-bataille)
- [Historique des évolutions](#historique-des-évolutions)
- [Limites connues et points à vérifier](#limites-connues-et-points-à-vérifier)
- [Feuille de route](#feuille-de-route)
- [Installation et mise à jour](#installation-et-mise-à-jour)
- [Sauvegarde des données](#sauvegarde-des-données)

## Objectif du projet

Apocalypse Companion centralise les informations utiles pendant une partie :
- construire une armée et organiser ses détachements ;
- consulter les fiches techniques, profils, mots-clés et règles ;
- préparer un deck d'Atouts de Commandement associé à une armée ;
- suivre les tours, phases, ordres, pertes et tirages de cartes.

**Principe de conception : le joueur garde le contrôle de la partie.** L'application sert d'aide-mémoire et d'outil de suivi. Les dés sont lancés physiquement par le joueur : aucune génération automatique de résultats de dés n'est souhaitée. Les actions de jeu et leurs effets ne doivent pas être appliqués sans validation humaine.

## Onglets de l'application

Depuis la V54, l'ordre de navigation est :

1. **Accueil** — point d'entrée et raccourcis.
2. **Armée** — création et gestion des armées.
3. **Création de liste** — ajout des détachements et des unités.
4. **Création de deck** — construction d'un deck lié à une armée.
5. **Bataille** — suivi d'une partie.
6. **Règles** — règles spéciales et aide de jeu.
7. **Data** — consultation des références avec un sélecteur :
   - Fiches techniques ;
   - Atouts de Commandement.

Les anciennes rubriques « Base de données » et « Atouts de commandement » sont regroupées dans **Data**. Le menu de sélection permet de choisir le contenu affiché.

## Fonctionnalités disponibles

### Catalogue et fiches techniques
- Catalogue de fiches techniques importé depuis les documents fournis.
- Recherche et filtrage par faction dans les vues de consultation.
- Affichage des profils, mots-clés, rôles tactiques et textes disponibles selon le niveau de structuration de chaque fiche.
- Les rôles tactiques confirmés par le symbole officiel sont distingués des rôles qui restent à vérifier.
- Les transcriptions sources sont conservées lorsque les données structurées sont incomplètes.

### Construction d'armée
- Organisation hiérarchique : **Armée → Détachements → Unités**.
- Choix du type de détachement.
- Détachements de base et détachements spéciaux.
- Contrôles de composition, de quotas et de limites selon les règles intégrées.
- Calcul de la puissance (PR) par détachement et pour l'armée.
- Règles et aptitudes de faction affichées comme références.

### Création de deck
- Un deck est associé à une armée.
- La construction est limitée à **30 cartes différentes**, sans doublon.
- Les restrictions de faction et de sous-faction sont utilisées pour filtrer les cartes accessibles.
- Les cartes conditionnées par la présence d'un Psyker sont identifiées ; leur accessibilité dépend de la détection d'un Psyker dans l'armée.
- La base contient des cartes universelles et des cartes liées à différentes factions, sous-factions et chapitres, ajoutées à partir des photos transmises.
- Les effets sont consultables sous forme de texte.

### Assistant de bataille
- Sélection de l'armée suivie.
- Suivi des tours et des phases.
- Rappels et cases de validation des phases.
- Suivi des ordres par détachement : Avance, Assaut et Tir Ajusté, avec les restrictions connues de certains types de détachement.
- Contrôle de la complétion des ordres pour les détachements encore actifs.
- Gestion des pertes pendant la partie : les figurines détruites sont retirées du suivi de bataille, sans être supprimées de la liste d'armée.
- Rappels des profils et des règles des figurines/détachements lorsque les informations sont disponibles.
- Notes et historique de bataille.
- Les données de pertes sont temporaires à la partie et intégrées aux mécanismes de sauvegarde/export prévus par l'application.

### Seigneur de guerre et tirage des Atouts — V53
- Chaque détachement peut désigner un Seigneur de guerre parmi ses unités ayant le rôle **QG**.
- Un seul Seigneur de guerre peut être désigné par détachement.
- La désignation est liée à l'unité du détachement.
- Dans l'onglet Bataille, le tirage prévu au début du tour est : **1 carte de base + 1 carte par Seigneur de guerre vivant**.
- Le tirage s'effectue depuis le deck de l'armée, sans doublon tant que la pioche n'est pas épuisée.
- Les cartes tirées affichent leur nom, leur effet et leur phase.
- Le tirage d'un tour déjà enregistré n'est pas relancé lors d'un simple rafraîchissement.

## Historique des évolutions

L'historique ci-dessous synthétise les évolutions réalisées au fil des versions et des demandes. Les versions intermédiaires ne correspondent pas nécessairement à des publications GitHub distinctes.

| Version(s) | Évolutions principales |
|---|---|
| V22 | Correction de fusion des rôles tactiques du catalogue PDF avec les unités déjà présentes. |
| V23 | Distinction entre bibliothèque de recrutement et base complète ; filtres de faction et contrôles de quotas de détachement. |
| V24–V25 | Nettoyage des badges de validation dans les fiches ; conservation du rôle tactique et ajout/ajustement du filtre de rôle. |
| V26 | Réorganisation de la création de liste en deux colonnes ; PR de l'armée et aperçu des détachements ; simplification des actions disponibles dans l'aperçu. |
| V27 | Déplacement de la création et de l'ajout des détachements dans l'onglet Création de liste. |
| V28 | Première série d'outils de bataille : rappels de phases, ordres, validation de phase, profils d'action, gestion des dégâts/pertes, passage au tour suivant et sauvegarde des pertes. |
| V29 | Onglet Bataille déplacé avant la base de données ; panneau d'ordres placé sous la phase Ordres ; détachements entièrement détruits exclus de l'attribution des ordres. |
| V30–V44 | Améliorations successives de l'interface, des règles, des profils et de la gestion des données. Détails à compléter à partir des commits du dépôt si un journal exhaustif commit par commit est nécessaire. |
| V45 | Ajout de cartes de factions du Chaos (notamment Khorne, Nurgle et Tzeentch) à la base des Atouts. |
| V46 | Import d'Atouts Space Marines et de plusieurs chapitres ; identification des restrictions de faction/chapitre et des pouvoirs psychiques. |
| V47 | Ajouts complémentaires Space Marines et Adeptus Custodes / Questor Traitoris. |
| V48 | Ajout d'Atouts T'au Empire et Hérétique Astartes, avec sous-factions et pouvoirs psychiques. |
| V49 | Ajouts d'Atouts Hérétique Astartes, Adeptus Mechanicus et Nécrons. |
| V50 | Ajout d'Atouts Harlequins et Drukhari. |
| V51 | Ajout d'Atouts Asuryani, Orks et Genestealer Cults. |
| V52 | Ajout d'Atouts Genestealer Cults et Flottes-ruches Tyranids ; prise en compte d'une carte multi-factions. |
| V53 | Désignation du Seigneur de guerre par détachement (QG uniquement, un seul) et tirage des Atouts en bataille selon le nombre de Seigneurs de guerre vivants. |
| V54 | Réorganisation de la navigation et regroupement des fiches techniques et des Atouts de Commandement dans l'onglet Data, avec un sélecteur de contenu. |

### Repères sur les règles et les cartes
- Les règles spéciales et aptitudes communes ont été ajoutées à la rubrique Règles au fil des photos transmises.
- Les cartes sont ajoutées à partir des photos fournies et classées par faction/sous-faction lorsque l'information est disponible.
- La base des Atouts était annoncée à **288 cartes** à la fin de la V52. Ce nombre est un repère de suivi issu du journal de versions ; il doit être recalculé depuis le fichier de données si une valeur certifiée est nécessaire.

## Limites connues et points à vérifier

- Les effets des Atouts de Commandement sont enregistrés comme descriptions consultables. **Ils ne déclenchent pas encore automatiquement les effets de jeu.**
- Le tirage des cartes est automatisé, mais le joueur reste responsable de jouer, résoudre et défausser les cartes selon les règles.
- L'application ne lance pas les dés et ne doit pas le faire. Les résultats des jets sont obtenus physiquement par le joueur.
- Les assistants de dégâts et de profils doivent être considérés comme des aides au suivi ; vérifier les règles de référence en cas d'interaction complexe.
- Certaines transcriptions issues de photos peuvent nécessiter une relecture, notamment lorsque le texte est peu lisible.
- Toutes les fiches techniques ne disposent pas nécessairement de profils d'armes/options convertis en champs structurés.
- Les règles de détachement, restrictions et interactions spéciales doivent être validées sur les documents de référence avant de considérer leur application comme exhaustive.
- La détection des mots-clés (par exemple Psyker, QG, faction ou sous-faction) dépend de la qualité des données présentes dans les fiches et les unités ajoutées.
- Le tirage automatique doit être testé en situation réelle, notamment lors de la destruction d'un Seigneur de guerre, de l'épuisement de la pioche, d'un changement d'armée ou d'une reprise de partie.

## Feuille de route

### Prochaine étape : tableau de bord de bataille
Objectif : réduire les changements d'onglet et les manipulations pendant la partie, sans retirer le contrôle au joueur.

Pistes de travail proposées :
- Vue synthétique du tour et de la phase courante.
- État des détachements : ordre donné, ordre exécuté, unités encore actives.
- Liste des Seigneurs de guerre vivants.
- Main, pioche et défausse des Atouts de Commandement.
- Accès rapide aux profils, règles et aptitudes des unités du détachement sélectionné.
- Suivi des pions Explosion et des pertes par figurine.
- Suivi des objectifs et des points de victoire.
- Historique des actions et possibilité d'annuler une saisie incorrecte.
- Rappels contextuels de phase.

### Principes à respecter pour les évolutions futures
1. Le joueur lance **tous** les dés lui-même.
2. L'application peut indiquer quels dés lancer et quelle caractéristique consulter, mais ne génère aucun résultat aléatoire de dé.
3. L'application ne valide pas une action ou un effet de règle sans confirmation du joueur.
4. Les pertes de bataille ne doivent pas supprimer les figurines de la liste d'armée.
5. Les données de partie et les données de construction d'armée doivent rester distinctes.
6. Les sauvegardes/export doivent préserver les données nécessaires à la reprise d'une partie.

## Installation et mise à jour

1. Télécharger l'archive de la version souhaitée.
2. Décompresser l'archive.
3. Ouvrir le dépôt `Julien515/apocalypse-companion`.
4. Téléverser le contenu du dossier `apocalypse-companion-main` à la racine du dépôt (ne pas créer un sous-dossier supplémentaire).
5. Remplacer les fichiers correspondants, notamment `index.html`, `app.js`, `style.css`, `sw.js` et `README.md`.
6. Conserver les fichiers du catalogue, les icônes, le manifeste PWA et les autres fichiers nécessaires présents dans l'archive.
7. Effectuer un commit et attendre le déploiement GitHub Pages.
8. Sur iPhone : fermer l'ancien onglet Safari puis rouvrir le site. Si l'ancienne version reste affichée, actualiser ou supprimer les données du site pour renouveler le cache PWA.

## Sauvegarde des données

Les armées, decks et données de bataille sont stockés localement dans le navigateur (`localStorage`) selon les mécanismes de l'application. Ils ne sont pas automatiquement synchronisés entre appareils.

- Exporter régulièrement les données depuis les fonctions de sauvegarde de l'application.
- Conserver les fichiers JSON d'export en lieu sûr.
- Avant une mise à jour importante, réaliser une sauvegarde.
- Ne pas effacer les données du site sans avoir vérifié qu'une sauvegarde exploitable existe.

---

## Structure technique (repères)

Les fichiers principaux de la version web incluent :
- `index.html` : structure des écrans et données intégrées dans la page ;
- `app.js` : logique de l'application ;
- `style.css` : présentation ;
- `sw.js` : service worker et cache PWA ;
- `catalogue-pdf.js` / `catalogue.ts` / `database.ts` : données du catalogue selon les modules présents ;
- `rules.ts` / `factions.ts` / `types.ts` : règles, factions et types partagés selon la structure du dépôt ;
- `manifest.webmanifest` et icônes : installation PWA.

Les versions distribuées peuvent embarquer des fichiers web et des modules complémentaires. Toujours publier ensemble les fichiers issus d'une même archive pour éviter les décalages de version/cache.
