# Apocalypse Companion — prototype 0.1

Application mobile Android/iOS basée sur Expo + React Native + TypeScript. Le choix produit est un **assistant de jeu** : les joueurs gardent les décisions et les jets de dés; l'application organise les listes, les phases, les états et les références.

## Démarrer

```bash
npm install
npx expo start
```

Scanner le QR code avec Expo Go (si la version Expo Go installée est compatible) ou lancer un émulateur Android/iOS.

## Structure

- `app/`: navigation et écrans du prototype
- `src/domain/types.ts`: modèles de données
- `src/domain/rules.ts`: fonctions génériques validées et helpers de dés
- `src/data/factions.ts`: catalogue initial des factions à indexer
- `src/storage/database.ts`: schéma SQLite local

## État honnête du prototype

Cette version est un squelette navigable, pas encore une application de jeu complète. Les PDF et photos fournis doivent être extraits, dédoublonnés et vérifiés avant de remplir les fiches. Le catalogue des factions ne prétend pas que chaque datasheet est déjà importée. Les règles détaillées non vérifiées restent manuelles.

## Prochaines étapes

1. Inventaire des PDF et détection des doublons.
2. Extraction structurée des fiches (profil, armes, aptitudes, mots-clés, page source).
3. Écran de création d'armée et validation des détachements.
4. Partie multi-joueurs/camps, ordres et suivi des unités.
5. Couverture des règles vérifiées et tests.
