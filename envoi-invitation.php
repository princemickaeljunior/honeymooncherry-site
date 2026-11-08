<?php
/* =====================================================================
   HONEYMOONCHERRY — envoi-invitation.php   (02/11/2026)
   Envoie AUTOMATIQUEMENT l'invitation à une créatrice acceptée, depuis
   contact@honeymooncherry.com, avec une copie dans contact@.
   - Seuls l'admin et le compte agence, connectés, peuvent déclencher l'envoi
     (le jeton de connexion Firebase est vérifié auprès de Google).
   - Le destinataire et le texte viennent de l'invitation enregistrée dans
     Firestore (creator_invites) : impossible d'écrire à quelqu'un d'autre
     ni d'envoyer un autre texte.
   - La réponse de la créatrice arrive dans contact@.
   - MAJ 02/11/2026 : l'e-mail part PAR LA BOÎTE contact@ (SMTP Hostinger,
     connexion sécurisée) => signé, il arrive en boîte de réception.
     Anglais par défaut, traduction française en dessous.
   À placer dans public_html, à côté de notif-candidature.php.
   Le mot de passe de la boîte contact@ N'EST PAS dans ce fichier : il est dans
   hm-mail-config.php, rangé UN DOSSIER AU-DESSUS de public_html (invisible
   depuis internet). La clé Firebase « apiKey » ci-dessous est publique.
   ===================================================================== */

$FROM          = 'contact@honeymooncherry.com';
$COPY_TO       = 'contact@honeymooncherry.com';
$ALLOWED_HOSTS = ['honeymooncherry.com', 'www.honeymooncherry.com'];
$STAFF_EMAILS  = ['jellyjolly@outlook.com', 'princeprojet@outlook.com'];
$FIREBASE_KEY  = 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY';
$PROJECT_ID    = 'honeymoonproject2026';
$SITE_URL      = 'https://honeymooncherry.com/';
$MAX_PER_HOUR  = 30;
$SMTP_HOST     = 'ssl://smtp.hostinger.com';
$SMTP_PORT     = 465;
$CONFIG_FILE   = __DIR__ . '/../hm-mail-config.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

function out($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['error' => 'method']);

// Uniquement depuis le site
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = parse_url($origin, PHP_URL_HOST);
if (!$host || !in_array(strtolower($host), $ALLOWED_HOSTS, true)) out(403, ['error' => 'origin']);

$raw = file_get_contents('php://input');
if (strlen($raw) > 5000) out(413, ['error' => 'too_big']);
$d = json_decode($raw, true);
if (!is_array($d)) out(400, ['error' => 'bad_request']);

$idToken = is_string($d['idToken'] ?? null) ? $d['idToken'] : '';
// Type d'e-mail : invitation (défaut), compte approuvé, candidature clôturée (03/11/2026)
$type = (string)($d['type'] ?? 'invite');
if (!in_array($type, ['invite', 'kyc_approved', 'kyc_rejected'], true)) out(400, ['error' => 'bad_type']);
$token = ''; $kycId = '';
if ($type === 'invite') {
  $token = preg_replace('/[^a-f0-9]/', '', strtolower((string)($d['invite'] ?? '')));
  if ($idToken === '' || strlen($token) !== 48) out(400, ['error' => 'missing']);
} else {
  $kycId = (string)($d['kyc'] ?? '');
  if ($idToken === '' || !preg_match('/^[A-Za-z0-9_-]{1,128}$/', $kycId)) out(400, ['error' => 'missing']);
}

// Limite : 30 envois par heure (toutes personnes confondues)
$file = sys_get_temp_dir() . '/hm_invite_rate.json';
$now = time();
$hits = [];
if (is_file($file)) { $hits = json_decode((string)@file_get_contents($file), true) ?: []; }
$hits = array_values(array_filter($hits, function ($t) use ($now) { return $t > $now - 3600; }));
if (count($hits) >= $MAX_PER_HOUR) out(429, ['error' => 'rate_limited']);

function http_json($url, $method, $payload = null, $headers = []) {
  $ch = curl_init($url);
  $h = array_merge(['Content-Type: application/json'], $headers);
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST  => $method,
    CURLOPT_HTTPHEADER     => $h,
    CURLOPT_TIMEOUT        => 15,
  ]);
  if ($payload !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
  $res = curl_exec($ch);
  $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  return [$code, $res ? json_decode($res, true) : null];
}

// 1) Qui demande ? Le jeton de connexion est vérifié par Google.
[$c1, $who] = http_json(
  'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' . $FIREBASE_KEY,
  'POST', ['idToken' => $idToken]
);
$staffEmail = strtolower((string)($who['users'][0]['email'] ?? ''));
if ($c1 !== 200 || !in_array($staffEmail, $STAFF_EMAILS, true)) out(403, ['error' => 'not_allowed']);

