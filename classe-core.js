// ONDES — mode classe : configuration Firebase et règle de prix partagées
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase, ref, onValue, set, update, push, runTransaction, serverTimestamp, get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDFOzX0krLN64KIA9HhKwDZ-un5XVrMYWQ",
  authDomain: "onde-6da86.firebaseapp.com",
  databaseURL: "https://onde-6da86-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "onde-6da86",
  storageBucket: "onde-6da86.firebasestorage.app",
  messagingSenderId: "1039702968059",
  appId: "1:1039702968059:web:2a68ba4cd2b5085d8c925e"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, onValue, set, update, push, runTransaction, serverTimestamp, get };

// Même règle que la billetterie individuelle
export function priceOf(cfg, sold, j) {
  const f = sold / cfg.cap;
  let k = 0.8 + 0.2 * f + 0.8 * f * f;
  if (j <= 7 && f < 0.60) k = k * (0.55 + 0.03 * j);
  else if (j <= 14 && f >= 0.60) k = k * (1 + (14 - j) * 0.01);
  const p = Math.round(cfg.base * k);
  return Math.min(cfg.ceil, Math.max(cfg.floor, p));
}

export function isLastMinute(cfg, sold, j) { return j <= 7 && sold / cfg.cap < 0.60; }

export const BUDGETS = [35, 45, 55, 65, 80, 95]; // prix maximum qu'un élève-client accepte de payer

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export function eur(n) { return Number(n).toLocaleString("fr-FR") + " €"; }

export function newCode() {
  const L = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let c = ""; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)];
  return c;
}
