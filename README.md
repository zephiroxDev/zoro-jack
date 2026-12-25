# Zoro Jack

Machine a sous virtuelle privee (sans pub, sans argent reel) pour la famille.

- `download/Zoro Jack.exe` : le jeu pour Windows (necessite WebView2, deja present sur Windows 10/11).
- `version.json` : version la plus recente. Le jeu la lit au demarrage et propose la mise a jour.
- Le code du jeu est a la racine (`index.html`, `game.js`, `games.config.js`, `assets/`...).

## Publier une mise a jour
1. Remplacer `download/Zoro Jack.exe` par la nouvelle version.
2. Augmenter `version` dans `version.json` (ex. 1.2.0 -> 1.3.0), dans `update.js` (APP_VERSION) et ajouter une entree dans `news.js`.

## Fichiers ajoutes en 1.2
- `bonus.js` : les mini-jeux bonus, un par machine (table GAMES). Une machine sans entree recoit un bonus "surprise" par defaut.
- `music.js` : la musique et les sons de chaque machine (table ST), synthetises, sans fichier audio.
