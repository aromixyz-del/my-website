import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as A from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as D from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const app = initializeApp({
  apiKey: "AIzaSyCHTaY2g_O7Hq2oKKkYk87_YTrbFoeBsVA",
  authDomain: "mywebsite-e2b91.firebaseapp.com",
  databaseURL: "https://mywebsite-e2b91-default-rtdb.firebaseio.com",
  projectId: "mywebsite-e2b91",
  storageBucket: "mywebsite-e2b91.firebasestorage.app",
  messagingSenderId: "393029051808",
  appId: "1:393029051808:web:d4d68fcb8ca5929d1270c5"
});

export const auth = A.getAuth(app);
export const db = D.getDatabase(app);
export { A, D };

// Cloudinary UNSIGNED upload (API secret ki zaroorat nahi)
export const CLOUD = "qvpyrylo";
export const PRESET = "website_uploads"; // Cloudinary ka UNSIGNED preset

export async function upload(file) {
  if (file.size > 5 * 1024 * 1024) throw new Error("Image 5 MB se chhoti honi chahiye.");
  const f = new FormData();
  f.append("file", file);
  f.append("upload_preset", PRESET);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, { method: "POST", body: f });
  const j = await r.json();
  if (!j.secure_url) throw new Error(j.error?.message || "Upload failed");
  return j.secure_url;
}

export const money = n => (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2);
export const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const pnlOf = t => t.result === "Win" ? t.amount * t.payout / 100 : t.result === "Loss" ? -t.amount : 0;
export const stats = list => {
  const w = list.filter(t => t.result === "Win").length, l = list.filter(t => t.result === "Loss").length;
  return { n: list.length, rate: w + l ? (w / (w + l) * 100).toFixed(1) : "0.0", net: list.reduce((s, t) => s + pnlOf(t), 0) };
};

export function injectCSS() {
  const s = document.createElement("style");
  s.textContent = `
*{box-sizing:border-box}
body{margin:0;background:#0d1220;color:#e6ebf7;font:15px/1.5 system-ui,sans-serif}
.wrap{max-width:1000px;margin:auto;padding:16px}
.card{background:#151c30;border:1px solid #232c47;border-radius:10px;padding:16px;margin-bottom:14px}
.narrow{max-width:360px;margin:12vh auto}
h2,h3{margin:0 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.stat b{display:block;font-size:22px}.stat span{color:#8a94b2;font-size:13px}
label{display:block;font-size:13px;color:#8a94b2}
input,select,textarea,button{width:100%;font:inherit;color:inherit;background:#0d1220;border:1px solid #2c3757;border-radius:8px;padding:9px;margin-top:4px}
button{background:#3b82f6;border-color:#3b82f6;cursor:pointer;font-weight:600;margin-top:0}
button.alt{background:transparent;border-color:#2c3757}
button.del{width:auto;background:transparent;border-color:#5a2230;color:#ef4444;padding:3px 9px}
:focus-visible{outline:2px solid #7aa7ff;outline-offset:2px}
.row{display:flex;gap:8px;margin-top:10px}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:13px;white-space:nowrap}
th,td{text-align:left;padding:8px;border-bottom:1px solid #232c47}
th{color:#8a94b2;font-weight:500}
tr.pick{cursor:pointer}tr.pick:hover{background:#1b2440}
.win{color:#22c55e}.loss{color:#ef4444}
.warn{background:#3a1820;border:1px solid #ef4444;color:#ffb4b4;padding:10px 14px;border-radius:8px;margin-bottom:14px}
.top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
.top button{width:auto;padding:7px 14px}
.err{color:#ef4444;font-size:13px;min-height:20px;word-break:break-all}
a{color:#7aa7ff}
[hidden]{display:none!important}`;
  document.head.appendChild(s);
}
