/* HoneymoonCherry — code de sécurité à 6 chiffres du directeur (application d'authentification). */
import { TotpMultiFactorGenerator as T } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
window.TotpBridge = { ready: true, FACTOR_ID: T.FACTOR_ID, assertionForSignIn: (uid, code) => T.assertionForSignIn(uid, code) };
