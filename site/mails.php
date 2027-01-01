<?php
/* HoneymoonCherry — modèles d'e-mails (français et anglais), au style du site.
   Mots remplacés tout seuls : {nom} {motif} {mot} {date} {code}. Le directeur peut changer les textes depuis son tableau de bord. */
if (!defined('HC')) { http_response_code(404); exit; }

const SLOGAN = ['fr' => 'Soyez plus qu’un follower.', 'en' => 'Be more than a follower.'];
const SITE = 'https://honeymooncherry.com/site/';

/* cle => [nom affiché, quand il part, lien du bouton, fr => [objet, titre, texte, bouton], en => [...]] */
function modeles_base() {
  return [
    'bienvenue' => ['Bienvenue', 'Membre · juste après l’inscription', 'espace.html',
      'fr' => ['Bienvenue sur HoneymoonCherry', 'Bienvenue, {nom} !', "Votre compte Communauté Cherry est prêt.\n\nVos créateurs préférés annoncent leurs lives ici. Suivez-les pour ne jamais rater le prochain.", 'Ouvrir mon espace'],
      'en' => ['Welcome to HoneymoonCherry', 'Welcome, {nom}!', "Your Cherry Community account is ready.\n\nYour favourite creators announce their lives here. Follow them and never miss the next one.", 'Open my space']],
    'code' => ['Code de confirmation', 'Tous · avant de créer le compte', '',
      'fr' => ['{code} est votre code HoneymoonCherry', 'Confirmez votre e-mail', "Bonjour {nom},\n\nVoici votre code. Écrivez-le sur la page d’inscription\u{00A0}:\n\n{code}\n\nIl est valable 15 minutes. Ne le donnez à personne. Vous n’avez rien demandé\u{00A0}? Ignorez cet e-mail.", ''],
      'en' => ['{code} is your HoneymoonCherry code', 'Confirm your email', "Hello {nom},\n\nHere is your code. Enter it on the sign-up page:\n\n{code}\n\nIt is valid for 15 minutes. Never share it. You did not ask for this? Ignore this email.", '']],
    'oubli' => ['Mot de passe oublié', 'Tous · quand la personne le demande', 'lien',
      'fr' => ['Changez votre mot de passe', 'Un nouveau mot de passe', "Bonjour,\n\nVous avez demandé à changer votre mot de passe. Appuyez sur le bouton pour en choisir un nouveau.\n\nCe n’était pas vous ? Ignorez cet e-mail, votre mot de passe ne change pas.", 'Choisir un mot de passe'],
      'en' => ['Change your password', 'A new password', "Hello,\n\nYou asked to change your password. Use the button to choose a new one.\n\nThis wasn’t you? Ignore this email, your password stays the same.", 'Choose a password']],
    'recue' => ['Demande reçue', 'Créateur · quand la pièce et le selfie sont envoyés', '',
      'fr' => ['Nous avons bien reçu votre demande', 'Merci, {nom} !', "Votre inscription et vos photos d’identité sont bien arrivées.\n\nNotre équipe les vérifie et vous répond par e-mail. Vos photos sont ensuite supprimées.", ''],
      'en' => ['We have received your request', 'Thank you, {nom}!', "Your sign-up and your identity photos have arrived.\n\nOur team checks them and answers you by email. Your photos are then deleted.", '']],
    'accepte' => ['Compte accepté', 'Créateur · quand tu acceptes', 'espace.html',
      'fr' => ['Votre compte est accepté', 'Félicitations, {nom} !', "Votre identité est vérifiée et votre compte créateur est accepté.\n\nVos photos d’identité ont été supprimées.\n\n{mot}", 'Ouvrir mon espace'],
      'en' => ['Your account is accepted', 'Congratulations, {nom}!', "Your identity is verified and your creator account is accepted.\n\nYour identity photos have been deleted.\n\n{mot}", 'Open my space']],
    'renvoi' => ['Identité à renvoyer', 'Créateur · photo à refaire', 'espace.html',
      'fr' => ['Votre identité : une photo à renvoyer', 'Encore une petite étape', "Bonjour {nom},\n\nNous n’avons pas pu valider vos photos.\n\nMotif : {motif}\n\n{mot}\n\nReprenez les photos à la lumière, avec toute la pièce visible.", 'Renvoyer mes photos'],
      'en' => ['Your identity: a photo to send again', 'One more small step', "Hello {nom},\n\nWe could not validate your photos.\n\nReason: {motif}\n\n{mot}\n\nTake the photos again in good light, with the whole document visible.", 'Send my photos again']],
    'refus' => ['Demande refusée', 'Créateur · quand tu refuses', '',
      'fr' => ['Votre demande sur HoneymoonCherry', 'Votre demande n’est pas acceptée', "Bonjour {nom},\n\nMerci pour votre intérêt. Nous ne pouvons pas accepter votre compte créateur.\n\nMotif : {motif}\n\n{mot}\n\nVos photos d’identité ont été supprimées. Si vous pensez que c’est une erreur, répondez à cet e-mail.", ''],
      'en' => ['Your request on HoneymoonCherry', 'Your request is not accepted', "Hello {nom},\n\nThank you for your interest. We cannot accept your creator account.\n\nReason: {motif}\n\n{mot}\n\nYour identity photos have been deleted. If you think this is a mistake, reply to this email.", '']],
    'age_ok' => ['Âge vérifié', 'Membre · quand tu acceptes son âge', 'espace.html',
      'fr' => ['Votre âge est vérifié', 'C’est bon, {nom}\u{00A0}!', "Votre âge est vérifié. Toutes les pages 18+ sont maintenant ouvertes pour vous.\n\nVos photos d’identité ont été supprimées.\n\n{mot}", 'Ouvrir mon espace'],
      'en' => ['Your age is verified', 'All good, {nom}!', "Your age is verified. Every 18+ page is now open for you.\n\nYour identity photos have been deleted.\n\n{mot}", 'Open my space']],
    'age_non' => ['Âge non vérifié', 'Membre · quand tu refuses ses photos', 'espace.html',
      'fr' => ['Votre âge n’a pas pu être vérifié', 'Votre âge n’est pas vérifié', "Bonjour {nom},\n\nNous n’avons pas pu vérifier votre âge.\n\nMotif\u{00A0}: {motif}\n\n{mot}\n\nVos photos d’identité ont été supprimées. Votre compte reste ouvert, mais les pages 18+ restent fermées.", 'Ouvrir mon espace'],
      'en' => ['Your age could not be verified', 'Your age is not verified', "Hello {nom},\n\nWe could not verify your age.\n\nReason: {motif}\n\n{mot}\n\nYour identity photos have been deleted. Your account stays open, but the 18+ pages stay closed.", 'Open my space']],
    'retire' => ['Contenu supprimé', 'Tous · quand tu supprimes un contenu signalé', 'espace.html',
      'fr' => ['Un de vos contenus a été supprimé', 'Un contenu a été supprimé', "Bonjour {nom},\n\nNotre équipe a supprimé un de vos contenus, car il ne respecte pas les règles du site.\n\nMotif : {motif}\n\n{mot}\n\nSi vous pensez que c’est une erreur, répondez à cet e-mail.", 'Ouvrir mon espace'],
      'en' => ['One of your posts was removed', 'A post was removed', "Hello {nom},\n\nOur team removed one of your posts because it does not follow the site rules.\n\nReason: {motif}\n\n{mot}\n\nIf you think this is a mistake, reply to this email.", 'Open my space']],
    'rien' => ['Signalement examiné', 'Tous · à la personne qui a signalé, quand tu choisis « Rien »', '',
      'fr' => ['Votre signalement a été examiné', 'Merci, {nom}', "Bonjour {nom},\n\nMerci pour votre signalement. Notre équipe l’a examiné.\n\nNous avons regardé : rien n’enfreint les règles du site. Aucune sanction n’est prise.\n\nSi vous avez d’autres éléments, répondez à cet e-mail.", ''],
      'en' => ['Your report has been reviewed', 'Thank you, {nom}', "Hello {nom},\n\nThank you for your report. Our team has reviewed it.\n\nWe looked: nothing breaks the site rules. No sanction is taken.\n\nIf you have more details, reply to this email.", '']],
    'suspendu' => ['Compte suspendu', 'Tous · quand tu suspends un compte', '',
      'fr' => ['Votre compte est suspendu', 'Votre compte est suspendu', "Bonjour {nom},\n\nVotre compte est suspendu jusqu’au {date}.\n\nMotif : {motif}\n\n{mot}\n\nSi vous pensez que c’est une erreur, répondez à cet e-mail.", ''],
      'en' => ['Your account is suspended', 'Your account is suspended', "Hello {nom},\n\nYour account is suspended until {date}.\n\nReason: {motif}\n\n{mot}\n\nIf you think this is a mistake, reply to this email.", '']],
    'reactive' => ['Compte réactivé', 'Tous · quand tu réactives un compte', 'espace.html',
      'fr' => ['Votre compte est réactivé', 'Bon retour, {nom} !', "Votre compte est de nouveau ouvert.\n\n{mot}", 'Ouvrir mon espace'],
      'en' => ['Your account is active again', 'Welcome back, {nom}!', "Your account is open again.\n\n{mot}", 'Open my space']],
    'supprime' => ['Compte supprimé par l’équipe', 'Tous · quand tu supprimes un compte', '',
      'fr' => ['Votre compte est supprimé', 'Votre compte est supprimé', "Bonjour {nom},\n\nNotre équipe a supprimé votre compte HoneymoonCherry.\n\nMotif : {motif}\n\n{mot}\n\nSi vous pensez que c’est une erreur, répondez à cet e-mail.", ''],
      'en' => ['Your account is deleted', 'Your account is deleted', "Hello {nom},\n\nOur team has deleted your HoneymoonCherry account.\n\nReason: {motif}\n\n{mot}\n\nIf you think this is a mistake, reply to this email.", '']],
    'depart' => ['Départ demandé', 'Créateur · quand il demande à partir', 'espace.html',
      'fr' => ['Votre demande de suppression', 'Nous avons reçu votre demande', "Bonjour {nom},\n\nVotre compte sera supprimé le {date}.\n\nVous avez changé d’avis ? Vous pouvez annuler jusqu’à cette date, depuis votre espace.", 'Ouvrir mon espace'],
      'en' => ['Your deletion request', 'We have received your request', "Hello {nom},\n\nYour account will be deleted on {date}.\n\nChanged your mind? You can cancel until that date, from your space.", 'Open my space']],
    'aurevoir' => ['Au revoir', 'Tous · quand la personne a supprimé son compte', '',
      'fr' => ['Votre compte est supprimé', 'Au revoir, {nom}', "Votre compte et vos informations ont été supprimés, comme vous l’avez demandé.\n\nVous serez toujours les bienvenus sur HoneymoonCherry.", ''],
      'en' => ['Your account is deleted', 'Goodbye, {nom}', "Your account and your information have been deleted, as you asked.\n\nYou will always be welcome on HoneymoonCherry.", '']],
    'message' => ['Message de l’équipe', 'Tous · quand tu écris à quelqu’un', '',
      'fr' => ['{motif}', '{motif}', "Bonjour {nom},\n\n{mot}", ''],
      'en' => ['{motif}', '{motif}', "Hello {nom},\n\n{mot}", '']],
  ];
}

