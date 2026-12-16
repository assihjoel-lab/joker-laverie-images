// Posters 1080x1350 (4:5) inspired by a "creative business" template, in the JOKER identity.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname, S = path.join(D, '..');
const R = '/home/user/joker-laverie-images/';
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const jpg = p => b64(R + p, 'image/jpeg');
const pro = p => b64(path.join(S, 'pro', 'out', p), 'image/jpeg');
const cut = p => b64(path.join(S, 'cut2', p), 'image/png');
const MACHINE = `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6f7"/></linearGradient><radialGradient id="w" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1a3ebd"/></radialGradient></defs><rect x="8" y="8" width="184" height="224" rx="22" fill="url(#g)" stroke="#0b1f5c" stroke-width="6"/><rect x="8" y="8" width="184" height="46" rx="22" fill="#0b1f5c"/><rect x="8" y="34" width="184" height="20" fill="#0b1f5c"/><circle cx="160" cy="31" r="12" fill="#ffc72c"/><rect x="26" y="24" width="60" height="14" rx="7" fill="#2f5ae0"/><circle cx="100" cy="142" r="68" fill="#c9d3ee" stroke="#0b1f5c" stroke-width="6"/><circle cx="100" cy="142" r="52" fill="url(#w)"/><path d="M50 150 Q70 135 90 150 T130 150 T152 148 L150 175 Q100 205 52 172Z" fill="#ffffff" opacity=".35"/><circle cx="82" cy="122" r="7" fill="#fff" opacity=".8"/><circle cx="112" cy="112" r="4" fill="#fff" opacity=".8"/><circle cx="122" cy="132" r="5" fill="#fff" opacity=".6"/></svg>`;
const logo = jpg('logo-joker.jpg');
const qr = b64(path.join(D, 'qr', 'qr2.png'), 'image/png');
const anton = b64(path.join(S, 'fonts', 'anton.woff2'), 'font/woff2');
const mont = b64(path.join(S, 'fonts', 'montserrat.woff2'), 'font/woff2');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });

const posters = [
  { name: 'affiche-services', small: 'Votre linge,', big: 'IMPECCABLE', subL: 'LAVERIE', subR: 'PRESSING', cut: '17-cliente-portant-vetements.png', machine: true,
    cardK: 'CE QUE NOUS FAISONS', cardT: 'NOS SERVICES',
    items: [['Lavage au kilo', '600 F/kg'], ['Lavage + repassage', '800 F/kg'], ['Repassage', 'dès 200 F'], ['Livraison', 'dès 1 000 F']],
    cY: 'Prix spéciaux', cW: 'Adoucissant<br>offert !' },
  { name: 'affiche-appli', small: 'Votre laverie', big: 'DANS LA', subL: '', subR: 'POCHE', phone: 'v2-monlinge',
    cardK: 'AVEC L\'APPLI JOKER', cardT: 'VOUS POUVEZ',
    items: [['Suivre votre linge', 'en direct'], ['Demander un ramassage', 'à domicile'], ['Payer par', 'Flooz · T-Money'], ['Cumuler des points', '& cadeaux']],
    cY: 'Nouveau !', cW: 'Scannez<br>le QR code', qr: true },
  { name: 'affiche-livraison', small: 'Pas le temps ?', big: 'ON VIENT', subL: 'CHEZ', subR: 'VOUS !', photo: '09-boutique-entree-jour-equipe.jpg', machine: true,
    cardK: 'SIMPLE ET RAPIDE', cardT: 'COMMENT ÇA MARCHE',
    items: [['On ramasse', 'votre linge'], ['On lave & repasse', 'avec soin'], ['On plie', 'proprement'], ['On livre', 'dès 1 000 F']],
    cY: 'Délai normal', cW: '24 h<br>à 48 h' },
  { name: 'affiche-fetes', small: 'Pour les fêtes,', big: 'BRILLEZ', subL: 'TENUES', subR: 'DE FÊTE', cut: '10-cliente-presente-vetement.png',
    cardK: 'LAVAGE + REPASSAGE', cardT: 'NOS TARIFS',
    items: [['Robe de soirée', '3 000 F'], ['Robe en dentelle', '2 500 F'], ['Costume complet', '2 000 – 3 000 F'], ['Veste / blazer', '1 000 – 1 500 F']],
    cY: 'Service express', cW: '+200 F/kg<br>le jour même*', note: '* selon disponibilité' },
  { name: 'affiche-horaires', small: 'Le Joker', big: 'VOUS', subL: '', subR: 'ACCUEILLE', photo: '12-equipe-accueil-comptoir.jpg', machine: true,
    cardK: 'AGOÈ-CACAVELI', cardT: 'NOS HORAIRES',
    items: [['Lundi – Vendredi', '9 h – 19 h'], ['Samedi', '8 h – 13 h'], ['Dimanche', 'Fermé'], ['Appli JOKER', '7 j / 7']],
    cY: 'Suivez votre linge', cW: 'sur<br>l\'appli !' },
  { name: 'affiche-parrainage', small: 'Partagez le Joker,', big: 'PARRAINEZ', subL: 'VOS', subR: 'PROCHES', phone: 'v6-parrainage', shift: -190,
    cardK: 'AVEC VOTRE CODE CLIENT', cardT: 'COMMENT ÇA MARCHE',
    items: [['Partagez votre code', 'depuis l\'appli'], ['Vos proches ont', '−10 %'], ['Sur leur', '1er dépôt'], ['Et vous gagnez', '+20 points']],
    cY: 'Tout le monde', cW: 'y gagne !', qr: true },
  { name: 'affiche-friperie', small: 'Nouveau chez le Joker,', big: 'FRIPERIE', subL: 'SECONDE', subR: 'MAIN', photo: '22-portants-vetements-colores.jpg',
    cardK: 'DES VÊTEMENTS', cardT: 'BIEN CHOISIS',
    items: [['Seconde main', 'de qualité'], ['Lavés', 'chez nous'], ['Repassés', 'avec soin'], ['À découvrir', 'sur l\'appli']],
    cY: 'Un coup de cœur ?', cW: 'Cliquez<br>« Je le veux »', qr: true },
];

