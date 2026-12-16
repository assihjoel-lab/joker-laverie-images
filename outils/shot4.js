const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
  const out = process.argv[2];
  const clean = async () => p.evaluate(() => {
    const all = [...document.querySelectorAll('body *')];
    // demo banner
    for (const el of all) if (/^DÉMO/.test(el.innerText || '') && (el.innerText || '').length < 90) { el.style.display = 'none'; break; }
    // demo promo card
    for (const el of all) if (/Promotion Fin d/.test(el.innerText || '') && (el.innerText || '').length < 90) { el.style.display = 'none'; break; }
    // hide money amounts (demo data)
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { if (/\d[\d\s ]*\s?F(\s?\/\s?(kg|pièce))?\s*$/.test(n.nodeValue.trim()) && n.parentElement) n.parentElement.style.visibility = 'hidden'; }
    window.scrollTo(0, 0);
  });
  const go = async (u) => { await p.goto('http://localhost:5056' + u, { waitUntil: 'load' }); await p.waitForTimeout(2500); await clean(); await p.waitForTimeout(300); };
  const click = async (t) => { await p.locator('button:visible', { hasText: t }).last().click({ timeout: 4000 }); await p.waitForTimeout(1200); await clean(); await p.waitForTimeout(300); };
  const snap = async (name, y = 0) => { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}.png` }); };
  await go('/c'); await snap('v1-accueil');
  await go('/c/DemoAkossiwaSuiviJoker20'); await snap('v2-monlinge');
  await click('Fidélité'); await snap('v3-fidelite'); await snap('v6-parrainage', 99999);
  await click('Friperie'); await snap('v4-friperie');
  await click('Accueil'); await click('Faire ramasser mon linge'); await snap('v5-ramassage');
  await b.close(); console.log('ok');
})();
