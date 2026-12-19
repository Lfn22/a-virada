// Rodar de dentro de app/: depois do build, `npm run teste:meta` (ou teste:org, teste:dobra).
// Precisa do Playwright: npm install && npx playwright install chromium (ou CHROME_PATH=/caminho/do/chrome para usar um Chrome já instalado)
// Mede onde fica o primeiro botão em 3 telas (360x620, 390x665, 1366x650) e diz se está na primeira dobra. Use 'shots' para salvar as imagens.
// primeiro botão x dobra real: celular pequeno no navegador do Instagram (360x620), iPhone (390x665), notebook (1366x650)
const { chromium } = require('playwright'); const path=require('path'),fs=require('fs');
const letters=(process.argv[2]||'a,b,d,e,f,g,h,i,j,k').split(','); const shots=process.argv[3]==='shots';
const sizes=[[360,620],[390,665],[1366,650]];
fs.mkdirSync(path.join(__dirname,'saida'),{recursive:true});
(async()=>{const b=await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {});
for (const L of letters){ let line=L+' ';
 for (const [w,h] of sizes){
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
  const DIST=path.resolve(__dirname,'../dist-meta');
  await p.route('**/*',r=>{const u=new URL(r.request().url()); if(u.hostname!=='site.test') return r.abort(); let f=path.join(DIST,u.pathname); if(u.pathname.endsWith('/')) f=path.join(f,'index.html'); return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404,body:''});});
  await p.goto(`http://site.test/a-virada-inscricao-meta-${L}/`); await p.waitForTimeout(600);
  const r=await p.evaluate(()=>{const bs=[...document.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect(); return r.height>30 && !b.closest('.lp-sticky, .modal, [role=dialog]')});
    bs.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top); const hero=document.querySelector('.hero__copy, .lp-hero__copy');
    const ord=[...hero.children].filter(e=>e.getBoundingClientRect().height>0 && !e.classList.contains('sr-only')).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top).map(e=>(e.className.split(' ').pop()||e.tagName).replace(/^hero__|^lp-hero__|^lp-/,'')).join('>');
    return [Math.round(bs[0].getBoundingClientRect().bottom), ord]});
  line+=`${w}:${r[0]}${r[0]<=h?' ok':' FORA(' + h + ')'}  `; if(w!==390) line+= w===360? '' : '\n   desktop: '+r[1]; if(w===360) line+='['+r[1]+']  ';
  if(shots) await p.screenshot({path:path.join(__dirname,'saida',`dobra-${L}-${w}.png`)}); await p.close(); }
 console.log(line); }
await b.close();})();
