<?php
/* HoneymoonCherry — profils, photos, vidéos, reels, stories, commentaires, blocages et signalements.
   Tout est dans le dossier privé hc_prive : la base (site.sqlite) et les fichiers (medias), servis par media.php. */
if (!defined('HC')) { http_response_code(404); exit; }

const MAX_FILM = 100 * 1048576; const MAX_SEC = 60; const MAX_IMG = 5 * 1048576; const MORCEAU = 3 * 1048576;
const PLATEFORMES = ['Instagram' => 'instagram\.com', 'TikTok' => 'tiktok\.com', 'Snapchat' => 'snapchat\.com', 'YouTube' => 'youtube\.com|youtu\.be', 'Twitch' => 'twitch\.tv']; const DUREE_LIVE = 4 * 3600;
const CHAT_K = ['hp', 'hv', 'hr']; /* photo, vidéo, reel envoyés seulement dans le chat live, gardés 30 jours */
const MOTIFS = ['live' => ['nudite', 'insulte', 'mineur', 'accord', 'pub', 'autre'], 'contenu' => ['nudite', 'acte', 'mineur', 'accord', 'violence', 'pub', 'autre'], 'message' => ['insulte', 'menace', 'sexuel', 'pub', 'mineur', 'autre']];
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
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 3) { /* j'aime, favoris, notifications, réglages, compte privé */
    $b->exec('BEGIN IMMEDIATE');
    if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 3) $b->exec("ALTER TABLE gens ADD COLUMN reg TEXT DEFAULT ''; ALTER TABLE gens ADD COLUMN pseudo_le INT DEFAULT 0; ALTER TABLE suivis ADD COLUMN etat INT DEFAULT 1;
      CREATE TABLE jaime(uid TEXT, ou TEXT, ref TEXT, le INT, PRIMARY KEY(ou, ref, uid)); CREATE INDEX j1 ON jaime(uid);
      CREATE TABLE favoris(uid TEXT, cid TEXT, le INT, PRIMARY KEY(uid, cid)); CREATE INDEX a1 ON favoris(cid);
      CREATE TABLE notifs(id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, de TEXT, k TEXT, ref TEXT DEFAULT '', txt TEXT DEFAULT '', le INT, lu INT DEFAULT 0); CREATE INDEX n1 ON notifs(uid, id); CREATE INDEX n2 ON notifs(de); CREATE INDEX n3 ON notifs(ref); PRAGMA user_version=3");
    $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 4) { /* fiche vérifiée récemment : pas besoin de redemander à chaque geste */
    $b->exec('BEGIN IMMEDIATE'); if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 4) $b->exec('ALTER TABLE gens ADD COLUMN sync INT DEFAULT 0; PRAGMA user_version=4'); $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 5) { /* horaires, live en cours, abonnés live, chat live, parole coupée */
    $b->exec('BEGIN IMMEDIATE');
    if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 5) $b->exec("ALTER TABLE gens ADD COLUMN live_p TEXT DEFAULT ''; ALTER TABLE gens ADD COLUMN live_l TEXT DEFAULT ''; ALTER TABLE gens ADD COLUMN live_le INT DEFAULT 0;
      CREATE TABLE lives(id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, d INT, h TEXT, tz TEXT, p TEXT); CREATE INDEX l1 ON lives(uid);
      CREATE TABLE abos(uid TEXT, qui TEXT, le INT, PRIMARY KEY(uid, qui)); CREATE INDEX b1 ON abos(qui);
      CREATE TABLE chat(id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, txt TEXT, cid TEXT DEFAULT '', muet INT DEFAULT 0, le INT, cache INT DEFAULT 0, valide INT DEFAULT 0); CREATE INDEX h1 ON chat(uid); CREATE INDEX h2 ON chat(cid);
      CREATE TABLE muets(uid TEXT PRIMARY KEY, par TEXT, fin INT); PRAGMA user_version=5");
    $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 6) { /* lien facultatif d'un live prévu sur une autre plateforme */
    $b->exec('BEGIN IMMEDIATE'); if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 6) $b->exec("ALTER TABLE lives ADD COLUMN l TEXT DEFAULT ''; PRAGMA user_version=6"); $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 7) { /* page 18+, âge vérifié, invitation */
    $b->exec('BEGIN IMMEDIATE'); if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 7) $b->exec("ALTER TABLE gens ADD COLUMN adulte INT DEFAULT 0; ALTER TABLE gens ADD COLUMN age INT DEFAULT 0; ALTER TABLE gens ADD COLUMN age_e TEXT DEFAULT ''; ALTER TABLE gens ADD COLUMN age_le INT DEFAULT 0; ALTER TABLE gens ADD COLUMN par TEXT DEFAULT ''; CREATE INDEX g2 ON gens(par); PRAGMA user_version=7"); $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 8) { /* m203-m206 : catégorie et contacts du profil, titre et #hashtags des publications, vues */
    $b->exec('BEGIN IMMEDIATE'); if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 8) $b->exec("ALTER TABLE gens ADD COLUMN cat TEXT DEFAULT ''; ALTER TABLE gens ADD COLUMN ct TEXT DEFAULT ''; ALTER TABLE contenus ADD COLUMN titre TEXT DEFAULT ''; ALTER TABLE contenus ADD COLUMN tags TEXT DEFAULT ''; CREATE TABLE IF NOT EXISTS vues(cid TEXT, qui TEXT, jour INT, PRIMARY KEY(cid,qui,jour)); PRAGMA user_version=8"); $b->exec('COMMIT');
  }
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 9) { /* v51 (m223) : nom affiché sous la photo */
    $b->exec('BEGIN IMMEDIATE'); if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 9) $b->exec("ALTER TABLE gens ADD COLUMN aff TEXT DEFAULT ''; PRAGMA user_version=9"); $b->exec('COMMIT');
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
function inscrit($u, $frais = false) {
  if (in_array($u['email'], EQUIPE, true)) stop('equipe', 403);
  $uid = $u['uid']; $p = $frais ? null : une('SELECT * FROM gens WHERE uid=?', $uid); if ($p && $p['etat'] === 'ok' && !$p['parti'] && $p['sync'] > time() - 300) return $p; $f = fiche($uid);
  if (!$f) { $j = google(U_BASE . "/members/$uid", 'GET', null, [200, 404]); if (!$j) stop('compte', 404); $m = array_map('dec', $j['fields'] ?? []); $f = ['type' => 'member', 'name' => $m['username'] ?? '', 'status' => empty($m['banned']) ? 'ok' : 'no']; }
  $e = $f['status'] ?? 'wait'; if ($e === 'pause' && !empty($f['until']) && strtotime($f['until']) < time()) $e = $f['before'] ?? 'ok';
  $n = (string)($f['name'] ?? '');
  sql('INSERT INTO gens(uid,nom,cle,type,etat,parti,jour,mois) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET nom=excluded.nom,cle=excluded.cle,type=excluded.type,etat=excluded.etat,parti=excluded.parti,jour=excluded.jour,mois=excluded.mois',
    $uid, $n, strtolower($n), $f['type'] ?? 'member', $e, empty($f['bye']) ? 0 : 1, $f['birth']['d'] ?? null, $f['birth']['m'] ?? null);
  sql('UPDATE gens SET sync=? WHERE uid=?', time(), $uid); return une('SELECT * FROM gens WHERE uid=?', $uid);
}
/* comptes déjà inscrits, jamais encore ouverts : ils apparaissent aussi sur l'accueil */
function gens_ajoute($uid, $f) {
  if (empty($f['name']) || ($f['status'] ?? '') !== 'ok' || !empty($f['bye'])) return; $n = (string)$f['name'];
  sql('INSERT OR IGNORE INTO gens(uid,nom,cle,type,etat,parti,jour,mois) VALUES(?,?,?,?,?,0,?,?)', $uid, $n, strtolower($n), $f['type'] ?? 'member', 'ok', $f['birth']['d'] ?? null, $f['birth']['m'] ?? null);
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
  sql("DELETE FROM jaime WHERE (ou='c' AND ref=?) OR (ou='m' AND ref IN (SELECT CAST(id AS TEXT) FROM commentaires WHERE cid=?))", $id, $id);
  foreach (['DELETE FROM chat WHERE cid=?', 'DELETE FROM favoris WHERE cid=?', 'DELETE FROM notifs WHERE ref=?', 'DELETE FROM commentaires WHERE cid=?', 'DELETE FROM contenus WHERE id=?'] as $q) sql($q, $id);
}
function contenus_efface($uid) {
  if (!is_file(prive('site.sqlite'))) return;
  foreach (sql('SELECT id FROM contenus WHERE uid=?', $uid)->fetchAll() as $c) media_retire($c['id']);
  sql('DELETE FROM prives WHERE fil IN (SELECT id FROM fils WHERE a=? OR b=?)', $uid, $uid); sql('DELETE FROM fils WHERE a=? OR b=?', $uid, $uid);
  foreach (['DELETE FROM lives WHERE uid=?', 'DELETE FROM abos WHERE uid=?', 'DELETE FROM abos WHERE qui=?', 'DELETE FROM chat WHERE uid=?', 'DELETE FROM muets WHERE uid=?', 'DELETE FROM jaime WHERE uid=?', 'DELETE FROM favoris WHERE uid=?', 'DELETE FROM notifs WHERE uid=?', 'DELETE FROM notifs WHERE de=?', "DELETE FROM jaime WHERE ou='m' AND ref IN (SELECT CAST(id AS TEXT) FROM commentaires WHERE uid=?)", 'DELETE FROM suivis WHERE uid=?', 'DELETE FROM suivis WHERE qui=?', 'DELETE FROM commentaires WHERE uid=?', 'DELETE FROM bloques WHERE uid=?', 'DELETE FROM bloques WHERE qui=?', "UPDATE gens SET par='' WHERE par=?", 'DELETE FROM gens WHERE uid=?', "UPDATE signalements SET de='' WHERE de=?", "UPDATE signalements SET traite=1,suite=COALESCE(suite,'compte'),copie='',autour='' WHERE contre=?"] as $q) sql($q, $uid);
}
function contenus_menage() {
  foreach (glob(prive('depots/*')) ?: [] as $f) if (filemtime($f) < time() - 7200) @unlink($f);
  if (!is_file(prive('site.sqlite'))) return;
  foreach (sql("SELECT id FROM contenus WHERE fin>0 AND fin<? AND id NOT IN (SELECT ref FROM signalements WHERE traite=0 AND ou='contenu') AND id NOT IN (SELECT h.cid FROM chat h JOIN signalements s ON s.ou='live' AND s.ref=CAST(h.id AS TEXT) WHERE s.traite=0)", time())->fetchAll() as $c) media_retire($c['id']);
  sql('DELETE FROM notifs WHERE le<?', time() - 60 * 86400); sql('DELETE FROM muets WHERE fin<?', time());
  sql("DELETE FROM chat WHERE le<? AND CAST(id AS TEXT) NOT IN (SELECT ref FROM signalements WHERE traite=0 AND ou='live')", time() - 30 * 86400);
  foreach (sql("SELECT uid FROM gens WHERE age_e='attente'")->fetchAll() as $g) { $f = photos($g['uid']); if (!$f['piece'] || !$f['selfie']) sql("UPDATE gens SET age_e='' WHERE uid=?", $g['uid']); } /* photos effacées après 30 jours : à renvoyer */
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

/* ---------- réglages : qui voit quoi ---------- */
const CHOIX = ['photos' => ['tous', 'membres', 'moi'], 'jour' => ['tous', 'membres', 'moi'], 'suivis' => ['tous', 'membres', 'moi'], 'inv' => ['tous', 'createurs', 'personne'], 'prive' => [0, 1], 'enligne' => [0, 1], 'cherche' => [0, 1], 'm_mp' => [0, 1], 'm_inv' => [0, 1], 'm_live' => [0, 1], 'm_com' => [0, 1], 'm_pub' => [0, 1]];
function reg($p) { return array_intersect_key(json_decode((string)($p['reg'] ?? ''), true) ?: [], CHOIX) + ['photos' => ($p['type'] ?? '') === 'creator' ? 'tous' : 'membres', 'jour' => 'moi', 'suivis' => 'moi', 'inv' => 'tous', 'prive' => 0, 'enligne' => 1, 'cherche' => 1, 'm_mp' => 1, 'm_inv' => 1, 'm_live' => 1, 'm_com' => 0, 'm_pub' => 0]; }
/* âge vérifié : un modèle accepté (sa pièce a été contrôlée), ou un membre accepté par le directeur */
function majeur($g) { return $g && (($g['type'] === 'creator' && $g['etat'] === 'ok') || $g['age'] > 0); }
function voit18($moi) { static $m = []; if ($moi === '') return false; return $m[$moi] ?? ($m[$moi] = majeur(une('SELECT * FROM gens WHERE uid=?', $moi))); }
/* sites de lives pour adultes : réservés aux pages 18+ */
const SITES18 = 'chaturbate|stripchat|cam4|camsoda|bongacams|livejasmin|myfreecams|streamate|flirt4free|imlive|xcams|cams|jerkmate|xlovecam|onlyfans|fansly|mym|fancentro|manyvids|admireme|pornhub|xvideos|xhamster|youporn|redtube|xnxx|brazzers|modelhub|clips4sale|sextpanther';
function site18($l) { $h = (string)parse_url((string)$l, PHP_URL_HOST); return (bool)preg_match('/(^|\.)(' . SITES18 . ')\.[a-z.]{2,12}$/i', $h); }
function pour($v, $moi) { return $v === 'tous' || ($v === 'membres' && $moi !== ''); }
function accepte($p, $moi) { return $moi !== '' && une('SELECT 1 x FROM suivis WHERE uid=? AND qui=? AND etat=1', $moi, $p['uid']) !== null; }
/* '' : ouvert ; sinon la raison : prive, compte (il faut être connecté), moi */
function ferme($p, $moi) {
  if ($p['uid'] === $moi) return ''; $r = reg($p); if (bloque($p['uid'], $moi)) return 'moi';
  if ($r['prive'] && !accepte($p, $moi)) return 'prive'; if ($p['adulte'] && !voit18($moi)) return 'age'; if ($r['prive']) return '';
  return pour($r['photos'], $moi) ? '' : ($r['photos'] === 'membres' ? 'compte' : 'moi');
}
function ouvert($p) { if (in_array($p['k'] ?? '', CHAT_K, true)) return false; /* envoyé seulement dans le chat : jamais sans compte */ if (!empty($p['adulte'])) return false; $r = reg($p); return !$r['prive'] && $r['photos'] === 'tous'; } /* visible sans compte */
function la($p) { return $p['vu'] > time() - 180 && reg($p)['enligne']; }

/* ---------- notifications et e-mails ---------- */
function notif($a, $de, $k, $ref = '', $txt = '') {
  if ($a === $de || bloque($a, $de)) return;
  if ($k !== 'com' && une('SELECT 1 x FROM notifs WHERE uid=? AND de=? AND k=? AND ref=? AND lu=0 AND le>?', $a, $de, $k, (string)$ref, time() - 86400)) return;
  sql('INSERT INTO notifs(uid,de,k,ref,txt,le) VALUES(?,?,?,?,?,?)', $a, $de, $k, (string)$ref, mb_substr($txt, 0, 80), time());
  $m = ['mp' => 'm_mp', 'inv' => 'm_inv', 'demande' => 'm_inv', 'com' => 'm_com', 'pub' => 'm_pub', 'live' => 'm_live'][$k] ?? null; $p = $m ? une('SELECT * FROM gens WHERE uid=?', $a) : null;
  if ($p && reg($p)[$m] && $p['vu'] < time() - 300 && visible($p)) apres(fn() => alerte($a, $de, $k));
}
/* après la réponse : la personne n'attend pas l'envoi des e-mails */
function apres($f) {
  static $l = null;
  if ($l === null) { $l = []; register_shutdown_function(function () use (&$l) {
    foreach (['litespeed_finish_request', 'fastcgi_finish_request'] as $z) if (function_exists($z)) { $z(); break; }
    ignore_user_abort(true); foreach (array_slice($l, 0, 30) as $g) { try { $g(); } catch (Throwable $e) { if (!($e instanceof Stop)) error_log('hc ' . $e->getMessage()); } }
  }); }
  $l[] = $f;
}
function alerte($a, $de, $k) {
  limite("al-$a-$k", 1); /* une fois par heure au plus */
  $q = une('SELECT nom FROM gens WHERE uid=?', $de)['nom'] ?? ''; $f = fiche($a) ?: []; $l = ($f['lang'] ?? 'en') === 'fr' ? 'fr' : 'en';
  $T = ['mp' => ['{x} vous a écrit', '{x} sent you a message', 'Vous avez reçu un message privé.', 'You have a new private message.'], 'inv' => ['{x} souhaite vous écrire', '{x} wants to write to you', 'Vous avez reçu une invitation. Acceptez-la pour discuter.', 'You have received an invitation. Accept it to chat.'],
    'demande' => ['{x} demande l’accès à votre compte', '{x} asks for access to your account', 'Votre compte est privé. Acceptez ou refusez cette demande.', 'Your account is private. Accept or decline this request.'],
    'com' => ['{x} a commenté un de vos contenus', '{x} commented on your post', 'Ouvrez votre espace pour lire le commentaire.', 'Open your space to read the comment.'], 'pub' => ['{x} a publié du nouveau', '{x} posted something new', 'Une personne que vous suivez a publié un contenu.', 'Someone you follow has posted something new.'],
    'live' => ['{x} est en live maintenant', '{x} is live now', 'Ouvrez sa page et touchez « Regarder » pour rejoindre le live.', 'Open the profile and tap “Watch” to join the live.']][$k];
  $s = str_replace('{x}', $q, $T[$l === 'fr' ? 0 : 1]); $nom = $f['name'] ?? '';
  courrier($a, [$s, $s, $l === 'fr' ? "Bonjour $nom,\n\n$T[2]\n\nVous choisissez les e-mails reçus dans Paramètres, partie E-mails." : "Hello $nom,\n\n$T[3]\n\nYou choose the emails you receive in Settings, Emails.", $l === 'fr' ? 'Ouvrir mon espace' : 'Open my space'], $l, $f['type'] ?? 'member');
}
function courrier($uid, $m, $l, $type, $to = null) { $to = $to ?: (google(U_AUTH . ':lookup', 'POST', ['localId' => [$uid]])['users'][0]['email'] ?? ''); return $to ? poste($to, null, $l, ['type' => $type], $m) : 'adresse'; }

/* ---------- ce que voit une personne ---------- */
function carte($p, $moi = false, $qui = '') {
  $r = reg($p); $j = $moi || pour($r['jour'], $qui); $s = $moi || (pour($r['suivis'], $qui) && !($r['prive'] && !accepte($p, $qui)));
  $c = $p['cache'] && !$moi;
  return ['uid' => $p['uid'], 'nom' => $p['nom'], 'type' => $p['type'], 'photo' => $p['avatar'] && !$c ? lien_media($p['avatar'], false, $moi && $p['cache']) : '', 'cover' => $p['cover'] && !$c ? lien_media($p['cover'], false, $moi && $p['cache']) : '',
    'aff' => (string)($p['aff'] ?? ''), 'bio' => $c ? '' : $p['bio'], 'cat' => $c ? '' : (string)($p['cat'] ?? ''), 'ct' => $c || (!$moi && $p['adulte'] && !voit18($qui)) ? (object)[] : (object)(json_decode((string)($p['ct'] ?? ''), true) ?: []), /* v50 : créatrice 18+ : contacts seulement pour les 18+ confirmés */ 'lien' => $c || (!$moi && $p['adulte'] && !voit18($qui)) ? '' : $p['lien'], 'x18' => (int)$p['adulte'], 'jour' => $j ? $p['jour'] : null, 'mois' => $j ? $p['mois'] : null, 'prive' => (int)$r['prive'], 'la' => la($p), 'suit' => !$s ? null : (int)une('SELECT COUNT(*) n FROM suivis s JOIN gens g ON g.uid=s.qui WHERE s.uid=? AND s.etat=1 AND g.etat=\'ok\' AND g.parti=0', $p['uid'])['n']] + ($moi ? ['cache' => (int)$p['cache'], 'maj' => majeur($p) ? 1 : 0, 'age_e' => $p['age_e'], 'inv' => reg($p)['inv']] : []) + ($p['type'] === 'creator' ? ['abos' => (int)une("SELECT COUNT(*) n FROM abos a JOIN gens g ON g.uid=a.uid WHERE a.qui=? AND g.etat='ok' AND g.parti=0", $p['uid'])['n'], 'live' => en_live($p)] : []);
}
/* publication sans photo : une image est fabriquée avec le texte, pour s'afficher partout comme les autres */
function img_txt($x) {
  $w = preg_split('/\s+/u', trim($x)); $l = ['']; foreach ($w as $m) { while (mb_strlen($m) > 20) { $l[] = mb_substr($m, 0, 20); $m = mb_substr($m, 20); } if (mb_strlen(end($l)) + mb_strlen($m) > 20 && end($l) !== '') $l[] = ''; $l[count($l) - 1] = trim(end($l) . ' ' . $m); }
  $l = array_values(array_filter($l, fn($y) => $y !== '')); if (count($l) > 7) { $l = array_slice($l, 0, 7); $l[6] .= '…'; } $y = 300 - (count($l) - 1) * 29 + 15; $t = ''; foreach ($l as $i => $m) $t .= '<text x="300" y="' . ($y + $i * 58) . '">' . htmlspecialchars($m, ENT_QUOTES | ENT_XML1 | ENT_SUBSTITUTE, 'UTF-8') . '</text>';
  return 'data:image/svg+xml;base64,' . base64_encode('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#4a14b8"/><stop offset="1" stop-color="#1a0a45"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><g fill="#fff" font-family="Inter,Roboto,Arial,sans-serif" font-size="44" font-weight="600" text-anchor="middle">' . $t . '</g></svg>');
}
function lien_c($c, $v = false, $s = false) { return $c['k'] === 't' ? img_txt($c['txt']) : lien_media($c['id'], $v, $s); }
const TRI = "AND k IN ('p','v','r','s','t') AND (fin=0 OR fin>%d)";
function tuile($c, $moi = false, $s = false) { $s = $s || ($moi && $c['cache']); return ['aime' => (int)($c['aime'] ?? 0), 'moi' => !empty($c['moi']), 'fav' => !empty($c['fav']), 'fvn' => (int)($c['fvn'] ?? 0), 'id' => $c['id'], 'k' => $c['k'], 'film' => (int)$c['film'], 'txt' => $c['txt'], 'titre' => (string)($c['titre'] ?? ''), 'tags' => ($c['tags'] ?? '') === '' ? [] : explode(' ', $c['tags']), 'vues' => (int)($c['vues'] ?? 0), 'sec' => (int)$c['sec'], 'le' => (int)$c['le'], 'fin' => (int)$c['fin'], 'com' => (int)$c['com'], 'nb' => (int)($c['nb'] ?? 0), 'vig' => lien_c($c, true, $s), 'src' => lien_c($c, false, $s)] + ($moi ? ['cache' => (int)$c['cache']] : []); }
const PLUS = "(SELECT COUNT(*) FROM commentaires m WHERE m.cid=c.id AND m.cache=0) nb,(SELECT COUNT(*) FROM jaime j WHERE j.ou='c' AND j.ref=c.id) aime,(SELECT 1 FROM jaime j WHERE j.ou='c' AND j.ref=c.id AND j.uid=?) moi,(SELECT 1 FROM favoris f WHERE f.cid=c.id AND f.uid=?) fav,(SELECT COUNT(*) FROM favoris f2 WHERE f2.cid=c.id) fvn,(SELECT COUNT(*) FROM vues v WHERE v.cid=c.id) vues";
function tuiles($p, $moi, $qui) { $s = !ouvert($p); return array_map(fn($c) => tuile($c, $moi, $s), sql('SELECT c.*,' . PLUS . ' FROM contenus c WHERE uid=? ' . sprintf(TRI, time()) . ($moi ? '' : ' AND cache=0') . ' ORDER BY le DESC, id LIMIT 600', $qui, $qui, $p['uid'])->fetchAll()); }
function bloque($a, $b) { return $a !== '' && $b !== '' && une('SELECT 1 x FROM bloques WHERE uid=? AND qui=?', $a, $b) !== null; }
function un_contenu($id, $moi) {
  $c = id_ok($id) ? une('SELECT c.*,' . PLUS . ' FROM contenus c WHERE id=? ' . sprintf(TRI, time()), $moi, $moi, $id) : null; if (!$c) stop('parti', 404);
  $p = une('SELECT * FROM gens WHERE uid=?', $c['uid']); if ($c['uid'] !== $moi && ($c['cache'] || !visible($p))) stop('parti', 404); $z = ferme($p, $moi); if ($z) stop(['compte' => 'compte_requis', 'age' => 'age_requis'][$z] ?? 'ferme_prive', 403);
  return [$c, $p];
}
/* « aimé par X et N autres » : une personne suivie d'abord ; jamais un compte privé ou caché */
function liker($id, $moi) {
  foreach (sql("SELECT g.* FROM jaime j JOIN gens g ON g.uid=j.uid LEFT JOIN suivis s ON s.uid=? AND s.qui=g.uid AND s.etat=1 WHERE j.ou='c' AND j.ref=? AND j.uid<>? AND g.etat='ok' AND g.parti=0 ORDER BY s.qui IS NULL,j.le DESC LIMIT 30", $moi, $id, $moi)->fetchAll() as $g) { $r = reg($g); if (!$r['prive'] && $r['cherche'] && !bloque($g['uid'], $moi)) return $g['nom']; }
  return '';
}
function lit_commentaires($c, $moi) {
  $o = sql("SELECT m.*,g.nom,g.type,g.avatar,g.cache gc,(SELECT COUNT(*) FROM jaime j WHERE j.ou='m' AND j.ref=CAST(m.id AS TEXT)) aime,(SELECT 1 FROM jaime j WHERE j.ou='m' AND j.ref=CAST(m.id AS TEXT) AND j.uid=?) moi FROM commentaires m JOIN gens g ON g.uid=m.uid WHERE m.cid=? AND m.cache=0 AND g.etat='ok' AND g.parti=0 AND NOT EXISTS(SELECT 1 FROM bloques b WHERE b.qui=m.uid AND b.uid IN (?,?)) ORDER BY m.id DESC LIMIT 300", $moi, $c['id'], $c['uid'], $moi)->fetchAll();
  return array_map(fn($m) => ['n' => (int)$m['id'], 'uid' => $m['uid'], 'nom' => $m['nom'], 'type' => $m['type'], 'photo' => $m['avatar'] && !$m['gc'] ? lien_media($m['avatar']) : '', 'txt' => $m['txt'], 'le' => (int)$m['le'], 'aime' => (int)$m['aime'], 'moi' => !empty($m['moi'])], array_reverse($o));
}

/* ---------- lives : annoncés ici, regardés sur Instagram, TikTok... ---------- */
/* v50 : bio courte, 150 caractères et 4 lignes au maximum */
function bio150($x) { return trim(preg_replace("/\n{3,}/", "\n\n", txt(str_replace("\r", '', (string)$x), 1000))); } /* v51 (m222) : bio longue, 1 000 caractères ; les 2 premières lignes sur le profil, le reste dans À propos */
function en_live($p) { return $p['type'] === 'creator' && $p['live_le'] > time() - DUREE_LIVE; }
/* le prochain passage, dans le fuseau horaire de la créatrice ou du créateur ; chacun le voit ensuite à son heure */
function prochain($l) {
  try { $z = new DateTimeZone($l['tz']); } catch (Throwable $e) { $z = new DateTimeZone('UTC'); }
  $n = new DateTimeImmutable('now', $z); [$h, $m] = array_map('intval', explode(':', $l['h'])); $x = $n->modify('+' . (($l['d'] + 8 - (int)$n->format('N')) % 7) . ' days')->setTime($h, $m);
  return ($x->getTimestamp() < time() - 1800 ? $x->modify('+7 days') : $x)->getTimestamp();
}
/* live ailleurs que sur les cinq plateformes connues : la créatrice écrit le nom et le lien */
function plateforme($n) { $n = txt(is_string($n) ? $n : '', 20); foreach (PLATEFORMES as $k => $x) if (strcasecmp($k, $n) === 0) return $k; if (!preg_match('/\pL/u', $n) || !preg_match('/^[\pL\pN .+_-]{2,20}$/Du', $n) || strcasecmp($n, 'Other') === 0) stop('nom_live'); return $n; }
function lien_live($l, $pf, $p) {
  $l = txt($l, 300); if (!preg_match('~^https?://~i', $l)) $l = 'https://' . $l; $l = preg_replace('~^http:~i', 'https:', $l);
  if (preg_match('/["<>\s\\\\@]/', preg_replace('~/@~', '/', $l)) || !preg_match('~^https://([a-z0-9-]+\.)*(' . (PLATEFORMES[$pf] ?? '[a-z0-9-]+\.[a-z]{2,24}') . ')([/?#]|$)~i', $l)) stop(isset(PLATEFORMES[$pf]) ? 'lien_live' : 'lien_autre'); if (!$p['adulte'] && site18($l)) stop('site18'); return $l;
}
function live_bref($g) { if ($g['type'] !== 'creator') return null; $n = array_map('prochain', sql('SELECT * FROM lives WHERE uid=?', $g['uid'])->fetchAll()); return ['on' => en_live($g) ? 1 : 0, 'at' => $n ? min($n) : 0]; }
function lives($p, $moi) {
  if ($p['type'] !== 'creator') return null; $h = array_map(fn($l) => ['id' => (int)$l['id'], 'p' => $l['p'], 'at' => prochain($l)] + ($l['l'] !== '' ? ['l' => $l['l']] : []), sql('SELECT * FROM lives WHERE uid=?', $p['uid'])->fetchAll()); usort($h, fn($a, $b) => $a['at'] - $b['at']);
  return ['on' => en_live($p) ? ['p' => $p['live_p'], 'l' => $p['live_l'], 'le' => (int)$p['live_le'], 'x' => isset(PLATEFORMES[$p['live_p']]) ? 0 : 1] : null, 'h' => $h, 'abo' => $moi !== '' && une('SELECT 1 x FROM abos WHERE uid=? AND qui=?', $moi, $p['uid']) !== null];
}

/* ---------- chat live : un seul chat, ouvert à tous ; seuls les créateurs partagent des photos et vidéos ---------- */
function chat_media($i) { if ($i !== '' && une("SELECT 1 x FROM contenus WHERE id=? AND k IN ('hp','hv','hr')", $i)) media_retire($i); }
function chat($moi) {
  $cr = $moi !== '' && (une('SELECT type FROM gens WHERE uid=?', $moi)['type'] ?? '') === 'creator'; $o = [];
  foreach (sql("SELECT h.*,g.nom,g.type,g.avatar,g.cache gc,(SELECT fin FROM muets m WHERE m.uid=h.uid) fin,c.film,c.sec,c.cache cc FROM chat h JOIN gens g ON g.uid=h.uid LEFT JOIN contenus c ON c.id=h.cid WHERE h.cache=0 AND g.etat='ok' AND g.parti=0 AND NOT EXISTS(SELECT 1 FROM bloques b WHERE b.uid=? AND b.qui=h.uid) ORDER BY h.id DESC LIMIT 100", $moi)->fetchAll() as $h) {
    if ($h['cid'] !== '' && ($h['film'] === null || $h['cc'])) continue;
    if ($h['muet']) { $o[] = ['n' => (int)$h['id'], 'nom' => $h['nom'], 'muet' => (int)$h['muet'], 'le' => (int)$h['le']]; continue; }
    $x = ['n' => (int)$h['id'], 'uid' => $h['uid'], 'nom' => $h['nom'], 'type' => $h['type'], 'photo' => $h['avatar'] && !$h['gc'] ? lien_media($h['avatar']) : '', 'txt' => $h['txt'], 'le' => (int)$h['le']];
    if ($h['cid'] !== '') $x['m'] = ['film' => (int)$h['film'], 'sec' => (int)$h['sec']] + ($moi === '' ? [] : ['vig' => lien_media($h['cid'], true, true), 'src' => lien_media($h['cid'], false, true)]); /* sans compte : rien n'est envoyé, l'image est remplacée */
    if ($cr && $h['type'] === 'member' && $h['fin'] > time()) $x['coupe'] = 1; $o[] = $x;
  }
  return array_reverse($o);
}
function chat_rep($moi, $v = '') {
  $l = chat($moi); $f = $moi === '' ? null : une('SELECT fin FROM muets WHERE uid=? AND fin>?', $moi, time()); $r = ['ms' => $l, 'muet' => $f ? (int)$f['fin'] : 0]; $k = substr(md5(json_encode($r)), 0, 12); return $v === $k ? ['pareil' => 1] : $r + ['v' => $k];
}

/* ---------- suivre et messages privés ---------- */
function mini($g) { return ['uid' => $g['uid'], 'nom' => $g['nom'], 'type' => $g['type'], 'photo' => $g['avatar'] && !$g['cache'] ? lien_media($g['avatar']) : '', 'la' => la($g)]; }
function suivis($uid) { return array_map('mini', sql("SELECT g.* FROM suivis s JOIN gens g ON g.uid=s.qui WHERE s.uid=? AND s.etat=1 AND g.etat='ok' AND g.parti=0 ORDER BY s.le DESC LIMIT 200", $uid)->fetchAll()); }
function suiveurs($uid, $etat) { return array_map('mini', sql("SELECT g.* FROM suivis s JOIN gens g ON g.uid=s.uid WHERE s.qui=? AND s.etat=? AND g.etat='ok' AND g.parti=0 ORDER BY s.le DESC LIMIT 500", $uid, $etat)->fetchAll()); }
function favoris($uid) {
  $o = [];
  foreach (sql('SELECT c.*,' . PLUS . ' FROM favoris v JOIN contenus c ON c.id=v.cid WHERE v.uid=? AND c.cache=0 ' . sprintf(str_replace(' k ', ' c.k ', TRI), time()) . ' ORDER BY v.le DESC LIMIT 300', $uid, $uid, $uid)->fetchAll() as $c) { $p = une('SELECT * FROM gens WHERE uid=?', $c['uid']); if (visible($p) && !ferme($p, $uid)) $o[] = tuile($c, false, !ouvert($p)) + ['qui' => mini($p)]; }
  return $o;
}
/* plusieurs « j'aime » sur le même contenu = une seule ligne */
function liste_notifs($uid) {
  $o = []; $deja = [];
  foreach (sql("SELECT n.*,g.nom,g.type,g.avatar,g.cache,g.vu,g.reg,g.uid guid FROM notifs n JOIN gens g ON g.uid=n.de WHERE n.uid=? AND g.etat='ok' AND g.parti=0 AND NOT EXISTS(SELECT 1 FROM bloques b WHERE b.uid=? AND b.qui=n.de) ORDER BY n.id DESC LIMIT 150", $uid, $uid)->fetchAll() as $n) {
    $z = in_array($n['k'], ['aime', 'aimem', 'mp'], true) ? $n['k'] . '|' . $n['ref'] . '|' . $n['lu'] : '';
    if ($z && isset($deja[$z])) { if ($n['k'] !== 'mp') $o[$deja[$z]]['plus']++; $o[$deja[$z]]['ids'][] = (int)$n['id']; continue; } if (count($o) >= 60) break;
    $x = ['ids' => [(int)$n['id']], 'k' => $n['k'], 'ref' => $n['ref'], 'txt' => $n['txt'], 'le' => (int)$n['le'], 'lu' => (int)$n['lu'], 'plus' => 0, 'qui' => mini(['uid' => $n['guid']] + $n)];
    if (id_ok($n['ref']) && ($c = une('SELECT * FROM contenus WHERE id=?', $n['ref']))) { $p = une('SELECT * FROM gens WHERE uid=?', $c['uid']); if (ferme($p, $uid) || ($c['cache'] && $c['uid'] !== $uid) || ($c['fin'] && $c['fin'] < time())) continue; $x += ['vig' => lien_c($c, true, !ouvert($p) || $c['cache']), 'de' => $p['nom'], 'film' => (int)$c['film'], 'moi' => $c['uid'] === $uid]; }
    if ($n['k'] === 'demande' && !une('SELECT 1 x FROM suivis WHERE uid=? AND qui=? AND etat=0', $n['de'], $uid)) $x['fait'] = 1;
    if ($z) $deja[$z] = count($o); $o[] = $x;
  }
  return $o;
}
function neuves($uid) { $n = 0; foreach (liste_notifs($uid) as $x) if (!$x['lu']) $n++; return $n; }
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
  $m = sql('SELECT id,de,txt,le FROM prives WHERE fil=? AND cache=0 AND id>? ORDER BY id DESC LIMIT 200', $f['id'], $apres)->fetchAll(); sql('UPDATE prives SET lu=1 WHERE fil=? AND de<>? AND lu=0', $f['id'], $uid); sql("UPDATE notifs SET lu=1 WHERE uid=? AND k='mp' AND ref=? AND lu=0", $uid, (string)$f['id']);
  return array_map(fn($x) => ['n' => (int)$x['id'], 'moi' => $x['de'] === $uid, 'txt' => $x['txt'], 'le' => (int)$x['le']], array_reverse($m));
}

