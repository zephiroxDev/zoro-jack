/* Zoro Jack - salon des jeux (carrousel de couvertures, barre du bas, bonus) */
(function () {
  'use strict';
  var Z = window.__zj, T = window.JackpotThemes, C = window.CoverArt;
  var save = Z.save, $ = Z.$, fmt = Z.fmt, Snd = Z.Snd;
  var stage = $('stage');
  var CARD = 220, GAP = 28, STEP = CARD + GAP, VISIBLE = 4;

  /* ---------- ordre des jeux : celui de games.config.js ---------- */
  var order = T.ALL.slice();
  var N = order.length, MAXPOS = Math.max(0, N - VISIBLE);

  /* ---------- skyline ---------- */
  (function () {
    var s = '<svg viewBox="0 0 1280 330" preserveAspectRatio="none"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b070ff"/><stop offset="1" stop-color="#3a1a78"/></linearGradient></defs>';
    var x = -10, seed = 7;
    function r() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    while (x < 1290) {
      var w = 40 + r() * 60, h = 90 + r() * 190;
      s += '<rect x="' + x + '" y="' + (330 - h) + '" width="' + w + '" height="' + h + '" fill="url(#sk)" opacity="' + (0.5 + r() * 0.5) + '"/>';
      for (var wy = 330 - h + 10; wy < 322; wy += 16) for (var wx = x + 6; wx < x + w - 8; wx += 12) if (r() > 0.55) s += '<rect x="' + wx + '" y="' + wy + '" width="5" height="7" fill="#ffd6ff" opacity=".55"/>';
      x += w + 3;
    }
    $('skyline').innerHTML = s + '</svg>';
  })();

  /* ---------- carrousel ---------- */
  var track = $('lbTrack'), view = $('lbView'), pos = 0;
  order.forEach(function (g, idx) {
    var d = document.createElement('div');
    d.className = 'lb-card' + (g.soon ? ' soon' : '');
    d.innerHTML = '<div class="lb-head">JACKPOTS</div><div class="lb-cover"></div><div class="lb-star" data-id="' + g.id + '">★</div>' +
      (g.soon ? '<div class="lb-lock"><svg viewBox="0 0 30 34"><path d="M8 15 V10 a7 7 0 0 1 14 0 V15" fill="none" stroke="#ffd23c" stroke-width="3.5" stroke-linecap="round"/><rect x="3" y="14" width="24" height="18" rx="4" fill="#ffd23c" stroke="#8a5200" stroke-width="2"/><circle cx="15" cy="22" r="2.8" fill="#6b2500"/><rect x="13.8" y="23" width="2.4" height="5" rx="1" fill="#6b2500"/></svg></div>' : '');
    (function (cov) {
      if (!g.cover) { cov.innerHTML = C.make(g); return; }
      var im = new Image(); im.alt = ''; im.draggable = false;
      im.onerror = function () { cov.innerHTML = C.make(g); };   // image absente : couverture de remplacement
      im.src = g.cover; cov.appendChild(im);
    })(d.querySelector('.lb-cover'));
    var star = d.querySelector('.lb-star');
    function paintStar() { star.classList.toggle('on', save.favs.indexOf(g.id) >= 0); }
    paintStar();
    star.addEventListener('click', function (e) {
      e.stopPropagation(); Snd.init(); Snd.click();
      var k = save.favs.indexOf(g.id);
      if (k >= 0) save.favs.splice(k, 1); else save.favs.push(g.id);
      Z.persist(); paintStar();
    });
    d.addEventListener('click', function () {
      if (moved) return;
      Snd.init();
      if (g.soon) { Snd.click(); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); Z.toast(g.name + ' : arrive bientôt !'); return; }
      Snd.winSmall(); Z.enterGame(g.id);
    });
    track.appendChild(d);
  });

  function setPos(v, snap) {
    pos = Math.max(0, Math.min(MAXPOS, v));
    track.classList.toggle('snap', !!snap);
    track.style.transform = 'translateX(' + (-pos * STEP) + 'px)';
    var shown = Math.min(N, Math.round(pos) + VISIBLE);
    $('pgCount').textContent = shown + '/' + N;
    var tw = $('pgTrack').clientWidth || 500, thumbW = 120;
    $('pgThumb').style.left = (MAXPOS ? pos / MAXPOS * (tw - thumbW - 6) : 0) + 'px';
  }
  function go(dx) { Snd.init(); Snd.click(); setPos(Math.round(pos) + dx, true); }
  $('lbPrev').onclick = function () { go(-VISIBLE); };
  $('pgPrev').onclick = function () { go(-VISIBLE); };
  $('pgNext').onclick = function () { go(VISIBLE); };

  var moved = false, down = false, sx = 0, sp = 0;
  function scale() { return stage.getBoundingClientRect().width / 1280 || 1; }
  view.addEventListener('pointerdown', function (e) { down = true; moved = false; sx = e.clientX; sp = pos; });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = (e.clientX - sx) / scale();
    if (Math.abs(dx) > 8) { moved = true; view.classList.add('drag'); }
    if (moved) setPos(sp - dx / STEP, false);
  });
  window.addEventListener('pointerup', function () {
    if (!down) return; down = false; view.classList.remove('drag');
    if (moved) { setPos(Math.round(pos), true); setTimeout(function () { moved = false; }, 30); }
  });
  view.addEventListener('wheel', function (e) { e.preventDefault(); setPos(Math.round(pos) + (e.deltaY > 0 || e.deltaX > 0 ? 1 : -1), true); }, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (Z.mode() !== 'lobby' || Z.modalOpen()) return;
    if (e.code === 'ArrowRight') setPos(Math.round(pos) + 1, true);
    if (e.code === 'ArrowLeft') setPos(Math.round(pos) - 1, true);
  });
  var pgTrack = $('pgTrack');
  function pgSet(e) {
    var r = pgTrack.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    setPos(Math.round(f * MAXPOS), true);
  }
  pgTrack.addEventListener('click', pgSet);
  (function () {
    var dn = false;
    $('pgThumb').addEventListener('pointerdown', function (e) { dn = true; e.stopPropagation(); });
    window.addEventListener('pointermove', function (e) { if (dn) { var r = pgTrack.getBoundingClientRect(); setPos(Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * MAXPOS), false); } });
    window.addEventListener('pointerup', function () { if (dn) { dn = false; setPos(Math.round(pos), true); } });
  })();
  setPos(0, false);

  /* ---------- bonus : SCRATCH / VAULT / INBOX / WHEEL ---------- */
  var SCRATCH_COOL = 4 * 3600e3, WHEEL_COOL = 3 * 3600e3, VAULT_RATE = 1e6 / 60000, VAULT_CAP = 100e6, INBOX_EVERY = 30 * 60e3;
  if (!save.vaultAt) { save.vaultAt = Date.now(); }
  if (!save.inbox || !save.inbox.list) {
    save.inbox = { at: Date.now(), n: 5, list: [
      { t: 'Cadeau de bienvenue', a: 15e6 }, { t: 'Bonus famille', a: 20e6 }, { t: 'Cadeau du jour', a: 10e6 },
      { t: 'Super bonus', a: 30e6 }, { t: 'Merci d\'être là !', a: 12e6 }] };
  }
  Z.persist();
  var MAILS = ['Cadeau surprise', 'Bonus du week-end', 'Petit coup de pouce', 'Jetons offerts', 'Bonus chanceux', 'Cadeau des grands-parents'];
  function inboxTick() {
    var ib = save.inbox, now = Date.now();
    while (now - ib.at >= INBOX_EVERY && ib.list.length < 12) {
      ib.at += INBOX_EVERY; ib.n++;
      ib.list.push({ t: MAILS[ib.n % MAILS.length], a: [8e6, 10e6, 12e6, 15e6, 25e6][ib.n % 5] });
    }
    if (ib.list.length >= 12 && now - ib.at >= INBOX_EVERY) ib.at = now;
    Z.persist();
  }
  function vaultAmt() { return Math.min(VAULT_CAP, Math.floor((Date.now() - save.vaultAt) * VAULT_RATE)); }
  function hms(ms) {
    ms = Math.max(0, ms); var h = Math.floor(ms / 3600e3), m = Math.floor(ms % 3600e3 / 60e3), s = Math.floor(ms % 60e3 / 1000);
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function mmss(ms) { ms = Math.max(0, ms); var m = Math.floor(ms / 60e3), s = Math.floor(ms % 60e3 / 1000); return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function badge(id, txt) { var e = $(id); e.style.display = txt ? 'block' : 'none'; if (txt) e.textContent = txt; e.parentNode.classList.toggle('ready', !!txt); }

  function tick() {
    var now = Date.now();
    inboxTick();
    var sc = now - save.scratchAt >= SCRATCH_COOL;
    badge('bgScratch', sc ? '1' : '');
    badge('bgVault', vaultAmt() >= 10e6 ? '!' : '');
    badge('bgInbox', save.inbox.list.length ? String(save.inbox.list.length) : '');
    badge('bgDaily', save.dailyLast !== Z.today() ? '!' : '');
    var dl = now - save.dealAt >= Z.DEAL_COOL;
    badge('bgDeal', dl ? '!' : '');
    var wl = save.wheelAt + WHEEL_COOL - now;
    $('lbWheel').classList.toggle('ready', wl <= 0);
    $('whLbl').textContent = wl <= 0 ? 'TOURNE ET GAGNE JUSQU\'À' : 'GAGNE JUSQU\'À';
    $('whAmt').textContent = fmt(250e6);
    $('whTime').textContent = wl <= 0 ? 'TOUR GRATUIT PRÊT !' : 'in ' + hms(wl);
    headerTick(wl);
    var sl = save.shopAt + Z.SHOP_COOL - now;
    $('tShop').textContent = sl <= 0 ? 'GRATUIT !' : mmss(sl);
    $('upCoins').classList.toggle('ready', sl <= 0);
    var d = new Date(), mid = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d;
    $('tDaily').textContent = save.dailyLast !== Z.today() ? 'PRÊT' : hms(mid).slice(0, 5).replace(':', 'h') + 'm';
    $('upLvl').classList.toggle('ready', save.dailyLast !== Z.today());
    var dd = save.dealAt + Z.DEAL_COOL - now;
    $('tDeal').textContent = dd <= 0 ? 'GRATUIT' : mmss(dd);
  }
  tick(); setInterval(tick, 1000);

  /* en-tete du jeu : bonus quotidien ou roue, avec compte a rebours */
  function headerTick(wl) {
    var dailyReady = save.dailyLast !== Z.today();
    $('wLbl').textContent = dailyReady ? 'BONUS DU JOUR' : 'ROUE';
    $('wTime').textContent = dailyReady ? 'PRÊT !' : (wl <= 0 ? 'LANCER !' : hms(wl));
    $('wheelBtn').classList.toggle('ready', dailyReady || wl <= 0);
  }
  function click(fn) { return function () { Snd.init(); Snd.click(); fn(); }; }
  $('upCoins').onclick = click(function () { Z.giftModal('FREE COINS', 'Un cadeau toutes les 10 minutes !', 25e6, 'shopAt', Z.SHOP_COOL); });
  $('upLvl').onclick = click(Z.dailyModal);
  $('multTimer').onclick = click(Z.dealModal);
  $('lbDaily').onclick = click(Z.dailyModal);
  $('lbDeal').onclick = click(Z.dealModal);
  $('lbDotsL').onclick = click(Z.menuModal);
  $('lbDotsR').onclick = click(function () {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {}
  });

  /* --- SCRATCH --- */
  function scratchModal() {
    var left = save.scratchAt + SCRATCH_COOL - Date.now();
    if (left > 0) {
      Z.modal('<div class="box"><h2>CARTE À GRATTER</h2><p>Prochaine carte dans ' + hms(left) + '</p><button class="btn grey small2" id="mNo">CLOSE</button></div>');
      $('mNo').onclick = Z.closeModal; return;
    }
    var prizes = [10e6, 15e6, 20e6, 25e6, 40e6, 50e6, 100e6, 250e6], w = [22, 22, 18, 14, 10, 8, 4, 2], tot = 0, r, amt = prizes[0], k;
    w.forEach(function (x) { tot += x; }); r = Math.random() * tot;
    for (k = 0; k < prizes.length; k++) { r -= w[k]; if (r <= 0) { amt = prizes[k]; break; } }
    Z.modal('<div class="box"><h2>CARTE À GRATTER</h2><p>Gratte les 3 cases pour révéler ton gain !</p><div class="scratch-grid"><button class="scr">GRATTE</button><button class="scr">GRATTE</button><button class="scr">GRATTE</button></div><button class="btn green" id="mOk" disabled>RÉCUPÉRER</button></div>');
    var opened = 0, parts = [Math.round(amt / 3), Math.round(amt / 3), amt - 2 * Math.round(amt / 3)], cells = document.querySelectorAll('.scr');
    Array.prototype.forEach.call(cells, function (c, i) {
      c.onclick = function () {
        if (c.classList.contains('open')) return; Snd.init(); Snd.coin && Snd.coin();
        c.classList.add('open'); c.innerHTML = '<b>' + Z.shortM(parts[i]) + '</b>'; opened++; Z.sparkles(640, 340, 12);
        if (opened === 3) { $('mOk').disabled = false; Snd.winSmall(); }
      };
    });
    $('mOk').onclick = function () { if (opened < 3) return; save.scratchAt = Date.now(); Z.persist(); Z.closeModal(); tick(); Z.reward(amt, 'CARTE À GRATTER'); };
  }
  $('lbScratch').onclick = click(scratchModal);

  /* --- VAULT --- */
  function vaultModal() {
    function render() {
      var a = vaultAmt(), pct = a / VAULT_CAP * 100;
      Z.modal('<div class="box"><h2>VAULT</h2>' + Z.bigAmount(a) + '<div class="vault-bar"><i style="width:' + pct + '%"></i></div><p>Le coffre se remplit tout seul (1M par minute, 100M max).</p>' +
        '<button class="btn green" id="mOk"' + (a < 1e6 ? ' disabled' : '') + '>RÉCUPÉRER</button><button class="btn grey small2" id="mNo">CLOSE</button></div>');
      $('mNo').onclick = Z.closeModal;
      $('mOk').onclick = function () { var x = vaultAmt(); if (x < 1e6) return; save.vaultAt = Date.now(); Z.persist(); Z.closeModal(); tick(); Z.reward(x, 'COFFRE'); };
    }
    render();
  }
  $('lbVault').onclick = click(vaultModal);

  /* --- INBOX --- */
  function inboxModal() {
    var list = save.inbox.list;
    if (!list.length) { Z.modal('<div class="box"><h2>INBOX</h2><p>Aucun message pour l\'instant. Un nouveau cadeau arrive toutes les 30 minutes !</p><button class="btn small2" id="mNo">CLOSE</button></div>'); $('mNo').onclick = Z.closeModal; return; }
    var rows = list.map(function (m, i) {
      return '<div class="mail"><span class="mi">✉️</span><div class="mt">' + m.t + '<small>' + fmt(m.a) + '</small></div><button class="btn green" data-i="' + i + '">RÉCUPÉRER</button></div>';
    }).join('');
    Z.modal('<div class="box wide"><h2>INBOX</h2><div class="inbox-list">' + rows + '</div><button class="btn" id="mAll">TOUT RÉCUPÉRER</button><button class="btn grey small2" id="mNo">CLOSE</button></div>');
    $('mNo').onclick = Z.closeModal;
    Array.prototype.forEach.call(document.querySelectorAll('.mail .btn'), function (b) {
      b.onclick = function () {
        var m = list.splice(+b.getAttribute('data-i'), 1)[0]; Z.persist(); Z.closeModal(); tick(); Z.reward(m.a, 'CADEAUX');
      };
    });
    $('mAll').onclick = function () {
      var sum = 0; list.forEach(function (m) { sum += m.a; }); save.inbox.list = []; Z.persist(); Z.closeModal(); tick(); Z.reward(sum, 'CADEAUX');
    };
  }
  $('lbInbox').onclick = click(inboxModal);

  /* --- LUCKY WHEEL --- */
  var WP = [10e6, 25e6, 15e6, 50e6, 20e6, 100e6, 12e6, 40e6, 30e6, 250e6, 18e6, 75e6];
  var WW = [14, 9, 12, 5, 11, 2, 13, 6, 8, 1, 12, 3];
  var WCOL = ['#ff4d6d', '#ffd23c', '#3ad46a', '#34b4ff', '#b05cff', '#ff9d2e'];
  var spinning = false;
  function wheelModal() {
    var left = save.wheelAt + WHEEL_COOL - Date.now();
    if (left > 0) { Z.modal('<div class="box"><h2>ROUE DE LA CHANCE</h2><p>Prochain tour gratuit dans ' + hms(left) + '</p><button class="btn grey small2" id="mNo">CLOSE</button></div>'); $('mNo').onclick = Z.closeModal; return; }
    var grad = WP.map(function (v, i) { return WCOL[i % 6] + ' ' + (i * 30) + 'deg ' + ((i + 1) * 30) + 'deg'; }).join(',');
    var labels = WP.map(function (v, i) { return '<i style="transform:rotate(' + (i * 30 + 15) + 'deg)"><span>' + Z.shortM(v).replace('.0', '') + '</span></i>'; }).join('');
    Z.modal('<div class="box"><h2>ROUE DE LA CHANCE</h2><div class="wheel-wrap"><div class="wheel-ptr"></div><div class="wheel" id="wheel" style="background:conic-gradient(' + grad + ')">' + labels + '</div><div class="wheel-hub"></div></div><button class="btn green" id="mSpin">LANCER !</button><button class="btn grey small2" id="mNo">CLOSE</button></div>');
    $('mNo').onclick = function () { if (!spinning) Z.closeModal(); };
    $('mSpin').onclick = function () {
      if (spinning) return; spinning = true; Snd.init(); $('mSpin').disabled = true;
      var tot = 0, r, idx = 0; WW.forEach(function (x) { tot += x; }); r = Math.random() * tot;
      for (var k = 0; k < WW.length; k++) { r -= WW[k]; if (r <= 0) { idx = k; break; } }
      save.wheelAt = Date.now(); Z.persist();
      var w = $('wheel'), rot = 360 * 6 - (idx * 30 + 15) + (Math.random() * 16 - 8);
      void w.offsetWidth; w.classList.add('go'); w.style.transform = 'rotate(' + rot + 'deg)';
      var t = setInterval(function () { Snd.tick && Snd.tick(); }, 140);
      setTimeout(function () {
        clearInterval(t); spinning = false; Snd.winBig && Snd.winBig(); Z.sparkles(640, 330, 30);
        setTimeout(function () { Z.closeModal(); tick(); Z.reward(WP[idx], 'ROUE DE LA CHANCE'); }, 900);
      }, 5400);
    };
  }
  $('lbWheel').onclick = click(wheelModal);
  $('wheelBtn').onclick = click(function () { if (save.dailyLast !== Z.today()) Z.dailyModal(); else wheelModal(); });

  window.__lobby = { setPos: setPos, count: N, order: order };
})();
