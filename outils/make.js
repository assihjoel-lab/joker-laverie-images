const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const logo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(dir, 'logo.b64'), 'utf8');

const css = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;font-family:'Liberation Sans','DejaVu Sans',Arial,sans-serif;background:#0b1f5c;color:#fff;overflow:hidden}
.card{position:relative;width:1080px;height:1080px;background:radial-gradient(circle at 85% 10%,#2a5bea 0%,#123189 45%,#0b1f5c 100%);padding:70px 80px;display:flex;flex-direction:column}
.bubble{position:absolute;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.15)}
.top{display:flex;align-items:center;gap:28px}
.logo{width:150px;height:150px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.logo img{width:100%;height:100%;border-radius:50%}
.brand .n{font-size:64px;font-weight:900;letter-spacing:2px}
.brand .s{font-size:28px;font-weight:700;color:#ffc72c;letter-spacing:3px}
.kicker{margin-top:44px;display:inline-block;align-self:flex-start;background:#ffc72c;color:#0b1f5c;font-weight:900;font-size:34px;padding:14px 30px;border-radius:50px;letter-spacing:1px}
h1{margin-top:24px;font-size:76px;line-height:1.02;font-weight:900}
h1 em{font-style:normal;color:#ffc72c}
.sub{margin-top:22px;font-size:36px;line-height:1.3;color:#dfe7ff}
.grid{margin-top:40px;display:flex;gap:30px}
.price{flex:1;background:#fff;color:#0b1f5c;border-radius:28px;padding:30px 30px 26px;box-shadow:0 14px 40px rgba(0,0,0,.3)}
.price .l{font-size:28px;font-weight:900;text-transform:uppercase;color:#1f4fd1}
.price .v{font-size:120px;font-weight:900;line-height:1}
.price .v small{font-size:32px;font-weight:900}
.price .o{font-size:28px;color:#6b7aa6;margin-top:6px}
.price .o s{color:#c0392b}
.list{margin-top:30px;background:#fff;color:#0b1f5c;border-radius:28px;padding:20px 40px;box-shadow:0 14px 40px rgba(0,0,0,.3)}
.row{display:flex;justify-content:space-between;font-size:36px;font-weight:700;padding:12px 0;border-bottom:2px dashed #cdd6f2}
.row:last-child{border-bottom:none}
.row b{color:#1f4fd1;font-weight:900}
.foot{margin-top:auto;padding-top:24px;display:flex;justify-content:space-between;align-items:flex-end}
.contact{background:#25d366;color:#fff;font-weight:900;font-size:44px;padding:18px 34px;border-radius:22px}
.contact span{display:block;font-size:22px;font-weight:700;opacity:.9;letter-spacing:1px}
.addr{text-align:right;font-size:26px;line-height:1.35;color:#dfe7ff}
.addr b{color:#fff;font-size:30px}
.tip{margin-top:30px;background:#fff;color:#0b1f5c;border-radius:28px;padding:36px 44px;font-size:40px;line-height:1.35;font-weight:700;box-shadow:0 14px 40px rgba(0,0,0,.3);border-left:16px solid #ffc72c}
.tip b{color:#1f4fd1}
`;

const head = `<div class="bubble" style="width:260px;height:260px;right:-60px;top:330px"></div>
<div class="bubble" style="width:120px;height:120px;right:150px;top:600px"></div>
<div class="bubble" style="width:70px;height:70px;left:40px;bottom:230px"></div>
<div class="top"><div class="logo"><img src="${logo}"></div>
<div class="brand"><div class="n">JOKER</div><div class="s">LAVERIE &amp; SERVICE</div></div></div>`;

const foot = `<div class="foot"><div class="contact"><span>WHATSAPP / APPEL</span>79 62 10 85</div>
<div class="addr"><b>Agoè-Cacaveli</b><br>2ème von après le siège BÂTIR</div></div>`;

const cards = {
  'prix-speciaux-600-800': `
<div class="kicker">PRIX SPÉCIAUX</div>
<h1>Le Joker casse <em>les prix&nbsp;!</em></h1>
<div class="grid">
 <div class="price"><div class="l">Lavage au kilo</div><div class="v">600<small> FCFA/kg</small></div><div class="o">au lieu de <s>700</s></div></div>
 <div class="price"><div class="l">Lavage + repassage</div><div class="v">800<small> FCFA/kg</small></div><div class="o">au lieu de <s>1 000</s></div></div>
</div>
<div class="sub">Adoucissant parfumé <b style="color:#ffc72c">offert</b> dans tous les services</div>`,

  'livraison-domicile': `
<div class="kicker">RAMASSAGE &amp; LIVRAISON</div>
<h1>Restez chez vous,<br><em>le Joker se déplace !</em></h1>
<div class="sub">On récupère votre linge et on vous le rapporte propre, à domicile dans le quartier.</div>
<div class="list"><div class="row"><span>Ramassage &amp; livraison</span><b>dès 1 000 FCFA</b></div><div class="row"><span>Délai normal</span><b>24h à 48h</b></div></div>`,

  'repassage-unite': `
<div class="kicker">REPASSAGE À L'UNITÉ</div>
<h1>Impeccable, <em>pli parfait</em>.</h1>
<div class="list">
 <div class="row"><span>Chemise</span><b>300 FCFA</b></div>
 <div class="row"><span>Pantalon</span><b>300 FCFA</b></div>
 <div class="row"><span>T-shirt</span><b>200 FCFA</b></div>
 <div class="row"><span>Robe simple</span><b>400 FCFA</b></div>
 <div class="row"><span>Tenue complète</span><b>500 FCFA</b></div>
</div>`,

  'linge-de-maison': `
<div class="kicker">LINGE DE MAISON</div>
<h1>Draps &amp; couettes <em>frais</em></h1>
<div class="list">
 <div class="row"><span>Drap simple</span><b>700 FCFA</b></div>
 <div class="row"><span>Drap double</span><b>1 000 FCFA</b></div>
 <div class="row"><span>Couette 1 place</span><b>2 500 FCFA</b></div>
 <div class="row"><span>Couette 2 places</span><b>4 000 FCFA</b></div>
 <div class="row"><span>Rideaux</span><b>sur devis</b></div>
</div>`,

  'service-express': `
<div class="kicker">SERVICE EXPRESS</div>
<h1>Pressé ?<br><em>Le Joker accélère !</em></h1>
<div class="sub">Linge prêt le jour même, selon disponibilité.</div>
<div class="list"><div class="row"><span>Option express</span><b>+200 FCFA/kg</b></div><div class="row"><span>Minimum</span><b>1 000 FCFA</b></div></div>`,

  'astuce-taches': `
<div class="kicker">L'ASTUCE DU JOKER</div>
<h1>Une tache ?<br><em>Pas de panique !</em></h1>
<div class="tip">Ne repassez <b>jamais</b> un vêtement taché : la chaleur fixe la tache. Apportez-le-nous, notre <b>détachage spécial</b> s'en occupe (sueur, graisse, encre, rouille…).</div>`,

  'tenues-fete': `
<div class="kicker">TENUES DE FÊTE</div>
<h1>Brillez sans <em>souci</em> !</h1>
<div class="list">
 <div class="row"><span>Robe de soirée (lavage + rep.)</span><b>3 000 FCFA</b></div>
 <div class="row"><span>Robe en dentelle (lavage + rep.)</span><b>2 500 FCFA</b></div>
 <div class="row"><span>Costume complet</span><b>2 000 à 3 000</b></div>
 <div class="row"><span>Veste / Blazer</span><b>1 000 à 1 500</b></div>
</div>`,
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(dir, 'out'), { recursive: true });
  for (const [name, body] of Object.entries(cards)) {
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="card">${head}${body}${foot}</div></body></html>`);
    await page.screenshot({ path: path.join(dir, 'out', name + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await browser.close();
  console.log('ok');
})();
