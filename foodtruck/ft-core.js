// FOOD TRUCKS — accès Firebase (même projet que ONDES, chemin games/<code>)
import { app, db, ref, onValue, set, update, push, runTransaction, get, newCode, esc, eur } from "../classe-core.js";
export { app, db, ref, onValue, set, update, push, runTransaction, get, newCode, esc, eur };

// Décalage entre l'horloge de l'appareil et celle du serveur (chronos identiques partout)
let offset = 0;
onValue(ref(db, ".info/serverTimeOffset"), s => { offset = Number(s.val()) || 0; });
export const now = () => Date.now() + offset;

export const TEAM_COLORS = ["#ff5a5f", "#ffb400", "#3ccf91", "#5b8cff", "#c77dff", "#2ec4d6", "#ff8fab"];
export const tid = i => "t" + i;                    // identifiants non numériques : Firebase ne les transforme pas en tableau
export const rid = r => "r" + r;
export const ids = n => Array.from({ length: n }, (_, i) => tid(i + 1));
export const teamNo = id => Number(id.slice(1));

// config.events est stocké { r3: "viande", ... } ; le modèle attend { 3: "viande", ... }
export const eventsOf = cfg => { const o = {}; Object.keys((cfg && cfg.events) || {}).forEach(k => { if (cfg.events[k] && cfg.events[k] !== "none") o[Number(k.slice(1))] = cfg.events[k]; }); return o; };

// résultats { r: { id: ligne } } avec clés numériques
export function resByRound(g) {
  const o = {}; const res = (g && g.res) || {};
  Object.keys(res).forEach(k => { o[Number(k.slice(1))] = res[k]; });
  return o;
}
export const fmtClock = sec => { sec = Math.max(0, Math.ceil(sec)); return String(Math.floor(sec / 60)) + ":" + String(sec % 60).padStart(2, "0"); };
export const fmtHM = min => { min = Math.floor(min); return Math.floor(min / 60) + ":" + String(min % 60).padStart(2, "0"); };
export const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toLocaleString("fr-FR") + " €";
