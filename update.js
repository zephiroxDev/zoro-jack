/* ZORO JACK - verification des mises a jour (GitHub)
   Pour publier une nouvelle version : change "version" dans version.json (depot GitHub)
   et remplace download/Zoro Jack.exe. Le jeu propose alors la mise a jour au demarrage. */
(function () {
  'use strict';
  var APP_VERSION = '1.0.3';
  var BASE = 'https://raw.githubusercontent.com/zephiroxDev/zoro-jack/main/';
  var DL = 'https://github.com/zephiroxDev/zoro-jack/raw/main/download/Zoro%20Jack.exe';
  function cmp(a, b) {
    a = String(a).split('.'); b = String(b).split('.');
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var x = parseInt(a[i] || 0, 10), y = parseInt(b[i] || 0, 10);
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }
  function show(v, notes) {
    var z = window.__zj; if (!z) return;
    if (z.modalOpen()) { setTimeout(function () { show(v, notes); }, 15000); return; }
    z.modal('<div class="box"><h2>MISE À JOUR</h2><p>Une nouvelle version de Zoro Jack est disponible : <b>' + v + '</b>' +
      (notes ? '<br>' + String(notes).replace(/[<>&]/g, '') : '') +
      '</p><button class="btn green" id="updGo">TÉLÉCHARGER</button> <button class="btn" id="updLater">PLUS TARD</button>' +
      '<p style="font-size:13px;opacity:.7;margin-top:10px">Si rien ne s\'ouvre, copie ce lien dans ton navigateur :<br>' + DL + '</p></div>');
    document.getElementById('updGo').onclick = function () { try { window.open(DL, '_blank'); } catch (e) { } };
    document.getElementById('updLater').onclick = function () { z.closeModal(); };
  }
  function check() {
    if (!window.fetch) return;
    fetch(BASE + 'version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.version && cmp(j.version, APP_VERSION) > 0) show(j.version, j.notes); })
      .catch(function () { });
  }
  function manual() {
    var z = window.__zj;
    function info(t) { z.modal('<div class="box"><h2>MISE À JOUR</h2><p>' + t + '</p><button class="btn green" id="updOk">OK</button></div>'); document.getElementById('updOk').onclick = z.closeModal; }
    info('Vérification en cours…');
    fetch(BASE + 'version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (cmp(j.version, APP_VERSION) > 0) show(j.version, j.notes);
        else info('Tu as la dernière version (' + APP_VERSION + ').');
      })
      .catch(function (e) { info('Impossible de contacter GitHub.<br><small>' + String(e && e.message || e).replace(/[<>&]/g, '') + '</small>'); });
  }
  window.__zjUpdate = { version: APP_VERSION, check: check, show: show, manual: manual };
  setTimeout(check, 9000);
})();
