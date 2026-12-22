/* Adaptateur : transforme la configuration centrale (games.config.js) en liste de jeux pour le moteur. */
(function (root) {
  'use strict';
  var CFG = root.GAMES_CONFIG || [];
  var ALL = CFG.map(function (c) {
    return {
      id: c.id, number: c.number, name: c.name, soon: !c.unlocked, hue: c.hue, colors: c.colors,
      cover: c.cover, cabinet: c.cabinet, cab: c.cab, syms: c.symbols, decor: c.decor || 'bubble', fall: !!c.fall,
      seven: !!c.seven, tag: c.tag || '', motif: c.motif
    };
  });
  root.JackpotThemes = {
    ALL: ALL,
    PLAYABLE: ALL.filter(function (g) { return !g.soon; }),
    SOON: ALL.filter(function (g) { return g.soon; })
  };
})(window);
