// Procura conteúdo cortado no celular (passando da tela ou de um contêiner) no formulário,
// na barra da prévia e nos 18 nichos x 2 modelos. Uso: node tests/responsivo.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const fs = await import('node:fs');
const NICHOS = [...fs.readFileSync(new URL('../js/nichos.js', import.meta.url),'utf8').matchAll(/^\s*id:\s*['"]([a-z]+)['"]/gm)].map(m=>m[1]);
const CLIP = () => {
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    if (el.closest('.palco,.moldura,svg,.ph img,.ph.foto,[aria-hidden="true"]')) continue;
    const st = getComputedStyle(el); if (st.visibility==='hidden' || st.opacity==='0') continue;
    for (let p = el.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/hidden|clip/.test(s.overflowX)) {
        if (s.textOverflow === 'ellipsis' || p.closest('.palco')) break;
        const q = (p === document.body || p === document.documentElement) ? { right: document.documentElement.clientWidth } : p.getBoundingClientRect();
        if (r.right > q.right + 1.5 && r.left < q.right) out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} em ${p.tagName.toLowerCase()}.${[...p.classList].join('.')} (+${Math.round(r.right-q.right)}px) "${(el.textContent||'').trim().slice(0,25)}"`);
        break;
      }
    }
  }
  return [...new Set(out)];
};
let falhas = 0;
const b = await chromium.launch();
for (const w of [320,375,414]) {
  const ctx = await b.newContext({ viewport:{width:w,height:780}, isMobile:true, hasTouch:true });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4173/index.html?nicho=outro&ramo=Floricultura'); await p.waitForTimeout(300);
  { const r = await p.evaluate(CLIP); if (r.length) { falhas++; console.log(w,'intro', r.join('\n   ')); } }
  for (let e=1;e<=7;e++){
    await p.evaluate(e=>{ document.querySelector('#intro').hidden=true; document.querySelector('#wizard').hidden=false; document.querySelectorAll('.etapa').forEach(f=>f.classList.toggle('on',+f.dataset.step===e)); }, e);
    await p.waitForTimeout(350);
    const r = await p.evaluate(CLIP); if (r.length) falhas++, console.log(w,'etapa'+e, r.join('\n   '));
  }
  for (const m of ['institucional','direto']) for (const n of NICHOS) {
    await p.goto(`http://localhost:4173/index.html?nicho=${n}&modelo=${m}&ramo=Floricultura`); await p.waitForTimeout(200);
    await p.evaluate(()=>{ document.querySelector('#intro').hidden=true; document.querySelector('#wizard').hidden=false; });
    await p.click('#btnVerSite'); await p.waitForTimeout(400);
    const top = await p.evaluate(CLIP); if (top.length) falhas++, console.log(w,'app/previa',n,m,top.join('\n   '));
    const f = p.frames().find(f=>f.url().includes('preview'));
    await f.evaluate(()=>window.SIM.revelarTudo && window.SIM.revelarTudo()); await p.waitForTimeout(120);
    const r = await f.evaluate(CLIP); if (r.length) falhas++, console.log(w,'site',n,m,'\n   '+r.slice(0,8).join('\n   '));
  }
  await ctx.close();
}
await b.close();
console.log(falhas ? `${falhas} telas com conteúdo cortado` : 'Nada cortado no celular (320, 375 e 414 px).');
process.exit(falhas ? 1 : 0);
