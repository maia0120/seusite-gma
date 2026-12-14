/* =====================================================================
   DADOS DO SITE · funções puras, sem tela
   ---------------------------------------------------------------------
   Usado pelo simulador (app.js) e também pelo simulador de cardápio no
   combo site + cardápio (ele carrega este arquivo, o nichos.js e o
   precos.js daqui para montar o site completo com a seção Cardápio).
   • estado do formulário  →  link da prévia (#d=...) e de volta
   • estado  →  dados prontos para desenhar (modelos.js)
   • preços (precos.js), identidade para o cardápio e resumo
   ===================================================================== */
(function () {
  'use strict';

  function porId(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function slug(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '').slice(0, 30);
  }

  function estadoVazio() {
    return {
      etapa: 0, maxEtapa: 1,
      nicho: '', ramo: '', modelo: 'institucional',
      negocio: '', cor: '', corPerso: false,
      titulo: '', subtitulo: '', sobre: '',
      servicos: [], servEditados: false,
      whats: '', insta: '', endereco: '', horario: '', acao: '',
      fotos: '', extras: '', prazo: '', obs: '', nome: '',
      textos: {},      /* textos alterados direto na prévia: { "caminho": "texto" } */
      combo: false,    /* montado no combo site + cardápio (?combo=cardapio) */
      horarios: null   /* horários por dia (combo): mesmo formato do cardápio */
    };
  }

  function nichoDe(st, CFG, vitrine) { return porId(CFG.nichos, st.nicho) || porId(CFG.nichos, vitrine) || CFG.nichos[0]; }
  function modelosDoNicho(n, CFG) { return Object.keys(n.visual).filter(function (k) { return CFG.modelos[k]; }); }
  function modeloDe(st, CFG, n) { var l = modelosDoNicho(n, CFG); return l.indexOf(st.modelo) > -1 ? st.modelo : l[0]; }
  function acaoDe(st, CFG, n) { return porId(CFG.acoes, st.acao) || porId(CFG.acoes, n.acaoPadrao) || CFG.acoes[0]; }
  function corDe(st, n) { return /^#[0-9a-f]{6}$/i.test(st.cor) ? st.cor : n.cores[0]; }

  /* ------------------------------------------------------------------
     LINK DA PRÉVIA (objeto curto compactado com lz-string)
     ------------------------------------------------------------------ */
  var CURTO = { nicho: 'n', ramo: 'r', modelo: 'm', negocio: 'g', cor: 'c', titulo: 't', subtitulo: 's', sobre: 'b', whats: 'w', insta: 'i', endereco: 'e', horario: 'h', acao: 'a', fotos: 'f', extras: 'x', prazo: 'p', obs: 'o', nome: 'u' };
  function objeto(st, CFG) {
    var o = { v: 1 };
    Object.keys(CURTO).forEach(function (k) { if (st[k]) o[CURTO[k]] = st[k]; });
    var nc = porId(CFG.nichos, st.nicho);
    if (!st.corPerso && nc && st.cor === nc.cores[0]) delete o.c;
    var sv = st.servicos.filter(function (s) { return s.nome || s.desc || s.preco; })
      .map(function (s) { var a = [s.nome || '', s.desc || '', s.preco || '']; while (a.length > 1 && !a[a.length - 1]) a.pop(); return a; });
    if (sv.length) o.v2 = sv;
    if (st.textos && Object.keys(st.textos).length) o.tx = st.textos;
    if (st.combo) o.cb = 1;
    if (st.horarios && window.GMAProjeto) o.hs = GMAProjeto.compactarHorarios(st.horarios);
    return o;
  }
  function deObjeto(o, CFG) {
    if (!o || typeof o !== 'object') return null;
    var st = estadoVazio();
    Object.keys(CURTO).forEach(function (k) { if (typeof o[CURTO[k]] === 'string') st[k] = o[CURTO[k]].slice(0, 800); });
    if (!porId(CFG.nichos, st.nicho)) st.nicho = CFG.nichos[0].id;
    st.servicos = (o.v2 || []).slice(0, CFG.maxServicos).map(function (a) { return { nome: String(a[0] || ''), desc: String(a[1] || ''), preco: String(a[2] || '') }; });
    st.servEditados = true;
    var n = porId(CFG.nichos, st.nicho);
    st.corPerso = !!st.cor && n.cores.indexOf(st.cor) < 0;
    if (!st.servicos.length) st.servicos = copia(n.exemplo.servicos);
    st.textos = limparTextos(o.tx);
    st.combo = o.cb === 1;
    if (o.hs && window.GMAProjeto) st.horarios = GMAProjeto.expandirHorarios(o.hs);
    return st;
  }
  function codificar(st, CFG) { return LZString.compressToEncodedURIComponent(JSON.stringify(objeto(st, CFG))); }
  function decodificar(txt, CFG) {
    var json = LZString.decompressFromEncodedURIComponent(txt);
    if (!json) return null;
    return deObjeto(JSON.parse(json), CFG);
  }
  /* Só aceita caminhos simples e textos curtos (vêm do link ou do aparelho) */
  function limparTextos(o) {
    var r = {};
    if (!o || typeof o !== 'object') return r;
    Object.keys(o).slice(0, 300).forEach(function (k) {
      if (/^(pagina|secoes|fixos|destaques|acao|rotuloTopo)(\.[A-Za-z0-9]+)*$/.test(k) && typeof o[k] === 'string') r[k] = o[k].slice(0, 600);
    });
    return r;
  }

  /* ------------------------------------------------------------------
     DADOS PARA DESENHAR (campo vazio = exemplo do nicho)
     ------------------------------------------------------------------ */
  function dados(st, CFG, vitrine) {
    var n = nichoDe(st, CFG, vitrine), ex = n.exemplo, mId = modeloDe(st, CFG, n), mod = CFG.modelos[mId];
    var servs = st.servicos.filter(function (s) { return s.nome || s.desc || s.preco; });
    if (!servs.length) servs = ex.servicos;
    var negocio = st.negocio.trim() || ex.negocio;
    var secoes = {};
    Object.keys(CFG.secoesPadrao || {}).forEach(function (k) { secoes[k] = Object.assign({}, CFG.secoesPadrao[k], (n.secoes || {})[k]); });
    var insta = st.insta.trim() ? '@' + st.insta.trim().replace(/^@+/, '') : '@' + (slug(negocio) || 'seunegocio');
    var horario = st.horario.trim();
    if (st.combo && st.horarios && window.GMAProjeto) horario = GMAProjeto.horariosTexto(st.horarios);
    var d = {
      layout: mod.layout, nichoId: n.id, visual: n.visual[mId], cor: corDe(st, n),
      negocio: negocio,
      titulo: st.titulo.trim() || ex.titulo,
      subtitulo: st.subtitulo.trim() || ex.subtitulo,
      sobre: st.sobre.trim() || ex.sobre,
      servicos: servs.map(function (s) { return { nome: s.nome || 'Novo serviço', desc: s.desc, preco: s.preco }; }),
      whats: st.whats.trim() || '(11) 99999-9999',
      insta: insta,
      endereco: st.endereco.trim() || 'Rua Exemplo, 123 – Centro',
      horario: horario || ex.horario,
      acao: acaoDe(st, CFG, n),
      destaques: ex.destaques, iconesServicos: ex.iconesServicos, iconeNicho: n.icone,
      rotuloTopo: (n.outro && st.ramo.trim()) || ex.rotuloTopo,
      pagina: n.paginaInstitucional || null,
      secoes: secoes, fotos: n.fotos || null,
      /* combo: o site ganha a seção Cardápio (aqui só o espaço reservado) */
      cardapio: st.combo ? { reservado: true } : null
    };
    return aplicarTextos(d, st.textos);
  }
  /* Textos alterados direto na prévia: grava cada um no seu caminho */
  function aplicarTextos(d, tx) {
    var ks = Object.keys(tx || {});
    if (!ks.length) return d;
    d.pagina = copia(d.pagina || {}); d.secoes = copia(d.secoes); d.destaques = (d.destaques || []).slice();
    d.acao = Object.assign({}, d.acao); d.fixos = {};
    ks.forEach(function (k) {
      var p = k.split('.'), o = d;
      for (var i = 0; i < p.length - 1; i++) {
        if (o[p[i]] == null || typeof o[p[i]] !== 'object') o[p[i]] = /^\d+$/.test(p[i + 1]) ? [] : {};
        o = o[p[i]];
      }
      if (/^\d+$/.test(p[p.length - 1]) && Array.isArray(o) && +p[p.length - 1] >= o.length) return;
      o[p[p.length - 1]] = tx[k];
    });
    return d;
  }

  /* ------------------------------------------------------------------
     PREÇOS (precos.js)
     ------------------------------------------------------------------ */
  function P() { return window.SITE_PRECOS || { modelos: {}, montagemGMA: 0 }; }
  function precoModelo(id) { return (P().modelos || {})[id] || 0; }
  function menorPreco() {
    var v = Object.keys(P().modelos || {}).map(function (k) { return P().modelos[k]; }).filter(Boolean);
    return v.length ? Math.min.apply(null, v) : 0;
  }
  /* Modelo mais barato (usado quando a pessoa deixa o Gabriel escolher) */
  function modeloMaisBarato() {
    var m = P().modelos || {}, ids = Object.keys(m).filter(function (k) { return m[k]; });
    ids.sort(function (a, b) { return m[a] - m[b]; });
    return ids[0] || '';
  }
  /* Montagem pela GMA: um valor só (número) ou um valor por modelo ({ direto: 100, ... }) */
  function montagem(id) {
    var v = P().montagemGMA;
    if (typeof v === 'number') return v;
    return (v || {})[id || modeloMaisBarato()] || 0;
  }
  /* Item da revisão (formato do GMAProjeto) para o site montado pela pessoa */
  function itemMonto(st, CFG) {
    var n = nichoDe(st, CFG), m = modeloDe(st, CFG, n), pr = precoModelo(m);
    return { id: 'site', nome: 'Site', caminho: 'monto', detalhe: 'Modelo ' + CFG.modelos[m].nome, preco: pr || null };
  }
  /* Item da revisão para o site feito pelo Gabriel (estilo do formulário) */
  function itemGabriel(estilo, CFG) {
    var mod = CFG && CFG.modelos && CFG.modelos[estilo];
    var base = mod ? precoModelo(estilo) : menorPreco(), mont = montagem(mod ? estilo : '');
    return { id: 'site', nome: 'Site', caminho: 'gabriel', detalhe: mod ? 'Modelo ' + mod.nome : 'Modelo escolhido pelo Gabriel',
      preco: base ? base + mont : null, partes: [[mod ? 'Modelo ' + mod.nome : 'Modelo', base], ['Montagem pela GMA', mont]] };
  }

  /* ------------------------------------------------------------------
     PARA O CARDÁPIO (combo): identidade no formato do cardápio e visual
     ------------------------------------------------------------------ */
  function identidade(st, CFG) {
    var n = nichoDe(st, CFG), ex = n.exemplo;
    return {
      nome: st.negocio.trim() || ex.negocio,
      frase: '',
      logo: '',
      cor: corDe(st, n),
      whats: st.whats.trim(),
      insta: st.insta.trim().replace(/^@+/, ''),
      endereco: st.endereco.trim(),
      horarios: st.horarios || null
    };
  }
  function visual(st, CFG) {
    var n = nichoDe(st, CFG), m = modeloDe(st, CFG, n), v = n.visual[m] || {};
    return { modelo: m, modeloNome: CFG.modelos[m].nome, layout: CFG.modelos[m].layout, escuro: !!v.escuro, fonteTitulo: v.fonteTitulo, fonteTexto: v.fonteTexto, fundo: v.fundo };
  }
  /* Resumo do site montado, em linhas [rótulo, valor] (mensagem do combo) */
  function resumo(st, CFG) {
    var n = nichoDe(st, CFG), m = modeloDe(st, CFG, n);
    var sv = st.servicos.filter(function (s) { return s.nome || s.desc; }).map(function (s) { return s.nome + (s.preco ? ' (' + s.preco + ')' : ''); });
    var horario = st.combo && st.horarios && window.GMAProjeto ? GMAProjeto.horariosTexto(st.horarios) : st.horario;
    return [
      ['Negócio', st.negocio], ['Segmento', n.outro ? 'Outro: ' + (st.ramo || 'não informado') : n.nome], ['Modelo', CFG.modelos[m].nome],
      ['Cor principal', corDe(st, n).toUpperCase()],
      ['Textos', st.titulo || st.subtitulo || st.sobre ? 'personalizados' : 'textos de exemplo por enquanto'],
      ['Serviços', sv.join(', ')], ['WhatsApp', st.whats], ['Instagram', st.insta ? '@' + st.insta.replace(/^@+/, '') : ''],
      ['Endereço', st.endereco], ['Horário', horario], ['No site o cliente deve', acaoDe(st, CFG, n).rotulo],
      ['Logo e fotos', st.fotos], ['Recursos a mais', st.extras], ['Prazo', st.prazo], ['Mais informações', st.obs]
    ].filter(function (l) { return String(l[1] || '').trim(); });
  }

  window.GMASite = {
    estadoVazio: estadoVazio, CURTO: CURTO, objeto: objeto, deObjeto: deObjeto, codificar: codificar, decodificar: decodificar,
    limparTextos: limparTextos, dados: dados, aplicarTextos: aplicarTextos,
    nichoDe: nichoDe, modelosDoNicho: modelosDoNicho, modeloDe: modeloDe, acaoDe: acaoDe, corDe: corDe, slug: slug,
    precoModelo: precoModelo, menorPreco: menorPreco, montagem: montagem, itemMonto: itemMonto, itemGabriel: itemGabriel,
    identidade: identidade, visual: visual, resumo: resumo
  };
})();
