<?php
/* HoneymoonCherry — profils, photos, vidéos, reels, stories, commentaires, blocages et signalements.
   Tout est dans le dossier privé hc_prive : la base (site.sqlite) et les fichiers (medias), servis par media.php. */
if (!defined('HC')) { http_response_code(404); exit; }

const MAX_FILM = 100 * 1048576; const MAX_SEC = 60; const MAX_IMG = 5 * 1048576; const MORCEAU = 3 * 1048576;
const MOTIFS = ['contenu' => ['nudite', 'acte', 'mineur', 'accord', 'violence', 'pub', 'autre'], 'message' => ['insulte', 'menace', 'sexuel', 'pub', 'mineur', 'autre']];
const CACHER = ['mineur', 'accord']; const URGENT = ['mineur', 'menace'];

function base() {
  static $b = null; if ($b) return $b;
  if (!in_array('sqlite', class_exists('PDO') ? PDO::getAvailableDrivers() : [], true)) stop('base', 500);
  $f = prive('site.sqlite'); $neuf = !is_file($f);
  $b = new PDO('sqlite:' . $f, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $b->exec('PRAGMA busy_timeout=6000; PRAGMA secure_delete=ON'); if ($neuf) @chmod($f, 0600);
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 1) $b->exec("BEGIN IMMEDIATE;
    CREATE TABLE IF NOT EXISTS gens(uid TEXT PRIMARY KEY, nom TEXT, cle TEXT, type TEXT, etat TEXT, parti INT DEFAULT 0, jour INT, mois INT, bio TEXT DEFAULT '', lien TEXT DEFAULT '', avatar TEXT, cover TEXT, cache INT DEFAULT 0, valide INT DEFAULT 0);
    CREATE INDEX IF NOT EXISTS g1 ON gens(cle);
    CREATE TABLE IF NOT EXISTS contenus(id TEXT PRIMARY KEY, uid TEXT, k TEXT, film INT, txt TEXT, sec INT, le INT, fin INT, com INT DEFAULT 1, cache INT DEFAULT 0, valide INT DEFAULT 0);
    CREATE INDEX IF NOT EXISTS c1 ON contenus(uid, le);
    CREATE TABLE IF NOT EXISTS commentaires(id INTEGER PRIMARY KEY AUTOINCREMENT, cid TEXT, uid TEXT, txt TEXT, le INT, cache INT DEFAULT 0, valide INT DEFAULT 0);
    CREATE INDEX IF NOT EXISTS m1 ON commentaires(cid, id);
    CREATE TABLE IF NOT EXISTS bloques(uid TEXT, qui TEXT, le INT, PRIMARY KEY(uid, qui));
    CREATE TABLE IF NOT EXISTS signalements(id INTEGER PRIMARY KEY AUTOINCREMENT, le INT, ou TEXT, ref TEXT, de TEXT, contre TEXT, motif TEXT, mot TEXT, copie TEXT, traite INT DEFAULT 0, suite TEXT);
    CREATE INDEX IF NOT EXISTS s1 ON signalements(contre); PRAGMA user_version=1; COMMIT;");
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 2) { /* suivre, présence, messages privés */
    $b->exec('BEGIN IMMEDIATE');
    if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 2) $b->exec("ALTER TABLE gens ADD COLUMN vu INT DEFAULT 0; ALTER TABLE signalements ADD COLUMN autour TEXT DEFAULT '';
      CREATE TABLE suivis(uid TEXT, qui TEXT, le INT, PRIMARY KEY(uid, qui)); CREATE INDEX v1 ON suivis(qui);
      CREATE TABLE fils(id INTEGER PRIMARY KEY AUTOINCREMENT, a TEXT, b TEXT, etat TEXT, le INT, maj INT); CREATE INDEX f1 ON fils(a); CREATE INDEX f2 ON fils(b);
      CREATE TABLE prives(id INTEGER PRIMARY KEY AUTOINCREMENT, fil INT, de TEXT, txt TEXT, le INT, lu INT DEFAULT 0, cache INT DEFAULT 0, valide INT DEFAULT 0); CREATE INDEX p1 ON prives(fil, id); PRAGMA user_version=2");
    $b->exec('COMMIT');
  }
  return $b;
}
function sql($q, ...$v) { $s = base()->prepare($q); $s->execute($v); return $s; }
function une($q, ...$v) { return sql($q, ...$v)->fetch() ?: null; }

