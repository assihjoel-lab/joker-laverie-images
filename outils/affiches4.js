// 3 posters 1080x1350 that follow the layouts of the user's reference ads, with JOKER content only.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname, S = path.join(D, '..');
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const logo = b64('/home/user/joker-laverie-images/logo-joker.jpg', 'image/jpeg');
const qr = b64(path.join(D, 'qr', 'qr2.png'), 'image/png');
const anton = b64(path.join(S, 'fonts', 'anton.woff2'), 'font/woff2');
const mont = b64(path.join(S, 'fonts', 'montserrat.woff2'), 'font/woff2');
const cliente = b64(path.join(S, 'cut2', '17-cliente-portant-vetements.png'), 'image/png');
const repasse = b64(path.join(S, 'pro', 'out', '10-cliente-presente-vetement.jpg'), 'image/jpeg');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });

// Alarm clock on stacked towels (vector)
const towel = (y, c1, c2, w) => `<g transform="translate(${(600 - w) / 2},${y})">
<rect x="6" y="14" width="${w}" height="104" rx="50" fill="rgba(0,0,0,.25)" filter="url(#bl)"/>
<rect width="${w}" height="110" rx="52" fill="url(#${c1})"/>
<rect width="${w}" height="110" rx="52" fill="url(#tex)" opacity=".35"/>
<rect x="24" y="10" width="${w - 150}" height="16" rx="8" fill="rgba(255,255,255,.45)" filter="url(#bl2)"/>
<rect x="24" y="88" width="${w - 120}" height="8" rx="4" fill="rgba(0,0,0,.12)"/>
<circle cx="${w - 56}" cy="55" r="54" fill="${c2}"/>
<circle cx="${w - 56}" cy="55" r="54" fill="url(#tex)" opacity=".35"/>
<path d="M${w - 56} 55 m-38 0 a38 38 0 1 0 76 0 a26 26 0 1 0 -52 0 a14 14 0 1 0 28 0" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5"/>
<circle cx="${w - 72}" cy="34" r="16" fill="rgba(255,255,255,.35)" filter="url(#bl2)"/></g>`;
const CLOCK = `<svg viewBox="0 0 600 720" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0ff"/><stop offset="1" stop-color="#3f63d8"/></linearGradient>
<linearGradient id="tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f5a400"/></linearGradient>
<linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9f5"/></linearGradient>
<radialGradient id="ck" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7cc0ff"/><stop offset=".55" stop-color="#2f6ef0"/><stop offset="1" stop-color="#14309a"/></radialGradient>
<radialGradient id="face" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4ebfb"/></radialGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.75)"/><stop offset=".5" stop-color="rgba(255,255,255,0)"/></linearGradient>
<pattern id="tex" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff"/><circle cx="6" cy="6" r="1.2" fill="#000" opacity=".5"/></pattern>
<filter id="bl"><feGaussianBlur stdDeviation="8"/></filter><filter id="bl2"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="sh"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity=".35"/></filter></defs>
<ellipse cx="300" cy="700" rx="250" ry="18" fill="rgba(0,0,0,.35)"/>
${towel(570, 'tb', '#2f55cc', 500)}${towel(455, 'tp', '#e39500', 470)}${towel(340, 'tw', '#b9c7ee', 500)}
<g transform="translate(300,205)"><line x1="-70" y1="110" x2="-95" y2="140" stroke="#1a3ebd" stroke-width="14" stroke-linecap="round"/><line x1="70" y1="110" x2="95" y2="140" stroke="#1a3ebd" stroke-width="14" stroke-linecap="round"/>
<circle cx="-95" cy="-112" r="46" fill="url(#ck)"/><circle cx="95" cy="-112" r="46" fill="url(#ck)"/><rect x="-8" y="-175" width="16" height="40" rx="6" fill="#1a3ebd"/><path d="M-60 -168 Q0 -205 60 -168" stroke="#1a3ebd" stroke-width="12" fill="none" stroke-linecap="round"/>
<circle r="140" fill="url(#ck)" filter="url(#sh)"/><circle r="118" fill="#0d2f7d" opacity=".25"/><circle r="112" fill="url(#face)"/>
${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, n = i === 0 ? 12 : i; return `<text x="${Math.sin(a) * 88}" y="${-Math.cos(a) * 88 + 11}" font-family="Mont" font-weight="800" font-size="28" text-anchor="middle" fill="#0b1f5c">${n}</text>`; }).join('')}
<line x1="0" y1="0" x2="-48" y2="-28" stroke="#0b1f5c" stroke-width="10" stroke-linecap="round"/><line x1="0" y1="0" x2="34" y2="-72" stroke="#0b1f5c" stroke-width="7" stroke-linecap="round"/><circle r="10" fill="#f5a400"/><path d="M-100 -40 A112 112 0 0 1 20 -108 L10 -80 A86 86 0 0 0 -78 -30Z" fill="url(#glass)" opacity=".8"/></g></svg>`;

