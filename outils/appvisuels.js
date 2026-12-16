// Square 1080x1080 visuals presenting the client app (new light theme).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname;
const b64 = (p, t = 'image/png') => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const logo = b64('/home/user/joker-laverie-images/logo-joker.jpg', 'image/jpeg');
const qr = b64(path.join(D, 'qr', 'qr2.png'));
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const items = [
  ['appli-suivi', 'v2-monlinge', 'SUIVI EN DIRECT', 'Suivez votre linge<br><em>étape par étape</em>', 'Avec le QR code de votre ticket ou le lien reçu sur WhatsApp.'],
  ['appli-ramassage', 'v5-ramassage', 'RAMASSAGE', 'On vient chercher<br><em>votre linge chez vous</em>', 'Demandez un ramassage en quelques clics depuis l\'appli.'],
  ['appli-paiement', 'v2-monlinge', 'MOBILE MONEY', 'Payez par<br><em>Flooz ou T‑Money</em>', 'Directement depuis votre téléphone, sans vous déplacer.'],
  ['appli-fidelite', 'v3-fidelite', 'FIDÉLITÉ', 'Cumulez des points,<br><em>gagnez des cadeaux</em>', 'Bronze, Silver, Gold, Platinum : plus vous venez, plus vous gagnez.'],
  ['appli-parrainage', 'v6-parrainage', 'PARRAINAGE', 'Parrainez vos proches :<br><em>−10 % pour eux</em>', 'Partagez votre code client, ils économisent sur leur premier dépôt.'],
  ['appli-friperie', 'v4-friperie', 'FRIPERIE', 'Découvrez<br><em>notre friperie</em>', 'Vêtements de seconde main, lavés et repassés chez nous.'],
  ['appli-nouvelle', 'v1-accueil', 'NOUVEAU', 'L\'appli <em>JOKER</em><br>fait peau neuve !', 'Suivi, ramassage, fidélité, Mobile Money : tout dans votre poche.'],
];
const css = `*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;overflow:hidden;font-family:'Liberation Sans','DejaVu Sans',Arial,sans-serif;background:#f2f5fb;color:#0e1733}
.band{position:absolute;left:0;top:0;bottom:0;width:600px;background:linear-gradient(160deg,#1a3ebd,#2f5ae0);border-radius:0 80px 80px 0}
.top{position:absolute;left:56px;top:56px;display:flex;align-items:center;gap:18px;color:#fff}
.top img{width:96px;height:96px;border-radius:50%;background:#fff;padding:3px}
.top b{font-size:40px;font-weight:900;display:block}.top span{font-size:22px;color:#f5a400;font-weight:900;letter-spacing:2px}
.txt{position:absolute;left:56px;top:200px;width:500px}
.k{display:inline-block;background:#f5a400;color:#0e1733;font-weight:900;font-size:30px;padding:10px 26px;border-radius:40px}
h1{margin-top:24px;font-size:56px;line-height:1.08;color:#fff;font-weight:900}
h1 em{font-style:normal;color:#ffd166}
p{margin-top:24px;font-size:28px;line-height:1.35;color:#dbe4ff}
.qr{position:absolute;left:56px;bottom:56px;display:flex;align-items:center;gap:22px}
.qr img{width:170px;height:170px;background:#fff;padding:10px;border-radius:20px}
.qr div{color:#fff;font-size:26px;font-weight:700;line-height:1.4}.qr b{display:block;font-size:30px;color:#ffd166}
.phone{position:absolute;right:60px;top:70px;width:430px;height:930px;border-radius:56px;background:#0e1733;padding:16px;box-shadow:0 40px 90px rgba(14,23,51,.35)}
.scr{width:100%;height:100%;border-radius:42px;overflow:hidden;background:#f2f5fb}
.scr img{width:100%;display:block}
.notch{position:absolute;left:50%;top:16px;width:140px;height:28px;margin-left:-70px;background:#0e1733;border-radius:0 0 18px 18px}`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  for (const [name, shot, k, t, sub] of items) {
    const s = b64(path.join(D, 'shots_v', shot + '.png'));
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="band"></div>
<div class="top"><img src="${logo}"><div><b>JOKER</b><span>LAVERIE &amp; SERVICE</span></div></div>
<div class="txt"><div class="k">${k}</div><h1>${t}</h1><p>${sub}</p></div>
<div class="qr"><img src="${qr}"><div><b>Scannez-moi !</b>joker-laverie.vercel.app/c<br>WhatsApp : 79 62 10 85</div></div>
<div class="phone"><div class="scr"><img src="${s}"></div><div class="notch"></div></div>
</body></html>`);
    await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close(); console.log('ok', items.length);
})();