/* ---------- les personnes : copie publique du compte (jamais l'e-mail) ---------- */
function gens_suit($uid, $x) {
  if (!is_file(prive('site.sqlite'))) return;
  if (isset($x['status'])) sql('UPDATE gens SET etat=? WHERE uid=?', $x['status'], $uid);
  if (array_key_exists('bye', $x)) sql('UPDATE gens SET parti=? WHERE uid=?', $x['bye'] ? 1 : 0, $uid);
}
function inscrit($u) {
  if (in_array($u['email'], EQUIPE, true)) stop('equipe', 403);
  $uid = $u['uid']; $f = fiche($uid);
  if (!$f) { $j = google(U_BASE . "/members/$uid", 'GET', null, [200, 404]); if (!$j) stop('compte', 404); $m = array_map('dec', $j['fields'] ?? []); $f = ['type' => 'member', 'name' => $m['username'] ?? '', 'status' => empty($m['banned']) ? 'ok' : 'no']; }
  $e = $f['status'] ?? 'wait'; if ($e === 'pause' && !empty($f['until']) && strtotime($f['until']) < time()) $e = $f['before'] ?? 'ok';
  $n = (string)($f['name'] ?? '');
  sql('INSERT INTO gens(uid,nom,cle,type,etat,parti,jour,mois) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET nom=excluded.nom,cle=excluded.cle,type=excluded.type,etat=excluded.etat,parti=excluded.parti,jour=excluded.jour,mois=excluded.mois',
    $uid, $n, strtolower($n), $f['type'] ?? 'member', $e, empty($f['bye']) ? 0 : 1, $f['birth']['d'] ?? null, $f['birth']['m'] ?? null);
  return une('SELECT * FROM gens WHERE uid=?', $uid);
}
/* publier et commenter : compte actif et e-mail confirmé */
function actif($u) {
  $p = inscrit($u); if ($p['etat'] !== 'ok' || $p['parti']) stop('attente', 403);
  if (!$u['sur'] && empty(google(U_AUTH . ':lookup', 'POST', ['localId' => [$u['uid']]])['users'][0]['emailVerified'])) stop('mail', 403);
  return $p;
}
function visible($p) { return $p && $p['etat'] === 'ok' && !$p['parti']; }

