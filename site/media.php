<?php
/* HoneymoonCherry — montre une photo ou une vidéo du dossier privé, seulement si elle est visible. */
define('HC', 1); ini_set('display_errors', '0');
require __DIR__ . '/socle.php'; require __DIR__ . '/contenus.php';
header('X-Content-Type-Options: nosniff'); header('X-Robots-Tag: noindex'); header('Cross-Origin-Resource-Policy: same-origin');
try {
  $id = $_GET['i'] ?? ''; $v = !empty($_GET['v']); if (!id_ok($id)) stop('x', 404);
  $c = une('SELECT c.*,g.etat,g.parti,g.cache gc,g.reg,g.type,g.adulte FROM contenus c JOIN gens g ON g.uid=c.uid WHERE c.id=?', $id); if (!$c) stop('x', 404);
  $s = $_GET['s'] ?? ''; $s = is_string($s) && $s !== '' && (hash_equals(signe($id), $s) || hash_equals(signe($id, 1), $s));
  if (!$s && ($c['cache'] || $c['etat'] !== 'ok' || $c['parti'] || ($c['fin'] && $c['fin'] < time()) || ($c['gc'] && in_array($c['k'], ['a', 'c'], true)) || (!in_array($c['k'], ['a', 'c'], true) && !ouvert($c)))) stop('x', 404);
  $f = media_f($id, $v); if (!is_file($f)) stop('x', 404);
  $film = $c['film'] && !$v; $n = filesize($f); $a = 0; $b = $n - 1;
  header('Content-Type: ' . ($film ? 'video/mp4' : 'image/jpeg')); header('Cache-Control: private, max-age=' . ($c['cache'] ? 0 : 3600)); header('Content-Disposition: inline');
  if ($film) {
    header('Accept-Ranges: bytes');
    if (preg_match('/^bytes=(\d*)-(\d*)$/D', $_SERVER['HTTP_RANGE'] ?? '', $r) && ($r[1] !== '' || $r[2] !== '')) {
      if ($r[1] === '') $a = max(0, $n - (int)$r[2]); else { $a = (int)$r[1]; if ($r[2] !== '') $b = min($b, (int)$r[2]); }
      if ($a > $b) { http_response_code(416); header("Content-Range: bytes */$n"); exit; }
      $b = min($b, $a + 4 * 1048576 - 1); http_response_code(206); header("Content-Range: bytes $a-$b/$n");
    }
  }
  header('Content-Length: ' . ($b - $a + 1)); if (($_SERVER['REQUEST_METHOD'] ?? '') === 'HEAD') exit;
  while (ob_get_level()) ob_end_clean();
  $h = fopen($f, 'rb'); fseek($h, $a); $k = $b - $a + 1; while ($k > 0 && !connection_aborted()) { $x = fread($h, min(262144, $k)); if ($x === false || $x === '') break; echo $x; flush(); $k -= strlen($x); }
} catch (Throwable $e) { if (!headers_sent()) { http_response_code($e instanceof Stop ? $e->http : 500); header('Content-Type: text/plain'); header('Cache-Control: no-store'); } }