const base = `@font-face{font-family:Anton;src:url(${anton}) format('woff2')}
@font-face{font-family:Mont;src:url(${mont}) format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Mont,sans-serif}
.foot{position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(90deg,#1a3ebd,#2f5ae0);display:flex;align-items:center;justify-content:center;gap:40px;font-weight:700;font-size:21px;color:#fff}
.foot i{display:inline-flex;width:30px;height:30px;border-radius:8px;background:#fff;color:#1a3ebd;font-style:normal;font-weight:900;align-items:center;justify-content:center;margin-right:10px;font-size:16px}`;
const foot = `<div class="foot"><span><i>f</i>JOKER Laverie et Service</span><span><i>◎</i>@joker_laverie_lome</span><span><i>✆</i>79 62 10 85</span></div>`;

const posters = {
  // Layout 1: blue room, centred headline with highlighted pill, person in the middle, "swipe" hint
  'affiche-lessive': `<style>
body{background:#1f5fc9}
.wall{position:absolute;inset:0;background:linear-gradient(180deg,#2a6fe0 0%,#1f5fc9 60%,#1a52ad 100%)}
.niche{position:absolute;left:140px;top:380px;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(150,200,255,.55),rgba(150,200,255,0) 65%)}
.shadow{position:absolute;left:300px;bottom:78px;width:480px;height:40px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(12px)}
.floor{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(180deg,rgba(10,30,90,0),rgba(10,30,90,.55))}
.logo{position:absolute;left:0;right:0;top:46px;text-align:center}.logo img{width:110px;height:110px;border-radius:50%;background:#fff;padding:4px}
.logo div{color:#fff;font-weight:800;font-size:22px;letter-spacing:3px;margin-top:6px}
.h{position:absolute;left:0;right:0;top:225px;text-align:center;color:#fff;font-weight:700;font-size:56px}
.p{position:absolute;left:0;right:0;top:305px;text-align:center}.p span{display:inline-block;background:#fff;color:#1a3ebd;font-weight:800;font-size:60px;padding:6px 30px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25)}
.who{position:absolute;left:50%;bottom:90px;height:880px;transform:translateX(-50%);filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))}
.sw{position:absolute;right:70px;bottom:140px;color:#fff;font-weight:700;font-size:34px;font-style:italic}
.sw:after{content:'';display:block;width:150px;height:3px;background:#fff;margin-top:6px}
.tag{position:absolute;left:60px;bottom:140px;background:#ffc72c;color:#0b1f5c;font-weight:800;font-size:28px;padding:12px 22px;border-radius:40px}</style>
<div class="wall"></div><div class="niche"></div><div class="floor"></div><div class="shadow"></div>
<div class="logo"><img src="${logo}"><div>JOKER LAVERIE &amp; SERVICE</div></div>
<div class="h">Marre de toute cette lessive ?</div><div class="p"><span>Le Joker s'en charge !</span></div>
<img class="who" src="${cliente}">
<div class="tag">600 F/kg · 800 F/kg avec repassage</div><div class="sw">Écrivez-nous →</div>${foot}`,

  // Layout 2: light photo, dark headline top-left, logo box top-right, black pill CTA bottom-left, url
  'affiche-corvees': `<style>
.bg{position:absolute;left:0;right:0;top:360px;bottom:90px}.bg img{width:100%;height:100%;object-fit:cover;object-position:center 12%}
body{background:#fff}
.fade{position:absolute;left:0;right:0;top:330px;height:160px;background:linear-gradient(180deg,#fff 15%,rgba(255,255,255,0))}
.shade{position:absolute;left:0;right:0;bottom:90px;height:360px;background:linear-gradient(0deg,rgba(5,12,40,.75),rgba(5,12,40,0))}
.h{position:absolute;left:60px;top:70px;width:780px;color:#14102a;font-weight:800;font-size:86px;line-height:1.04;letter-spacing:-2.5px}
.h em{font-style:normal;color:#1a3ebd}
.box{position:absolute;right:0;top:0;width:200px;height:210px;background:#0b1f5c;border-radius:0 0 0 30px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:18px;letter-spacing:1px}
.box img{width:110px;height:110px;border-radius:50%;background:#fff;padding:3px;margin-bottom:8px}
.cta{position:absolute;left:50px;bottom:200px;background:#000;color:#fff;font-weight:800;font-size:38px;padding:18px 40px;border-radius:50px;letter-spacing:1px}
.url{position:absolute;left:56px;bottom:130px;color:#fff;font-weight:800;font-size:32px;text-shadow:0 2px 12px rgba(0,0,0,.7)}
.qr{position:absolute;right:50px;bottom:120px;width:170px;height:170px;background:#fff;border-radius:18px;padding:10px}.qr img{width:100%}</style>
<div class="bg"><img src="${repasse}"></div><div class="fade"></div><div class="shade"></div>
<div class="h">Les corvées que vous fuyez, <em>on les adore.</em></div>
<div class="box"><img src="${logo}">JOKER</div>
<div class="cta">DEMANDER UN RAMASSAGE</div><div class="url">joker-laverie.vercel.app/c</div>
<div class="qr"><img src="${qr}"></div>${foot}`,

  // Layout 3: dark blue, logo pill top-left, big condensed headline with script "avec le", clock on towels, socials footer
  'affiche-gagnez-du-temps': `<style>
body{background:radial-gradient(circle at 50% 65%,#1f4fc6 0%,#0d2f7d 55%,#0a2563 100%)}
.lp{position:absolute;left:0;top:44px;display:flex;align-items:center;gap:16px;background:#0a1d52;padding:14px 40px 14px 40px;border-radius:0 60px 60px 0}
.lp img{width:80px;height:80px;border-radius:50%;background:#fff;padding:3px}.lp b{color:#fff;font-weight:800;font-size:28px;line-height:1.1}.lp span{display:block;font-size:16px;color:#ffc72c;letter-spacing:2px}
.h{position:absolute;left:0;right:0;top:220px;text-align:center;color:#fff;font-family:Anton;line-height:.95}
.h .a{font-size:150px}.h .w{display:inline-block;font-family:Mont;font-weight:900;font-style:italic;font-size:44px;color:#0b1f5c;background:#ffc72c;padding:2px 22px;border-radius:30px;margin:14px 0 10px;transform:rotate(-3deg)}
.h .b{font-size:150px}
.obj{position:absolute;left:250px;top:560px;width:580px}
.spot{position:absolute;left:190px;top:640px;width:700px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(120,170,255,.45),rgba(120,170,255,0) 65%)}</style>
<div class="lp"><img src="${logo}"><div><b>JOKER</b><span>LAVERIE &amp; SERVICE</span></div></div>
<div class="h"><div class="a">GAGNEZ DU TEMPS</div><div class="w">avec le</div><div class="b">JOKER</div></div>
<div class="spot"></div><div class="obj">${CLOCK}</div>${foot}`,
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  for (const [name, body] of Object.entries(posters)) {
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close(); console.log('ok');
})();
