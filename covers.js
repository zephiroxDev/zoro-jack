/* Générateur de couvertures de jeux (SVG 250×400) : décor + vrai logo en lettres métalliques. */
(function (root) {
  'use strict';
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hsl(h, s, l, a) { h = ((h % 360) + 360) % 360; return a === undefined ? 'hsl(' + h + ',' + s + '%,' + l + '%)' : 'hsla(' + h + ',' + s + '%,' + l + '%,' + a + ')'; }
  function n(x) { return Math.round(x * 10) / 10; }

  /* ----- décors ----- */
  var M = {};
  M.rays = function (P, R, id) {
    var s = '', cx = 125, cy = 140, i;
    for (i = 0; i < 18; i++) {
      var a0 = i * 20 * Math.PI / 180, a1 = (i * 20 + 9) * Math.PI / 180;
      s += '<path d="M' + cx + ' ' + cy + 'L' + n(cx + 300 * Math.cos(a0)) + ' ' + n(cy + 300 * Math.sin(a0)) + 'L' + n(cx + 300 * Math.cos(a1)) + ' ' + n(cy + 300 * Math.sin(a1)) + 'Z" fill="' + P.light + '" opacity=".2"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="74" fill="url(#' + id + 'glow)"/>';
    for (i = 0; i < 6; i++) s += '<ellipse cx="125" cy="' + (210 - i * 9) + '" rx="48" ry="13" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="2"/>';
    s += '<ellipse cx="125" cy="156" rx="48" ry="13" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="2"/>';
    return s;
  };
  M.coins = M.rays;
  M.wheel = function (P, R, id) {
    var s = '', cx = 125, cy = 140, r = 100, i;
    for (i = 0; i < 12; i++) {
      var a0 = i * 30 * Math.PI / 180, a1 = (i + 1) * 30 * Math.PI / 180;
      s += '<path d="M' + cx + ' ' + cy + 'L' + n(cx + r * Math.cos(a0)) + ' ' + n(cy + r * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(cx + r * Math.cos(a1)) + ' ' + n(cy + r * Math.sin(a1)) + 'Z" fill="' + (i % 2 ? P.mid : P.accent) + '" stroke="#ffe27a" stroke-width="2"/>';
    }
    s += '<circle cx="125" cy="140" r="104" fill="none" stroke="url(#' + id + 'gold)" stroke-width="8"/><circle cx="125" cy="140" r="22" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="3"/>';
    s += '<path d="M113 28L137 28L125 56Z" fill="#ff3b3b" stroke="#fff" stroke-width="2"/>';
    return s;
  };
  M.skyline = function (P, R, id) {
    var s = '<circle cx="170" cy="90" r="44" fill="' + P.light + '" opacity=".85"/><circle cx="170" cy="90" r="70" fill="url(#' + id + 'glow)"/>', x = -10;
    while (x < 250) {
      var w = 18 + R() * 24, h = 70 + R() * 130;
      s += '<rect x="' + n(x) + '" y="' + n(270 - h) + '" width="' + n(w) + '" height="' + n(h + 10) + '" fill="' + P.dark + '" stroke="' + P.accent + '" stroke-opacity=".35"/>';
      for (var j = 0; j < h / 14; j++) if (R() > .45) s += '<rect x="' + n(x + 4 + R() * (w - 12)) + '" y="' + n(276 - h + j * 14) + '" width="4" height="6" fill="#ffe27a" opacity=".9"/>';
      x += w + 2;
    }
    return s;
  };
  M.pyramid = function (P, R, id) {
    var s = '<circle cx="125" cy="120" r="56" fill="url(#' + id + 'gold)"/><circle cx="125" cy="120" r="92" fill="url(#' + id + 'glow)"/>';
    s += '<polygon points="-30,270 60,160 150,270" fill="' + P.mid + '"/><polygon points="60,160 150,270 60,270" fill="' + P.dark + '" opacity=".55"/>';
    s += '<polygon points="90,270 180,130 270,270" fill="' + P.accent + '"/><polygon points="180,130 270,270 180,270" fill="' + P.dark + '" opacity=".55"/>';
    s += '<path d="M0 262 Q60 232 120 258 T250 250 V300 H0Z" fill="' + P.dark + '"/>';
    return s;
  };
  M.waves = function (P, R, id) {
    var s = '<circle cx="125" cy="90" r="80" fill="url(#' + id + 'glow)"/>', i;
    for (i = 0; i < 4; i++) {
      var y = 130 + i * 40;
      s += '<path d="M0 ' + y + ' Q31 ' + (y - 24) + ' 62 ' + y + ' T125 ' + y + ' T187 ' + y + ' T250 ' + y + ' V400 H0Z" fill="' + hsl(P.h, 70, 40 - i * 7, .85) + '" stroke="' + P.light + '" stroke-opacity=".35"/>';
    }
    for (i = 0; i < 9; i++) s += '<circle cx="' + n(R() * 250) + '" cy="' + n(120 + R() * 150) + '" r="' + n(2 + R() * 6) + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>';
    s += '<g fill="' + P.accent + '"><path d="M60 170 Q95 140 130 170 Q95 200 60 170Z"/><path d="M128 170 L152 150 L152 190Z"/></g>';
    return s;
  };
  M.crown = function (P, R, id) {
    var s = M.rays(P, R, id).split('<ellipse')[0];
    s += '<polygon points="62,230 52,120 94,170 125,96 156,170 198,120 188,230" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="4" stroke-linejoin="round"/>';
    s += '<rect x="62" y="226" width="126" height="26" rx="6" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="4"/>';
    [[52, 120], [125, 96], [198, 120]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="' + P.accent + '" stroke="#fff" stroke-width="2"/>'; });
    [90, 125, 160].forEach(function (x) { s += '<circle cx="' + x + '" cy="239" r="7" fill="#ff3b3b" stroke="#fff" stroke-width="1.5"/>'; });
    return s;
  };
  M.gems = function (P, R, id) {
    var s = '<circle cx="125" cy="150" r="90" fill="url(#' + id + 'glow)"/>';
    function gem(cx, cy, w, h, c) {
      return '<polygon points="' + (cx - w) + ',' + (cy - h * .2) + ' ' + (cx - w * .5) + ',' + (cy - h * .6) + ' ' + (cx + w * .5) + ',' + (cy - h * .6) + ' ' + (cx + w) + ',' + (cy - h * .2) + ' ' + cx + ',' + (cy + h * .6) + '" fill="' + c + '" stroke="#fff" stroke-width="2"/>' +
        '<polygon points="' + (cx - w) + ',' + (cy - h * .2) + ' ' + (cx + w) + ',' + (cy - h * .2) + ' ' + cx + ',' + (cy + h * .6) + '" fill="#000" opacity=".18"/>' +
        '<polygon points="' + (cx - w * .5) + ',' + (cy - h * .6) + ' ' + cx + ',' + (cy - h * .2) + ' ' + (cx + w * .5) + ',' + (cy - h * .6) + '" fill="#fff" opacity=".35"/>';
    }
    s += gem(70, 190, 40, 80, hsl(P.h + 40, 85, 55)) + gem(180, 195, 40, 80, hsl(P.h - 40, 85, 55)) + gem(125, 150, 56, 112, hsl(P.h, 90, 60)) + gem(95, 230, 28, 56, hsl(P.h + 90, 85, 58)) + gem(160, 232, 28, 56, hsl(P.h + 130, 85, 58));
    return s;
  };
  M.galaxy = function (P, R, id) {
    var s = '<circle cx="125" cy="140" r="100" fill="url(#' + id + 'glow)"/><circle cx="125" cy="140" r="58" fill="' + P.accent + '"/><circle cx="108" cy="122" r="58" fill="' + P.light + '" opacity=".25"/>';
    s += '<ellipse cx="125" cy="146" rx="108" ry="22" fill="none" stroke="' + P.light + '" stroke-width="9" transform="rotate(-18 125 146)" opacity=".9"/>';
    s += '<path d="M10 100 Q60 60 110 82" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>';
    return s;
  };
  M.forest = function (P, R, id) {
    var s = '<circle cx="125" cy="110" r="52" fill="' + P.light + '" opacity=".8"/><circle cx="125" cy="110" r="90" fill="url(#' + id + 'glow)"/>';
    for (var l = 0; l < 3; l++) for (var x = -20 + l * 14; x < 270; x += 34) {
      var h = 70 + R() * 70 - l * 14, y = 250 - l * 16;
      s += '<polygon points="' + (x - 22) + ',' + y + ' ' + x + ',' + (y - h) + ' ' + (x + 22) + ',' + y + '" fill="' + hsl(P.h, 60, 16 + l * 8) + '"/>';
    }
    return s;
  };
  M.castle = function (P, R, id) {
    var s = '<circle cx="190" cy="80" r="34" fill="' + P.light + '" opacity=".9"/><circle cx="190" cy="80" r="64" fill="url(#' + id + 'glow)"/>';
    s += '<g fill="' + P.dark + '" stroke="' + P.accent + '" stroke-opacity=".5">';
    s += '<rect x="30" y="150" width="46" height="120"/><rect x="100" y="110" width="52" height="160"/><rect x="176" y="150" width="46" height="120"/><rect x="70" y="190" width="40" height="80"/><rect x="142" y="190" width="40" height="80"/>';
    s += '<polygon points="30,150 53,106 76,150"/><polygon points="100,110 126,56 152,110"/><polygon points="176,150 199,106 222,150"/></g>';
    s += '<g fill="#ffe27a"><rect x="120" y="140" width="12" height="20" rx="6"/><rect x="48" y="180" width="10" height="16" rx="5"/><rect x="194" y="180" width="10" height="16" rx="5"/></g>';
    return s;
  };
  M.lightning = function (P, R, id) {
    var s = '<circle cx="125" cy="140" r="100" fill="url(#' + id + 'glow)"/>';
    s += '<polygon points="150,30 78,150 120,150 96,260 178,120 134,120" fill="url(#' + id + 'gold)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>';
    s += '<g fill="' + P.dark + '" opacity=".8"><ellipse cx="50" cy="70" rx="60" ry="22"/><ellipse cx="205" cy="62" rx="64" ry="24"/></g>';
    return s;
  };
  M.moon = function (P, R, id) {
    var s = '<circle cx="125" cy="130" r="95" fill="url(#' + id + 'glow)"/><circle cx="125" cy="130" r="64" fill="' + P.light + '"/><circle cx="148" cy="114" r="56" fill="' + P.dark + '" opacity=".35"/>';
    for (var i = 0; i < 6; i++) {
      var x = 20 + R() * 200, y = 40 + R() * 180, k = .5 + R() * .7;
      s += '<path transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(k) + ')" d="M0 0 Q10 -10 20 0 Q25 -5 30 0 Q40 -10 50 0 Q30 14 25 6 Q20 14 0 0Z" fill="' + P.dark + '"/>';
    }
    return s;
  };
  M.flames = function (P, R, id) {
    var s = '<circle cx="125" cy="170" r="100" fill="url(#' + id + 'glow)"/>';
    [[60, 260, .7], [190, 260, .7], [95, 270, .95], [155, 270, .95], [125, 275, 1.25]].forEach(function (f, i) {
      var x = f[0], y = f[1], k = f[2];
      s += '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 0C-34 -40 8 -70 0 -118C40 -78 52 -32 0 0Z" fill="' + (i % 2 ? P.accent : P.mid) + '" stroke="' + P.light + '" stroke-width="2"/>';
      s += '<path transform="translate(' + x + ' ' + y + ') scale(' + n(k * .55) + ')" d="M0 0C-34 -40 8 -70 0 -118C40 -78 52 -32 0 0Z" fill="' + P.light + '" opacity=".85"/>';
    });
    return s;
  };
  M.snow = function (P, R, id) {
    var s = '<circle cx="125" cy="100" r="80" fill="url(#' + id + 'glow)"/>';
    s += '<polygon points="-20,270 70,140 150,270" fill="' + P.mid + '"/><polygon points="70,140 90,170 70,162 50,176" fill="#fff"/><polygon points="90,270 180,120 280,270" fill="' + P.accent + '"/><polygon points="180,120 205,160 180,150 158,166" fill="#fff"/>';
    for (var i = 0; i < 3; i++) {
      var cx = 50 + i * 75, cy = 60 + (i % 2) * 40;
      for (var a = 0; a < 3; a++) s += '<line x1="' + cx + '" y1="' + (cy - 20) + '" x2="' + cx + '" y2="' + (cy + 20) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" transform="rotate(' + a * 60 + ' ' + cx + ' ' + cy + ')"/>';
    }
    return s;
  };
  M.cards = function (P, R, id) {
    var s = '<circle cx="125" cy="150" r="96" fill="url(#' + id + 'glow)"/>', suits = ['♠', '♥', '♦', '♣'], i;
    for (i = 0; i < 4; i++) {
      var red = i === 1 || i === 2;
      s += '<g transform="translate(125 250) rotate(' + (-36 + i * 24) + ')"><rect x="-38" y="-170" width="76" height="110" rx="9" fill="#fffdf2" stroke="#8a4a00" stroke-width="3"/>' +
        '<text x="0" y="-98" text-anchor="middle" font-size="46" font-family="Georgia,serif" font-weight="900" fill="' + (red ? '#d01818' : '#161616') + '">' + suits[i] + '</text><text x="-28" y="-142" font-size="18" font-weight="900" font-family="Georgia,serif" fill="' + (red ? '#d01818' : '#161616') + '">A</text></g>';
    }
    s += '<circle cx="62" cy="228" r="22" fill="' + P.accent + '" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/><circle cx="190" cy="232" r="22" fill="' + P.mid + '" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>';
    return s;
  };
  M.sevens = function (P, R, id) {
    var s = '<circle cx="125" cy="140" r="100" fill="url(#' + id + 'glow)"/>';
    [[58, 188, 70, -8], [192, 188, 70, 8], [125, 180, 110, 0]].forEach(function (t) {
      s += '<text x="' + t[0] + '" y="' + t[1] + '" text-anchor="middle" font-family="Impact,\'Arial Black\',sans-serif" font-style="italic" font-weight="900" font-size="' + t[2] + '" fill="url(#' + id + 'red)" stroke="#fff" stroke-width="5" paint-order="stroke" transform="rotate(' + t[3] + ' ' + t[0] + ' ' + t[1] + ')">7</text>';
    });
    return s;
  };
  M.bloom = function (P, R, id) {
    var s = '<circle cx="125" cy="140" r="100" fill="url(#' + id + 'glow)"/>';
    for (var i = 0; i < 10; i++) s += '<ellipse cx="125" cy="86" rx="22" ry="50" fill="' + (i % 2 ? P.accent : P.mid) + '" stroke="' + P.light + '" stroke-width="2" transform="rotate(' + i * 36 + ' 125 140)" opacity=".92"/>';
    s += '<circle cx="125" cy="140" r="26" fill="url(#' + id + 'gold)" stroke="#8a4a00" stroke-width="3"/>';
    return s;
  };

  var MOTIFS = Object.keys(M);

  /* ----- logo en lettres métalliques ----- */
  function splitName(name) {
    var w = name.toUpperCase().split(' ');
    if (w.length === 1) return [w[0]];
    var best = null, bd = 1e9;
    for (var i = 1; i < w.length; i++) {
      var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), d = Math.abs(a.length - b.length);
      if (d < bd) { bd = d; best = [a, b]; }
    }
    return best;
  }
  function pal(h) {
    h = ((h % 360) + 360) % 360;
    // famille de couleur du logo
    var g;
    if (h >= 15 && h < 70) g = ['#fffbd0', '#ffd23c', '#e07800', '#5a2400'];
    else if (h >= 70 && h < 170) g = ['#f4ffd0', '#7de03a', '#16861e', '#06300a'];
    else if (h >= 170 && h < 250) g = ['#ffffff', '#9ee6ff', '#2b86e0', '#06265e'];
    else if (h >= 250 && h < 330) g = ['#fff0ff', '#e47cff', '#8024c8', '#2a0850'];
    else g = ['#fff0d8', '#ff5a3c', '#b00a0a', '#3a0000'];
    return { top: g[0], mid: g[1], bot: g[2], stroke: g[3] };
  }

  function make(game, wide) {
    var id = 'c' + hash(game.id) + '_', R = rng(hash(game.id));
    var h = game.hue, lg = pal(h);
    var P = { h: h, light: hsl(h, 90, 82), accent: hsl(h + 25, 85, 55), mid: hsl(h, 70, 36), dark: hsl(h, 70, 10) };
    var motif = M[game.motif] ? game.motif : MOTIFS[hash(game.id) % MOTIFS.length];
    var lines = splitName(game.name);
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 400" preserveAspectRatio="xMidYMid slice">';
    s += '<defs>' +
      '<linearGradient id="' + id + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + hsl(h + 18, 75, 30) + '"/><stop offset=".55" stop-color="' + hsl(h, 80, 17) + '"/><stop offset="1" stop-color="' + hsl(h, 85, 6) + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'glow"><stop offset="0" stop-color="' + hsl(h + 15, 95, 70, .95) + '"/><stop offset="1" stop-color="' + hsl(h + 15, 95, 50, 0) + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6a0"/><stop offset=".5" stop-color="#ffc400"/><stop offset="1" stop-color="#c46a00"/></linearGradient>' +
      '<linearGradient id="' + id + 'red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".5" stop-color="#ff1a1a"/><stop offset="1" stop-color="#8a0000"/></linearGradient>' +
      '<linearGradient id="' + id + 'lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + lg.top + '"/><stop offset=".45" stop-color="' + lg.mid + '"/><stop offset=".55" stop-color="' + lg.bot + '"/><stop offset="1" stop-color="' + lg.mid + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'shade" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>' +
      '</defs>';
    s += '<rect width="250" height="400" fill="url(#' + id + 'bg)"/>';
    s += M[motif](P, R, id);
    // poussières de lumière
    for (var i = 0; i < 16; i++) {
      var x = R() * 250, y = 10 + R() * 250, r = .8 + R() * 2.2;
      s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="#fff" opacity="' + n(.25 + R() * .6) + '"/>';
    }
    for (i = 0; i < 4; i++) {
      var sx = 15 + R() * 220, sy = 20 + R() * 200, k = 5 + R() * 7;
      s += '<path d="M' + n(sx) + ' ' + n(sy - k) + 'L' + n(sx + k * .25) + ' ' + n(sy - k * .25) + 'L' + n(sx + k) + ' ' + n(sy) + 'L' + n(sx + k * .25) + ' ' + n(sy + k * .25) + 'L' + n(sx) + ' ' + n(sy + k) + 'L' + n(sx - k * .25) + ' ' + n(sy + k * .25) + 'L' + n(sx - k) + ' ' + n(sy) + 'L' + n(sx - k * .25) + ' ' + n(sy - k * .25) + 'Z" fill="#fff6c0" opacity=".9"/>';
    }
    s += '<rect width="250" height="400" fill="url(#' + id + 'shade)"/>';
    // logo
    var fam = "Impact,'Arial Black','Haettenschweiler',sans-serif";
    var sizes = lines.map(function (l) { return Math.min(lines.length > 1 ? 66 : 76, 226 / (l.length * 0.52)); });
    var total = 0; sizes.forEach(function (z) { total += z * .92; });
    var y0 = 372 - total + 4, cum = 0;
    // bandeau sombre derrière le logo
    s += '<rect x="0" y="' + n(y0 - 18) + '" width="250" height="' + n(total + 44) + '" fill="#000" opacity=".28"/>';
    lines.forEach(function (l, i) {
      var z = sizes[i], base = y0 + cum + z * .84, w = Math.min(228, l.length * z * 0.5);
      cum += z * .92;
      var sk = 0.1051, tr = 'translate(' + n((base) * sk) + ' 0) skewX(-6)', tr2 = 'translate(' + n((base + 4) * sk) + ' 4) skewX(-6)';
      var common = ' x="125" y="' + n(base) + '" text-anchor="middle" font-family="' + fam + '" font-weight="900" font-size="' + n(z) + '" textLength="' + n(w) + '" lengthAdjust="spacingAndGlyphs"';
      var txt = l.replace(/&/g, '&amp;');
      s += '<text' + common + ' fill="' + lg.stroke + '" stroke="' + lg.stroke + '" stroke-width="' + n(z * .2) + '" stroke-linejoin="round" transform="' + tr2 + '">' + txt + '</text>';
      s += '<text' + common + ' fill="url(#' + id + 'lg)" stroke="#fff" stroke-width="' + n(z * .05) + '" paint-order="stroke" transform="' + tr + '">' + txt + '</text>';
    });
    // filet doré bas + étoiles
    s += '<rect x="22" y="388" width="206" height="3" rx="1.5" fill="url(#' + id + 'gold)"/>';
    s += '</svg>';
    return s;
  }

  root.CoverArt = { make: make, MOTIFS: MOTIFS, splitName: splitName };
})(typeof window !== 'undefined' ? window : this);
