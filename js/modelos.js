/* =====================================================================
   MODELOS DE SITE (rodam dentro da prévia, preview.html)
   ---------------------------------------------------------------------
   Cada layout é uma função que recebe os dados já resolvidos (com os
   exemplos do nicho no lugar dos campos vazios) e devolve o HTML.
   Todos seguem as mesmas seções: hero, sobre, serviços, galeria,
   contato e rodapé. As cores, fontes e cantos vêm de "visual" no
   nichos.js, então o mesmo layout muda de cara em cada nicho.

   Para criar um layout novo: adicione LAYOUTS.nomeDoLayout = function(d){...}
   e as regras de CSS em css/modelos.css com o prefixo .m-nomeDoLayout
   ===================================================================== */
(function () {
  var LAYOUTS = {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ic(n, c) { return window.icone(n, c); }

  /* Foto ilustrativa do nicho (fotos em nichos.js). Se não houver foto
     ou o arquivo não carregar, aparece o bloco vazio com o ícone. As
     fotos fora do topo usam carregamento preguiçoso (loading="lazy"). */
  var semFoto = {};
  window.__semFoto = function (img) {
    semFoto[img.getAttribute('src')] = 1;
    img.parentNode.classList.add('sem');
  };
  // Títulos com palavras muito longas ou números extensos ganham fonte menor (evita quebra no meio da palavra).
  function classeTam(texto, curta, longa) {
    var maior = String(texto || '').split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 0);
    return maior >= longa ? ' class="muito-longa"' : maior >= curta ? ' class="longa"' : '';
  }
  function foto(cls, src, topo) {
    var vazio = ic('image') + '<span>Suas fotos serão enviadas pelo WhatsApp.</span>';
    if (!src || semFoto[src]) return '<div class="ph ' + (cls || '') + '">' + vazio + '</div>';
    return '<div class="ph foto ' + (cls || '') + '"><img src="' + esc(src) + '" alt="" ' +
      (topo ? 'fetchpriority="high"' : 'loading="lazy"') + ' onerror="__semFoto(this)">' +
      '<small class="selo">Foto ilustrativa</small>' + vazio + '</div>';
  }
  function fotosDe(d) {
    var f = d.fotos || {};
    return { hero: f.hero, sobre: f.sobre, servicos: f.servicos || [], galeria: f.galeria || [] };
  }
  function item(lista, i) { return lista.length ? lista[i % lista.length] : ''; }

  /* Títulos das seções (nichos.js > secoes, com o padrão em secoesPadrao) */
  function secao(d, k) {
    var s = (d.secoes && d.secoes[k]) || {};
    var padrao = {
      sobre: { eyebrow: 'Sobre nós', titulo: 'Quem somos' },
      servicos: { eyebrow: 'Serviços', titulo: 'O que fazemos por você', texto: '', curto: 'Serviços' },
      processo: { eyebrow: 'Como funciona', titulo: 'Como funciona o atendimento', texto: '' },
      depoimentos: { eyebrow: 'Depoimentos', titulo: 'Quem conhece, recomenda' },
      galeria: { eyebrow: 'Galeria', titulo: 'Galeria', texto: '' },
      faq: { eyebrow: 'Dúvidas', titulo: 'Perguntas frequentes', texto: '' },
      contato: { eyebrow: 'Contato', titulo: 'Fale com a gente' }
    }[k] || {};
    var r = {};
    Object.keys(padrao).concat(Object.keys(s)).forEach(function (c) { r[c] = s[c] != null ? s[c] : padrao[c]; });
    return r;
  }

  /* Título com as últimas palavras em itálico (modelos refinados) */
  function tituloRico(t, italico) {
    t = String(t || '').trim();
    if (!italico) return esc(t);
    var p = t.split(/\s+/);
    if (p.length < 4) return esc(t);
    var n = p.length > 6 ? 2 : 1;
    return esc(p.slice(0, p.length - n).join(' ')) + ' <em>' + esc(p.slice(p.length - n).join(' ')) + '</em>';
  }

  function infos(d) {
    var l = [
      ['whatsapp', 'WhatsApp', d.whats],
      ['instagram', 'Instagram', d.insta],
      ['pin', 'Endereço', d.endereco],
      ['clock', 'Horário', d.horario]
    ];
    return l.map(function (i) {
      return '<li><span class="ii">' + ic(i[0]) + '</span><span><small>' + i[1] + '</small><b>' + esc(i[2]) + '</b></span></li>';
    }).join('');
  }

  function hrefAcao(a) {
    return a.id === 'trabalhos' ? '#galeria' : (a.id === 'endereco' ? '#contato' : '#acao');
  }

  /* -------------------------------------------------------------------
     MODELO INSTITUCIONAL · site completo de empresa consolidada
     Seções: cabeçalho fixo, hero + faixa de confiança, sobre, serviços,
     como funciona, números, depoimentos, galeria, perguntas, chamada
     final, contato, rodapé completo e botão flutuante de WhatsApp.
     Os textos extras vêm de "paginaInstitucional" (nichos.js).
     ------------------------------------------------------------------- */
  function estrelas(n) {
    var h = '';
    for (var i = 0; i < 5; i++) h += '<span class="' + (i < (n || 5) ? 'on' : '') + '">' + ic('star') + '</span>';
    return '<span class="estrelas" aria-label="' + (n || 5) + ' de 5 estrelas">' + h + '</span>';
  }
  function iniciais(nome) {
    var p = String(nome || '').trim().split(/\s+/);
    return esc(((p[0] || '')[0] || '') + ((p.length > 1 ? p[p.length - 1] : '')[0] || '')).toUpperCase();
  }
  function cab(eyebrow, titulo, texto, centro) {
    return '<div class="cab' + (centro ? ' cab-c' : '') + ' rv"><p class="eyebrow">' + esc(eyebrow) + '</p><h2>' + titulo + '</h2>' +
      (texto ? '<p class="cab-tx">' + esc(texto) + '</p>' : '') + '</div>';
  }

  LAYOUTS.institucional = function (d) {
    var a = d.acao, pg = d.pagina || {}, ano = new Date().getFullYear(), F = fotosDe(d);
    var sSobre = secao(d, 'sobre'), sServ = secao(d, 'servicos'), sProc = secao(d, 'processo'), sDepo = secao(d, 'depoimentos'),
      sGal = secao(d, 'galeria'), sFaq = secao(d, 'faq'), sCont = secao(d, 'contato');
    var links = [['sobre', 'Sobre'], ['servicos', 'Serviços'], ['processo', 'Como funciona'], ['depoimentos', 'Depoimentos'], ['contato', 'Contato']];
    var menu = links.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('');
    var btAcao = function (cls) { return '<a class="bt bt-cor ' + (cls || '') + '" href="' + hrefAcao(a) + '">' + ic(a.icone) + '<span>' + esc(a.botao) + '</span></a>'; };
    var logo = '<a class="logo" href="#topo"><span class="logo-ic">' + ic(d.iconeNicho) + '</span><span class="logo-tx">' + esc(d.negocio) + '</span></a>';

    var confianca = (pg.indicadores || []).map(function (x) {
      return '<li><span class="cf-ic">' + ic(x.icone || 'check') + '</span><span><b>' + esc(x.valor) + '</b><small>' + esc(x.rotulo) + '</small></span></li>';
    }).join('');

    var difs = (pg.diferenciais || []).map(function (x) {
      return '<li><span class="ic-box">' + ic(x.icone) + '</span><div><h3>' + esc(x.titulo) + '</h3><p>' + esc(x.texto) + '</p></div></li>';
    }).join('');

    var servs = d.servicos.map(function (s, i) {
      var icn = d.iconesServicos[i % d.iconesServicos.length];
      return '<article class="card rv" style="--i:' + (i % 3) + '">' +
        '<div class="card-img">' + foto('ph-card', item(F.servicos, i)) + '<span class="card-ic">' + ic(icn) + '</span></div>' +
        '<div class="card-tx"><h3>' + esc(s.nome || 'Serviço') + '</h3>' +
        (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') +
        '<div class="card-fim">' + (s.preco ? '<span class="preco">' + esc(s.preco) + '</span>' : '<span class="preco preco-sob">Sob consulta</span>') +
        '<a class="card-lk" href="#acao">Saiba mais' + ic('arrow') + '</a></div>' +
        '</div></article>';
    }).join('');

    var passos = (pg.passos || []).map(function (x, i) {
      return '<li class="rv" style="--i:' + i + '"><span class="passo-n">' + String(i + 1).padStart(2, '0') + '</span><h3>' + esc(x.titulo) + '</h3><p>' + esc(x.texto) + '</p></li>';
    }).join('');

    var maiorNum = (pg.numeros || []).reduce(function (m, x) { return Math.max(m, String(x.valor || '').length); }, 0);
    var tamNums = maiorNum > 11 ? ' muito-longa' : maiorNum > 7 ? ' longa' : '';
    var nums = (pg.numeros || []).map(function (x, i) {
      return '<li class="rv" style="--i:' + i + '"><b>' + esc(x.valor) + '</b><span>' + esc(x.rotulo) + '</span></li>';
    }).join('');

    var depo = (pg.depoimentos || []).map(function (x, i) {
      return '<figure class="depo rv" style="--i:' + i + '">' + estrelas(x.nota) +
        '<blockquote>“' + esc(x.texto) + '”</blockquote>' +
        '<figcaption><span class="avatar">' + iniciais(x.nome) + '</span><span><b>' + esc(x.nome) + '</b><small>' + esc(x.cidade) + '</small></span></figcaption>' +
        '<span class="exemplo">Depoimento de exemplo</span></figure>';
    }).join('');

    var gal = '', fotosGal = F.galeria.concat(F.servicos);
    for (var g = 0; g < 7; g++) gal += foto('ph-g' + g, item(fotosGal, g));

    var faq = (pg.perguntas || []).map(function (x, i) {
      return '<details class="faq-it" data-i="' + i + '"><summary><span>' + esc(x.pergunta) + '</span><i>' + ic('plus') + '</i></summary><div class="faq-r"><p>' + esc(x.resposta) + '</p></div></details>';
    }).join('');

    var cham = pg.chamada || { titulo: 'Vamos conversar?', texto: '' };

    var redes = '<div class="redes"><a href="#acao" aria-label="Instagram">' + ic('instagram') + '</a><a href="#acao" aria-label="Facebook">' + ic('facebook') + '</a><a href="#acao" aria-label="WhatsApp">' + ic('whatsapp') + '</a></div>';

    return '' +
      /* CABEÇALHO */
      '<header class="hd" id="hd"><div class="wrap hd-in">' + logo +
        '<nav class="menu" aria-label="Menu">' + menu + '</nav>' +
        btAcao('bt-sm hd-cta') +
        '<button class="burger" type="button" aria-label="Abrir menu" aria-expanded="false">' + ic('menu') + '</button>' +
      '</div></header>' +
      '<div class="pm-fundo" data-fechar></div>' +
      '<aside class="pm" aria-label="Menu">' +
        '<div class="pm-top">' + logo + '<button class="pm-x" type="button" aria-label="Fechar menu" data-fechar>' + ic('x') + '</button></div>' +
        '<nav class="pm-nav">' + links.map(function (l, i) { return '<a href="#' + l[0] + '"><span>0' + (i + 1) + '</span>' + l[1] + '</a>'; }).join('') + '</nav>' +
        btAcao('bt-lg pm-cta') +
        '<ul class="pm-info"><li>' + ic('whatsapp') + esc(d.whats) + '</li><li>' + ic('clock') + esc(d.horario) + '</li></ul>' +
      '</aside>' +

      /* HERO */
      '<section class="hero" id="topo"><div class="wrap hero-in">' +
        '<div class="hero-tx rv">' +
          '<p class="eyebrow"><span class="traco"></span>' + esc(d.rotuloTopo) + '</p>' +
          '<h1' + classeTam(d.titulo, 12, 15) + '>' + tituloRico(d.titulo, d.visual.tituloItalico) + '</h1>' +
          '<p class="lead">' + esc(d.subtitulo) + '</p>' +
          '<div class="ctas">' + btAcao('bt-lg') + '<a class="bt bt-line bt-lg" href="#servicos"><span>Conheça os serviços</span></a></div>' +
        '</div>' +
        '<div class="hero-img rv" style="--i:1">' + foto('ph-hero', F.hero, true) +
          '<div class="hero-card"><span class="ic-box">' + ic('clock') + '</span><span><small>Horário</small><b>' + esc(d.horario) + '</b></span></div>' +
        '</div>' +
      '</div>' +
      '<div class="wrap"><ul class="confianca rv" style="--i:2">' + confianca + '</ul></div></section>' +

      /* SOBRE */
      '<section class="sec sobre" id="sobre"><div class="wrap sobre-in">' +
        '<div class="sobre-imgs rv">' + foto('ph-sobre', F.sobre) + foto('ph-sobre2', item(F.galeria, 0)) + '</div>' +
        '<div class="sobre-tx">' + cab(d.negocio, esc(sSobre.titulo), '') +
          '<p class="tx rv">' + esc(d.sobre) + '</p>' +
          '<ul class="difs rv">' + difs + '</ul>' +
        '</div>' +
      '</div></section>' +

      /* SERVIÇOS */
      '<section class="sec servicos" id="servicos"><div class="wrap">' +
        cab(sServ.eyebrow, esc(sServ.titulo), sServ.texto, true) +
        '<div class="cards">' + servs + '</div>' +
      '</div></section>' +

      /* COMO FUNCIONA */
      '<section class="sec processo" id="processo"><div class="wrap">' +
        cab(sProc.eyebrow, esc(sProc.titulo), sProc.texto, true) +
        '<ol class="passos">' + passos + '</ol>' +
      '</div></section>' +

      /* NÚMEROS */
      '<section class="numeros' + tamNums + '"><div class="wrap"><ul>' + nums + '</ul></div></section>' +

      /* DEPOIMENTOS */
      '<section class="sec depoimentos" id="depoimentos"><div class="wrap">' +
        cab(sDepo.eyebrow, esc(sDepo.titulo), sDepo.texto, true) +
        '<div class="depos">' + depo + '</div>' +
      '</div></section>' +

      /* GALERIA */
      '<section class="sec galeria" id="galeria"><div class="wrap">' +
        cab(sGal.eyebrow, esc(sGal.titulo), sGal.texto, true) +
        '<div class="gal rv">' + gal + '</div>' +
      '</div></section>' +

      /* PERGUNTAS FREQUENTES */
      '<section class="sec faq" id="faq"><div class="wrap faq-in">' +
        '<div>' + cab(sFaq.eyebrow, esc(sFaq.titulo), sFaq.texto) +
          '<a class="bt bt-line rv" href="#acao">' + ic('whatsapp') + '<span>Tirar uma dúvida</span></a></div>' +
        '<div class="faq-lista rv">' + faq + '</div>' +
      '</div></section>' +

      /* CHAMADA FINAL */
      '<section class="chamada"><div class="wrap chamada-in rv">' +
        '<div><h2>' + esc(cham.titulo) + '</h2>' + (cham.texto ? '<p>' + esc(cham.texto) + '</p>' : '') + '</div>' +
        '<div class="chamada-bts"><a class="bt bt-inv bt-lg" href="' + hrefAcao(a) + '">' + ic(a.icone) + '<span>' + esc(a.botao) + '</span></a></div>' +
      '</div></section>' +

      /* CONTATO */
      '<section class="sec contato" id="contato"><div class="wrap">' +
        cab(sCont.eyebrow, esc(sCont.titulo), sCont.texto, false) +
        '<div class="contato-in">' +
          '<ul class="infos rv">' + infos(d) + '</ul>' +
          '<div class="mapa rv">' + ic('pin') + '<b>Área reservada para o mapa</b><span>' + esc(d.endereco) + '</span></div>' +
        '</div>' +
      '</div></section>' +

      /* RODAPÉ */
      '<footer class="ft"><div class="wrap">' +
        '<div class="ft-grid">' +
          '<div class="ft-marca">' + logo + '<p>' + esc(d.subtitulo) + '</p>' + redes + '</div>' +
          '<div><h4>Menu</h4><nav>' + menu + '</nav></div>' +
          '<div><h4>Contato</h4><ul><li>' + ic('whatsapp') + esc(d.whats) + '</li><li>' + ic('instagram') + esc(d.insta) + '</li><li>' + ic('pin') + esc(d.endereco) + '</li></ul></div>' +
          '<div><h4>Horário</h4><ul><li>' + ic('clock') + esc(d.horario) + '</li></ul></div>' +
        '</div>' +
        '<div class="ft-base"><span>© ' + ano + ' – ' + esc(d.negocio) + '. Todos os direitos reservados.</span><span class="registro">' + esc(pg.registro || 'CNPJ 00.000.000/0001-00') + '</span></div>' +
      '</div></footer>' +
      '<a class="wa-flut" href="#acao" aria-label="WhatsApp">' + ic('whatsapp') + '</a>';
  };

  /* -------------------------------------------------------------------
     MODELO DIRETO · simples, objetivo, WhatsApp em destaque
     ------------------------------------------------------------------- */
  LAYOUTS.direto = function (d) {
    var a = d.acao, F = fotosDe(d);
    var ehWhats = a.id === 'whatsapp';
    var servs = d.servicos.map(function (s, i) {
      var icn = d.iconesServicos[i % d.iconesServicos.length];
      return '<article class="item">' +
        '<span class="item-ic">' + ic(icn) + '</span>' +
        '<div class="item-tx"><h3>' + esc(s.nome || 'Serviço') + '</h3>' +
          (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + '</div>' +
        '<div class="item-fim">' + (s.preco ? '<b class="preco">' + esc(s.preco) + '</b>' : '') +
          '<a class="item-wa" href="#acao">' + ic('whatsapp') + 'Pedir</a></div>' +
      '</article>';
    }).join('');
    var gal = '';
    for (var g = 0; g < 4; g++) gal += foto('ph-g' + g, item(F.galeria, g));
    var dest = d.destaques.map(function (t) { return '<li>' + ic('check') + esc(t) + '</li>'; }).join('');

    return '' +
      '<header class="hd"><div class="wrap hd-in">' +
        '<a class="logo" href="#topo">' + esc(d.negocio) + '</a>' +
        '<a class="bt bt-cor bt-sm" href="#acao">' + ic('whatsapp') + 'WhatsApp</a>' +
      '</div></header>' +

      '<section class="hero" id="topo"><div class="wrap hero-in">' +
        '<div class="hero-tx">' +
          '<p class="tag">' + ic(d.iconeNicho) + esc(d.rotuloTopo) + '</p>' +
          '<h1' + classeTam(d.titulo, 12, 15) + '>' + esc(d.titulo) + '</h1>' +
          '<p class="lead">' + esc(d.subtitulo) + '</p>' +
          '<div class="ctas"><a class="bt bt-cor bt-xl" href="' + hrefAcao(a) + '">' + ic(a.icone) + esc(a.botao) + '</a>' +
          (ehWhats ? '' : '<a class="bt bt-line bt-xl" href="#acao">' + ic('whatsapp') + 'WhatsApp</a>') + '</div>' +
          '<ul class="mini"><li>' + ic('clock') + esc(d.horario) + '</li><li>' + ic('pin') + esc(d.endereco) + '</li></ul>' +
        '</div>' +
        '<div class="hero-img">' + foto('ph-hero', F.hero, true) + '</div>' +
      '</div></section>' +

      '<section class="sec servicos" id="servicos"><div class="wrap">' +
        '<h2>' + esc(secao(d, 'servicos').curto) + '</h2>' +
        '<div class="lista">' + servs + '</div>' +
      '</div></section>' +

      '<section class="sec sobre" id="sobre"><div class="wrap"><div class="sobre-box">' +
        '<h2>' + esc(secao(d, 'sobre').titulo) + '</h2><p class="tx">' + esc(d.sobre) + '</p>' +
        '<ul class="dest">' + dest + '</ul>' +
      '</div></div></section>' +

      '<section class="sec galeria" id="galeria"><div class="wrap">' +
        '<h2>' + esc(secao(d, 'galeria').titulo) + '</h2><div class="gal">' + gal + '</div>' +
      '</div></section>' +

      '<section class="faixa" id="contato"><div class="wrap faixa-in">' +
        '<div><h2>Fale com a gente agora</h2><p>Resposta rápida pelo WhatsApp.</p></div>' +
        '<a class="bt bt-inv bt-xl" href="#acao">' + ic('whatsapp') + esc(d.whats) + '</a>' +
      '</div></section>' +
      '<section class="sec contato"><div class="wrap"><ul class="infos">' + infos(d) + '</ul></div></section>' +

      '<footer class="ft"><div class="wrap ft-in"><span class="logo">' + esc(d.negocio) + '</span>' +
        '<span>© ' + new Date().getFullYear() + ' · Todos os direitos reservados.</span></div></footer>' +
      '<a class="wa-flut" href="#acao" aria-label="WhatsApp">' + ic('whatsapp') + '</a>';
  };

  /* -------------------------------------------------------------------
     Cores: contraste e variações calculadas a partir da cor escolhida
     ------------------------------------------------------------------- */
  function rgb(h) {
    h = String(h || '#000').replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function hex(c) { return '#' + c.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join(''); }
  function lum(c) {
    c = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contraste(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mistura(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
  function rgba(c, a) { return 'rgba(' + c.join(',') + ',' + a + ')'; }

  function variaveis(d) {
    var v = d.visual, cor = rgb(d.cor), fundo = rgb(v.fundo), texto = rgb(v.texto);
    var branco = [255, 255, 255], preto = [17, 17, 17];
    var tinta = contraste(cor, branco) >= contraste(cor, preto) ? branco : preto;
    /* cor usada em textos: escurece/clareia até ter contraste com o fundo */
    var corTx = cor, t = 0;
    while (contraste(corTx, fundo) < 3.2 && t < 1) { t += 0.1; corTx = mistura(cor, texto, t); }
    /* faixa invertida (números/rodapé do Institucional) */
    var inv = v.escuro ? mistura(fundo, cor, 0.1) : mistura(texto, preto, 0.15);
    var invTx = v.escuro ? texto : mistura(fundo, branco, 0.6);
    var corInv = cor; t = 0;
    while (contraste(corInv, inv) < 3.2 && t < 1) { t += 0.1; corInv = mistura(cor, invTx, t); }
    return {
      '--bg': v.fundo, '--sf': v.superficie, '--tx': v.texto, '--tx2': v.suave,
      '--line': rgba(texto, v.escuro ? 0.16 : 0.12),
      '--c': hex(cor), '--c-ink': hex(tinta), '--c-tx': hex(corTx),
      '--c-08': rgba(cor, 0.08), '--c-14': rgba(cor, 0.14), '--c-40': rgba(cor, 0.45),
      '--r': v.raio, '--rb': v.raioBotao || v.raio,
      '--ft': '"' + v.fonteTitulo + '", Georgia, serif', '--fb': '"' + v.fonteTexto + '", system-ui, sans-serif',
      '--tw': v.tituloPeso || 700, '--tt': v.tituloCaixa || 'none', '--tls': v.tituloEspaco || '-0.02em', '--bw': 400,
      '--bg-a': rgba(fundo, 0.86),
      '--inv': hex(inv), '--inv-tx': hex(invTx), '--inv-tx2': rgba(invTx, 0.72), '--inv-line': rgba(invTx, 0.14), '--c-inv': hex(corInv)
    };
  }

  /* -------------------------------------------------------------------
     API usada pelo simulador (app.js) através do iframe
     ------------------------------------------------------------------- */
  var fontesCarregadas = {};
  function carregarFontes(v, mapa) {
    [v.fonteTitulo, v.fonteTexto].forEach(function (f) {
      if (!f || fontesCarregadas[f] || !mapa[f]) return;
      fontesCarregadas[f] = 1;
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + mapa[f] + '&display=swap';
      document.head.appendChild(l);
    });
  }

  /* Animações ao rolar: cada bloco .rv aparece uma vez. Ao redesenhar
     (a cada tecla), o que já apareceu continua visível, sem piscar. */
  var revelados = {}, observador = null, menuAberto = false, todosVisiveis = false;
  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function chaveRv(el, i) { return (el.closest('[id]') || {}).id + ':' + i; }
  function prepararRevelar() {
    var els = raiz.querySelectorAll('.rv');
    if (observador) observador.disconnect();
    var novos = [];
    raiz.classList.add('instante');
    Array.prototype.forEach.call(els, function (el, i) {
      var k = chaveRv(el, i);
      el.dataset.rv = k;
      if (todosVisiveis || semMovimento || revelados[k] || !('IntersectionObserver' in window)) el.classList.add('vis');
      else novos.push(el);
    });
    void raiz.offsetWidth;
    requestAnimationFrame(function () { raiz.classList.remove('instante'); });
    if (!novos.length) return;
    observador = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('vis');
        revelados[e.target.dataset.rv] = 1;
        observador.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    novos.forEach(function (el) { observador.observe(el); });
  }
  function cabecalho() {
    var hd = document.getElementById('hd');
    if (hd) hd.classList.toggle('solido', window.scrollY > 24);
  }
  function abrirMenu(abrir) {
    menuAberto = abrir;
    raiz.classList.toggle('menu-on', abrir);
    var b = raiz.querySelector('.burger'); if (b) b.setAttribute('aria-expanded', String(abrir));
  }
  window.addEventListener('scroll', cabecalho, { passive: true });

  var raiz, ultimaAssinatura = '', toastT;
  window.SIM = {
    layouts: LAYOUTS,
    render: function (d, mapaFontes) {
      raiz = raiz || document.getElementById('site');
      carregarFontes(d.visual, mapaFontes || {});
      var vars = variaveis(d), st = document.documentElement.style;
      Object.keys(vars).forEach(function (k) { st.setProperty(k, vars[k]); });
      var layout = LAYOUTS[d.layout] || LAYOUTS.institucional;
      var assinatura = d.layout + '|' + d.nichoId;
      var mudou = assinatura !== ultimaAssinatura;
      /* guarda o que estava aberto (perguntas e menu) para não fechar ao digitar */
      var abertas = mudou ? [] : Array.prototype.map.call(raiz.querySelectorAll('details[open]'), function (x) { return x.dataset.i; });
      if (mudou) { revelados = {}; menuAberto = false; }
      raiz.className = 'site m-' + d.layout + ' n-' + d.nichoId + (d.visual.escuro ? ' escuro' : '');
      raiz.innerHTML = layout(d);
      abertas.forEach(function (i) { var x = raiz.querySelector('details[data-i="' + i + '"]'); if (x) x.open = true; });
      if (menuAberto) abrirMenu(true);
      if (mudou) {
        ultimaAssinatura = assinatura;
        raiz.classList.remove('entrar'); void raiz.offsetWidth; raiz.classList.add('entrar');
        window.scrollTo(0, 0);
      }
      prepararRevelar();
      cabecalho();
    },
    irPara: function (id) {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    /* usado em capturas de tela de página inteira */
    revelarTudo: function () {
      todosVisiveis = true;
      Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (el) { el.classList.add('vis'); });
      Array.prototype.forEach.call(document.querySelectorAll('img[loading=lazy]'), function (el) { el.loading = 'eager'; });
    }
  };

  /* Cliques na prévia: menu, âncoras e botões de ação */
  document.addEventListener('click', function (e) {
    var alvo = e.target.closest && e.target;
    if (!alvo) return;
    if (alvo.closest('.burger')) { abrirMenu(!menuAberto); return; }
    if (alvo.closest('[data-fechar]')) { abrirMenu(false); return; }
    var a = alvo.closest('a');
    if (!a) return;
    e.preventDefault();
    if (menuAberto) abrirMenu(false);
    var h = a.getAttribute('href') || '';
    if (h.charAt(0) === '#' && h.length > 1 && h !== '#acao') { window.SIM.irPara(h.slice(1)); return; }
    var t = document.getElementById('toast');
    t.textContent = 'No site pronto, este botão leva o cliente direto para o seu WhatsApp ou agenda.';
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 2600);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuAberto) abrirMenu(false); });
})();
