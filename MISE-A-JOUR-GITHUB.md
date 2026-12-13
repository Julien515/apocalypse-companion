## V94 — sauvegarde et restauration

Après déploiement, ouvrir l’onglet Bataille puis « Gestion du terrain ». Ajouter un élément en renseignant son nom, sa catégorie, son état d’utilisation et, si nécessaire, des notes. Les entrées sont enregistrées localement pour l’armée sélectionnée et sont incluses dans l’export JSON. La suppression d’une entrée ne modifie aucune unité. Le registre ne calcule pas les effets de couvert, de visibilité ou de mouvement.

# Guide de livraison et de déploiement

**Projet :** Apocalypse Companion  
**Version documentée :** V94  
**Cible principale :** GitHub Pages  
**Format :** application web progressive (PWA)

Ce document décrit la procédure de mise à jour du dépôt, les fichiers livrés et les points de contrôle à effectuer après déploiement.

## 1. Contenu de la livraison V94

La V93 ajoute un registre local des éléments de terrain, associé à l’armée suivie, avec notes, état d’utilisation et rappel des règles de Terrain défendable. Les entrées sont incluses dans les sauvegardes JSON. Les effets de terrain ne sont pas automatisés. La V92 ajoute un assistant de bataille contextuel qui adapte les rappels, compteurs et accès rapides à l’étape active. La V91 conserve son audit de couverture de la base de données, sa synthèse par faction et ses filtres de contrôle des champs structurés. Les transcriptions sources sont conservées et aucune donnée absente n’est générée automatiquement.


Les fonctions de préparation d’armée, de configuration des unités et de suivi de bataille des versions précédentes sont conservées.

## 2. Contrôles fonctionnels de la V92

1. Ouvrir le tableau de bord de bataille et vérifier que l’assistant indique l’étape active.
2. En phase Ordres, vérifier le nombre de détachements ayant reçu un ordre et la liste des ordres en attente.
3. En phase Action, vérifier le compteur d’activations et le raccourci vers les profils.
4. En phase Dégâts, vérifier le compteur des unités actives/détruites et le raccourci vers le suivi des dégâts.
5. Vérifier que les avertissements de données structurées incomplètes apparaissent sans bloquer la partie.
6. Vérifier que les jets et décisions restent manuels.

## 3. Contrôles de l’audit de données V91

1. Ouvrir l’onglet **Data** puis **Fiches techniques**.
2. Vérifier l’affichage des indicateurs de couverture et du tableau par faction.
3. Sélectionner une faction depuis le tableau : le filtre de faction doit s’actualiser.
4. Tester les filtres « Fiches à vérifier », « Profil non structuré », « Armes non structurées », « Aptitudes non structurées », « PR non renseigné », « Rôle tactique non confirmé » et « Source ou page à préciser ».
5. Vérifier qu’une fiche conserve sa transcription source lorsqu’un champ structuré est absent.

## 4. Fichiers à publier

Publier ensemble tous les fichiers présents à la racine du dossier `apocalypse-companion-main` de l'archive, notamment :

- `index.html`
- `app.js`
- `style.css`
- `sw.js`
- `catalogue-pdf.js`
- `catalogue.ts`
- `database.ts`
- `factions.ts`
- `rules.ts`
- `types.ts`
- `manifest.webmanifest`
- `icon-192.png`
- `icon-512.png`
- les fichiers de configuration du projet (`package.json`, `app.json`, `tsconfig.json`, `index.tsx`, `_layout.tsx`)
- la documentation (`README.md`, `MISE-A-JOUR-GITHUB.md`)

Ne pas mélanger des fichiers provenant de versions différentes : les scripts, styles, données et ressources de cache doivent correspondre à la même livraison.

## 5. Procédure de déploiement GitHub Pages

1. Exporter une sauvegarde JSON des armées, decks et données de bataille présentes dans le navigateur.
2. Télécharger et décompresser l'archive V91.
3. Ouvrir le dépôt `Julien515/apocalypse-companion`.
4. Copier le contenu du dossier `apocalypse-companion-main` à la racine du dépôt, sans créer de sous-dossier supplémentaire.
5. Vérifier que les fichiers du catalogue, le manifeste PWA, les icônes et le service worker sont présents.
6. Examiner le diff Git, puis créer un commit explicite (par exemple `Release V91 – battle unit tracking`).
7. Pousser les modifications sur la branche configurée pour GitHub Pages.
8. Attendre la fin du workflow de publication avant d'effectuer les tests fonctionnels.

URL de production : https://julien515.github.io/apocalypse-companion/

## 6. Contrôles après déploiement

Effectuer au minimum les vérifications suivantes :

- La page d'accueil et les principaux onglets se chargent sans erreur.
- Le catalogue est accessible et les filtres de faction fonctionnent.
- Une armée existante peut être ouverte sans perte de données.
- Une unité peut être ajoutée à un détachement.
- Le panneau de configuration de l'unité permet de modifier les champs disponibles.
- L'enregistrement actualise le résumé et les PR calculés à partir des données présentes.
- Les configurations sont conservées après rechargement.
- L'export puis l'import JSON préservent les configurations prises en charge.
- L'application installée sur mobile charge bien les nouvelles ressources.

