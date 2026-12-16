// 4 posters 1080x1350 inspired by laundry ads (blue backgrounds, centred hero object), JOKER identity.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname, S = path.join(D, '..');
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const logo = b64('/home/user/joker-laverie-images/logo-joker.jpg', 'image/jpeg');
const qr = b64(path.join(D, 'qr', 'qr2.png'), 'image/png');
const anton = b64(path.join(S, 'fonts', 'anton.woff2'), 'font/woff2');
const mont = b64(path.join(S, 'fonts', 'montserrat.woff2'), 'font/woff2');
const machines = b64(path.join(S, 'ext', 'machines-cut.png'), 'image/png');
const couleurs = b64(path.join(S, 'ext', 'machine-couleurs.jpg'), 'image/jpeg');
const avap = b64(path.join(S, 'ext', 'avant-apres.jpg'), 'image/jpeg');
const equipe = b64(path.join(S, 'pro', 'out', '15-equipe-range-vetements.jpg'), 'image/jpeg');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });

const base = `@font-face{font-family:Anton;src:url(${anton}) format('woff2')}
@font-face{font-family:Mont;src:url(${mont}) format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:Mont,sans-serif;color:#fff}
.brand{position:absolute;left:50px;top:44px;display:flex;align-items:center;gap:14px;z-index:9}
.brand img{width:76px;height:76px;border-radius:50%;background:#fff;padding:3px}
.brand b{font-weight:800;font-size:25px;line-height:1.1}.brand span{display:block;font-size:15px;color:#ffc72c;font-weight:800;letter-spacing:2px}
.foot{position:absolute;left:0;right:0;bottom:0;height:92px;background:rgba(5,16,60,.85);display:flex;align-items:center;justify-content:center;gap:40px;font-weight:700;font-size:21px;z-index:9;color:#fff}
.foot i{display:inline-flex;width:30px;height:30px;border-radius:8px;background:#fff;color:#1a3ebd;font-style:normal;font-weight:900;align-items:center;justify-content:center;margin-right:10px;font-size:16px}
.pill{display:inline-block;background:#fff;color:#1a3ebd;border-radius:16px;padding:8px 26px}
.ring{position:absolute;border-radius:50%;border:9px solid #ffc72c}`;
const foot = `<div class="foot"><span><i>f</i>JOKER Laverie et Service</span><span><i>◎</i>@joker_laverie_lome</span><span><i>✆</i>79 62 10 85</span></div>`;
const brand = `<div class="brand"><img src="${logo}"><div><b>JOKER</b><span>LAVERIE &amp; SERVICE</span></div></div>`;

