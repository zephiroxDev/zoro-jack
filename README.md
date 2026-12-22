# Zoro Jack

Machine a sous virtuelle privee (sans pub, sans argent reel) pour la famille.

- `download/Zoro Jack.exe` : le jeu pour Windows (necessite WebView2, deja present sur Windows 10/11).
- `version.json` : version la plus recente. Le jeu la lit au demarrage et propose la mise a jour.
- Le code du jeu est a la racine (`index.html`, `game.js`, `games.config.js`, `assets/`...).

## Publier une mise a jour
1. Remplacer `download/Zoro Jack.exe` par la nouvelle version.
2. Augmenter `version` dans `version.json` (ex. 1.0.0 -> 1.1.0) et ecrire une courte note.
