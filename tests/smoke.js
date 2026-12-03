const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('REQ ' + r.url()));
  await p.goto('file:///home/claude/mathverse/index.html'); await p.waitForTimeout(1500);
  const fonts = await p.evaluate(() => document.fonts.check("700 16px 'Plus Jakarta Sans'"));
  console.log('title', await p.title(), 'fontsOK', fonts, 'build', await p.evaluate(() => window.SMAA_BUILD), 'errors', JSON.stringify(errs));
  await b.close();
})();
