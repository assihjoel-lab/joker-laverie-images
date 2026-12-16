// Renders 1080x1920 slides for each reel into out_reels/<reel>/NN.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const REPO = '/home/user/joker-laverie-images';
const img = p => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(REPO, p)).toString('base64');
const logo = img('logo-joker.jpg');

const css = `*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:'Liberation Sans','DejaVu Sans',Arial,sans-serif;background:#0b1f5c;color:#fff}
.bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(40px) brightness(.45)}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:120px 70px 0}
.kick{background:#ffc72c;color:#0b1f5c;font-weight:900;font-size:44px;padding:16px 36px;border-radius:60px;letter-spacing:1px}
h1{margin-top:34px;font-size:86px;line-height:1.05;font-weight:900;text-align:center;text-shadow:0 6px 24px rgba(0,0,0,.5)}
h1 em{font-style:normal;color:#ffc72c}
.ph{margin-top:50px;width:940px;border-radius:40px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55);border:8px solid #fff}
.ph img{display:block;width:100%}
.sq{margin-top:60px;width:940px;height:940px}
.foot{position:absolute;left:0;right:0;bottom:110px;display:flex;justify-content:center;gap:24px;align-items:center}
.foot img{width:120px;height:120px;border-radius:50%;background:#fff;padding:4px}
.foot div{font-size:40px;font-weight:900}
.foot span{display:block;font-size:28px;color:#ffc72c;letter-spacing:3px}
.end{position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,#2a5bea,#0b1f5c 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center}
.end .lg{width:560px;height:560px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.end .lg img{width:100%;height:100%;border-radius:50%}
.end .t{font-size:70px;font-weight:900;line-height:1.1}
.end .t em{font-style:normal;color:#ffc72c}
.wa{background:#25d366;font-size:72px;font-weight:900;padding:24px 50px;border-radius:30px}
.wa span{display:block;font-size:30px;letter-spacing:2px}
.ad{font-size:38px;color:#dfe7ff;line-height:1.35}`;

const foot = `<div class="foot"><img src="${logo}"><div>JOKER<span>LAVERIE &amp; SERVICE</span></div></div>`;
const slide = (p, kick, title, square) => `<div class="bg" style="background-image:url('${img(p)}')"></div>
<div class="wrap"><div class="kick">${kick}</div><h1>${title}</h1><div class="ph ${square ? 'sq' : ''}"><img src="${img(p)}"></div></div>${foot}`;
const end = (t) => `<div class="end"><div class="lg"><img src="${logo}"></div><div class="t">${t}</div>
<div class="wa"><span>WHATSAPP / APPEL</span>79 62 10 85</div><div class="ad"><b>Agoè-Cacaveli</b><br>2ème von après le siège BÂTIR</div></div>`;

const reels = {
  'bienvenue-chez-le-joker': [
    slide('photos/08-boutique-exterieur-nuit.jpg', 'BIENVENUE', 'Le Joker vous <em>ouvre ses portes</em>'),
    slide('photos/05-accueil-comptoir.jpg', "L'ACCUEIL", 'Un accueil <em>chaleureux</em>'),
    slide('photos/22-portants-vetements-colores.jpg', 'LE RÉSULTAT', 'Linge propre, <em>soin assuré</em>'),
    slide('photos/12-equipe-accueil-comptoir.jpg', "L'ÉQUIPE", 'Vos vêtements, <em>notre priorité</em>'),
    end('Plus qu\'une laverie,<br><em>un service complet !</em>'),
  ],
  'prix-speciaux': [
    slide('photos/03-linge-dans-la-machine.jpg', 'VOTRE LINGE', 'Trop de linge <em>sale</em> ?'),
    slide('visuels/prix-speciaux-600-800.jpg', 'PRIX SPÉCIAUX', 'Le Joker <em>casse les prix</em>', true),
    slide('photos/06-interieur-portants.jpg', 'ET EN PLUS', 'Adoucissant parfumé <em>offert</em>'),
    end('600 FCFA/kg lavage<br><em>800 FCFA/kg avec repassage</em>'),
  ],
  'repassage-impeccable': [
    slide('photos/21-centrale-vapeur-repassage.jpg', 'REPASSAGE', 'Le pli <em>parfait</em>'),
    slide('photos/23-amidon-repassage.jpg', 'LA FINITION', 'Un tombé <em>impeccable</em>'),
    slide('visuels/repassage-unite.jpg', 'À L\'UNITÉ', 'Dès <em>200 FCFA</em> la pièce', true),
    end('Repassage soigné,<br><em>finition professionnelle</em>'),
  ],
  'livraison-a-domicile': [
    slide('photos/14-portant-exterieur-jour.jpg', 'PAS LE TEMPS ?', 'Restez <em>chez vous</em>'),
    slide('visuels/livraison-domicile.jpg', 'RAMASSAGE & LIVRAISON', 'Le Joker <em>se déplace</em>', true),
    slide('photos/15-equipe-range-vetements.jpg', 'ON S\'OCCUPE DE TOUT', 'Rendu <em>propre et plié</em>'),
    end('Livraison à domicile<br><em>dès 1 000 FCFA</em>'),
  ],
  'astuce-taches': [
    slide('photos/07-produit-detachant-oxy.jpg', 'UNE TACHE ?', '<em>Pas de panique</em> !'),
    slide('visuels/astuce-taches.jpg', "L'ASTUCE DU JOKER", 'Ne repassez <em>jamais</em> une tache', true),
    slide('photos/04-blouson-cuir-moto-propre.jpg', 'MÊME LES PIÈCES DÉLICATES', 'On en prend <em>soin</em>'),
    end('Détachage spécial :<br><em>sueur, graisse, encre…</em>'),
  ],
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const [name, slides] of Object.entries(reels)) {
    const out = path.join(dir, 'out_reels', name);
    fs.mkdirSync(out, { recursive: true });
    for (let i = 0; i < slides.length; i++) {
      await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${slides[i]}</body></html>`);
      await page.screenshot({ path: path.join(out, String(i).padStart(2, '0') + '.png') });
    }
  }
  await browser.close();
  console.log('ok');
})();
