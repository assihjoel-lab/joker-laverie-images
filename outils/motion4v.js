// Reel 1080x1920 in the "reference ads" style: lessive -> gagnez du temps -> corvées -> end card.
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
const photo = b64(path.join(S, 'pro', 'out', '10-cliente-presente-vetement.jpg'), 'image/jpeg');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, DUR = 20.5;

const towel = (y, c1, c2, w) => `<g transform="translate(${(600 - w) / 2},${y})">
<rect x="6" y="14" width="${w}" height="104" rx="50" fill="rgba(0,0,0,.25)" filter="url(#bl)"/>
<rect width="${w}" height="110" rx="52" fill="url(#${c1})"/><rect width="${w}" height="110" rx="52" fill="url(#tex)" opacity=".35"/>
<rect x="24" y="10" width="${w - 150}" height="16" rx="8" fill="rgba(255,255,255,.45)" filter="url(#bl2)"/>
<circle cx="${w - 56}" cy="55" r="54" fill="${c2}"/><circle cx="${w - 56}" cy="55" r="54" fill="url(#tex)" opacity=".35"/>
<path d="M${w - 56} 55 m-38 0 a38 38 0 1 0 76 0 a26 26 0 1 0 -52 0 a14 14 0 1 0 28 0" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5"/></g>`;
const DEFS = `<defs><linearGradient id="g_tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0ff"/><stop offset="1" stop-color="#3f63d8"/></linearGradient>
<linearGradient id="g_tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f5a400"/></linearGradient>
<linearGradient id="g_tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9f5"/></linearGradient>
<radialGradient id="g_ck" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7cc0ff"/><stop offset=".55" stop-color="#2f6ef0"/><stop offset="1" stop-color="#14309a"/></radialGradient>
<radialGradient id="face" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4ebfb"/></radialGradient>
<pattern id="tex" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff"/><circle cx="6" cy="6" r="1.2" fill="#000" opacity=".5"/></pattern>
<filter id="bl"><feGaussianBlur stdDeviation="8"/></filter><filter id="bl2"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="sh"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity=".35"/></filter></defs>`;
const nums = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, n = i === 0 ? 12 : i; return `<text x="${Math.sin(a) * 88}" y="${-Math.cos(a) * 88 + 11}" font-family="Mont" font-weight="800" font-size="28" text-anchor="middle" fill="#0b1f5c">${n}</text>`; }).join('');
const TOWELS = `<svg viewBox="0 0 600 720" xmlns="http://www.w3.org/2000/svg">${DEFS}<ellipse cx="300" cy="700" rx="250" ry="18" fill="rgba(0,0,0,.35)"/>${towel(570, 'g_tb', '#2f55cc', 500)}${towel(455, 'g_tp', '#e39500', 470)}${towel(340, 'g_tw', '#b9c7ee', 500)}</svg>`;
const CLOCK = `<svg viewBox="-170 -230 340 400" xmlns="http://www.w3.org/2000/svg">${DEFS}
<line x1="-70" y1="110" x2="-95" y2="140" stroke="#1a3ebd" stroke-width="14" stroke-linecap="round"/><line x1="70" y1="110" x2="95" y2="140" stroke="#1a3ebd" stroke-width="14" stroke-linecap="round"/>
<circle cx="-95" cy="-112" r="46" fill="url(#g_ck)"/><circle cx="95" cy="-112" r="46" fill="url(#g_ck)"/><rect x="-8" y="-175" width="16" height="40" rx="6" fill="#1a3ebd"/><path d="M-60 -168 Q0 -205 60 -168" stroke="#1a3ebd" stroke-width="12" fill="none" stroke-linecap="round"/>
<circle r="140" fill="url(#g_ck)" filter="url(#sh)"/><circle r="112" fill="url(#face)"/>${nums}
<line id="hh" x1="0" y1="0" x2="0" y2="-55" stroke="#0b1f5c" stroke-width="10" stroke-linecap="round"/><line id="mh" x1="0" y1="0" x2="0" y2="-80" stroke="#0b1f5c" stroke-width="7" stroke-linecap="round"/><circle r="10" fill="#f5a400"/></svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(${anton}) format('woff2')}@font-face{font-family:Mont;src:url(${mont}) format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}html{background:#0b1f5c}body{width:1080px;height:1920px;overflow:hidden;font-family:Mont,sans-serif;color:#fff;position:relative}
.sc{position:absolute;inset:0;overflow:hidden}
.abs{position:absolute;left:0;right:0;text-align:center}
.foot{position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(90deg,#1a3ebd,#2f5ae0);display:flex;align-items:center;justify-content:center;gap:36px;font-weight:700;font-size:24px;color:#fff;z-index:50}
.foot i{display:inline-flex;width:34px;height:34px;border-radius:9px;background:#fff;color:#1a3ebd;font-style:normal;font-weight:900;align-items:center;justify-content:center;margin-right:10px;font-size:18px}
/* S1 */
#s1{background:linear-gradient(180deg,#2a6fe0 0%,#1f5fc9 60%,#1a52ad 100%)}
#s1 .spot{position:absolute;left:90px;top:620px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(150,200,255,.55),rgba(150,200,255,0) 65%)}
#s1 .logo{top:120px}#s1 .logo img{width:140px;height:140px;border-radius:50%;background:#fff;padding:5px}#s1 .logo div{font-weight:800;font-size:28px;letter-spacing:4px;margin-top:10px}
#q{top:395px;font-weight:700;font-size:60px}
#pill{top:490px}#pill span{display:inline-block;background:#fff;color:#1a3ebd;font-weight:800;font-size:78px;padding:10px 38px;border-radius:18px;box-shadow:0 14px 34px rgba(0,0,0,.25)}
#who{position:absolute;left:50%;bottom:110px;height:1150px;margin-left:-385px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))}
.chip{position:absolute;background:#ffc72c;color:#0b1f5c;font-weight:800;font-size:38px;padding:16px 30px;border-radius:50px;box-shadow:0 12px 30px rgba(0,0,0,.3);z-index:5}
/* S2 */
#s2{background:radial-gradient(circle at 50% 62%,#1f4fc6 0%,#0d2f7d 55%,#0a2563 100%)}
#ga{top:230px;font-family:Anton;font-size:140px;line-height:1;white-space:nowrap}
#gw{top:400px}#gw span{display:inline-block;font-weight:900;font-style:italic;font-size:56px;color:#0b1f5c;background:#ffc72c;padding:4px 28px;border-radius:40px;transform:rotate(-3deg)}
#gj{top:480px;font-family:Anton;font-size:210px;line-height:1}
#tw{position:absolute;left:160px;top:710px;width:760px}
#ck{position:absolute;left:330px;top:690px;width:420px;transform-origin:50% 60%}
#gs{top:1640px;font-weight:800;font-size:40px}#gs span{display:inline-block}#gs b{color:#ffc72c}
/* S3 */
#s3{background:#fff}
#ph{position:absolute;left:0;right:0;top:620px;bottom:110px;overflow:hidden}#ph img{width:100%;height:100%;object-fit:cover;object-position:center 12%}
#s3 .fade{position:absolute;left:0;right:0;top:600px;height:200px;background:linear-gradient(180deg,#fff 15%,rgba(255,255,255,0))}
#s3 .shade{position:absolute;left:0;right:0;bottom:110px;height:500px;background:linear-gradient(0deg,rgba(5,12,40,.8),rgba(5,12,40,0))}
#c1,#c2{position:absolute;left:70px;color:#14102a;font-weight:800;font-size:100px;line-height:1.04;letter-spacing:-3px}
#c1{top:200px}#c2{top:410px;color:#1a3ebd}
#box{position:absolute;right:0;top:0;width:230px;height:240px;background:#0b1f5c;border-radius:0 0 0 34px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;font-size:22px;letter-spacing:2px}
#box img{width:130px;height:130px;border-radius:50%;background:#fff;padding:4px;margin-bottom:10px}
#cta{position:absolute;left:60px;bottom:330px;background:#000;color:#fff;font-weight:800;font-size:38px;padding:22px 40px;border-radius:60px}
#url{position:absolute;left:66px;bottom:250px;font-weight:800;font-size:38px;text-shadow:0 2px 12px rgba(0,0,0,.7)}
#qr{position:absolute;right:60px;bottom:230px;width:210px;height:210px;background:#fff;border-radius:22px;padding:12px}#qr img{width:100%}
/* S4 */
#s4{background:radial-gradient(circle at 50% 35%,#2f5ae0,#0b1f5c 75%)}
#el{position:absolute;left:50%;top:330px;width:520px;height:520px;margin-left:-260px;border-radius:50%;background:#fff;padding:12px;box-shadow:0 40px 90px rgba(0,0,0,.45)}#el img{width:100%;height:100%;border-radius:50%}
#es{top:930px;font-family:Anton;font-size:92px;line-height:1.05}#es em{font-style:normal;color:#ffc72c}
#ew{top:1190px}#ew span{display:inline-block;background:#25d366;font-weight:900;font-size:76px;padding:22px 52px;border-radius:34px}#ew small{display:block;font-size:30px;letter-spacing:3px}
#eu{top:1460px;font-weight:800;font-size:40px;color:#ffc72c}
</style></head><body>
<div class="sc" id="s1"><div class="spot"></div>
 <div class="abs logo" id="l1"><img src="${logo}"><div>JOKER LAVERIE &amp; SERVICE</div></div>
 <div class="abs" id="q">Marre de toute cette lessive ?</div>
 <div class="abs" id="pill"><span>Le Joker s'en charge !</span></div>
 <img id="who" src="${cliente}">
 <div class="chip" id="k1" style="left:50px;top:1180px">Lavage 600 F/kg</div>
 <div class="chip" id="k2" style="right:50px;top:1330px">+ Repassage 800 F/kg</div>
 <div class="chip" id="k3" style="left:70px;top:1500px">Adoucissant offert 🌸</div></div>
<div class="sc" id="s2">
 <div class="abs" id="ga">GAGNEZ DU TEMPS</div><div class="abs" id="gw"><span>avec le</span></div><div class="abs" id="gj">JOKER</div>
 <div id="tw">${TOWELS}</div><div id="ck">${CLOCK}</div>
 <div class="abs" id="gs"><span id="g1">On ramasse</span> <b>·</b> <span id="g2">On lave</span> <b>·</b> <span id="g3">On repasse</span> <b>·</b> <span id="g4">On livre</span></div></div>
<div class="sc" id="s3"><div id="ph"><img src="${photo}"></div><div class="fade"></div><div class="shade"></div>
 <div id="c1">Les corvées<br>que vous fuyez,</div><div id="c2">on les adore.</div>
 <div id="box"><img src="${logo}">JOKER</div>
 <div id="cta">DEMANDER UN RAMASSAGE</div><div id="url">joker-laverie.vercel.app/c</div><div id="qr"><img src="${qr}"></div></div>
<div class="sc" id="s4"><div id="el"><img src="${logo}"></div>
 <div class="abs" id="es">Vos vêtements,<br><em>notre priorité !</em></div>
 <div class="abs" id="ew"><span><small>WHATSAPP / APPEL</small>79 62 10 85</span></div>
 <div class="abs" id="eu">📱 joker-laverie.vercel.app/c</div></div>
<div class="foot"><span><i>f</i>JOKER Laverie et Service</span><span><i>◎</i>@joker_laverie_lome</span><span><i>✆</i>79 62 10 85</span></div>
<script>
const $=id=>document.getElementById(id);
const cl=x=>Math.max(0,Math.min(1,x)), eo=x=>1-Math.pow(1-cl(x),3), seg=(t,a,b)=>cl((t-a)/(b-a));
const back=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
const show=(id,t,a,b,fi=.35,fo=.35,mode='fade')=>{const i=eo(seg(t,a,a+fi)),o=eo(seg(t,b-fo,b));const e=$(id);e.style.opacity=i*(1-o);
 if(mode==='left') e.style.transform='translateX('+(o*-1080)+'px)';};
const pop=(id,t,a,d=.5)=>{const e=$(id);const p=back(seg(t,a,a+d));e.style.opacity=cl(seg(t,a,a+.15));e.style.transform='scale('+(.3+.7*p)+')';};
const up=(id,t,a,d=.6,dist=80)=>{const e=$(id);const p=eo(seg(t,a,a+d));e.style.opacity=p;e.style.transform='translateY('+((1-p)*dist)+'px)';};
window.render=(t)=>{
 // timings from word-level transcription of the voice (+0.2 s offset)
 const s1=$('s1'); const o1=eo(seg(t,7.5,7.85)); s1.style.opacity=t<7.85?1:0; s1.style.transform='translateX('+(-o1*1080)+'px)';
 up('l1',t,.1,.5,-40); up('q',t,.5,.5,50); pop('pill',t,2.2,.5);
 const w=eo(seg(t,.6,1.6)); $('who').style.transform='translateY('+((1-w)*900)+'px)';
 pop('k1',t,3.6,.4); pop('k2',t,4.95,.4); pop('k3',t,6.6,.4);
 const s2=$('s2'); s2.style.opacity=(t>=7.5&&t<12.28)?1:0; s2.style.transform='translateX('+((1-eo(seg(t,7.5,7.85)))*1080 - eo(seg(t,11.95,12.28))*1080)+'px)';
 pop('ga',t,7.85,.4); pop('gw',t,8.3,.35); pop('gj',t,8.55,.4);
 const r=eo(seg(t,8.6,9.2)); $('tw').style.transform='translateY('+((1-r)*700)+'px)'; $('tw').style.opacity=r;
 const c=back(seg(t,8.9,9.4)); $('ck').style.transform='translateY('+((1-c)*-500)+'px) rotate('+(Math.sin(t*28)*6*seg(t,9.3,9.5)*(1-seg(t,9.9,10.1)))+'deg)'; $('ck').style.opacity=cl(seg(t,8.9,9.1));
 $('mh').setAttribute('transform','rotate('+(t*120)+')'); $('hh').setAttribute('transform','rotate('+(300+t*10)+')');
 $('gs').style.opacity=t>=9.3?1:0;
 for(const [id,a] of [['g1',9.4],['g2',10.1],['g3',10.62],['g4',11.28]]){const e=$(id);const p=back(seg(t,a,a+.35));e.style.opacity=cl(seg(t,a,a+.12));e.style.transform='scale('+(.3+.7*p)+')';e.style.color=(t>=a&&t<a+.7)?'#ffc72c':'#fff';}
 const s3=$('s3'); s3.style.opacity=(t>=11.95&&t<16.74)?(1-eo(seg(t,16.4,16.74))):0; s3.style.transform='translateX('+((1-eo(seg(t,11.95,12.28)))*1080)+'px)';
 const ph=eo(seg(t,12.2,13.0)); $('ph').style.transform='translateY('+((1-ph)*500)+'px)';
 up('c1',t,12.28,.45,60); up('c2',t,13.36,.45,60); pop('box',t,12.5,.4);
 pop('cta',t,14.82,.45); up('url',t,15.3,.4,30); pop('qr',t,15.6,.4);
 const s4=$('s4'); s4.style.opacity=t>=16.4?eo(seg(t,16.4,16.8)):0;
 pop('el',t,16.7,.55); up('es',t,17.5,.45,60); pop('ew',t,18.5,.45); up('eu',t,18.9,.4,30);
 document.body.style.opacity=1-eo(seg(t,20.1,20.5));
};
</script></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.setContent(html); await p.waitForTimeout(600);
  for (let i = 0; i < Math.round(FPS * DUR); i++) {
    await p.evaluate(t => window.render(t), i / FPS);
    await p.screenshot({ path: path.join(OUT, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close(); console.log('frames', FPS * DUR);
})();