const posters = {
  'affiche-machines': `<style>body{background:radial-gradient(circle at 50% 62%,#3b6dff 0%,#1a3ebd 45%,#0b1f5c 100%)}
.h{position:absolute;left:0;right:0;top:170px;text-align:center;font-weight:800;font-size:54px;line-height:1.25}
.h .pill{font-size:62px;margin-top:12px}
.m{position:absolute;left:150px;top:420px;width:780px;filter:drop-shadow(0 40px 50px rgba(0,0,0,.45))}
.glow{position:absolute;left:190px;top:470px;width:700px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(255,199,44,.45),rgba(255,199,44,0) 65%)}
.chips{position:absolute;left:0;right:0;top:1150px;display:flex;justify-content:center;gap:16px}
.chips div{background:#ffc72c;color:#0b1f5c;font-weight:800;font-size:26px;padding:12px 22px;border-radius:40px}</style>
${brand}<div class="h">Fatigué de la lessive ?<br><span class="pill">Le Joker s'en occupe !</span></div>
<div class="glow"></div><img class="m" src="${machines}">
<div class="chips"><div>Lavage 600 F/kg</div><div>+ Repassage 800 F/kg</div><div>Adoucissant offert</div></div>${foot}`,

  'affiche-gagnez-du-temps': `<style>body{background:linear-gradient(180deg,#0b1f5c 0%,#1a3ebd 70%,#2f5ae0 100%)}
.h{position:absolute;left:0;right:0;top:150px;text-align:center;font-family:Anton;line-height:.95}
.h .a{font-size:150px}.h .w{font-family:Mont;font-weight:900;font-style:italic;font-size:44px;color:#ffc72c;margin:-6px 0 -2px}.h .b{font-size:120px}
.f{position:absolute;left:150px;top:600px;width:780px;height:500px;border-radius:40px;overflow:hidden;border:8px solid #fff;box-shadow:0 40px 80px rgba(0,0,0,.45)}
.f img{width:100%;height:100%;object-fit:cover;object-position:center 45%}
.s{position:absolute;left:0;right:0;top:1140px;text-align:center;font-weight:800;font-size:34px;letter-spacing:1px}
.s b{color:#ffc72c}</style>
${brand}<div class="ring" style="width:70px;height:70px;right:60px;top:40px"></div>
<div class="h"><div class="a">GAGNEZ DU TEMPS</div><div class="w">avec le</div><div class="b">JOKER</div></div>
<div class="f"><img src="${couleurs}"></div>
<div class="s">Ramassage <b>·</b> Lavage <b>·</b> Repassage <b>·</b> Livraison</div>${foot}`,

  'affiche-avant-apres': `<style>body{background:linear-gradient(160deg,#0b1f5c,#1a3ebd 60%,#2f5ae0)}
.h{position:absolute;left:0;right:0;top:150px;text-align:center}
.h .a{font-weight:800;font-size:46px}.h .b{font-family:Anton;font-size:120px;line-height:1;margin-top:6px}.h .b em{font-style:normal;color:#ffc72c}
.f{position:absolute;left:190px;top:410px;width:700px;height:700px;border-radius:40px;overflow:hidden;border:8px solid #fff;box-shadow:0 40px 80px rgba(0,0,0,.45)}
.f img{width:100%;height:100%;object-fit:cover}
.lab{position:absolute;top:430px;font-family:Anton;font-size:48px;padding:6px 26px;border-radius:16px}
.l1{left:210px;background:#0e1733}.l2{right:210px;background:#ffc72c;color:#0b1f5c}
.c{position:absolute;left:0;right:0;top:1150px;text-align:center;font-weight:800;font-size:30px}
.c b{color:#ffc72c}</style>
${brand}<div class="h"><div class="a">De la montagne de linge…</div><div class="b">…à la pile <em>parfaite !</em></div></div>
<div class="f"><img src="${avap}"></div><div class="lab l1">AVANT</div><div class="lab l2">APRÈS JOKER</div>
<div class="c">Lavage + repassage <b>800 F/kg</b> · Adoucissant offert</div>${foot}`,

  'affiche-corvees': `<style>body{background:#f2f5fb;color:#0b1f5c}
.bg{position:absolute;inset:0}.bg img{width:100%;height:100%;object-fit:cover;object-position:center 30%}
.fade{position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(180deg,rgba(255,255,255,.97) 40%,rgba(255,255,255,0))}
.h{position:absolute;left:60px;top:170px;font-family:Anton;font-size:116px;line-height:1;color:#0b1f5c}
.h em{font-style:normal;color:#1a3ebd}
.p{position:absolute;left:60px;top:430px;font-weight:700;font-size:30px;color:#0e1733}
.cta{position:absolute;left:60px;bottom:200px;background:#0b1f5c;color:#fff;font-weight:800;font-size:34px;padding:18px 34px;border-radius:50px;box-shadow:0 15px 30px rgba(0,0,0,.3)}
.cta b{color:#ffc72c}
.url{position:absolute;left:60px;bottom:140px;font-weight:800;font-size:28px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6)}
.qr{position:absolute;right:50px;bottom:130px;width:180px;height:180px;background:#fff;border-radius:20px;padding:10px;box-shadow:0 15px 30px rgba(0,0,0,.3)}.qr img{width:100%}
.brand b{color:#0b1f5c}.brand span{color:#f5a400}</style>
<div class="bg"><img src="${equipe}"></div><div class="fade"></div>${brand}
<div class="h">Vos corvées ?<br><em>Notre passion.</em></div>
<div class="p">Lavage, repassage, pliage : on s'occupe de tout.</div>
<div class="cta">📱 DEMANDEZ UN <b>RAMASSAGE</b></div>
<div class="url">joker-laverie.vercel.app/c</div>
<div class="qr"><img src="${qr}"></div>${foot}`,
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const [name, body] of Object.entries(posters)) {
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close(); console.log('ok');
})();