En cas d'affichage d'une ancienne version, fermer l'application PWA puis la rouvrir. Si nécessaire, actualiser la page ou supprimer les données de site après avoir confirmé qu'une sauvegarde exploitable existe.

## 7. Données et compatibilité

Les données de l'application sont principalement conservées dans le stockage local du navigateur. Une mise à jour des fichiers publiés ne constitue pas une sauvegarde des données utilisateur et ne synchronise pas les appareils.

Les configurations d'unités reposent sur les champs structurés disponibles dans le catalogue. Une transcription source peut être complète alors que les profils, armes, aptitudes ou options ne sont pas encore convertis en données exploitables par le configurateur.

Les informations non structurées ne doivent pas être interprétées comme des options validées. Toute donnée signalée comme incomplète doit être contrôlée dans le document de référence avant utilisation en partie.

## 8. Historique technique du catalogue

Les jalons ci-dessous décrivent les évolutions de données documentées dans le projet. Ils ne constituent pas une certification de l'exhaustivité des règles.

| Version | Évolution |
|---|---|
| V10 | Extension du catalogue avec plusieurs recueils de fiches techniques et ajout des premiers rôles tactiques vérifiés. |
| V12–V14 | Consolidation de l'accès au catalogue PDF et intégration de recueils complémentaires. |
| V16 | Import de nouvelles factions et déduplication des fiches selon la faction et le nom d'unité. |
| V17 | Ajout de propositions de rôles tactiques non vérifiés, avec justification et niveau de confiance. |
| V34–V37 | Ajout d'assistants de résolution, suivi des dégâts et aptitudes communes. |
| V85 | Structuration automatique de profils d'armes, aptitudes et variantes d'effectifs lorsque les données sources sont reconnues sans ambiguïté. Contrôle manuel encore requis pour les cas complexes. |
| V86 | Réorganisation de la création d'armée dans un espace de préparation plus fluide. |
| V87 | Configuration des effectifs et équipements depuis le récapitulatif des unités. |
| V89 | Progression dynamique de création, filtre de faction synchronisé et duplication d’unités configurées avec contrôle des quotas. |

## 9. Contraintes fonctionnelles à préserver

- Les jets de dés sont toujours réalisés par les joueurs ; aucun résultat de dé n'est généré automatiquement.
- L'application peut guider la saisie et le calcul, mais ne valide pas une action de jeu sans confirmation du joueur.
- Les pertes de bataille ne doivent pas supprimer les unités de la liste d'armée.
- Les données de préparation d'armée doivent rester distinctes des données temporaires de bataille.
- Les valeurs manquantes ne doivent pas être remplacées par des hypothèses présentées comme officielles.

## 8. Dépannage

| Symptôme | Vérification / action |
|---|---|
| Ancienne interface après publication | Vérifier le déploiement GitHub Pages, puis renouveler le cache du navigateur. |
| Catalogue vide | Vérifier la présence de `catalogue-pdf.js` et la cohérence des fichiers de la livraison. |
| Données locales absentes | Vérifier le navigateur et le profil utilisés ; restaurer un export JSON si disponible. |
| Configuration d'unité incomplète | Contrôler la fiche source et les champs structurés disponibles dans le catalogue. |
| Erreur JavaScript | Examiner la console du navigateur et vérifier que les ressources publiées proviennent toutes de la même archive. |

## 9. Références

- Dépôt source : https://github.com/Julien515/apocalypse-companion
- Application : https://julien515.github.io/apocalypse-companion/
- Documentation générale : `README.md`


## Mise à jour V91 — suivi des unités

La V91 ajoute un suivi manuel par unité. Après déploiement, ouvrir l’onglet Bataille puis la section « Suivi des unités — Dégâts ». Les effectifs, PV par figurine, dégâts, états, notes et capacités utilisées sont modifiables manuellement. Les sauvegardes JSON exportées depuis cette version incluent le suivi des unités ; l’import d’une ancienne sauvegarde reste compatible et initialise ce suivi à vide.


## Version 91 — Audit de la base de données

- Ajout d’indicateurs de couverture des données structurées.
- Ajout d’un tableau de couverture par faction, avec accès direct au filtre de faction.
- Ajout de filtres pour les profils, armes, aptitudes, PR, rôles tactiques et références à contrôler.
- Conservation intégrale des transcriptions sources ; aucune donnée absente n’est complétée automatiquement.
- Cache PWA versionné en `apocalypse-companion-v91`.

Après publication, vérifier l’onglet Data, la sélection d’une faction depuis le tableau d’audit et chacun des filtres de qualité.


## Version 91 — audit de couverture

Le cache PWA utilise l’identifiant `apocalypse-companion-v91`. Si l’ancienne interface reste affichée après publication, fermer puis rouvrir l’application ou effectuer un rechargement complet du site.
