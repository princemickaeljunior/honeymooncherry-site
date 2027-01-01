<?php
/* HoneymoonCherry — serveur du site : pièces d'identité, e-mails, suppression de comptes, tableau de bord du directeur.
   À placer dans site. Le dossier privé hc_prive se crée tout seul à côté de public_html.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste. */
define('HC', 1);
ini_set('display_errors', '0');
require __DIR__ . '/mails.php'; require __DIR__ . '/socle.php'; require __DIR__ . '/contenus.php';
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex, nofollow'); header('X-Content-Type-Options: nosniff');

const DELAI = 7; // jours avant la suppression d'un compte créateur
function txt($x, $n) { $x = is_string($x) ? preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $x) : ''; return mb_substr(trim((string)$x), 0, $n); }
function mail_info($r) { return $r === true ? ['mail' => true] : ['mail' => false, 'mailErr' => $r]; }

function action($d) {
  $a = (string)($d['a'] ?? '');
  if ($a === 'menage') { menage(); return []; }
  if ($a === 'visite') { visite((string)($d['p'] ?? '')); return []; }
  if ($a === 'libre') { /* inscription : pseudo ou e-mail déjà pris ? Le nombre d'essais est limité pour que personne ne puisse lister les inscrits */
    $q = $d['q'] ?? ''; $v = trim((string)($d['v'] ?? '')); $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if ($q === 'mail') { $v = strtolower($v); if (strlen($v) > 200 || !filter_var($v, FILTER_VALIDATE_EMAIL)) stop('demande'); limite('lm-' . $ip, 15); return ['libre' => empty(google(U_AUTH . ':lookup', 'POST', ['email' => [$v]])['users'])]; }
    if ($q !== 'name' || !preg_match('/^[a-zA-Z0-9._-]{3,20}$/D', $v)) stop('demande');
    limite('ln-' . $ip, 80);
    $pris = fn($n) => preg_match('/admin|moderat|honeymoon|support|officiel|official|directeur|director/i', $n) || preg_match('/^\.+$|^__.*__$/', $n) || google(U_BASE . '/usernames/' . strtolower($n), 'GET', null, [200, 404]) !== null;
    if (!$pris($v)) return ['libre' => true];
    $b = substr(preg_replace('/[^a-zA-Z]+$/', '', preg_replace('/admin|moderat\w*|honeymoon|support|officiel|official|directeur|director/i', '', $v)), 0, 15); if (strlen($b) < 2) $b = 'Star'; $o = [];
    foreach ([$b . random_int(20, 98), $b . '_' . random_int(20, 98), $b . date('Y'), $b . random_int(100, 999), $b . '.' . random_int(100, 999)] as $n) if (count($o) < 3 && !in_array($n, $o, true) && !$pris($n)) $o[] = $n;
    return ['libre' => false, 'idees' => $o];
  }
  /* e-mail vérifié AVANT de créer le compte : un code à 6 chiffres, 15 minutes, 5 essais */
  if ($a === 'code' || $a === 'codeok') {
    $to = strtolower(txt($d['mail'] ?? '', 200)); if (!filter_var($to, FILTER_VALIDATE_EMAIL)) stop('demande');
    $f = 'codes/' . hash('sha256', $to); $ip = $_SERVER['REMOTE_ADDR'] ?? ''; $l = ($d['lang'] ?? '') === 'fr' ? 'fr' : 'en';
    if ($a === 'code') {
      limite('ci-' . $ip, 12); limite('cm-' . $to, 5); limite('ctous', 400);
      if (empty($d['deja']) && !empty(google(U_AUTH . ':lookup', 'POST', ['email' => [$to]])['users'])) stop('pris', 409);
      $c = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
      ecrire($f, json_encode(['h' => password_hash($c, PASSWORD_DEFAULT), 'fin' => time() + 900, 'n' => 0]));
      $m = poste($to, 'code', $l, ['nom' => txt($d['nom'] ?? '', 20), 'code' => $c]); if ($m !== true) stop('mail_' . $m, 502); return ['mail' => true];
    }
    limite('co-' . $ip, 60); $j = lire_json($f);
    if (empty($j['h']) || $j['fin'] < time()) stop('code_fini'); if ($j['n'] >= 5) stop('code_trop', 429);
    $j['n']++; ecrire($f, json_encode($j));
    if (!password_verify(preg_replace('/\D/', '', (string)($d['code'] ?? '')), $j['h'])) stop('code_faux');
    $k = bin2hex(random_bytes(24)); ecrire($f, json_encode(['ok' => hash('sha256', $k), 'fin' => time() + 3600])); return ['preuve' => $k];
  }
  if ($a === 'oubli') { /* sans connexion : la réponse ne dit jamais si l'e-mail existe */
    $to = strtolower(txt($d['mail'] ?? '', 200)); if (!filter_var($to, FILTER_VALIDATE_EMAIL)) stop('demande');
    limite('oi-' . ($_SERVER['REMOTE_ADDR'] ?? ''), 10); limite('om-' . $to, 3);
    $l = ($d['lang'] ?? '') === 'fr' ? 'fr' : 'en'; $x = lien('PASSWORD_RESET', $to, $l);
    return $x ? mail_info(poste($to, 'oubli', $l, ['lien' => $x])) : ['mail' => true];
  }
  $c = contenus_action($a, $d); if ($c !== null) return $c;
  $u = qui($d['t'] ?? ''); $uid = $u['uid']; $lang = ($d['lang'] ?? '') === 'fr' ? 'fr' : 'en'; $nom = txt($d['nom'] ?? '', 20);

  /* ---------- la personne connectée ---------- */
  if ($a === 'bienvenue') { limite("bv-$uid", 1); return mail_info(poste($u['email'], 'bienvenue', $lang, ['nom' => $nom, 'type' => 'member'])); }
  if ($a === 'prouve') { /* le code était bon : l'e-mail du compte est marqué comme confirmé */
    $f = 'codes/' . hash('sha256', strtolower($u['email'])); $j = lire_json($f);
    if (empty($j['ok']) || $j['fin'] < time() || !hash_equals($j['ok'], hash('sha256', (string)($d['preuve'] ?? '')))) stop('code_fini');
    google(U_AUTH . ':update', 'POST', ['localId' => $uid, 'emailVerified' => true]); @unlink(prive($f)); return [];
  }
  if ($a === 'etat') return photos($uid);
  if ($a === 'photo') {
    limite("ph-$uid", 20);
    $q = $d['q'] ?? ''; if (!in_array($q, ['piece', 'selfie'], true)) stop('demande');
    $img = base64_decode((string)($d['img'] ?? ''), true); $i = $img ? @getimagesizefromstring($img) : false;
    if (!$i || $i[2] !== IMAGETYPE_JPEG || strlen($img) > 4000000 || $i[0] < 300 || $i[1] < 200) stop('image');
    photo_garde($uid, $q, $img); return photos($uid);
  }
  if ($a === 'envoi') { $p = photos($uid); if (!$p['piece'] || !$p['selfie']) stop('photos'); limite("en-$uid", 3); return $p + mail_info(poste($u['email'], 'recue', $lang, ['nom' => $nom])); }
  if ($a === 'partir' || $a === 'rester') {
    if (in_array($u['email'], EQUIPE, true)) stop('equipe', 403);
    $f = fiche($uid);
    if ($a === 'rester') { if ($f) change($uid, ['bye' => null]); return []; }
    if ($u['auth'] < time() - 600) stop('motdepasse', 401);
    $why = txt($d['motif'] ?? '', 120); $mot = txt($d['mot'] ?? '', 600);
    if ($f && ($f['type'] ?? '') === 'creator') {
      if ($why === '') stop('motif');
      $due = time() + DELAI * 86400; change($uid, ['bye' => ['why' => $why, 'text' => $mot, 'at' => utc(time()), 'due' => utc($due)]]);
      return ['due' => $due] + mail_info(poste($u['email'], 'depart', $lang, ['nom' => $f['name'] ?? '', 'date' => jour($due, $lang)]));
    }
    efface($uid, $f ?: [], $u['email']); journal('depart', ['uid' => $uid, 'motif' => $why]);
    return ['fini' => true] + mail_info(poste($u['email'], 'aurevoir', $lang, ['nom' => $f['name'] ?? $nom]));
  }

  /* ---------- le directeur seulement ---------- */
  if ($u['email'] !== DIRECTEUR) stop('interdit', 403);
  if ($a === 'cle') {
    $k = json_decode((string)($d['cle'] ?? ''), true);
    if (!is_array($k) || ($k['type'] ?? '') !== 'service_account' || ($k['project_id'] ?? '') !== PROJET || empty($k['private_key']) || empty($k['client_email'])) stop('cle_mauvaise');
    acces($k); ecrire('cle-firebase.json', json_encode($k)); @unlink(prive('acces.json')); journal('cle installee'); return [];
  }
  if ($a === 'liste') {
    if (!cle()) return ['cle' => false];
    menage(); $ag = ages(); $f = tous('hc_comptes'); $mem = tous('members'); $o = []; $p = '';
    do {
      $j = google(U_AUTH . ':batchGet?maxResults=500' . ($p ? '&nextPageToken=' . urlencode($p) : ''));
      foreach ($j['users'] ?? [] as $x) {
        if (empty($x['email']) || in_array(strtolower($x['email']), EQUIPE, true)) continue;
        $i = $x['localId']; $y = $f[$i] ?? null; $m = $mem[$i] ?? null;
        $o[] = ['uid' => $i, 'email' => $x['email'], 'mailOk' => !empty($x['emailVerified']), 'le' => (int)(((int)($x['createdAt'] ?? 0)) / 1000), 'vu' => (int)(((int)($x['lastLoginAt'] ?? 0)) / 1000),
          'name' => $y['name'] ?? $m['username'] ?? $x['displayName'] ?? '', 'type' => $y['type'] ?? ($m ? 'member' : 'ancien'), 'status' => $y['status'] ?? 'ok', 'fiche' => $y !== null,
          'birth' => $y['birth'] ?? null, 'land' => $y['land'] ?? '', 'tel' => $y['tel'] ?? '', 'lang' => $y['lang'] ?? 'en', 'answers' => (object)($y['answers'] ?? []), 'until' => $y['until'] ?? null, 'why' => $y['why'] ?? null, 'bye' => $y['bye'] ?? null, 'verif' => $y['verif'] ?? null, 'photos' => photos($i), 'x' => $ag[$i] ?? null];
      }
      $p = $j['nextPageToken'] ?? '';
    } while ($p && !empty($j['users']));
    return ['cle' => true, 'comptes' => $o, 'visites' => (object)(lire_json('visites.json')['jours'] ?? []), 'ventes' => lire_json('ventes.json'), 'signalements' => signalements()]; /* ventes : vide tant que la vente n'existe pas sur le site */
  }
  if ($a === 'modeles') { $o = []; foreach (modeles() as $k => $m) $o[] = ['k' => $k, 'nom' => $m[0], 'quand' => $m[1], 'fr' => $m['fr'], 'en' => $m['en']]; return ['modeles' => $o]; }
  if ($a === 'apercu' || $a === 'modele') {
    $k = (string)($d['k'] ?? ''); $l = $lang; $b = modeles(); if (!isset($b[$k])) stop('demande');
    $m = $b[$k][$l]; if (isset($d['m']) && is_array($d['m'])) { $m = [txt($d['m'][0] ?? '', 150), txt($d['m'][1] ?? '', 150), txt($d['m'][2] ?? '', 4000), txt($d['m'][3] ?? '', 60)]; if ($m[0] === '' || $m[1] === '' || $m[2] === '') stop('vide'); }
    if ($a === 'modele') { $s = lire_json('modeles.json'); $s[$k][$l] = $m; ecrire('modeles.json', json_encode($s, JSON_UNESCAPED_UNICODE)); return []; }
    $ex = ['nom' => 'Prénom', 'motif' => $l === 'fr' ? 'le motif choisi' : 'the chosen reason', 'mot' => $l === 'fr' ? 'Ton mot personnel, si tu en ajoutes un.' : 'Your personal note, if you add one.', 'date' => jour(time() + 7 * 86400, $l), 'code' => $k === 'code' ? '482913' : ''];
    foreach (['nom', 'motif', 'mot'] as $z) if (isset($d[$z])) $ex[$z] = txt($d[$z], 4000);
    [$ob, $html] = mail_fait($m, $l, $ex, $b[$k][2]); return ['objet' => $ob, 'html' => $html];
  }

  /* signalements : « rien à signaler », ou retirer le contenu (la personne reçoit le motif) */
  $sig = !empty($d['sig']) ? sig_un($d['sig']) : null;
  if ($a === 'sig_rien') { /* m198 : la personne qui a signalé reçoit un e-mail « rien n'enfreint les règles » */
    if (!$sig) stop('demande'); sig_rien($sig); journal('signalement rien', ['sig' => $sig['id']]);
    $de = (string)($sig['de'] ?? ''); if (!uid_ok($de)) return [];
    try { $r = google(U_AUTH . ':lookup', 'POST', ['localId' => [$de]]); } catch (Throwable $e) { return ['mail' => false, 'mailErr' => 'envoi']; }
    $to = strtolower($r['users'][0]['email'] ?? ''); if ($to === '') return [];
    try { $f = fiche($de); } catch (Throwable $e) { $f = null; } $l = ($f['lang'] ?? 'fr') === 'en' ? 'en' : 'fr';
    return mail_info(poste($to, 'rien', $l, ['nom' => ($f['name'] ?? '') ?: ($r['users'][0]['displayName'] ?? ''), 'motif' => '', 'mot' => '']));
  }
  $id = $sig ? $sig['contre'] : ($d['uid'] ?? ''); if (!uid_ok($id)) stop('demande');
  if ($a === 'image') { $s = photo_lit($id, ($d['q'] ?? '') === 'selfie' ? 'selfie' : 'piece'); if (!$s) stop('photos', 404); journal('identite vue', ['uid' => $id]); return ['img' => base64_encode($s)]; }

  $r = google(U_AUTH . ':lookup', 'POST', ['localId' => [$id]]); $to = strtolower($r['users'][0]['email'] ?? ''); if ($to === '') stop('compte', 404);
  if (in_array($to, EQUIPE, true)) stop('equipe', 403);
  $f = fiche($id); $l = ($f['lang'] ?? 'en') === 'fr' ? 'fr' : 'en'; if (isset($d['lang'])) $l = $lang;
  $v = ['nom' => ($f['name'] ?? '') ?: ($r['users'][0]['displayName'] ?? ''), 'motif' => txt($d['motif'] ?? '', 200), 'mot' => txt($d['mot'] ?? '', 4000)];

  if ($a === 'ecrire') { if ($v['motif'] === '' || $v['mot'] === '') stop('vide'); $m = poste($to, 'message', $l, $v); if ($m !== true) stop('mail_' . $m, 502); journal('message', ['uid' => $id, 'motif' => $v['motif']]); return ['mail' => true]; }
  if ($a === 'sig_retire') { if (!$sig) stop('demande'); if ($v['motif'] === '') stop('motif'); sig_retire($sig); journal('contenu retire', ['uid' => $id, 'motif' => $v['motif']]); return mail_info(poste($to, 'retire', $l, $v + ['type' => $f['type'] ?? 'member'])); }
  if ($a === 'supprimer') {
    if ($v['motif'] === '') stop('motif');
    efface($id, $f ?: ['name' => $v['nom']], $to); journal('supprime', ['uid' => $id, 'motif' => $v['motif']]);
    return mail_info(poste($to, 'supprime', $l, $v));
  }
  if ($a === 'age_decision') { /* membre : ses photos sont effacées dans tous les cas */
    $ok = ($d['q'] ?? '') === 'accepte'; if (!$ok && $v['motif'] === '') stop('motif'); if (!une('SELECT 1 x FROM gens WHERE uid=?', $id)) stop('compte', 404);
    if ($ok) { $p = photos($id); if (!$p['piece'] || !$p['selfie']) stop('photos'); }
    photos_efface($id); age_decide($id, $ok); journal('age ' . ($ok ? 'accepte' : 'refuse'), ['uid' => $id, 'motif' => $v['motif']]); return mail_info(poste($to, $ok ? 'age_ok' : 'age_non', $l, $v + ['type' => 'member']));
  }
  if ($a === 'adulte18') { sql('UPDATE gens SET adulte=? WHERE uid=?', empty($d['v']) ? 0 : 1, $id); journal('page 18+ ' . (empty($d['v']) ? 'non' : 'oui'), ['uid' => $id]); return []; }
  if (!$f) stop('fiche', 409);
  if ($a === 'decision') {
    if (($f['type'] ?? '') !== 'creator') stop('demande');
    $q = $d['q'] ?? ''; $now = utc(time());
    if ($q === 'accepte') { $p = photos($id); if (!$p['piece'] || !$p['selfie']) stop('photos'); if (($d['points'] ?? 0) !== 4) stop('points'); change($id, ['status' => 'ok', 'decidedAt' => $now, 'verif' => ['at' => $now, 'how' => 'piece+selfie']]); }
    elseif ($q === 'refus') { if ($v['motif'] === '') stop('motif'); change($id, ['status' => 'no', 'decidedAt' => $now, 'why' => $v['motif']]); }
    elseif ($q === 'renvoi') { if ($v['motif'] === '') stop('motif'); }
    else stop('demande');
    photos_efface($id); journal('decision ' . $q, ['uid' => $id, 'motif' => $v['motif']]);
    return mail_info(poste($to, $q, $l, $v));
  }
  if ($a === 'suspendre') {
    $n = (int)($d['jours'] ?? 0); if ($n < 1 || $n > 365 || $v['motif'] === '') stop('motif');
    $end = time() + $n * 86400; $avant = ($f['status'] ?? 'ok') === 'pause' ? ($f['before'] ?? 'ok') : ($f['status'] ?? 'ok');
    change($id, ['status' => 'pause', 'before' => $avant, 'until' => utc($end), 'why' => $v['motif']]); journal('suspendu', ['uid' => $id, 'motif' => $v['motif'], 'jours' => $n]); if ($sig) sig_fini($sig, 'suspendu');
    return mail_info(poste($to, 'suspendu', $l, $v + ['date' => jour($end, $l)]));
  }
  if ($a === 'reactiver') { change($id, ['status' => $f['before'] ?? 'ok', 'until' => null, 'why' => null]); journal('reactive', ['uid' => $id]); return mail_info(poste($to, 'reactive', $l, $v + ['type' => $f['type'] ?? ''])); }
  stop('demande');
}

try {
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') stop('methode', 405);
  if (($_GET['a'] ?? '') === 'morceau') { echo json_encode(['ok' => true] + morceau($_SERVER['HTTP_X_HC'] ?? '', $_GET['id'] ?? '', (int)($_GET['de'] ?? -1), file_get_contents('php://input', false, null, 0, MORCEAU + 1))); exit; }
  $raw = file_get_contents('php://input', false, null, 0, 7000001); if (strlen($raw) > 7000000) stop('image', 413);
  $d = json_decode($raw, true); if (!is_array($d)) stop('demande');
  echo json_encode(['ok' => true] + action($d), JSON_UNESCAPED_UNICODE);
} catch (Stop $e) { http_response_code($e->http); echo json_encode(['ok' => false, 'err' => $e->getMessage()]); }
catch (Throwable $e) { error_log('hc ' . $e->getMessage() . ' ' . basename($e->getFile()) . ':' . $e->getLine()); http_response_code(500); echo json_encode(['ok' => false, 'err' => 'serveur']); }
