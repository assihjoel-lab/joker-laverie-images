// Motion design (light theme, new app colours) promoting the new JOKER client app.
// Usage: node motion3.js <timeline.json> <outdir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname;
const b64 = (p, t = 'image/png') => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const logo = b64('/home/user/joker-laverie-images/logo-joker.jpg', 'image/jpeg');
const qr = b64(path.join(D, 'qr', 'qr2.png'));
const TL = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OUT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, DUR = TL.dur;
const shots = {};
for (const s of TL.scenes) if (s.shot && !shots[s.shot]) shots[s.shot] = b64(path.join(D, 'shots_v', s.shot + '.png'));

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html{background:#f2f5fb}
body{width:1080px;height:1920px;overflow:hidden;font-family:'Liberation Sans','DejaVu Sans',Arial,sans-serif;color:#0e1733;background:#f2f5fb}
#top{position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(160deg,#1a3ebd 0%,#2f5ae0 100%);border-radius:0 0 80px 80px}
.dot{position:absolute;border-radius:50%}
.abs{position:absolute;left:0;right:0;text-align:center}
#logo{position:absolute;left:50%;top:330px;width:500px;height:500px;margin-left:-250px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 30px 80px rgba(26,62,189,.35)}
#logo img{width:100%;height:100%;border-radius:50%}
.badge{display:inline-block;background:#f5a400;color:#fff;font-weight:900;font-size:50px;padding:16px 44px;border-radius:70px;letter-spacing:3px;box-shadow:0 10px 30px rgba(245,164,0,.4)}
.big{font-size:92px;font-weight:900;line-height:1.06;color:#0e1733}
.big em{font-style:normal;color:#1a3ebd}
#phone{position:absolute;left:50%;top:600px;width:600px;height:1300px;margin-left:-300px;border-radius:70px;background:#0e1733;padding:20px;box-shadow:0 50px 110px rgba(14,23,51,.35)}
#screen{position:relative;width:100%;height:100%;border-radius:52px;overflow:hidden;background:#f2f5fb}
#screen img{position:absolute;left:0;top:0;width:100%;opacity:0}
#notch{position:absolute;left:50%;top:20px;width:190px;height:36px;margin-left:-95px;background:#0e1733;border-radius:0 0 22px 22px;z-index:5}
#cap{top:140px;padding:0 60px;color:#fff}
#cap .k{display:inline-block;font-size:40px;font-weight:900;color:#0e1733;background:#f5a400;padding:10px 28px;border-radius:40px;margin-bottom:22px}
#cap .t{font-size:74px;font-weight:900;line-height:1.08;color:#fff}
.chip{display:inline-block;margin:0 12px;padding:18px 34px;border-radius:24px;font-size:46px;font-weight:900;background:#fff;color:#1a3ebd;box-shadow:0 12px 30px rgba(14,23,51,.25);border:4px solid #f5a400}
#cta{top:150px}
#qr{display:inline-block;background:#fff;padding:24px;border-radius:36px;box-shadow:0 30px 80px rgba(26,62,189,.3);border:6px solid #1a3ebd}
#qr img{width:430px;height:430px;display:block}
.url{display:inline-block;margin-top:46px;background:#1a3ebd;color:#fff;font-size:54px;font-weight:900;padding:22px 44px;border-radius:30px}
.wa{display:inline-block;margin-top:36px;background:#25d366;color:#fff;font-size:58px;font-weight:900;padding:18px 44px;border-radius:30px}
.wa span{display:block;font-size:26px;letter-spacing:2px}
</style></head><body>
<div id="top"></div>
<div class="dot" id="d1" style="width:160px;height:160px;left:70px;top:1500px;background:rgba(245,164,0,.18)"></div>
<div class="dot" id="d2" style="width:240px;height:240px;right:-60px;top:1180px;background:rgba(26,62,189,.10)"></div>
<div id="s1">
  <div id="logo"><img src="${logo}"></div>
  <div class="abs" id="badge" style="top:940px"><span class="badge">${TL.badge}</span></div>
  <div class="abs big" id="title" style="top:1080px">${TL.title}</div>
</div>
<div id="cap" class="abs"><div class="k" id="capk"></div><div class="t" id="capt"></div></div>
<div id="phone"><div id="notch"></div><div id="screen">${Object.entries(shots).map(([k, s]) => `<img id="sc_${k}" src="${s}">`).join('')}</div></div>
<div id="pay" class="abs" style="top:1700px"><span class="chip">Flooz</span><span class="chip">T-Money</span></div>
<div id="cta" class="abs">
  <div class="big" style="font-size:80px;margin-bottom:50px;color:#fff">${TL.ctaTitle}</div>
  <div id="qr"><img src="${qr}"></div><br>
  <div class="url">${TL.url}</div><br>
  <div class="wa"><span>WHATSAPP / APPEL</span>79 62 10 85</div>
  <div id="slog" class="big" style="font-size:64px;margin-top:46px;color:#fff">Vos vêtements, <em style="color:#f5a400">notre priorité !</em></div>
</div>
<script>
const TL=${JSON.stringify(TL)};
const $=id=>document.getElementById(id);
const cl=x=>Math.max(0,Math.min(1,x));
const eo=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};
const seg=(t,a,b)=>cl((t-a)/(b-a));
const scenes=TL.scenes, intro=TL.introEnd, ctaStart=TL.ctaStart, DUR=TL.dur;
window.render=(t)=>{
  $('d1').style.transform='translate('+(Math.sin(t*.7)*40)+'px,'+(Math.cos(t*.5)*30)+'px)';
  $('d2').style.transform='translate('+(Math.cos(t*.6)*30)+'px,'+(Math.sin(t*.4)*40)+'px)';
  $('s1').style.opacity=1-eo(seg(t,intro-0.4,intro+0.1));
  $('logo').style.transform='scale('+(0.2+0.8*back(seg(t,0,0.9)))+') rotate('+((1-eo(seg(t,0,0.9)))*-25)+'deg)';
  $('badge').style.transform='translateX('+((1-eo(seg(t,0.5,1.0)))*-1100)+'px)';
  $('title').style.opacity=eo(seg(t,0.9,1.4)); $('title').style.transform='translateY('+((1-eo(seg(t,0.9,1.4)))*60)+'px)';
  const pin=eo(seg(t,intro-0.2,intro+0.5)), pout=eo(seg(t,ctaStart-0.3,ctaStart+0.3));
  $('phone').style.transform='translateY('+((1-pin)*1500+pout*1500)+'px)';
  // top band grows for CTA
  $('top').style.height=(560+eo(seg(t,ctaStart-0.2,ctaStart+0.5))*1360)+'px';
  for(const img of document.querySelectorAll('#screen img')) img.style.opacity=0;
  let cur=null;
  for(let i=0;i<scenes.length;i++){
    const s=scenes[i]; if(t>=s.a-0.15&&t<s.b+0.15){
      const el=$('sc_'+s.shot); const prevSame=i>0&&scenes[i-1].shot===s.shot;
      const o=(prevSame?1:eo(seg(t,s.a-0.15,s.a+0.25)))*(i<scenes.length-1&&scenes[i+1].shot===s.shot?1:1-eo(seg(t,s.b-0.15,s.b+0.15)));
      el.style.opacity=Math.max(parseFloat(el.style.opacity)||0,o);
      const maxs=Math.max(0,el.offsetHeight-$('screen').offsetHeight);
      el.style.transform='translateY('+(-maxs*(s.s0+(s.s1-s.s0)*eo(seg(t,s.a+0.3,s.b-0.2))))+'px)';
    }
    if(t>=s.a-0.05&&t<s.b-0.05) cur=s;
  }
  if(cur){ $('capk').innerHTML=cur.k; $('capt').innerHTML=cur.t;
    const p=eo(seg(t,cur.a,cur.a+0.4)), q=eo(seg(t,cur.b-0.35,cur.b-0.05));
    $('cap').style.opacity=p*(1-q); $('cap').style.transform='translateX('+((1-p)*-300+q*300)+'px)'; } else $('cap').style.opacity=0;
  const pay=scenes.find(s=>s.pay);
  if(pay){ const pc=back(seg(t,pay.a+0.3,pay.a+0.9)); $('pay').style.opacity=cl(seg(t,pay.a+0.3,pay.a+0.6))*(1-eo(seg(t,pay.b-0.35,pay.b-0.05))); $('pay').style.transform='scale('+(0.4+0.6*pc)+')'; } else $('pay').style.opacity=0;
  const c=eo(seg(t,ctaStart+0.2,ctaStart+0.8));
  $('cta').style.opacity=c; $('cta').style.transform='translateY('+((1-c)*120)+'px)';
  const sl=eo(seg(t,TL.slogan,TL.slogan+0.6)); $('slog').style.opacity=sl;
  document.body.style.opacity=1-eo(seg(t,DUR-0.5,DUR));
};
</script></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.setContent(html);
  await p.waitForTimeout(600);
  const N = Math.round(FPS * DUR);
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => window.render(t), i / FPS);
    await p.screenshot({ path: path.join(OUT, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close();
  console.log('frames', N);
})();
