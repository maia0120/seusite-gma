// Testa a edição direta dos textos na prévia. Uso: node tests/edicao.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = new URL('./capturas/', import.meta.url).pathname;
let falhas = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) falhas++; };
const b = await chromium.launch();

async function editar(f, cam, txt, i = 0) {
  const el = f.locator(`[data-ed="${cam}"]`).nth(i);
  await el.scrollIntoViewIfNeeded();
  await el.click();
  await f.evaluate(() => document.execCommand('selectAll'));
  await el.press('Control+a').catch(() => {});
  await el.pressSequentially(txt, { delay: 2 });
  await el.press('Enter');
  await f.waitForTimeout(150);
}

for (const [rot, vp] of [['pc', { width: 1366, height: 860 }], ['cel', { width: 360, height: 760 }]]) {
  console.log('\n== ' + rot + ' ==');
  const ctx = await b.newContext({ viewport: vp, isMobile: rot === 'cel', hasTouch: rot === 'cel' });
  const p = await ctx.newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto('http://localhost:4173/index.html?nicho=advocacia&modelo=institucional');
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
  await p.evaluate(() => { document.querySelector('#intro').hidden = true; document.querySelector('#wizard').hidden = false; document.querySelectorAll('.etapa').forEach(f => f.classList.toggle('on', f.dataset.step === '4')); });
  await p.click('#btnEditarSite'); await p.waitForTimeout(500);
  const f = p.frames().find(x => x.url().includes('preview'));
  ok(await f.evaluate(() => document.querySelector('.site').classList.contains('editando')), 'modo edição ligado na prévia');
  const n = await f.evaluate(() => document.querySelectorAll('[data-ed][contenteditable]').length);
  ok(n > 60, `textos editáveis no Institucional: ${n}`);

  await editar(f, 'pagina.perguntas.0.pergunta', 'Vocês atendem aos sábados?');
  await editar(f, 'pagina.perguntas.0.resposta', 'Sim, das 9h às 12h, com hora marcada.');
  await editar(f, 'titulo', 'Advocacia próxima de você');
  await editar(f, 'pagina.numeros.0.valor', '+2 mil');
  await editar(f, 'fixos.direitos', 'Feito com carinho.');
  await editar(f, 'servicos.0.nome', 'Direito de família');
  await editar(f, 'secoes.faq.titulo', 'Tire suas dúvidas');
  await p.waitForTimeout(500);

  const site = await f.evaluate(() => document.querySelector('.site').innerText);
  for (const t of ['Vocês atendem aos sábados?', 'Sim, das 9h às 12h, com hora marcada.', 'Advocacia próxima de você', '+2 mil', 'Feito com carinho.', 'Direito de família', 'Tire suas dúvidas'])
    ok(site.includes(t), 'prévia mostra: ' + t);
  ok(await p.inputValue('#titulo') === 'Advocacia próxima de você', 'título editado no site aparece no campo do formulário');
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('gma-simulador-v1')));
  ok(st.textos['pagina.perguntas.0.resposta'] === 'Sim, das 9h às 12h, com hora marcada.', 'edição salva no aparelho');
  ok(st.servicos[0].nome === 'Direito de família', 'serviço editado no site atualiza a lista de serviços');

  // recarregar mantém
  await p.reload(); await p.waitForTimeout(600);
  const f2 = p.frames().find(x => x.url().includes('preview'));
  ok((await f2.evaluate(() => document.querySelector('.site').innerText)).includes('Tire suas dúvidas'), 'edição continua depois de recarregar a página');

  // mensagem e link
  if (await p.isVisible('#btnFecharPrevia')) await p.click('#btnFecharPrevia');
  await p.evaluate(() => {
    for (const [id, v] of [['negocio', 'Almeida Advocacia'], ['nome', 'Ana Teste']]) { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
    document.querySelectorAll('.etapa').forEach(f => f.classList.toggle('on', f.dataset.step === '7'));
    window.__aberto = null; window.open = (u) => { window.__aberto = u; return {}; };
  });
  await p.evaluate(() => document.querySelector('#btnEnviar').click());
  const msg = decodeURIComponent(((await p.evaluate(() => window.__aberto)) || '').split('?text=')[1] || '');
  ok(/Outros textos alterados no site \(\d+\)/.test(msg) && msg.includes('Resposta 1: Sim, das 9h'), 'mensagem do WhatsApp lista os textos alterados');
  const link = msg.match(/https?:\/\/\S+#d=\S+/)?.[0] || '';
  const p3 = await ctx.newPage();
  await p3.goto(link.replace(/^https?:\/\/[^/]+\//, 'http://localhost:4173/')); await p3.waitForTimeout(800);
  const f3 = p3.frames().find(x => x.url().includes('preview'));
  const s3 = await f3.evaluate(() => document.querySelector('.site').innerText);
  ok(s3.includes('Vocês atendem aos sábados?') && s3.includes('Feito com carinho.'), 'link da prévia leva os textos alterados');
  ok(await f3.evaluate(() => !document.querySelector('[contenteditable]')), 'link compartilhado não fica editável');
  await p3.close();

  // Direto
  await p.goto('http://localhost:4173/index.html?nicho=advocacia&modelo=direto'); await p.waitForTimeout(400);
  await p.evaluate(() => { document.querySelector('#intro').hidden = true; document.querySelector('#wizard').hidden = false; document.querySelectorAll('.etapa').forEach(f => f.classList.toggle('on', f.dataset.step === '4')); });
  await p.click('#btnEditarSite'); await p.waitForTimeout(500);
  const fd = p.frames().find(x => x.url().includes('preview'));
  await editar(fd, 'fixos.faixaTit', 'Chame a gente');
  await editar(fd, 'destaques.0', 'Atendimento humanizado');
  const sd = await fd.evaluate(() => document.querySelector('.site').innerText);
  ok(sd.includes('Chame a gente') && sd.includes('Atendimento humanizado'), 'modelo Direto também edita (faixa e destaques)');
  await fd.evaluate(() => scrollTo(0, 0));
  await p.screenshot({ path: OUT + 'edicao-' + rot + '.png' });

  // desligar
  await p.click('#btnEditarTextos'); await p.waitForTimeout(200);
  ok(await fd.evaluate(() => !document.querySelector('[contenteditable]')), 'botão Concluir desliga a edição');
  ok(!erros.length, 'sem erros de JavaScript ' + JSON.stringify(erros));
  await ctx.close();
}
await b.close();
console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTUDO OK');
process.exit(falhas ? 1 : 0);
