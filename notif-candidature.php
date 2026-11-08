<?php
/* =====================================================================
   HONEYMOONCHERRY — notif-candidature.php
   Envoie un e-mail EN DIRECT dans la boîte pro à chaque nouvelle
   candidature « Postuler pour devenir modèle ».
   - Destinataire FIXE : contact@honeymooncherry.com (impossible d'écrire à quelqu'un d'autre)
   - « Répondre » répond directement à la candidate
   - Anti-spam : 5 envois max par heure et par appareil + piège à robots
   À placer dans public_html, à côté de index.html.
   ===================================================================== */

$TO   = 'contact@honeymooncherry.com';
$FROM = 'contact@honeymooncherry.com';
$ALLOWED_HOSTS = ['honeymooncherry.com', 'www.honeymooncherry.com'];
$MAX_PER_HOUR = 5;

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
if (strlen($raw) > 20000) out(413, ['error' => 'too_big']);
$d = json_decode($raw, true);
if (!is_array($d)) out(400, ['error' => 'bad_request']);

// Piège à robots : ce champ invisible doit rester vide
if (!empty($d['website'])) out(200, ['ok' => true]);

// Limite : 5 par heure et par appareil (adresse IP, jamais stockée en clair)
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? 'x');
$file = sys_get_temp_dir() . '/hm_cand_' . hash('sha256', $ip . '|hm-cand') . '.json';
$now = time();
$hits = [];
if (is_file($file)) { $hits = json_decode((string)@file_get_contents($file), true) ?: []; }
$hits = array_values(array_filter($hits, function ($t) use ($now) { return $t > $now - 3600; }));
if (count($hits) >= $MAX_PER_HOUR) out(429, ['error' => 'rate_limited']);
$hits[] = $now;
@file_put_contents($file, json_encode($hits), LOCK_EX);

// Nettoyage des champs (pas de retour à la ligne dans les en-têtes, longueurs limitées)
function clean($v, $max) {
  $v = is_string($v) ? $v : '';
  $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v);
  return mb_substr(trim($v), 0, $max);
}
function oneLine($v, $max) { return str_replace(["\r", "\n"], ' ', clean($v, $max)); }

$name       = oneLine($d['name'] ?? '', 60);
$email      = oneLine($d['email'] ?? '', 120);
$phone      = oneLine($d['phone'] ?? '', 60);
$country    = oneLine($d['country'] ?? '', 60);
$elsewhere  = !empty($d['workingElsewhere']) ? (oneLine($d['elsewhereDetail'] ?? '', 120) ?: 'Oui') : 'Non';
$motivation = clean($d['motivation'] ?? '', 1500);
$social     = oneLine($d['social'] ?? '', 200);
$lang       = oneLine($d['lang'] ?? '', 5);
$id         = preg_replace('/[^A-Za-z0-9]/', '', (string)($d['id'] ?? ''));

if ($name === '' || $motivation === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(400, ['error' => 'missing']);

$subject = 'Nouvelle candidature modèle — ' . $name;
$body  = "Nouvelle candidature « Postuler pour devenir modèle »\n";
$body .= "------------------------------------------------\n\n";
$body .= "Nom / pseudo : $name\n";
$body .= "E-mail : $email\n";
$body .= "Téléphone / contact : " . ($phone ?: '—') . "\n";
$body .= "Pays : " . ($country ?: '—') . "\n";
$body .= "Déjà sur un autre site / agence : $elsewhere\n";
$body .= "Réseaux / portfolio : " . ($social ?: '—') . "\n";
$body .= "Langue : " . ($lang ?: '—') . "\n\n";
$body .= "Motivation :\n$motivation\n\n";
$body .= "------------------------------------------------\n";
$body .= "Pour accepter ou refuser : honeymooncherry.com/agence.html → Ajouter une créatrice → Voir les candidatures.\n";
if ($id !== '') $body .= "Référence : $id\n";
$body .= "\n« Répondre » écrit directement à la candidate.\n";

$headers  = "From: HoneymoonCherry <$FROM>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";
$headers .= "X-Mailer: HoneymoonCherry";

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$ok = @mail($TO, $encSubject, $body, $headers, '-f' . $FROM);

out($ok ? 200 : 500, ['ok' => (bool)$ok]);
