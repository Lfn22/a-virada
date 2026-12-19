// Rodar de dentro de app/: depois do build, `npm run teste:meta` (ou teste:org, teste:dobra).
// Precisa do Playwright: npm install && npx playwright install chromium (ou CHROME_PATH=/caminho/do/chrome para usar um Chrome já instalado)
// Testa as 10 páginas da Meta: abre no celular e no computador, faz a inscrição (o envio ao ActiveCampaign é interceptado, nada chega lá) e confere o redirecionamento para o obrigado.
// Serves dist-meta at the site root, screenshots every Meta page and runs the sign-up on each.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const DIST = path.resolve(__dirname, '../dist-meta');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png' };
const SAIDA = path.resolve(__dirname, 'saida'); fs.mkdirSync(SAIDA, { recursive: true });
const letters = (process.argv[2] || 'a,b,d,e,f,g,h,i,j,k').split(',');
const doFlow = process.argv[3] !== 'noflow';
(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {});
  for (const L of letters) for (const [w, h, tag] of [[390, 844, 'm'], [1366, 800, 'd']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const page = await ctx.newPage(); const posts = []; const errs = []; const miss = [];
    page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await page.route('**/*', route => {
      const req = route.request(); const u = new URL(req.url());
      if (u.hostname.endsWith('activehosted.com')) { posts.push(Object.fromEntries(new URLSearchParams(req.postData() || ''))); return route.fulfill({ status: 200, body: 'ok' }); }
      if (u.hostname === 'site.test') {
        let p = path.join(DIST, u.pathname); if (u.pathname.endsWith('/')) p = path.join(p, 'index.html');
        if (fs.existsSync(p) && fs.statSync(p).isFile()) return route.fulfill({ path: p, contentType: types[path.extname(p)] || 'application/octet-stream' });
        miss.push(u.pathname); return route.fulfill({ status: 404, body: '' });
      }
      return route.abort();
    });
    await page.goto(`http://site.test/a-virada-inscricao-meta-${L}/?utm_source=meta&utm_campaign=VC0127-${L}`);
    await page.waitForTimeout(900);
    const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, firstBtn: Math.round(([...document.querySelectorAll('.hero .btn, .lp-hero .btn')].find(b => b.offsetParent) || document.body).getBoundingClientRect().bottom), h1: document.querySelectorAll('h1').length }));
    for (let y = 0; y < info.h; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(SAIDA, `meta-${L}-${tag}.png`), fullPage: true });
    let flow = 'skip';
    if (doFlow) {
      const vis = page.locator('.hero .hero__cta:visible, .lp-hero .lp-cta:visible').first();
      const popup = (await vis.count()) ? vis : null;
      if (popup) { await popup.click(); await page.waitForTimeout(300); await page.fill('#lead-nome', 'Maria Teste'); await page.fill('#lead-telefone', '86999887766'); await page.fill('#lead-email', `maria.${L}@example.com`); await page.click('.modal .lead-form__btn'); }
      else { await page.fill('#topo-nome', 'Maria Teste'); await page.fill('#topo-telefone', '86999887766'); await page.fill('#topo-email', `maria.${L}@example.com`); await page.click('#inscricao .lead-form__btn'); }
      try { await page.waitForURL('**/a-virada-obrigado-meta/', { timeout: 8000 }); await page.waitForTimeout(700); flow = 'ok ' + new URL(page.url()).pathname; } catch (e) { flow = 'FAIL ' + page.url(); }
      if (L === letters[0]) await page.screenshot({ path: path.join(SAIDA, `meta-obrigado-${tag}.png`), fullPage: true });
    }
    const p = posts[0] || {};
    console.log(L, tag, JSON.stringify({ ...info, errs, miss, flow, post: posts.length ? { f: p.f, fullname: p.fullname, phone: p.phone, email: p.email, origem: p['field[107]'], utm: p['field[11]'] } : null }));
    await ctx.close();
  }
  await browser.close();
})();
