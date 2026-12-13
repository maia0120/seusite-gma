/* Teste ponta a ponta do simulador (Playwright).
   Uso:  npx serve . -l 4173   (em outro terminal)
         node tests/teste.mjs [http://localhost:4173]
   Gera capturas de tela em tests/capturas/. */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = new URL('./capturas/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const ok = (c, m) => { if (!c) throw new Error('FALHOU: ' + m); console.log('  ✓ ' + m); };

async function semRolagemHorizontal(page, nome) {
  const r = await page.evaluate(() => {
    const f = document.getElementById('frame');
    const d = f && f.contentDocument;
    return {
      pagina: document.documentElement.scrollWidth - window.innerWidth,
      previa: d ? d.documentElement.scrollWidth - d.documentElement.clientWidth : 0
    };
  });
  ok(r.pagina <= 0, `${nome}: sem rolagem horizontal na página (${r.pagina})`);
  ok(r.previa <= 0, `${nome}: sem rolagem horizontal na prévia (${r.previa})`);
}

async function capturarWhats(page) {
  await page.evaluate(() => { window.__aberto = null; window.open = (u) => { window.__aberto = u; return {}; }; });
  await page.click('#btnEnviar');
  return page.evaluate(() => window.__aberto);
}

async function fluxo(browser, ctxOpts, rotulo, celular) {
  console.log(`\n== ${rotulo} ==`);
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.goto(BASE + '/');
  await page.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  await page.waitForTimeout(500);
  await page.screenshot({ path: OUT + rotulo + '-0-inicio.png' });
  await semRolagemHorizontal(page, 'início');

  await page.click('#btnComecar');
  await page.click('#btnProximo');
  ok(await page.isVisible('#errNicho'), 'bloqueia avançar sem nicho');
  ok(await page.locator('#listaNichos .op').count() === 18 && await page.locator('.grupo').count() >= 8, '18 segmentos agrupados por categoria');
  await page.fill('#buscaNicho', 'mecânico');
  ok((await page.locator('#listaNichos .op:not([hidden]) b').allInnerTexts()).join('|') === 'Oficina e auto center|Meu segmento não está aqui', 'busca "Digite o seu ramo" filtra os segmentos');
  await page.click('label[for="n-oficina"]');
  await page.fill('#buscaNicho', '');
  await page.waitForTimeout(200);
  let site = await page.frameLocator('#frame').locator('h1').innerText();
  ok(/carro/i.test(site), 'prévia preenchida com exemplo do nicho: ' + site);
  await page.click('#btnProximo');
  const selos = await page.locator('.m-preco').allInnerTexts();
  ok(selos.join('|') === 'A partir de R$ 300|A partir de R$ 200', 'selos de preço nos modelos: ' + selos.join(' / '));
  ok((await page.locator('[data-etapa="2"] [data-aviso-edicao], .etapa[data-step="2"] [data-aviso-edicao]').first().innerText()).startsWith('Editar o que já está no modelo'), 'aviso do que muda o preço na etapa Modelo');
  await page.click('label[for="m-direto"]');
  await page.waitForTimeout(200);
  ok(await page.frameLocator('#frame').locator('.site.m-direto').count() === 1, 'troca para o modelo Direto');
  await page.screenshot({ path: OUT + rotulo + '-2-modelo.png' });
  await page.click('#btnProximo');
  await page.click('#btnProximo');
  ok(await page.isVisible('#negocio + .err, .q.bad .err'), 'exige nome do negócio');
  await page.fill('#negocio', 'Oficina do Zé & Filhos');
  await page.click('label[for="c2"]');
  await page.click('#btnProximo');
  await page.fill('#titulo', 'Conserto rápido e honesto');
  await page.click('[data-usar="subtitulo"]');
  await page.waitForTimeout(150);
  site = await page.frameLocator('#frame').locator('h1').innerText();
  ok(/conserto r[aá]pido/i.test(site), 'título aparece na prévia em tempo real');
  ok((await page.frameLocator('#frame').locator('.logo').first().innerText()).toLowerCase().includes('zé'), 'nome do negócio na prévia');
  await page.click('#btnProximo');
  ok(await page.locator('.serv').count() === 3, 'começa com 3 serviços de exemplo');
  await page.click('#btnAddServ');
  await page.fill('.serv:last-child [data-k=nome]', 'Injeção eletrônica');
  await page.fill('.serv:last-child [data-k=preco]', 'R$ 250');
  await page.click('.serv:first-child .rm');
  ok(await page.locator('.serv').count() === 3, 'adiciona e remove serviços');
  await page.waitForTimeout(150);
  ok(await page.frameLocator('#frame').locator('.item').count() === 3, 'serviços na prévia');
  await page.click('#btnProximo');
  await page.fill('#whats', '11987654321');
  ok(await page.inputValue('#whats') === '(11) 98765-4321', 'máscara de WhatsApp');
  await page.fill('#insta', 'oficinadoze');
  await page.fill('#endereco', 'Av. Brasil, 500 – Centro');
  await page.click('label[for="acao2"]');
  await page.click('#btnProximo');
  await page.click('label[for="fotos1"]');
  await page.click('label[for="prazo0"]');
  await page.fill('#obs', 'Quero também um mapa.');
  let url = await capturarWhats(page);
  ok(!url && await page.isVisible('#faltam'), 'pede o seu nome antes de enviar');
  await page.fill('#nome', 'José Silva');
  const aviso = await page.innerText('#avisoValor');
  ok(aviso.startsWith('O site Direto começa a partir de R$ 200, no modelo básico.'), 'aviso de valor conforme o modelo: ' + aviso);
  ok(await page.isVisible('.etapa[data-step="7"] [data-aviso-edicao]'), 'aviso do que muda o preço na etapa Finalizar');
  ok((await page.innerText('#avisoFotos')).startsWith('As fotos são ilustrativas.'), 'aviso de fotos ilustrativas na prévia');
  await page.screenshot({ path: OUT + rotulo + '-7-final.png', fullPage: false });

  if (celular) {
    await page.click('#btnVerSite');
    await page.waitForTimeout(400);
    await page.screenshot({ path: OUT + rotulo + '-8-previa-celular.png' });
    await semRolagemHorizontal(page, 'prévia aberta');
    await page.click('.seg [data-disp=computador]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: OUT + rotulo + '-9-previa-computador.png' });
    await page.click('#btnFecharPrevia');
    await page.waitForTimeout(200);
    ok(!(await page.evaluate(() => document.body.classList.contains('ver-previa'))), 'botão Voltar fecha a prévia em tela cheia');
    ok(await page.isVisible('#btnMiniMostrar'), 'miniatura minimizou sozinha ao digitar nos campos');
    await page.click('#btnMiniMostrar');
    await page.waitForTimeout(200);
    const mini = await page.evaluate(() => { const r = document.querySelector('#previa').getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, r: r.right, vw: innerWidth }; });
    ok(mini.w > 60 && mini.w < 150 && mini.r <= mini.vw && mini.l > mini.vw / 2 && mini.t < 120, 'site em miniatura no canto superior direito: ' + JSON.stringify(mini));
    await page.click('#btnMiniAbrir');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.body.classList.contains('ver-previa')), 'tocar na miniatura abre o site em tela cheia');
    await page.click('#btnFecharPrevia');
    await page.waitForTimeout(200);
    await page.click('#btnMiniOcultar');
    ok(!(await page.isVisible('#previa')) && await page.isVisible('#btnMiniMostrar'), 'miniatura pode ser minimizada (bolinha)');
    await page.click('#btnMiniMostrar');
    await page.waitForTimeout(200);
    ok(await page.isVisible('#previa'), 'miniatura volta ao tocar em Prévia');
  } else {
    await page.click('.seg [data-disp=celular]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: OUT + rotulo + '-8-celular.png' });
    await page.click('.seg [data-disp=computador]');
  }
  await semRolagemHorizontal(page, 'formulário');

  url = await capturarWhats(page);
  ok(url && url.startsWith('https://wa.me/5511993828372?text='), 'abre o WhatsApp do Gabriel');
  const texto = decodeURIComponent(url.split('?text=')[1]);
  ok(texto.includes('*Nome:* José Silva') && texto.includes('*Negócio:* Oficina do Zé & Filhos'), 'mensagem com nome e negócio');
  ok(texto.includes('Injeção eletrônica') && texto.includes('*Prazo:* O quanto antes'), 'mensagem com serviços e prazo');
  ok(/\*Modelo:\* Direto \(a partir de R\$ 200\)/.test(texto), 'mensagem com modelo e preço base');
  ok(/\*Sobre o valor:\* .*não altera o preço/.test(texto), 'mensagem com o resumo do que muda o preço');
  const link = texto.match(/\*Ver a prévia:\* (\S+)/)[1];
  ok(/#d=/.test(link), 'link da prévia com os dados (' + link.length + ' caracteres)');
  console.log('\n--- mensagem ---\n' + texto + '\n----------------');

  /* reabre a página: progresso salvo */
  await page.reload();
  await page.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  ok((await page.innerText('#btnComecar')).includes('Continuar'), 'rascunho recuperado do localStorage');

  /* abre o link da prévia em outro contexto (como o Gabriel abriria) */
  const ctx2 = await browser.newContext(ctxOpts);
  const p2 = await ctx2.newPage();
  p2.on('pageerror', e => erros.push(e.message));
  await p2.goto(link.replace(/^https?:\/\/[^/]+/, BASE));
  await p2.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  await p2.waitForTimeout(700);
  ok((await p2.innerText('#shareTxt')).includes('José Silva') && (await p2.innerText('#shareTxt')).includes('Oficina do Zé'), 'aviso "Prévia enviada por..."');
  const h1 = await p2.frameLocator('#frame').locator('h1').innerText();
  ok(/conserto r[aá]pido/i.test(h1), 'prévia idêntica ao que foi montado');
  ok(await p2.frameLocator('#frame').locator('.site.m-direto.n-oficina').count() === 1, 'mesmo nicho e modelo');
  await p2.screenshot({ path: OUT + rotulo + '-10-link.png' });
  await semRolagemHorizontal(p2, 'link compartilhado');
  await p2.click('#btnEditar');
  await p2.waitForTimeout(200);
  ok(await p2.inputValue('#negocio') === 'Oficina do Zé & Filhos', 'Editar volta ao formulário preenchido');
  ok(await p2.locator('.serv').count() === 3 && await p2.inputValue('#nome') === 'José Silva', 'serviços e nome preenchidos');

  /* parâmetro de entrada */
  const p3 = await (await browser.newContext(ctxOpts)).newPage();
  await p3.goto(BASE + '/?nicho=salao&modelo=direto');
  await p3.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  await p3.waitForTimeout(300);
  await p3.click('#btnComecar');
  ok(await p3.isChecked('#n-salao'), '?nicho=salao já vem selecionado');
  ok(await p3.frameLocator('#frame').locator('.site.m-direto.n-salao').count() === 1, '?modelo=direto aplicado');

  /* "Meu segmento não está aqui": pede o ramo, mostra na prévia e na mensagem */
  const p4 = await (await browser.newContext(ctxOpts)).newPage();
  await p4.goto(BASE + '/');
  await p4.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  await p4.click('#btnComecar');
  await p4.fill('#buscaNicho', 'floricultura');
  ok(await p4.isVisible('#semNicho'), 'busca sem resultado sugere "Meu segmento não está aqui"');
  await p4.click('label[for="n-outro"]');
  await p4.click('#btnProximo');
  ok(await p4.isVisible('#qRamo .err'), 'pede "Qual é o seu ramo?"');
  await p4.fill('#ramo', 'Floricultura');
  await p4.waitForTimeout(300);
  ok((await p4.frameLocator('#frame').locator('.hero .eyebrow, .hero .tag').first().innerText()).toLowerCase().includes('floricultura'), 'ramo aparece na prévia');
  await p4.click('#btnProximo'); await p4.click('#btnProximo');
  await p4.fill('#negocio', 'Flor de Lis');
  for (let i = 0; i < 4; i++) await p4.click('#btnProximo');
  await p4.fill('#nome', 'Teste');
  const url4 = await capturarWhats(p4);
  const t4 = decodeURIComponent(url4.split('?text=')[1]);
  ok(t4.includes('*Segmento:* Outro: Floricultura'), 'ramo na mensagem do WhatsApp');
  const l4 = t4.match(/\*Ver a prévia:\* (\S+)/)[1].replace(/^https?:\/\/[^/]+/, BASE);
  const p5 = await (await browser.newContext(ctxOpts)).newPage();
  await p5.goto(l4);
  await p5.waitForFunction(() => document.getElementById('frame').contentWindow.SIM);
  await p5.waitForTimeout(500);
  ok((await p5.frameLocator('#frame').locator('.hero .eyebrow, .hero .tag').first().innerText()).toLowerCase().includes('floricultura'), 'ramo preservado no link da prévia');

  ok(erros.length === 0, 'sem erros de JavaScript ' + (erros.length ? JSON.stringify(erros) : ''));
  await ctx.close(); await ctx2.close();
}

const NICHOS_IDS = (await import('node:fs')).readFileSync(new URL('../js/nichos.js', import.meta.url), 'utf8').match(/^      id: "([a-z]+)",/gm).map(l => l.match(/"([a-z]+)"/)[1]);
const browser = await chromium.launch();
try {
  await fluxo(browser, { viewport: { width: 1440, height: 900 } }, 'pc', false);
  await fluxo(browser, { ...devices['iPhone 13'] }, 'cel', true);

  /* capturas de todos os nichos e modelos (computador e celular) */
  const telas = { pc: { width: 1440, height: 900 }, cel: { width: 390, height: 800 } };
  for (const [tela, viewport] of Object.entries(telas)) {
    const page = await browser.newPage({ viewport });
    const errosP = [];
    page.on('pageerror', e => errosP.push(e.message));
    for (const n of NICHOS_IDS) {
      for (const m of ['institucional', 'direto']) {
        if (tela === 'cel' && m === 'direto') continue;
        await page.goto(`${BASE}/preview.html`);
        await page.addScriptTag({ path: new URL('../js/nichos.js', import.meta.url).pathname });
        await page.evaluate(([n, m]) => {
          const c = window.SIM_CONFIG, ni = c.nichos.find(x => x.id === n), ex = ni.exemplo;
          const secoes = {}; Object.keys(c.secoesPadrao).forEach(k => { secoes[k] = Object.assign({}, c.secoesPadrao[k], (ni.secoes || {})[k]); });
          SIM.render({ secoes, fotos: ni.fotos, layout: c.modelos[m].layout, nichoId: n, visual: ni.visual[m], cor: ni.cores[0], negocio: ex.negocio, titulo: ex.titulo, subtitulo: ex.subtitulo, sobre: ex.sobre, servicos: ex.servicos, whats: '(11) 99999-9999', insta: '@seunegocio', endereco: 'Rua Exemplo, 123 – Centro', horario: ex.horario, acao: c.acoes.find(a => a.id === ni.acaoPadrao), destaques: ex.destaques, iconesServicos: ex.iconesServicos, iconeNicho: ni.icone, rotuloTopo: ex.rotuloTopo, pagina: ni.paginaInstitucional }, c.fontes);
        }, [n, m]);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(700);
        const lazy = await page.evaluate(() => ({ hero: document.querySelector('.ph-hero img') && document.querySelector('.ph-hero img').loading, resto: Array.from(document.querySelectorAll('.ph.foto:not(.ph-hero) img')).every(i => i.loading === 'lazy') }));
        ok(lazy.hero === 'auto' && lazy.resto, `${n}/${m}/${tela}: topo carrega na hora e o resto com lazy loading`);
        if (m === 'institucional') {
          const tits = await page.evaluate(() => Array.from(document.querySelectorAll('h2')).map(h => h.textContent.trim().toLowerCase()));
          const esperado = { advocacia: ['nosso escritório', 'agende uma reunião'], oficina: ['nossa estrutura', 'do diagnóstico à entrega do carro'], moveis: ['projetos entregues'], saude: ['agende sua consulta'], academia: ['nosso espaço'] }[n] || [];
          ok(tits[0] === 'quem somos' && esperado.every(t => tits.includes(t)), `${n}/${tela}: títulos de seção do nicho ${esperado.join(', ')}`);
        }
        await page.evaluate(() => { SIM.revelarTudo(); });
        await page.waitForFunction(() => Array.from(document.images).every(i => i.complete), null, { timeout: 15000 }).catch(() => {});
        const fotos = await page.evaluate(() => { const l = Array.from(document.querySelectorAll('.ph.foto img')); return { total: l.length, ok: l.filter(i => i.naturalWidth > 0).length, selos: document.querySelectorAll('.ph.foto .selo').length }; });
        ok(fotos.total > 0 && fotos.ok === fotos.total, `${n}/${m}/${tela}: fotos carregadas (${fotos.ok}/${fotos.total})`);
        ok(fotos.selos === fotos.total, `${n}/${m}/${tela}: selo "Foto ilustrativa" em cada foto`);
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        ok(sobra <= 0, `${n}/${m}/${tela}: sem rolagem horizontal (${sobra})`);
        if (m === 'institucional') {
          const sec = await page.evaluate(() => ['#hd', '.confianca', '#sobre', '#servicos', '#processo', '.numeros', '#depoimentos', '#galeria', '#faq', '.chamada', '#contato', '.ft', '.wa-flut'].filter(s => !document.querySelector(s)));
          ok(sec.length === 0, `${n}/${tela}: todas as seções do Institucional ${sec.join(',')}`);
          ok(await page.locator('.depo .exemplo').count() === 3 && await page.locator('.faq-it').count() === 4, `${n}/${tela}: 3 depoimentos de exemplo e 4 perguntas`);
          await page.click('.faq-it summary');
          ok(await page.evaluate(() => document.querySelector('.faq-it').open), `${n}/${tela}: pergunta abre`);
          await page.evaluate(() => window.scrollTo(0, 600));
          await page.waitForTimeout(150);
          ok(await page.evaluate(() => document.getElementById('hd').classList.contains('solido')), `${n}/${tela}: cabeçalho fica sólido ao rolar`);
          if (tela === 'cel') {
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.click('.burger');
            await page.waitForTimeout(500);
            ok(await page.evaluate(() => document.getElementById('site').classList.contains('menu-on')), `${n}: menu do celular abre`);
            await page.screenshot({ path: `${OUT}modelo-${n}-${m}-cel-menu.png` });
            await page.click('.pm-x');
            await page.waitForTimeout(300);
            ok(!(await page.evaluate(() => document.getElementById('site').classList.contains('menu-on'))), `${n}: menu do celular fecha`);
          }
          await page.evaluate(() => { window.scrollTo(0, 0); SIM.revelarTudo(); });
          await page.waitForTimeout(900);
        }
        await page.screenshot({ path: `${OUT}modelo-${n}-${m}-${tela}.png`, fullPage: true });
      }
    }
    ok(errosP.length === 0, `prévias sem erros de JavaScript (${tela}) ${JSON.stringify(errosP)}`);
    await page.close();
  }
  console.log('\nTUDO OK');
} finally { await browser.close(); }