$SEP = "\n\n— — — — — — — — — —\nTraduction en français\n— — — — — — — — — —\n\n";
$SIGN_EN = "The HoneymoonCherry team\nhttps://honeymooncherry.com\n$FROM";
$SIGN_FR = "L'équipe HoneymoonCherry\nhttps://honeymooncherry.com\n$FROM";
$fsUrl = 'https://firestore.googleapis.com/v1/projects/' . $PROJECT_ID . '/databases/(default)/documents/';

if ($type === 'invite') {
  // 2) L'invitation existe-t-elle vraiment ? (lue dans Firestore avec les droits de l'admin)
  [$c2, $doc] = http_json($fsUrl . 'creator_invites/' . $token, 'GET', null, ['Authorization: Bearer ' . $idToken]);
  if ($c2 !== 200 || !is_array($doc)) out(404, ['error' => 'invite_not_found']);
  $f = $doc['fields'] ?? [];
  $to    = strtolower(trim((string)($f['email']['stringValue'] ?? '')));
  $name  = str_replace(["\r", "\n"], ' ', mb_substr(trim((string)($f['name']['stringValue'] ?? '')), 0, 60));
  $used  = !empty($f['used']['booleanValue']);
  $exp   = strtotime((string)($f['expiresAt']['timestampValue'] ?? '')) ?: 0;
  if (!filter_var($to, FILTER_VALIDATE_EMAIL)) out(400, ['error' => 'bad_email']);
  if ($used) out(409, ['error' => 'invite_used']);
  if ($exp && $exp < $now) out(410, ['error' => 'invite_expired']);

  // 3) Le message : anglais par défaut, traduction française en dessous
  $link = $SITE_URL . '?invite=' . $token;
  $fr = "Bonjour $name,\n\nBonne nouvelle : ta candidature HoneymoonCherry est acceptée !\n\nPour créer ton compte créatrice, ouvre ce lien personnel (il ne fonctionne qu'une seule fois, valable 14 jours) :\n$link\n\nTu choisiras ton mot de passe, puis tu signeras ton contrat et tu feras la vérification de ton identité.\n\nÀ très vite,\n$SIGN_FR";
  $en = "Hello $name,\n\nGood news: your HoneymoonCherry application has been accepted!\n\nTo create your creator account, open this personal link (it works only once, valid for 14 days):\n$link\n\nYou will choose your password, then sign your contract and verify your identity.\n\nSee you soon,\n$SIGN_EN";
  $subject = 'HoneymoonCherry — Your application is accepted';
} else {
  // 2) Le dossier de vérification existe-t-il, avec la bonne décision ?
  [$c2, $doc] = http_json($fsUrl . 'creator_verifications/' . $kycId, 'GET', null, ['Authorization: Bearer ' . $idToken]);
  if ($c2 !== 200 || !is_array($doc)) out(404, ['error' => 'kyc_not_found']);
  $f = $doc['fields'] ?? [];
  $to     = strtolower(trim((string)($f['email']['stringValue'] ?? '')));
  $name   = str_replace(["\r", "\n"], ' ', mb_substr(trim((string)($f['stageName']['stringValue'] ?? '')), 0, 60));
  $status = (string)($f['status']['stringValue'] ?? '');
  if (!filter_var($to, FILTER_VALIDATE_EMAIL)) out(400, ['error' => 'bad_email']);
  if ($status !== ($type === 'kyc_approved' ? 'approved' : 'rejected')) out(409, ['error' => 'wrong_status']);
  $hiEn = $name !== '' ? "Hello $name," : 'Hello,';
  $hiFr = $name !== '' ? "Bonjour $name," : 'Bonjour,';

  if ($type === 'kyc_approved') {
    $en = "$hiEn\n\nGreat news: your identity has been verified and your HoneymoonCherry creator account is approved!\n\nYou can now log in to your creator space at https://honeymooncherry.com with the e-mail address and password you chose, and fill in your page (photos, presentation). Your page will appear on the site once you have completed and saved it.\n\nWelcome to HoneymoonCherry,\n$SIGN_EN";
    $fr = "$hiFr\n\nExcellente nouvelle : ton identité a été vérifiée et ton compte créatrice HoneymoonCherry est approuvé !\n\nTu peux maintenant te connecter à ton espace créatrice sur https://honeymooncherry.com avec l'adresse e-mail et le mot de passe que tu as choisis, et remplir ta page (photos, présentation). Ta page apparaîtra sur le site dès que tu l'auras complétée et enregistrée.\n\nBienvenue chez HoneymoonCherry,\n$SIGN_FR";
    $subject = 'HoneymoonCherry — Your account is approved';
  } else {
    $en = "$hiEn\n\nAfter review, the information in your profile does not match the documents you provided.\n\nIn accordance with our legal obligation to verify the identity and age of every person appearing in adult content (article 227-23 of the French Criminal Code and 18 U.S.C. § 2257), we are required to close your application.\n\nYour data is processed in accordance with our privacy policy. For any question: $FROM\n\n$SIGN_EN";
    $fr = "$hiFr\n\nAprès vérification, les informations de ton profil ne correspondent pas aux documents fournis.\n\nConformément à notre obligation légale de vérifier l'identité et l'âge de toute personne apparaissant dans des contenus pour adultes (article 227-23 du Code pénal français et 18 U.S.C. § 2257), nous sommes dans l'obligation de clôturer ta candidature.\n\nTes données sont traitées conformément à notre politique de confidentialité. Pour toute question : $FROM\n\n$SIGN_FR";
    $subject = 'HoneymoonCherry — Your application has been closed';
  }
}
$body = $en . $SEP . $fr;