/* ---------- accueil : vrais créateurs, membres et reels ---------- */
function coupes($uid) { /* personnes bloquées, dans les deux sens */ if ($uid === '') return []; return array_flip(array_column(sql('SELECT qui x FROM bloques WHERE uid=? UNION SELECT uid FROM bloques WHERE qui=?', $uid, $uid)->fetchAll(), 'x')); }
function mes_suivis($uid) { return $uid === '' ? [] : array_column(sql('SELECT qui,etat FROM suivis WHERE uid=?', $uid)->fetchAll(), 'etat', 'qui'); }
function accueil($tab, $q, $de, $moi, $type = 'creator') { /* $type : reels des créateurs ou des membres, jamais mélangés */
  $non = coupes($moi); $su = mes_suivis($moi); $o = []; $i = 0; $par = 24; $cle = $q === '' ? '%' : '%' . addcslashes(strtolower($q), '%_\\') . '%';
  $etat = fn($u) => isset($su[$u]) ? ($su[$u] ? 1 : 2) : 0;
  if ($tab === 'reels') $l = sql("SELECT c.uid cu,c.id cid,g.* FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.k='r' AND c.cache=0 AND g.type=? AND g.etat='ok' AND g.parti=0 AND g.cle LIKE ? ESCAPE '\\' ORDER BY c.le DESC LIMIT 3000", $type, $cle);
  else $l = sql("SELECT g.*,(SELECT MAX(le) FROM contenus c WHERE c.uid=g.uid AND c.cache=0 AND c.k IN ('p','v','r')) der FROM gens g WHERE g.type=? AND g.etat='ok' AND g.parti=0 AND g.cle LIKE ? ESCAPE '\\' ORDER BY der IS NULL,der DESC,g.rowid DESC LIMIT 3000", $tab === 'membres' ? 'member' : 'creator', $cle);
  while ($g = $l->fetch()) {
    if (isset($non[$g['uid']]) || !reg($g)['cherche']) continue; $z = ferme($g, $moi); if ($tab === 'reels' && $z) continue;
    if ($i++ < $de) continue; if (count($o) >= $par) return ['l' => $o, 'suite' => $de + $par];
    $c = null; if (!$z) $c = $tab === 'reels' ? une('SELECT c.*,' . PLUS . ' FROM contenus c WHERE c.id=?', $moi, $moi, $g['cid']) : une('SELECT c.*,' . PLUS . " FROM contenus c WHERE c.uid=? AND c.cache=0 AND c.k IN ('p','v','r') ORDER BY c.le DESC LIMIT 1", $moi, $moi, $g['uid']);
    $o[] = ['qui' => mini($g) + ($tab === 'createurs' ? ['live' => $z && $z !== 'age' ? ['on' => 0, 'at' => 0] : live_bref($g)] : []) + ($g['adulte'] ? ['x18' => 1] : []), 'ferme' => $z, 'suivi' => $etat($g['uid']), 'c' => $c ? tuile($c, false, !ouvert($g)) : null];
  }
  return ['l' => $o, 'suite' => 0];
}
/* m206 : titre et #hashtags d'une publication ; m204 : contacts du profil */
function tags_de($d) { $o = []; foreach ((array)($d['tags'] ?? []) as $x) { $x = mb_strtolower(ltrim(trim((string)$x), '#')); if (preg_match('/^[\p{L}\p{N}_]{1,30}$/u', $x) && !in_array($x, $o, true)) $o[] = $x; if (count($o) >= 5) break; } return implode(' ', $o); }
function contacts_de($d) {
  $o = []; $m = txt($d['mail'] ?? '', 120); $w = preg_replace('/[\s.()-]/', '', txt($d['wa'] ?? '', 30)); $g = ltrim(txt($d['tg'] ?? '', 40), '@'); $n = ltrim(txt($d['sc'] ?? '', 40), '@');
  if ($m !== '') { if (!filter_var($m, FILTER_VALIDATE_EMAIL)) stop('ct_mail'); $o['mail'] = $m; }
  if ($w !== '') { if (!preg_match('/^\+?[0-9]{6,16}$/', $w)) stop('ct_wa'); $o['wa'] = $w; }
  if ($g !== '') { if (!preg_match('/^[A-Za-z0-9_]{5,32}$/', $g)) stop('ct_tg'); $o['tg'] = $g; }
  if ($n !== '') { if (!preg_match('/^[A-Za-z0-9._-]{3,30}$/', $n)) stop('ct_sc'); $o['sc'] = $n; }
  /* v51 (m222-m224) : YouTube, TikTok, Instagram (un nom ou un lien de la plateforme) et Mon business (un site) */
  foreach (['yt' => 'youtube\.com|youtu\.be', 'tk' => 'tiktok\.com', 'ig' => 'instagram\.com'] as $k => $h) { $v = txt($d[$k] ?? '', 120); if ($v === '') continue;
    if (preg_match('~^(https?://)?([a-z0-9-]+\.)*(' . $h . ')(/|$)~i', $v)) { $v = preg_replace('~^(https?://)?~i', 'https://', $v); if (preg_match('/["<>\s\\\\]/', $v)) stop('ct_' . $k); $o[$k] = $v; }
    else { $v = ltrim($v, '@'); if (!preg_match('/^[A-Za-z0-9._-]{2,40}$/', $v)) stop('ct_' . $k); $o[$k] = $v; } }
  $b = txt($d['biz'] ?? '', 200); if ($b !== '') { if (!preg_match('~^https?://~i', $b)) $b = 'https://' . $b; if (!filter_var($b, FILTER_VALIDATE_URL) || !preg_match('~^https://[a-z0-9.-]+\.[a-z]{2,}([/?#]|$)~i', $b) || preg_match('/["<>\s]/', $b) || site18($b)) stop('ct_biz'); $o['biz'] = $b; }
  return $o ? json_encode($o) : '';
}
/* m203 : followers — on montre seulement ceux qui acceptent que l'on voie qui ils suivent */
function fans($p, $moi, $tout = false) {
  $non = coupes($moi); $n = (int)une("SELECT COUNT(*) n FROM suivis s JOIN gens g ON g.uid=s.uid WHERE s.qui=? AND s.etat=1 AND g.etat='ok' AND g.parti=0", $p['uid'])['n']; $l = [];
  foreach (sql("SELECT g.* FROM suivis s JOIN gens g ON g.uid=s.uid WHERE s.qui=? AND s.etat=1 AND g.etat='ok' AND g.parti=0 ORDER BY g.type='creator' DESC,s.le DESC LIMIT 2000", $p['uid'])->fetchAll() as $g) {
    if (isset($non[$g['uid']]) || ($g['uid'] !== $moi && !pour(reg($g)['suivis'], $moi))) continue; $l[] = mini($g); if (!$tout && count($l) >= 3) break; if (count($l) >= 500) break;
  }
  return ['n' => $n, 'l' => $l];
}
/* m202 : la recherche trouve les #hashtags, les titres des publications, les créateurs et les membres */
function cherche($q, $moi) {
  $tag = $q !== '' && $q[0] === '#'; $w = mb_strtolower(trim(ltrim($q, '#'))); $o = ['tags' => [], 'createurs' => [], 'membres' => [], 'pubs' => []]; if ($w === '') return $o;
  $non = coupes($moi); $su = mes_suivis($moi); $G = []; $tags = [];
  $l = sql("SELECT c.id,c.uid,c.txt || ' ' || c.titre || ' #' || replace(c.tags, ' ', ' #') txt FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.cache=0 AND c.k IN ('p','v','r','t') AND g.etat='ok' AND g.parti=0 AND lower(c.txt || ' ' || c.titre || ' #' || replace(c.tags, ' ', ' #')) LIKE ? ESCAPE '\\' ORDER BY c.le DESC LIMIT 1000", ($tag ? '%#' : '%') . addcslashes($w, '%_\\') . '%');
  while ($c = $l->fetch()) {
    if (!isset($G[$c['uid']])) $G[$c['uid']] = une('SELECT * FROM gens WHERE uid=?', $c['uid']); $g = $G[$c['uid']];
    if (!$g || isset($non[$c['uid']]) || !reg($g)['cherche'] || ferme($g, $moi)) continue;
    preg_match_all('/(?:^|\s)#([\p{L}\p{N}_]{1,40})/u', (string)$c['txt'], $m); $ok = !$tag;
    foreach (array_unique(array_map('mb_strtolower', $m[1])) as $x) if (mb_strpos($x, $w) === 0) { $tags[$x] = ($tags[$x] ?? 0) + 1; $ok = true; }
    if (!$ok || count($o['pubs']) >= 30) continue;
    $t = une('SELECT c.*,' . PLUS . ' FROM contenus c WHERE c.id=?', $moi, $moi, $c['id']);
    $o['pubs'][] = ['c' => tuile($t, false, !ouvert($g)), 'qui' => mini($g) + ($g['type'] === 'creator' ? ['live' => live_bref($g)] : []), 'suivi' => isset($su[$g['uid']]) ? ($su[$g['uid']] ? 1 : 2) : 0];
  }
  arsort($tags); foreach (array_slice($tags, 0, 8, true) as $k => $n) $o['tags'][] = ['t' => (string)$k, 'n' => $n];
  if (!$tag) { $o['createurs'] = array_slice(accueil('createurs', mb_substr($w, 0, 20), 0, $moi)['l'], 0, 8); $o['membres'] = array_slice(accueil('membres', mb_substr($w, 0, 20), 0, $moi)['l'], 0, 8); }
  return $o;
}
/* page d'accueil : stories du moment de chaque créateur (sinon sa dernière photo ou vidéo), publications des deux côtés, derniers reels */
function fil_pub($type, $de, $moi, $par) {
  $non = coupes($moi); $su = mes_suivis($moi); $o = []; $i = 0; $vu = []; /* une seule carte par personne : sa dernière publication */
  $l = sql("SELECT c.id cid,g.* FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.k IN ('p','v','t') AND c.cache=0 AND g.type=? AND g.etat='ok' AND g.parti=0 ORDER BY c.le DESC,c.rowid DESC LIMIT 3000", $type);
  while ($g = $l->fetch()) {
    if (isset($non[$g['uid']]) || isset($vu[$g['uid']]) || !reg($g)['cherche'] || ferme($g, $moi)) continue; $vu[$g['uid']] = 1; if ($i++ < $de) continue; if (count($o) >= $par) return ['l' => $o, 'suite' => $de + $par];
    $o[] = ['qui' => mini($g) + ['prive' => reg($g)['prive'] ? 1 : 0] + ($type === 'creator' ? ['live' => live_bref($g)] : []), 'suivi' => isset($su[$g['uid']]) ? ($su[$g['uid']] ? 1 : 2) : 0, 'c' => tuile(une('SELECT c.*,' . PLUS . ' FROM contenus c WHERE c.id=?', $moi, $moi, $g['cid']), false, !ouvert($g))];
  }
  return ['l' => $o, 'suite' => 0];
}
function une_page($moi) {
  $st = fn($u) => sql('SELECT c.*,' . PLUS . " FROM contenus c WHERE c.uid=? AND c.cache=0 AND c.k='s' AND c.fin>? ORDER BY c.le LIMIT 30", $moi, $moi, $u, time())->fetchAll(); $l = [];
  foreach (accueil('createurs', '', 0, $moi)['l'] as $x) { $g = $x['ferme'] ? null : une('SELECT * FROM gens WHERE uid=?', $x['qui']['uid']); $x['s'] = $g ? array_map(fn($c) => tuile($c, false, !ouvert($g)), $st($g['uid'])) : []; $l[] = $x; }
  $r = ['ronds' => array_column($l, 'qui')]; $o = array_keys($l); usort($o, fn($a, $b) => [$l[$b]['s'] ? end($l[$b]['s'])['le'] : 0, $a] <=> [$l[$a]['s'] ? end($l[$a]['s'])['le'] : 0, $b]); $r['stories'] = array_map(fn($i) => $l[$i], $o);
  foreach (['creator', 'member'] as $t) { $r['reels'][$t] = array_slice(accueil('reels', '', 0, $moi, $t)['l'], 0, 60); $r['fil'][$t] = accueil($t === 'creator' ? 'createurs' : 'membres', '', 0, $moi); } /* sous Creators / Members : les profils (même sans publication) */
  $p = $moi !== '' ? une('SELECT * FROM gens WHERE uid=?', $moi) : null; $r['moi'] = $p ? array_map(fn($c) => tuile($c, true), $st($moi)) : []; return $r;
}
/* m207 / m211 : le fil de l'accueil — créateurs et Communauté Cherry mélangés ; Pour toi ou Abonnements ; filtre Qui (créateurs, communauté) et Quoi (lives, reels, photos, vidéos).
   Les cercles du haut : d'abord les créatrices en live, puis les stories du moment. */
