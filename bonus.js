/* ZORO JACK - mini-jeux bonus. Chaque machine a le sien (table GAMES). Les lots sont tires AVANT le choix du joueur :
   son choix compte vraiment, et l'esperance de chaque mini-jeu vaut exactement 1 x la valeur moyenne du bonus. */
(function (root) {
  'use strict';
  /* type : pick (coffres) | match (3 pareils) | wheel (roue) | catch (cibles mobiles) | climb (portes) | drop (bille) | race (course)
     art : symboles de la machine (ids de games.config.js) ou emojis */
  var GAMES = {
    classic:    { t: 'wheel', n: 'LA ROUE DES 7', d: 'Fais tourner la roue deux fois !', a: ['7️⃣', '🍒', '🔔', '💎'] },
    ocean:      { t: 'catch', m: 'rise', n: 'PÊCHE AU TRÉSOR', d: 'Attrape 5 trésors qui remontent du fond !', a: ['pearl', 'shell', 'coin', 'chest', 'crown'] },
    pharaon:    { t: 'climb', n: 'LA CHAMBRE SECRÈTE', d: 'Choisis une porte à chaque salle. Évite le scarabée !', a: ['pyramid'], bad: 'scarab', good: 'mask' },
    dragon:     { t: 'pick', n: 'LES ENVELOPPES ROUGES', d: 'Ouvre 5 enveloppes porte-bonheur !', a: ['enveloppe'], win: ['lingot', 'piece', 'tas'] },
    westerns:   { t: 'catch', m: 'pop', n: 'DUEL AU FAR WEST', d: 'Dégaine ! 5 tirs, chaque cible rapporte.', a: ['🤠', '🍺', '🎯', '💰', '🐂'] },
    pirates:    { t: 'pick', n: 'LE BUTIN DES PIRATES', d: 'Ouvre 5 coffres !', a: ['coffre'], win: ['barre', 'rubis', 'crane'] },
    jungle:     { t: 'climb', n: 'LE TEMPLE PERDU', d: 'Avance de salle en salle. Évite le tigre !', a: ['temple'], bad: 'tigre', good: 'lingots' },
    noel:       { t: 'catch', m: 'fall', n: 'LA PLUIE DE CADEAUX', d: 'Attrape 5 cadeaux tombés du traîneau !', a: ['cadeaur', 'cadeaub', 'cadeauv', 'cloche'] },
    halloween:  { t: 'match', n: 'LES CITROUILLES MAGIQUES', d: 'Retourne les citrouilles : 3 pareilles et tu gagnes !', a: ['pumpkin'], win: ['ghost', 'cat', 'potion', 'skull'] },
    viking:     { t: 'race', n: 'LA COURSE DES DRAKKARS', d: 'Choisis ton équipage !', a: ['drakkar', 'viking', 'casque', 'bouclier'] },
    espace:     { t: 'catch', m: 'swim', n: 'CHASSE AUX PLANÈTES', d: 'Vise 5 astres au passage !', a: ['planete', 'planetev', 'diamant', 'etoileo', 'fusee'] },
    magie:      { t: 'match', n: 'LE GRIMOIRE ENCHANTÉ', d: 'Ouvre les livres : 3 sorts pareils et tu gagnes !', a: ['livres'], win: ['potion', 'boule', 'chat', 'sorciere'] },
    bonbons:    { t: 'drop', n: 'LA CASCADE DE BONBONS', d: 'Lâche 5 bonbons dans la cascade !', a: ['bonbonb'] },
    pizza:      { t: 'wheel', n: 'LA ROUE DU PIZZAÏOLO', d: 'Fais tourner la pizza deux fois !', a: ['griffon', 'coeur', 'sept', 'lys'] },
    sushi:      { t: 'catch', m: 'belt', n: 'LE TAPIS ROULANT', d: 'Prends 5 assiettes sur le tapis !', a: ['saumon', 'nigiri', 'thon', 'maki', 'crevette'] },
    safari:     { t: 'race', n: 'LA GRANDE COURSE', d: 'Choisis ton animal !', a: ['lion', 'zebre', 'rhino', 'elephant'] },
    arctique:   { t: 'pick', n: 'LES BLOCS DE GLACE', d: 'Brise 5 cristaux de glace !', a: ['cristal'], win: ['pingouin', 'phoque', 'ours'] },
    vampire:    { t: 'climb', n: 'LE CHÂTEAU DU VAMPIRE', d: 'Traverse le château sans réveiller le vampire !', a: ['chateau'], bad: 'vamp', good: 'croix' },
    robots:     { t: 'match', n: 'PIRATAGE DU SYSTÈME', d: 'Décrypte les modules : 3 pareils et tu gagnes !', a: ['triangle'], win: ['villeb', 'villep', 'casqueb', 'sept'], alt: { casqueb: 'casque' } },
    cirque:     { t: 'catch', m: 'pop', n: 'LE CHAMBOULE-TOUT', d: '5 balles à lancer, touche ce qui sort !', a: ['chapeau', 'balles', 'massues', 'tigre', 'monsieur'] },
    carnaval:   { t: 'wheel', n: 'LA ROUE DE LA SAMBA', d: 'Fais tourner la roue deux fois !', a: ['masque', 'tambour', 'cocktail', 'perroquet'] },
    hawai:      { t: 'drop', n: 'LA PLUIE DE NOIX DE COCO', d: 'Lâche 5 noix de coco !', a: ['coco'] },
    chevaliers: { t: 'climb', n: 'LA TOUR DU DRAGON', d: 'Monte la tour étage par étage. Évite le dragon !', a: ['chateau'], bad: 'dragon', good: 'coupe' },
    jardin:     { t: 'catch', m: 'fly', n: 'LES PAPILLONS D\'OR', d: 'Attrape 5 papillons enchantés !', a: ['papillon', 'papillonb', 'papillonp', 'fee'] }
  };

  /* ---------- Lots (tous d'esperance 1) ---------- */
  var DIST = [[0.4, 26], [0.65, 24], [0.9, 18], [1.2, 13], [1.8, 10], [3, 6], [6, 3]];
  var DM = 0, DW = 0; DIST.forEach(function (x) { DM += x[0] * x[1]; DW += x[1]; }); DM /= DW;
  function draw(r) { var k = r() * DW, i = 0; while (i < DIST.length - 1 && (k -= DIST[i][1]) > 0) i++; return DIST[i][0] / DM; }
  var MATCH = [0.35, 0.65, 1, 2];                                    // Mini, Mineur, Majeur, Grand : 1 chance sur 4 chacun
  var WHEEL = [0.4, 1.2, 0.6, 2, 0.5, 0.8, 0.4, 3, 0.6, 1, 0.5, 1];  // moyenne 1
  var RACE = [2, 1, 0.6, 0.4];
  var CLIMB_BASE = 0.3, CLIMB = [0.25, 0.35, 0.5, 0.8, 1.6];
  (function () { var e = CLIMB_BASE, p = 1; CLIMB.forEach(function (v) { p *= 2 / 3; e += p * v; }); CLIMB_BASE /= e; CLIMB = CLIMB.map(function (v) { return v / e; }); })();
  var DROP = [6, 3, 1.4, 0.8, 0.5, 0.8, 1.4, 3, 6];
  (function () { var C = [1, 8, 28, 56, 70, 56, 28, 8, 1], e = 0; DROP.forEach(function (v, i) { e += v * C[i] / 256; }); DROP = DROP.map(function (v) { return v / e; }); })();
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* simulation sans affichage, pour verifier l'esperance */
  function simulate(t, r) {
    var s = 0, i;
    if (t === 'pick' || t === 'catch') { for (i = 0; i < 5; i++) s += draw(r) / 5; return s; }
    if (t === 'match') { var c = shuffle([0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3], r), n = [0, 0, 0, 0]; for (i = 0; ; i++) if (++n[c[i]] === 3) return MATCH[c[i]]; }
    if (t === 'wheel') return (WHEEL[Math.floor(r() * 12)] + WHEEL[Math.floor(r() * 12)]) / 2;
    if (t === 'race') return RACE[Math.floor(r() * 4)];
    if (t === 'climb') { s = CLIMB_BASE; for (i = 0; i < 5; i++) { if (Math.floor(r() * 3) === 0) break; s += CLIMB[i]; } return s; }
    for (i = 0; i < 5; i++) { var k = 0; for (var j = 0; j < 8; j++) k += r() < .5 ? 1 : 0; s += DROP[k] / 5; } return s;
  }

  /* ---------- Affichage ---------- */
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var on = false;

  function play(o) { // o : theme, value (gain moyen), Snd, fmt, burst, sparkles, confetti, shake
    var G = GAMES[o.theme.id] || { t: 'pick', n: 'BONUS SURPRISE', d: 'Choisis 5 surprises !', a: ['🎁'] };
    var rnd = Math.random, total = 0, el = document.getElementById('bonus'), auto = false, pressed = null, stopped = false;
    var syms = {}; if (o.theme.cab) o.theme.cab.symbols.forEach(function (s) { syms[s.id] = s.img; });
    /* les doublons de dessins portent un chiffre a la fin (casqueb, sept2...) */
    function find(k) { if (syms[k]) return syms[k]; if (G.alt && G.alt[k] && syms[G.alt[k]]) return syms[G.alt[k]]; for (var i in syms) if (i.indexOf(k) === 0 || syms[i].indexOf('_' + k + '.') > 0) return syms[i]; return null; }
    function art(k) {
      var s = find(k);
      if (s) return '<img draggable="false" src="' + s + '">';
      if (/^[a-z]/.test(k)) k = '🎁';
      return '<span class="bo-emo">' + k + '</span>';
    }
    function money(x) { return Math.max(1000, Math.round(x * o.value / 1000) * 1000); }
    function short(n) { return n >= 1e6 ? (Math.round(n / 1e5) / 10).toString().replace('.', ',') + ' M' : Math.round(n / 1000) + ' K'; }
    function $(s) { return el.querySelector(s); }
    function $$(s) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
    function add(n, node) {
      total += n; $('.bo-tot b').textContent = o.fmt(total);
      var t = $('.bo-tot'); t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit');
      if (node) { var p = at(node); o.sparkles(p.x, p.y, 16); fly(p, '+' + short(n)); }
    }
    function at(node) {
      var a = el.getBoundingClientRect(), b = node.getBoundingClientRect(), s = a.width / 1280;
      return { x: (b.left + b.width / 2 - a.left) / s, y: (b.top + b.height / 2 - a.top) / s };
    }
    function fly(p, txt) { var d = document.createElement('div'); d.className = 'bo-fly'; d.textContent = txt; d.style.left = p.x + 'px'; d.style.top = p.y + 'px'; el.appendChild(d); setTimeout(function () { d.remove(); }, 1300); }
    function left(t) { $('.bo-left').innerHTML = t; }
    /* attend un clic parmi des elements ; en mode automatique, choisit tout seul */
    function choose(sel, busyOk) {
      return new Promise(function (res) {
        pressed = function (node) { if (!node) return; pressed = null; o.Snd.init(); res(node); };
        function tryAuto() { if (!pressed || stopped) return; if (auto) { var l = $$(sel).filter(visible); if (l.length) { pressed(l[Math.floor(rnd() * l.length)]); return; } } setTimeout(tryAuto, 350); }
        pressed.sel = sel; setTimeout(tryAuto, 700);
      });
    }
    function visible(n) { if (n.disabled) return false; var p = at(n); return p.x > 60 && p.x < 1220 && p.y > 130 && p.y < 600; }
    function down(e) {
      if (!pressed) return; var n = e.target.closest && e.target.closest(pressed.sel);
      if (n && el.contains(n) && !n.disabled) pressed(n);
    }

    el.className = 'bonus bo-' + G.t; el.style.setProperty('--bh', o.theme.hue);
    var bg = o.theme.cab ? o.theme.cab.img : o.theme.cover;
    el.innerHTML = '<div class="bo-bg" style="background-image:url(\'' + bg + '\')"></div><div class="bo-rays"></div>' +
      '<div class="bo-head"><small>BONUS</small><h1>' + G.n + '</h1><p>' + G.d + '</p></div><div class="bo-play"></div>' +
      '<div class="bo-foot"><div class="bo-left"></div><div class="bo-tot"><small>GAIN DU BONUS</small><b>0</b></div><button class="bo-auto">JOUER POUR MOI</button></div>';
    var P = $('.bo-play');
    $('.bo-auto').onclick = function () { auto = !auto; this.classList.toggle('on', auto); this.textContent = auto ? 'À MOI DE JOUER' : 'JOUER POUR MOI'; };
    el.addEventListener('pointerdown', down);
    on = true;

    var T = {
      pick: async function () {
        var n = 12, vals = [], i, h = '';
        for (i = 0; i < n; i++) { vals.push(draw(rnd) / 5); h += '<button class="bo-item" data-i="' + i + '" style="animation-delay:' + (i * .05) + 's">' + art(G.a[0]) + '</button>'; }
        P.innerHTML = '<div class="bo-grid g6">' + h + '</div>';
        var W = G.win || G.a;
        for (var k = 5; k > 0; k--) {
          left('Encore <b>' + k + '</b>');
          var b = await choose('.bo-item:not(.open)'), v = money(vals[+b.dataset.i]);
          open(b, vals[+b.dataset.i] * 5, v); o.Snd.coin(); add(v, b); await sleep(420);
        }
        left('Fini !');
        await sleep(500);
        $$('.bo-item:not(.open)').forEach(function (b) { open(b, vals[+b.dataset.i] * 5, money(vals[+b.dataset.i])); b.classList.add('miss'); });
        function open(b, q, v) { b.classList.add('open'); b.innerHTML = art(W[q > 2 ? W.length - 1 : q > 1 ? Math.min(1, W.length - 1) : 0]) + '<em>' + short(v) + '</em>'; }
      },
      match: async function () {
        var cards = shuffle([0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3], rnd), NM = ['MINI', 'MINEUR', 'MAJEUR', 'GRAND'], h = '', g = '', cnt = [0, 0, 0, 0], i;
        for (i = 3; i >= 0; i--) g += '<div class="bo-jp j' + i + '">' + art(G.win[i]) + '<div><small>' + NM[i] + '</small><b>' + short(money(MATCH[i])) + '</b><i></i><i></i><i></i></div></div>';
        for (i = 0; i < 12; i++) h += '<button class="bo-item" data-i="' + i + '" style="animation-delay:' + (i * .05) + 's">' + art(G.a[0]) + '</button>';
        P.innerHTML = '<div class="bo-jps">' + g + '</div><div class="bo-grid g6 small">' + h + '</div>';
        left('Trouve <b>3</b> pareils');
        for (;;) {
          var b = await choose('.bo-item:not(.open)'), k = cards[+b.dataset.i]; cnt[k]++;
          b.classList.add('open', 'j' + k); b.innerHTML = art(G.win[k]) + '<em>' + NM[k] + '</em>'; o.Snd.coin2(0);
          $('.bo-jp.j' + k).querySelectorAll('i')[cnt[k] - 1].className = 'on';
          var p = at(b); o.sparkles(p.x, p.y, 8);
          if (cnt[k] === 2) $('.bo-jp.j' + k).classList.add('hot');
          if (cnt[k] === 3) {
            $$('.bo-item').forEach(function (x) { x.classList.toggle('miss', !x.classList.contains('j' + k)); });
            $('.bo-jp.j' + k).classList.add('won'); left(NM[k] + ' !'); await sleep(450); add(money(MATCH[k]), $('.bo-jp.j' + k)); break;
          }
          await sleep(260);
        }
      },
      wheel: async function () {
        var n = 12, seg = 360 / n, st = [], lab = '';
        WHEEL.forEach(function (v, i) {
          st.push('hsl(' + (o.theme.hue + i * 31) % 360 + ',' + (v >= 2 ? '95%,56%' : '72%,' + (i % 2 ? 38 : 48) + '%') + ') ' + i * seg + 'deg ' + (i + 1) * seg + 'deg');
          lab += '<span class="' + (v >= 2 ? 'top' : '') + '" style="transform:rotate(' + (i + .5) * seg + 'deg)"><b>' + short(money(v / 2)) + '</b><u>' + art(G.a[i % G.a.length]) + '</u></span>';
        });
        P.innerHTML = '<div class="bo-wh"><div class="bo-disc" style="background:conic-gradient(' + st.join(',') + ')">' + lab + '</div><div class="bo-ptr"></div><button class="bo-go">TOURNE</button></div>';
        var disc = $('.bo-disc'), rot = 0;
        for (var k = 2; k > 0; k--) {
          left(k === 2 ? 'Encore <b>2</b> tours' : 'Dernier tour !');
          await choose('.bo-go'); $('.bo-go').disabled = true;
          var i = Math.floor(rnd() * n), goal = 360 - (i + .5) * seg + (rnd() - .5) * seg * .7;
          var from = rot; rot = rot - (rot % 360) + 360 * 5 + goal;
          var an = disc.animate([{ transform: 'rotate(' + from + 'deg)' }, { transform: 'rotate(' + rot + 'deg)' }], { duration: 4300, easing: 'cubic-bezier(.12,.7,.12,1)', fill: 'forwards' });
          for (var q = 0; q < 26; q++) setTimeout(function () { o.Snd.tick(); }, 4300 * Math.pow(q / 26, 2.1));
          await an.finished; o.Snd.winSmall(); $('.bo-wh').classList.add('hit'); add(money(WHEEL[i] / 2), $('.bo-ptr')); await sleep(900);
          $('.bo-wh').classList.remove('hit'); $('.bo-go').disabled = false;
        }
        left('Fini !');
      },
      catch: async function () {
        var N = G.m === 'pop' ? 6 : 9, items = [], raf = 0, t0 = performance.now(), last = t0, holes = [[190, 170], [460, 170], [730, 170], [190, 330], [460, 330], [730, 330]];
        P.innerHTML = (G.m === 'belt' ? '<div class="bo-belt" style="top:78px"></div><div class="bo-belt b2" style="top:268px"></div>' : '') + '<div class="bo-field"></div>';
        var F = $('.bo-field');
        function spawn(it, first) {
          var i = it.i, k = G.a[Math.floor(rnd() * G.a.length)]; it.dead = false; it.v = draw(rnd) / 5; it.ph = rnd() * 6.28;
          it.el.className = 'bo-tg m-' + G.m; it.el.innerHTML = art(k); it.el.disabled = false; it.el.style.opacity = '';
          if (G.m === 'swim') { it.dir = i % 2 ? 1 : -1; it.x = first ? rnd() * 1200 : it.dir > 0 ? -130 : 1290; it.y = 20 + (i % 4) * 100; it.s = 70 + rnd() * 60; }
          else if (G.m === 'belt') { it.dir = i % 2 ? 1 : -1; it.x = first ? i * 150 : it.dir > 0 ? -170 : 1330; it.y = i % 2 ? 270 : 80; it.s = 85; }
          else if (G.m === 'rise') { it.x = 60 + (i * 137) % 1080; it.y = first ? rnd() * 430 : 480; it.s = -(45 + rnd() * 35); }
          else if (G.m === 'fall') { it.x = 60 + (i * 137) % 1080; it.y = first ? rnd() * 400 : -130; it.s = 60 + rnd() * 40; }
          else if (G.m === 'fly') { it.x = 80 + rnd() * 1000; it.y = 60 + rnd() * 300; it.s = 40 + rnd() * 40; }
          else { it.x = [160, 545, 930][i % 3]; it.y = i < 3 ? 20 : 220; it.up = first ? i * .55 : 1 + rnd() * 1.2; }
        }
        for (var i = 0; i < N; i++) { var b = document.createElement('button'); F.appendChild(b); items.push({ el: b, i: i }); spawn(items[i], true); }
        (function step(now) {
          var dt = Math.min(.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
          items.forEach(function (it) {
            if (it.dead) return; var dx = 0, dy = 0, sc = 1;
            if (G.m === 'swim' || G.m === 'belt') { it.x += it.dir * it.s * dt; dy = G.m === 'swim' ? Math.sin(t * 1.6 + it.ph) * 16 : 0; if (it.x < -180 || it.x > 1340) spawn(it); }
            else if (G.m === 'rise' || G.m === 'fall') { it.y += it.s * dt; dx = Math.sin(t * 1.3 + it.ph) * 26; if (it.y < -140 || it.y > 490) spawn(it); }
            else if (G.m === 'fly') { dx = Math.sin(t * .5 + it.ph) * 150; dy = Math.sin(t * .9 + it.ph * 2) * 70; sc = 1 + Math.sin(t * 5 + it.ph) * .05; it.x = Math.max(170, Math.min(980, it.x)); it.y = Math.max(80, Math.min(290, it.y)); }
            else { it.up -= dt; var c = it.up > 0 ? 0 : Math.min(1, -it.up * 4); if (it.up < -4.5) c = Math.max(0, 1 - (-it.up - 4.5) * 4); dy = (1 - c) * 130; sc = .4 + .6 * c; it.el.style.opacity = c; it.el.disabled = c < .35; if (it.up < -4.8) spawn(it); }
            it.el.style.transform = 'translate(' + (it.x + dx) + 'px,' + (it.y + dy) + 'px) scale(' + sc + ')';
          });
          raf = requestAnimationFrame(step);
        })(performance.now());
        for (var k = 5; k > 0; k--) {
          left('Encore <b>' + k + '</b>');
          var n = await choose('.bo-tg:not(.got)'), it = items.filter(function (x) { return x.el === n; })[0], v = money(it.v);
          it.dead = true; n.classList.add('got'); n.innerHTML += '<em>' + short(v) + '</em>';
          if (G.m === 'pop') { o.Snd.noise(.14, .35, 0, 900); o.shake(false); } else o.Snd.coin();
          add(v, n);
          (function (it) { setTimeout(function () { it.el.classList.add('gone'); setTimeout(function () { if (!stopped) spawn(it); }, 400); }, 650); })(it);
          await sleep(450);
        }
        left('Fini !'); await sleep(700); cancelAnimationFrame(raf);
      },
      climb: async function () {
        var lad = '', i; for (i = 4; i >= 0; i--) lad += '<div class="bo-step s' + i + '"><i>' + (i + 1) + '</i>' + short(money(CLIMB[i])) + '</div>';
        P.innerHTML = '<div class="bo-lad">' + lad + '</div><div class="bo-doors"></div>';
        add(money(CLIMB_BASE)); var alive = true;
        for (i = 0; i < 5 && alive; i++) {
          left('Salle <b>' + (i + 1) + '</b> sur 5'); $('.s' + i).classList.add('cur');
          $('.bo-doors').innerHTML = '<button class="bo-door">' + art(G.a[0]) + '<b>?</b></button><button class="bo-door">' + art(G.a[0]) + '<b>?</b></button><button class="bo-door">' + art(G.a[0]) + '<b>?</b></button>';
          var bad = Math.floor(rnd() * 3), b = await choose('.bo-door'), D = $$('.bo-door'), k = D.indexOf(b);
          D.forEach(function (x) { x.disabled = true; });
          b.classList.add('open', k === bad ? 'bad' : 'good'); b.innerHTML = art(k === bad ? G.bad : G.good);
          $('.s' + i).classList.remove('cur');
          if (k === bad) { alive = false; $('.s' + i).classList.add('ko'); o.Snd.tone(220, .7, 'sawtooth', .14, 0, 60); o.shake(true); left('Aïe ! Tu gardes tes gains'); }
          else { $('.s' + i).classList.add('ok'); o.Snd.winSmall(); add(money(CLIMB[i]), b); }
          await sleep(550); D.forEach(function (x, j) { if (x !== b) { x.classList.add('open', 'miss'); x.innerHTML = art(j === bad ? G.bad : G.good); } });
          await sleep(1050);
        }
        if (alive) { left('PARCOURS PARFAIT !'); o.confetti(140); o.Snd.winBig(); await sleep(700); }
      },
      drop: async function () {
        var R = 8, dx = 84, dy = 40, h = '', i, j, cx = 640;
        for (i = 0; i < R; i++) for (j = 0; j <= i; j++) h += '<i class="bo-peg" style="left:' + (cx + (j - i / 2) * dx) + 'px;top:' + (42 + i * dy) + 'px"></i>';
        for (i = 0; i < 9; i++) h += '<div class="bo-slot q' + Math.abs(i - 4) + '" style="left:' + (cx + (i - 4) * dx) + 'px">' + short(money(DROP[i] / 5)) + '</div>';
        P.innerHTML = h + '<button class="bo-go bo-rel">LÂCHER</button>';
        for (var k = 5; k > 0; k--) {
          left('Encore <b>' + k + '</b>'); await choose('.bo-rel'); $('.bo-rel').disabled = true;
          var ball = document.createElement('div'); ball.className = 'bo-ball'; ball.innerHTML = art(G.a[0]); P.appendChild(ball);
          var pos = 0, x = cx, y = 42, kf = [{ transform: 'translate(' + x + 'px,-40px) rotate(0)', easing: 'ease-in' }, { transform: 'translate(' + x + 'px,18px) rotate(20deg)', easing: 'ease-out' }];
          for (i = 0; i < R; i++) {
            var rt = rnd() < .5 ? 0 : 1; pos += rt; var nx = x + (rt ? .5 : -.5) * dx;
            kf.push({ transform: 'translate(' + (x + nx) / 2 + 'px,' + (y + i * dy - 38) + 'px) rotate(' + (i * 70 + 50) * (rt ? 1 : -1) + 'deg)', easing: 'ease-in' });
            x = nx; kf.push({ transform: 'translate(' + x + 'px,' + (y + (i + 1) * dy - 24) + 'px) rotate(' + (i * 70 + 90) * (rt ? 1 : -1) + 'deg)', easing: 'ease-out' });
            setTimeout(function (i) { o.Snd.tone(500 + i * 70, .08, 'triangle', .1); }, 250 + i * 235, i);
          }
          var a = ball.animate(kf, { duration: 2150, fill: 'forwards' }); await a.finished;
          var s = $$('.bo-slot')[pos]; s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit'); ball.style.opacity = 0; ball.remove();
          (Math.abs(pos - 4) > 2 ? o.Snd.winMed() : o.Snd.coin()); add(money(DROP[pos] / 5), s); await sleep(250); $('.bo-rel').disabled = false;
        }
        left('Fini !');
      },
      race: async function () {
        var order = shuffle([0, 1, 2, 3], rnd), h = '', i; // order[i] = place du coureur i
        for (i = 0; i < 4; i++) h += '<button class="bo-lane" data-i="' + i + '"><span class="bo-run">' + art(G.a[i]) + '</span><em></em></button>';
        P.innerHTML = '<div class="bo-prz">' + RACE.map(function (v, i) { return '<span>' + (i + 1) + (i ? 'e' : 'er') + ' <b>' + short(money(v)) + '</b></span>'; }).join('') + '</div><div class="bo-track">' + h + '</div>';
        left('Choisis ton champion'); var b = await choose('.bo-lane'), me = +b.dataset.i; b.classList.add('mine');
        $$('.bo-lane').forEach(function (x) { x.disabled = true; });
        for (i = 3; i > 0; i--) { left('Départ dans <b>' + i + '</b>'); o.Snd.tone(440, .15, 'square', .09); await sleep(600); } left('C\'EST PARTI !'); o.Snd.tone(880, .4, 'square', .1);
        var gal = setInterval(function () { o.Snd.noise(.05, .12, 0, 300); }, 130);
        await Promise.all($$('.bo-run').map(function (r, i) {
          var end = 1000, dur = 4600 + order[i] * 420, a = .16 + rnd() * .16, c = .45 + rnd() * .16;
          return r.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + end * a + 'px)', offset: .25 }, { transform: 'translateX(' + end * c + 'px)', offset: .58 }, { transform: 'translateX(' + end + 'px)' }], { duration: dur, fill: 'forwards' }).finished.then(function () {
            $$('.bo-lane')[i].querySelector('em').textContent = (order[i] + 1) + (order[i] ? 'e' : 'er');
          });
        }));
        clearInterval(gal); left(order[me] === 0 ? 'VICTOIRE !' : 'Arrivé ' + (order[me] + 1) + 'e');
        if (order[me] === 0) { o.confetti(140); o.Snd.winBig(); } else o.Snd.winSmall();
        add(money(RACE[order[me]]), b);
      }
    };
    return (async function () {
      requestAnimationFrame(function () { el.classList.add('on'); });
      o.Snd.free(); await sleep(900);
      await T[G.t]();
      await sleep(1500); stopped = true; el.classList.remove('on'); el.removeEventListener('pointerdown', down);
      await sleep(450); el.innerHTML = ''; on = false;
      return total;
    })();
  }
  var api = { GAMES: GAMES, simulate: simulate, play: play, isOn: function () { return on; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ZBonus = api;
})(typeof window !== 'undefined' ? window : this);