/* ---------- fichiers ---------- */
function id_ok($i) { return is_string($i) && preg_match('/^[a-f0-9]{24}$/D', $i); }
function media_f($id, $v = false) { return prive('medias/' . substr($id, 0, 2) . "/$id" . ($v ? '.v' : '')); }
function signe($id, $j = 0) { return substr(hash_hmac('sha256', "$id|" . (intdiv(time(), 86400) - $j), secret()), 0, 24); }
function lien_media($id, $v = false, $s = false) { return "media.php?i=$id" . ($v ? '&v=1' : '') . ($s ? '&s=' . signe($id) : ''); }
function media_retire($id) {
  foreach ([media_f($id), media_f($id, true)] as $f) if (is_file($f) && !unlink($f)) stop('dossier', 500);
  sql('DELETE FROM commentaires WHERE cid=?', $id); sql('DELETE FROM contenus WHERE id=?', $id);
}
function contenus_efface($uid) {
  if (!is_file(prive('site.sqlite'))) return;
  foreach (sql('SELECT id FROM contenus WHERE uid=?', $uid)->fetchAll() as $c) media_retire($c['id']);
  sql('DELETE FROM prives WHERE fil IN (SELECT id FROM fils WHERE a=? OR b=?)', $uid, $uid); sql('DELETE FROM fils WHERE a=? OR b=?', $uid, $uid);
  foreach (['DELETE FROM suivis WHERE uid=?', 'DELETE FROM suivis WHERE qui=?', 'DELETE FROM commentaires WHERE uid=?', 'DELETE FROM bloques WHERE uid=?', 'DELETE FROM bloques WHERE qui=?', 'DELETE FROM gens WHERE uid=?', "UPDATE signalements SET de='' WHERE de=?", "UPDATE signalements SET traite=1,suite=COALESCE(suite,'compte'),copie='',autour='' WHERE contre=?"] as $q) sql($q, $uid);
}
function contenus_menage() {
  foreach (glob(prive('depots/*')) ?: [] as $f) if (filemtime($f) < time() - 7200) @unlink($f);
  if (!is_file(prive('site.sqlite'))) return;
  foreach (sql("SELECT id FROM contenus WHERE fin>0 AND fin<? AND id NOT IN (SELECT ref FROM signalements WHERE traite=0 AND ou='contenu')", time())->fetchAll() as $c) media_retire($c['id']);
  sql('DELETE FROM signalements WHERE traite=1 AND le<?', time() - 365 * 86400);
}
/* vidéo : vrai fichier MP4 ou MOV, 60 secondes maximum ; les informations cachées (lieu de tournage, appareil) sont effacées */
function boites($h, $a, $b) {
  $o = [];
  while ($a + 8 <= $b && count($o) < 5000) {
    fseek($h, $a); $x = fread($h, 16); if (strlen($x) < 8) break; $n = unpack('N', $x)[1]; $t = substr($x, 4, 4); $e = 8;
    if ($n === 1) { if (strlen($x) < 16) break; $n = unpack('J', substr($x, 8))[1]; $e = 16; } elseif ($n === 0) $n = $b - $a;
    if ($n < $e || $a + $n > $b) break; $o[] = [$t, $a + $e, $a + $n, $a + $e - 4 - ($e === 16 ? 8 : 0)]; $a += $n;
  }
  return $o;
}
function film($f) {
  $h = fopen($f, 'r+b'); $n = filesize($f); $B = boites($h, 0, $n); $sec = null; $img = false;
  if (!$B || $B[0][0] !== 'ftyp') { fclose($h); stop('film'); }
  $vide = function ($b) use ($h) { fseek($h, $b[3]); fwrite($h, 'free'); for ($p = $b[1]; $p < $b[2]; $p += $k) { $k = min(65536, $b[2] - $p); fseek($h, $p); fwrite($h, str_repeat("\0", $k)); } };
  foreach ($B as $m) {
    if ($m[0] === 'udta' || $m[0] === 'meta') { $vide($m); continue; } if ($m[0] !== 'moov') continue;
    foreach (boites($h, $m[1], $m[2]) as $x) {
      if ($x[0] === 'mvhd') { fseek($h, $x[1]); $d = fread($h, 32); $r = ord($d[0]) === 1 ? unpack('Nt/Jd', substr($d, 20, 12)) : unpack('Nt/Nd', substr($d, 12, 8)); if ($r['t'] > 0) $sec = $r['d'] / $r['t']; }
      if ($x[0] === 'udta' || $x[0] === 'meta') $vide($x);
      if ($x[0] === 'trak') foreach (boites($h, $x[1], $x[2]) as $y) {
        if ($y[0] === 'udta' || $y[0] === 'meta') $vide($y);
        if ($y[0] === 'mdia') foreach (boites($h, $y[1], $y[2]) as $z) if ($z[0] === 'hdlr') { fseek($h, $z[1] + 8); if (fread($h, 4) === 'vide') $img = true; }
      }
    }
  }
  fclose($h); if (!$img || $sec === null || $sec <= 0) stop('film'); if ($sec > MAX_SEC + 1) stop('long'); return max(1, (int)round($sec));
}
function jpeg_ok($s, $max) { $i = strlen($s) <= $max ? @getimagesizefromstring($s) : false; return $i && $i[2] === IMAGETYPE_JPEG && $i[0] >= 60 && $i[1] >= 60 && $i[0] <= 3000 && $i[1] <= 3000; }
/* l'envoi se fait par petits morceaux : ça marche aussi avec un réseau faible */
function morceau($t, $id, $de, $s) {
  $u = qui($t); if (!id_ok($id)) stop('demande'); $j = lire_json("depots/$id.json"); if (($j['uid'] ?? '') !== $u['uid']) stop('demande', 404);
  $h = fopen(prive("depots/$id.part"), 'c+b'); if (!$h) stop('dossier', 500); flock($h, LOCK_EX); fseek($h, 0, SEEK_END); $n = ftell($h);
  if ($n === $de && $s !== '' && strlen($s) <= MORCEAU && $n + strlen($s) <= $j['taille']) { if (fwrite($h, $s) !== strlen($s)) { ftruncate($h, $n); fclose($h); stop('dossier', 500); } $n += strlen($s); }
  fclose($h); return ['recu' => $n];
}