function flux($d, $moi) {
  $non = coupes($moi); $su = mes_suivis($moi); $par = 24; $de = max(0, (int)($d['de'] ?? 0)); $i = 0; $G = [];
  $tous = !empty($d['tous']); if ($tous) $par = 60; $un = []; /* m213 : dans la grille, une seule vignette par compte ; « tous » = toutes les publications, pour le plein écran */
  $abo = ($d['f'] ?? '') === 'abo'; $qui = in_array($d['qui'] ?? '', ['creator', 'member'], true) ? $d['qui'] : ''; $quoi = in_array($d['quoi'] ?? '', ['live', 'p', 'v', 'r'], true) ? $d['quoi'] : '';
  /* v50 (m221) : filtre Plateforme — TikTok, Instagram, Twitch, YouTube, ou 18+ (puis le contact : WhatsApp, Telegram, Snapchat) */
  $pf = in_array($d['pf'] ?? '', ['TikTok', 'Instagram', 'Twitch', 'YouTube', 'x18'], true) ? $d['pf'] : ''; $ctk = $pf === 'x18' && in_array($d['ct'] ?? '', ['wa', 'tg', 'sc'], true) ? $d['ct'] : ''; $PF = [];
  $pfok = function ($g) use ($pf, $ctk, $moi, &$PF) {
    if ($pf === '') return true; if (!$g || $g['type'] !== 'creator') return false; if (isset($PF[$g['uid']])) return $PF[$g['uid']];
    if ($pf === 'x18') $v = $g['adulte'] && voit18($moi) && ($ctk === '' || trim((string)((json_decode((string)($g['ct'] ?? ''), true) ?: [])[$ctk] ?? '')) !== '');
    else $v = strcasecmp((string)$g['live_p'], $pf) === 0 || une('SELECT 1 x FROM lives WHERE uid=? AND p=?', $g['uid'], $pf) !== null;
    return $PF[$g['uid']] = (bool)$v;
  };
  $gens = function ($u) use (&$G) { return array_key_exists($u, $G) ? $G[$u] : ($G[$u] = une('SELECT * FROM gens WHERE uid=?', $u)); };
  $vu = fn($g) => $g && $g['etat'] === 'ok' && !$g['parti'] && !isset($non[$g['uid']]) && reg($g)['cherche'];
  $qi = fn($g) => mini($g) + ($g['type'] === 'creator' ? ['live' => live_bref($g)] : []) + ($g['adulte'] ? ['x18' => 1] : []);
  $o = ['l' => [], 'suite' => 0];
  if ($de === 0) { /* v50 (m221) : les cercles = les lives — d'abord les créatrices en live, puis toutes les autres (Live off) */
    $r = []; $st = []; $o['x18'] = voit18($moi) ? 1 : 0;
    foreach (sql("SELECT * FROM gens WHERE type='creator' AND etat='ok' AND parti=0 AND live_le>? ORDER BY live_le DESC LIMIT 60", time() - DUREE_LIVE)->fetchAll() as $g) { if (!$vu($g) || !in_array(ferme($g, $moi), ['', 'age'], true) || !$pfok($g)) continue; $G[$g['uid']] = $g; $r[$g['uid']] = ['qui' => $qi($g) + ['lp' => (string)$g['live_p']], 'on' => 1]; }
    foreach (sql("SELECT g.*,(SELECT MAX(le) FROM contenus c WHERE c.uid=g.uid AND c.cache=0) der FROM gens g WHERE g.type='creator' AND g.etat='ok' AND g.parti=0 ORDER BY der IS NULL,der DESC,g.rowid DESC LIMIT 500")->fetchAll() as $g) {
      if (count($r) >= 60) break; if (isset($r[$g['uid']]) || !$vu($g) || !in_array(ferme($g, $moi), ['', 'age'], true) || !$pfok($g)) continue; $G[$g['uid']] = $g; $r[$g['uid']] = ['qui' => $qi($g), 'on' => 0];
    }
    $o['ronds'] = array_values($r);
    /* les stories (pour l'icône story du plein écran) */
    foreach (sql("SELECT c.id,c.uid FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.k='s' AND c.cache=0 AND c.fin>? AND g.etat='ok' AND g.parti=0 ORDER BY c.le DESC LIMIT 2000", time())->fetchAll() as $c) {
      if (!isset($st[$c['uid']])) { if (count($st) >= 40) continue; $g = $gens($c['uid']); if (!$vu($g) || ferme($g, $moi) !== '') continue; $st[$c['uid']] = ['qui' => $qi($g), 's' => []]; }
      array_unshift($st[$c['uid']]['s'], $c['id']); /* dans l'ordre où on les regarde */
    }
    $o['st'] = array_values($st);
  }
  if ($abo && $moi === '') return $o;
  $ok = fn($g) => $vu($g) && ferme($g, $moi) === '' && (!$abo || (($su[$g['uid']] ?? 0) == 1)) && ($qui === '' || $g['type'] === $qui) && $pfok($g);
  if ($quoi === 'live') { /* les créatrices en live, avec leur dernière publication */
    if ($qui === 'member') return $o;
    foreach (sql("SELECT * FROM gens WHERE type='creator' AND etat='ok' AND parti=0 AND live_le>? ORDER BY live_le DESC LIMIT 300", time() - DUREE_LIVE)->fetchAll() as $g) {
      if (!$ok($g)) continue; if ($i++ < $de) continue; if (count($o['l']) >= $par) { $o['suite'] = $de + $par; break; }
      $c = une('SELECT c.*,' . PLUS . " FROM contenus c WHERE c.uid=? AND c.cache=0 AND c.k IN ('p','v','r') ORDER BY c.le DESC LIMIT 1", $moi, $moi, $g['uid']);
      $o['l'][] = ['qui' => $qi($g), 'suivi' => isset($su[$g['uid']]) ? ($su[$g['uid']] ? 1 : 2) : 0, 'c' => $c ? tuile($c, false, !ouvert($g)) : null];
    }
    return $o;
  }
  $l = sql("SELECT c.id,c.uid FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.k IN (" . ($quoi === '' ? "'p','v','r'" : "'" . $quoi . "'") . ") AND c.cache=0 AND (c.fin=0 OR c.fin>?) AND g.etat='ok' AND g.parti=0" . ($qui === '' ? '' : ' AND g.type=' . ($qui === 'creator' ? "'creator'" : "'member'")) . ' ORDER BY c.le DESC,c.rowid DESC LIMIT 5000', time());
  while ($c = $l->fetch()) {
    $g = $gens($c['uid']); if (!$ok($g)) continue; if (!$tous) { if (isset($un[$c['uid']])) continue; $un[$c['uid']] = 1; } if ($i++ < $de) continue; if (count($o['l']) >= $par) { $o['suite'] = $de + $par; break; }
    $o['l'][] = ['qui' => $qi($g), 'suivi' => isset($su[$g['uid']]) ? ($su[$g['uid']] ? 1 : 2) : 0, 'c' => tuile(une('SELECT c.*,' . PLUS . ' FROM contenus c WHERE c.id=?', $moi, $moi, $c['id']), false, !ouvert($g))];
  }
  return $o;
}
function contenus_action($a, $d) {
  if ($a === 'accueil') {
    $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } }
    if (($d['tab'] ?? '') === 'flux') return flux($d, $moi);
    if (($d['tab'] ?? '') === 'une') return une_page($moi); if (($d['tab'] ?? '') === 'fil') return accueil(($d['r'] ?? '') === 'member' ? 'membres' : 'createurs', '', max(0, (int)($d['de'] ?? 0)), $moi);
    $tab = in_array($d['tab'] ?? '', ['createurs', 'membres', 'reels'], true) ? $d['tab'] : 'createurs'; $q = txt($d['q'] ?? '', 20); $r = accueil($tab, $q, max(0, (int)($d['de'] ?? 0)), $moi, ($d['r'] ?? '') === 'member' ? 'member' : 'creator');
    if ($q !== '' && !$r['l']) foreach (['createurs', 'membres'] as $x) if ($x !== $tab && ($y = accueil($x, $q, 0, $moi)) && $y['l']) return $y + ['tab' => $x];
    if (empty($d['de'])) $r['ronds'] = $tab === 'createurs' && $q === '' ? array_column($r['l'], 'qui') : array_column(accueil('createurs', '', 0, $moi)['l'], 'qui'); return $r + ['tab' => $tab];
  }
  if ($a === 'chat') { $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } } if ($moi !== '') sql('UPDATE gens SET vu=? WHERE uid=? AND vu<?', time(), $moi, time() - 40); return chat_rep($moi, (string)($d['v'] ?? '')); }
  if ($a === 'vue' || $a === 'fans') { /* m203 : une vue par personne et par jour ; liste des followers */
    $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } }
    if ($a === 'fans') { $p = une('SELECT * FROM gens WHERE cle=? AND etat=\'ok\' AND parti=0', strtolower(txt($d['u'] ?? '', 20))); if (!$p || in_array(ferme($p, $moi), ['moi', 'prive'], true)) stop('parti', 404); return fans($p, $moi, true); }
    [$c, $p] = un_contenu($d['id'] ?? '', $moi); if ($c['uid'] === $moi) return ['vues' => (int)$c['vues']];
    $w = $moi !== '' ? $moi : 'v' . substr(hash('sha256', ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? '') . '|' . date('Ymd')), 0, 16);
    sql('INSERT OR IGNORE INTO vues(cid,qui,jour) VALUES(?,?,?)', $c['id'], $w, (int)date('Ymd')); return ['vues' => (int)une('SELECT COUNT(*) n FROM vues WHERE cid=?', $c['id'])['n']];
  }
  if ($a === 'cherche') { $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } } return cherche(txt($d['q'] ?? '', 40), $moi); }
  if ($a === 'profil' || $a === 'contenu') { /* visiteur ou compte connecté */
    $moi = ''; if (!empty($d['t'])) { try { $moi = qui($d['t'])['uid']; } catch (Stop $e) { if ($e->http !== 401) throw $e; } }
    if ($a === 'contenu') { [$c, $p] = un_contenu($d['id'] ?? '', $moi); $m = $c['uid'] === $moi; return ['c' => tuile($c, $m, !ouvert($p)), 'qui' => carte($p, $m, $moi), 'coms' => $c['com'] || $m ? lit_commentaires($c, $moi) : [], 'suivi' => mes_suivis($moi)[$c['uid']] ?? null, 'par' => liker($c['id'], $moi), 'peut' => $c['com'] && !$c['cache'] && !bloque($c['uid'], $moi)]; }
    $p = une('SELECT * FROM gens WHERE cle=? AND etat=\'ok\' AND parti=0', strtolower(txt($d['u'] ?? '', 20))); if (!$p) stop('parti', 404);
    $z = ferme($p, $moi); $s = $moi !== '' ? une('SELECT etat FROM suivis WHERE uid=? AND qui=?', $moi, $p['uid']) : null; $k = carte($p, false, $moi);
    return ($z === 'age' ? ['age' => $moi !== '' ? (string)(une('SELECT age_e FROM gens WHERE uid=?', $moi)['age_e'] ?? '') : ''] : []) + ['qui' => $k, 'ferme' => $z, 'live' => $z ? null : lives($p, $moi), 'nb' => $z ? (int)une('SELECT COUNT(*) n FROM contenus WHERE uid=? AND cache=0 ' . sprintf(TRI, time()), $p['uid'])['n'] : 0, 'liste' => $z ? [] : tuiles($p, false, $moi), 'suivis' => $k['suit'] !== null && !$z ? suivis($p['uid']) : [], 'bloque' => bloque($moi, $p['uid']), 'fans' => in_array($z, ['moi', 'prive'], true) ? ['n' => 0, 'l' => []] : fans($p, $moi), 'suivi' => $s ? ($s['etat'] ? 1 : 2) : 0, 'fil' => ($f = $moi !== '' ? fil_entre($moi, $p['uid']) : null) ? ['id' => (int)$f['id'], 'etat' => $f['etat'] === 'ok' ? 'ok' : ($f['a'] === $moi ? 'attente' : ($f['etat'] === 'attente' ? 'recue' : ''))] : null];
  }
  if (!in_array($a, ['moi', 'texte', 'depot', 'fini', 'presente', 'decrit', 'retire', 'com_on', 'commente', 'com_retire', 'bloque', 'debloque', 'signale', 'suivre', 'boite', 'inviter', 'repondre', 'fil', 'ecris', 'aime', 'favori', 'favoris', 'notifs', 'neuves', 'vues', 'reglages', 'regle', 'demande', 'pseudo', 'mail_change', 'mdp_change', 'annule', 'repond_story', 'live_on', 'live_off', 'horaire', 'horaire_retire', 'abo', 'chat_ecris', 'chat_retire', 'chat_muet', 'age_envoi', 'adulte', 'par', 'invites'], true)) return null;
  $u = qui($d['t'] ?? ''); $uid = $u['uid']; sql('UPDATE gens SET vu=? WHERE uid=? AND vu<?', time(), $uid, time() - 40);
  if ($a === 'neuves') return ['n' => neuves($uid)]; if ($a === 'notifs') return ['l' => liste_notifs($uid)]; if ($a === 'favoris') return ['l' => favoris($uid)];
  if ($a === 'vues') { if (empty($d['ids'])) sql('UPDATE notifs SET lu=1 WHERE uid=?', $uid); else foreach (array_slice((array)$d['ids'], 0, 150) as $i) sql('UPDATE notifs SET lu=1 WHERE uid=? AND id=?', $uid, (int)$i); return ['n' => neuves($uid)]; }
  if ($a === 'demande') { /* compte privé : accepter, refuser ou retirer l'accès d'une personne */
    $q = (string)($d['uid'] ?? ''); if (empty($d['ok'])) sql('DELETE FROM suivis WHERE uid=? AND qui=?', $q, $uid); elseif (sql('UPDATE suivis SET etat=1 WHERE uid=? AND qui=? AND etat=0', $q, $uid)->rowCount()) notif($q, $uid, 'accepte');
    sql("UPDATE notifs SET lu=1 WHERE uid=? AND de=? AND k='demande'", $uid, $q); return ['demandes' => suiveurs($uid, 0), 'acces' => suiveurs($uid, 1), 'n' => neuves($uid)];
  }
  if ($a === 'boite') return ['boite' => boite($uid)];
  if ($a === 'fil') { $f = mon_fil($d['id'] ?? 0, $uid); $g = une('SELECT * FROM gens WHERE uid=?', $f['autre']); if ($f['etat'] !== 'ok' || !visible($g)) stop('parti', 404); return ['qui' => mini($g), 'ms' => lit_prives($f, $uid, (int)($d['apres'] ?? 0)), 'peut' => !bloque($f['autre'], $uid) && !bloque($uid, $f['autre'])]; }
  if ($a === 'moi') { inscrit($u); sql('UPDATE gens SET vu=? WHERE uid=?', time(), $uid); $p = une('SELECT * FROM gens WHERE uid=?', $uid); return ['fans' => fans($p, $uid), 'suivis' => suivis($uid), 'boite' => boite($uid), 'live' => lives($p, $uid), 'qui' => carte($p, true), 'liste' => tuiles($p, true, $uid), 'bloques' => sql('SELECT g.uid,g.nom,g.type FROM bloques b JOIN gens g ON g.uid=b.qui WHERE b.uid=? ORDER BY b.le DESC', $uid)->fetchAll()]; }
  if ($a === 'annule') { $i = $d['id'] ?? ''; if (id_ok($i) && (lire_json("depots/$i.json")['uid'] ?? '') === $uid) { @unlink(prive("depots/$i.part")); @unlink(prive("depots/$i.json")); } return []; }
  if ($a === 'debloque') { sql('DELETE FROM bloques WHERE uid=? AND qui=?', $uid, (string)($d['uid'] ?? '')); return []; }
  if ($a === 'retire') { $c = id_ok($d['id'] ?? '') ? une('SELECT * FROM contenus WHERE id=? AND uid=?', $d['id'], $uid) : null; if ($c) { media_retire($c['id']); sql('UPDATE gens SET avatar=NULL WHERE uid=? AND avatar=?', $uid, $c['id']); sql('UPDATE gens SET cover=NULL WHERE uid=? AND cover=?', $uid, $c['id']); } return []; }
  if ($a === 'com_retire') { $m = une('SELECT m.*,c.uid cu FROM commentaires m JOIN contenus c ON c.id=m.cid WHERE m.id=?', (int)($d['n'] ?? 0)); if ($m && $m['uid'] !== $uid && $m['cu'] !== $uid) stop('interdit', 403); if ($m) sql('DELETE FROM commentaires WHERE id=?', $m['id']); return []; }

  /* choix « où faites-vous vos lives ? » : possible dès l'inscription, avant d'être accepté */
  if ($a === 'adulte') {
    $p = inscrit($u); $v = empty($d['v']) ? 0 : 1; if ($p['etat'] === 'no' || $p['parti']) stop('attente', 403); if ($v && $p['type'] !== 'creator' && !majeur($p)) stop('age_requis', 403);
    if (!$v && (site18($p['lien']) || (en_live($p) && site18($p['live_l'])) || array_filter(sql('SELECT l FROM lives WHERE uid=?', $uid)->fetchAll(), fn($l) => site18($l['l'])))) stop('lien18');
    sql('UPDATE gens SET adulte=? WHERE uid=?', $v, $uid); return ['adulte' => $v];
  }
  /* venu avec le lien de quelqu'un : compté une seule fois, seulement pour un compte tout neuf */
  if ($a === 'par') {
    $p = inscrit($u); $g = une("SELECT uid FROM gens WHERE cle=? AND etat='ok' AND parti=0", strtolower(txt($d['qui'] ?? '', 20))); if (!$g || $g['uid'] === $uid || $p['par'] !== '') return [];
    $x = google(U_AUTH . ':lookup', 'POST', ['localId' => [$uid]])['users'][0] ?? []; if ((int)($x['createdAt'] ?? 0) / 1000 < time() - 3600) return []; sql('UPDATE gens SET par=? WHERE uid=?', $g['uid'], $uid); return [];
  }

  $p = actif($u);
  if ($a === 'invites') return ['n' => (int)une("SELECT COUNT(*) n FROM gens WHERE par=? AND etat='ok' AND parti=0", $uid)['n']];
  if ($a === 'age_envoi') {
    if (majeur($p)) return ['age_e' => '', 'maj' => 1]; $f = photos($uid); if (!$f['piece'] || !$f['selfie']) stop('photos'); limite("ag-$uid", 6);
    sql("UPDATE gens SET age_e='attente',age_le=? WHERE uid=?", time(), $uid); return ['age_e' => 'attente', 'maj' => 0];
  }
  if ($a === 'reglages') {
    $x = google(U_AUTH . ':lookup', 'POST', ['localId' => [$uid]])['users'][0] ?? [];
    return ['adulte' => (int)$p['adulte'], 'maj' => majeur($p) ? 1 : 0, 'age_e' => $p['age_e'], 'type' => $p['type'], 'r' => reg($p), 'mail' => $x['email'] ?? $u['email'], 'nom' => $p['nom'], 'mdp' => (int)(($x['passwordUpdatedAt'] ?? 0) / 1000), 'pseudo' => max(0, (int)$p['pseudo_le'] + 30 * 86400 - time()), 'demandes' => suiveurs($uid, 0), 'acces' => suiveurs($uid, 1), 'bloques' => array_map(fn($g) => mini($g) + ['le' => (int)$g['ble']], sql('SELECT g.*,b.le ble FROM bloques b JOIN gens g ON g.uid=b.qui WHERE b.uid=? ORDER BY b.le DESC', $uid)->fetchAll())];
  }
  if ($a === 'regle') {
    $k = $d['k'] ?? ''; $v = $d['v'] ?? null; if (!is_string($k) || !isset(CHOIX[$k]) || !in_array($v, CHOIX[$k], true)) stop('demande');
    $r = json_decode((string)$p['reg'], true) ?: []; $r[$k] = $v; sql('UPDATE gens SET reg=? WHERE uid=?', json_encode($r), $uid);
    if ($k === 'prive' && !$v) sql('UPDATE suivis SET etat=1 WHERE qui=? AND etat=0', $uid); /* compte rouvert : plus rien à accepter */
    return ['r' => reg(une('SELECT * FROM gens WHERE uid=?', $uid)), 'demandes' => suiveurs($uid, 0), 'acces' => suiveurs($uid, 1)];
  }
  if ($a === 'aime' || $a === 'favori') {
    limite("ai-$uid", 600); $on = !empty($d['on']); $ref = (string)($d['ref'] ?? '');
    if ($a === 'aime' && ($d['ou'] ?? '') === 'm') { $m = une('SELECT * FROM commentaires WHERE id=? AND cache=0', (int)$ref); if (!$m) stop('parti', 404); [$c] = un_contenu($m['cid'], $uid); $ou = 'm'; $ref = (string)$m['id']; $a2 = $m['uid']; $k = 'aimem'; }
    else { [$c] = un_contenu($ref, $uid); $ou = 'c'; $a2 = $c['uid']; $k = 'aime'; }
    if ($a === 'favori') { if ($on) sql('INSERT OR IGNORE INTO favoris VALUES(?,?,?)', $uid, $ref, time()); else sql('DELETE FROM favoris WHERE uid=? AND cid=?', $uid, $ref); return []; }
    if (!$on) { sql('DELETE FROM jaime WHERE ou=? AND ref=? AND uid=?', $ou, $ref, $uid); sql('DELETE FROM notifs WHERE uid=? AND de=? AND k=? AND ref=?', $a2, $uid, $k, $c['id']); }
    else { if (bloque($a2, $uid)) stop('ferme', 403); if (sql('INSERT OR IGNORE INTO jaime VALUES(?,?,?,?)', $uid, $ou, $ref, time())->rowCount()) notif($a2, $uid, $k, $c['id']); }
    return ['aime' => (int)une('SELECT COUNT(*) n FROM jaime WHERE ou=? AND ref=?', $ou, $ref)['n']];
  }
  if ($a === 'pseudo') { /* une fois tous les 30 jours */
    if ((int)$p['pseudo_le'] + 30 * 86400 > time()) stop('trente'); $n = (string)($d['pseudo'] ?? ''); if (!preg_match('/^[a-zA-Z0-9._-]{3,20}$/D', $n)) stop('pseudo');
    if (preg_match('/admin|moderat|honeymoon|support|officiel|official|directeur|director/i', $n) || preg_match('/^\.+$|^__.*__$/', $n)) stop('pris'); $new = strtolower($n); $old = strtolower($p['nom']); limite("ps-$uid", 10);
    if ($new !== $old) { /* le nouveau pseudo est réservé en une seule fois : deux personnes ne peuvent pas prendre le même */
      if (google(U_BASE . "/usernames/$new?currentDocument.exists=false", 'PATCH', ['fields' => ['uid' => enc($uid)]], [200, 400, 409, 412]) === null) stop('pris');
      google(U_BASE . "/username_emails/$new", 'PATCH', ['fields' => ['uid' => enc($uid), 'email' => enc($u['email'])]]);
    }
    if (fiche($uid)) change($uid, ['name' => $n]);
    if (google(U_BASE . "/members/$uid", 'GET', null, [200, 404])) google(U_BASE . "/members/$uid?updateMask.fieldPaths=username&updateMask.fieldPaths=usernameLower&currentDocument.exists=true", 'PATCH', ['fields' => ['username' => enc($n), 'usernameLower' => enc($new)]]);
    if ($new !== $old && preg_match('/^[a-z0-9._-]{3,20}$/D', $old)) { google(U_BASE . "/username_emails/$old", 'DELETE'); google(U_BASE . "/usernames/$old", 'DELETE'); }
    google(U_AUTH . ':update', 'POST', ['localId' => $uid, 'displayName' => $n]); sql('UPDATE gens SET nom=?,cle=?,pseudo_le=? WHERE uid=?', $n, $new, time(), $uid); return ['nom' => $n];
  }
  if ($a === 'mail_change') { /* mot de passe redemandé + code reçu à la nouvelle adresse */
    if ($u['auth'] < time() - 600) stop('motdepasse', 401); $to = strtolower(txt($d['mail'] ?? '', 200)); if (!filter_var($to, FILTER_VALIDATE_EMAIL) || in_array($to, EQUIPE, true)) stop('demande');
    $f = 'codes/' . hash('sha256', $to); $j = lire_json($f); if (empty($j['ok']) || $j['fin'] < time() || !hash_equals($j['ok'], hash('sha256', (string)($d['preuve'] ?? '')))) stop('code_fini');
    if (!empty(google(U_AUTH . ':lookup', 'POST', ['email' => [$to]])['users'])) stop('mail_pris'); google(U_AUTH . ':update', 'POST', ['localId' => $uid, 'email' => $to, 'emailVerified' => true]); @unlink(prive($f));
    $n = strtolower($p['nom']); if (preg_match('/^[a-z0-9._-]{3,20}$/D', $n)) google(U_BASE . "/username_emails/$n", 'PATCH', ['fields' => ['uid' => enc($uid), 'email' => enc($to)]]);
    $x = fiche($uid); if ($x && isset($x['mail'])) change($uid, ['mail' => $to]); $l = ($x['lang'] ?? 'en') === 'fr' ? 'fr' : 'en'; $vieux = $u['email'];
    apres(fn() => courrier($uid, $l === 'fr' ? ['Votre adresse e-mail a changé', 'Votre adresse e-mail a changé', "Bonjour $p[nom],\n\nL’adresse de votre compte vient d’être changée.\n\nCe n’était pas vous ? Répondez tout de suite à cet e-mail.", ''] : ['Your email address has changed', 'Your email address has changed', "Hello $p[nom],\n\nThe email address of your account has just been changed.\n\nThis wasn’t you? Reply to this email right away.", ''], $l, $p['type'], $vieux)); return [];
  }
  if ($a === 'mdp_change') {
    limite("mdp-$uid", 3); $l = ($d['lang'] ?? '') === 'fr' ? 'fr' : 'en'; $to = $u['email'];
    apres(fn() => courrier($uid, $l === 'fr' ? ['Votre mot de passe a changé', 'Votre mot de passe a changé', "Bonjour $p[nom],\n\nLe mot de passe de votre compte vient d’être changé.\n\nCe n’était pas vous ? Répondez tout de suite à cet e-mail.", ''] : ['Your password has changed', 'Your password has changed', "Hello $p[nom],\n\nThe password of your account has just been changed.\n\nThis wasn’t you? Reply to this email right away.", ''], $l, $p['type'], $to)); return [];
  }
  if ($a === 'repond_story') { /* répondre à une story = message privé, si la conversation est déjà acceptée */
    limite("mp-$uid", 300); [$c] = un_contenu($d['id'] ?? '', $uid); $x = txt($d['txt'] ?? '', 500); if ($x === '') stop('vide'); $f = fil_entre($uid, $c['uid']);
    if ($c['k'] !== 's' || $c['uid'] === $uid) stop('demande'); if (!$f || $f['etat'] !== 'ok') stop('pas_fil', 403); if (bloque($c['uid'], $uid) || bloque($uid, $c['uid'])) stop('ferme_mp', 403);
    sql('INSERT INTO prives(fil,de,txt,le) VALUES(?,?,?,?)', $f['id'], $uid, 'Story: ' . $x, time()); sql('UPDATE fils SET maj=? WHERE id=?', time(), $f['id']); notif($c['uid'], $uid, 'mp', $f['id']); return [];
  }
  /* lives */
  if (in_array($a, ['live_on', 'live_off', 'horaire', 'horaire_retire'], true)) {
    if ($p['type'] !== 'creator') stop('interdit', 403); $pf = $a === 'live_on' || $a === 'horaire' ? plateforme($d['p'] ?? '') : ''; if (!$p['adulte'] && preg_match('/^(' . SITES18 . ')(\.?(com|tv|fans))?$/i', str_replace(' ', '', $pf))) stop('site18');
    if ($a === 'live_on') {
      $l = lien_live($d['l'] ?? '', $pf, $p);
      $deja = en_live($p); if (!$deja) limite("lv-$uid", 6); sql('UPDATE gens SET live_p=?,live_l=?,live_le=? WHERE uid=?', $pf, $l, time(), $uid);
      if (!$deja) { foreach (sql('SELECT uid FROM abos WHERE qui=? LIMIT 5000', $uid)->fetchAll() as $s) notif($s['uid'], $uid, 'live', '', $pf); sql('INSERT INTO chat(uid,txt,le) VALUES(?,?,?)', $uid, '#live:' . $pf, time()); }
    }
    if ($a === 'live_off') { sql('UPDATE gens SET live_le=0 WHERE uid=?', $uid); sql("DELETE FROM notifs WHERE de=? AND k='live' AND lu=0", $uid); }
    if ($a === 'horaire') {
      $j = $d['d'] ?? null; $h = (string)($d['h'] ?? ''); $tz = (string)($d['tz'] ?? ''); $l = isset(PLATEFORMES[$pf]) || txt($d['l'] ?? '', 300) === '' ? '' : lien_live($d['l'], $pf, $p); if (!is_int($j) || $j < 0 || $j > 6 || !preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', $h)) stop('demande'); if (!in_array($tz, DateTimeZone::listIdentifiers(DateTimeZone::ALL_WITH_BC), true)) $tz = 'UTC';
      if ((int)une('SELECT COUNT(*) n FROM lives WHERE uid=?', $uid)['n'] >= 30) stop('plein_live'); if (!une('SELECT 1 x FROM lives WHERE uid=? AND d=? AND h=? AND p=?', $uid, $j, $h, $pf)) sql('INSERT INTO lives(uid,d,h,tz,p,l) VALUES(?,?,?,?,?,?)', $uid, $j, $h, $tz, $pf, $l);
    }
    if ($a === 'horaire_retire') sql('DELETE FROM lives WHERE uid=? AND id=?', $uid, (int)($d['id'] ?? 0));
    return ['live' => lives(une('SELECT * FROM gens WHERE uid=?', $uid), $uid)];
  }
  if ($a === 'abo') {
    $q = (string)($d['uid'] ?? ''); $g = une('SELECT * FROM gens WHERE uid=?', $q); if (!visible($g) || $g['type'] !== 'creator' || $q === $uid || bloque($q, $uid)) stop('parti', 404); $z = ferme($g, $uid); if ($z && !empty($d['on'])) stop($z === 'age' ? 'age_requis' : 'ferme_prive', 403);
    if (empty($d['on'])) sql('DELETE FROM abos WHERE uid=? AND qui=?', $uid, $q); else { limite("ab-$uid", 120); sql('INSERT OR IGNORE INTO abos VALUES(?,?,?)', $uid, $q, time()); } return ['live' => $z ? null : lives($g, $uid), 'abos' => carte($g, false, $uid)['abos']];
  }
  /* chat live */
  if ($a === 'chat_ecris') {
    limite("ch-$uid", 240); if (une('SELECT 1 x FROM muets WHERE uid=? AND fin>?', $uid, time())) stop('muet', 403); $x = txt($d['txt'] ?? '', 500); $i = (string)($d['cid'] ?? ''); if (str_starts_with($x, '#live:')) $x = ' ' . $x;
    if ($i !== '') { if ($p['type'] !== 'creator') stop('interdit', 403); $c = id_ok($i) ? une("SELECT * FROM contenus WHERE id=? AND uid=? AND cache=0 AND k IN ('p','v','r')", $i, $uid) : null; if (!$c) stop('parti', 404); } elseif ($x === '') stop('vide');
    sql('INSERT INTO chat(uid,txt,cid,le) VALUES(?,?,?,?)', $uid, $x, $i, time()); return chat_rep($uid);
  }
  if ($a === 'chat_retire') { /* son propre message, ou celui d'un membre si on est créateur */
    $m = une('SELECT h.*,g.type FROM chat h JOIN gens g ON g.uid=h.uid WHERE h.id=? AND h.muet=0', (int)($d['n'] ?? 0)); if ($m && $m['uid'] !== $uid && !($p['type'] === 'creator' && $m['type'] === 'member')) stop('interdit', 403);
    if ($m) { if (une("SELECT 1 x FROM signalements WHERE ou='live' AND ref=? AND traite=0", (string)$m['id'])) sql('UPDATE chat SET cache=2 WHERE id=?', $m['id']); /* 2 = supprimé par la personne, gardé le temps que l'équipe regarde */ else { sql('DELETE FROM chat WHERE id=?', $m['id']); chat_media($m['cid']); } } return chat_rep($uid);
  }
  if ($a === 'chat_muet') {
    $q = (string)($d['uid'] ?? ''); $n = $d['min'] ?? 0; if ($p['type'] !== 'creator') stop('interdit', 403); $g = une('SELECT * FROM gens WHERE uid=?', $q); if (!$g || $g['type'] !== 'member' || !in_array($n, [0, 10, 60, 1440], true)) stop('demande');
    if (!$n) { sql('DELETE FROM muets WHERE uid=?', $q); return chat_rep($uid); }
    limite("mu-$uid", 60); sql('INSERT INTO muets VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET par=excluded.par,fin=MAX(fin,excluded.fin)', $q, $uid, time() + $n * 60); sql('INSERT INTO chat(uid,txt,muet,le) VALUES(?,?,?,?)', $q, '', $n, time()); return chat_rep($uid);
  }
  if ($a === 'presente') {
    $l = txt($d['lien'] ?? '', 200); if ($p['type'] !== 'creator') $l = '';
    if ($l !== '') { if (!preg_match('~^https?://~i', $l)) $l = 'https://' . $l; if (!filter_var($l, FILTER_VALIDATE_URL) || !preg_match('~^https?://[a-z0-9.-]+\.[a-z]{2,}([/?#]|$)~i', $l) || preg_match('/["<>\s]/', $l)) stop('lien'); if (!$p['adulte'] && site18($l)) stop('site18'); }
    $ct = array_key_exists('ct', $d) ? contacts_de((array)$d['ct']) : (string)$p['ct']; $cat = array_key_exists('cat', $d) ? txt($d['cat'], 40) : (string)$p['cat'];
    $bio = array_key_exists('bio', $d) ? bio150($d['bio']) : (string)$p['bio']; $aff = array_key_exists('aff', $d) ? preg_replace('/\s+/u', ' ', txt($d['aff'], 30)) : (string)($p['aff'] ?? ''); if (preg_match('/admin|moderat|honeymoon|support|officiel|official/i', $aff)) stop('pris'); if (!array_key_exists('lien', $d)) $l = (string)$p['lien']; /* v50 : on peut n'envoyer que les contacts */
    sql('UPDATE gens SET bio=?,lien=?,cat=?,ct=?,aff=? WHERE uid=?', $bio, $l, $cat, $ct, $aff, $uid); return ['qui' => carte(une('SELECT * FROM gens WHERE uid=?', $uid), true)];
  }
  if ($a === 'texte') { /* publication sans photo */
    limite("dp-$uid", 40); $x = txt($d['txt'] ?? '', 500); if ($x === '') stop('vide'); if ((int)une("SELECT COUNT(*) n FROM contenus WHERE uid=? AND k NOT IN ('hp','hv','hr')", $uid)['n'] >= 600) stop('plein');
    $id = bin2hex(random_bytes(12)); sql('INSERT INTO contenus(id,uid,k,film,txt,sec,le,fin) VALUES(?,?,?,?,?,?,?,?)', $id, $uid, 't', 0, $x, 0, time(), 0); $r = reg($p);
    if ($r['prive'] || $r['photos'] !== 'moi') foreach (sql('SELECT uid FROM suivis WHERE qui=? AND etat=1 LIMIT 5000', $uid)->fetchAll() as $s) notif($s['uid'], $uid, 'pub', $id);
    return ['c' => tuile(une('SELECT * FROM contenus WHERE id=?', $id), true, !ouvert($p))];
  }
  if ($a === 'depot') {
    limite("dp-$uid", 40); $k = $d['k'] ?? ''; $film = !empty($d['film']); $n = (int)($d['taille'] ?? 0);
    if (!in_array($k, ['p', 'v', 'r', 's', 'a', 'c', ...CHAT_K], true) || ($film && !in_array($k, ['v', 'r', 's', 'hv', 'hr'], true)) || (!$film && in_array($k, ['v', 'r', 'hv', 'hr'], true))) stop('demande'); $ch = in_array($k, CHAT_K, true); if ($ch && $p['type'] !== 'creator') stop('interdit', 403);
    if ($n < 100 || $n > ($film ? MAX_FILM : MAX_IMG)) stop('gros');
    if ((int)une("SELECT COUNT(*) n FROM contenus WHERE uid=? AND k " . ($ch ? '' : 'NOT ') . "IN ('hp','hv','hr')", $uid)['n'] >= ($ch ? 300 : 600)) stop($ch ? 'plein_chat' : 'plein');
    $id = bin2hex(random_bytes(12)); ecrire("depots/$id.json", json_encode(['uid' => $uid, 'k' => $k, 'film' => $film, 'taille' => $n, 'txt' => txt($d['txt'] ?? '', 500), 'titre' => txt($d['titre'] ?? '', 80), 'tags' => tags_de($d)])); return ['id' => $id, 'pas' => 2 * 1048576];
  }
  if ($a === 'fini') {
    $id = $d['id'] ?? ''; if (!id_ok($id)) stop('demande'); $j = lire_json("depots/$id.json"); if (($j['uid'] ?? '') !== $uid) stop('demande', 404);
    $f = prive("depots/$id.part"); clearstatcache(); if (!is_file($f) || filesize($f) !== $j['taille']) stop('coupe'); $sec = 0;
    try { if ($j['film']) $sec = film($f); elseif (!jpeg_ok(file_get_contents($f), MAX_IMG)) stop('image'); $v = null; if (!in_array($j['k'], ['a', 'c'], true)) { $v = base64_decode((string)($d['vig'] ?? ''), true); if (!$v || !jpeg_ok($v, 900000)) stop('image'); } } catch (Stop $e) { @unlink($f); @unlink(prive("depots/$id.json")); throw $e; }
    $dir = dirname(media_f($id)); if (!is_dir($dir)) @mkdir($dir, 0700, true);
    if ($v && @file_put_contents(media_f($id, true), $v) === false) stop('dossier', 500);
    if (!rename($f, media_f($id))) stop('dossier', 500); @chmod(media_f($id), 0600); @unlink(prive("depots/$id.json"));
    sql('INSERT INTO contenus(id,uid,k,film,txt,titre,tags,sec,le,fin) VALUES(?,?,?,?,?,?,?,?,?,?)', $id, $uid, $j['k'], $j['film'] ? 1 : 0, isset($d['txt']) ? txt($d['txt'], 500) : $j['txt'], isset($d['titre']) ? txt($d['titre'], 80) : ($j['titre'] ?? ''), isset($d['tags']) ? tags_de($d) : ($j['tags'] ?? ''), $sec, time(), $j['k'] === 's' ? time() + 86400 : (in_array($j['k'], CHAT_K, true) ? time() + 30 * 86400 : 0));
    if (in_array($j['k'], CHAT_K, true)) { $x = txt($d['txt'] ?? '', 500); if (str_starts_with($x, '#live:')) $x = ' ' . $x; sql('INSERT INTO chat(uid,txt,cid,le) VALUES(?,?,?,?)', $uid, $x, $id, time()); return chat_rep($uid); }
    if ($j['k'] === 'a' || $j['k'] === 'c') { $q = $j['k'] === 'a' ? 'avatar' : 'cover'; $old = $p[$q]; sql("UPDATE gens SET $q=?,valide=0 WHERE uid=?", $id, $uid); if ($old) media_retire($old); return ['qui' => carte(une('SELECT * FROM gens WHERE uid=?', $uid), true)]; }
    $r = reg($p); if ($r['prive'] || $r['photos'] !== 'moi') foreach (sql('SELECT uid FROM suivis WHERE qui=? AND etat=1 LIMIT 5000', $uid)->fetchAll() as $s) notif($s['uid'], $uid, 'pub', $id);
    return ['c' => tuile(une('SELECT * FROM contenus WHERE id=?', $id), true, !ouvert($p))];
  }
  if ($a === 'decrit' || $a === 'com_on') {
    $c = id_ok($d['id'] ?? '') ? une('SELECT * FROM contenus WHERE id=? AND uid=?', $d['id'], $uid) : null; if (!$c) stop('parti', 404);
    if ($a === 'decrit' && $c['k'] === 't' && txt($d['txt'] ?? '', 500) === '') stop('vide');
    if ($a === 'decrit') sql('UPDATE contenus SET txt=?,titre=?,tags=? WHERE id=?', txt($d['txt'] ?? '', 500), isset($d['titre']) ? txt($d['titre'], 80) : (string)$c['titre'], isset($d['tags']) ? tags_de($d) : (string)$c['tags'], $c['id']); else sql('UPDATE contenus SET com=? WHERE id=?', empty($d['on']) ? 0 : 1, $c['id']); return [];
  }
  if ($a === 'commente') {
    limite("co-$uid", 60); [$c] = un_contenu($d['id'] ?? '', $uid); $x = txt($d['txt'] ?? '', 500); if ($x === '') stop('vide');
    if (!$c['com'] || $c['cache'] || bloque($c['uid'], $uid)) stop('ferme', 403); sql('INSERT INTO commentaires(cid,uid,txt,le) VALUES(?,?,?,?)', $c['id'], $uid, $x, time()); notif($c['uid'], $uid, 'com', $c['id'], $x); return ['coms' => lit_commentaires($c, $uid)];
  }
  if ($a === 'suivre') {
    $q = (string)($d['uid'] ?? ''); if (empty($d['on'])) { sql('DELETE FROM suivis WHERE qui=? AND uid=?', $q, $uid); sql("DELETE FROM notifs WHERE uid=? AND de=? AND k IN ('suit','demande')", $q, $uid); return ['suivi' => 0]; }
    limite("sv-$uid", 120); $g = une('SELECT * FROM gens WHERE uid=?', $q); if ($q === $uid || !visible($g) || bloque($q, $uid)) stop('parti', 404); $pr = reg($g)['prive'];
    if (sql('INSERT OR IGNORE INTO suivis(uid,qui,le,etat) VALUES(?,?,?,?)', $uid, $q, time(), $pr ? 0 : 1)->rowCount()) notif($q, $uid, $pr ? 'demande' : 'suit'); return ['suivi' => une('SELECT etat FROM suivis WHERE uid=? AND qui=?', $uid, $q)['etat'] ? 1 : 2];
  }
  if ($a === 'inviter') {
    limite("iv-$uid", 30); $q = (string)($d['uid'] ?? ''); $g = une('SELECT * FROM gens WHERE uid=?', $q); if ($q === $uid || !visible($g) || bloque($q, $uid) || bloque($uid, $q)) stop('parti', 404);
    $f = fil_entre($uid, $q); $r = reg($g); if (!$f && ($r['inv'] === 'personne' || ($r['inv'] === 'createurs' && $p['type'] !== 'creator') || ($r['prive'] && !accepte($g, $uid)))) stop('inv', 403);
    if (!$f) notif($q, $uid, 'inv'); if (!$f) sql("INSERT INTO fils(a,b,etat,le,maj) VALUES(?,?,'attente',?,?)", $uid, $q, time(), time()); elseif ($f['b'] === $uid) sql("UPDATE fils SET etat='ok',maj=? WHERE id=?", time(), $f['id']);
    $f = fil_entre($uid, $q); return ['fil' => ['id' => (int)$f['id'], 'etat' => $f['etat'] === 'ok' ? 'ok' : 'attente']];
  }
  if ($a === 'repondre') { $f = mon_fil($d['id'] ?? 0, $uid); if ($f['b'] !== $uid || $f['etat'] !== 'attente') stop('parti', 404); sql('UPDATE fils SET etat=?,maj=? WHERE id=?', empty($d['ok']) ? 'non' : 'ok', time(), $f['id']); return ['boite' => boite($uid)]; }
  if ($a === 'ecris') {
    limite("mp-$uid", 300); $f = mon_fil($d['id'] ?? 0, $uid); $x = txt($d['txt'] ?? '', 1000); if ($x === '') stop('vide');
    if ($f['etat'] !== 'ok' || !visible(une('SELECT * FROM gens WHERE uid=?', $f['autre'])) || bloque($f['autre'], $uid) || bloque($uid, $f['autre'])) stop('ferme_mp', 403);
    sql('INSERT INTO prives(fil,de,txt,le) VALUES(?,?,?,?)', $f['id'], $uid, $x, time()); sql('UPDATE fils SET maj=? WHERE id=?', time(), $f['id']); notif($f['autre'], $uid, 'mp', $f['id']); return ['ms' => lit_prives($f, $uid, (int)($d['apres'] ?? 0))];
  }
  if ($a === 'bloque') { $q = (string)($d['uid'] ?? ''); sql('DELETE FROM suivis WHERE (uid=? AND qui=?) OR (uid=? AND qui=?)', $uid, $q, $q, $uid); if ($q === $uid || !une('SELECT 1 x FROM gens WHERE uid=?', $q)) stop('demande'); sql('INSERT OR IGNORE INTO bloques VALUES(?,?,?)', $uid, $q, time()); return []; }
  /* signaler : une photo, une vidéo, un commentaire, un message privé ou un profil */
  limite("si-$uid", 20); $ou = $d['ou'] ?? ''; $mo = $d['motif'] ?? ''; $ref = (string)($d['ref'] ?? '');
  if (!in_array($ou, ['contenu', 'commentaire', 'prive', 'profil', 'live'], true) || !in_array($mo, MOTIFS[$ou === 'live' ? 'live' : ($ou === 'commentaire' || $ou === 'prive' ? 'message' : 'contenu')], true)) stop('motif');
  $autour = '';
  if ($ou === 'prive') { /* le message signalé et trois messages avant et après, jamais toute la conversation */
    $m = une('SELECT * FROM prives WHERE id=? AND cache=0', (int)$ref); if (!$m) stop('parti', 404); mon_fil($m['fil'], $uid); $ref = (string)$m['id']; $contre = $m['de']; $copie = $m['txt']; $tab = 'prives'; $ok = $m['valide']; $cle = 'id';
    $z = array_merge(array_reverse(sql('SELECT de,txt,le FROM prives WHERE fil=? AND id<? ORDER BY id DESC LIMIT 3', $m['fil'], $m['id'])->fetchAll()), [['de' => $m['de'], 'txt' => $m['txt'], 'le' => $m['le'], 'ici' => 1]], sql('SELECT de,txt,le FROM prives WHERE fil=? AND id>? ORDER BY id LIMIT 3', $m['fil'], $m['id'])->fetchAll()); $autour = json_encode($z, JSON_UNESCAPED_UNICODE);
  }
  elseif ($ou === 'live') { $m = une('SELECT * FROM chat WHERE id=? AND cache=0 AND muet=0', (int)$ref); if (!$m) stop('parti', 404); $ref = (string)$m['id']; $contre = $m['uid']; $copie = $m['txt']; $tab = 'chat'; $ok = $m['valide']; $cle = 'id'; if ($m['cid'] !== '' && in_array($mo, CACHER, true)) sql('UPDATE contenus SET cache=1 WHERE id=? AND valide=0', $m['cid']); }
  elseif ($ou === 'contenu') { [$c] = un_contenu($ref, $uid); $contre = $c['uid']; $copie = $c['txt']; $tab = 'contenus'; $ok = $c['valide']; $cle = 'id'; }
  elseif ($ou === 'commentaire') { $m = une('SELECT * FROM commentaires WHERE id=? AND cache=0', (int)$ref); if (!$m) stop('parti', 404); un_contenu($m['cid'], $uid); $ref = (string)$m['id']; $contre = $m['uid']; $copie = $m['txt']; $tab = 'commentaires'; $ok = $m['valide']; $cle = 'id'; }
  else { $q = une('SELECT * FROM gens WHERE uid=?', $ref); if (!visible($q)) stop('parti', 404); $contre = $q['uid']; $copie = $q['bio']; $tab = 'gens'; $ok = $q['valide']; $cle = 'uid'; }
  if ($contre === $uid) stop('demande');
  if (!une('SELECT 1 x FROM signalements WHERE ou=? AND ref=? AND de=? AND traite=0', $ou, $ref, $uid)) sql('INSERT INTO signalements(le,ou,ref,de,contre,motif,mot,copie,autour) VALUES(?,?,?,?,?,?,?,?,?)', time(), $ou, $ref, $uid, $contre, $mo, txt($d['mot'] ?? '', 500), $copie, $autour);
  $cache = in_array($mo, CACHER, true) && !$ok; if ($cache) sql("UPDATE $tab SET cache=1 WHERE $cle=? AND cache=0", $ref); return ['cache' => $cache];
}

