// 1080x1920 story versions of every photo and visual: stories/<same base name>.jpg
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const REPO = '/home/user/joker-laverie-images';
const img = p => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(REPO, p)).toString('base64');
const logo = img('logo-joker.jpg');
const css = `*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:'Liberation Sans','DejaVu Sans',Arial,sans-serif;background:#0b1f5c;color:#fff}
.bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(40px) brightness(.45)}
.top{position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center;gap:24px;align-items:center}
.top img{width:130px;height:130px;border-radius:50%;background:#fff;padding:4px}
.top div{font-size:46px;font-weight:900}.top span{display:block;font-size:30px;color:#ffc72c;letter-spacing:3px}
.ph{position:absolute;left:70px;right:70px;top:50%;transform:translateY(-46%);border-radius:40px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55);border:8px solid #fff}
.ph img{display:block;width:100%}
.wa{position:absolute;bottom:220px;left:50%;transform:translateX(-50%);background:#25d366;font-size:62px;font-weight:900;padding:20px 44px;border-radius:28px;text-align:center;white-space:nowrap}
.wa span{display:block;font-size:26px;letter-spacing:2px}`;
const files = ['logo-joker.jpg', ...fs.readdirSync(path.join(REPO, 'photos')).map(f => 'photos/' + f), ...fs.readdirSync(path.join(REPO, 'visuels')).map(f => 'visuels/' + f)];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(REPO, 'stories'), { recursive: true });
  for (const f of files) {
    if (!f.endsWith('.jpg')) continue;
    const src = img(f);
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="bg" style="background-image:url('${src}')"></div>
<div class="top"><img src="${logo}"><div>JOKER<span>LAVERIE &amp; SERVICE</span></div></div>
<div class="ph"><img src="${src}"></div>
<div class="wa"><span>WHATSAPP / APPEL</span>79 62 10 85</div></body></html>`);
    await page.screenshot({ path: path.join(REPO, 'stories', path.basename(f)), type: 'jpeg', quality: 88 });
  }
  await browser.close();
  console.log('ok', files.length);
})();