/* ---------- ce que voit une personne ---------- */
function carte($p, $moi = false) {
  $c = $p['cache'] && !$moi;
  return ['uid' => $p['uid'], 'nom' => $p['nom'], 'type' => $p['type'], 'photo' => $p['avatar'] && !$c ? lien_media($p['avatar'], false, $moi && $p['cache']) : '', 'cover' => $p['cover'] && !$c ? lien_media($p['cover'], false, $moi && $p['cache']) : '',
    'bio' => $c ? '' : $p['bio'], 'lien' => $c ? '' : $p['lien'], 'jour' => $p['jour'], 'mois' => $p['mois'], 'la' => $p['vu'] > time() - 180, 'suit' => (int)une('SELECT COUNT(*) n FROM suivis s JOIN gens g ON g.uid=s.qui WHERE s.uid=? AND g.etat=\'ok\' AND g.parti=0', $p['uid'])['n']] + ($moi ? ['cache' => (int)$p['cache']] : []);
}
const TRI = "AND k IN ('p','v','r','s') AND (fin=0 OR fin>%d)";
function tuile($c, $moi = false) { $s = $moi && $c['cache']; return ['id' => $c['id'], 'k' => $c['k'], 'film' => (int)$c['film'], 'txt' => $c['txt'], 'sec' => (int)$c['sec'], 'le' => (int)$c['le'], 'fin' => (int)$c['fin'], 'com' => (int)$c['com'], 'nb' => (int)($c['nb'] ?? 0), 'vig' => lien_media($c['id'], true, $s), 'src' => lien_media($c['id'], false, $s)] + ($moi ? ['cache' => (int)$c['cache']] : []); }
function tuiles($uid, $moi) { return array_map(fn($c) => tuile($c, $moi), sql('SELECT c.*,(SELECT COUNT(*) FROM commentaires m WHERE m.cid=c.id AND m.cache=0) nb FROM contenus c WHERE uid=? ' . sprintf(TRI, time()) . ($moi ? '' : ' AND cache=0') . ' ORDER BY le DESC, id LIMIT 600', $uid)->fetchAll()); }
function bloque($a, $b) { return $a !== '' && $b !== '' && une('SELECT 1 x FROM bloques WHERE uid=? AND qui=?', $a, $b) !== null; }
function un_contenu($id, $moi) {
  $c = id_ok($id) ? une('SELECT * FROM contenus WHERE id=? ' . sprintf(TRI, time()), $id) : null; if (!$c) stop('parti', 404);
  $p = une('SELECT * FROM gens WHERE uid=?', $c['uid']); if ($c['uid'] !== $moi && ($c['cache'] || !visible($p))) stop('parti', 404);
  return [$c, $p];
}
function lit_commentaires($c, $moi) {
  $o = sql("SELECT m.*,g.nom,g.type,g.avatar,g.cache gc FROM commentaires m JOIN gens g ON g.uid=m.uid WHERE m.cid=? AND m.cache=0 AND g.etat='ok' AND g.parti=0 AND NOT EXISTS(SELECT 1 FROM bloques b WHERE b.qui=m.uid AND b.uid IN (?,?)) ORDER BY m.id DESC LIMIT 300", $c['id'], $c['uid'], $moi)->fetchAll();
  return array_map(fn($m) => ['n' => (int)$m['id'], 'uid' => $m['uid'], 'nom' => $m['nom'], 'type' => $m['type'], 'photo' => $m['avatar'] && !$m['gc'] ? lien_media($m['avatar']) : '', 'txt' => $m['txt'], 'le' => (int)$m['le']], array_reverse($o));
}

/* ---------- suivre et messages privés ---------- */
function mini($g) { return ['uid' => $g['uid'], 'nom' => $g['nom'], 'type' => $g['type'], 'photo' => $g['avatar'] && !$g['cache'] ? lien_media($g['avatar']) : '', 'la' => $g['vu'] > time() - 180]; }
function suivis($uid) { return array_map('mini', sql("SELECT g.* FROM suivis s JOIN gens g ON g.uid=s.qui WHERE s.uid=? AND g.etat='ok' AND g.parti=0 ORDER BY s.le DESC LIMIT 200", $uid)->fetchAll()); }
function fil_entre($x, $y) { return une('SELECT * FROM fils WHERE (a=? AND b=?) OR (a=? AND b=?)', $x, $y, $y, $x); }
function boite($uid) {
  $o = ['recues' => [], 'envoyees' => [], 'fils' => []];
  foreach (sql("SELECT f.id fid,f.a,f.etat fe,g.*,(SELECT COUNT(*) FROM prives p WHERE p.fil=f.id AND p.de<>? AND p.lu=0 AND p.cache=0) nl,(SELECT txt FROM prives p WHERE p.fil=f.id AND p.cache=0 ORDER BY p.id DESC LIMIT 1) dit FROM fils f JOIN gens g ON g.uid=CASE WHEN f.a=? THEN f.b ELSE f.a END WHERE (f.a=? OR f.b=?) AND g.etat='ok' AND g.parti=0 AND NOT EXISTS(SELECT 1 FROM bloques b WHERE b.uid=? AND b.qui=g.uid) ORDER BY f.maj DESC LIMIT 300", $uid, $uid, $uid, $uid, $uid)->fetchAll() as $f) {
    $x = ['id' => (int)$f['fid'], 'qui' => mini($f)];
    if ($f['fe'] === 'ok') $o['fils'][] = $x + ['nl' => (int)$f['nl'], 'dit' => mb_substr((string)$f['dit'], 0, 90)];
    elseif ($f['a'] === $uid) $o['envoyees'][] = $x; elseif ($f['fe'] === 'attente') $o['recues'][] = $x;
  }
  return $o;
}
function mon_fil($id, $uid) { $f = une('SELECT * FROM fils WHERE id=? AND (a=? OR b=?)', (int)$id, $uid, $uid); if (!$f) stop('parti', 404); $f['autre'] = $f['a'] === $uid ? $f['b'] : $f['a']; return $f; }
function lit_prives($f, $uid, $apres) {
  $m = sql('SELECT id,de,txt,le FROM prives WHERE fil=? AND cache=0 AND id>? ORDER BY id DESC LIMIT 200', $f['id'], $apres)->fetchAll(); sql('UPDATE prives SET lu=1 WHERE fil=? AND de<>? AND lu=0', $f['id'], $uid);
  return array_map(fn($x) => ['n' => (int)$x['id'], 'moi' => $x['de'] === $uid, 'txt' => $x['txt'], 'le' => (int)$x['le']], array_reverse($m));
}

