// Captures : node qa/shot.mjs [route] [width] [height] [name] [full|view] [reduced]
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const [route='/', w='1440', h='900', name='home', full='full', reduced=''] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, reducedMotion: reduced ? 'reduce' : 'no-preference' });
const p = await ctx.newPage();
await p.goto('http://localhost:3100' + route, { waitUntil: 'networkidle' });
await p.waitForTimeout(600);
await p.evaluate(async () => {
  document.documentElement.style.scrollBehavior = 'auto';
  const H = document.body.scrollHeight;
  for (let y = 0; y <= H; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
});
await p.screenshot({ path: `qa/shots/${name}-${w}${reduced ? '-rm' : ''}.jpg`, quality: 82, fullPage: full === 'full' });
console.log('ok', name, w, await p.evaluate(() => document.body.scrollHeight));
await b.close();