/* construit [objet, html, texte] */
function mail_fait($m, $lang, $v, $lien) {
  $rep = function ($s) use ($v) {
    foreach (['nom', 'motif', 'mot', 'date', 'code'] as $k) $s = str_replace('{' . $k . '}', (string)($v[$k] ?? ''), $s);
    return $s;
  };
  $h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
  [$objet, $titre, $texte, $bouton] = $m;
  if (!empty($v['code']) && strpos($texte, '{code}') === false) $texte .= "\n\n{code}"; /* le code ne peut pas être oublié */
  $url = $lien === 'lien' ? (string)($v['lien'] ?? SITE) : SITE . $lien; /* confirmation et mot de passe : lien personnel */
  $objet = trim(str_replace(["\r", "\n"], ' ', $rep($objet))); $titre = $rep($titre);
  $para = array_values(array_filter(array_map('trim', preg_split('/\n\s*\n/', str_replace("\r", '', $rep($texte)))), 'strlen'));
  $fr = $lang === 'fr'; $slogan = SLOGAN[$fr ? 'fr' : 'en'];
  $bye = $fr ? 'L’équipe HoneymoonCherry' : 'The HoneymoonCherry team';
  $q = $fr ? 'Une question ? Répondez simplement à cet e‑mail.' : 'Any question? Simply reply to this email.';
  $why = $fr ? 'Vous recevez cet e-mail car vous avez un compte HoneymoonCherry. Site réservé aux adultes (18 ans et plus).' : 'You receive this email because you have a HoneymoonCherry account. Adults only (18+).';
  $F = "font-family:Inter,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
  $p = '';
  foreach ($para as $x) {
    if (preg_match('/^\d{6}$/', $x)) $p .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px"><tr><td align="center" bgcolor="#1d1440" style="' . $F . 'padding:20px 10px;border:1px solid #6a35d8;border-radius:16px;background:#1d1440;color:#ffffff;font-size:38px;line-height:44px;font-weight:700;letter-spacing:9px">' . $x . '</td></tr></table>';
    elseif (preg_match('/^(Motif|Reason)\s*:/u', $x)) $p .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px"><tr><td bgcolor="#1d1440" style="' . $F . 'padding:14px 18px;border-left:4px solid #a43bf0;border-radius:10px;background:#1d1440;color:#ffffff;font-size:16px;line-height:24px;font-weight:600">' . nl2br($h($x)) . '</td></tr></table>';
    else $p .= '<p style="' . $F . 'margin:0 0 18px;color:#d9d2ec;font-size:16px;line-height:26px">' . nl2br($h($x)) . '</p>';
  }
  if ($bouton !== '' && $lien !== '') $p .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 26px"><tr><td align="center" bgcolor="#5b1fe8" style="border-radius:99px;background:linear-gradient(90deg,#4a17e0,#8a2af2)"><a href="' . $h($url) . '" style="' . $F . 'display:block;padding:16px 24px;color:#ffffff;font-size:17px;font-weight:700;text-decoration:none">' . $h($bouton) . '</a></td></tr></table>';
  $html = '<!doctype html><html lang="' . ($fr ? 'fr' : 'en') . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>' . $h($objet) . '</title></head>'
    . '<body style="margin:0;padding:0;background:#080712" bgcolor="#080712"><div style="display:none;max-height:0;overflow:hidden">' . $h($slogan) . '</div>'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#080712" style="background:#080712"><tr><td align="center" style="padding:22px 12px 34px">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px"><tr><td bgcolor="#120d26" style="background:#120d26;border:1px solid #35286b;border-radius:22px;overflow:hidden">'
    . '<a href="' . SITE . '" style="text-decoration:none"><img src="' . SITE . 'mail-entete.jpg" width="600" alt="HoneymoonCherry" style="' . $F . 'display:block;width:100%;height:auto;border:0;color:#ffffff;font-size:26px;font-weight:700;text-align:center"></a>'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:30px 26px 12px"><h1 style="' . $F . 'margin:0 0 18px;color:#ffffff;font-size:26px;line-height:33px;font-weight:700">' . $h($titre) . '</h1>' . $p
    . '<p style="' . $F . 'margin:0 0 20px;color:#ffffff;font-size:16px;line-height:25px;font-weight:600">' . $h($bye) . '</p></td></tr>'
    . '<tr><td align="center" style="padding:20px 26px 24px;border-top:1px solid #2a2052"><p style="' . $F . 'margin:0 0 8px;color:#c58bff;font-size:19px;line-height:26px;font-weight:700">' . $h($slogan) . '</p><p style="' . $F . 'margin:0;color:#a99fc8;font-size:14px;line-height:21px">' . $h($q) . '</p></td></tr></table>'
    . '</td></tr><tr><td align="center" style="' . $F . 'padding:18px 20px 0;color:#8d84ab;font-size:12.5px;line-height:19px">' . $h($why) . '<br><a href="' . SITE . '" style="color:#b79cff">honeymooncherry.com</a></td></tr></table></td></tr></table></body></html>';
  $txt = $titre . "\n\n" . implode("\n\n", $para) . ($bouton !== '' && $lien !== '' ? "\n\n" . $bouton . ' : ' . $url : '') . "\n\n" . $bye . "\n" . $slogan . "\n\n" . $q . "\n" . $why;
  return [$objet, $html, $txt];
}