const css = `@font-face{font-family:Anton;src:url(${anton}) format('woff2')}
@font-face{font-family:Mont;src:url(${mont}) format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:Mont,sans-serif;color:#fff;
 background:radial-gradient(circle at 18% 58%,rgba(255,199,44,.55) 0%,rgba(255,199,44,0) 38%),linear-gradient(160deg,#0b1f5c 0%,#1a3ebd 55%,#2f5ae0 100%)}
.ring{position:absolute;border-radius:50%;border:10px solid #ffc72c}
.ring.w{border-color:#fff}.ring.s{border-width:7px}
.top{position:absolute;left:56px;top:46px;display:flex;align-items:center;gap:14px}
.top img{width:74px;height:74px;border-radius:50%;background:#fff;padding:3px}
.top b{font-weight:800;font-size:24px;line-height:1.1}.top span{display:block;font-size:15px;color:#ffc72c;font-weight:800;letter-spacing:2px}
.follow{position:absolute;right:56px;top:52px;text-align:center;font-weight:800;font-size:15px;letter-spacing:1px}
.follow div{display:flex;gap:10px;margin-top:8px;justify-content:center}
.follow i{width:34px;height:34px;border-radius:50%;background:#fff;color:#1a3ebd;font-style:normal;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center}
.head{position:absolute;left:0;right:0;top:150px;text-align:center;font-family:Anton;line-height:.9;text-transform:uppercase}
.head .s{font-size:64px;color:#fff;text-transform:none;letter-spacing:1px}
.head .b{font-size:176px;letter-spacing:2px;text-shadow:0 10px 30px rgba(0,0,0,.25)}
.head .sub{display:flex;justify-content:space-between;width:820px;margin:6px auto 0;font-size:66px;color:#ffc72c}
.arch{position:absolute;left:70px;top:560px;width:540px;height:640px;border-radius:270px 270px 40px 40px;overflow:hidden;border:10px solid #fff;box-shadow:0 30px 80px rgba(0,0,0,.4)}
.arch img{width:100%;height:100%;object-fit:cover}
.person{position:absolute;left:40px;bottom:170px;height:700px;z-index:2;filter:drop-shadow(0 0 5px rgba(255,255,255,.95)) drop-shadow(0 25px 35px rgba(0,0,0,.45))}
.glow{position:absolute;left:40px;top:540px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(255,199,44,.75) 0%,rgba(255,199,44,0) 65%)}
.machine{position:absolute;right:46px;top:128px;width:118px;transform:rotate(8deg);filter:drop-shadow(0 12px 20px rgba(0,0,0,.35))}
.bottom{z-index:3}.cta,.qr{z-index:4}.card{z-index:5}.call{z-index:5}
.phone{position:absolute;left:150px;top:540px;width:380px;height:760px;border-radius:50px;background:#0e1733;padding:14px;box-shadow:0 30px 80px rgba(0,0,0,.45);transform:rotate(-6deg)}
.phone div{width:100%;height:100%;border-radius:38px;overflow:hidden;background:#f2f5fb}.phone img{width:100%}
.card{position:absolute;right:46px;top:600px;width:440px;background:#fff;color:#0b1f5c;border-radius:26px;padding:26px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.card .k{font-weight:800;font-size:18px;color:#f5a400;letter-spacing:1px}
.card .t{font-family:Anton;font-size:44px;line-height:1;margin:4px 0 14px;color:#0b1f5c}
.it{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:9px 0;border-bottom:2px dashed #d5ddf3;font-weight:800;font-size:21px}
.it:last-child{border-bottom:none}.it em{font-style:normal;color:#1a3ebd;white-space:nowrap;font-size:20px}
.it .n{color:#f5a400;margin-right:8px}
.call{position:absolute;right:70px;top:935px;text-align:right;font-family:Anton;line-height:1}
.call .y{font-size:36px;color:#ffc72c}.call .w{font-size:56px;color:#fff;text-shadow:0 6px 20px rgba(0,0,0,.3)}
.bottom{position:absolute;left:-80px;right:-80px;top:1135px;height:400px;background:#fff;border-radius:50% 50% 0 0/120px 120px 0 0}
.cta{position:absolute;left:0;right:0;top:1165px;text-align:center}
.pill{display:inline-flex;align-items:center;gap:16px;background:#0b1f5c;color:#fff;font-weight:800;font-size:28px;padding:12px 34px 12px 12px;border-radius:60px}
.pill b{width:46px;height:46px;border-radius:50%;background:#ffc72c;color:#0b1f5c;display:flex;align-items:center;justify-content:center;font-size:28px}
.tel{font-weight:800;font-size:52px;color:#0b1f5c;margin-top:8px;letter-spacing:1px}
.url{font-weight:800;font-size:20px;color:#1a3ebd;letter-spacing:2px}
.qr{position:absolute;right:60px;top:1150px;width:150px;height:150px;background:#fff;border:5px solid #1a3ebd;border-radius:18px;padding:6px}
.qr img{width:100%;height:100%}
.note{position:absolute;right:70px;top:1095px;font-size:15px;color:#dbe4ff;font-weight:600}`;