// 4) Mot de passe de la boîte contact@ (fichier hors de public_html)
$cfg = is_file($CONFIG_FILE) ? (include $CONFIG_FILE) : null;
$pass = is_array($cfg) ? (string)($cfg['password'] ?? '') : '';
if ($pass === '' || $pass === 'TON_MOT_DE_PASSE') out(500, ['ok' => false, 'error' => 'smtp_not_configured']);

// 5) Envoi par la boîte contact@ (SMTP sécurisé)
function smtp_send($host, $port, $user, $pass, $from, $rcpts, $data) {
  $fp = @stream_socket_client($host . ':' . $port, $en, $es, 20);
  if (!$fp) return 'connect';
  stream_set_timeout($fp, 20);
  $read = function () use ($fp) {
    $r = '';
    while (($l = fgets($fp, 1024)) !== false) { $r .= $l; if (strlen($l) < 4 || $l[3] === ' ') break; }
    return $r;
  };
  $cmd = function ($c, $ok) use ($fp, $read) {
    if ($c !== null) fwrite($fp, $c . "\r\n");
    $r = $read();
    return in_array(substr($r, 0, 3), (array)$ok, true);
  };
  $steps = [
    [null, '220'], ['EHLO honeymooncherry.com', '250'], ['AUTH LOGIN', '334'],
    [base64_encode($user), '334'], [base64_encode($pass), '235'],
    ['MAIL FROM:<' . $from . '>', '250'],
  ];
  foreach ($rcpts as $r) $steps[] = ['RCPT TO:<' . $r . '>', ['250', '251']];
  $steps[] = ['DATA', '354'];
  foreach ($steps as $i => $st) {
    if (!$cmd($st[0], $st[1])) { fclose($fp); return $i <= 4 ? 'auth' : 'refused'; }
  }
  $data = preg_replace('/^\./m', '..', $data);
  if (!$cmd($data . "\r\n.", '250')) { fclose($fp); return 'refused'; }
  fwrite($fp, "QUIT\r\n"); fclose($fp);
  return true;
}

$domain = 'honeymooncherry.com';
$msg  = "Date: " . date('r') . "\r\n";
$msg .= "Message-ID: <" . bin2hex(random_bytes(12)) . "@$domain>\r\n";
$msg .= "From: HoneymoonCherry <$FROM>\r\n";
$msg .= "To: <$to>\r\n";
$msg .= "Reply-To: HoneymoonCherry <$FROM>\r\n";
$msg .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n";
$msg .= "MIME-Version: 1.0\r\n";
$msg .= "Content-Type: text/plain; charset=UTF-8\r\n";
$msg .= "Content-Transfer-Encoding: base64\r\n\r\n";
$msg .= rtrim(chunk_split(base64_encode(str_replace("\n", "\r\n", $body)), 76, "\r\n"));

// Destinataire + copie cachée dans contact@ (la copie n'apparaît pas dans l'e-mail)
$rcpts = array_values(array_unique([$to, $COPY_TO]));
$res = smtp_send($SMTP_HOST, $SMTP_PORT, $FROM, $pass, $FROM, $rcpts, $msg);
$ok = ($res === true);

if ($ok) { $hits[] = $now; @file_put_contents($file, json_encode($hits), LOCK_EX); }
out($ok ? 200 : 500, $ok ? ['ok' => true, 'to' => $to] : ['ok' => false, 'error' => 'smtp_' . $res]);