function contenus_action($a, $d) {
  if ($a === 'profil' || $a === 'contenu') { /* visiteur ou compte connecté */
    $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } }
    if ($a === 'contenu') { [$c, $p] = un_contenu($d['id'] ?? '', $moi); $m = $c['uid'] === $moi; return ['c' => tuile($c, $m), 'qui' => carte($p, $m), 'coms' => $c['com'] || $m ? lit_commentaires($c, $moi) : [], 'peut' => $c['com'] && !$c['cache'] && !bloque($c['uid'], $moi)]; }
    $p = une('SELECT * FROM gens WHERE cle=? AND etat=\'ok\' AND parti=0', strtolower(txt($d['u'] ?? '', 20))); if (!$p) stop('parti', 404);
    return ['qui' => carte($p), 'liste' => tuiles($p['uid'], false), 'bloque' => bloque($moi, $p['uid']), 'suivi' => $moi !== '' && une('SELECT 1 x FROM suivis WHERE uid=? AND qui=?', $moi, $p['uid']) !== null, 'fil' => ($f = $moi !== '' ? fil_entre($moi, $p['uid']) : null) ? ['id' => (int)$f['id'], 'etat' => $f['etat'] === 'ok' ? 'ok' : ($f['a'] === $moi ? 'attente' : ($f['etat'] === 'attente' ? 'recue' : ''))] : null];
  }
  if (!in_array($a, ['moi', 'depot', 'fini', 'presente', 'decrit', 'retire', 'com_on', 'commente', 'com_retire', 'bloque', 'debloque', 'signale', 'suivre', 'boite', 'inviter', 'repondre', 'fil', 'ecris'], true)) return null;
  $u = qui($d['t'] ?? ''); $uid = $u['uid']; sql('UPDATE gens SET vu=? WHERE uid=? AND vu<?', time(), $uid, time() - 40);
  if ($a === 'boite') return ['boite' => boite($uid)];
  if ($a === 'fil') { $f = mon_fil($d['id'] ?? 0, $uid); $g = une('SELECT * FROM gens WHERE uid=?', $f['autre']); if ($f['etat'] !== 'ok' || !visible($g)) stop('parti', 404); return ['qui' => mini($g), 'ms' => lit_prives($f, $uid, (int)($d['apres'] ?? 0)), 'peut' => !bloque($f['autre'], $uid) && !bloque($uid, $f['autre'])]; }
  if ($a === 'moi') { inscrit($u); sql('UPDATE gens SET vu=? WHERE uid=?', time(), $uid); $p = une('SELECT * FROM gens WHERE uid=?', $uid); return ['suivis' => suivis($uid), 'boite' => boite($uid), 'qui' => carte($p, true), 'liste' => tuiles($uid, true), 'bloques' => sql('SELECT g.uid,g.nom,g.type FROM bloques b JOIN gens g ON g.uid=b.qui WHERE b.uid=? ORDER BY b.le DESC', $uid)->fetchAll()]; }
  if ($a === 'debloque') { sql('DELETE FROM bloques WHERE uid=? AND qui=?', $uid, (string)($d['uid'] ?? '')); return []; }
  if ($a === 'retire') { $c = id_ok($d['id'] ?? '') ? une('SELECT * FROM contenus WHERE id=? AND uid=?', $d['id'], $uid) : null; if ($c) { media_retire($c['id']); sql('UPDATE gens SET avatar=NULL WHERE uid=? AND avatar=?', $uid, $c['id']); sql('UPDATE gens SET cover=NULL WHERE uid=? AND cover=?', $uid, $c['id']); } return []; }
  if ($a === 'com_retire') { $m = une('SELECT m.*,c.uid cu FROM commentaires m JOIN contenus c ON c.id=m.cid WHERE m.id=?', (int)($d['n'] ?? 0)); if ($m && $m['uid'] !== $uid && $m['cu'] !== $uid) stop('interdit', 403); if ($m) sql('DELETE FROM commentaires WHERE id=?', $m['id']); return []; }

  $p = actif($u);
  if ($a === 'presente') {
    $l = txt($d['lien'] ?? '', 200); if ($p['type'] !== 'creator') $l = '';
    if ($l !== '') { if (!preg_match('~^https?://~i', $l)) $l = 'https://' . $l; if (!filter_var($l, FILTER_VALIDATE_URL) || !preg_match('~^https?://[a-z0-9.-]+\.[a-z]{2,}([/?#]|$)~i', $l) || preg_match('/["<>\s]/', $l)) stop('lien'); }
    sql('UPDATE gens SET bio=?,lien=? WHERE uid=?', txt($d['bio'] ?? '', 200), $l, $uid); return ['qui' => carte(une('SELECT * FROM gens WHERE uid=?', $uid), true)];
  }
  if ($a === 'depot') {
    limite("dp-$uid", 40); $k = $d['k'] ?? ''; $film = !empty($d['film']); $n = (int)($d['taille'] ?? 0);
    if (!in_array($k, ['p', 'v', 'r', 's', 'a', 'c'], true) || ($film && !in_array($k, ['v', 'r', 's'], true)) || (!$film && in_array($k, ['v', 'r'], true))) stop('demande');
    if ($n < 100 || $n > ($film ? MAX_FILM : MAX_IMG)) stop('gros');
    if ((int)une('SELECT COUNT(*) n FROM contenus WHERE uid=?', $uid)['n'] >= 600) stop('plein');
    $id = bin2hex(random_bytes(12)); ecrire("depots/$id.json", json_encode(['uid' => $uid, 'k' => $k, 'film' => $film, 'taille' => $n, 'txt' => txt($d['txt'] ?? '', 500)])); return ['id' => $id, 'pas' => 2 * 1048576];
  }
  if ($a === 'fini') {
    $id = $d['id'] ?? ''; if (!id_ok($id)) stop('demande'); $j = lire_json("depots/$id.json"); if (($j['uid'] ?? '') !== $uid) stop('demande', 404);
    $f = prive("depots/$id.part"); clearstatcache(); if (!is_file($f) || filesize($f) !== $j['taille']) stop('coupe'); $sec = 0;
    try { if ($j['film']) $sec = film($f); elseif (!jpeg_ok(file_get_contents($f), MAX_IMG)) stop('image'); $v = null; if (!in_array($j['k'], ['a', 'c'], true)) { $v = base64_decode((string)($d['vig'] ?? ''), true); if (!$v || !jpeg_ok($v, 900000)) stop('image'); } } catch (Stop $e) { @unlink($f); @unlink(prive("depots/$id.json")); throw $e; }
    $dir = dirname(media_f($id)); if (!is_dir($dir)) @mkdir($dir, 0700, true);
    if ($v && @file_put_contents(media_f($id, true), $v) === false) stop('dossier', 500);
    if (!rename($f, media_f($id))) stop('dossier', 500); @chmod(media_f($id), 0600); @unlink(prive("depots/$id.json"));
    sql('INSERT INTO contenus(id,uid,k,film,txt,sec,le,fin) VALUES(?,?,?,?,?,?,?,?)', $id, $uid, $j['k'], $j['film'] ? 1 : 0, $j['txt'], $sec, time(), $j['k'] === 's' ? time() + 86400 : 0);
    if ($j['k'] === 'a' || $j['k'] === 'c') { $q = $j['k'] === 'a' ? 'avatar' : 'cover'; $old = $p[$q]; sql("UPDATE gens SET $q=?,valide=0 WHERE uid=?", $id, $uid); if ($old) media_retire($old); return ['qui' => carte(une('SELECT * FROM gens WHERE uid=?', $uid), true)]; }
    return ['c' => tuile(une('SELECT * FROM contenus WHERE id=?', $id), true)];
  }
  if ($a === 'decrit' || $a === 'com_on') {
    $c = id_ok($d['id'] ?? '') ? une('SELECT * FROM contenus WHERE id=? AND uid=?', $d['id'], $uid) : null; if (!$c) stop('parti', 404);
    if ($a === 'decrit') sql('UPDATE contenus SET txt=? WHERE id=?', txt($d['txt'] ?? '', 500), $c['id']); else sql('UPDATE contenus SET com=? WHERE id=?', empty($d['on']) ? 0 : 1, $c['id']); return [];
  }
  if ($a === 'commente') {
    limite("co-$uid", 60); [$c] = un_contenu($d['id'] ?? '', $uid); $x = txt($d['txt'] ?? '', 500); if ($x === '') stop('vide');
    if (!$c['com'] || $c['cache'] || bloque($c['uid'], $uid)) stop('ferme', 403); sql('INSERT INTO commentaires(cid,uid,txt,le) VALUES(?,?,?,?)', $c['id'], $uid, $x, time()); return ['coms' => lit_commentaires($c, $uid)];
  }
  if ($a === 'suivre') {
    $q = (string)($d['uid'] ?? ''); if (empty($d['on'])) { sql('DELETE FROM suivis WHERE uid=? AND qui=?', $uid, $q); return []; }
    limite("sv-$uid", 120); if ($q === $uid || !visible(une('SELECT * FROM gens WHERE uid=?', $q)) || bloque($q, $uid)) stop('parti', 404); sql('INSERT OR IGNORE INTO suivis VALUES(?,?,?)', $uid, $q, time()); return [];
  }
  if ($a === 'inviter') {
    limite("iv-$uid", 30); $q = (string)($d['uid'] ?? ''); if ($q === $uid || !visible(une('SELECT * FROM gens WHERE uid=?', $q)) || bloque($q, $uid) || bloque($uid, $q)) stop('parti', 404);
    $f = fil_entre($uid, $q); if (!$f) sql("INSERT INTO fils(a,b,etat,le,maj) VALUES(?,?,'attente',?,?)", $uid, $q, time(), time()); elseif ($f['b'] === $uid) sql("UPDATE fils SET etat='ok',maj=? WHERE id=?", time(), $f['id']);
    $f = fil_entre($uid, $q); return ['fil' => ['id' => (int)$f['id'], 'etat' => $f['etat'] === 'ok' ? 'ok' : 'attente']];
  }
  if ($a === 'repondre') { $f = mon_fil($d['id'] ?? 0, $uid); if ($f['b'] !== $uid || $f['etat'] !== 'attente') stop('parti', 404); sql('UPDATE fils SET etat=?,maj=? WHERE id=?', empty($d['ok']) ? 'non' : 'ok', time(), $f['id']); return ['boite' => boite($uid)]; }
  if ($a === 'ecris') {
    limite("mp-$uid", 300); $f = mon_fil($d['id'] ?? 0, $uid); $x = txt($d['txt'] ?? '', 1000); if ($x === '') stop('vide');
    if ($f['etat'] !== 'ok' || !visible(une('SELECT * FROM gens WHERE uid=?', $f['autre'])) || bloque($f['autre'], $uid) || bloque($uid, $f['autre'])) stop('ferme_mp', 403);
    sql('INSERT INTO prives(fil,de,txt,le) VALUES(?,?,?,?)', $f['id'], $uid, $x, time()); sql('UPDATE fils SET maj=? WHERE id=?', time(), $f['id']); return ['ms' => lit_prives($f, $uid, (int)($d['apres'] ?? 0))];
  }
  if ($a === 'bloque') { $q = (string)($d['uid'] ?? ''); sql('DELETE FROM suivis WHERE uid=? AND qui=?', $uid, $q); if ($q === $uid || !une('SELECT 1 x FROM gens WHERE uid=?', $q)) stop('demande'); sql('INSERT OR IGNORE INTO bloques VALUES(?,?,?)', $uid, $q, time()); return []; }
  /* signaler : une photo, une vidéo, un commentaire, un message privé ou un profil */
  limite("si-$uid", 20); $ou = $d['ou'] ?? ''; $mo = $d['motif'] ?? ''; $ref = (string)($d['ref'] ?? '');
  if (!in_array($ou, ['contenu', 'commentaire', 'prive', 'profil'], true) || !in_array($mo, MOTIFS[$ou === 'commentaire' || $ou === 'prive' ? 'message' : 'contenu'], true)) stop('motif');
  $autour = '';
  if ($ou === 'prive') { /* le message signalé et trois messages avant et après, jamais toute la conversation */
    $m = une('SELECT * FROM prives WHERE id=? AND cache=0', (int)$ref); if (!$m) stop('parti', 404); mon_fil($m['fil'], $uid); $ref = (string)$m['id']; $contre = $m['de']; $copie = $m['txt']; $tab = 'prives'; $ok = $m['valide']; $cle = 'id';
    $z = array_merge(array_reverse(sql('SELECT de,txt,le FROM prives WHERE fil=? AND id<? ORDER BY id DESC LIMIT 3', $m['fil'], $m['id'])->fetchAll()), [['de' => $m['de'], 'txt' => $m['txt'], 'le' => $m['le'], 'ici' => 1]], sql('SELECT de,txt,le FROM prives WHERE fil=? AND id>? ORDER BY id LIMIT 3', $m['fil'], $m['id'])->fetchAll()); $autour = json_encode($z, JSON_UNESCAPED_UNICODE);
  }
  elseif ($ou === 'contenu') { [$c] = un_contenu($ref, $uid); $contre = $c['uid']; $copie = $c['txt']; $tab = 'contenus'; $ok = $c['valide']; $cle = 'id'; }
  elseif ($ou === 'commentaire') { $m = une('SELECT * FROM commentaires WHERE id=? AND cache=0', (int)$ref); if (!$m) stop('parti', 404); un_contenu($m['cid'], $uid); $ref = (string)$m['id']; $contre = $m['uid']; $copie = $m['txt']; $tab = 'commentaires'; $ok = $m['valide']; $cle = 'id'; }
  else { $q = une('SELECT * FROM gens WHERE uid=?', $ref); if (!visible($q)) stop('parti', 404); $contre = $q['uid']; $copie = $q['bio']; $tab = 'gens'; $ok = $q['valide']; $cle = 'uid'; }
  if ($contre === $uid) stop('demande');
  if (!une('SELECT 1 x FROM signalements WHERE ou=? AND ref=? AND de=? AND traite=0', $ou, $ref, $uid)) sql('INSERT INTO signalements(le,ou,ref,de,contre,motif,mot,copie,autour) VALUES(?,?,?,?,?,?,?,?,?)', time(), $ou, $ref, $uid, $contre, $mo, txt($d['mot'] ?? '', 500), $copie, $autour);
  $cache = in_array($mo, CACHER, true) && !$ok; if ($cache) sql("UPDATE $tab SET cache=1 WHERE $cle=?", $ref); return ['cache' => $cache];
}

