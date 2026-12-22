/* ============================================================
   ZORO JACK - configuration centrale des 100 machines
   ------------------------------------------------------------
   Pour chaque machine :
     id        identifiant unique
     number    numero (1 a 100), ordre dans le salon
     name      nom affiche
     unlocked  true = jouable ; false = cadenas + "ARRIVE BIENTOT"
     colors    couleurs du theme (primary / secondary / accent)
     hue       teinte (0-360) qui colore le fond du jeu
     cover     image de la pochette dans le salon  (remplace-la par la tienne)
     cabinet   image de la borne, affichee en fond flou dans le jeu
     symbols   8 symboles dans l'ordre : 4 petits, 1 moyen, 1 gros, JOKER (wild), BONUS (scatter)
     decor / fall / seven / tag   details d'ambiance (optionnels)
   Pour debloquer une machine : mets "unlocked": true.
   ============================================================ */
window.GAMES_CONFIG = [
 {
  "id": "classic",
  "number": 1,
  "name": "LUCKY SEVENS",
  "unlocked": true,
  "colors": {
   "primary": "#843f24",
   "secondary": "#b9924a",
   "accent": "#718134"
  },
  "cover": "assets/covers/01.jpg",
  "cabinet": "assets/cabinets/01.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerises"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "7",
    "n": "Sept"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 16,
  "decor": "✨",
  "fall": false,
  "seven": true,
  "tag": "HOT"
 },
 {
  "id": "ocean",
  "number": 2,
  "name": "OCEAN TREASURE",
  "unlocked": true,
  "colors": {
   "primary": "#2c558f",
   "secondary": "#5594bb",
   "accent": "#a5894e"
  },
  "cover": "assets/covers/02.jpg",
  "cabinet": "assets/cabinets/02.jpg",
  "symbols": [
   {
    "e": "🐟",
    "n": "Poisson"
   },
   {
    "e": "🐠",
    "n": "Poisson clown"
   },
   {
    "e": "🦀",
    "n": "Crabe"
   },
   {
    "e": "🐙",
    "n": "Pieuvre"
   },
   {
    "e": "🐢",
    "n": "Tortue"
   },
   {
    "e": "🦈",
    "n": "Requin"
   },
   {
    "e": "🔱",
    "n": "Trident"
   },
   {
    "e": "🐚",
    "n": "Coquillage"
   }
  ],
  "hue": 215,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": "HOT",
  "cab": {
   "img": "assets/cab/02.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 98,
    "y": 282,
    "w": 344,
    "h": 600
   },
   "spin": {
    "x": 362,
    "y": 945,
    "r": 66
   },
   "fields": [
    {
     "key": "balance",
     "x": 62,
     "y": 170,
     "w": 90,
     "h": 24,
     "bg": "#163141",
     "color": "#f4feff"
    },
    {
     "key": "bet",
     "x": 386,
     "y": 170,
     "w": 70,
     "h": 24,
     "bg": "#132c44",
     "color": "#f3feff"
    }
   ],
   "symbols": [
    {
     "id": "trident",
     "name": "Trident",
     "img": "assets/sym/02_trident.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "pearl",
     "name": "Perle",
     "img": "assets/sym/02_pearl.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "crown",
     "name": "Couronne",
     "img": "assets/sym/02_crown.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "shell",
     "name": "Coquillage",
     "img": "assets/sym/02_shell.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "chest",
     "name": "Coffre",
     "img": "assets/sym/02_chest.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "ruby",
     "name": "Rubis",
     "img": "assets/sym/02_ruby.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "turtle",
     "name": "Tortue",
     "img": "assets/sym/02_turtle.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "dolphin",
     "name": "Dauphin",
     "img": "assets/sym/02_dolphin.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sapphire",
     "name": "Saphir",
     "img": "assets/sym/02_sapphire.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coin",
     "name": "Pièce",
     "img": "assets/sym/02_coin.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "amethyst",
     "name": "Améthyste",
     "img": "assets/sym/02_amethyst.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "mermaid",
     "name": "Sirène",
     "img": "assets/sym/02_mermaid.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wheel",
     "name": "Barre",
     "img": "assets/sym/02_wheel.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 9.26
  }
 },
 {
  "id": "pharaon",
  "number": 3,
  "name": "PHARAOH'S GOLD",
  "unlocked": true,
  "colors": {
   "primary": "#ae8c57",
   "secondary": "#956c49",
   "accent": "#3b5887"
  },
  "cover": "assets/covers/03.jpg",
  "cabinet": "assets/cabinets/03.jpg",
  "symbols": [
   {
    "e": "🐍",
    "n": "Serpent"
   },
   {
    "e": "🐫",
    "n": "Chameau"
   },
   {
    "e": "🦂",
    "n": "Scorpion"
   },
   {
    "e": "🏺",
    "n": "Vase"
   },
   {
    "e": "🔺",
    "n": "Pyramide"
   },
   {
    "e": "👑",
    "n": "Pharaon"
   },
   {
    "e": "🌞",
    "n": "Soleil"
   },
   {
    "e": "📜",
    "n": "Papyrus"
   }
  ],
  "hue": 36,
  "decor": "✨",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/03.jpg",
   "w": 516,
   "h": 1248,
   "cols": 4,
   "rows": 4,
   "window": {
    "x": 85,
    "y": 295,
    "w": 367,
    "h": 477
   },
   "spin": {
    "x": 268,
    "y": 845,
    "r": 70
   },
   "fields": [
    {
     "key": "balance",
     "x": 42,
     "y": 175,
     "w": 92,
     "h": 24,
     "bg": "#0c2039",
     "color": "#e5dfc1"
    },
    {
     "key": "bet",
     "x": 408,
     "y": 175,
     "w": 64,
     "h": 24,
     "bg": "#0c1e2e",
     "color": "#ece7c5"
    }
   ],
   "symbols": [
    {
     "id": "mask",
     "name": "Pharaon",
     "img": "assets/sym/03_mask.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "scarab",
     "name": "Scarabée",
     "img": "assets/sym/03_scarab.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "ankh",
     "name": "Ankh",
     "img": "assets/sym/03_ankh.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "pyramid",
     "name": "Pyramide",
     "img": "assets/sym/03_pyramid.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "gem",
     "name": "Gemme",
     "img": "assets/sym/03_gem.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coin",
     "name": "Pièce",
     "img": "assets/sym/03_coin.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "eye",
     "name": "Œil",
     "img": "assets/sym/03_eye.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "scroll",
     "name": "Papyrus",
     "img": "assets/sym/03_scroll.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "falcon",
     "name": "Faucon",
     "img": "assets/sym/03_falcon.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 3.09
  }
 },
 {
  "id": "dragon",
  "number": 4,
  "name": "DRAGON FORTUNE",
  "unlocked": true,
  "colors": {
   "primary": "#9d4021",
   "secondary": "#d49d4a",
   "accent": "#71222a"
  },
  "cover": "assets/covers/04.jpg",
  "cabinet": "assets/cabinets/04.jpg",
  "symbols": [
   {
    "e": "🏮",
    "n": "Lanterne"
   },
   {
    "e": "🎋",
    "n": "Bambou"
   },
   {
    "e": "🥠",
    "n": "Biscuit"
   },
   {
    "e": "🍵",
    "n": "Thé"
   },
   {
    "e": "🐼",
    "n": "Panda"
   },
   {
    "e": "🐉",
    "n": "Dragon"
   },
   {
    "e": "🧧",
    "n": "Enveloppe"
   },
   {
    "e": "💰",
    "n": "Sac d'or"
   }
  ],
  "hue": 15,
  "decor": "🌸",
  "fall": true,
  "seven": false,
  "tag": "NEW",
  "cab": {
   "img": "assets/cab/04.jpg",
   "w": 516,
   "h": 1248,
   "cols": 4,
   "rows": 4,
   "window": {
    "x": 49,
    "y": 362,
    "w": 377,
    "h": 506
   },
   "spin": {
    "x": 214,
    "y": 1065,
    "r": 95
   },
   "fields": [],
   "symbols": [
    {
     "id": "dragon",
     "name": "Dragon",
     "img": "assets/sym/04_dragon.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "pagode",
     "name": "Pagode",
     "img": "assets/sym/04_pagode.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "lion",
     "name": "Lion",
     "img": "assets/sym/04_lion.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "enveloppe",
     "name": "Enveloppe",
     "img": "assets/sym/04_enveloppe.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "fu",
     "name": "Fu",
     "img": "assets/sym/04_fu.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "fa",
     "name": "Fa",
     "img": "assets/sym/04_fa.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cai",
     "name": "Cai",
     "img": "assets/sym/04_cai.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lanterne",
     "name": "Lanterne",
     "img": "assets/sym/04_lanterne.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lingot",
     "name": "Lingot",
     "img": "assets/sym/04_lingot.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "piece",
     "name": "Piece",
     "img": "assets/sym/04_piece.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "tas",
     "name": "Tas",
     "img": "assets/sym/04_tas.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 5.47
  }
 },
 {
  "id": "westerns",
  "number": 5,
  "name": "WILD WEST GOLD",
  "unlocked": true,
  "colors": {
   "primary": "#7c4b2d",
   "secondary": "#b88b40",
   "accent": "#815b61"
  },
  "cover": "assets/covers/05.jpg",
  "cabinet": "assets/cabinets/05.jpg",
  "symbols": [
   {
    "e": "🌵",
    "n": "Cactus"
   },
   {
    "e": "🐎",
    "n": "Cheval"
   },
   {
    "e": "🥾",
    "n": "Botte"
   },
   {
    "e": "🍺",
    "n": "Chope"
   },
   {
    "e": "🐂",
    "n": "Taureau"
   },
   {
    "e": "🤠",
    "n": "Cowboy"
   },
   {
    "e": "⭐",
    "n": "Shérif"
   },
   {
    "e": "💰",
    "n": "Butin"
   }
  ],
  "hue": 22,
  "decor": "🍂",
  "fall": true,
  "seven": false,
  "tag": ""
 },
 {
  "id": "pirates",
  "number": 6,
  "name": "PIRATE'S BOUNTY",
  "unlocked": true,
  "colors": {
   "primary": "#9a7438",
   "secondary": "#845232",
   "accent": "#33626f"
  },
  "cover": "assets/covers/06.jpg",
  "cabinet": "assets/cabinets/06.jpg",
  "symbols": [
   {
    "e": "⚓",
    "n": "Ancre"
   },
   {
    "e": "🗺️",
    "n": "Carte"
   },
   {
    "e": "🍾",
    "n": "Rhum"
   },
   {
    "e": "🦜",
    "n": "Perroquet"
   },
   {
    "e": "⛵",
    "n": "Navire"
   },
   {
    "e": "💀",
    "n": "Pirate"
   },
   {
    "e": "🧭",
    "n": "Boussole"
   },
   {
    "e": "💰",
    "n": "Trésor"
   }
  ],
  "hue": 36,
  "decor": "🌊",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/06.jpg",
   "w": 516,
   "h": 1248,
   "cols": 5,
   "rows": 3,
   "window": {
    "x": 49,
    "y": 458,
    "w": 433,
    "h": 344
   },
   "spin": {
    "x": 377,
    "y": 1040,
    "r": 85
   },
   "fields": [
    {
     "key": "balance",
     "x": 14,
     "y": 160,
     "w": 92,
     "h": 26,
     "bg": "#0a1316",
     "color": "#e8cfa2"
    },
    {
     "key": "bet",
     "x": 432,
     "y": 160,
     "w": 68,
     "h": 26,
     "bg": "#0a1215",
     "color": "#edd8a9"
    }
   ],
   "symbols": [
    {
     "id": "crane",
     "name": "Capitaine",
     "img": "assets/sym/06_crane.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coffre",
     "name": "Coffre",
     "img": "assets/sym/06_coffre.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "epees",
     "name": "Epees",
     "img": "assets/sym/06_epees.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "drapeau",
     "name": "Drapeau",
     "img": "assets/sym/06_drapeau.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "boussole",
     "name": "Boussole",
     "img": "assets/sym/06_boussole.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "rubis",
     "name": "Rubis",
     "img": "assets/sym/06_rubis.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "carte",
     "name": "Carte",
     "img": "assets/sym/06_carte.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "barre",
     "name": "Barre",
     "img": "assets/sym/06_barre.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "longuevue",
     "name": "Longue-vue",
     "img": "assets/sym/06_longuevue.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bouteille",
     "name": "Bouteille",
     "img": "assets/sym/06_bouteille.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "voile",
     "name": "Voile",
     "img": "assets/sym/06_voile.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "perroquet",
     "name": "Perroquet",
     "img": "assets/sym/06_perroquet.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 7.07
  }
 },
 {
  "id": "jungle",
  "number": 7,
  "name": "JUNGLE KING",
  "unlocked": true,
  "colors": {
   "primary": "#9a7a38",
   "secondary": "#627428",
   "accent": "#8c522e"
  },
  "cover": "assets/covers/07.jpg",
  "cabinet": "assets/cabinets/07.jpg",
  "symbols": [
   {
    "e": "🦎",
    "n": "Lézard"
   },
   {
    "e": "🦜",
    "n": "Perroquet"
   },
   {
    "e": "🐒",
    "n": "Singe"
   },
   {
    "e": "🐍",
    "n": "Serpent"
   },
   {
    "e": "🐘",
    "n": "Éléphant"
   },
   {
    "e": "🐅",
    "n": "Tigre"
   },
   {
    "e": "🌴",
    "n": "Palmier"
   },
   {
    "e": "🍌",
    "n": "Banane"
   }
  ],
  "hue": 40,
  "decor": "🍃",
  "fall": true,
  "seven": false,
  "tag": "HOT",
  "cab": {
   "img": "assets/cab/07.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 72,
    "y": 240,
    "w": 390,
    "h": 745
   },
   "spin": {
    "x": 262,
    "y": 1100,
    "r": 90
   },
   "fields": [
    {
     "key": "balance",
     "x": 45,
     "y": 1052,
     "w": 140,
     "h": 38,
     "bg": "#1b2314",
     "color": "#e8ce82"
    }
   ],
   "symbols": [
    {
     "id": "lion",
     "name": "Lion",
     "img": "assets/sym/07_lion.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "temple",
     "name": "Temple",
     "img": "assets/sym/07_temple.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "couronne",
     "name": "Couronne",
     "img": "assets/sym/07_couronne.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "paysage",
     "name": "Paysage",
     "img": "assets/sym/07_paysage.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "soleil",
     "name": "Soleil",
     "img": "assets/sym/07_soleil.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "emeraude",
     "name": "Emeraude",
     "img": "assets/sym/07_emeraude.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cascade",
     "name": "Cascade",
     "img": "assets/sym/07_cascade.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "perroquet",
     "name": "Perroquet",
     "img": "assets/sym/07_perroquet.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "tigre",
     "name": "Tigre",
     "img": "assets/sym/07_tigre.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "masque",
     "name": "Masque",
     "img": "assets/sym/07_masque.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "masqueor",
     "name": "Masque dore",
     "img": "assets/sym/07_masqueor.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "lingots",
     "name": "Lingots",
     "img": "assets/sym/07_lingots.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "carte",
     "name": "Carte",
     "img": "assets/sym/07_carte.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 9.08
  }
 },
 {
  "id": "noel",
  "number": 8,
  "name": "JINGLE JACKPOT",
  "unlocked": true,
  "colors": {
   "primary": "#a44129",
   "secondary": "#ab8038",
   "accent": "#284979"
  },
  "cover": "assets/covers/08.jpg",
  "cabinet": "assets/cabinets/08.jpg",
  "symbols": [
   {
    "e": "🎄",
    "n": "Sapin"
   },
   {
    "e": "🧦",
    "n": "Chaussette"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🎁",
    "n": "Cadeau"
   },
   {
    "e": "⛄",
    "n": "Bonhomme"
   },
   {
    "e": "🎅",
    "n": "Père Noël"
   },
   {
    "e": "⭐",
    "n": "Étoile"
   },
   {
    "e": "🍪",
    "n": "Biscuit"
   }
  ],
  "hue": 11,
  "decor": "❄️",
  "fall": true,
  "seven": false,
  "tag": "NEW",
  "cab": {
   "img": "assets/cab/08.jpg",
   "w": 454,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 60,
    "y": 262,
    "w": 334,
    "h": 628
   },
   "spin": {
    "x": 140,
    "y": 1090,
    "r": 100
   },
   "fields": [
    {
     "key": "balance",
     "x": 0,
     "y": 229,
     "w": 93,
     "h": 22,
     "bg": "#271a0d",
     "color": "#feeca5"
    },
    {
     "key": "bet",
     "x": 314,
     "y": 229,
     "w": 92,
     "h": 22,
     "bg": "#231710",
     "color": "#feeaa3"
    }
   ],
   "symbols": [
    {
     "id": "pere",
     "name": "Pere Noel",
     "img": "assets/sym/08_pere.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "clin",
     "name": "Pere Noel clin",
     "img": "assets/sym/08_clin.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "etoile",
     "name": "Etoile",
     "img": "assets/sym/08_etoile.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "cadeaur",
     "name": "Cadeau rouge",
     "img": "assets/sym/08_cadeaur.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cadeaub",
     "name": "Cadeau bleu",
     "img": "assets/sym/08_cadeaub.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cadeauv",
     "name": "Cadeau vert",
     "img": "assets/sym/08_cadeauv.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cloche",
     "name": "Cloche",
     "img": "assets/sym/08_cloche.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "clochen",
     "name": "Cloche noeud",
     "img": "assets/sym/08_clochen.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sucre",
     "name": "Sucre",
     "img": "assets/sym/08_sucre.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bouleverte",
     "name": "Boule verte",
     "img": "assets/sym/08_bouleverte.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "boulerouge",
     "name": "Boule rouge",
     "img": "assets/sym/08_boulerouge.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 9.14
  }
 },
 {
  "id": "halloween",
  "number": 9,
  "name": "HAUNTED NIGHT",
  "unlocked": true,
  "colors": {
   "primary": "#582474",
   "secondary": "#984e22",
   "accent": "#382357"
  },
  "cover": "assets/covers/09.jpg",
  "cabinet": "assets/cabinets/09.jpg",
  "symbols": [
   {
    "e": "🕸️",
    "n": "Toile"
   },
   {
    "e": "🦇",
    "n": "Chauve-souris"
   },
   {
    "e": "🕷️",
    "n": "Araignée"
   },
   {
    "e": "🍬",
    "n": "Bonbon"
   },
   {
    "e": "🎃",
    "n": "Citrouille"
   },
   {
    "e": "👻",
    "n": "Fantôme"
   },
   {
    "e": "🧙",
    "n": "Sorcier"
   },
   {
    "e": "🌕",
    "n": "Pleine lune"
   }
  ],
  "hue": 279,
  "decor": "🦇",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/09.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 52,
    "y": 252,
    "w": 400,
    "h": 640
   },
   "spin": {
    "x": 252,
    "y": 1040,
    "r": 80
   },
   "fields": [
    {
     "key": "balance",
     "x": 55,
     "y": 932,
     "w": 112,
     "h": 30,
     "bg": "#070109",
     "color": "#f6d9ad"
    },
    {
     "key": "bet",
     "x": 226,
     "y": 932,
     "w": 76,
     "h": 30,
     "bg": "#0c0110",
     "color": "#f8dbab"
    },
    {
     "key": "win",
     "x": 372,
     "y": 932,
     "w": 94,
     "h": 30,
     "bg": "#07010b",
     "color": "#f7d7a7"
    }
   ],
   "symbols": [
    {
     "id": "cat",
     "name": "Chat noir",
     "img": "assets/sym/09_cat.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "potion",
     "name": "Potion",
     "img": "assets/sym/09_potion.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "skull",
     "name": "Crâne",
     "img": "assets/sym/09_skull.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "moon",
     "name": "Lune",
     "img": "assets/sym/09_moon.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "hat",
     "name": "Chapeau",
     "img": "assets/sym/09_hat.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "ghost",
     "name": "Fantôme",
     "img": "assets/sym/09_ghost.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "raven",
     "name": "Corbeau",
     "img": "assets/sym/09_raven.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "pumpkin",
     "name": "Citrouilles",
     "img": "assets/sym/09_pumpkin.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "castle",
     "name": "Manoir",
     "img": "assets/sym/09_castle.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "orb",
     "name": "Boule",
     "img": "assets/sym/09_orb.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    }
   ],
   "payScale": 6.76
  }
 },
 {
  "id": "viking",
  "number": 10,
  "name": "VIKING GLORY",
  "unlocked": true,
  "colors": {
   "primary": "#2a4665",
   "secondary": "#3c6484",
   "accent": "#806435"
  },
  "cover": "assets/covers/10.jpg",
  "cabinet": "assets/cabinets/10.jpg",
  "symbols": [
   {
    "e": "⚔️",
    "n": "Épées"
   },
   {
    "e": "🛡️",
    "n": "Bouclier"
   },
   {
    "e": "🍖",
    "n": "Festin"
   },
   {
    "e": "🐺",
    "n": "Loup"
   },
   {
    "e": "⛵",
    "n": "Drakkar"
   },
   {
    "e": "🧔",
    "n": "Viking"
   },
   {
    "e": "⚡",
    "n": "Foudre"
   },
   {
    "e": "🔷",
    "n": "Rune"
   }
  ],
  "hue": 211,
  "decor": "❄️",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/10.jpg",
   "w": 479,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 63,
    "y": 305,
    "w": 378,
    "h": 615
   },
   "spin": {
    "x": 246,
    "y": 1020,
    "r": 75
   },
   "fields": [
    {
     "key": "balance",
     "x": 43,
     "y": 980,
     "w": 80,
     "h": 22,
     "bg": "#07111a",
     "color": "#d3e9f7"
    },
    {
     "key": "bet",
     "x": 43,
     "y": 1018,
     "w": 46,
     "h": 20,
     "bg": "#091117",
     "color": "#cbe2f0"
    },
    {
     "key": "win",
     "x": 373,
     "y": 990,
     "w": 70,
     "h": 22,
     "bg": "#03101a",
     "color": "#cfe9f7"
    }
   ],
   "symbols": [
    {
     "id": "viking",
     "name": "Viking",
     "img": "assets/sym/10_viking.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "drakkar",
     "name": "Drakkar",
     "img": "assets/sym/10_drakkar.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "aurore",
     "name": "Aurore",
     "img": "assets/sym/10_aurore.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bouclier",
     "name": "Bouclier",
     "img": "assets/sym/10_bouclier.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "hache",
     "name": "Hache",
     "img": "assets/sym/10_hache.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "casque",
     "name": "Casque corne",
     "img": "assets/sym/10_casque.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "corne",
     "name": "Corne",
     "img": "assets/sym/10_corne.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "montagne",
     "name": "Montagne",
     "img": "assets/sym/10_montagne.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "montagne2",
     "name": "Neige",
     "img": "assets/sym/10_montagne2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "heaume",
     "name": "Heaume",
     "img": "assets/sym/10_heaume.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "rune",
     "name": "Rune",
     "img": "assets/sym/10_rune.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    }
   ],
   "payScale": 7.6
  }
 },
 {
  "id": "espace",
  "number": 11,
  "name": "GALAXY RICHES",
  "unlocked": true,
  "colors": {
   "primary": "#371e73",
   "secondary": "#743294",
   "accent": "#c79a45"
  },
  "cover": "assets/covers/11.jpg",
  "cabinet": "assets/cabinets/11.jpg",
  "symbols": [
   {
    "e": "🌙",
    "n": "Lune"
   },
   {
    "e": "☄️",
    "n": "Comète"
   },
   {
    "e": "🪐",
    "n": "Planète"
   },
   {
    "e": "🛰️",
    "n": "Satellite"
   },
   {
    "e": "👽",
    "n": "Alien"
   },
   {
    "e": "🚀",
    "n": "Fusée"
   },
   {
    "e": "🌟",
    "n": "Étoile"
   },
   {
    "e": "💫",
    "n": "Galaxie"
   }
  ],
  "hue": 257,
  "decor": "✨",
  "fall": false,
  "seven": false,
  "tag": "NEW",
  "cab": {
   "img": "assets/cab/11.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 72,
    "y": 275,
    "w": 340,
    "h": 590
   },
   "spin": {
    "x": 234,
    "y": 945,
    "r": 85
   },
   "fields": [
    {
     "key": "balance",
     "x": 14,
     "y": 922,
     "w": 78,
     "h": 22,
     "bg": "#12042a",
     "color": "#f7dec5"
    },
    {
     "key": "bet",
     "x": 14,
     "y": 965,
     "w": 78,
     "h": 22,
     "bg": "#100527",
     "color": "#f4ddbc"
    }
   ],
   "symbols": [
    {
     "id": "cristalp",
     "name": "Cristal",
     "img": "assets/sym/11_cristalp.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "planete",
     "name": "Planete",
     "img": "assets/sym/11_planete.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "fusee",
     "name": "Fusee",
     "img": "assets/sym/11_fusee.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "etoile",
     "name": "Etoile",
     "img": "assets/sym/11_etoile.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "diamant",
     "name": "Diamant",
     "img": "assets/sym/11_diamant.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "casque",
     "name": "Casque",
     "img": "assets/sym/11_casque.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "cristalv",
     "name": "Cristal violet",
     "img": "assets/sym/11_cristalv.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "etoileo",
     "name": "Etoile or",
     "img": "assets/sym/11_etoileo.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "planetev",
     "name": "Planete violette",
     "img": "assets/sym/11_planetev.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cristalb",
     "name": "Cristal bleu",
     "img": "assets/sym/11_cristalb.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cristalv2",
     "name": "Cristal rose",
     "img": "assets/sym/11_cristalv2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cristalb2",
     "name": "Cristal bleu 2",
     "img": "assets/sym/11_cristalb2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sept",
     "name": "Sept",
     "img": "assets/sym/11_sept.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 9.6
  }
 },
 {
  "id": "magie",
  "number": 12,
  "name": "MYSTIC SPELLS",
  "unlocked": true,
  "colors": {
   "primary": "#702990",
   "secondary": "#391e75",
   "accent": "#89563f"
  },
  "cover": "assets/covers/12.jpg",
  "cabinet": "assets/cabinets/12.jpg",
  "symbols": [
   {
    "e": "🧪",
    "n": "Potion"
   },
   {
    "e": "📖",
    "n": "Grimoire"
   },
   {
    "e": "🕯️",
    "n": "Bougie"
   },
   {
    "e": "🦉",
    "n": "Hibou"
   },
   {
    "e": "🔮",
    "n": "Boule"
   },
   {
    "e": "🧙",
    "n": "Sorcier"
   },
   {
    "e": "🌠",
    "n": "Étoile"
   },
   {
    "e": "🏰",
    "n": "Château"
   }
  ],
  "hue": 281,
  "decor": "✨",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/12.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 40,
    "y": 310,
    "w": 412,
    "h": 690
   },
   "spin": {
    "x": 243,
    "y": 1060,
    "r": 75
   },
   "fields": [
    {
     "key": "balance",
     "x": 400,
     "y": 28,
     "w": 100,
     "h": 22,
     "bg": "#180326",
     "color": "#fbe0b6"
    }
   ],
   "symbols": [
    {
     "id": "chat",
     "name": "Chat",
     "img": "assets/sym/12_chat.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "boule",
     "name": "Boule",
     "img": "assets/sym/12_boule.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sorciere",
     "name": "Sorciere",
     "img": "assets/sym/12_sorciere.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lune",
     "name": "Boule lune",
     "img": "assets/sym/12_lune.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "livres",
     "name": "Livres",
     "img": "assets/sym/12_livres.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "baguette",
     "name": "Baguette",
     "img": "assets/sym/12_baguette.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "potion",
     "name": "Potion",
     "img": "assets/sym/12_potion.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "chapeau",
     "name": "Chapeau",
     "img": "assets/sym/12_chapeau.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lune2",
     "name": "Lune",
     "img": "assets/sym/12_lune2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cristal",
     "name": "Cristal",
     "img": "assets/sym/12_cristal.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/12_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "potion2",
     "name": "Potion 2",
     "img": "assets/sym/12_potion2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 5.91
  }
 },
 {
  "id": "bonbons",
  "number": 13,
  "name": "SWEET FORTUNE",
  "unlocked": true,
  "colors": {
   "primary": "#ee819f",
   "secondary": "#db7b5d",
   "accent": "#eab652"
  },
  "cover": "assets/covers/13.jpg",
  "cabinet": "assets/cabinets/13.jpg",
  "symbols": [
   {
    "e": "🍬",
    "n": "Bonbon"
   },
   {
    "e": "🍭",
    "n": "Sucette"
   },
   {
    "e": "🍫",
    "n": "Chocolat"
   },
   {
    "e": "🍩",
    "n": "Donut"
   },
   {
    "e": "🧁",
    "n": "Cupcake"
   },
   {
    "e": "🎂",
    "n": "Gâteau"
   },
   {
    "e": "🍦",
    "n": "Glace"
   },
   {
    "e": "🍓",
    "n": "Fraise"
   }
  ],
  "hue": 343,
  "decor": "💖",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/13.jpg",
   "w": 496,
   "h": 1248,
   "cols": 4,
   "rows": 5,
   "window": {
    "x": 99,
    "y": 378,
    "w": 335,
    "h": 492
   },
   "spin": {
    "x": 270,
    "y": 1035,
    "r": 85
   },
   "fields": [
    {
     "key": "bet",
     "x": 96,
     "y": 1104,
     "w": 82,
     "h": 22,
     "bg": "#e14567",
     "color": "#fdeaf1"
    },
    {
     "key": "win",
     "x": 380,
     "y": 1104,
     "w": 50,
     "h": 22,
     "bg": "#dc4166",
     "color": "#efcbd7"
    }
   ],
   "symbols": [
    {
     "id": "cupcake",
     "name": "Cupcake",
     "img": "assets/sym/13_cupcake.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sucette",
     "name": "Sucette",
     "img": "assets/sym/13_sucette.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bonbonb",
     "name": "Bonbon bleu",
     "img": "assets/sym/13_bonbonb.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "ourson",
     "name": "Ourson rose",
     "img": "assets/sym/13_ourson.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coeurw",
     "name": "Coeur",
     "img": "assets/sym/13_coeurw.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "chocolat",
     "name": "Chocolat",
     "img": "assets/sym/13_chocolat.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "piece",
     "name": "Piece coeur",
     "img": "assets/sym/13_piece.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "oursonj",
     "name": "Ourson jaune",
     "img": "assets/sym/13_oursonj.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bonbonr",
     "name": "Bonbon rose",
     "img": "assets/sym/13_bonbonr.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coeur",
     "name": "Coeur rose",
     "img": "assets/sym/13_coeur.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 2.24
  }
 },
 {
  "id": "pizza",
  "number": 14,
  "name": "ITALIAN NIGHTS",
  "unlocked": true,
  "colors": {
   "primary": "#81462a",
   "secondary": "#b8873e",
   "accent": "#1f335d"
  },
  "cover": "assets/covers/14.jpg",
  "cabinet": "assets/cabinets/14.jpg",
  "symbols": [
   {
    "e": "🍅",
    "n": "Tomate"
   },
   {
    "e": "🧀",
    "n": "Fromage"
   },
   {
    "e": "🍄",
    "n": "Champignon"
   },
   {
    "e": "🌶️",
    "n": "Piment"
   },
   {
    "e": "🍝",
    "n": "Pâtes"
   },
   {
    "e": "🍕",
    "n": "Pizza"
   },
   {
    "e": "🔥",
    "n": "Four"
   },
   {
    "e": "🏆",
    "n": "Trophée"
   }
  ],
  "hue": 19,
  "decor": "🍅",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/14.jpg",
   "w": 466,
   "h": 1248,
   "cols": 4,
   "rows": 3,
   "window": {
    "x": 47,
    "y": 565,
    "w": 383,
    "h": 390
   },
   "spin": {
    "x": 202,
    "y": 1075,
    "r": 80
   },
   "fields": [],
   "symbols": [
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/14_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "sept",
     "name": "Sept",
     "img": "assets/sym/14_sept.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "griffon",
     "name": "Griffon",
     "img": "assets/sym/14_griffon.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "pates",
     "name": "Pates",
     "img": "assets/sym/14_pates.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "dix",
     "name": "10",
     "img": "assets/sym/14_dix.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lys",
     "name": "Fleur de lys",
     "img": "assets/sym/14_lys.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coeur",
     "name": "Coeur",
     "img": "assets/sym/14_coeur.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "valet",
     "name": "J",
     "img": "assets/sym/14_valet.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "dame",
     "name": "Q",
     "img": "assets/sym/14_dame.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "roi",
     "name": "K",
     "img": "assets/sym/14_roi.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "as",
     "name": "A",
     "img": "assets/sym/14_as.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 7.58
  }
 },
 {
  "id": "sushi",
  "number": 15,
  "name": "SUSHI MASTER",
  "unlocked": true,
  "colors": {
   "primary": "#a45035",
   "secondary": "#c0985c",
   "accent": "#ab646c"
  },
  "cover": "assets/covers/15.jpg",
  "cabinet": "assets/cabinets/15.jpg",
  "symbols": [
   {
    "e": "🍙",
    "n": "Onigiri"
   },
   {
    "e": "🍤",
    "n": "Tempura"
   },
   {
    "e": "🥢",
    "n": "Baguettes"
   },
   {
    "e": "🍵",
    "n": "Thé"
   },
   {
    "e": "🍣",
    "n": "Sushi"
   },
   {
    "e": "🍱",
    "n": "Bento"
   },
   {
    "e": "🌸",
    "n": "Fleur"
   },
   {
    "e": "🎏",
    "n": "Carpe"
   }
  ],
  "hue": 14,
  "decor": "🌸",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/15.jpg",
   "w": 479,
   "h": 1248,
   "cols": 3,
   "rows": 6,
   "window": {
    "x": 67,
    "y": 205,
    "w": 345,
    "h": 650
   },
   "spin": {
    "x": 177,
    "y": 1065,
    "r": 72
   },
   "fields": [
    {
     "key": "balance",
     "x": 0,
     "y": 88,
     "w": 62,
     "h": 20,
     "bg": "#2b0c06",
     "color": "#fbe2b7"
    },
    {
     "key": "bet",
     "x": 335,
     "y": 88,
     "w": 74,
     "h": 20,
     "bg": "#2a0b04",
     "color": "#f8deaf"
    }
   ],
   "symbols": [
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/15_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "scatter",
     "name": "Fleur",
     "img": "assets/sym/15_scatter.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "saumon",
     "name": "Saumon",
     "img": "assets/sym/15_saumon.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "nigiri",
     "name": "Nigiri",
     "img": "assets/sym/15_nigiri.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "thon",
     "name": "Maki thon",
     "img": "assets/sym/15_thon.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "poisson",
     "name": "Poisson blanc",
     "img": "assets/sym/15_poisson.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "maki",
     "name": "Maki",
     "img": "assets/sym/15_maki.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "thon2",
     "name": "Thon",
     "img": "assets/sym/15_thon2.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "soupe",
     "name": "Soupe",
     "img": "assets/sym/15_soupe.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "crevette",
     "name": "Crevette",
     "img": "assets/sym/15_crevette.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wasabi",
     "name": "Wasabi",
     "img": "assets/sym/15_wasabi.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sakura",
     "name": "Sakura",
     "img": "assets/sym/15_sakura.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 6.61
  }
 },
 {
  "id": "safari",
  "number": 16,
  "name": "AFRICAN SAFARI",
  "unlocked": true,
  "colors": {
   "primary": "#8f5b39",
   "secondary": "#ae803c",
   "accent": "#2c3a54"
  },
  "cover": "assets/covers/16.jpg",
  "cabinet": "assets/cabinets/16.jpg",
  "symbols": [
   {
    "e": "🦓",
    "n": "Zèbre"
   },
   {
    "e": "🦒",
    "n": "Girafe"
   },
   {
    "e": "🦏",
    "n": "Rhino"
   },
   {
    "e": "🐆",
    "n": "Léopard"
   },
   {
    "e": "🐘",
    "n": "Éléphant"
   },
   {
    "e": "🦁",
    "n": "Lion"
   },
   {
    "e": "🌅",
    "n": "Soleil couchant"
   },
   {
    "e": "📷",
    "n": "Photo"
   }
  ],
  "hue": 23,
  "decor": "🍃",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/16.jpg",
   "w": 494,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 68,
    "y": 250,
    "w": 388,
    "h": 685
   },
   "spin": {
    "x": 253,
    "y": 1015,
    "r": 75
   },
   "fields": [
    {
     "key": "bet",
     "x": 88,
     "y": 998,
     "w": 50,
     "h": 22,
     "bg": "#150e04",
     "color": "#edcf93"
    },
    {
     "key": "win",
     "x": 378,
     "y": 998,
     "w": 60,
     "h": 22,
     "bg": "#130b04",
     "color": "#e9c98e"
    }
   ],
   "symbols": [
    {
     "id": "lion",
     "name": "Lion",
     "img": "assets/sym/16_lion.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "zebre",
     "name": "Zebre",
     "img": "assets/sym/16_zebre.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "rhino",
     "name": "Rhinoceros",
     "img": "assets/sym/16_rhino.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "leopard",
     "name": "Leopard",
     "img": "assets/sym/16_leopard.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/16_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "elephant",
     "name": "Elephant",
     "img": "assets/sym/16_elephant.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "girafe",
     "name": "Girafe",
     "img": "assets/sym/16_girafe.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coucher",
     "name": "Coucher de soleil",
     "img": "assets/sym/16_coucher.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "savane",
     "name": "Savane",
     "img": "assets/sym/16_savane.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "jumelles",
     "name": "Jumelles",
     "img": "assets/sym/16_jumelles.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "bottes",
     "name": "Bottes",
     "img": "assets/sym/16_bottes.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 5.45
  }
 },
 {
  "id": "arctique",
  "number": 17,
  "name": "ARCTIC FROST",
  "unlocked": true,
  "colors": {
   "primary": "#3c5b84",
   "secondary": "#5085a6",
   "accent": "#58b4a6"
  },
  "cover": "assets/covers/17.jpg",
  "cabinet": "assets/cabinets/17.jpg",
  "symbols": [
   {
    "e": "🐟",
    "n": "Poisson"
   },
   {
    "e": "🦊",
    "n": "Renard"
   },
   {
    "e": "🐋",
    "n": "Baleine"
   },
   {
    "e": "🐧",
    "n": "Pingouin"
   },
   {
    "e": "🐻",
    "n": "Ours"
   },
   {
    "e": "⛄",
    "n": "Bonhomme"
   },
   {
    "e": "❄️",
    "n": "Flocon"
   },
   {
    "e": "🧊",
    "n": "Glaçon"
   }
  ],
  "hue": 214,
  "decor": "❄️",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/17.jpg",
   "w": 512,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 118,
    "y": 370,
    "w": 310,
    "h": 578
   },
   "spin": {
    "x": 278,
    "y": 1005,
    "r": 75
   },
   "fields": [
    {
     "key": "win",
     "x": 142,
     "y": 1012,
     "w": 56,
     "h": 22,
     "bg": "#061a2f",
     "color": "#f2eac0"
    },
    {
     "key": "balance",
     "x": 408,
     "y": 228,
     "w": 76,
     "h": 18,
     "bg": "#0b2134",
     "color": "#edeccf"
    },
    {
     "key": "bet",
     "x": 408,
     "y": 278,
     "w": 76,
     "h": 18,
     "bg": "#0d2239",
     "color": "#edefd1"
    }
   ],
   "symbols": [
    {
     "id": "ours",
     "name": "Ours polaire",
     "img": "assets/sym/17_ours.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "flocon",
     "name": "Flocon",
     "img": "assets/sym/17_flocon.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cristal",
     "name": "Cristal",
     "img": "assets/sym/17_cristal.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/17_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "pingouin",
     "name": "Pingouin",
     "img": "assets/sym/17_pingouin.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "morse",
     "name": "Morse",
     "img": "assets/sym/17_morse.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "montagne",
     "name": "Montagne",
     "img": "assets/sym/17_montagne.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "montagne2",
     "name": "Glacier",
     "img": "assets/sym/17_montagne2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "aurore",
     "name": "Aurore",
     "img": "assets/sym/17_aurore.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "sept",
     "name": "Sept",
     "img": "assets/sym/17_sept.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "phoque",
     "name": "Phoque",
     "img": "assets/sym/17_phoque.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 4.42
  }
 },
 {
  "id": "vampire",
  "number": 18,
  "name": "CRIMSON NIGHT",
  "unlocked": true,
  "colors": {
   "primary": "#621c21",
   "secondary": "#803732",
   "accent": "#292f3f"
  },
  "cover": "assets/covers/18.jpg",
  "cabinet": "assets/cabinets/18.jpg",
  "symbols": [
   {
    "e": "🦇",
    "n": "Chauve-souris"
   },
   {
    "e": "🕯️",
    "n": "Bougie"
   },
   {
    "e": "🌹",
    "n": "Rose"
   },
   {
    "e": "🍷",
    "n": "Calice"
   },
   {
    "e": "🏰",
    "n": "Château"
   },
   {
    "e": "🧛",
    "n": "Vampire"
   },
   {
    "e": "🌕",
    "n": "Lune"
   },
   {
    "e": "⚰️",
    "n": "Cercueil"
   }
  ],
  "hue": 355,
  "decor": "🦇",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/18.jpg",
   "w": 509,
   "h": 1248,
   "cols": 4,
   "rows": 4,
   "window": {
    "x": 51,
    "y": 335,
    "w": 420,
    "h": 625
   },
   "spin": {
    "x": 258,
    "y": 1065,
    "r": 75
   },
   "fields": [
    {
     "key": "win",
     "x": 81,
     "y": 1020,
     "w": 70,
     "h": 22,
     "bg": "#1e0202",
     "color": "#fbcfb2"
    }
   ],
   "symbols": [
    {
     "id": "vamp",
     "name": "Vampire",
     "img": "assets/sym/18_vamp.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "rose",
     "name": "Rose",
     "img": "assets/sym/18_rose.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lune",
     "name": "Lune de sang",
     "img": "assets/sym/18_lune.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "chauve",
     "name": "Chauves-souris",
     "img": "assets/sym/18_chauve.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "verre",
     "name": "Verre",
     "img": "assets/sym/18_verre.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "chateau",
     "name": "Chateau",
     "img": "assets/sym/18_chateau.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "corbeau",
     "name": "Corbeau",
     "img": "assets/sym/18_corbeau.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/18_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "croix",
     "name": "Croix",
     "img": "assets/sym/18_croix.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 2
  }
 },
 {
  "id": "robots",
  "number": 19,
  "name": "CYBER STRIKE",
  "unlocked": true,
  "colors": {
   "primary": "#27738d",
   "secondary": "#682572",
   "accent": "#253867"
  },
  "cover": "assets/covers/19.jpg",
  "cabinet": "assets/cabinets/19.jpg",
  "symbols": [
   {
    "e": "🔋",
    "n": "Pile"
   },
   {
    "e": "🔌",
    "n": "Prise"
   },
   {
    "e": "💾",
    "n": "Disquette"
   },
   {
    "e": "📡",
    "n": "Antenne"
   },
   {
    "e": "🤖",
    "n": "Robot"
   },
   {
    "e": "🛸",
    "n": "Soucoupe"
   },
   {
    "e": "⚡",
    "n": "Énergie"
   },
   {
    "e": "🧬",
    "n": "ADN"
   }
  ],
  "hue": 195,
  "decor": "✨",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/19.jpg",
   "w": 444,
   "h": 1248,
   "cols": 5,
   "rows": 3,
   "window": {
    "x": 8,
    "y": 515,
    "w": 408,
    "h": 347
   },
   "spin": {
    "x": 217,
    "y": 1025,
    "r": 82
   },
   "fields": [
    {
     "key": "balance",
     "x": 46,
     "y": 904,
     "w": 108,
     "h": 22,
     "bg": "#020a0d",
     "color": "#94e3e8"
    },
    {
     "key": "bet",
     "x": 178,
     "y": 904,
     "w": 108,
     "h": 22,
     "bg": "#010a10",
     "color": "#93e5e9"
    },
    {
     "key": "win",
     "x": 324,
     "y": 904,
     "w": 50,
     "h": 22,
     "bg": "#020308",
     "color": "#79cad1"
    }
   ],
   "symbols": [
    {
     "id": "casque",
     "name": "Casque",
     "img": "assets/sym/19_casque.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sept",
     "name": "Sept rose",
     "img": "assets/sym/19_sept.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "sept2",
     "name": "Sept cyan",
     "img": "assets/sym/19_sept2.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "villeb",
     "name": "Ville bleue",
     "img": "assets/sym/19_villeb.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "villep",
     "name": "Ville rose",
     "img": "assets/sym/19_villep.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "triangle",
     "name": "Triangle rose",
     "img": "assets/sym/19_triangle.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "casquep",
     "name": "Casque rose",
     "img": "assets/sym/19_casquep.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "trianglec",
     "name": "Triangle cyan",
     "img": "assets/sym/19_trianglec.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 1.75
  }
 },
 {
  "id": "cirque",
  "number": 20,
  "name": "GRAND CIRCUS",
  "unlocked": true,
  "colors": {
   "primary": "#883b23",
   "secondary": "#be8939",
   "accent": "#5e161a"
  },
  "cover": "assets/covers/20.jpg",
  "cabinet": "assets/cabinets/20.jpg",
  "symbols": [
   {
    "e": "🎈",
    "n": "Ballon"
   },
   {
    "e": "🎪",
    "n": "Chapiteau"
   },
   {
    "e": "🤹",
    "n": "Jongleur"
   },
   {
    "e": "🎠",
    "n": "Manège"
   },
   {
    "e": "🐘",
    "n": "Éléphant"
   },
   {
    "e": "🤡",
    "n": "Clown"
   },
   {
    "e": "🎟️",
    "n": "Ticket"
   },
   {
    "e": "🎡",
    "n": "Grande roue"
   }
  ],
  "hue": 14,
  "decor": "🎈",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/20.jpg",
   "w": 516,
   "h": 1248,
   "cols": 4,
   "rows": 4,
   "window": {
    "x": 50,
    "y": 427,
    "w": 400,
    "h": 575
   },
   "spin": {
    "x": 248,
    "y": 1080,
    "r": 70
   },
   "fields": [
    {
     "key": "balance",
     "x": 8,
     "y": 1080,
     "w": 78,
     "h": 20,
     "bg": "#450303",
     "color": "#feeee7"
    },
    {
     "key": "bet",
     "x": 8,
     "y": 1126,
     "w": 55,
     "h": 20,
     "bg": "#360302",
     "color": "#fdede7"
    }
   ],
   "symbols": [
    {
     "id": "monsieur",
     "name": "Monsieur Loyal",
     "img": "assets/sym/20_monsieur.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cheval",
     "name": "Cheval acrobate",
     "img": "assets/sym/20_cheval.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "balles",
     "name": "Balles",
     "img": "assets/sym/20_balles.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "etoile",
     "name": "Etoile",
     "img": "assets/sym/20_etoile.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "tente",
     "name": "Tente",
     "img": "assets/sym/20_tente.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "chapeau",
     "name": "Chapeau",
     "img": "assets/sym/20_chapeau.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "cheval2",
     "name": "Cheval",
     "img": "assets/sym/20_cheval2.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "caleche",
     "name": "Caleche",
     "img": "assets/sym/20_caleche.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "tigre",
     "name": "Tigre blanc",
     "img": "assets/sym/20_tigre.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "massues",
     "name": "Massues",
     "img": "assets/sym/20_massues.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 2.63
  }
 },
 {
  "id": "carnaval",
  "number": 21,
  "name": "RIO CARNIVAL",
  "unlocked": true,
  "colors": {
   "primary": "#ac5d38",
   "secondary": "#c0943e",
   "accent": "#c64166"
  },
  "cover": "assets/covers/21.jpg",
  "cabinet": "assets/cabinets/21.jpg",
  "symbols": [
   {
    "e": "🥁",
    "n": "Tambour"
   },
   {
    "e": "🎺",
    "n": "Trompette"
   },
   {
    "e": "🎷",
    "n": "Saxo"
   },
   {
    "e": "🍹",
    "n": "Cocktail"
   },
   {
    "e": "🌺",
    "n": "Hibiscus"
   },
   {
    "e": "🎭",
    "n": "Masque"
   },
   {
    "e": "💃",
    "n": "Danseuse"
   },
   {
    "e": "🎉",
    "n": "Fête"
   }
  ],
  "hue": 19,
  "decor": "🎉",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/21.jpg",
   "w": 479,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 37,
    "y": 250,
    "w": 405,
    "h": 655
   },
   "spin": {
    "x": 385,
    "y": 1050,
    "r": 75
   },
   "fields": [
    {
     "key": "balance",
     "x": 51,
     "y": 945,
     "w": 98,
     "h": 20,
     "bg": "#171522",
     "color": "#f5e2a8"
    },
    {
     "key": "bet",
     "x": 335,
     "y": 945,
     "w": 92,
     "h": 20,
     "bg": "#341935",
     "color": "#f9d9a5"
    }
   ],
   "symbols": [
    {
     "id": "masque",
     "name": "Masque",
     "img": "assets/sym/21_masque.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "couronne",
     "name": "Couronne",
     "img": "assets/sym/21_couronne.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    },
    {
     "id": "cocktail",
     "name": "Cocktail",
     "img": "assets/sym/21_cocktail.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "perroquet",
     "name": "Perroquet",
     "img": "assets/sym/21_perroquet.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "hibiscus",
     "name": "Hibiscus",
     "img": "assets/sym/21_hibiscus.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "tambour",
     "name": "Tambour",
     "img": "assets/sym/21_tambour.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "danseuse",
     "name": "Danseuse",
     "img": "assets/sym/21_danseuse.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "pain",
     "name": "Pain de sucre",
     "img": "assets/sym/21_pain.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "christ",
     "name": "Christ",
     "img": "assets/sym/21_christ.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "baie",
     "name": "Baie",
     "img": "assets/sym/21_baie.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    }
   ],
   "payScale": 4.03
  }
 },
 {
  "id": "hawai",
  "number": 22,
  "name": "ALOHA PARADISE",
  "unlocked": true,
  "colors": {
   "primary": "#9e5836",
   "secondary": "#cd9f46",
   "accent": "#c44661"
  },
  "cover": "assets/covers/22.jpg",
  "cabinet": "assets/cabinets/22.jpg",
  "symbols": [
   {
    "e": "🌺",
    "n": "Hibiscus"
   },
   {
    "e": "🍍",
    "n": "Ananas"
   },
   {
    "e": "🥥",
    "n": "Noix de coco"
   },
   {
    "e": "🏄",
    "n": "Surfeur"
   },
   {
    "e": "🌴",
    "n": "Palmier"
   },
   {
    "e": "🌋",
    "n": "Volcan"
   },
   {
    "e": "☀️",
    "n": "Soleil"
   },
   {
    "e": "🍹",
    "n": "Cocktail"
   }
  ],
  "hue": 19,
  "decor": "🌺",
  "fall": true,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/22.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 112,
    "y": 378,
    "w": 310,
    "h": 470
   },
   "spin": {
    "x": 258,
    "y": 925,
    "r": 75
   },
   "fields": [
    {
     "key": "balance",
     "x": 255,
     "y": 297,
     "w": 88,
     "h": 20,
     "bg": "#421604",
     "color": "#fee690"
    },
    {
     "key": "bet",
     "x": 360,
     "y": 297,
     "w": 72,
     "h": 20,
     "bg": "#371003",
     "color": "#fedf8d"
    }
   ],
   "symbols": [
    {
     "id": "tiki",
     "name": "Tiki",
     "img": "assets/sym/22_tiki.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "hibiscus",
     "name": "Hibiscus",
     "img": "assets/sym/22_hibiscus.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coco",
     "name": "Noix de coco",
     "img": "assets/sym/22_coco.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "hibiscus2",
     "name": "Hibiscus rose",
     "img": "assets/sym/22_hibiscus2.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "frangipanier",
     "name": "Frangipanier",
     "img": "assets/sym/22_frangipanier.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "ananas",
     "name": "Ananas",
     "img": "assets/sym/22_ananas.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "perroquet",
     "name": "Perroquet",
     "img": "assets/sym/22_perroquet.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "surf",
     "name": "Surf",
     "img": "assets/sym/22_surf.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "palmier",
     "name": "Palmier",
     "img": "assets/sym/22_palmier.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/22_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    }
   ],
   "payScale": 2.37
  }
 },
 {
  "id": "chevaliers",
  "number": 23,
  "name": "DRAGON KNIGHTS",
  "unlocked": true,
  "colors": {
   "primary": "#864025",
   "secondary": "#a0783b",
   "accent": "#603438"
  },
  "cover": "assets/covers/23.jpg",
  "cabinet": "assets/cabinets/23.jpg",
  "symbols": [
   {
    "e": "🛡️",
    "n": "Bouclier"
   },
   {
    "e": "⚔️",
    "n": "Épées"
   },
   {
    "e": "🏹",
    "n": "Arc"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "🏰",
    "n": "Château"
   },
   {
    "e": "🐉",
    "n": "Dragon"
   },
   {
    "e": "🧙",
    "n": "Mage"
   },
   {
    "e": "💎",
    "n": "Gemme"
   }
  ],
  "hue": 16,
  "decor": "✨",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/23.jpg",
   "w": 503,
   "h": 1248,
   "cols": 3,
   "rows": 4,
   "window": {
    "x": 135,
    "y": 348,
    "w": 302,
    "h": 475
   },
   "spin": {
    "x": 256,
    "y": 1085,
    "r": 80
   },
   "fields": [
    {
     "key": "balance",
     "x": 82,
     "y": 260,
     "w": 75,
     "h": 18,
     "bg": "#0e0f0c",
     "color": "#f3dfb5"
    }
   ],
   "symbols": [
    {
     "id": "casquer",
     "name": "Casque rouge",
     "img": "assets/sym/23_casquer.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "dragon",
     "name": "Dragon",
     "img": "assets/sym/23_dragon.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "chateau",
     "name": "Chateau",
     "img": "assets/sym/23_chateau.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "epee",
     "name": "Epee",
     "img": "assets/sym/23_epee.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "couronne",
     "name": "Couronne",
     "img": "assets/sym/23_couronne.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "banniere",
     "name": "Banniere",
     "img": "assets/sym/23_banniere.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "casquep",
     "name": "Casque violet",
     "img": "assets/sym/23_casquep.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "bouclier",
     "name": "Bouclier dragon",
     "img": "assets/sym/23_bouclier.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "coupe",
     "name": "Coupe",
     "img": "assets/sym/23_coupe.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "casqueb",
     "name": "Casque bleu",
     "img": "assets/sym/23_casqueb.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/23_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    }
   ],
   "payScale": 6.55
  }
 },
 {
  "id": "jardin",
  "number": 24,
  "name": "ENCHANTED GARDEN",
  "unlocked": true,
  "colors": {
   "primary": "#bd9451",
   "secondary": "#a57054",
   "accent": "#b06a7d"
  },
  "cover": "assets/covers/24.jpg",
  "cabinet": "assets/cabinets/24.jpg",
  "symbols": [
   {
    "e": "🌷",
    "n": "Tulipe"
   },
   {
    "e": "🌻",
    "n": "Tournesol"
   },
   {
    "e": "🌹",
    "n": "Rose"
   },
   {
    "e": "🍄",
    "n": "Champignon"
   },
   {
    "e": "🐝",
    "n": "Abeille"
   },
   {
    "e": "🦋",
    "n": "Papillon"
   },
   {
    "e": "🌈",
    "n": "Arc-en-ciel"
   },
   {
    "e": "🍯",
    "n": "Miel"
   }
  ],
  "hue": 37,
  "decor": "🦋",
  "fall": false,
  "seven": false,
  "tag": "",
  "cab": {
   "img": "assets/cab/24.jpg",
   "w": 516,
   "h": 1248,
   "cols": 3,
   "rows": 5,
   "window": {
    "x": 65,
    "y": 222,
    "w": 386,
    "h": 760
   },
   "spin": {
    "x": 178,
    "y": 1075,
    "r": 75
   },
   "fields": [
    {
     "key": "balance",
     "x": 48,
     "y": 120,
     "w": 95,
     "h": 22,
     "bg": "#492605",
     "color": "#feedab"
    }
   ],
   "symbols": [
    {
     "id": "fee",
     "name": "Fee",
     "img": "assets/sym/24_fee.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "papillon",
     "name": "Papillon",
     "img": "assets/sym/24_papillon.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "champi",
     "name": "Champignon",
     "img": "assets/sym/24_champi.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "champip",
     "name": "Champignon rose",
     "img": "assets/sym/24_champip.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "fleurj",
     "name": "Fleur doree",
     "img": "assets/sym/24_fleurj.jpg",
     "tier": 3,
     "wild": false,
     "scatter": false
    },
    {
     "id": "papillonb",
     "name": "Papillon bleu",
     "img": "assets/sym/24_papillonb.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "champiv",
     "name": "Champignon violet",
     "img": "assets/sym/24_champiv.jpg",
     "tier": 0,
     "wild": false,
     "scatter": true
    },
    {
     "id": "maison",
     "name": "Maison",
     "img": "assets/sym/24_maison.jpg",
     "tier": 2,
     "wild": false,
     "scatter": false
    },
    {
     "id": "lanterne",
     "name": "Lanterne",
     "img": "assets/sym/24_lanterne.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "champiv2",
     "name": "Champignon lierre",
     "img": "assets/sym/24_champiv2.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "papillonp",
     "name": "Papillon violet",
     "img": "assets/sym/24_papillonp.jpg",
     "tier": 1,
     "wild": false,
     "scatter": false
    },
    {
     "id": "fleurr",
     "name": "Fleur rose",
     "img": "assets/sym/24_fleurr.jpg",
     "tier": 0,
     "wild": false,
     "scatter": false
    },
    {
     "id": "wild",
     "name": "WILD",
     "img": "assets/sym/24_wild.jpg",
     "tier": 0,
     "wild": true,
     "scatter": false
    }
   ],
   "payScale": 8.18
  }
 },
 {
  "id": "aztec-treasure",
  "number": 25,
  "name": "AZTEC TREASURE",
  "unlocked": false,
  "colors": {
   "primary": "#9a773c",
   "secondary": "#8b5d3c",
   "accent": "#43763a"
  },
  "cover": "assets/covers/25.jpg",
  "cabinet": "assets/cabinets/25.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 37,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "atlantis-rising",
  "number": 26,
  "name": "ATLANTIS RISING",
  "unlocked": false,
  "colors": {
   "primary": "#2d7da4",
   "secondary": "#967f45",
   "accent": "#4b8077"
  },
  "cover": "assets/covers/26.jpg",
  "cabinet": "assets/cabinets/26.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 199,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "samurai-spirit",
  "number": 27,
  "name": "SAMURAI SPIRIT",
  "unlocked": false,
  "colors": {
   "primary": "#954534",
   "secondary": "#9b7842",
   "accent": "#874249"
  },
  "cover": "assets/covers/27.jpg",
  "cabinet": "assets/cabinets/27.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 10,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "inca-sun",
  "number": 28,
  "name": "INCA SUN",
  "unlocked": false,
  "colors": {
   "primary": "#997737",
   "secondary": "#965230",
   "accent": "#28886d"
  },
  "cover": "assets/covers/28.jpg",
  "cabinet": "assets/cabinets/28.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "fiesta-loca",
  "number": 29,
  "name": "FIESTA LOCA",
  "unlocked": false,
  "colors": {
   "primary": "#9e4b28",
   "secondary": "#b5395c",
   "accent": "#cd963d"
  },
  "cover": "assets/covers/29.jpg",
  "cabinet": "assets/cabinets/29.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 17,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "dolce-vita",
  "number": 30,
  "name": "DOLCE VITA",
  "unlocked": false,
  "colors": {
   "primary": "#c39946",
   "secondary": "#904227",
   "accent": "#4b99c2"
  },
  "cover": "assets/covers/30.jpg",
  "cabinet": "assets/cabinets/30.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "paris-nights",
  "number": 31,
  "name": "PARIS NIGHTS",
  "unlocked": false,
  "colors": {
   "primary": "#b1905d",
   "secondary": "#7c5440",
   "accent": "#a55365"
  },
  "cover": "assets/covers/31.jpg",
  "cabinet": "assets/cabinets/31.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 36,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "royal-london",
  "number": 32,
  "name": "ROYAL LONDON",
  "unlocked": false,
  "colors": {
   "primary": "#9b783e",
   "secondary": "#984f39",
   "accent": "#1a2e54"
  },
  "cover": "assets/covers/32.jpg",
  "cabinet": "assets/cabinets/32.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 37,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "new-york-lights",
  "number": 33,
  "name": "NEW YORK LIGHTS",
  "unlocked": false,
  "colors": {
   "primary": "#a47e38",
   "secondary": "#7b422c",
   "accent": "#90344b"
  },
  "cover": "assets/covers/33.jpg",
  "cabinet": "assets/cabinets/33.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "neon-tokyo",
  "number": 34,
  "name": "NEON TOKYO",
  "unlocked": false,
  "colors": {
   "primary": "#9d3379",
   "secondary": "#253e72",
   "accent": "#2d82a5"
  },
  "cover": "assets/covers/34.jpg",
  "cabinet": "assets/cabinets/34.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 320,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "roman-empire",
  "number": 35,
  "name": "ROMAN EMPIRE",
  "unlocked": false,
  "colors": {
   "primary": "#874e32",
   "secondary": "#a57e45",
   "accent": "#601c20"
  },
  "cover": "assets/covers/35.jpg",
  "cabinet": "assets/cabinets/35.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 19,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "zeus-thunder",
  "number": 36,
  "name": "ZEUS THUNDER",
  "unlocked": false,
  "colors": {
   "primary": "#937a47",
   "secondary": "#345075",
   "accent": "#357397"
  },
  "cover": "assets/covers/36.jpg",
  "cabinet": "assets/cabinets/36.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 40,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "dino-rampage",
  "number": 37,
  "name": "DINO RAMPAGE",
  "unlocked": false,
  "colors": {
   "primary": "#824828",
   "secondary": "#a67a41",
   "accent": "#3f471d"
  },
  "cover": "assets/covers/37.jpg",
  "cabinet": "assets/cabinets/37.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 21,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "glacier-gold",
  "number": 38,
  "name": "GLACIER GOLD",
  "unlocked": false,
  "colors": {
   "primary": "#3a5a81",
   "secondary": "#447092",
   "accent": "#ab8b46"
  },
  "cover": "assets/covers/38.jpg",
  "cabinet": "assets/cabinets/38.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 212,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "vegas-dreams",
  "number": 39,
  "name": "VEGAS DREAMS",
  "unlocked": false,
  "colors": {
   "primary": "#96492b",
   "secondary": "#bd8c43",
   "accent": "#15276b"
  },
  "cover": "assets/covers/39.jpg",
  "cabinet": "assets/cabinets/39.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 16,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "royal-poker",
  "number": 40,
  "name": "ROYAL POKER",
  "unlocked": false,
  "colors": {
   "primary": "#7a6132",
   "secondary": "#863c25",
   "accent": "#546426"
  },
  "cover": "assets/covers/40.jpg",
  "cabinet": "assets/cabinets/40.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "crazy-roulette",
  "number": 41,
  "name": "CRAZY ROULETTE",
  "unlocked": false,
  "colors": {
   "primary": "#773e1f",
   "secondary": "#ae8240",
   "accent": "#4f2931"
  },
  "cover": "assets/covers/41.jpg",
  "cabinet": "assets/cabinets/41.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 21,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "diamond-mine",
  "number": 42,
  "name": "DIAMOND MINE",
  "unlocked": false,
  "colors": {
   "primary": "#397dad",
   "secondary": "#a47e30",
   "accent": "#1e4878"
  },
  "cover": "assets/covers/42.jpg",
  "cabinet": "assets/cabinets/42.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 204,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "pure-gold",
  "number": 43,
  "name": "PURE GOLD",
  "unlocked": false,
  "colors": {
   "primary": "#aa7d2f",
   "secondary": "#5c3316",
   "accent": "#3b0508"
  },
  "cover": "assets/covers/43.jpg",
  "cabinet": "assets/cabinets/43.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "hidden-treasure",
  "number": 44,
  "name": "HIDDEN TREASURE",
  "unlocked": false,
  "colors": {
   "primary": "#7c5237",
   "secondary": "#ae8750",
   "accent": "#8f2d3a"
  },
  "cover": "assets/covers/44.jpg",
  "cabinet": "assets/cabinets/44.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 23,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "mystery-island",
  "number": 45,
  "name": "MYSTERY ISLAND",
  "unlocked": false,
  "colors": {
   "primary": "#987741",
   "secondary": "#815236",
   "accent": "#657f2f"
  },
  "cover": "assets/covers/45.jpg",
  "cabinet": "assets/cabinets/45.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 37,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "volcano-fury",
  "number": 46,
  "name": "VOLCANO FURY",
  "unlocked": false,
  "colors": {
   "primary": "#973318",
   "secondary": "#bc832a",
   "accent": "#56191d"
  },
  "cover": "assets/covers/46.jpg",
  "cabinet": "assets/cabinets/46.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 12,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "storm-rider",
  "number": 47,
  "name": "STORM RIDER",
  "unlocked": false,
  "colors": {
   "primary": "#2f4d75",
   "secondary": "#4b8dbc",
   "accent": "#a58845"
  },
  "cover": "assets/covers/47.jpg",
  "cabinet": "assets/cabinets/47.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 214,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "rainbow-riches",
  "number": 48,
  "name": "RAINBOW RICHES",
  "unlocked": false,
  "colors": {
   "primary": "#b5983d",
   "secondary": "#718825",
   "accent": "#346418"
  },
  "cover": "assets/covers/48.jpg",
  "cabinet": "assets/cabinets/48.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 45,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "midnight-circus",
  "number": 49,
  "name": "MIDNIGHT CIRCUS",
  "unlocked": false,
  "colors": {
   "primary": "#916f3c",
   "secondary": "#633f2b",
   "accent": "#324677"
  },
  "cover": "assets/covers/49.jpg",
  "cabinet": "assets/cabinets/49.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 36,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "farm-frenzy",
  "number": 50,
  "name": "FARM FRENZY",
  "unlocked": false,
  "colors": {
   "primary": "#bc9235",
   "secondary": "#8a3f1d",
   "accent": "#46aaee"
  },
  "cover": "assets/covers/50.jpg",
  "cabinet": "assets/cabinets/50.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 41,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "lucky-piggy",
  "number": 51,
  "name": "LUCKY PIGGY",
  "unlocked": false,
  "colors": {
   "primary": "#be395b",
   "secondary": "#cf6948",
   "accent": "#e5b03b"
  },
  "cover": "assets/covers/51.jpg",
  "cabinet": "assets/cabinets/51.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 344,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "golden-hens",
  "number": 52,
  "name": "GOLDEN HENS",
  "unlocked": false,
  "colors": {
   "primary": "#b8872f",
   "secondary": "#8a4724",
   "accent": "#57a9e6"
  },
  "cover": "assets/covers/52.jpg",
  "cabinet": "assets/cabinets/52.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "magic-rabbit",
  "number": 53,
  "name": "MAGIC RABBIT",
  "unlocked": false,
  "colors": {
   "primary": "#c5973e",
   "secondary": "#7f4f38",
   "accent": "#471a5a"
  },
  "cover": "assets/covers/53.jpg",
  "cabinet": "assets/cabinets/53.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "lucky-cats",
  "number": 54,
  "name": "LUCKY CATS",
  "unlocked": false,
  "colors": {
   "primary": "#a63d1f",
   "secondary": "#d99e37",
   "accent": "#731e23"
  },
  "cover": "assets/covers/54.jpg",
  "cabinet": "assets/cabinets/54.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 13,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "loyal-hounds",
  "number": 55,
  "name": "LOYAL HOUNDS",
  "unlocked": false,
  "colors": {
   "primary": "#8a4323",
   "secondary": "#cc9744",
   "accent": "#580c0e"
  },
  "cover": "assets/covers/55.jpg",
  "cabinet": "assets/cabinets/55.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 18,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "golden-bees",
  "number": 56,
  "name": "GOLDEN BEES",
  "unlocked": false,
  "colors": {
   "primary": "#c99538",
   "secondary": "#95542a",
   "accent": "#de7e8a"
  },
  "cover": "assets/covers/56.jpg",
  "cabinet": "assets/cabinets/56.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "big-catch",
  "number": 57,
  "name": "BIG CATCH",
  "unlocked": false,
  "colors": {
   "primary": "#3876a1",
   "secondary": "#a6883d",
   "accent": "#3b6394"
  },
  "cover": "assets/covers/57.jpg",
  "cabinet": "assets/cabinets/57.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 204,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "chef-s-table",
  "number": 58,
  "name": "CHEF'S TABLE",
  "unlocked": false,
  "colors": {
   "primary": "#95713c",
   "secondary": "#79492b",
   "accent": "#696e2f"
  },
  "cover": "assets/covers/58.jpg",
  "cabinet": "assets/cabinets/58.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 35,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "sweet-bakery",
  "number": 59,
  "name": "SWEET BAKERY",
  "unlocked": false,
  "colors": {
   "primary": "#c36e44",
   "secondary": "#d6ae70",
   "accent": "#7aa9cf"
  },
  "cover": "assets/covers/59.jpg",
  "cabinet": "assets/cabinets/59.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 19,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "summer-scoops",
  "number": 60,
  "name": "SUMMER SCOOPS",
  "unlocked": false,
  "colors": {
   "primary": "#54aee2",
   "secondary": "#e5b55e",
   "accent": "#e76f90"
  },
  "cover": "assets/covers/60.jpg",
  "cabinet": "assets/cabinets/60.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 201,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "coffee-house",
  "number": 61,
  "name": "COFFEE HOUSE",
  "unlocked": false,
  "colors": {
   "primary": "#754225",
   "secondary": "#ce9e61",
   "accent": "#6b474d"
  },
  "cover": "assets/covers/61.jpg",
  "cabinet": "assets/cabinets/61.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 21,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "cheese-paradise",
  "number": 62,
  "name": "CHEESE PARADISE",
  "unlocked": false,
  "colors": {
   "primary": "#af8439",
   "secondary": "#7d4627",
   "accent": "#5d9bcb"
  },
  "cover": "assets/covers/62.jpg",
  "cabinet": "assets/cabinets/62.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "grand-harvest",
  "number": 63,
  "name": "GRAND HARVEST",
  "unlocked": false,
  "colors": {
   "primary": "#964a24",
   "secondary": "#cd9847",
   "accent": "#89282f"
  },
  "cover": "assets/covers/63.jpg",
  "cabinet": "assets/cabinets/63.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 20,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "bbq-legends",
  "number": 64,
  "name": "BBQ LEGENDS",
  "unlocked": false,
  "colors": {
   "primary": "#853a1f",
   "secondary": "#b78a44",
   "accent": "#55272b"
  },
  "cover": "assets/covers/64.jpg",
  "cabinet": "assets/cabinets/64.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 15,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "burger-blast",
  "number": 65,
  "name": "BURGER BLAST",
  "unlocked": false,
  "colors": {
   "primary": "#b0452f",
   "secondary": "#d2a046",
   "accent": "#913944"
  },
  "cover": "assets/covers/65.jpg",
  "cabinet": "assets/cabinets/65.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 10,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "tropical-fruits",
  "number": 66,
  "name": "TROPICAL FRUITS",
  "unlocked": false,
  "colors": {
   "primary": "#cea644",
   "secondary": "#c24c27",
   "accent": "#3696d1"
  },
  "cover": "assets/covers/66.jpg",
  "cabinet": "assets/cabinets/66.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 42,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "super-striker",
  "number": 67,
  "name": "SUPER STRIKER",
  "unlocked": false,
  "colors": {
   "primary": "#a57a2b",
   "secondary": "#90441b",
   "accent": "#2c3d54"
  },
  "cover": "assets/covers/67.jpg",
  "cabinet": "assets/cabinets/67.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "slam-dunk",
  "number": 68,
  "name": "SLAM DUNK",
  "unlocked": false,
  "colors": {
   "primary": "#924518",
   "secondary": "#c6882c",
   "accent": "#401d20"
  },
  "cover": "assets/covers/68.jpg",
  "cabinet": "assets/cabinets/68.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 22,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "tour-champion",
  "number": 69,
  "name": "TOUR CHAMPION",
  "unlocked": false,
  "colors": {
   "primary": "#997b33",
   "secondary": "#84634a",
   "accent": "#415f77"
  },
  "cover": "assets/covers/69.jpg",
  "cabinet": "assets/cabinets/69.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 42,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "grand-prix",
  "number": 70,
  "name": "GRAND PRIX",
  "unlocked": false,
  "colors": {
   "primary": "#882c25",
   "secondary": "#702225",
   "accent": "#8d6e43"
  },
  "cover": "assets/covers/70.jpg",
  "cabinet": "assets/cabinets/70.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 4,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "desert-rally",
  "number": 71,
  "name": "DESERT RALLY",
  "unlocked": false,
  "colors": {
   "primary": "#7b5332",
   "secondary": "#ab8245",
   "accent": "#3e2c30"
  },
  "cover": "assets/covers/71.jpg",
  "cabinet": "assets/cabinets/71.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 27,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "moto-mayhem",
  "number": 72,
  "name": "MOTO MAYHEM",
  "unlocked": false,
  "colors": {
   "primary": "#994520",
   "secondary": "#d28d2f",
   "accent": "#4d282b"
  },
  "cover": "assets/covers/72.jpg",
  "cabinet": "assets/cabinets/72.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 18,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "sky-pilot",
  "number": 73,
  "name": "SKY PILOT",
  "unlocked": false,
  "colors": {
   "primary": "#a88447",
   "secondary": "#497496",
   "accent": "#784f32"
  },
  "cover": "assets/covers/73.jpg",
  "cabinet": "assets/cabinets/73.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 37,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "gold-express",
  "number": 74,
  "name": "GOLD EXPRESS",
  "unlocked": false,
  "colors": {
   "primary": "#774629",
   "secondary": "#ab8143",
   "accent": "#32384c"
  },
  "cover": "assets/covers/74.jpg",
  "cabinet": "assets/cabinets/74.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 22,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "wild-camping",
  "number": 75,
  "name": "WILD CAMPING",
  "unlocked": false,
  "colors": {
   "primary": "#77431f",
   "secondary": "#a87b33",
   "accent": "#1a365f"
  },
  "cover": "assets/covers/75.jpg",
  "cabinet": "assets/cabinets/75.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 24,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "mountain-king",
  "number": 76,
  "name": "MOUNTAIN KING",
  "unlocked": false,
  "colors": {
   "primary": "#947740",
   "secondary": "#405b7b",
   "accent": "#295277"
  },
  "cover": "assets/covers/76.jpg",
  "cabinet": "assets/cabinets/76.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "alpine-rush",
  "number": 77,
  "name": "ALPINE RUSH",
  "unlocked": false,
  "colors": {
   "primary": "#426591",
   "secondary": "#4783b1",
   "accent": "#643c2c"
  },
  "cover": "assets/covers/77.jpg",
  "cabinet": "assets/cabinets/77.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 213,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "beach-party",
  "number": 78,
  "name": "BEACH PARTY",
  "unlocked": false,
  "colors": {
   "primary": "#3594c1",
   "secondary": "#d5ae4e",
   "accent": "#965e38"
  },
  "cover": "assets/covers/78.jpg",
  "cabinet": "assets/cabinets/78.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 199,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "deep-dive",
  "number": 79,
  "name": "DEEP DIVE",
  "unlocked": false,
  "colors": {
   "primary": "#0d3162",
   "secondary": "#246796",
   "accent": "#7a602e"
  },
  "cover": "assets/covers/79.jpg",
  "cabinet": "assets/cabinets/79.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 214,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "haunted-manor",
  "number": 80,
  "name": "HAUNTED MANOR",
  "unlocked": false,
  "colors": {
   "primary": "#60422c",
   "secondary": "#99753f",
   "accent": "#343a61"
  },
  "cover": "assets/covers/80.jpg",
  "cabinet": "assets/cabinets/80.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 25,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "zombie-night",
  "number": 81,
  "name": "ZOMBIE NIGHT",
  "unlocked": false,
  "colors": {
   "primary": "#78a035",
   "secondary": "#446e2a",
   "accent": "#2f3a4a"
  },
  "cover": "assets/covers/81.jpg",
  "cabinet": "assets/cabinets/81.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 82,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "siren-s-song",
  "number": 82,
  "name": "SIREN'S SONG",
  "unlocked": false,
  "colors": {
   "primary": "#3e809c",
   "secondary": "#435b7e",
   "accent": "#a26d59"
  },
  "cover": "assets/covers/82.jpg",
  "cabinet": "assets/cabinets/82.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 197,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "fairy-kingdom",
  "number": 83,
  "name": "FAIRY KINGDOM",
  "unlocked": false,
  "colors": {
   "primary": "#c66683",
   "secondary": "#c9856a",
   "accent": "#6e8eda"
  },
  "cover": "assets/covers/83.jpg",
  "cabinet": "assets/cabinets/83.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 341,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "unicorn-dreams",
  "number": 84,
  "name": "UNICORN DREAMS",
  "unlocked": false,
  "colors": {
   "primary": "#cd8768",
   "secondary": "#c86f86",
   "accent": "#e4b96b"
  },
  "cover": "assets/covers/84.jpg",
  "cabinet": "assets/cabinets/84.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 18,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "elven-forest",
  "number": 85,
  "name": "ELVEN FOREST",
  "unlocked": false,
  "colors": {
   "primary": "#517e41",
   "secondary": "#315739",
   "accent": "#3c636e"
  },
  "cover": "assets/covers/85.jpg",
  "cabinet": "assets/cabinets/85.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 104,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "genie-s-wish",
  "number": 86,
  "name": "GENIE'S WISH",
  "unlocked": false,
  "colors": {
   "primary": "#1e407c",
   "secondary": "#ab803b",
   "accent": "#855236"
  },
  "cover": "assets/covers/86.jpg",
  "cabinet": "assets/cabinets/86.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 218,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "grand-magician",
  "number": 87,
  "name": "GRAND MAGICIAN",
  "unlocked": false,
  "colors": {
   "primary": "#37509d",
   "secondary": "#a25b38",
   "accent": "#c49748"
  },
  "cover": "assets/covers/87.jpg",
  "cabinet": "assets/cabinets/87.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 225,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "storybook-tales",
  "number": 88,
  "name": "STORYBOOK TALES",
  "unlocked": false,
  "colors": {
   "primary": "#9a4b2c",
   "secondary": "#cca05b",
   "accent": "#2b406b"
  },
  "cover": "assets/covers/88.jpg",
  "cabinet": "assets/cabinets/88.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 16,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "golden-wedding",
  "number": 89,
  "name": "GOLDEN WEDDING",
  "unlocked": false,
  "colors": {
   "primary": "#b08e5c",
   "secondary": "#a16951",
   "accent": "#911519"
  },
  "cover": "assets/covers/89.jpg",
  "cabinet": "assets/cabinets/89.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 35,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "love-story",
  "number": 90,
  "name": "LOVE STORY",
  "unlocked": false,
  "colors": {
   "primary": "#d0556f",
   "secondary": "#c26f51",
   "accent": "#e0aa60"
  },
  "cover": "assets/covers/90.jpg",
  "cabinet": "assets/cabinets/90.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 347,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "egg-hunt",
  "number": 91,
  "name": "EGG HUNT",
  "unlocked": false,
  "colors": {
   "primary": "#d3ab4a",
   "secondary": "#be7750",
   "accent": "#83902b"
  },
  "cover": "assets/covers/91.jpg",
  "cabinet": "assets/cabinets/91.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 42,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "fireworks-night",
  "number": 92,
  "name": "FIREWORKS NIGHT",
  "unlocked": false,
  "colors": {
   "primary": "#a84224",
   "secondary": "#162966",
   "accent": "#c6a140"
  },
  "cover": "assets/covers/92.jpg",
  "cabinet": "assets/cabinets/92.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 13,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "birthday-bash",
  "number": 93,
  "name": "BIRTHDAY BASH",
  "unlocked": false,
  "colors": {
   "primary": "#d03c6f",
   "secondary": "#c04397",
   "accent": "#f2c13f"
  },
  "cover": "assets/covers/93.jpg",
  "cabinet": "assets/cabinets/93.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 339,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "spring-bloom",
  "number": 94,
  "name": "SPRING BLOOM",
  "unlocked": false,
  "colors": {
   "primary": "#cca348",
   "secondary": "#be7859",
   "accent": "#dd7088"
  },
  "cover": "assets/covers/94.jpg",
  "cabinet": "assets/cabinets/94.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 41,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "autumn-gold",
  "number": 95,
  "name": "AUTUMN GOLD",
  "unlocked": false,
  "colors": {
   "primary": "#ac5726",
   "secondary": "#e0ab4a",
   "accent": "#89484e"
  },
  "cover": "assets/covers/95.jpg",
  "cabinet": "assets/cabinets/95.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 21,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "harvest-moon",
  "number": 96,
  "name": "HARVEST MOON",
  "unlocked": false,
  "colors": {
   "primary": "#da9d37",
   "secondary": "#8d4c1d",
   "accent": "#1a2945"
  },
  "cover": "assets/covers/96.jpg",
  "cabinet": "assets/cabinets/96.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 37,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "gold-rush",
  "number": 97,
  "name": "GOLD RUSH",
  "unlocked": false,
  "colors": {
   "primary": "#b98f40",
   "secondary": "#855f43",
   "accent": "#4c5773"
  },
  "cover": "assets/covers/97.jpg",
  "cabinet": "assets/cabinets/97.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "wild-river",
  "number": 98,
  "name": "WILD RIVER",
  "unlocked": false,
  "colors": {
   "primary": "#916043",
   "secondary": "#b58f39",
   "accent": "#527aaa"
  },
  "cover": "assets/covers/98.jpg",
  "cabinet": "assets/cabinets/98.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 22,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "lost-kingdom",
  "number": 99,
  "name": "LOST KINGDOM",
  "unlocked": false,
  "colors": {
   "primary": "#937946",
   "secondary": "#437793",
   "accent": "#4972a3"
  },
  "cover": "assets/covers/99.jpg",
  "cabinet": "assets/cabinets/99.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 39,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 },
 {
  "id": "distant-stars",
  "number": 100,
  "name": "DISTANT STARS",
  "unlocked": false,
  "colors": {
   "primary": "#c79c4f",
   "secondary": "#966345",
   "accent": "#26355c"
  },
  "cover": "assets/covers/100.jpg",
  "cabinet": "assets/cabinets/100.jpg",
  "symbols": [
   {
    "e": "🍒",
    "n": "Cerise"
   },
   {
    "e": "🍋",
    "n": "Citron"
   },
   {
    "e": "🍊",
    "n": "Orange"
   },
   {
    "e": "🔔",
    "n": "Cloche"
   },
   {
    "e": "🍇",
    "n": "Raisin"
   },
   {
    "e": "👑",
    "n": "Couronne"
   },
   {
    "e": "⭐",
    "n": "Joker"
   },
   {
    "e": "💎",
    "n": "Diamant"
   }
  ],
  "hue": 38,
  "decor": "bubble",
  "fall": false,
  "seven": false,
  "tag": ""
 }
];
