<?php
/* HoneymoonCherry — outils du serveur : dossier privé, connexion Firebase, base de données, envoi d'e-mails. */
if (!defined('HC')) { http_response_code(404); exit; }

const PROJET = 'honeymoonproject2026';
const DIRECTEUR = 'moudilouprincerungis@outlook.com';
const EQUIPE = ['moudilouprincerungis@outlook.com', 'princeprojet@outlook.com']; // jamais supprimables
const BOITE = 'contact@honeymooncherry.com';
const U_CERT = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const U_OAUTH = 'https://oauth2.googleapis.com/token';
const U_BASE = 'https://firestore.googleapis.com/v1/projects/' . PROJET . '/databases/(default)/documents';
const U_AUTH = 'https://identitytoolkit.googleapis.com/v1/projects/' . PROJET . '/accounts';
const SMTP = 'ssl://smtp.hostinger.com:465';

class Stop extends Exception { public $http; function __construct($code, $http = 400) { parent::__construct($code); $this->http = $http; } }
function stop($code, $http = 400) { throw new Stop($code, $http); }

/* dossier privé : à côté de public_html, donc impossible à ouvrir depuis internet */
function prive($f = '') {
  static $d = null;
  if ($d === null) {
    $d = dirname(__DIR__, 2) . '/hc_prive';
    if (!is_dir($d) && !@mkdir($d, 0700, true)) stop('dossier', 500);
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
    $me = realpath($d);
    if (!$me || !is_writable($me) || ($root !== '' && strpos($me . '/', rtrim($root, '/') . '/') === 0)) stop('dossier', 500);
    $d = $me;
    foreach (['identite', 'limites', 'codes', 'medias', 'depots'] as $s) if (!is_dir("$d/$s")) @mkdir("$d/$s", 0700);
  }
  return $f === '' ? $d : "$d/$f";
}
function ecrire($f, $s) { $t = prive($f . '.' . bin2hex(random_bytes(4))); if (@file_put_contents($t, $s, LOCK_EX) === false) stop('dossier', 500); @chmod($t, 0600); if (!rename($t, prive($f))) stop('dossier', 500); }
function lire($f) { $p = prive($f); return is_file($p) ? file_get_contents($p) : null; }
function lire_json($f) { return json_decode((string)lire($f), true) ?: []; }
function journal($a, $x = []) { @file_put_contents(prive('journal.jsonl'), json_encode(['le' => gmdate('c'), 'quoi' => $a] + $x, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX); @chmod(prive('journal.jsonl'), 0600); }
/* limite : $n fois par heure */
function limite($nom, $n) {
  $f = 'limites/' . hash('sha256', $nom); $now = time();
  $h = array_values(array_filter(lire_json($f), fn($t) => $t > $now - 3600));
  if (count($h) >= $n) stop('trop', 429);
  $h[] = $now; ecrire($f, json_encode($h));
}

function web($url, $method = 'GET', $body = null, $head = []) {
  $c = curl_init($url);
  curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CUSTOMREQUEST => $method, CURLOPT_TIMEOUT => 20, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_HTTPHEADER => $head]);
  if ($body !== null) curl_setopt($c, CURLOPT_POSTFIELDS, $body);
  $r = curl_exec($c); $code = (int)curl_getinfo($c, CURLINFO_RESPONSE_CODE); curl_close($c);
  return [$code, json_decode((string)$r, true)];
}
function b64($s) { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function unb64($s) { return base64_decode(strtr($s, '-_', '+/')); }

/* vérifie la connexion : signature de Google, projet, date */
function qui($t) {
  $p = explode('.', is_string($t) ? $t : ''); if (count($p) !== 3) stop('session', 401);
  $h = json_decode(unb64($p[0]), true); $c = json_decode(unb64($p[1]), true); $now = time();
  if (($h['alg'] ?? '') !== 'RS256' || !is_string($h['kid'] ?? null) || !is_array($c)) stop('session', 401);
  $k = lire_json('google.json');
  if (($k['fin'] ?? 0) < $now || !isset($k['c'][$h['kid']])) {
    [$code, $j] = web(U_CERT); if ($code !== 200 || !is_array($j)) stop('reseau', 503);
    $k = ['fin' => $now + 3600, 'c' => $j]; ecrire('google.json', json_encode($k));
  }
  if (!isset($k['c'][$h['kid']]) || openssl_verify($p[0] . '.' . $p[1], unb64($p[2]), $k['c'][$h['kid']], OPENSSL_ALGO_SHA256) !== 1) stop('session', 401);
  if (($c['aud'] ?? '') !== PROJET || ($c['iss'] ?? '') !== 'https://securetoken.google.com/' . PROJET || ($c['exp'] ?? 0) < $now || ($c['iat'] ?? PHP_INT_MAX) > $now + 300) stop('session', 401);
  $uid = (string)($c['sub'] ?? ''); if (!uid_ok($uid) || empty($c['email'])) stop('session', 401);
  return ['uid' => $uid, 'email' => strtolower($c['email']), 'auth' => (int)($c['auth_time'] ?? 0), 'sur' => !empty($c['email_verified'])];
}
function uid_ok($u) { return is_string($u) && preg_match('/^[A-Za-z0-9_-]{1,128}$/', $u); }

/* clé du serveur : installée une fois par le directeur, jamais visible depuis le site */
function cle() { $k = json_decode((string)lire('cle-firebase.json'), true); return is_array($k) && !empty($k['private_key']) ? $k : null; }
function acces($k = null) {
  $test = $k !== null; $k = $k ?: cle(); if (!$k) stop('cle', 409);
  $j = $test ? [] : lire_json('acces.json'); if (($j['fin'] ?? 0) > time() + 60) return $j['t'];
  $now = time(); $s = b64(json_encode(['alg' => 'RS256', 'typ' => 'JWT'])) . '.' . b64(json_encode(['iss' => $k['client_email'], 'scope' => 'https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/datastore', 'aud' => U_OAUTH, 'iat' => $now, 'exp' => $now + 3600]));
  $sig = ''; if (!@openssl_sign($s, $sig, $k['private_key'], OPENSSL_ALGO_SHA256)) stop('cle_mauvaise');
  [$code, $r] = web(U_OAUTH, 'POST', http_build_query(['grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer', 'assertion' => $s . '.' . b64($sig)]), ['Content-Type: application/x-www-form-urlencoded']);
  if ($code !== 200 || empty($r['access_token'])) stop($code >= 400 && $code < 500 ? 'cle_mauvaise' : 'reseau', $code >= 500 || !$code ? 503 : 400);
  if (!$test) ecrire('acces.json', json_encode(['t' => $r['access_token'], 'fin' => $now + (int)($r['expires_in'] ?? 3600)]));
  return $r['access_token'];
}
function google($url, $m = 'GET', $body = null, $okk = [200]) {
  [$code, $j] = web($url, $m, $body === null ? null : json_encode($body), ['Authorization: Bearer ' . acces(), 'Content-Type: application/json']);
  if (!in_array($code, $okk, true)) { error_log("hc google $code $m " . preg_replace('/\?.*/', '', $url)); stop('google', 502); }
  return $code === 200 ? ($j ?: []) : null;
}
/* Firestore : valeurs simples <-> format de Google */
function dec($v) {
  if (isset($v['mapValue'])) return array_map('dec', $v['mapValue']['fields'] ?? []);
  if (isset($v['arrayValue'])) return array_map('dec', $v['arrayValue']['values'] ?? []);
  if (isset($v['integerValue'])) return (int)$v['integerValue'];
  return array_values($v)[0] ?? null;
}
function enc($v) {
  if ($v === null) return ['nullValue' => null];
  if ($v instanceof DateTimeInterface) return ['timestampValue' => $v->format('Y-m-d\TH:i:s\Z')];
  if (is_bool($v)) return ['booleanValue' => $v];
  if (is_int($v)) return ['integerValue' => (string)$v];
  if (is_array($v)) return ['mapValue' => ['fields' => (object)array_map('enc', $v)]];
  return ['stringValue' => (string)$v];
}
function utc($t) { return (new DateTimeImmutable('@' . $t))->setTimezone(new DateTimeZone('UTC')); }
function fiche($uid) { $j = google(U_BASE . '/hc_comptes/' . $uid, 'GET', null, [200, 404]); return $j ? array_map('dec', $j['fields'] ?? []) : null; }
function change($uid, $x) {
  $q = implode('&', array_map(fn($k) => 'updateMask.fieldPaths=' . $k, array_keys($x)));
  google(U_BASE . '/hc_comptes/' . $uid . '?' . $q . '&currentDocument.exists=true', 'PATCH', ['fields' => array_map('enc', $x)]);
  gens_suit($uid, $x);
}
function tous($col) { $o = []; $p = ''; do { $j = google(U_BASE . "/$col?pageSize=300" . ($p ? '&pageToken=' . urlencode($p) : '')); foreach ($j['documents'] ?? [] as $d) $o[basename($d['name'])] = array_map('dec', $d['fields'] ?? []); $p = $j['nextPageToken'] ?? ''; } while ($p); return $o; }

/* photos d'identité : chiffrées, dans le dossier privé */
function secret() { $k = lire('coffre.cle'); if (!$k) { $k = random_bytes(32); ecrire('coffre.cle', $k); } return $k; }
function photo_f($uid, $q) { return "identite/$uid-$q.bin"; }
function photo_garde($uid, $q, $img) { $iv = random_bytes(12); $tag = ''; $c = openssl_encrypt($img, 'aes-256-gcm', secret(), OPENSSL_RAW_DATA, $iv, $tag, "$uid-$q"); ecrire(photo_f($uid, $q), $iv . $tag . $c); }
function photo_lit($uid, $q) { $s = lire(photo_f($uid, $q)); if (!$s) return null; $r = openssl_decrypt(substr($s, 28), 'aes-256-gcm', secret(), OPENSSL_RAW_DATA, substr($s, 0, 12), substr($s, 12, 16), "$uid-$q"); return $r === false ? null : $r; }
function photos($uid) { return ['piece' => is_file(prive(photo_f($uid, 'piece'))), 'selfie' => is_file(prive(photo_f($uid, 'selfie')))]; }
function photos_efface($uid) { foreach (['piece', 'selfie'] as $q) { $f = prive(photo_f($uid, $q)); if (is_file($f) && !unlink($f)) stop('dossier', 500); } }

/* e-mails : par la boîte contact@ (même réglage que l'ancien site) */
function modeles() { $b = modeles_base(); foreach (lire_json('modeles.json') as $k => $x) foreach (['fr', 'en'] as $l) if (isset($b[$k], $x[$l])) $b[$k][$l] = $x[$l]; return $b; }
/* lien personnel de Firebase (confirmer l'e-mail, changer le mot de passe) */
function lien($type, $mail, $l) { $j = google(U_AUTH . ':sendOobCode', 'POST', ['requestType' => $type, 'email' => $mail, 'returnOobLink' => true], [200, 400]); $x = (string)($j['oobLink'] ?? ''); return $x === '' ? '' : preg_replace('/([?&])lang=[^&]*/', '$1lang=' . $l, $x . (strpos($x, 'lang=') ? '' : '&lang=' . $l)); }
function poste($to, $cle, $lang, $v, $direct = null) {
  $l = $lang === 'fr' ? 'fr' : 'en'; $m = $direct ? ['', '', $direct[3] === '' ? '' : 'espace.html', $l => $direct] : modeles()[$cle];
  /* le bouton ouvre le bon espace : membre ou modèle */
  $u = $m[2] === 'espace.html' ? 'espace.html#' . (($v['type'] ?? '') === 'member' ? 'membre' : 'modele') : $m[2];
  [$objet, $html, $txt] = mail_fait($m[$l], $l, $v, $u);
  if (!filter_var($to, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n<>]/', $to)) return 'adresse';
  $cfg = @include dirname(__DIR__, 2) . '/hm-mail-config.php'; $pass = is_array($cfg) ? (string)($cfg['password'] ?? '') : '';
  if ($pass === '' || $pass === 'TON_MOT_DE_PASSE') return 'boite';
  $b = 'hc' . bin2hex(random_bytes(10)); $part = fn($t, $s) => "--$b\r\nContent-Type: $t; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($s), 76, "\r\n");
  $d = 'Date: ' . date('r') . "\r\nMessage-ID: <" . bin2hex(random_bytes(12)) . "@honeymooncherry.com>\r\nFrom: HoneymoonCherry <" . BOITE . ">\r\nTo: <$to>\r\nReply-To: HoneymoonCherry <" . BOITE . ">\r\nSubject: =?UTF-8?B?" . base64_encode($objet) . "?=\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$b\"\r\n\r\n"
    . $part('text/plain', $txt) . $part('text/html', $html) . "--$b--";
  $fp = @stream_socket_client(SMTP, $en, $es, 15); if (!$fp) return 'connexion';
  stream_set_timeout($fp, 20);
  $cmd = function ($c, $ok) use ($fp) { if ($c !== null) fwrite($fp, $c . "\r\n"); $r = ''; while (($x = fgets($fp, 1024)) !== false) { $r .= $x; if (strlen($x) < 4 || $x[3] === ' ') break; } return in_array(substr($r, 0, 3), $ok, true); };
  foreach ([[null, ['220']], ['EHLO honeymooncherry.com', ['250']], ['AUTH LOGIN', ['334']], [base64_encode(BOITE), ['334']], [base64_encode($pass), ['235']], ['MAIL FROM:<' . BOITE . '>', ['250']], ["RCPT TO:<$to>", ['250', '251']], ['DATA', ['354']], [preg_replace('/^\./m', '..', $d) . "\r\n.", ['250']]] as $i => $s) if (!$cmd($s[0], $s[1])) { fclose($fp); return $i < 5 ? 'boite' : 'refus'; }
  fwrite($fp, "QUIT\r\n"); fclose($fp); return true;
}
function jour($t, $lang) {
  $d = (new DateTime('@' . $t))->setTimezone(new DateTimeZone('Europe/Paris')); if ($lang !== 'fr') return $d->format('j F Y');
  return $d->format('j') . ' ' . ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'][$d->format('n') - 1] . ' ' . $d->format('Y');
}

/* supprime vraiment un compte : photos, fiche, pseudo, puis la connexion */
function efface($uid, $f, $email) {
  if (in_array(strtolower($email), EQUIPE, true)) stop('equipe', 403);
  photos_efface($uid); contenus_efface($uid);
  $n = strtolower((string)($f['name'] ?? ''));
  if ($n !== '' && preg_match('/^[a-z0-9._-]{3,20}$/', $n)) {
    $p = google(U_BASE . "/usernames/$n", 'GET', null, [200, 404]);
    if ($p && dec($p['fields']['uid'] ?? ['x' => '']) === $uid) { google(U_BASE . "/username_emails/$n", 'DELETE'); google(U_BASE . "/usernames/$n", 'DELETE'); }
  }
  google(U_BASE . "/members/$uid", 'DELETE'); google(U_BASE . "/spots/$uid", 'DELETE');
  [$code] = web(U_AUTH . ':delete', 'POST', json_encode(['localId' => $uid]), ['Authorization: Bearer ' . acces(), 'Content-Type: application/json']);
  if ($code !== 200 && $code !== 400) stop('google', 502);
  google(U_BASE . "/hc_comptes/$uid", 'DELETE');
}
/* ménage automatique : départs arrivés à la date, suspensions finies, photos de plus de 30 jours, journal de plus d'un an */
/* visiteurs : comptage anonyme. Pas de cookie, pas d'adresse gardée : une empreinte du jour, effacée le lendemain avec son code. */
const PAGES = ['home', 'discover', 'creator-signup', 'member-signup', 'login', 'space', 'profile', 'chat'];
function visite($page) {
  $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
  if (!in_array($page, PAGES, true) || $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|monitor|curl|wget|python|headless|lighthouse/i', $ua)) return;
  $fp = @fopen(prive('visites.json'), 'c+'); if (!$fp) return; @chmod(prive('visites.json'), 0600);
  if (flock($fp, LOCK_EX)) {
    $j = json_decode((string)stream_get_contents($fp), true) ?: []; $jour = (new DateTime('now', new DateTimeZone('Europe/Paris')))->format('Y-m-d');
    if (($j['jour'] ?? '') !== $jour) { $j['jour'] = $jour; $j['sel'] = bin2hex(random_bytes(16)); $j['vus'] = []; }
    $id = substr(hash_hmac('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? '') . '|' . $ua, $j['sel']), 0, 16);
    $n = $j['vus'][$id] ?? 0; $x = $j['jours'][$jour] ?? ['v' => 0, 'p' => [], 'a' => []];
    if ($n < 200 && ($n || count($j['vus']) < 100000)) {
      if (!$n) { $x['v']++; $k = preg_match('/ipad|tablet|android(?!.*mobile)/i', $ua) ? 'tablet' : (preg_match('/mobi|iphone|android/i', $ua) ? 'phone' : 'computer'); $x['a'][$k] = ($x['a'][$k] ?? 0) + 1; }
      $x['p'][$page] = ($x['p'][$page] ?? 0) + 1; $j['vus'][$id] = $n + 1; $j['jours'][$jour] = $x;
      if (count($j['jours']) > 400) { ksort($j['jours']); $j['jours'] = array_slice($j['jours'], -400, null, true); }
      ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($j));
    }
    flock($fp, LOCK_UN);
  }
  fclose($fp);
}
/* copie de sécurité : une par jour dans hc_prive/sauvegardes, les 7 dernières sont gardées (sans photos ni vidéos) */
function sauvegarde() {
  try {
    $d = prive('sauvegardes'); if (!is_dir($d) && !@mkdir($d, 0700)) return;
    $j = "$d/" . (new DateTime('now', new DateTimeZone('Europe/Paris')))->format('Y-m-d'); if (!is_dir($j) && !@mkdir($j, 0700)) return;
    $garde = function ($f, $s) { $t = "$f." . bin2hex(random_bytes(4)) . '.part'; if (@file_put_contents($t, $s) !== strlen($s) || !rename($t, $f)) { @unlink($t); throw new Exception('ecriture'); } @chmod($f, 0600); };
    if (!is_file("$j/site.sqlite") && is_file(prive('site.sqlite'))) {
      $t = "$j/site." . bin2hex(random_bytes(4)) . '.part'; base()->exec('VACUUM INTO ' . base()->quote($t)); @chmod($t, 0600);
      $v = new PDO('sqlite:' . $t); $ok = $v->query('PRAGMA integrity_check')->fetchColumn() === 'ok'; $v = null;
      if (!$ok || !rename($t, "$j/site.sqlite")) { @unlink($t); throw new Exception('base'); }
    }
    foreach (['modeles.json', 'visites.json'] as $f) if (!is_file("$j/$f") && ($s = lire($f)) !== null) $garde("$j/$f", $s);
    if (!is_file("$j/comptes.json.gz") && cle()) { $o = []; foreach (['hc_comptes', 'usernames', 'username_emails', 'members', 'spots'] as $c) $o[$c] = tous($c); $garde("$j/comptes.json.gz", gzencode(json_encode($o, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR))); }
  } catch (Throwable $e) { error_log('hc sauvegarde ' . $e->getMessage()); }
  $l = array_values(array_filter(glob(prive('sauvegardes/*'), GLOB_ONLYDIR) ?: [], fn($x) => preg_match('/^\d{4}-\d\d-\d\d$/', basename($x)))); sort($l);
  foreach (array_slice($l, 0, -7) as $x) { foreach (glob("$x/*") ?: [] as $f) @unlink($f); @rmdir($x); }
  foreach (glob(prive('sauvegardes/*/*.part*')) ?: [] as $f) if (filemtime($f) < time() - 3600) @unlink($f);
}
function menage() {
  $j = lire_json('menage.json'); if (($j['le'] ?? 0) > time() - 1800) return;
  ecrire('menage.json', json_encode(['le' => time()]));
  foreach (glob(prive('identite/*.bin')) ?: [] as $f) if (filemtime($f) < time() - 30 * 86400) @unlink($f);
  foreach (array_merge(glob(prive('limites/*')) ?: [], glob(prive('codes/*')) ?: []) as $f) if (filemtime($f) < time() - 7200) @unlink($f);
  $l = (string)lire('journal.jsonl'); $k = array_filter(explode("\n", $l), fn($x) => $x !== '' && strtotime(json_decode($x, true)['le'] ?? 'now') > time() - 365 * 86400);
  if ($l !== '' && count($k) !== substr_count($l, "\n")) ecrire('journal.jsonl', implode("\n", $k) . "\n");
  contenus_menage(); sauvegarde();
  if (!cle()) return;
  foreach (tous('hc_comptes') as $uid => $f) {
    gens_ajoute($uid, $f);
    if (($f['status'] ?? '') === 'pause' && !empty($f['until']) && strtotime($f['until']) < time()) change($uid, ['status' => $f['before'] ?? 'ok', 'until' => null, 'why' => null]);
    if (!empty($f['bye']['due']) && strtotime($f['bye']['due']) < time()) { $m = $f['mail'] ?? ''; efface($uid, $f, $m); if ($m) poste($m, 'aurevoir', $f['lang'] ?? 'en', ['nom' => $f['name'] ?? '']); journal('depart', ['uid' => $uid, 'motif' => $f['bye']['why'] ?? '']); }
  }
}