/* ---------- le directeur : signalements ---------- */
function signalements() {
  if (!is_file(prive('site.sqlite'))) return [];
  return array_map(function ($s) {
    $m = null; $g = null;
    if ($s['ou'] === 'contenu' && !$s['traite'] && ($c = une('SELECT * FROM contenus WHERE id=?', $s['ref']))) $m = ['k' => $c['k'], 'film' => (int)$c['film'], 'sec' => (int)$c['sec'], 'vig' => lien_media($c['id'], true, true), 'src' => lien_media($c['id'], false, true)];
    if ($s['ou'] === 'profil' && !$s['traite'] && ($g = une('SELECT * FROM gens WHERE uid=?', $s['ref'])) && $g['avatar']) $m = ['k' => 'a', 'film' => 0, 'sec' => 0, 'vig' => lien_media($g['avatar'], false, true), 'src' => lien_media($g['avatar'], false, true)];
    return ['id' => (int)$s['id'], 'le' => (int)$s['le'], 'ou' => $s['ou'], 'de' => $s['de'], 'contre' => $s['contre'], 'motif' => $s['motif'], 'mot' => $s['mot'], 'copie' => $s['copie'], 'traite' => (int)$s['traite'], 'suite' => $s['suite'], 'avant' => (int)$s['avant'], 'cache' => (int)$s['cache'], 'autour' => $s['traite'] ? null : json_decode((string)$s['autour'], true), 'la' => $s['ou'] === 'profil' ? $g !== null : (bool)$s['la'], 'm' => $m];
  }, sql("SELECT s.*,(SELECT COUNT(*) FROM signalements t WHERE t.contre=s.contre AND t.id<s.id) avant, CASE s.ou WHEN 'contenu' THEN (SELECT 1 FROM contenus WHERE id=s.ref) WHEN 'commentaire' THEN (SELECT 1 FROM commentaires WHERE id=CAST(s.ref AS INT)) WHEN 'prive' THEN (SELECT 1 FROM prives WHERE id=CAST(s.ref AS INT)) END la, COALESCE(CASE s.ou WHEN 'contenu' THEN (SELECT cache FROM contenus WHERE id=s.ref) WHEN 'commentaire' THEN (SELECT cache FROM commentaires WHERE id=CAST(s.ref AS INT)) WHEN 'prive' THEN (SELECT cache FROM prives WHERE id=CAST(s.ref AS INT)) ELSE (SELECT cache FROM gens WHERE uid=s.ref) END,0) cache
    FROM signalements s ORDER BY s.traite, CASE WHEN s.traite=0 AND s.motif IN ('" . implode("','", URGENT) . "') THEN 0 ELSE 1 END, s.id DESC LIMIT 500")->fetchAll());
}
function sig_un($id) { $s = une('SELECT * FROM signalements WHERE id=? AND traite=0', (int)$id); if (!$s) stop('signalement', 404); return $s; }
function sig_fini($s, $suite) { sql("UPDATE signalements SET traite=1,autour='',suite=? WHERE ou=? AND ref=? AND traite=0", $suite, $s['ou'], $s['ref']); }
function sig_rien($s) { $t = ['contenu' => ['contenus', 'id'], 'commentaire' => ['commentaires', 'id'], 'prive' => ['prives', 'id'], 'profil' => ['gens', 'uid']][$s['ou']]; sql("UPDATE $t[0] SET cache=0,valide=1 WHERE $t[1]=?", $s['ref']); sig_fini($s, 'rien'); }
function sig_retire($s) {
  if ($s['ou'] === 'contenu') { if (une('SELECT 1 x FROM contenus WHERE id=?', $s['ref'])) media_retire($s['ref']); }
  elseif ($s['ou'] === 'commentaire') sql('DELETE FROM commentaires WHERE id=?', (int)$s['ref']);
  elseif ($s['ou'] === 'prive') sql('DELETE FROM prives WHERE id=?', (int)$s['ref']);
  else { $g = une('SELECT * FROM gens WHERE uid=?', $s['ref']); if ($g) { foreach (['avatar', 'cover'] as $q) if ($g[$q]) media_retire($g[$q]); sql("UPDATE gens SET avatar=NULL,cover=NULL,bio='',lien='',cache=0 WHERE uid=?", $s['ref']); } }
  sig_fini($s, 'retire');
}
