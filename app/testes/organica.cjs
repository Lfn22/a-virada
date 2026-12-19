// Rodar de dentro de app/: depois do build, `npm run teste:meta` (ou teste:org, teste:dobra).
// Precisa do Playwright: npm install && npx playwright install chromium (ou CHROME_PATH=/caminho/do/chrome para usar um Chrome já instalado)
// Testa a página orgânica: inscrição pelo popup, obrigado e as perguntas da pesquisa (envios interceptados).
// Serves the production build under the real subfolder and records what is POSTed to ActiveCampaign.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const SAIDA = path.resolve(__dirname, 'saida'); fs.mkdirSync(SAIDA, { recursive: true });
const DIST = path.resolve(__dirname, '../dist'), BASE = '/a-virada-inscricao-org/';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff' };
(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {});
  for (const [w, h, tag] of [[390, 844, 'm'], [1366, 800, 'd']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const page = await ctx.newPage(); const posts = []; const errs = [];
    page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await page.route('**/*', route => {
      const req = route.request(); const u = new URL(req.url());
      if (u.hostname.endsWith('activehosted.com')) { posts.push(Object.fromEntries(new URLSearchParams(req.postData() || ''))); return route.fulfill({ status: 200, body: 'ok' }); }
      if (u.hostname === 'site.test' && u.pathname.startsWith(BASE)) {
        let p = path.join(DIST, u.pathname.slice(BASE.length)); if (u.pathname.endsWith('/')) p = path.join(p, 'index.html');
        return fs.existsSync(p) ? route.fulfill({ path: p, contentType: types[path.extname(p)] || 'application/octet-stream' }) : route.fulfill({ status: 404, body: '' });
      }
      return route.abort();
    });
    await page.goto('http://site.test' + BASE + '?utm_source=meta&utm_campaign=VC0127-teste');
    await page.waitForTimeout(1000);
    await page.locator('.prof__photo').scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(SAIDA, `flow-${tag}-prof.png`) });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('.hero__cta'); await page.waitForTimeout(400);
    const inputs = await page.$$eval('.modal input', els => els.map(e => e.name || e.id));
    await page.fill('#lead-nome', 'Maria Teste');
    await page.fill('#lead-telefone', '86999887766');
    await page.fill('#lead-email', 'Maria.Teste@Example.com');
    await page.click('.modal .lead-form__btn');
    await page.waitForURL('**/obrigado/', { timeout: 8000 }); await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(SAIDA, `flow-${tag}-ty.png`) });
    const top = await page.evaluate(() => ({ segs: document.querySelectorAll('.survey__seg').length, count: [...document.querySelectorAll('p')].filter(p => /Pergunta \d+ de/.test(p.textContent) && !p.classList.contains('sr-only')).length, logoW: Math.round(document.querySelector('.ty__logo').getBoundingClientRect().width) }));
    const asked = [];
    for (let i = 0; i < 12; i++) {
      const q = await page.$('.survey__title'); if (!q) break;
      asked.push((await q.textContent()).slice(0, 40));
      await page.locator('.option').first().click(); await page.waitForTimeout(450);
      const send = page.getByText('ENVIAR E ENTRAR NO GRUPO'); if (await send.count()) { if (await send.first().isEnabled()) { await send.first().click(); break; } }
    }
    await page.waitForTimeout(600);
    console.log(tag, JSON.stringify({ inputs, top, nAsked: asked.length, asked9: asked[8], errs, posts: posts.map(p => ({ f: p.f, keys: Object.keys(p).join(','), fullname: p.fullname, phone: p.phone, email: p.email, f117: p['field[117]'], f10: p['field[10]'], f107: p['field[107]'] })) }));
    await ctx.close();
  }
  await browser.close();
})();
