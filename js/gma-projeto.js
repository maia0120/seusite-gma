/* =====================================================================
   GMA · PROJETO  (arquivo COMUM aos dois simuladores)
   ---------------------------------------------------------------------
   Este arquivo é IGUAL no seusite-gma e no seucardapio-gma.
   Ao mudar um, copie para o outro (o teste tests/combo.mjs do cardápio
   confere se os dois estão iguais).

   O que tem aqui:
   • CONFIG: os endereços dos dois projetos e o WhatsApp da GMA;
   • o FORMATO DE DADOS do projeto (site + cardápio), usado no combo,
     nos formulários "Quero que o Gabriel faça do zero" e no link #p=;
   • os formulários básicos (campos, validação e resumo das respostas);
   • a escolha "Eu monto / Gabriel faz", a revisão e a mensagem.
   Os PREÇOS ficam no precos.js de cada projeto.

   FORMATO DO PROJETO (vai compactado no link: #p=...)
   {
     v: 1,
     nome: 'Ana',                              // quem envia
     site:     { caminho: 'monto' | 'gabriel' | '', dados: {...} | null },
     cardapio: { caminho: 'monto' | 'gabriel' | '', dados: {...} | null },
     respostas: { ... }                        // formulário (veja CAMPOS)
   }
   • site.dados     = o mesmo objeto do link da prévia do site (#d=)
   • cardapio.dados = o mesmo pacote do link do cardápio (#d=)
   • respostas.horarios usa o formato de horários do cardápio:
     { dom: { on: false, a: '09:00', f: '18:00' }, seg: {...}, ... }
   ===================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    /* Endereços públicos dos dois projetos */
    enderecos: {
      site: 'https://seusite-gma.vercel.app/',
      cardapio: 'https://seucardapio-gma.vercel.app/'
    },
    /* Endereços usados quando a página roda no computador (npm run dev) */
    enderecosLocais: {
      site: 'http://localhost:4173/',
      cardapio: 'http://localhost:4174/'
    },
    whatsapp: '5511993828372',
    whatsappLegivel: '(11) 99382-8372',
    textos: {
      monto: 'Você monta no simulador, vendo a prévia na hora, e me envia. Eu deixo tudo pronto a partir do que você montou.',
      gabriel: 'Você responde um briefing rápido com o essencial e eu cuido de textos, estrutura, visual e escolhas. A revisão está inclusa: ajustamos tudo o que já faz parte do projeto (textos, cores, fotos, informações). Se quiser acrescentar coisas novas, como mais páginas, seções ou funcionalidades, o valor muda e eu te passo o orçamento antes.',
      lembreteRevisao: 'Revisão inclusa: ajustes no que já faz parte do projeto não mudam o preço. Novas páginas, seções ou funcionalidades são orçadas à parte.',
      lembreteFotos: 'Mande suas fotos e sua logo aqui na conversa'
    }
  };

  /* ------------------------------------------------------------------
     UTILIDADES
     ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function reais(v) { return 'R$ ' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function mascaraTel(v) {
    var d = String(v || '').replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  function telOk(v) { var d = String(v || '').replace(/\D/g, ''); return d.length >= 10 && d.length <= 11; }
  function local() { return /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }
  /* Endereço de um dos projetos ('site' ou 'cardapio') */
  function endereco(qual) { return (local() ? CONFIG.enderecosLocais : CONFIG.enderecos)[qual]; }

  function codificar(obj) { return LZString.compressToEncodedURIComponent(JSON.stringify(obj)); }
  function decodificar(txt) {
    try { var j = LZString.decompressFromEncodedURIComponent(String(txt || '')); return j ? JSON.parse(j) : null; } catch (e) { return null; }
  }

  /* ------------------------------------------------------------------
     HORÁRIOS (mesmo formato do cardápio)
     ------------------------------------------------------------------ */
  var DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  var DIAS_NOME = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  var DIAS_CURTO = ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'];
  var ORDEM = [1, 2, 3, 4, 5, 6, 0];
  function horariosPadrao() {
    var h = {};
    DIAS.forEach(function (d, i) { h[d] = { on: i >= 1 && i <= 6, a: '09:00', f: i === 6 ? '13:00' : '18:00' }; });
    return h;
  }
  function horaOk(t) { return /^\d{2}:\d{2}$/.test(t || ''); }
  function normalizarHorarios(h) {
    var r = {}, p = horariosPadrao();
    DIAS.forEach(function (d) {
      var x = (h || {})[d] || {};
      r[d] = { on: h ? !!x.on : p[d].on, a: horaOk(x.a) ? x.a : p[d].a, f: horaOk(x.f) ? x.f : p[d].f };
    });
    return r;
  }
  /* compacto para links: ['', '0900-1800', ...] (domingo primeiro; '' = fechado) */
  function compactarHorarios(h) {
    return DIAS.map(function (d) { var x = h && h[d]; return x && x.on ? x.a.replace(':', '') + '-' + x.f.replace(':', '') : ''; });
  }
  function expandirHorarios(a) {
    if (!Array.isArray(a) || a.length !== 7) return null;
    var h = {};
    DIAS.forEach(function (d, i) {
      var m = /^(\d{2})(\d{2})-(\d{2})(\d{2})$/.exec(String(a[i] || ''));
      h[d] = m ? { on: true, a: m[1] + ':' + m[2], f: m[3] + ':' + m[4] } : { on: false, a: '09:00', f: '18:00' };
    });
    return h;
  }
  function horaTxt(t) { var p = t.split(':'); return (+p[0]) + 'h' + (p[1] !== '00' ? p[1] : ''); }
  /* Texto corrido: "Seg. a sex., das 9h às 18h · Sáb., das 9h às 13h" */
  function horariosTexto(h) {
    if (!h) return '';
    var grupos = [];
    ORDEM.forEach(function (i) {
      var x = h[DIAS[i]], t = x && x.on ? 'das ' + horaTxt(x.a) + ' às ' + horaTxt(x.f) : '';
      var u = grupos[grupos.length - 1];
      if (u && u.t === t) u.dias.push(i); else grupos.push({ t: t, dias: [i] });
    });
    var txt = grupos.filter(function (g) { return g.t; }).map(function (g) {
      var d = g.dias, nome = d.length === 1 ? DIAS_CURTO[d[0]] : d.length === 2 ? DIAS_CURTO[d[0]] + ' e ' + DIAS_CURTO[d[1]].toLowerCase() : DIAS_CURTO[d[0]] + ' a ' + DIAS_CURTO[d[d.length - 1]].toLowerCase();
      return nome + ', ' + g.t;
    }).join(' · ');
    return txt || 'Sem horário definido';
  }
  /* Editor de horários (mesmo visual do simulador de cardápio) */
  function htmlHoras(h, id) {
    h = normalizarHorarios(h);
    return '<div class="gp-horas" data-gp-horas="' + esc(id) + '">' + ORDEM.map(function (i) {
      var d = DIAS[i], x = h[d], nome = DIAS_NOME[i];
      return '<div class="gp-hora' + (x.on ? '' : ' off') + '" data-dia="' + d + '"><label class="gp-hora-dia"><span class="gp-sw"><input type="checkbox" data-gp-hora="on"' + (x.on ? ' checked' : '') + ' aria-label="Aberto ' + nome + '"><i></i></span>' + nome + '</label>' +
        '<div class="gp-hora-t"><input type="time" data-gp-hora="a" value="' + x.a + '" aria-label="Abre ' + nome + '"><span>às</span><input type="time" data-gp-hora="f" value="' + x.f + '" aria-label="Fecha ' + nome + '"></div><span class="gp-hora-fechado">Fechado</span></div>';
    }).join('') + '</div><button class="lnk gp-copiar-hora" type="button" data-gp-copiar-hora="' + esc(id) + '">Copiar o horário de segunda para todos os dias abertos</button>';
  }
  /* Trata o evento de um editor de horários. Devolve true se era dele. */
  function lerHora(t, h) {
    if (!t.dataset || !t.dataset.gpHora) return false;
    var linha = t.closest('.gp-hora'), x = h[linha.dataset.dia];
    if (t.dataset.gpHora === 'on') { x.on = t.checked; linha.classList.toggle('off', !t.checked); }
    else if (horaOk(t.value)) x[t.dataset.gpHora] = t.value;
    return true;
  }
  function copiarSegunda(h) {
    if (!h.seg.on) return false;
    DIAS.forEach(function (d) { if (h[d].on) { h[d].a = h.seg.a; h[d].f = h.seg.f; } });
    return true;
  }

  /* ------------------------------------------------------------------
     FORMULÁRIOS "QUERO QUE O GABRIEL FAÇA DO ZERO"
     Campos (as chaves são as mesmas em "respostas" nos dois projetos)
     ------------------------------------------------------------------ */
  var CAMPOS = {
    /* Sobre o negócio (vale para o site e para o cardápio) */
    negocio:   { rotulo: 'Nome do negócio', tipo: 'texto', obrig: true, max: 60, auto: 'organization' },
    ramo:      { rotulo: 'Ramo do negócio', tipo: 'texto', obrig: true, max: 60, ph: 'Ex.: confeitaria, salão de beleza, oficina' },
    cidade:    { rotulo: 'Cidade', tipo: 'texto', max: 60, ph: 'Ex.: Carapicuíba/SP' },
    whats:     { rotulo: 'WhatsApp do negócio', tipo: 'tel', obrig: true },
    insta:     { rotulo: 'Instagram', tipo: 'texto', max: 40, ph: '@seunegocio' },
    endereco:  { rotulo: 'Endereço', tipo: 'texto', max: 120, ph: 'Rua, número – bairro, cidade', dica: 'Opcional. Deixe em branco se atende só online ou em domicílio.', auto: 'street-address' },
    horarios:  { rotulo: 'Horários de funcionamento', tipo: 'horas', dica: 'Pelo horário de Brasília.' },
    sobre:     { rotulo: 'Conte um pouco sobre o seu negócio', tipo: 'area', obrig: true, max: 800, dica: 'Duas ou três frases bastam: há quanto tempo existe, quem está à frente, como você trabalha.', ph: 'Ex.: Faço bolos e doces caseiros há 6 anos, tudo feito por mim, com receitas de família.' },
    diferencial:{ rotulo: 'Por que os clientes escolhem você?', tipo: 'area', max: 400, dica: 'Opcional. O que você faz de diferente ou melhor.', ph: 'Ex.: atendimento rápido, ingredientes naturais, preço justo' },
    publico:   { rotulo: 'Quem são os seus clientes?', tipo: 'texto', max: 160, dica: 'Opcional.', ph: 'Ex.: famílias do bairro, noivas, empresas da região' },
    logoFotos: { rotulo: 'Você já tem logo e fotos?', tipo: 'escolha', opcoes: ['Tenho logo e fotos', 'Só a logo', 'Só fotos', 'Ainda não tenho'] },

    /* Site */
    objetivo:  { rotulo: 'O que você mais quer que o visitante faça?', tipo: 'escolha', obrig: true, opcoes: ['Chamar no WhatsApp', 'Pedir um orçamento', 'Agendar um horário', 'Visitar o local', 'Conhecer o meu trabalho'] },
    servicos:  { rotulo: 'Principais serviços ou produtos', tipo: 'area', obrig: true, max: 800, dica: 'Uma lista simples, do jeito que você fala com os clientes. Se quiser, coloque preço ou uma frase sobre cada um.', ph: 'Ex.: corte feminino, coloração, escova, manicure' },
    tom:       { rotulo: 'Como o site deve falar com o cliente?', tipo: 'escolha', opcoes: ['Mais formal', 'Próximo e descontraído', 'Pode escolher por mim'] },
    estilo:    { rotulo: 'Estilo preferido', tipo: 'escolha', opcoes: [{ id: 'institucional', rotulo: 'Institucional', dica: 'sofisticado e completo' }, { id: 'direto', rotulo: 'Direto', dica: 'simples, com o WhatsApp em destaque' }, { id: 'escolher', rotulo: 'Pode escolher por mim' }] },
    cores:     { rotulo: 'Cores preferidas', tipo: 'cores', max: 80, ph: 'Ex.: verde-escuro e dourado' },
    referencia:{ rotulo: 'Algum site que você gosta como referência?', tipo: 'texto', max: 200, dica: 'Opcional. Cole o link ou escreva o nome.' },
    dominio:   { rotulo: 'Já tem um endereço próprio (domínio)?', tipo: 'escolha', dica: 'Ex.: seunegocio.com.br', opcoes: ['Já tenho', 'Ainda não, quero ajuda', 'Não sei o que é'] },
    obsSite:   { rotulo: 'Mais alguma coisa sobre o site?', tipo: 'area', max: 600, dica: 'Opcional. Ex.: depoimentos de clientes, perguntas frequentes, algo que não pode faltar.' },

    /* Cardápio */
    produtos:  { rotulo: 'Produtos e preços', tipo: 'produtos', max: 3000, dica: 'Cole a sua lista, um produto por linha. Se tiver categorias, escreva o nome da categoria numa linha antes.', ph: 'BOLOS\nBolo de pote - 12,00\nFatia de torta de limão - 9,00\nDOCINHOS\nBrigadeiro - 3,50' },
    opcoes:    { rotulo: 'Algum produto tem opções?', tipo: 'area', max: 600, dica: 'Opcional. Tamanhos, sabores, adicionais (com o preço extra, se tiver).', ph: 'Ex.: Açaí 300 ml, 500 ml e 700 ml; adicionais: leite em pó +2,00, Nutella +4,00' },
    destaques: { rotulo: 'Quais são os mais pedidos?', tipo: 'texto', max: 200, dica: 'Opcional. Eles ganham destaque no cardápio.' },
    entrega:   { rotulo: 'Como o cliente recebe o pedido?', tipo: 'escolha', obrig: true, opcoes: [{ id: 'retirada', rotulo: 'Só retirada' }, { id: 'combinar', rotulo: 'Entrega a combinar' }, { id: 'bairro', rotulo: 'Entrega com taxa por bairro' }] },
    taxas:     { rotulo: 'Bairros e taxas de entrega', tipo: 'area', max: 800, se: ['entrega', 'bairro'], dica: 'Um bairro por linha.', ph: 'Centro - 5,00\nVila Nova - 7,00' },
    pagamento: { rotulo: 'Formas de pagamento', tipo: 'multi', max: 120, opcoes: ['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro', 'Vale-refeição'] },
    minimo:    { rotulo: 'Tem pedido mínimo?', tipo: 'texto', max: 40, dica: 'Opcional.', ph: 'Ex.: R$ 30,00' },
    encomendas:{ rotulo: 'Trabalha com encomendas?', tipo: 'encomendas' },
    obsCardapio:{ rotulo: 'Mais alguma coisa sobre o cardápio?', tipo: 'area', max: 600, dica: 'Opcional. Ex.: produtos que acabam rápido, dias com cardápio diferente.' },

    nome:      { rotulo: 'Seu nome', tipo: 'texto', obrig: true, max: 60, auto: 'name' }
  };
  var ANTECEDENCIAS = [0, 1, 2, 3, 5, 7];

  /* Monta as seções do briefing.
     o.comum: 'site' (só site), 'cardapio' (só cardápio), 'ambos' ou '' (dados já vieram do site)
     o.site / o.cardapio: incluir a parte específica de cada serviço */
  function plano(o) {
    var s = [];
    if (o.comum) {
      var c = ['negocio', 'ramo', 'cidade', 'whats', 'insta', 'endereco'];
      if (o.comum !== 'site') c.push('horarios');
      c.push('sobre');
      if (o.comum !== 'cardapio') c = c.concat(['diferencial', 'publico']);
      c.push('logoFotos');
      s.push({ id: 'comum', titulo: 'Sobre o seu negócio', nota: o.comum === 'ambos' ? 'Estas respostas valem para o site e para o cardápio: você responde uma vez só.' : '', campos: c });
    }
    if (o.site) s.push({ id: 'site', titulo: 'Sobre o seu site', campos: ['objetivo', 'servicos', 'tom', 'estilo', 'cores', 'referencia', 'dominio', 'obsSite'] });
    if (o.cardapio) s.push({ id: 'cardapio', titulo: 'Sobre o seu cardápio', campos: ['produtos', 'opcoes', 'destaques', 'entrega', 'taxas', 'pagamento', 'minimo', 'encomendas', 'obsCardapio'] });
    return s;
  }
  /* Campo que só vale conforme outra resposta (ex.: taxas só com entrega por bairro) */
  function campoAtivo(k, r) { var se = CAMPOS[k] && CAMPOS[k].se; return !se || r[se[0]] === se[1]; }

  function respostasVazias() {
    return { negocio: '', ramo: '', cidade: '', whats: '', insta: '', endereco: '', horarios: horariosPadrao(),
      sobre: '', diferencial: '', publico: '', logoFotos: '',
      objetivo: '', servicos: '', tom: '', estilo: '', cores: '', coresEscolher: false, referencia: '', dominio: '', obsSite: '',
      produtos: '', produtosFoto: false, opcoes: '', destaques: '', entrega: '', taxas: '', pagamento: '', minimo: '',
      encomendas: '', antecedencia: 2, obsCardapio: '', nome: '' };
  }
  function normalizarRespostas(r) {
    var v = respostasVazias(), o = r || {};
    Object.keys(v).forEach(function (k) {
      if (k === 'horarios') v.horarios = normalizarHorarios(o.horarios);
      else if (typeof v[k] === 'boolean') v[k] = !!o[k];
      else if (k === 'antecedencia') v[k] = ANTECEDENCIAS.indexOf(+o[k]) > -1 ? +o[k] : 2;
      else if (o[k] != null) v[k] = String(o[k]).slice(0, (CAMPOS[k] && CAMPOS[k].max) || 200);
    });
    return v;
  }
  /* Para o link: horários compactos e só o que foi preenchido */
  function compactarRespostas(r) {
    var o = {};
    Object.keys(r || {}).forEach(function (k) {
      var x = r[k];
      if (k === 'horarios') o.horarios = compactarHorarios(x);
      else if (x !== '' && x !== false && x != null) o[k] = x;
    });
    return o;
  }
  function expandirRespostas(o) {
    o = o || {};
    var r = copia(o);
    r.horarios = Array.isArray(o.horarios) ? expandirHorarios(o.horarios) : o.horarios;
    return normalizarRespostas(r);
  }

  function htmlCampo(k, r, pref) {
    var c = CAMPOS[k], id = pref + k, v = r[k], req = c.obrig ? ' <span class="req">*</span>' : '';
    var dica = c.dica ? '<span class="hint">' + esc(c.dica) + '</span>' : '';
    var err = '<p class="err">' + (k === 'whats' ? 'Preencha um WhatsApp com DDD.' : k === 'produtos' ? 'Cole a lista de produtos ou marque que vai mandar uma foto.' : c.tipo === 'escolha' ? 'Escolha uma opção.' : 'Preencha este campo.') + '</p>';
    var h = '<div class="q gp-q" data-gp-q="' + k + '"' + (c.se ? ' data-gp-se="' + c.se[0] + ':' + c.se[1] + '"' + (campoAtivo(k, r) ? '' : ' hidden') : '') + '>';
    if (c.tipo === 'texto' || c.tipo === 'tel') {
      h += '<label class="lbl" for="' + id + '">' + esc(c.rotulo) + req + dica + '</label>' +
        '<input class="field" id="' + id + '" data-gp="' + k + '"' + (c.tipo === 'tel' ? ' type="tel" inputmode="tel" placeholder="(11) 99999-9999" maxlength="16"' : ' maxlength="' + c.max + '"') +
        (c.ph ? ' placeholder="' + esc(c.ph) + '"' : '') + (c.auto ? ' autocomplete="' + c.auto + '"' : '') + (k === 'insta' ? ' autocapitalize="off"' : '') + ' value="' + esc(v) + '">';
    } else if (c.tipo === 'area') {
      h += '<label class="lbl" for="' + id + '">' + esc(c.rotulo) + req + dica + '</label><textarea class="field" id="' + id + '" data-gp="' + k + '" maxlength="' + c.max + '"' + (c.ph ? ' placeholder="' + esc(c.ph) + '"' : '') + '>' + esc(v) + '</textarea>';
    } else if (c.tipo === 'escolha') {
      h += '<span class="lbl">' + esc(c.rotulo) + req + dica + '</span><div class="chips">' + c.opcoes.map(function (o, i) {
        var ov = typeof o === 'string' ? o : o.id, rot = typeof o === 'string' ? o : o.rotulo;
        return '<input type="radio" name="' + id + '" id="' + id + i + '" value="' + esc(ov) + '" data-gp="' + k + '"' + (v === ov ? ' checked' : '') + '><label for="' + id + i + '">' + esc(rot) + (o.dica ? '<small class="gp-chip-dica">' + esc(o.dica) + '</small>' : '') + '</label>';
      }).join('') + '</div>';
    } else if (c.tipo === 'multi') {
      var marcados = String(v || '').split(', ');
      h += '<span class="lbl">' + esc(c.rotulo) + req + '<span class="hint">Marque todas que aceita.</span></span><div class="chips">' + c.opcoes.map(function (o, i) {
        return '<input type="checkbox" id="' + id + i + '" value="' + esc(o) + '" data-gp="' + k + '" data-gp-multi' + (marcados.indexOf(o) > -1 ? ' checked' : '') + '><label for="' + id + i + '">' + esc(o) + '</label>';
      }).join('') + '</div>';
    } else if (c.tipo === 'cores') {
      h += '<label class="lbl" for="' + id + '">' + esc(c.rotulo) + dica + '</label><input class="field" id="' + id + '" data-gp="cores" maxlength="' + c.max + '" placeholder="' + esc(c.ph) + '" value="' + esc(v) + '"' + (r.coresEscolher ? ' disabled' : '') + '>' +
        '<div class="chips"><input type="checkbox" id="' + id + 'Esc" data-gp="coresEscolher"' + (r.coresEscolher ? ' checked' : '') + '><label for="' + id + 'Esc">Pode escolher por mim</label></div>';
    } else if (c.tipo === 'horas') {
      h += '<span class="lbl">' + esc(c.rotulo) + dica + '</span>' + htmlHoras(r.horarios, pref + 'horas');
    } else if (c.tipo === 'produtos') {
      h += '<label class="lbl" for="' + id + '">' + esc(c.rotulo) + ' <span class="req">*</span>' + dica + '</label><textarea class="field gp-produtos" id="' + id + '" data-gp="produtos" maxlength="' + c.max + '" placeholder="' + esc(c.ph) + '">' + esc(v) + '</textarea>' +
        '<div class="chips"><input type="checkbox" id="' + id + 'Foto" data-gp="produtosFoto"' + (r.produtosFoto ? ' checked' : '') + '><label for="' + id + 'Foto">Vou mandar uma foto do meu cardápio atual pelo WhatsApp</label></div>';
    } else if (c.tipo === 'encomendas') {
      h += '<span class="lbl">' + esc(c.rotulo) + '</span><div class="chips">' + [['sim', 'Sim'], ['nao', 'Não']].map(function (o) {
        return '<input type="radio" name="' + id + '" id="' + id + o[0] + '" value="' + o[0] + '" data-gp="encomendas"' + (v === o[0] ? ' checked' : '') + '><label for="' + id + o[0] + '">' + o[1] + '</label>';
      }).join('') + '</div><div class="gp-antec"' + (v === 'sim' ? '' : ' hidden') + '><label class="lbl gp-sub" for="' + id + 'Dias">Com quantos dias de antecedência?</label><select class="field" id="' + id + 'Dias" data-gp="antecedencia">' +
        ANTECEDENCIAS.map(function (d) { return '<option value="' + d + '"' + (+r.antecedencia === d ? ' selected' : '') + '>' + (d ? d + (d === 1 ? ' dia' : ' dias') + ' antes' : 'No mesmo dia') + '</option>'; }).join('') + '</select></div>';
    }
    return h + err + '</div>';
  }
  /* HTML de todas as seções. pref = prefixo dos ids (ex.: 'gf-') */
  function htmlFormulario(secoes, r, pref) {
    pref = pref || 'gf-';
    return secoes.map(function (s) {
      return '<fieldset class="gp-secao" data-gp-secao="' + s.id + '"><legend class="gp-secao-tit">' + esc(s.titulo) + '</legend>' + (s.nota ? '<p class="gp-nota">' + esc(s.nota) + '</p>' : '') +
        s.campos.map(function (k) { return htmlCampo(k, r, pref); }).join('') + '</fieldset>';
    }).join('');
  }
  /* Lê um evento de input/change. Devolve o nome do campo alterado (ou ''). */
  function lerCampo(t, r) {
    if (lerHora(t, r.horarios)) return 'horarios';
    var k = t.dataset && t.dataset.gp; if (!k) return '';
    if (t.dataset.gpMulti != null) {
      var grupo = t.closest('.gp-q');
      r[k] = Array.prototype.filter.call(grupo.querySelectorAll('[data-gp-multi]'), function (x) { return x.checked; }).map(function (x) { return x.value; }).join(', ');
    }
    else if (t.type === 'checkbox') r[k] = t.checked;
    else if (t.type === 'radio') { if (!t.checked) return ''; r[k] = t.value; }
    else if (k === 'whats') { t.value = mascaraTel(t.value); r[k] = t.value; }
    else if (k === 'antecedencia') r[k] = +t.value;
    else r[k] = t.value;
    var q = t.closest('.gp-q'); if (q) q.classList.remove('bad');
    if (k === 'coresEscolher') { var cf = q && q.querySelector('[data-gp="cores"]'); if (cf) cf.disabled = r[k]; }
    if (k === 'produtosFoto' && q) q.classList.remove('bad');
    if (k === 'encomendas' && q) { var a = q.querySelector('.gp-antec'); if (a) a.hidden = r[k] !== 'sim'; }
    var raiz = t.closest('form') || document;
    Array.prototype.forEach.call(raiz.querySelectorAll('[data-gp-se^="' + k + ':"]'), function (el) { el.hidden = el.dataset.gpSe.split(':')[1] !== r[k]; });
    return k;
  }
  function formatarInsta(r) { if (r.insta && r.insta.trim()) r.insta = '@' + r.insta.trim().replace(/^@+/, '').replace(/\s+/g, ''); }
  /* Campos obrigatórios que faltam: [{ id, rotulo }] */
  function faltando(secoes, r) {
    var l = [];
    secoes.forEach(function (s) {
      s.campos.forEach(function (k) {
        var c = CAMPOS[k], vazio = false;
        if (!campoAtivo(k, r)) return;
        if (k === 'whats') vazio = !telOk(r.whats);
        else if (k === 'produtos') vazio = !String(r.produtos || '').trim() && !r.produtosFoto;
        else if (c.obrig) vazio = !String(r[k] || '').trim();
        if (vazio) l.push({ id: k, rotulo: c.rotulo });
      });
    });
    return l;
  }
  function marcarFaltando(raiz, lista) {
    Array.prototype.forEach.call(raiz.querySelectorAll('.gp-q'), function (q) {
      q.classList.toggle('bad', lista.some(function (x) { return x.id === q.dataset.gpQ; }));
    });
    var p = lista.length && raiz.querySelector('.gp-q[data-gp-q="' + lista[0].id + '"]');
    if (p) { p.scrollIntoView({ block: 'center', behavior: 'smooth' }); var f = p.querySelector('input:not([type=radio]):not([type=checkbox]),textarea'); if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 300); }
  }
  /* Respostas em texto: [{ titulo, linhas: [[rótulo, valor]] }] */
  function valorTexto(k, r) {
    var c = CAMPOS[k], v = r[k];
    if (k === 'horarios') return horariosTexto(r.horarios);
    if (k === 'cores') return r.coresEscolher ? 'Pode escolher por mim' : v;
    if (k === 'produtos') return (String(v || '').trim() ? v.trim() : '') + (r.produtosFoto ? (String(v || '').trim() ? '\n' : '') + '(vou mandar uma foto do meu cardápio atual pelo WhatsApp)' : '');
    if (k === 'encomendas') return v === 'sim' ? 'Sim, com ' + (r.antecedencia ? r.antecedencia + (r.antecedencia === 1 ? ' dia' : ' dias') + ' de antecedência' : 'pedidos no mesmo dia') : v === 'nao' ? 'Não' : '';
    if (k === 'insta' && v) return '@' + String(v).replace(/^@+/, '');
    if (c && c.tipo === 'escolha') { for (var i = 0; i < c.opcoes.length; i++) { var o = c.opcoes[i]; if ((o.id || o) === v) return o.rotulo || o; } }
    return v;
  }
  function resumoRespostas(secoes, r) {
    return secoes.map(function (s) {
      return { titulo: s.titulo, linhas: s.campos.filter(function (k) { return campoAtivo(k, r); }).map(function (k) { return [CAMPOS[k].rotulo, String(valorTexto(k, r) || '').trim()]; }).filter(function (l) { return l[1]; }) };
    }).filter(function (s) { return s.linhas.length; });
  }
  function htmlRespostas(secoes, r) {
    return resumoRespostas(secoes, r).map(function (s) {
      return '<div class="gp-resp"><h3>' + esc(s.titulo) + '</h3><dl>' + s.linhas.map(function (l) { return '<div><dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd></div>'; }).join('') + '</dl></div>';
    }).join('');
  }

  /* ------------------------------------------------------------------
     ESCOLHA "EU MONTO / GABRIEL FAZ"
     o = { servico: 'site' | 'cardapio', precoMonto, precoGabriel, montagem,
           idMonto, idGabriel, rotMonto, rotGabriel }
     ------------------------------------------------------------------ */
  function htmlCaminhos(o) {
    var nome = o.servico === 'site' ? 'site' : 'cardápio';
    var dif = o.precoGabriel && o.precoMonto ? o.precoGabriel - o.precoMonto : o.montagem;
    return '<div class="gp-caminhos">' +
      '<div class="gp-caminho">' +
        '<p class="gp-cam-tit"><b>Eu monto do meu jeito</b></p>' +
        '<p class="gp-cam-tx">' + esc(CONFIG.textos.monto) + '</p>' +
        (o.precoMonto ? '<p class="gp-cam-preco">A partir de <b>' + reais(o.precoMonto) + '</b></p>' : '') +
        '<button class="btn btn-accent" type="button" id="' + o.idMonto + '">' + esc(o.rotMonto || 'Montar o meu ' + nome) + '</button>' +
      '</div>' +
      '<div class="gp-caminho gp-cam-gab">' +
        '<p class="gp-cam-tit"><b>Quero que o Gabriel faça do zero</b></p>' +
        '<p class="gp-cam-tx">' + esc(CONFIG.textos.gabriel) + '</p>' +
        (o.precoGabriel ? '<p class="gp-cam-preco">A partir de <b>' + reais(o.precoGabriel) + '</b>' + (dif ? '<small>+ ' + reais(dif) + ' de montagem pela GMA</small>' : '') + '</p>' : '') +
        '<button class="btn btn-line" type="button" id="' + o.idGabriel + '">' + esc(o.rotGabriel || 'Responder o briefing') + '</button>' +
      '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------
     REVISÃO E TOTAL
     itens = [{ id: 'site' | 'cardapio', nome, caminho, detalhe, preco (número ou null), partes: [[rótulo, valor]] }]
     desconto = { tipo: 'pct' | 'valor', valor, rotulo } (só vale com 2 serviços ou mais)
     ------------------------------------------------------------------ */
  function nomeCaminho(c) { return c === 'gabriel' ? 'Gabriel faz do zero' : 'Eu monto'; }
  function totais(itens, desconto) {
    var sub = 0, conhecido = true;
    itens.forEach(function (i) { if (i.preco == null) conhecido = false; else sub += i.preco; });
    var d = 0;
    if (desconto && itens.length >= 2 && desconto.valor > 0) d = desconto.tipo === 'pct' ? Math.round(sub * desconto.valor / 100) : Math.min(sub, desconto.valor);
    return { sub: sub, desconto: d, total: sub - d, conhecido: conhecido };
  }
  function rotuloDesconto(desconto) { return (desconto && desconto.rotulo ? desconto.rotulo : 'Desconto de combo') + (desconto && desconto.tipo === 'pct' ? ' (' + desconto.valor + '%)' : ''); }
  function htmlRevisao(itens, desconto, titulo) {
    var t = totais(itens, desconto);
    return '<div class="gp-revisao"><h3>' + esc(titulo || 'Revisão do pedido') + '</h3><ul class="gp-rv-itens">' + itens.map(function (i) {
      return '<li class="gp-rv-item" data-servico="' + esc(i.id) + '"><div class="gp-rv-tx"><b>' + esc(i.nome) + '</b><span class="gp-rv-cam gp-rv-' + (i.caminho === 'gabriel' ? 'gab' : 'monto') + '">' + esc(nomeCaminho(i.caminho)) + '</span>' +
        (i.detalhe ? '<small>' + esc(i.detalhe) + '</small>' : '') +
        (i.partes && i.partes.length > 1 ? '<ul class="gp-rv-partes">' + i.partes.map(function (p) { return '<li><span>' + esc(p[0]) + '</span><span>' + reais(p[1]) + '</span></li>'; }).join('') + '</ul>' : '') +
        '</div><span class="gp-rv-preco">' + (i.preco == null ? 'a confirmar' : 'a partir de ' + reais(i.preco)) + '</span></li>';
    }).join('') +
      (t.desconto ? '<li class="gp-rv-desc"><span>' + esc(rotuloDesconto(desconto)) + '</span><span>- ' + reais(t.desconto) + '</span></li>' : '') +
      '</ul><div class="gp-rv-total"><span>Total estimado</span><b>' + (t.conhecido ? 'A partir de ' + reais(t.total) : 'A confirmar') + '</b></div>' +
      '<p class="gp-rv-nota">' + esc(CONFIG.textos.lembreteRevisao) + '</p></div>';
  }

  /* ------------------------------------------------------------------
     MENSAGEM DO WHATSAPP (para o Gabriel)
     o = { abertura, nome, itens, desconto, blocos: [{ titulo, linhas: [[r, v]] }], link, linkRotulo }
     ------------------------------------------------------------------ */
  function linhaMsg(r, v) { v = String(v == null ? '' : v).trim(); return v ? '*' + r + ':* ' + (v.indexOf('\n') > -1 ? '\n' + v : v) + '\n' : ''; }
  function mensagem(o) {
    var t = (o.abertura || 'Olá, Gabriel!') + '\n\n';
    t += linhaMsg('Nome', o.nome);
    if (o.itens && o.itens.length) {
      var tt = totais(o.itens, o.desconto);
      t += '\n*O que eu quero:*\n' + o.itens.map(function (i) {
        return '• ' + i.nome + ' – ' + (i.caminho === 'gabriel' ? 'Quero que o Gabriel faça do zero' : 'Eu monto do meu jeito') +
          (i.detalhe ? ' (' + i.detalhe + ')' : '') + ': ' + (i.preco == null ? 'valor a confirmar' : 'a partir de ' + reais(i.preco)) +
          (i.partes && i.partes.length > 1 ? ' [' + i.partes.map(function (p) { return p[0].toLowerCase() + ' ' + reais(p[1]); }).join(' + ') + ']' : '');
      }).join('\n') + '\n';
      if (tt.desconto) t += '• ' + rotuloDesconto(o.desconto) + ': - ' + reais(tt.desconto) + '\n';
      t += '*Total estimado:* ' + (tt.conhecido ? 'a partir de ' + reais(tt.total) : 'a confirmar') + '\n';
    }
    (o.blocos || []).forEach(function (b) {
      if (!b || !b.linhas || !b.linhas.length) return;
      t += '\n*' + b.titulo.toUpperCase() + '*\n' + b.linhas.map(function (l) { return linhaMsg(l[0], l[1]); }).join('');
    });
    if (o.link) t += '\n*' + (o.linkRotulo || 'Ver o projeto') + ':* ' + o.link + '\n';
    t += '\n' + CONFIG.textos.lembreteRevisao + '\n\n' + CONFIG.textos.lembreteFotos + ' 📸';
    return t.replace(/\n{3,}/g, '\n\n').trim();
  }
  function abrirWhats(texto) {
    var url = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(texto);
    var w = window.open(url, '_blank'); if (!w) location.href = url;
    return url;
  }

  window.GMAProjeto = {
    CONFIG: CONFIG, endereco: endereco, codificar: codificar, decodificar: decodificar,
    esc: esc, reais: reais, mascaraTel: mascaraTel, telOk: telOk,
    DIAS: DIAS, horariosPadrao: horariosPadrao, normalizarHorarios: normalizarHorarios, horariosTexto: horariosTexto,
    compactarHorarios: compactarHorarios, expandirHorarios: expandirHorarios, htmlHoras: htmlHoras, lerHora: lerHora, copiarSegunda: copiarSegunda,
    CAMPOS: CAMPOS, plano: plano, respostasVazias: respostasVazias, normalizarRespostas: normalizarRespostas,
    compactarRespostas: compactarRespostas, expandirRespostas: expandirRespostas,
    htmlFormulario: htmlFormulario, lerCampo: lerCampo, formatarInsta: formatarInsta, faltando: faltando, marcarFaltando: marcarFaltando,
    resumoRespostas: resumoRespostas, htmlRespostas: htmlRespostas,
    htmlCaminhos: htmlCaminhos, nomeCaminho: nomeCaminho, totais: totais, htmlRevisao: htmlRevisao,
    mensagem: mensagem, abrirWhats: abrirWhats
  };
})();
