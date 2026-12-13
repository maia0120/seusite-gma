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

  /* Bloco de foto vazio */
  function foto(cls) {
    return '<div class="ph ' + (cls || '') + '">' + ic('image') + '<span>Suas fotos serão enviadas pelo WhatsApp.</span></div>';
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
     MODELO INSTITUCIONAL · sofisticado e elegante
     ------------------------------------------------------------------- */
  LAYOUTS.institucional = function (d) {
    var a = d.acao;
    var servs = d.servicos.map(function (s, i) {
      return '<article class="card">' + foto('ph-card') +
        '<div class="card-tx"><span class="card-n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<h3>' + esc(s.nome || 'Serviço') + '</h3>' +
        (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') +
        (s.preco ? '<p class="preco">' + esc(s.preco) + '</p>' : '') +
        '</div></article>';
    }).join('');
    var gal = '';
    for (var g = 0; g < 6; g++) gal += foto('ph-g' + g);
    var dest = d.destaques.map(function (t) { return '<li>' + ic('check') + esc(t) + '</li>'; }).join('');

    return '' +
      '<header class="hd"><div class="wrap hd-in">' +
        '<a class="logo" href="#topo">' + esc(d.negocio) + '</a>' +
        '<nav class="menu"><a href="#sobre">Sobre</a><a href="#servicos">Serviços</a><a href="#galeria">Galeria</a><a href="#contato">Contato</a></nav>' +
        '<a class="bt bt-line bt-sm hd-cta" href="' + hrefAcao(a) + '">' + esc(a.botao) + '</a>' +
        '<span class="burger" aria-hidden="true">' + ic('menu') + '</span>' +
      '</div></header>' +

      '<section class="hero" id="topo"><div class="wrap hero-in">' +
        '<div class="hero-tx">' +
          '<p class="eyebrow">' + esc(d.rotuloTopo) + '</p>' +
          '<h1>' + tituloRico(d.titulo, d.visual.tituloItalico) + '</h1>' +
          '<p class="lead">' + esc(d.subtitulo) + '</p>' +
          '<div class="ctas"><a class="bt bt-cor" href="' + hrefAcao(a) + '">' + ic(a.icone) + esc(a.botao) + '</a>' +
          '<a class="bt bt-line" href="#servicos">Conheça os serviços</a></div>' +
        '</div>' +
        '<div class="hero-img">' + foto('ph-hero') + '</div>' +
      '</div></section>' +

      '<section class="sec sobre" id="sobre"><div class="wrap sobre-in">' +
        '<div class="sobre-img">' + foto('ph-sobre') + '</div>' +
        '<div class="sobre-tx"><p class="eyebrow">Sobre nós</p>' +
          '<h2>Quem somos</h2>' +
          '<p class="tx">' + esc(d.sobre) + '</p>' +
          '<ul class="dest">' + dest + '</ul>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec servicos" id="servicos"><div class="wrap">' +
        '<div class="sec-head"><p class="eyebrow">Serviços</p><h2>O que fazemos por você</h2></div>' +
        '<div class="cards">' + servs + '</div>' +
      '</div></section>' +

      '<section class="sec galeria" id="galeria"><div class="wrap">' +
        '<div class="sec-head"><p class="eyebrow">Galeria</p><h2>Nossos trabalhos</h2></div>' +
        '<div class="gal">' + gal + '</div>' +
      '</div></section>' +

      '<section class="sec contato" id="contato"><div class="wrap contato-in">' +
        '<div class="contato-tx"><p class="eyebrow">Contato</p><h2>Vamos conversar?</h2>' +
          '<p class="tx">Será um prazer atender você. Fale com a gente e tire as suas dúvidas.</p>' +
          '<a class="bt bt-cor" href="#acao">' + ic(a.icone) + esc(a.botao) + '</a></div>' +
        '<ul class="infos">' + infos(d) + '</ul>' +
      '</div></section>' +

      '<footer class="ft"><div class="wrap ft-in"><span class="logo">' + esc(d.negocio) + '</span>' +
        '<span>© ' + new Date().getFullYear() + ' ' + esc(d.negocio) + '. Todos os direitos reservados.</span></div></footer>';
  };

  /* -------------------------------------------------------------------
     MODELO DIRETO · simples, objetivo, WhatsApp em destaque
     ------------------------------------------------------------------- */
  LAYOUTS.direto = function (d) {
    var a = d.acao;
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
    for (var g = 0; g < 4; g++) gal += foto('ph-g' + g);
    var dest = d.destaques.map(function (t) { return '<li>' + ic('check') + esc(t) + '</li>'; }).join('');

    return '' +
      '<header class="hd"><div class="wrap hd-in">' +
        '<a class="logo" href="#topo">' + esc(d.negocio) + '</a>' +
        '<a class="bt bt-cor bt-sm" href="#acao">' + ic('whatsapp') + 'WhatsApp</a>' +
      '</div></header>' +

      '<section class="hero" id="topo"><div class="wrap hero-in">' +
        '<div class="hero-tx">' +
          '<p class="tag">' + ic(d.iconeNicho) + esc(d.rotuloTopo) + '</p>' +
          '<h1>' + esc(d.titulo) + '</h1>' +
          '<p class="lead">' + esc(d.subtitulo) + '</p>' +
          '<div class="ctas"><a class="bt bt-cor bt-xl" href="' + hrefAcao(a) + '">' + ic(a.icone) + esc(a.botao) + '</a>' +
          (ehWhats ? '' : '<a class="bt bt-line bt-xl" href="#acao">' + ic('whatsapp') + 'WhatsApp</a>') + '</div>' +
          '<ul class="mini"><li>' + ic('clock') + esc(d.horario) + '</li><li>' + ic('pin') + esc(d.endereco) + '</li></ul>' +
        '</div>' +
        '<div class="hero-img">' + foto('ph-hero') + '</div>' +
      '</div></section>' +

      '<section class="sec servicos" id="servicos"><div class="wrap">' +
        '<h2>Serviços</h2>' +
        '<div class="lista">' + servs + '</div>' +
      '</div></section>' +

      '<section class="sec sobre" id="sobre"><div class="wrap"><div class="sobre-box">' +
        '<h2>Sobre nós</h2><p class="tx">' + esc(d.sobre) + '</p>' +
        '<ul class="dest">' + dest + '</ul>' +
      '</div></div></section>' +

      '<section class="sec galeria" id="galeria"><div class="wrap">' +
        '<h2>Fotos</h2><div class="gal">' + gal + '</div>' +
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
    var pesoTx = v.fonteTexto === v.fonteTitulo ? 400 : 400;
    return {
      '--bg': v.fundo, '--sf': v.superficie, '--tx': v.texto, '--tx2': v.suave,
      '--line': rgba(texto, v.escuro ? 0.16 : 0.12),
      '--c': hex(cor), '--c-ink': hex(tinta), '--c-tx': hex(corTx),
      '--c-08': rgba(cor, 0.08), '--c-14': rgba(cor, 0.14), '--c-40': rgba(cor, 0.45),
      '--r': v.raio, '--ft': '"' + v.fonteTitulo + '", Georgia, serif', '--fb': '"' + v.fonteTexto + '", system-ui, sans-serif',
      '--tw': v.tituloPeso || 700, '--tt': v.tituloCaixa || 'none', '--tls': v.tituloEspaco || '-0.02em', '--bw': pesoTx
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

  var raiz, ultimaAssinatura = '', toastT;
  window.SIM = {
    layouts: LAYOUTS,
    render: function (d, mapaFontes) {
      raiz = raiz || document.getElementById('site');
      carregarFontes(d.visual, mapaFontes || {});
      var vars = variaveis(d), st = document.documentElement.style;
      Object.keys(vars).forEach(function (k) { st.setProperty(k, vars[k]); });
      var layout = LAYOUTS[d.layout] || LAYOUTS.institucional;
      raiz.className = 'site m-' + d.layout + ' n-' + d.nichoId + (d.visual.escuro ? ' escuro' : '');
      raiz.innerHTML = layout(d);
      var assinatura = d.layout + '|' + d.nichoId;
      if (assinatura !== ultimaAssinatura) {
        ultimaAssinatura = assinatura;
        raiz.classList.remove('entrar'); void raiz.offsetWidth; raiz.classList.add('entrar');
        window.scrollTo(0, 0);
      }
    },
    irPara: function (id) {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  /* Links da prévia: âncoras rolam a página; ações mostram um aviso */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    var h = a.getAttribute('href') || '';
    if (h.charAt(0) === '#' && h.length > 1 && h !== '#acao') { window.SIM.irPara(h.slice(1)); return; }
    var t = document.getElementById('toast');
    t.textContent = 'No site pronto, este botão leva o cliente direto para o seu WhatsApp ou agenda.';
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 2600);
  });
})();
