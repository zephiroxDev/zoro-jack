/* ZORO JACK - mises a jour automatiques (GitHub) + nouveautes
   Au lancement : si une version plus recente existe sur GitHub, le jeu est bloque, telecharge
   le nouvel .exe, remplace l'ancien puis se relance tout seul.
   Pour publier : remplacer download/Zoro Jack.exe et augmenter "version" dans version.json. */
(function () {
  'use strict';
  var APP_VERSION = '1.2.2';
  var BASE = 'https://raw.githubusercontent.com/zephiroxDev/zoro-jack/main/';
  var DL = 'https://github.com/zephiroxDev/zoro-jack/raw/main/download/Zoro%20Jack.exe';
  var DL_PAGE = 'https://github.com/zephiroxDev/zoro-jack/raw/main/download/Zoro%20Jack.exe';
  var blocked = false, ready = false;

  function cmp(a, b) {
    a = String(a).split('.'); b = String(b).split('.');
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var x = parseInt(a[i] || 0, 10), y = parseInt(b[i] || 0, 10);
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }
  function esc(s) { return String(s).replace(/[<>&]/g, ''); }
  function native() { // apres un rechargement de page, le jeton n'est plus que dans sessionStorage
    var t = window.NL_TOKEN; try { t = t || sessionStorage.getItem('NL_TOKEN'); } catch (e) { }
    return !!(window.Neutralino && window.NL_PORT && t);
  }
  function init() { if (ready) return; try { Neutralino.init(); ready = true; } catch (e) { } }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  /* ---------- ecran bloquant ---------- */
  var ov = null;
  function overlay(html) {
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'zjUpd';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#4a1a8a,#14052e);display:flex;align-items:center;justify-content:center;font-family:inherit;color:#fff;text-align:center';
      document.body.appendChild(ov);
    }
    ov.innerHTML = '<div style="max-width:620px;padding:28px 34px;border:4px solid #ffd54a;border-radius:26px;background:rgba(40,10,90,.92)">' + html + '</div>';
  }
  function btn(id, txt, green) {
    return '<button id="' + id + '" class="btn ' + (green ? 'green' : 'grey') + '" style="margin:8px 6px;min-width:190px;font-size:22px;padding:10px 18px">' + txt + '</button>';
  }
  function closeOverlay() { if (ov && ov.parentNode) ov.parentNode.removeChild(ov); ov = null; }

  /* ---------- installation ---------- */
  function b64utf16(s) {
    var bin = '';
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); bin += String.fromCharCode(c & 255, c >> 8); }
    return btoa(bin);
  }
  function ps(script) { return 'powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -EncodedCommand ' + b64utf16(script); }

  function manualScreen(v, why) {
    overlay('<h1 style="font-size:34px;margin:0 0 10px">MISE À JOUR OBLIGATOIRE</h1>' +
      '<p style="font-size:20px">La version <b>' + esc(v) + '</b> est disponible.<br>' + (why ? '<small style="opacity:.8">' + esc(why) + '</small><br>' : '') +
      'Télécharge-la, remplace l\'ancien fichier puis relance le jeu.</p>' +
      btn('updDl', 'TÉLÉCHARGER', true) + btn('updRetry', 'RÉESSAYER', false) +
      '<p style="font-size:13px;opacity:.7">' + DL + '</p>');
    document.getElementById('updDl').onclick = function () { try { window.open(DL, '_blank'); } catch (e) { } };
    document.getElementById('updRetry').onclick = function () { install(v, true); };
  }

  /* Echec dans l'appli : jamais de telechargement a la main, le jeu reessaie lui-meme. */
  var tries = 0, retryT = 0;
  function retryScreen(v, why, wait, again) {
    clearInterval(retryT);
    overlay('<h1 style="font-size:34px;margin:0 0 10px">MISE À JOUR</h1>' +
      '<p style="font-size:21px">' + (wait ? 'Petit souci de connexion.<br>Nouvel essai tout seul dans <b id="updSec">' + wait + '</b> s…'
        : 'La mise à jour n\'a pas pu remplacer le jeu.<br>Appuie sur RÉESSAYER. Si ça recommence, appelle Iloan.') + '</p>' +
      btn('updRetry', 'RÉESSAYER', true) + (again ? btn('updBack', 'RETOUR AU JEU', false) : '') +
      '<p style="font-size:13px;opacity:.6">' + esc(why || '').slice(0, 200) + '</p>');
    function go() { clearInterval(retryT); if (again) again(); else install(v, true); }
    document.getElementById('updRetry').onclick = go;
    if (again) document.getElementById('updBack').onclick = function () { clearInterval(retryT); closeOverlay(); };
    if (wait) retryT = setInterval(function () {
      wait--; var e = document.getElementById('updSec'); if (e) e.textContent = wait;
      if (wait <= 0) go();
    }, 1000);
  }

  function install(v, force) {
    blocked = true;
    if (!native()) { manualScreen(v, 'Mise à jour automatique indisponible ici.'); return; }
    init();
    var key = 'zj_upd_try', st = {};
    try { st = JSON.parse(lsGet(key) || '{}'); } catch (e) { }
    if (st.v === v && st.n >= 3 && !force) { retryScreen(v, 'Remplacement du fichier impossible (' + st.n + ' essais).', 0); return; }
    overlay('<h1 style="font-size:34px;margin:0 0 10px">MISE À JOUR</h1><p style="font-size:22px" id="updMsg">Téléchargement de la version ' + esc(v) + '…</p>' +
      '<p style="font-size:15px;opacity:.75">Ne ferme pas le jeu, il va se relancer tout seul.</p>');
    var dl = '$ErrorActionPreference="Stop";$ProgressPreference="SilentlyContinue";' +
      '[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12;' +
      '$t=Join-Path $env:TEMP "ZoroJack_update.exe";if(Test-Path $t){Remove-Item $t -Force};' +
      'Invoke-WebRequest -Uri "' + DL + '" -OutFile $t -UseBasicParsing;' +
      '$s=(Get-Item $t).Length;if($s -lt 5000000){throw "fichier trop petit"};Write-Output "OK:$s"';
    Neutralino.os.execCommand(ps(dl)).then(function (r) {
      if (!r || String(r.stdOut).indexOf('OK:') < 0) throw new Error((r && (r.stdErr || r.stdOut)) || 'téléchargement échoué');
      /* on ne compte que les remplacements tentes, pas les coupures Internet */
      lsSet(key, JSON.stringify({ v: v, n: (st.v === v ? st.n : 0) + 1 }));
      document.getElementById('updMsg').textContent = 'Installation… le jeu va se relancer.';
      var pid = window.NL_PID || 0;
      var sw = '$ErrorActionPreference="SilentlyContinue";$p=' + pid + ';$t=Join-Path $env:TEMP "ZoroJack_update.exe";' +
        '$exe=(Get-Process -Id $p).Path;Wait-Process -Id $p -Timeout 40;Start-Sleep -Milliseconds 800;' +
        'for($i=0;$i -lt 40;$i++){try{Copy-Item $t $exe -Force -ErrorAction Stop;break}catch{Start-Sleep -Milliseconds 500}};' +
        'Start-Process -FilePath $exe;Remove-Item $t -Force';
      return Neutralino.os.execCommand('cmd /c start "" /B ' + ps(sw), { background: true });
    }).then(function () {
      setTimeout(function () { Neutralino.app.exit(); }, 1500);
    }).catch(function (e) {
      tries++;
      retryScreen(v, 'Erreur : ' + (e && (e.message || e.code) || e), Math.min(60, 5 * tries));
    });
  }

  /* ---------- verification ---------- */
  function fetchVersion() {
    return fetch(BASE + 'version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function check() {
    if (!window.fetch) return;
    fetchVersion().then(function (j) {
      if (j && j.version && cmp(j.version, APP_VERSION) > 0) install(j.version, false);
    }).catch(function () { /* hors ligne : on laisse jouer */ });
  }
  /* bouton FORCER : un seul clic, sans question ni telechargement a la main */
  function force() {
    window.__zj.closeModal();
    overlay('<h1 style="font-size:30px">VÉRIFICATION…</h1>');
    fetchVersion().then(function (j) { install(j.version || APP_VERSION, true); })
      .catch(function (e) { retryScreen(APP_VERSION, e && e.message || e, 10, force); });
  }
  /* jeu laisse ouvert : il cherche une nouvelle version toutes les 10 minutes et l'installe
     des que le joueur est au salon, jamais au milieu d'une partie */
  var pending = null;
  function calm() { var z = window.__zj; return !!z && z.mode() === 'lobby' && !z.modalOpen(); }
  function watch() {
    if (blocked || pending || !native()) return;
    fetchVersion().then(function (j) { if (j && j.version && cmp(j.version, APP_VERSION) > 0) pending = j.version; }).catch(function () { });
  }
  setInterval(watch, 10 * 60 * 1000);
  setInterval(function () { if (pending && !blocked && calm()) { var v = pending; pending = null; install(v, false); } }, 4000);

  /* ---------- nouveautes apres une mise a jour ---------- */
  function showNews() {
    var z = window.__zj, N = window.ZJ_NEWS || {};
    var seen = lsGet('zj_seen_version');
    if (seen === APP_VERSION) return;
    var items = N[APP_VERSION];
    if (!items || !items.length) { lsSet('zj_seen_version', APP_VERSION); return; }
    if (blocked || !z) return;
    if (z.modalOpen() || z.mode() !== 'lobby') { setTimeout(showNews, 2500); return; } /* jamais pendant une partie */
    var li = items.map(function (t) { return '<li style="margin:7px 0">' + esc(t) + '</li>'; }).join('');
    z.modal('<div class="box" style="max-width:640px"><h2>NOUVEAUTÉS<br>VERSION ' + APP_VERSION + '</h2>' +
      '<ul style="text-align:left;font-size:19px;line-height:1.25;padding-left:24px;margin:10px 0">' + li + '</ul>' +
      '<button class="btn green" id="newsOk">SUPER !</button></div>');
    document.getElementById('newsOk').onclick = function () { lsSet('zj_seen_version', APP_VERSION); z.closeModal(); };
  }

  function manual() {
    var z = window.__zj;
    function info(t) { z.modal('<div class="box"><h2>MISE À JOUR</h2><p>' + t + '</p><button class="btn green" id="updOk">OK</button></div>'); document.getElementById('updOk').onclick = z.closeModal; }
    info('Vérification en cours…');
    fetchVersion().then(function (j) {
      if (cmp(j.version, APP_VERSION) > 0) { z.closeModal(); install(j.version, false); }
      else info('Tu as la dernière version (' + APP_VERSION + ').');
    }).catch(function (e) { info('Impossible de contacter GitHub.<br><small>' + esc(e && e.message || e) + '</small>'); });
  }

  var spVer = document.querySelector('.sp-ver');
  if (spVer) spVer.textContent = APP_VERSION;

  window.__zjUpdate = { version: APP_VERSION, check: check, manual: manual, force: force, install: install, isBlocked: function () { return blocked; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  setTimeout(showNews, 7000);
})();