const rings = `<div class="ring" style="width:110px;height:110px;left:120px;top:190px"></div>
<div class="ring w s" style="width:46px;height:46px;left:250px;top:320px"></div>
<div class="ring w s" style="width:60px;height:60px;right:110px;top:430px"></div>
<div class="ring" style="width:120px;height:120px;right:40px;top:500px;border-color:#0b1f5c"></div>
<div class="ring w" style="width:70px;height:70px;left:30px;top:900px"></div>
<div class="ring s" style="width:50px;height:50px;right:300px;top:1060px"></div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const x of posters) {
    const visual = x.phone
      ? `<div class="phone"><div><img style="margin-top:${x.shift||0}px" src="${b64(path.join(D, 'shots_v', x.phone + '.png'), 'image/png')}"></div></div>`
      : x.cut ? `<div class="glow"></div><img class="person" src="${cut(x.cut)}">` : `<div class="arch"><img src="${pro(x.photo)}"></div>`;
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
${rings}
<div class="top"><img src="${logo}"><div><b>JOKER</b><span>LAVERIE &amp; SERVICE</span></div></div>
<div class="follow">SUIVEZ-NOUS<div><i>f</i><i>◎</i><i>✆</i></div></div>
<div class="head"><div class="s">${x.small}</div><div class="b" style="font-size:${x.big.length>8?146:176}px">${x.big}</div><div class="sub"><span>${x.subL}</span><span>${x.subR}</span></div></div>
${visual}
${x.machine ? `<div class="machine">${MACHINE}</div>` : ''}
<div class="card"><div class="k">${x.cardK}</div><div class="t">${x.cardT}</div>
${x.items.map((it, i) => `<div class="it"><span><span class="n">0${i + 1}</span>${it[0]}</span><em>${it[1]}</em></div>`).join('')}</div>
<div class="call"><div class="y">${x.cY}</div><div class="w">${x.cW}</div></div>
${x.note ? `<div class="note">${x.note}</div>` : ''}
<div class="bottom"></div>
<div class="cta"><span class="pill"><b>→</b>ÉCRIVEZ-NOUS SUR WHATSAPP</span><div class="tel">79 62 10 85</div><div class="url">JOKER-LAVERIE.VERCEL.APP/C · AGOÈ-CACAVELI</div></div>
${x.qr ? `<div class="qr"><img src="${qr}"></div>` : ''}
</body></html>`;
    await p.setContent(html); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, x.name + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close(); console.log('ok', posters.length);
})();