/* ---------- le directeur : âge des membres et pages 18+ ---------- */
function ages() { $o = []; if (is_file(prive('site.sqlite'))) foreach (sql('SELECT uid,adulte,age,age_e,age_le FROM gens')->fetchAll() as $g) $o[$g['uid']] = ['adulte' => (int)$g['adulte'], 'age' => (int)$g['age'], 'e' => $g['age_e'], 'le' => (int)$g['age_le']]; return $o; }
function age_decide($uid, $ok) { sql('UPDATE gens SET age=?,age_e=? WHERE uid=?', $ok ? time() : 0, $ok ? '' : 'refus', $uid); if (!$ok) sql("UPDATE gens SET adulte=0 WHERE uid=? AND type='member'", $uid); }

/* ---------- le directeur : signalements ---------- */
function signalements() {
  if (!is_file(prive('site.sqlite'))) return [];
  return array_map(function ($s) {
    $m = null; $g = null;
    if ($s['ou'] === 'contenu' && !$s['traite'] && ($c = une('SELECT * FROM contenus WHERE id=?', $s['ref']))) $m = ['k' => $c['k'], 'film' => (int)$c['film'], 'sec' => (int)$c['sec'], 'vig' => lien_c($c, true, true), 'src' => lien_c($c, false, true)];
    if ($s['ou'] === 'live' && !$s['traite'] && ($c = une('SELECT c.* FROM chat h JOIN contenus c ON c.id=h.cid WHERE h.id=?', (int)$s['ref']))) $m = ['k' => $c['k'], 'film' => (int)$c['film'], 'sec' => (int)$c['sec'], 'vig' => lien_media($c['id'], true, true), 'src' => lien_media($c['id'], false, true)];
    if ($s['ou'] === 'profil' && !$s['traite'] && ($g = une('SELECT * FROM gens WHERE uid=?', $s['ref'])) && $g['avatar']) $m = ['k' => 'a', 'film' => 0, 'sec' => 0, 'vig' => lien_media($g['avatar'], false, true), 'src' => lien_media($g['avatar'], false, true)];
    return ['id' => (int)$s['id'], 'le' => (int)$s['le'], 'ou' => $s['ou'], 'de' => $s['de'], 'contre' => $s['contre'], 'motif' => $s['motif'], 'mot' => $s['mot'], 'copie' => $s['copie'], 'traite' => (int)$s['traite'], 'suite' => $s['suite'], 'avant' => (int)$s['avant'], 'cache' => (int)$s['cache'], 'autour' => $s['traite'] ? null : json_decode((string)$s['autour'], true), 'la' => $s['ou'] === 'profil' ? $g !== null : (bool)$s['la'], 'm' => $m];
  }, sql("SELECT s.*,(SELECT COUNT(*) FROM signalements t WHERE t.contre=s.contre AND t.id<s.id) avant, CASE s.ou WHEN 'contenu' THEN (SELECT 1 FROM contenus WHERE id=s.ref) WHEN 'commentaire' THEN (SELECT 1 FROM commentaires WHERE id=CAST(s.ref AS INT)) WHEN 'prive' THEN (SELECT 1 FROM prives WHERE id=CAST(s.ref AS INT)) WHEN 'live' THEN (SELECT 1 FROM chat WHERE id=CAST(s.ref AS INT)) END la, COALESCE(CASE s.ou WHEN 'contenu' THEN (SELECT cache FROM contenus WHERE id=s.ref) WHEN 'commentaire' THEN (SELECT cache FROM commentaires WHERE id=CAST(s.ref AS INT)) WHEN 'prive' THEN (SELECT cache FROM prives WHERE id=CAST(s.ref AS INT)) WHEN 'live' THEN (SELECT cache FROM chat WHERE id=CAST(s.ref AS INT)) ELSE (SELECT cache FROM gens WHERE uid=s.ref) END,0) cache
    FROM signalements s ORDER BY s.traite, CASE WHEN s.traite=0 AND s.motif IN ('" . implode("','", URGENT) . "') THEN 0 ELSE 1 END, s.id DESC LIMIT 500")->fetchAll());
}
function sig_un($id) { $s = une('SELECT * FROM signalements WHERE id=? AND traite=0', (int)$id); if (!$s) stop('signalement', 404); return $s; }
function sig_fini($s, $suite) { sql("UPDATE signalements SET traite=1,autour='',suite=? WHERE ou=? AND ref=? AND traite=0", $suite, $s['ou'], $s['ref']); }
function sig_rien($s) { if ($s['ou'] === 'live' && ($m = une('SELECT * FROM chat WHERE id=? AND cache=2', (int)$s['ref']))) { sql('DELETE FROM chat WHERE id=?', $m['id']); chat_media($m['cid']); sig_fini($s, 'rien'); return; } if ($s['ou'] === 'live') sql('UPDATE contenus SET cache=0,valide=1 WHERE id=(SELECT cid FROM chat WHERE id=?)', (int)$s['ref']); $t = ['live' => ['chat', 'id'], 'contenu' => ['contenus', 'id'], 'commentaire' => ['commentaires', 'id'], 'prive' => ['prives', 'id'], 'profil' => ['gens', 'uid']][$s['ou']]; sql("UPDATE $t[0] SET cache=0,valide=1 WHERE $t[1]=?", $s['ref']); sig_fini($s, 'rien'); }
function sig_retire($s) {
  if ($s['ou'] === 'contenu') { if (une('SELECT 1 x FROM contenus WHERE id=?', $s['ref'])) media_retire($s['ref']); }
  elseif ($s['ou'] === 'commentaire') sql('DELETE FROM commentaires WHERE id=?', (int)$s['ref']);
  elseif ($s['ou'] === 'live') { $m = une('SELECT * FROM chat WHERE id=?', (int)$s['ref']); if ($m && $m['cid'] !== '') media_retire($m['cid']); sql('DELETE FROM chat WHERE id=?', (int)$s['ref']); }
  elseif ($s['ou'] === 'prive') sql('DELETE FROM prives WHERE id=?', (int)$s['ref']);
  else { $g = une('SELECT * FROM gens WHERE uid=?', $s['ref']); if ($g) { foreach (['avatar', 'cover'] as $q) if ($g[$q]) media_retire($g[$q]); sql("UPDATE gens SET avatar=NULL,cover=NULL,bio='',lien='',cache=0 WHERE uid=?", $s['ref']); } }
  sig_fini($s, 'retire');
}
