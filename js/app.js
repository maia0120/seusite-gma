/* =====================================================================
   SIMULADOR DE SITE · lógica
   Tudo roda no navegador: sem login, sem banco e sem backend.
   O conteúdo (nichos, textos, modelos) fica em js/nichos.js.
   ===================================================================== */
(function () {
  'use strict';

  var CFG = window.SIM_CONFIG;
  var NICHOS = CFG.nichos;
  var TOTAL = CFG.etapas.length;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ic = window.icone;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slug(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '').slice(0, 30);
  }
  function porId(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }

  /* ------------------------------------------------------------------
     ESTADO (formato em js/site-dados.js)
     ------------------------------------------------------------------ */
  var GS = window.GMASite, GP = window.GMAProjeto;
  function estadoVazio() { return GS.estadoVazio(); }
  var S = estadoVazio();
  var nichoVitrine = NICHOS[0].id;   /* nicho mostrado antes de a pessoa escolher */
  var modoShare = false;
  var dadosShare = null;
  /* Combo site + cardápio: ?combo=cardapio (etapa 1 de 2) */
  var COMBO = new URLSearchParams(location.search).get('combo') === 'cardapio';

  function nichoAtual() { return GS.nichoDe(S, CFG, nichoVitrine); }
  function modelosDoNicho(n) { return GS.modelosDoNicho(n, CFG); }
  function modeloAtual(n) { return GS.modeloDe(S, CFG, n || nichoAtual()); }
  function acaoAtual(n) { return GS.acaoDe(S, CFG, n || nichoAtual()); }
  function corAtual(n) { return GS.corDe(S, n || nichoAtual()); }
  function precoModelo(k) { return GS.precoModelo(k); }

  /* ------------------------------------------------------------------
     SALVAR NO APARELHO
     ------------------------------------------------------------------ */
  var tSalvar;
  function salvar() {
    if (modoShare) return;
    clearTimeout(tSalvar);
    tSalvar = setTimeout(function () {
      try {
        localStorage.setItem(chaveRascunho(), JSON.stringify(S));
        $('#salvo').textContent = 'Salvo automaticamente neste aparelho.';
      } catch (e) { /* modo privado: segue sem salvar */ }
    }, 350);
  }
  function salvarAgora() {
    if (modoShare) return;
    clearTimeout(tSalvar);
    try { localStorage.setItem(chaveRascunho(), JSON.stringify(S)); } catch (e) {}
  }
  function chaveRascunho() { return CFG.chaveRascunho + (COMBO ? '-combo' : ''); }
  function carregarRascunho() {
    try {
      var d = JSON.parse(localStorage.getItem(chaveRascunho()) || 'null');
      if (d && typeof d === 'object') { S = Object.assign(estadoVazio(), d); S.textos = limparTextos(S.textos); return true; }
    } catch (e) {}
    return false;
  }

  /* ------------------------------------------------------------------
     LINK DA PRÉVIA (dados compactados na própria URL, com lz-string)
     ------------------------------------------------------------------ */
  function codificar(st) { return GS.codificar(st, CFG); }
  function decodificar(txt) { return GS.decodificar(txt, CFG); }
  function limparTextos(o) { return GS.limparTextos(o); }
  function linkPrevia() {
    var base = CFG.urlPublica || (location.origin + location.pathname);
    if (base.indexOf('file:') === 0 || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) base = location.origin + location.pathname;
    return base.replace(/index\.html$/, '') + '#d=' + codificar(S);
  }

  /* ------------------------------------------------------------------
     DADOS PARA A PRÉVIA (campo vazio = exemplo do nicho)
     ------------------------------------------------------------------ */
  function dadosPrevia(st) { return GS.dados(st || S, CFG, nichoVitrine); }

  /* Campos que já existem no formulário: a edição na prévia atualiza o campo */
  var CAMPO_DO_TEXTO = { negocio: 'negocio', titulo: 'titulo', subtitulo: 'subtitulo', sobre: 'sobre', whats: 'whats', insta: 'insta', endereco: 'endereco', horario: 'horario' };
  window.__editarTexto = function (caminho, valor, fim) {
    if (modoShare) return;
    var m;
    if (CAMPO_DO_TEXTO[caminho]) {
      var k = CAMPO_DO_TEXTO[caminho];
      S[k] = k === 'insta' ? valor.replace(/^@+/, '') : valor;
      var el = document.getElementById(k); if (el) el.value = S[k];
    } else if (caminho === 'rotuloTopo' && nichoAtual().outro) {
      S.ramo = valor; $('#ramo').value = valor;
    } else if ((m = caminho.match(/^servicos\.(\d+)\.(nome|desc|preco)$/))) {
      var cheios = S.servicos.filter(function (s) { return s.nome || s.desc || s.preco; });
      if (!cheios.length) { S.servicos = copia(nichoAtual().exemplo.servicos); cheios = S.servicos.slice(); }
      var alvo = cheios[+m[1]];
      if (alvo) { alvo[m[2]] = valor; S.servEditados = true; if (fim) montarServicos(); }
    } else {
      S.textos[caminho] = valor;
    }
    mostrarDesfazer();
    salvar();
    if (fim) agendar();
  };
  function mostrarDesfazer() { $('#btnDesfazerTextos').hidden = !Object.keys(S.textos || {}).length; }
  var editandoTextos = false;
  function setEditarTextos(on) {
    editandoTextos = on;
    var b = $('#btnEditarTextos');
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = on ? ic('check') + '<span class="rot">Concluir</span>' : ic('pencil') + '<span class="rot">Editar textos</span>';
    b.classList.toggle('on', on);
    var w = frame.contentWindow;
    if (previaPronta && w && w.SIM && w.SIM.editar) { w.__ed = on; w.SIM.editar(on); }
  }

  /* ------------------------------------------------------------------
     PRÉVIA (iframe) · renderização leve: 1 vez por quadro
     ------------------------------------------------------------------ */
  var frame = $('#frame'), previaPronta = false, quadro = 0, secPendente = null;
  window.__previaPronta = function () { previaPronta = true; renderAgora(); };
  frame.addEventListener('load', function () { if (frame.contentWindow && frame.contentWindow.SIM) window.__previaPronta(); });
  try { if (frame.contentWindow && frame.contentWindow.SIM) previaPronta = true; } catch (e) {}

  function agendar() {
    if (quadro) return;
    quadro = requestAnimationFrame(function () { quadro = 0; renderAgora(); });
  }
  function renderAgora() {
    if (!previaPronta) return;
    var w = frame.contentWindow;
    if (!w || !w.SIM) return;
    var d = modoShare ? dadosPrevia(dadosShare) : dadosPrevia();
    w.SIM.render(d, CFG.fontes);
    if (w.SIM.editar && !modoShare && editandoTextos !== !!w.__ed) { w.__ed = editandoTextos; w.SIM.editar(editandoTextos); }
    $('#urlFake').textContent = 'www.' + (slug(d.negocio) || 'seunegocio') + '.com.br';
    if (secPendente) { w.SIM.irPara(secPendente); secPendente = null; }
  }
  function previaIrPara(sec) {
    if (!sec) return;
    if (previaPronta && frame.contentWindow.SIM) frame.contentWindow.SIM.irPara(sec);
    else secPendente = sec;
  }

  /* Celular x computador, com escala para caber no painel */
  var disp = window.innerWidth > 900 ? 'computador' : 'celular';
  var palco = $('#palco'), moldura = $('#moldura');
  function ajustar() {
    var W = palco.clientWidth, H = palco.clientHeight;
    if (!W || !H) return;
    var pad = W < 520 ? 0 : 24, barra = 34, s, w0, h0;
    moldura.classList.remove('celular', 'nua');
    if (emMini()) {
      /* miniatura no canto: o site de celular inteiro, reduzido */
      moldura.classList.add('nua');
      s = W / 390;
      frame.style.width = '390px'; frame.style.height = Math.ceil(H / s) + 'px';
      moldura.style.left = '0px'; moldura.style.top = '0px';
    } else if (disp === 'celular' && W < 520) {
      /* no próprio celular: a prévia ocupa a tela toda */
      moldura.classList.add('nua');
      w0 = W; h0 = H; s = 1; pad = 0;
      frame.style.width = w0 + 'px'; frame.style.height = h0 + 'px';
      moldura.style.left = '0px'; moldura.style.top = '0px';
    } else if (disp === 'celular') {
      moldura.classList.add('celular');
      w0 = 390 + 24; h0 = 800 + 24;
      s = Math.min(1, (W - pad * 2) / w0, (H - pad * 2) / h0);
      frame.style.width = '390px'; frame.style.height = '800px';
      moldura.style.left = Math.max(0, (W - w0 * s) / 2) + 'px';
      moldura.style.top = Math.max(pad, (H - h0 * s) / 2) + 'px';
    } else {
      pad = W < 520 ? 10 : pad;
      w0 = Math.max(1200, W - pad * 2);
      s = Math.min(1, (W - pad * 2) / w0);
      var hDisp = (H - pad * 2) / s;
      frame.style.width = w0 + 'px'; frame.style.height = Math.max(200, hDisp - barra - 2) + 'px';
      moldura.style.left = Math.max(0, (W - w0 * s) / 2) + 'px';
      moldura.style.top = pad + 'px';
    }
    moldura.style.transform = 'scale(' + s + ')';
  }
  function setDisp(d) {
    disp = d;
    $$('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.disp === d)); });
    ajustar();
  }
  if (window.ResizeObserver) new ResizeObserver(ajustar).observe(palco);
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && document.body.classList.contains('ver-previa')) fecharPrevia(true);
    ajustar();
  });

  /* Miniatura do site (celular, durante as etapas): arrasta para qualquer canto,
     minimiza numa bolinha; posição e estado ficam guardados durante a sessão */
  function emMini() {
    var b = document.body.classList;
    return window.innerWidth <= 900 && b.contains('em-etapas') && !b.contains('ver-previa') && !b.contains('modo-share') && !b.contains('mini-off');
  }
  var mini = { canto: 'tr', min: false };
  try { var m0 = JSON.parse(sessionStorage.getItem('gma-simulador-mini') || '{}'); if (/^[tb][lr]$/.test(m0.canto)) mini.canto = m0.canto; mini.min = m0.min === true; } catch (e) {}
  function guardarMini() { try { sessionStorage.setItem('gma-simulador-mini', JSON.stringify(mini)); } catch (e) {} }
  function setMini(on) {
    mini.min = !on; guardarMini();
    document.body.classList.toggle('mini-off', !on);
    ajustar(); if (on) agendar();
  }
  function setCanto(c) { mini.canto = c; guardarMini(); document.body.dataset.canto = c; }
  /* arrastar: segue o dedo e, ao soltar, gruda no canto mais próximo */
  var arrastou = false;
  function arrastavel(alca, alvo) {
    var ini = null;
    alca.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      arrastou = false;
      ini = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
    });
    alca.addEventListener('pointermove', function (e) {
      if (!ini || e.pointerId !== ini.id) return;
      var dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (!ini.on && Math.abs(dx) + Math.abs(dy) < 8) return;
      if (!ini.on) { ini.on = true; try { alca.setPointerCapture(e.pointerId); } catch (er) {} document.body.classList.add('arrastando'); }
      alvo().style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      e.preventDefault();
    });
    function soltar(e) {
      if (!ini || e.pointerId !== ini.id) return;
      var el = alvo();
      if (ini.on) {
        var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        el.style.transform = '';
        document.body.classList.remove('arrastando');
        setCanto((cy < window.innerHeight / 2 ? 't' : 'b') + (cx < window.innerWidth / 2 ? 'l' : 'r'));
        arrastou = true; setTimeout(function () { arrastou = false; }, 600);
      }
      ini = null;
    }
    alca.addEventListener('pointerup', soltar);
    alca.addEventListener('pointercancel', soltar);
  }

  /* Prévia em tela cheia no celular */
  function abrirPrevia() {
    document.body.classList.add('ver-previa');
    if (window.innerWidth <= 900 && disp !== 'celular') setDisp('celular');
    try { history.pushState({ previa: 1 }, ''); } catch (e) {}
    ajustar(); agendar();
  }
  function fecharPrevia(semVoltar) {
    if (!document.body.classList.contains('ver-previa')) return;
    document.body.classList.remove('ver-previa');
    if (!semVoltar && history.state && history.state.previa) history.back();
  }
  window.addEventListener('popstate', function () { document.body.classList.remove('ver-previa'); });

  /* ------------------------------------------------------------------
     FORMULÁRIO · partes geradas a partir da configuração
     ------------------------------------------------------------------ */
  var form = $('#f');

  function precoTxt(v) { return 'R$ ' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  /* Aviso de valor da etapa Finalizar: muda conforme o modelo escolhido */
  function atualizarAviso() {
    var k = modeloAtual(), m = CFG.modelos[k] || {}, pr = precoModelo(k);
    $('#avisoValor').textContent = CFG.avisoValor.replace('{modelo}', m.nome || '').replace('{preco}', pr ? String(pr).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '');
    montarRevisao();
  }

  /* texto sem acentos, minúsculo e só com letras e números (para a busca) */
  function normal(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  /* Segmentos agrupados por categoria (nichos.js > categorias) */
  function montarNichos() {
    var cats = (CFG.categorias || []).slice();
    NICHOS.forEach(function (n) { if (!porId(cats, n.categoria)) cats.push({ id: n.categoria || 'outros', nome: 'Outros' }); });
    $('#listaNichos').innerHTML = cats.map(function (c) {
      var lista = NICHOS.filter(function (n) { return (n.categoria || 'outros') === c.id; });
      if (!lista.length) return '';
      return '<section class="grupo" data-cat="' + esc(c.id) + '"><h3 class="grupo-tit">' + esc(c.nome) + '</h3><div class="opts">' +
        lista.map(function (n) {
          var chave = normal(n.nome + ' ' + n.curto + ' ' + n.descricao + ' ' + (n.busca || '') + ' ' + c.nome);
          return '<div class="op' + (n.outro ? ' op-outro' : '') + '" data-busca="' + chave + '"><input type="radio" name="nicho" id="n-' + n.id + '" value="' + n.id + '">' +
            '<label for="n-' + n.id + '"><span class="o-ic">' + ic(n.icone) + '</span><span><b>' + esc(n.curto) + '</b><small>' + esc(n.descricao) + '</small></span></label></div>';
        }).join('') + '</div></section>';
    }).join('');
    $('#icBusca').innerHTML = ic('search');
  }
  /* Busca: compara sem acentos e sem espaços; "Meu segmento não está aqui" fica sempre visível */
  function filtrarNichos() {
    var termos = String($('#buscaNicho').value || '').split(/\s+/).map(normal).filter(Boolean);
    var achou = 0;
    $$('#listaNichos .op').forEach(function (op) {
      var ok = !termos.length || termos.every(function (t) { return op.dataset.busca.indexOf(t) > -1; });
      if (ok && !op.classList.contains('op-outro')) achou++;
      op.hidden = !ok && !op.classList.contains('op-outro');
    });
    $$('#listaNichos .grupo').forEach(function (g) { g.hidden = !g.querySelector('.op:not([hidden])'); });
    $('#semNicho').hidden = !termos.length || achou > 0;
  }
  function mostrarRamo() {
    var n = porId(NICHOS, S.nicho);
    $('#qRamo').hidden = !(n && n.outro);
  }
  function montarChips(id, nome, lista) {
    $(id).innerHTML = lista.map(function (o, i) {
      var v = typeof o === 'string' ? o : o.id, r = typeof o === 'string' ? o : o.rotulo;
      var icn = typeof o === 'string' ? '' : ic(o.icone);
      return '<input type="radio" name="' + nome + '" id="' + nome + i + '" value="' + esc(v) + '"><label for="' + nome + i + '">' + icn + esc(r) + '</label>';
    }).join('');
  }
  function montarModelos() {
    var n = nichoAtual();
    $('#listaModelos').innerHTML = modelosDoNicho(n).map(function (k) {
      var m = CFG.modelos[k], v = n.visual[k] || {};
      var thumb = m.layout === 'direto'
        ? '<span class="m-thumb dir" aria-hidden="true"><i class="t-nav"></i><i></i><i></i><i></i><i></i></span>'
        : '<span class="m-thumb inst" aria-hidden="true"><i class="t-nav"></i><span class="t-row"><span class="t-col"><i></i><i></i><i></i></span><i class="t-img"></i></span></span>';
      return '<div><input type="radio" name="modelo" id="m-' + k + '" value="' + k + '">' +
        '<label for="m-' + k + '"><span class="m-head">' + thumb + '<span><b>Modelo ' + esc(m.nome) + ' <span class="m-sel">Selecionado</span></b><small>' + esc(m.resumo) + '</small>' + (precoModelo(k) ? '<span class="m-preco">A partir de ' + precoTxt(precoModelo(k)) + '</span>' : '') + '</span></span>' +
        '<dl class="m-info"><div><dt>Como é</dt><dd>' + esc(v.comoE || m.comoE) + '</dd></div>' +
        '<div><dt>Indicado para</dt><dd>' + esc(v.paraQuem || m.paraQuem) + '</dd></div>' +
        '<div><dt>O que prioriza</dt><dd>' + esc(v.prioriza || m.prioriza) + '</dd></div></dl></label></div>';
    }).join('');
  }
  function montarCores() {
    var n = nichoAtual(), cor = corAtual(n);
    var h = n.cores.map(function (c, i) {
      var claro = (function (x) { var v = parseInt(x.slice(1), 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) > 160; })(c);
      return '<input type="radio" name="cor" id="c' + i + '" value="' + c + '"><label for="c' + i + '" style="background:' + c + ';color:' + (claro ? '#111' : '#fff') + '" title="' + c + '"><span class="sr" hidden>Cor ' + c + '</span>' + ic('check') + '</label>';
    }).join('');
    h += '<label class="cor-perso" id="corPersoBox"><input type="color" id="corPerso" value="' + cor + '" aria-label="Escolher outra cor"><span>Personalizada</span><code id="corHex"></code></label>';
    $('#listaCores').innerHTML = h;
    marcarCor();
  }
  function marcarCor() {
    var n = nichoAtual(), cor = corAtual(n);
    $$('#listaCores input[name=cor]').forEach(function (r) { r.checked = !S.corPerso && r.value.toLowerCase() === cor.toLowerCase(); });
    var perso = S.corPerso || n.cores.indexOf(cor) < 0;
    $('#corPersoBox').classList.toggle('on', perso);
    $('#corHex').textContent = perso ? cor.toUpperCase() : '';
    if (perso) $('#corPerso').value = cor;
  }
  function montarDicas() {
    var n = nichoAtual(), ex = n.exemplo, d = n.dicas;
    $('#dicaNegocio').textContent = d.negocio;
    $('#negocio').placeholder = 'Ex.: ' + ex.negocio;
    $('#dicaTitulo').textContent = d.titulo;
    $('#dicaSubtitulo').textContent = d.subtitulo;
    $('#dicaSobre').textContent = d.sobre;
    $('#exTitulo').textContent = 'Ex.: ' + ex.titulo;
    $('#exSubtitulo').textContent = 'Ex.: ' + ex.subtitulo;
    $('#exSobre').textContent = 'Ex.: ' + ex.sobre;
    $('#titulo').placeholder = 'Escreva o seu título';
    $('#subtitulo').placeholder = 'Escreva o seu subtítulo';
    $('#sobre').placeholder = 'Conte sobre o seu negócio';
    $('#horario').placeholder = 'Ex.: ' + ex.horario;
    $('#dicaServicos').textContent = d.servicos + ' Já deixamos 3 exemplos do seu segmento: edite, apague ou adicione.';
  }
  function montarServicos() {
    var so1 = S.servicos.length <= 1;
    $('#listaServicos').innerHTML = S.servicos.map(function (s, i) {
      return '<div class="serv" data-i="' + i + '">' +
        '<div class="serv-top"><b>Serviço ' + (i + 1) + '</b>' + (so1 ? '' : '<button class="rm" type="button" data-rm="' + i + '">' + ic('trash') + 'Remover</button>') + '</div>' +
        '<input class="field" data-k="nome" maxlength="60" placeholder="Nome do serviço" aria-label="Nome do serviço ' + (i + 1) + '" value="' + esc(s.nome) + '">' +
        '<div class="serv-row"><textarea class="field" data-k="desc" maxlength="160" placeholder="Descrição curta" aria-label="Descrição do serviço ' + (i + 1) + '">' + esc(s.desc) + '</textarea>' +
        '<input class="field" data-k="preco" maxlength="40" placeholder="Preço (opcional)" aria-label="Preço do serviço ' + (i + 1) + '" value="' + esc(s.preco) + '"></div>' +
      '</div>';
    }).join('');
    var b = $('#btnAddServ');
    b.disabled = S.servicos.length >= CFG.maxServicos;
    b.innerHTML = ic('plus') + (b.disabled ? 'Limite de ' + CFG.maxServicos + ' serviços' : 'Adicionar serviço');
  }
  function marcarRadios() {
    var n = nichoAtual();
    $$('input[name=nicho]').forEach(function (r) { r.checked = r.value === S.nicho; });
    $$('input[name=modelo]').forEach(function (r) { r.checked = r.value === modeloAtual(n); });
    $$('input[name=acao]').forEach(function (r) { r.checked = r.value === acaoAtual(n).id; });
    $$('input[name=fotos]').forEach(function (r) { r.checked = r.value === S.fotos; });
    $$('input[name=prazo]').forEach(function (r) { r.checked = r.value === S.prazo; });
  }
  var CAMPOS = ['ramo', 'negocio', 'titulo', 'subtitulo', 'sobre', 'whats', 'insta', 'endereco', 'horario', 'extras', 'obs', 'nome'];
  function preencher() {
    CAMPOS.forEach(function (k) { var el = document.getElementById(k); if (el) el.value = S[k] || ''; });
    montarModelos(); montarCores(); montarDicas(); montarServicos(); marcarRadios(); atualizarAviso(); mostrarRamo();
  }

  /* Troca de nicho: textos de exemplo, cor e serviços do novo segmento */
  function setNicho(id, perguntar) {
    var novo = porId(NICHOS, id);
    if (!novo || S.nicho === id) return;
    var antigo = porId(NICHOS, S.nicho);
    if (!S.corPerso && (!S.cor || !antigo || antigo.cores.indexOf(S.cor) > -1)) S.cor = novo.cores[0];
    if (antigo && S.acao === antigo.acaoPadrao) S.acao = '';
    var trocar = !S.servEditados || !S.servicos.length;
    if (!trocar && perguntar) trocar = window.confirm('Quer trocar também os serviços pelos exemplos de "' + novo.curto + '"?\n\nOK = trocar · Cancelar = manter os que você escreveu');
    if (trocar) { S.servicos = copia(novo.exemplo.servicos); S.servEditados = false; }
    if (Object.keys(S.textos || {}).length) { S.textos = {}; mostrarDesfazer(); toast('Os textos alterados no site voltaram ao exemplo do novo segmento.'); }
    S.nicho = id;
    if (modelosDoNicho(novo).indexOf(S.modelo) < 0) S.modelo = modelosDoNicho(novo)[0];
    montarModelos(); montarCores(); montarDicas(); montarServicos(); marcarRadios(); atualizarAviso(); mostrarRamo();
    $('#errNicho').classList.remove('on');
  }

  /* ------------------------------------------------------------------
     ETAPAS
     ------------------------------------------------------------------ */
  var SECAO_DA_ETAPA = { 1: 'topo', 2: 'topo', 3: 'topo', 4: 'topo', 5: 'servicos', 6: 'contato' };
  function montarProgresso() {
    $('#progBar').innerHTML = CFG.etapas.map(function (nome, i) {
      return '<li><button type="button" data-ir="' + (i + 1) + '" aria-label="Etapa ' + (i + 1) + ': ' + esc(nome) + '"><i></i><span>' + esc(nome) + '</span></button></li>';
    }).join('');
  }
  function atualizarProgresso() {
    var e = S.etapa;
    $('#progTxt').textContent = 'Etapa ' + e + ' de ' + TOTAL;
    $('#progNome').textContent = CFG.etapas[e - 1];
    $$('#progBar button').forEach(function (b) {
      var i = +b.dataset.ir;
      b.classList.toggle('atual', i === e);
      b.classList.toggle('feito', i < e || i <= S.maxEtapa);
      b.disabled = i > S.maxEtapa;
      if (i === e) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }
  function irPara(e, semRolar) {
    S.etapa = Math.max(0, Math.min(TOTAL, e));
    if (S.etapa > S.maxEtapa) S.maxEtapa = S.etapa;
    var intro = S.etapa === 0;
    if (!$('#formGab').hidden) { $('#formGab').hidden = true; document.body.classList.remove('em-form'); }
    document.body.classList.toggle('em-etapas', !intro);
    $('#intro').hidden = !intro;
    $('#wizard').hidden = intro;
    if (!intro) {
      $$('.etapa').forEach(function (f) { f.classList.toggle('on', +f.dataset.step === S.etapa); });
      atualizarProgresso();
      $('#btnVoltar').innerHTML = ic('back') + 'Voltar';
      $('#btnProximo').innerHTML = 'Próximo' + ic('arrow');
      $('#btnProximo').hidden = S.etapa === TOTAL;
      previaIrPara(SECAO_DA_ETAPA[S.etapa]);
    }
    if (!semRolar) window.scrollTo({ top: 0, behavior: 'auto' });
    salvar();
  }
  function validarEtapa(e) {
    if (e === 1 && !S.nicho) { $('#errNicho').classList.add('on'); return false; }
    if (e === 1 && nichoAtual().outro && !S.ramo.trim()) {
      var qr = $('#qRamo'); qr.classList.add('bad'); $('#ramo').focus(); return false;
    }
    if (e === 3 && !S.negocio.trim()) {
      var q = $('#negocio').closest('.q'); q.classList.add('bad'); $('#negocio').focus(); return false;
    }
    if (e === 6 && COMBO && !GP.telOk(S.whats)) {
      var qw = $('#whats').closest('.q'); qw.classList.add('bad'); $('#whats').focus(); return false;
    }
    return true;
  }

  /* ------------------------------------------------------------------
     ENVIO PELO WHATSAPP
     ------------------------------------------------------------------ */
  function linha(rotulo, v) { v = String(v || '').trim(); return v ? '*' + rotulo + ':* ' + v + '\n' : ''; }
  function mensagem(link) {
    var n = nichoAtual(), m = CFG.modelos[modeloAtual(n)];
    var t = 'Olá, Gabriel! Montei a prévia do meu site no simulador:\n\n';
    t += linha('Nome', S.nome) + linha('Negócio', S.negocio) + linha('Segmento', n.outro ? 'Outro: ' + (S.ramo.trim() || 'não informado') : n.nome) + linha('Modelo', m.nome + (precoModelo(modeloAtual(n)) ? ' (a partir de ' + precoTxt(precoModelo(modeloAtual(n))) + ')' : '')) + linha('Cor principal', corAtual(n).toUpperCase());
    var textos = linha('Título', S.titulo) + linha('Subtítulo', S.subtitulo) + linha('Sobre o negócio', S.sobre);
    t += '\n' + (textos || '*Textos:* usei os textos de exemplo por enquanto\n');
    var sv = S.servicos.filter(function (s) { return s.nome || s.desc; });
    if (sv.length) {
      t += '\n*Serviços:*\n' + sv.map(function (s) {
        return '• ' + (s.nome || 'Serviço') + (s.desc ? ' – ' + s.desc : '') + (s.preco ? ' (' + s.preco + ')' : '');
      }).join('\n') + '\n';
    }
    t += '\n' + linha('WhatsApp', S.whats) + linha('Instagram', S.insta ? '@' + S.insta.replace(/^@+/, '') : '') + linha('Endereço', S.endereco) + linha('Horário', S.horario) + linha('No site o cliente deve', acaoAtual(n).rotulo);
    t += '\n' + linha('Logo e fotos', S.fotos) + linha('Recursos a mais', S.extras) + linha('Prazo', S.prazo) + linha('Mais informações', S.obs);
    var tx = Object.keys(S.textos || {});
    if (tx.length) {
      t += '\n*Outros textos alterados no site (' + tx.length + '):*\n' + tx.slice(0, 20).map(function (k) {
        var v = S.textos[k] || '(apagado)';
        return '• ' + rotuloTexto(k) + ': ' + (v.length > 110 ? v.slice(0, 107) + '...' : v);
      }).join('\n') + (tx.length > 20 ? '\n• e mais ' + (tx.length - 20) + ' (todos estão no link da prévia)' : '') + '\n';
    }
    t += '\n' + linha('Caminho', 'Eu monto do meu jeito') + linha('Sobre o valor', 'modelo ' + m.nome + (precoModelo(modeloAtual(n)) ? ' a partir de ' + precoTxt(precoModelo(modeloAtual(n))) : '') + '; ' + CFG.avisoEdicaoResumo);
    t += '\n*Ver a prévia:* ' + link;
    t += '\n\n' + GP.CONFIG.textos.lembreteRevisao + '\n\n' + GP.CONFIG.textos.lembreteFotos + ' 📸';
    return t.replace(/\n{3,}/g, '\n\n').trim();
  }
  function rotuloTexto(k) {
    var p = k.split('.'), n = function (i) { return +p[i] + 1; };
    var SEC = { sobre: 'Quem somos', servicos: 'Serviços', processo: 'Como funciona', depoimentos: 'Depoimentos', galeria: 'Galeria', faq: 'Perguntas', contato: 'Contato' };
    var PARTE = { eyebrow: 'chamada pequena', titulo: 'título', texto: 'texto', curto: 'título' };
    if (p[0] === 'secoes') return 'Seção ' + (SEC[p[1]] || p[1]) + ' (' + (PARTE[p[2]] || p[2]) + ')';
    if (p[0] === 'destaques') return 'Destaque ' + n(1);
    if (p[0] === 'acao') return 'Texto do botão principal';
    if (p[0] === 'rotuloTopo') return 'Etiqueta do topo';
    if (p[0] === 'fixos') return 'Texto do site (' + p[1] + ')';
    if (p[0] === 'pagina') {
      var G = { diferenciais: 'Diferencial', passos: 'Como funciona, etapa', numeros: 'Número', indicadores: 'Faixa de confiança, item', depoimentos: 'Depoimento', perguntas: 'Pergunta' };
      if (p[1] === 'chamada') return 'Chamada final (' + (p[2] === 'titulo' ? 'título' : 'texto') + ')';
      if (p[1] === 'registro') return 'CNPJ no rodapé';
      if (p[1] === 'perguntas') return (p[3] === 'resposta' ? 'Resposta ' : 'Pergunta ') + n(2);
      return (G[p[1]] || p[1]) + ' ' + n(2) + (p[3] ? ' (' + ({ titulo: 'título', texto: 'texto', valor: 'valor', rotulo: 'legenda', nome: 'nome', cidade: 'cidade' }[p[3]] || p[3]) + ')' : '');
    }
    return k;
  }
  function faltando() {
    var l = [];
    if (!S.negocio.trim()) l.push(['Nome do negócio', 3, 'negocio']);
    if (COMBO && !GP.telOk(S.whats)) l.push(['WhatsApp do negócio', 6, 'whats']);
    if (!S.nome.trim()) l.push(['Seu nome', 7, 'nome']);
    return l;
  }
  function enviar(e) {
    if (e) e.preventDefault();
    var f = faltando(), box = $('#faltam');
    $('#qNome').classList.toggle('bad', !S.nome.trim());
    if (f.length) {
      box.hidden = false;
      box.innerHTML = 'Falta preencher:<ul>' + f.map(function (x) {
        return '<li><button type="button" data-ir="' + x[1] + '" data-foco="' + x[2] + '">' + x[0] + '</button></li>';
      }).join('') + '</ul>';
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    box.hidden = true;
    if (COMBO) { irParaCardapio(linkPrevia()); return; }
    var url = 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(mensagem(linkPrevia()));
    var w = window.open(url, '_blank');
    if (!w) location.href = url;
  }
  /* Combo: segue para o simulador de cardápio levando o link do site */
  function irParaCardapio(link) {
    salvarAgora();
    location.href = GP.endereco('cardapio') + '?site=' + encodeURIComponent(link);
  }
  function copiarLink() {
    var l = linkPrevia();
    var ok = function () { toast('Link da prévia copiado.'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(l).then(ok, function () { window.prompt('Copie o link da prévia:', l); });
    else window.prompt('Copie o link da prévia:', l);
  }
  var tToast;
  function toast(t) {
    var el = $('#toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(tToast); tToast = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }


  /* ------------------------------------------------------------------
     CAMINHOS: "EU MONTO" OU "QUERO QUE O GABRIEL FAÇA DO ZERO"
     ------------------------------------------------------------------ */
  var R = GP.respostasVazias(), cardCaminho = '', formAberto = false;
  function chaveForm() { return chaveRascunho() + '-form'; }
  function planoSite() {
    var s = GP.plano({ comum: COMBO ? 'ambos' : 'site', site: true });
    s.push({ id: 'fim', titulo: 'Para finalizar', campos: ['nome'] });
    return s;
  }
  function montarCaminhos() {
    var menor = GS.menorPreco(), mont = (window.SITE_PRECOS || {}).montagemGMA || 0;
    $('#caminhos').innerHTML = GP.htmlCaminhos({ servico: 'site', precoMonto: menor, precoGabriel: menor ? menor + mont : 0, montagem: mont,
      idMonto: 'btnComecar', idGabriel: 'btnGabriel', rotMonto: 'Montar o meu site', rotGabriel: 'Quero que o Gabriel faça' });
  }
  function salvarForm() {
    try { localStorage.setItem(chaveForm(), JSON.stringify({ r: R, cc: cardCaminho, f: formAberto })); } catch (e) {}
  }
  function carregarForm() {
    try {
      var d = JSON.parse(localStorage.getItem(chaveForm()) || 'null');
      if (d && d.r) { R = GP.normalizarRespostas(d.r); cardCaminho = d.cc === 'gabriel' || d.cc === 'monto' ? d.cc : ''; return !!d.f; }
    } catch (e) {}
    return false;
  }
  function itemSiteGab() { return GS.itemGabriel(R.estilo, CFG); }
  function montarRevisaoForm() {
    var h = GP.htmlRevisao([itemSiteGab()], null, 'Revisão do pedido');
    if (COMBO) h += '<p class="gp-nota">O cardápio e o desconto do combo entram na revisão da etapa 2.</p>';
    $('#fgRevisao').innerHTML = h;
  }
  function atualizarCardCaminho() {
    $$('input[name=cardCaminho]').forEach(function (r) { r.checked = r.value === cardCaminho; });
    var unico = COMBO && cardCaminho === 'gabriel';
    $('#boxUnico').hidden = !unico;
    $('#fg').hidden = unico;
    $('#lnkUnico').href = GP.endereco('cardapio') + '?combo=gabriel#r=' + GP.codificar(GP.compactarRespostas(R));
    $('#btnEnviarGab').innerHTML = COMBO ? 'Continuar para o cardápio' + ic('arrow') : ic('whatsapp') + 'Enviar para o Gabriel';
    $('#fgSendTit').textContent = COMBO ? 'Tudo certo? Agora, o cardápio.' : 'Tudo certo? Envie para o Gabriel.';
    $('#fgSendTx').textContent = COMBO
      ? 'Os dados do negócio já vão preenchidos para o simulador de cardápio. No final, você envia o site e o cardápio juntos, numa mensagem só.'
      : 'O WhatsApp vai abrir com as suas respostas organizadas. É só tocar em enviar.';
  }
  function montarForm() {
    $('#fgCampos').innerHTML = GP.htmlFormulario(planoSite(), R, 'gf-');
    montarRevisaoForm();
    atualizarCardCaminho();
  }
  function abrirForm() {
    formAberto = true; salvarForm();
    document.body.classList.add('em-form');
    document.body.classList.remove('em-etapas');
    $('#intro').hidden = true; $('#wizard').hidden = true; $('#formGab').hidden = false;
    $('#qCardCaminho').hidden = !COMBO;
    $('#formLead').textContent = GP.CONFIG.textos.gabriel + (COMBO ? ' Os dados do negócio que você responder aqui também servem para o cardápio.' : '');
    montarForm();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function fecharForm() {
    formAberto = false; salvarForm();
    document.body.classList.remove('em-form');
    $('#formGab').hidden = true;
    irPara(0);
  }
  function enviarForm(e) {
    if (e) e.preventDefault();
    var sec = planoSite(), f = GP.faltando(sec, R), box = $('#fgFaltam');
    if (COMBO && !cardCaminho) f.unshift({ id: 'cardCaminho', rotulo: 'Como você quer o cardápio' });
    $('#qCardCaminho').classList.toggle('bad', COMBO && !cardCaminho);
    if (f.length) {
      box.hidden = false;
      box.innerHTML = 'Falta preencher:<ul>' + f.map(function (x) { return '<li>' + GP.esc(x.rotulo) + '</li>'; }).join('') + '</ul>';
      if (COMBO && !cardCaminho) $('#qCardCaminho').scrollIntoView({ block: 'center', behavior: 'smooth' });
      else GP.marcarFaltando($('#fgCampos'), f);
      return;
    }
    box.hidden = true;
    GP.formatarInsta(R); salvarForm();
    if (COMBO) {
      /* site feito pelo Gabriel + cardápio montado pela pessoa */
      var projeto = { v: 1, nome: R.nome, site: { caminho: 'gabriel' }, respostas: GP.compactarRespostas(R) };
      location.href = GP.endereco('cardapio') + '?site=' + encodeURIComponent(GP.endereco('site') + '#p=' + GP.codificar(projeto));
      return;
    }
    GP.abrirWhats(GP.mensagem({
      abertura: 'Olá, Gabriel! Quero um site feito por você do zero. Seguem as informações:',
      nome: R.nome, itens: [itemSiteGab()], blocos: GP.resumoRespostas(sec.slice(0, -1), R)
    }));
  }
  /* Revisão no fim do simulador (caminho "Eu monto") */
  function montarRevisao() {
    var el = $('#revisaoSite'); if (!el) return;
    var h = GP.htmlRevisao([GS.itemMonto(S, CFG)], null, 'Revisão do pedido');
    if (COMBO) h += '<p class="gp-nota">O cardápio e o desconto do combo entram na revisão da etapa 2.</p>';
    el.innerHTML = h;
  }
  /* Combo: horários por dia (vão para o cardápio) */
  function prepararCombo() {
    S.combo = true;
    S.horarios = GP.normalizarHorarios(S.horarios);
    document.body.classList.add('gp-em-combo');
    $('#comboBar').hidden = false;
    $('#whatsReq').hidden = false; $('#whatsHint').hidden = false;
    $('#qHorario').hidden = true; $('#qHoras').hidden = false;
    $('#horasCombo').innerHTML = GP.htmlHoras(S.horarios, 'site');
    $('#btnEnviar').innerHTML = 'Continuar para o cardápio' + ic('arrow');
    $('#sendTit').textContent = 'Tudo certo? Agora, o cardápio.';
    $('#sendTx').textContent = 'O seu site fica guardado e o simulador de cardápio abre com o nome, as cores, o WhatsApp, o endereço e os horários já preenchidos. No final, você envia tudo junto.';
    $('#caminhosTit').textContent = 'Como você quer o seu site?';
  }

  /* ------------------------------------------------------------------
     EVENTOS
     ------------------------------------------------------------------ */
  function mascaraTel(v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  montarCaminhos();
  var fg = $('#fg');
  function aoMudarForm(e) {
    var k = GP.lerCampo(e.target, R);
    if (!k) return;
    if (k === 'estilo') montarRevisaoForm();
    if (!$('#fgFaltam').hidden && !GP.faltando(planoSite(), R).length) $('#fgFaltam').hidden = true;
    salvarForm();
  }
  fg.addEventListener('input', aoMudarForm);
  fg.addEventListener('change', function (e) {
    aoMudarForm(e);
    if (e.target.dataset.gp === 'insta') { GP.formatarInsta(R); e.target.value = R.insta; salvarForm(); }
  });
  fg.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gp-copiar-hora]'); if (!b) return;
    if (GP.copiarSegunda(R.horarios)) { montarForm(); salvarForm(); toast('Horário de segunda copiado.'); }
    else toast('Marque a segunda como aberta primeiro.');
  });
  fg.addEventListener('submit', enviarForm);
  $('#listaCardCaminho').addEventListener('change', function (e) {
    if (e.target.name !== 'cardCaminho') return;
    cardCaminho = e.target.value; $('#qCardCaminho').classList.remove('bad');
    atualizarCardCaminho(); salvarForm();
    /* Os dois feitos pelo Gabriel: segue direto para o briefing único (no simulador de cardápio) */
    if (cardCaminho === 'gabriel') setTimeout(function () { if (cardCaminho === 'gabriel') location.href = $('#lnkUnico').href; }, 900);
  });
  $('#lnkUnico').addEventListener('click', function () { salvarForm(); this.href = GP.endereco('cardapio') + '?combo=gabriel#r=' + GP.codificar(GP.compactarRespostas(R)); });
  $('#btnFormVoltar').innerHTML = ic('back') + 'Voltar';
  $('#btnFormVoltar').addEventListener('click', fecharForm);
  $('#btnGabriel').addEventListener('click', abrirForm);

  form.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.gpHora && S.horarios) {
      GP.lerHora(t, S.horarios); agendar(); salvar(); return;
    }
    if (t.id === 'buscaNicho') { filtrarNichos(); return; }
    var q = t.closest('.q'); if (q) q.classList.remove('bad');
    var serv = t.closest('.serv');
    if (serv) {
      var s = S.servicos[+serv.dataset.i];
      if (s) { s[t.dataset.k] = t.value; S.servEditados = true; }
    } else if (t.id === 'corPerso') {
      S.cor = t.value; S.corPerso = true; marcarCor();
    } else if (t.type === 'radio') {
      if (t.name === 'nicho') setNicho(t.value, true);
      else if (t.name === 'modelo') { S.modelo = t.value; atualizarAviso(); }
      else if (t.name === 'cor') { S.cor = t.value; S.corPerso = false; marcarCor(); }
      else if (t.name === 'acao') S.acao = t.value;
      else S[t.name] = t.value;
    } else if (CAMPOS.indexOf(t.name) > -1) {
      if (t.name === 'whats') { var p = t.value; t.value = mascaraTel(p); }
      S[t.name] = t.value;
    }
    if (!$('#faltam').hidden && !faltando().length) $('#faltam').hidden = true;
    agendar(); salvar();
  });
  form.addEventListener('change', function (e) {
    if (e.target.dataset && e.target.dataset.gpHora && S.horarios) { GP.lerHora(e.target, S.horarios); agendar(); salvar(); return; }
    if (e.target.name === 'insta' && S.insta.trim()) { S.insta = '@' + S.insta.trim().replace(/^@+/, '').replace(/\s+/g, ''); e.target.value = S.insta; agendar(); salvar(); }
  });
  form.addEventListener('focusin', function (e) {
    /* teclado aberto no celular: a miniatura vira bolinha para não tapar o campo */
    if (e.target.matches('textarea, input:not([type]), input[type=text], input[type=tel], input[type=email], input[type=url], input[type=search], input[type=number]') && emMini()) setMini(false);
    var q = e.target.closest('[data-sec]');
    if (q) previaIrPara(q.dataset.sec);
    else if (e.target.closest('.serv')) previaIrPara('servicos');
  });
  form.addEventListener('submit', enviar);
  $('#buscaNicho').addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.gpCopiarHora && S.horarios) {
      if (GP.copiarSegunda(S.horarios)) { $('#horasCombo').innerHTML = GP.htmlHoras(S.horarios, 'site'); agendar(); salvar(); toast('Horário de segunda copiado.'); }
      else toast('Marque a segunda como aberta primeiro.');
    } else if (b.dataset.usar) {
      var k = b.dataset.usar, el = document.getElementById(k);
      el.value = S[k] = nichoAtual().exemplo[k]; agendar(); salvar(); el.focus();
    } else if (b.dataset.rm != null) {
      S.servicos.splice(+b.dataset.rm, 1); S.servEditados = true; montarServicos(); agendar(); salvar();
    } else if (b.id === 'btnAddServ') {
      if (S.servicos.length >= CFG.maxServicos) return;
      S.servicos.push({ nome: '', desc: '', preco: '' }); S.servEditados = true; montarServicos(); agendar(); salvar();
      var campos = $$('#listaServicos .serv:last-child .field'); if (campos[0]) campos[0].focus();
    } else if (b.dataset.ir) {
      irPara(+b.dataset.ir);
      var foco = b.dataset.foco && document.getElementById(b.dataset.foco);
      if (foco) setTimeout(function () { foco.focus(); foco.closest('.q').classList.add('bad'); }, 60);
    } else if (b.id === 'btnCopiar') copiarLink();
  });

  $('#progBar').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-ir]'); if (b && !b.disabled) irPara(+b.dataset.ir);
  });
  $('#btnProximo').addEventListener('click', function () { if (validarEtapa(S.etapa)) irPara(S.etapa + 1); });
  $('#btnVoltar').addEventListener('click', function () { irPara(S.etapa - 1); });
  $('#btnComecar').addEventListener('click', function () { irPara(S.etapa > 0 ? S.etapa : 1); });
  $('#btnRecomecar').addEventListener('click', function () {
    if (!window.confirm('Apagar o que você preencheu e começar do zero?')) return;
    try { localStorage.removeItem(chaveRascunho()); } catch (e) {}
    S = estadoVazio(); if (COMBO) prepararCombo(); preencher(); aplicarParametros(); irPara(1); agendar();
  });
  $('#btnVerSite').addEventListener('click', abrirPrevia);
  $('#btnMiniAbrir').addEventListener('click', function () { if (!arrastou) abrirPrevia(); });
  $('#btnMiniOcultar').addEventListener('click', function () { setMini(false); });
  $('#btnMiniMostrar').addEventListener('click', function () { if (!arrastou) setMini(true); });
  arrastavel($('#btnMiniAbrir'), function () { return $('#previa'); });
  arrastavel($('#btnMiniMostrar'), function () { return $('#btnMiniMostrar'); });
  $('#btnEditarTextos').addEventListener('click', function () { setEditarTextos(!editandoTextos); });
  $('#btnEditarSite').addEventListener('click', function () {
    if (window.innerWidth <= 900) abrirPrevia();
    setEditarTextos(true);
    previaIrPara('topo');
  });
  $('#btnDesfazerTextos').addEventListener('click', function () {
    if (!window.confirm('Voltar todos os textos alterados direto no site para o exemplo?')) return;
    S.textos = {}; mostrarDesfazer(); salvar(); agendar(); toast('Textos do site restaurados.');
  });
  $('#btnFecharPrevia').addEventListener('click', function () { fecharPrevia(); });
  $$('.seg button').forEach(function (b) { b.addEventListener('click', function () { setDisp(b.dataset.disp); }); });
  $('#btnEditar').addEventListener('click', sairDoShare);
  window.addEventListener('hashchange', function () { if (/^#d=/.test(location.hash)) location.reload(); });

  /* ------------------------------------------------------------------
     LINK COMPARTILHADO (/#d=...)
     ------------------------------------------------------------------ */
  function entrarNoShare(st) {
    modoShare = true; dadosShare = st;
    document.body.classList.add('modo-share');
    $('#shareBar').hidden = false;
    var neg = st.negocio.trim() || porId(NICHOS, st.nicho).exemplo.negocio;
    $('#shareTxt').innerHTML = st.nome.trim()
      ? 'Prévia enviada por <b>' + esc(st.nome.trim()) + '</b> – <b>' + esc(neg) + '</b>'
      : 'Prévia do site de <b>' + esc(neg) + '</b>';
    document.title = 'Prévia · ' + neg + ' · GMA Soluções Digitais';
  }
  function sairDoShare() {
    S = Object.assign(estadoVazio(), dadosShare);
    S.maxEtapa = TOTAL;
    modoShare = false; dadosShare = null;
    document.body.classList.remove('modo-share');
    $('#shareBar').hidden = true;
    document.title = 'Simulador de site · GMA Soluções Digitais';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    preencher();
    irPara(1);
    setDisp(window.innerWidth > 900 ? 'computador' : 'celular');
    agendar();
    toast('Tudo preenchido. É só editar e enviar de novo.');
  }

  /* Parâmetros de entrada: ?nicho=salao&modelo=direto&cor=B5838D */
  function aplicarParametros() {
    var p = new URLSearchParams(location.search);
    var n = (p.get('nicho') || '').toLowerCase();
    if (porId(NICHOS, n)) { setNicho(n, false); nichoVitrine = n; }
    var r = (p.get('ramo') || '').trim().slice(0, 60);
    if (r && nichoAtual().outro) { S.ramo = r; $('#ramo').value = r; }
    var m = (p.get('modelo') || '').toLowerCase();
    if (CFG.modelos[m] && modelosDoNicho(nichoAtual()).indexOf(m) > -1) S.modelo = m;
    var c = (p.get('cor') || '').replace('#', '');
    if (/^[0-9a-f]{6}$/i.test(c)) { S.cor = '#' + c.toUpperCase(); S.corPerso = nichoAtual().cores.indexOf(S.cor) < 0; }
    marcarRadios(); marcarCor(); atualizarAviso();
  }

  /* ------------------------------------------------------------------
     INÍCIO
     ------------------------------------------------------------------ */
  /* ?caminho=gabriel (links do site da GMA): abre direto o formulário "Gabriel faz" */
  function pedeGabriel() {
    var q = new URLSearchParams(location.search);
    if (q.get('caminho') !== 'gabriel') return false;
    q.delete('caminho');
    try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) {}
    return true;
  }
  function iniciar() {
    $('#lnkMarca').href = $('#lnkVoltar').href = CFG.siteGMA;
    $('#btnEnviar').innerHTML = ic('whatsapp') + 'Enviar para o Gabriel';
    $('#btnCopiar').innerHTML = ic('link') + 'Copiar o link da prévia';
    $('#btnEditar').innerHTML = ic('pencil') + 'Editar';
    $('#btnVerSite').innerHTML = ic('eye') + 'Ver meu site';
    $('#btnMiniOcultar').innerHTML = ic('minus');
    $('#btnMiniMostrar').innerHTML = ic('eye');
    document.body.dataset.canto = mini.canto;
    if (mini.min) setMini(false);
    $('#btnEditarSite').innerHTML = ic('pencil') + 'Editar textos no site';
    setEditarTextos(false);
    mostrarDesfazer();
    $('#btnFecharPrevia').innerHTML = ic('back') + '<span class="rot">Voltar</span>';
    $('#btnFecharPrevia').setAttribute('aria-label', 'Voltar ao formulário');
    var seg = $$('.seg button');
    seg[0].innerHTML = ic('phone') + '<span class="rot">Celular</span>';
    seg[1].innerHTML = ic('monitor') + '<span class="rot">Computador</span>';
    seg[0].setAttribute('aria-label', 'Ver no celular'); seg[1].setAttribute('aria-label', 'Ver no computador');

    montarNichos();
    $$('[data-aviso-edicao]').forEach(function (el) { el.textContent = CFG.avisoEdicao; });
    $('#avisoFotos').textContent = CFG.avisoFotos;
    montarChips('#listaAcoes', 'acao', CFG.acoes);
    montarChips('#listaFotos', 'fotos', CFG.opcoesFotos);
    montarChips('#listaPrazo', 'prazo', CFG.opcoesPrazo);
    montarProgresso();

    var m = location.hash.match(/^#d=(.+)$/);
    if (m) {
      var st = null;
      try { st = decodificar(m[1]); } catch (e) { st = null; }
      if (st) {
        entrarNoShare(st);
        setDisp(window.innerWidth > 900 ? 'computador' : 'celular');
        $('#btnComecar').innerHTML = 'Montar o meu site' + ic('arrow');
        preencher(); irPara(0, true);
        agendar();
        return;
      }
      toast('Não foi possível abrir esta prévia. O link pode estar incompleto.');
    }

    var temRascunho = carregarRascunho();
    if (S.nicho && !porId(NICHOS, S.nicho)) S.nicho = '';
    if (COMBO) prepararCombo();
    var formSalvo = carregarForm();
    preencher();
    aplicarParametros();
    var continuar = temRascunho && S.etapa > 0;
    $('#btnComecar').innerHTML = (continuar ? 'Continuar de onde parei' : 'Montar o meu site') + ic('arrow');
    $('#btnRecomecar').hidden = !continuar;
    $('#introSalvo').textContent = continuar ? 'Recuperamos o que você já tinha preenchido neste aparelho.' : '';
    var etapaSalva = S.etapa;
    irPara(0, true);
    S.etapa = etapaSalva;
    setDisp(disp);
    agendar();
    if (pedeGabriel() || formSalvo) abrirForm();
  }

  iniciar();
})();
