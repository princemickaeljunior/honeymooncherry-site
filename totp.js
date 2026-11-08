/* =============================================================================
   totp.js — Authentification à deux facteurs (TOTP / Google Authenticator)
   =============================================================================
   POURQUOI CE FICHIER EST SÉPARÉ DE app.js :
   Le TOTP n'existe QUE dans le SDK Firebase "modulaire" (import/export), pas
   dans le SDK "compat" (firebase.auth()) que tout le reste du site utilise.
   Réécrire tout app.js en modulaire serait risqué pour rien qui fonctionne
   déjà. Solution officiellement recommandée par Firebase pour une migration
   progressive : charger le SDK modulaire EN PLUS, juste pour cette fonction,
   en le branchant sur la MÊME app déjà initialisée par app.js (getApp()) —
   pas une deuxième connexion, pas de double init.

   Ce fichier ne touche à AUCUNE fonctionnalité existante. Il expose juste
   quatre fonctions sur window.TotpBridge, qu'app.js appelle à la place des
   références cassées à firebase.auth.TotpMultiFactorGenerator (qui n'a
   jamais existé côté compat — c'est ce qui bloquait le 2FA depuis le début).

   IMPORTANT : ce script doit être chargé APRÈS app.js dans index.html (l'app
   Firebase doit déjà être initialisée par app.js avant que ce fichier ne
   tente de la récupérer avec getApp()).
============================================================================= */

import { getApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getAuth,
  TotpMultiFactorGenerator
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

try {
  // Réutilise l'app par défaut déjà créée par firebase.initializeApp() dans
  // app.js (SDK compat) — le SDK compat est lui-même construit sur le SDK
  // modulaire en interne, donc getApp() retrouve la même instance.
  const app = getApp();
  // S'assure que l'instance Auth modulaire est bien liée à cette app (même
  // état de connexion que firebase.auth() côté compat — un seul et même
  // utilisateur connecté, jamais deux sessions parallèles).
  getAuth(app);

  window.TotpBridge = {
    ready: true,
    FACTOR_ID: TotpMultiFactorGenerator.FACTOR_ID,
    generateSecret: (session) => TotpMultiFactorGenerator.generateSecret(session),
    assertionForEnrollment: (secret, code) => TotpMultiFactorGenerator.assertionForEnrollment(secret, code),
    assertionForSignIn: (uid, code) => TotpMultiFactorGenerator.assertionForSignIn(uid, code),
  };
} catch (e) {
  console.error('totp.js: impossible de brancher le SDK modulaire sur l\'app existante', e);
  window.TotpBridge = { ready: false };
}
