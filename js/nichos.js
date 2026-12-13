/* =====================================================================
   CONFIGURAÇÃO DO SIMULADOR · GMA Soluções Digitais
   ---------------------------------------------------------------------
   Tudo o que é conteúdo fica aqui: nichos, textos de exemplo, dicas,
   cores sugeridas, modelos e o visual de cada modelo em cada nicho.
   A lógica (app.js) e o desenho dos modelos (modelos.js) só leem daqui.

   • Novo nicho: copie um bloco de NICHOS, troque o "id" (sem espaços,
     é ele que vai na URL: ?nicho=id) e os textos.
   • Novo modelo (ex.: um 3º por nicho): cadastre em MODELOS e adicione
     a chave dele em "visual" de cada nicho que deve oferecê-lo.
     Veja o README para o passo a passo.
   ===================================================================== */

window.SIM_CONFIG = {

  /* WhatsApp que recebe os envios (só números, com DDI 55) */
  whatsapp: "5511993828372",
  whatsappLegivel: "(11) 99382-8372",

  /* Link do site principal */
  siteGMA: "https://site-gabriel-maia.vercel.app/",

  /* Endereço público do simulador, usado no link da prévia.
     Deixe vazio para usar o endereço em que a página estiver aberta. */
  urlPublica: "https://seusite-gma.vercel.app/",

  /* Chave do rascunho salvo no aparelho (localStorage) */
  chaveRascunho: "gma-simulador-v1",

  /* Máximo de serviços na lista */
  maxServicos: 8,

  /* Aviso de valor da etapa Finalizar. {modelo} e {preco} são trocados
     pelo modelo escolhido e pelo "precoBase" dele (veja MODELOS abaixo). */
  avisoValor: "O site {modelo} começa a partir de R$ {preco}, no modelo básico. Recursos extras alteram o valor, e eu te passo o orçamento antes, sem compromisso.",

  /* Aviso sobre o que muda o preço (etapas Modelo e Finalizar) e o
     resumo dele que vai na mensagem do WhatsApp */
  avisoEdicao: "Editar o que já está no modelo (textos, cores, fotos, serviços e informações de contato) não altera o preço. O valor só muda se você quiser acrescentar coisas novas, como mais páginas, novas seções ou funcionalidades (ex.: agendamento on-line, loja, área de clientes).",
  avisoEdicaoResumo: "editar textos, cores, fotos, serviços e contatos não altera o preço; só recursos novos (páginas, seções ou funcionalidades) mudam o valor.",

  /* Aviso mostrado no rodapé da prévia */
  avisoFotos: "As fotos são ilustrativas. No seu site, elas serão trocadas pelas fotos que você enviar pelo WhatsApp.",

  /* ------------------------------------------------------------------
     CATEGORIAS da tela de segmentos (cada nicho diz a sua em "categoria")
     ------------------------------------------------------------------ */
  categorias: [
    { id: "beleza", nome: "Beleza e estética" },
    { id: "saude", nome: "Saúde e bem-estar" },
    { id: "profissionais", nome: "Serviços profissionais" },
    { id: "casa", nome: "Casa e construção" },
    { id: "comercio", nome: "Comércio" },
    { id: "educacao", nome: "Educação e eventos" },
    { id: "automotivo", nome: "Automotivo" },
    { id: "turismo", nome: "Turismo e hospedagem" },
    { id: "outros", nome: "Outros" }
  ],

  /* ------------------------------------------------------------------
     TÍTULOS DE SEÇÃO PADRÃO do modelo Institucional (e do Direto, onde
     houver). Cada nicho pode trocar qualquer um em "secoes".
     ------------------------------------------------------------------ */
  secoesPadrao: {
    sobre:       { eyebrow: "Sobre nós", titulo: "Quem somos" },
    servicos:    { eyebrow: "Serviços", titulo: "O que fazemos por você", texto: "Conheça os principais serviços e fale com a gente para saber mais.", curto: "Serviços" },
    processo:    { eyebrow: "Como funciona", titulo: "Como funciona o atendimento", texto: "Um atendimento organizado, claro e sem surpresas em cada etapa." },
    depoimentos: { eyebrow: "Depoimentos", titulo: "Quem conhece, recomenda" },
    galeria:     { eyebrow: "Galeria", titulo: "Galeria", texto: "" },
    faq:         { eyebrow: "Dúvidas", titulo: "Perguntas frequentes", texto: "Não encontrou o que procurava? Fale com a gente, respondemos rapidinho." },
    contato:     { eyebrow: "Contato", titulo: "Fale com a gente" }
  },

  /* ------------------------------------------------------------------
     ETAPAS DO FORMULÁRIO (rótulos da barra de progresso)
     ------------------------------------------------------------------ */
  etapas: ["Nicho", "Modelo", "Identidade", "Textos", "Serviços", "Contato", "Finalizar"],

  /* ------------------------------------------------------------------
     AÇÃO PRINCIPAL DO SITE (mesmas opções do briefing)
     "rotulo" = texto da opção no formulário; "botao" = texto do botão no site
     ------------------------------------------------------------------ */
  acoes: [
    { id: "whatsapp",  rotulo: "Chamar no WhatsApp",          botao: "Chamar no WhatsApp", icone: "whatsapp" },
    { id: "agendar",   rotulo: "Agendar horário",             botao: "Agendar horário",    icone: "calendar" },
    { id: "orcamento", rotulo: "Pedir orçamento",             botao: "Pedir orçamento",    icone: "file" },
    { id: "avaliar",   rotulo: "Avaliar no Google",           botao: "Avaliar no Google",  icone: "star" },
    { id: "trabalhos", rotulo: "Ver os trabalhos e produtos", botao: "Ver os trabalhos",   icone: "image" },
    { id: "endereco",  rotulo: "Encontrar o endereço",        botao: "Como chegar",        icone: "pin" }
  ],

  /* ------------------------------------------------------------------
     PERGUNTAS DA ETAPA "FINALIZAR" (mesmas do briefing)
     ------------------------------------------------------------------ */
  opcoesFotos: ["Tenho logo e fotos", "Tenho só algumas", "Não tenho"],
  opcoesPrazo: ["O quanto antes", "Neste mês", "Sem pressa"],

  /* ------------------------------------------------------------------
     MODELOS
     "layout" diz qual desenho de modelos.js é usado. Um 3º modelo pode
     reaproveitar um layout existente ou ganhar um layout novo.
     "precoBase" aparece no selo da etapa Modelo, no aviso de valor e na
     mensagem do WhatsApp.
     ------------------------------------------------------------------ */
  modelos: {
    institucional: {
      nome: "Institucional",
      layout: "institucional",
      precoBase: 300,
      resumo: "Sofisticado e elegante.",
      comoE: "Tipografia refinada, bastante espaço em branco, transições suaves e todas as seções bem completas. Passa a imagem de uma empresa consolidada.",
      paraQuem: "Negócios que querem transmitir confiança, tradição ou um serviço mais premium, e clientes que pesquisam antes de decidir.",
      prioriza: "A imagem da marca e a credibilidade: o cliente conhece a história, os diferenciais e os serviços com calma."
    },
    direto: {
      nome: "Direto",
      layout: "direto",
      precoBase: 200,
      resumo: "Simples e objetivo.",
      comoE: "Visual limpo e chamativo, textos curtos e o botão de WhatsApp sempre em destaque, inclusive fixo no canto da tela.",
      paraQuem: "Quem recebe muitos clientes pelo celular e quer que a pessoa entre em contato em poucos segundos.",
      prioriza: "A conversa rápida: menos leitura e mais cliques no WhatsApp."
    }
  },

  /* ------------------------------------------------------------------
     FONTES (Google Fonts) usadas nos modelos.
     Nome da família → parâmetro "family" da URL do Google Fonts.
     ------------------------------------------------------------------ */
  fontes: {
    "Bodoni Moda": "Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..700",
    "Jost": "Jost:wght@300;400;500;600;700",
    "Poppins": "Poppins:wght@400;500;600;700;800",
    "Playfair Display": "Playfair+Display:ital,wght@0,400..800;1,400..700",
    "Mulish": "Mulish:wght@300..800",
    "DM Sans": "DM+Sans:opsz,wght@9..40,400..800",
    "Fraunces": "Fraunces:opsz,wght@9..144,400..700",
    "Inter": "Inter:wght@400..800",
    "Nunito": "Nunito:wght@400..900",
    "Libre Baskerville": "Libre+Baskerville:ital,wght@0,400;0,700;1,400",
    "Source Sans 3": "Source+Sans+3:wght@300..800",
    "IBM Plex Sans": "IBM+Plex+Sans:wght@400;500;600;700",
    "DM Serif Display": "DM+Serif+Display:ital@0;1",
    "Manrope": "Manrope:wght@300..800",
    "Archivo": "Archivo:wght@400..900",
    "Oswald": "Oswald:wght@400..700",
    "Roboto": "Roboto:wght@400;500;700",
    "Barlow Condensed": "Barlow+Condensed:wght@500;600;700;800",
    "Barlow": "Barlow:wght@400;500;600;700",
    "Sora": "Sora:wght@400..800",
    "Anton": "Anton",
    "Quicksand": "Quicksand:wght@400..700",
    "Marcellus": "Marcellus",
    "Outfit": "Outfit:wght@300..800",
    "Rubik": "Rubik:wght@400..800",
    "Space Grotesk": "Space+Grotesk:wght@400..700",
    "Plus Jakarta Sans": "Plus+Jakarta+Sans:wght@400..800",
    "Syne": "Syne:wght@400..800",
    "Lora": "Lora:ital,wght@0,400..700;1,400..700"
  },

  /* ------------------------------------------------------------------
     NICHOS
     Campos:
       id, nome, curto (rótulo curto), descricao (aparece no cartão),
       icone (ver icones.js), cores (6 sugestões; a 1ª é a padrão),
       acaoPadrao (id de "acoes"), exemplo (textos que aparecem na prévia
       enquanto o campo está vazio), dicas (aparecem embaixo de cada campo),
       paginaInstitucional (conteúdo de exemplo das seções extras do modelo
       Institucional: indicadores, diferenciais, passos, números,
       depoimentos, perguntas, chamada final e registro profissional),
       categoria (id de "categorias"), busca (palavras para o campo de busca),
       secoes (títulos e subtítulos das seções; o que faltar vem de
       "secoesPadrao"), fotos (fotos ilustrativas, em assets/fotos/ID/;
       troque o arquivo ou o caminho para usar outra foto),
       visual (um bloco por modelo: fontes, fundo, cantos etc.)
     ------------------------------------------------------------------ */
  nichos: [
    /* ---------------------------------------------------------------- */
    {
      id: "salao",
      nome: "Salão de beleza e barbearia",
      curto: "Salão e barbearia",
      descricao: "Cabelo, barba, unhas e maquiagem",
      icone: "scissors",
      categoria: "beleza",
      busca: "salao cabeleireiro cabeleireira barbearia barbeiro corte cabelo escova coloracao mechas progressiva cabelereiro",
      cores: ["#B5838D", "#B08D57", "#8E5572", "#2B2B2B", "#5E8C7E", "#C0563B"],
      acaoPadrao: "agendar",
      exemplo: {
        negocio: "Espaço Bella Hair",
        titulo: "Seu visual do jeito que você sempre quis",
        subtitulo: "Cortes, coloração e tratamentos com hora marcada, em um ambiente pensado para você relaxar.",
        sobre: "Somos um salão de bairro com atendimento caprichado. A equipe se atualiza o tempo todo para trazer técnicas e tendências que valorizam o seu estilo, sempre com produtos de qualidade e muito cuidado em cada detalhe.",
        servicos: [
          { nome: "Corte feminino e masculino", desc: "Corte personalizado para o seu tipo de cabelo e de rosto.", preco: "a partir de R$ 50" },
          { nome: "Coloração e mechas", desc: "Luzes, morena iluminada e tonalização com produtos profissionais.", preco: "a partir de R$ 150" },
          { nome: "Barba e tratamentos", desc: "Barba na navalha, hidratação e reconstrução capilar.", preco: "a partir de R$ 35" }
        ],
        horario: "Ter. a sáb., das 9h às 19h",
        destaques: ["Atendimento com hora marcada", "Produtos profissionais", "Ambiente climatizado"],
        iconesServicos: ["scissors", "droplet", "sparkles"],
        rotuloTopo: "Salão de beleza"
      },
      dicas: {
        negocio: "Escreva do jeito que aparece na fachada ou no Instagram.",
        titulo: "Uma frase curta que diga o que a cliente ganha ao vir até você.",
        subtitulo: "Explique em uma ou duas linhas o que você faz e qual é o seu diferencial.",
        sobre: "Conte há quanto tempo o salão existe, quem atende e por que as clientes voltam.",
        servicos: "Coloque os serviços mais procurados. Se o preço varia, use \"a partir de\"."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+12 anos", rotulo: "cuidando da sua beleza", icone: "award" }, { valor: "+4.000", rotulo: "clientes atendidas", icone: "users" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "sparkles", titulo: "Profissionais especializadas", texto: "Equipe em constante atualização com as técnicas e tendências do momento." },
          { icone: "droplet", titulo: "Produtos profissionais", texto: "Trabalhamos só com marcas reconhecidas, que cuidam da saúde do fio." },
          { icone: "clock", titulo: "Hora marcada, sem espera", texto: "Você chega e é atendida no horário combinado." },
          { icone: "heart", titulo: "Ambiente acolhedor", texto: "Um espaço pensado para você relaxar enquanto se cuida." }
        ],
        passos: [
          { titulo: "Agende pelo WhatsApp", texto: "Escolha o serviço, o dia e o horário que ficam melhor para você." },
          { titulo: "Conversa sobre o seu estilo", texto: "Entendemos o que você deseja e indicamos o que valoriza o seu visual." },
          { titulo: "Atendimento com calma", texto: "Cada etapa é feita com cuidado, sem pressa e com produtos de qualidade." },
          { titulo: "Dicas para manter em casa", texto: "Você sai com orientações para o resultado durar muito mais." }
        ],
        numeros: [{ valor: "+15 mil", rotulo: "atendimentos realizados" }, { valor: "8", rotulo: "profissionais na equipe" }, { valor: "92%", rotulo: "clientes que voltam" }, { valor: "6 dias", rotulo: "abertos por semana" }],
        depoimentos: [
          { texto: "Saí do salão me sentindo outra pessoa. Atendimento impecável do começo ao fim e um resultado lindo na coloração.", nome: "Mariana Costa", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Finalmente encontrei um lugar que entende o que eu peço. Ambiente gostoso e equipe muito atenciosa.", nome: "Juliana Ramos", cidade: "Osasco – SP", nota: 5 },
          { texto: "Faço barba e cabelo há dois anos aqui. Pontualidade e capricho em todas as vezes.", nome: "Ricardo Alves", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Preciso agendar com antecedência?", resposta: "Recomendamos agendar, principalmente para coloração e tratamentos. Para cortes, quando há horário livre, também atendemos no mesmo dia." },
          { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Aceitamos Pix, cartões de débito e crédito e dinheiro." },
          { pergunta: "Quanto tempo dura uma coloração?", resposta: "Depende da técnica e do comprimento do cabelo. Na conversa inicial já informamos o tempo estimado." },
          { pergunta: "Vocês atendem cabelo masculino e barba?", resposta: "Sim. Temos profissionais para corte masculino, barba e tratamentos." }
        ],
        chamada: { titulo: "Pronta para renovar o seu visual?", texto: "Reserve o seu horário agora e garanta um atendimento feito com calma e carinho." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Cuidados para o seu visual", texto: "Do corte ao tratamento, tudo feito com técnica, carinho e produtos profissionais." },
        processo: { titulo: "Do agendamento ao visual novo", texto: "Um atendimento tranquilo, com hora marcada e atenção em cada detalhe." },
        depoimentos: { titulo: "O que dizem os nossos clientes" },
        galeria: { titulo: "Nosso espaço e trabalhos" },
        contato: { titulo: "Venha nos visitar" }
      },
      fotos: {
        hero: "assets/fotos/salao/hero.webp",
        sobre: "assets/fotos/salao/sobre.webp",
        servicos: ["assets/fotos/salao/servico-1.webp", "assets/fotos/salao/servico-2.webp", "assets/fotos/salao/servico-3.webp"],
        galeria: ["assets/fotos/salao/galeria-1.webp", "assets/fotos/salao/galeria-2.webp", "assets/fotos/salao/galeria-3.webp", "assets/fotos/salao/galeria-4.webp", "assets/fotos/salao/galeria-5.webp", "assets/fotos/salao/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Bodoni Moda", fonteTexto: "Jost", fundo: "#F7F1EC", superficie: "#FFFFFF", texto: "#2A201D", suave: "#6E625D", raio: "4px", raioBotao: "999px", tituloPeso: 500, tituloCaixa: "none", tituloEspaco: "-0.015em", tituloItalico: true, escuro: false },
        direto:        { fonteTitulo: "Poppins", fonteTexto: "Poppins", fundo: "#FFFFFF", superficie: "#F6F1EF", texto: "#1C1C1C", suave: "#5F5F5F", raio: "18px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "estetica",
      nome: "Clínica de estética",
      curto: "Clínica de estética",
      descricao: "Tratamentos faciais, corporais e depilação",
      icone: "sparkles",
      categoria: "beleza",
      busca: "estetica clinica de estetica esteticista limpeza de pele depilacao laser drenagem massagem harmonizacao spa",
      cores: ["#C08497", "#A47E6B", "#7D9D9C", "#9A8CC2", "#C9A66B", "#5B4A6B"],
      acaoPadrao: "agendar",
      exemplo: {
        negocio: "Lumière Estética",
        titulo: "Cuide da sua pele com quem entende do assunto",
        subtitulo: "Tratamentos faciais e corporais com avaliação personalizada e tecnologia de ponta.",
        sobre: "A clínica nasceu para oferecer tratamentos seguros e eficazes, com profissionais habilitadas e um atendimento acolhedor. Cada protocolo começa com uma avaliação, para indicar exatamente o que a sua pele e o seu corpo precisam.",
        servicos: [
          { nome: "Limpeza de pele profunda", desc: "Remove impurezas e cravos, deixando a pele renovada e luminosa.", preco: "R$ 150" },
          { nome: "Drenagem linfática", desc: "Reduz o inchaço e melhora a circulação, em sessões relaxantes.", preco: "R$ 120" },
          { nome: "Depilação a laser", desc: "Resultado duradouro com tecnologia segura para vários tipos de pele.", preco: "a partir de R$ 90" }
        ],
        horario: "Seg. a sáb., das 8h às 20h",
        destaques: ["Avaliação personalizada", "Profissionais habilitadas", "Equipamentos certificados"],
        iconesServicos: ["droplet", "activity", "sparkles"],
        rotuloTopo: "Clínica de estética"
      },
      dicas: {
        negocio: "O nome da clínica, como as clientes conhecem.",
        titulo: "Fale do resultado que a cliente procura: pele bonita, autoestima, bem-estar.",
        subtitulo: "Diga quais tratamentos você oferece e o que deixa a clínica segura e confiável.",
        sobre: "Conte a formação da equipe, a estrutura e como funciona a primeira avaliação.",
        servicos: "Escolha os tratamentos mais procurados. Pacotes podem ter preço \"a partir de\"."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+8 anos", rotulo: "de experiência", icone: "award" }, { valor: "+3.000", rotulo: "procedimentos realizados", icone: "sparkles" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "shield", titulo: "Protocolos seguros", texto: "Procedimentos realizados por profissionais habilitadas, com biossegurança." },
          { icone: "clipboard", titulo: "Avaliação personalizada", texto: "Cada tratamento começa entendendo a sua pele e o seu objetivo." },
          { icone: "activity", titulo: "Tecnologia atual", texto: "Equipamentos certificados e técnicas com resultado comprovado." },
          { icone: "leaf", titulo: "Ambiente tranquilo", texto: "Um espaço limpo e silencioso, pensado para o seu bem-estar." }
        ],
        passos: [
          { titulo: "Agendamento", texto: "Marque a sua avaliação pelo WhatsApp em poucos minutos." },
          { titulo: "Avaliação personalizada", texto: "Analisamos a sua pele e conversamos sobre o resultado que você deseja." },
          { titulo: "Protocolo de tratamento", texto: "Indicamos as sessões e os cuidados ideais para o seu caso." },
          { titulo: "Acompanhamento", texto: "Acompanhamos a evolução e ajustamos o tratamento quando necessário." }
        ],
        numeros: [{ valor: "+3 mil", rotulo: "procedimentos" }, { valor: "12", rotulo: "tratamentos disponíveis" }, { valor: "97%", rotulo: "clientes satisfeitas" }, { valor: "100%", rotulo: "produtos certificados" }],
        depoimentos: [
          { texto: "A limpeza de pele mudou a textura do meu rosto. Me explicaram tudo e me senti muito segura.", nome: "Fernanda Lima", cidade: "Cotia – SP", nota: 5 },
          { texto: "Fiz o pacote de drenagem e já vi diferença nas primeiras sessões. Atendimento muito acolhedor.", nome: "Patrícia Souza", cidade: "São Paulo – SP", nota: 5 },
          { texto: "Clínica linda, organizada e com profissionais que realmente entendem do assunto.", nome: "Camila Rocha", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "A avaliação tem custo?", resposta: "A primeira avaliação é feita para indicar o tratamento ideal. Consulte as condições pelo WhatsApp." },
          { pergunta: "Quantas sessões vou precisar?", resposta: "Varia de acordo com o tratamento e com a sua pele. Na avaliação indicamos o número de sessões." },
          { pergunta: "Os procedimentos doem?", resposta: "A maioria é confortável. Quando há algum incômodo, usamos técnicas para deixar a sessão mais tranquila." },
          { pergunta: "Vocês parcelam os pacotes?", resposta: "Sim, os pacotes podem ser parcelados no cartão." }
        ],
        chamada: { titulo: "Agende a sua avaliação", texto: "Descubra o tratamento ideal para você com quem entende do assunto." },
        registro: "CNPJ 00.000.000/0001-00 · Responsável técnica: registro profissional"
      },
      secoes: {
        servicos: { eyebrow: "Tratamentos", titulo: "Tratamentos para você se sentir bem", texto: "Protocolos faciais e corporais indicados após uma avaliação personalizada.", curto: "Tratamentos" },
        processo: { titulo: "Da avaliação ao resultado", texto: "Cada tratamento segue um plano feito para a sua pele e o seu objetivo." },
        depoimentos: { titulo: "Resultados que as clientes contam" },
        galeria: { titulo: "Conheça a clínica" },
        contato: { titulo: "Agende a sua avaliação" }
      },
      fotos: {
        hero: "assets/fotos/estetica/hero.webp",
        sobre: "assets/fotos/estetica/sobre.webp",
        servicos: ["assets/fotos/estetica/servico-1.webp", "assets/fotos/estetica/servico-2.webp", "assets/fotos/estetica/servico-3.webp"],
        galeria: ["assets/fotos/estetica/galeria-1.webp", "assets/fotos/estetica/galeria-2.webp", "assets/fotos/estetica/galeria-3.webp", "assets/fotos/estetica/galeria-4.webp", "assets/fotos/estetica/galeria-5.webp", "assets/fotos/estetica/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Playfair Display", fonteTexto: "Mulish", fundo: "#FAF8F4", superficie: "#F1EEE7", texto: "#2E332F", suave: "#6B706A", raio: "22px", raioBotao: "999px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.015em", tituloItalico: true, escuro: false },
        direto:        { fonteTitulo: "DM Sans", fonteTexto: "DM Sans", fundo: "#FFFFFF", superficie: "#FBF0F2", texto: "#241B1E", suave: "#64585B", raio: "16px", tituloPeso: 750, tituloCaixa: "none", tituloEspaco: "-0.035em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "saude",
      nome: "Saúde: dentista, psicólogo, fisioterapeuta e nutricionista",
      curto: "Saúde",
      descricao: "Dentista, psicólogo, fisioterapeuta e nutricionista",
      icone: "heart",
      categoria: "saude",
      busca: "saude dentista odontologia psicologo psicologa fisioterapeuta fisioterapia nutricionista clinica consultorio fonoaudiologo terapeuta medico",
      cores: ["#2A9D8F", "#3A7CA5", "#6A994E", "#5E60CE", "#E76F51", "#0F4C5C"],
      acaoPadrao: "agendar",
      exemplo: {
        negocio: "Clínica Vida Plena",
        titulo: "Cuidado de verdade com a sua saúde",
        subtitulo: "Atendimento humanizado, com hora marcada e acompanhamento em cada etapa do tratamento.",
        sobre: "Somos uma equipe comprometida com um atendimento próximo e responsável. Ouvimos cada paciente com atenção para montar um plano de cuidado que faça sentido para a sua rotina e para o seu objetivo.",
        servicos: [
          { nome: "Consulta e avaliação", desc: "Primeira conversa para entender a sua necessidade e definir o tratamento.", preco: "R$ 200" },
          { nome: "Tratamento personalizado", desc: "Sessões planejadas de acordo com o seu objetivo e o seu ritmo.", preco: "" },
          { nome: "Atendimento on-line", desc: "Consultas por vídeo, com a mesma atenção do atendimento presencial.", preco: "" }
        ],
        horario: "Seg. a sex., das 8h às 18h",
        destaques: ["Atendimento humanizado", "Presencial e on-line", "Hora marcada, sem fila"],
        iconesServicos: ["clipboard", "heart", "monitor"],
        rotuloTopo: "Saúde e bem-estar"
      },
      dicas: {
        negocio: "Pode ser o nome da clínica ou o seu nome profissional (ex.: Dra. Ana Lima · Nutricionista).",
        titulo: "Fale de cuidado e confiança: é isso que o paciente procura. Troque o exemplo pela sua especialidade.",
        subtitulo: "Diga a sua especialidade, o público que você atende e como é o atendimento.",
        sobre: "Conte a sua formação, a sua experiência e a forma como você acompanha cada paciente.",
        servicos: "Liste consultas, tratamentos ou pacotes. O preço é opcional."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+10 anos", rotulo: "de atuação", icone: "award" }, { valor: "+2.000", rotulo: "pacientes atendidos", icone: "users" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "heart", titulo: "Atendimento humanizado", texto: "Escuta atenta e cuidado em cada etapa do tratamento." },
          { icone: "clipboard", titulo: "Plano individual", texto: "Cada paciente recebe um plano pensado para a sua realidade." },
          { icone: "monitor", titulo: "Presencial e on-line", texto: "Consultas no consultório ou por vídeo, como for melhor para você." },
          { icone: "shield", titulo: "Ética e sigilo", texto: "Atendimento responsável, seguindo as normas do conselho profissional." }
        ],
        passos: [
          { titulo: "Agendamento", texto: "Escolha o melhor dia e horário pelo WhatsApp." },
          { titulo: "Primeira consulta", texto: "Conversamos sobre o seu histórico, as suas queixas e os seus objetivos." },
          { titulo: "Plano de tratamento", texto: "Montamos juntos um plano claro, com as próximas etapas." },
          { titulo: "Acompanhamento", texto: "Retornos para acompanhar a evolução e ajustar o que for preciso." }
        ],
        numeros: [{ valor: "+2 mil", rotulo: "pacientes atendidos" }, { valor: "+10", rotulo: "anos de experiência" }, { valor: "98%", rotulo: "recomendariam" }, { valor: "24h", rotulo: "para responder no WhatsApp" }],
        depoimentos: [
          { texto: "Me senti ouvida desde a primeira consulta. O tratamento fez toda a diferença na minha rotina.", nome: "Aline Martins", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Profissional atenciosa, pontual e muito clara nas explicações. Recomendo de olhos fechados.", nome: "Bruno Teixeira", cidade: "Osasco – SP", nota: 5 },
          { texto: "O atendimento on-line funciona muito bem e me ajudou a manter a constância.", nome: "Luciana Prado", cidade: "São Paulo – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Vocês atendem convênio?", resposta: "Atendemos particular e emitimos recibo para pedido de reembolso no seu plano de saúde." },
          { pergunta: "Como funciona a consulta on-line?", resposta: "É feita por chamada de vídeo, com a mesma atenção do atendimento presencial. Você recebe o link antes do horário." },
          { pergunta: "Quanto tempo dura a consulta?", resposta: "Em média de 50 minutos a 1 hora, dependendo do tipo de atendimento." },
          { pergunta: "Preciso de encaminhamento médico?", resposta: "Não é obrigatório. Se tiver exames ou laudos, traga na primeira consulta." }
        ],
        chamada: { titulo: "Dê o primeiro passo pelo seu cuidado", texto: "Agende a sua consulta e receba um atendimento próximo e responsável." },
        registro: "CRO / CRP / CREFITO / CRN 00000 · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Atendimentos", titulo: "Como podemos cuidar de você", texto: "Atendimentos pensados para cada fase do seu tratamento.", curto: "Atendimentos" },
        processo: { titulo: "Da primeira consulta ao acompanhamento", texto: "Um cuidado contínuo, com orientações claras em cada etapa." },
        depoimentos: { titulo: "O que dizem os pacientes" },
        galeria: { titulo: "Nosso consultório" },
        contato: { titulo: "Agende sua consulta" }
      },
      fotos: {
        hero: "assets/fotos/saude/hero.webp",
        sobre: "assets/fotos/saude/sobre.webp",
        servicos: ["assets/fotos/saude/servico-1.webp", "assets/fotos/saude/servico-2.webp", "assets/fotos/saude/servico-3.webp"],
        galeria: ["assets/fotos/saude/galeria-1.webp", "assets/fotos/saude/galeria-2.webp", "assets/fotos/saude/galeria-3.webp", "assets/fotos/saude/galeria-4.webp", "assets/fotos/saude/galeria-5.webp", "assets/fotos/saude/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Fraunces", fonteTexto: "Inter", fundo: "#F4F8FA", superficie: "#FFFFFF", texto: "#12303B", suave: "#52707A", raio: "16px", raioBotao: "12px", tituloPeso: 600, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false },
        direto:        { fonteTitulo: "Nunito", fonteTexto: "Nunito", fundo: "#FFFFFF", superficie: "#EEF6F6", texto: "#15303A", suave: "#51666D", raio: "22px", tituloPeso: 850, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "advocacia",
      nome: "Advocacia e contabilidade",
      curto: "Advocacia e contabilidade",
      descricao: "Escritórios jurídicos e contábeis",
      icone: "scale",
      categoria: "profissionais",
      busca: "advogado advogada advocacia escritorio juridico direito contador contadora contabilidade imposto de renda mei",
      cores: ["#B08D57", "#1F3A5F", "#7A1F2B", "#2E5E4E", "#4A4E69", "#8C6D3F"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Almeida & Souza Associados",
        titulo: "Segurança e clareza para decisões importantes",
        subtitulo: "Assessoria jurídica e contábil para pessoas e empresas, com atendimento direto e linguagem simples.",
        sobre: "Há mais de 10 anos ajudamos clientes a resolver questões jurídicas e contábeis com responsabilidade e transparência. Explicamos cada passo sem complicação e acompanhamos o seu caso de perto, do primeiro contato à solução.",
        servicos: [
          { nome: "Consultoria jurídica", desc: "Orientação para entender os seus direitos e o melhor caminho para o seu caso.", preco: "" },
          { nome: "Abertura e gestão de empresas", desc: "CNPJ, MEI, folha de pagamento e obrigações fiscais sempre em dia.", preco: "" },
          { nome: "Imposto de Renda", desc: "Declaração completa e revisão para evitar a malha fina.", preco: "a partir de R$ 150" }
        ],
        horario: "Seg. a sex., das 9h às 18h",
        destaques: ["Atendimento personalizado", "Sigilo e ética", "Atendimento on-line"],
        iconesServicos: ["scale", "briefcase", "file"],
        rotuloTopo: "Advocacia e contabilidade"
      },
      dicas: {
        negocio: "O nome do escritório ou o seu nome profissional.",
        titulo: "Transmita segurança e seriedade. Evite promessas de resultado.",
        subtitulo: "Diga as áreas em que você atua e para quem (pessoas, empresas, MEIs).",
        sobre: "Conte a experiência do escritório, as áreas de atuação e como é o atendimento.",
        servicos: "Liste as áreas ou serviços. Para advocacia, o ideal é não divulgar preços."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+15 anos", rotulo: "de atuação", icone: "award" }, { valor: "+1.200", rotulo: "clientes assessorados", icone: "users" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "scale", titulo: "Atuação ética", texto: "Trabalho pautado pela responsabilidade e pelo sigilo profissional." },
          { icone: "file", titulo: "Linguagem simples", texto: "Explicamos cada etapa de forma clara, sem complicação." },
          { icone: "briefcase", titulo: "Pessoas e empresas", texto: "Atendimento para pessoas físicas, MEIs e empresas de todos os portes." },
          { icone: "monitor", titulo: "Atendimento on-line", texto: "Reuniões por vídeo e documentos assinados de forma digital." }
        ],
        passos: [
          { titulo: "Primeiro contato", texto: "Você conta a sua situação pelo WhatsApp ou em uma reunião." },
          { titulo: "Análise do caso", texto: "Estudamos os documentos e apresentamos os caminhos possíveis." },
          { titulo: "Estratégia e execução", texto: "Definimos juntos a melhor estratégia e cuidamos de cada etapa." },
          { titulo: "Acompanhamento", texto: "Você recebe atualizações claras até a conclusão." }
        ],
        numeros: [{ valor: "+1.200", rotulo: "clientes atendidos" }, { valor: "+15", rotulo: "anos de experiência" }, { valor: "6", rotulo: "áreas de atuação" }, { valor: "100%", rotulo: "on-line ou presencial" }],
        depoimentos: [
          { texto: "Fui atendido com muita atenção e entendi exatamente cada passo do processo. Profissionais sérios.", nome: "Carlos Henrique", cidade: "São Paulo – SP", nota: 5 },
          { texto: "Abriram a minha empresa e hoje cuidam de toda a contabilidade. Nunca mais me preocupei com prazos.", nome: "Renata Gomes", cidade: "Barueri – SP", nota: 5 },
          { texto: "Atendimento rápido, transparente e sempre disponível para tirar dúvidas.", nome: "Marcelo Duarte", cidade: "Osasco – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Como funciona a primeira reunião?", resposta: "Conversamos sobre a sua situação, entendemos a sua necessidade e explicamos os próximos passos." },
          { pergunta: "Vocês atendem on-line?", resposta: "Sim. Reuniões por vídeo e assinatura digital de documentos, para clientes de qualquer cidade." },
          { pergunta: "Quais documentos devo levar?", resposta: "Leve documentos pessoais e tudo o que estiver relacionado ao caso. Se tiver dúvidas, orientamos antes." },
          { pergunta: "Como são definidos os honorários?", resposta: "Os honorários são apresentados de forma clara após a análise do caso, conforme a tabela da categoria." }
        ],
        chamada: { titulo: "Fale com um especialista", texto: "Agende uma conversa e receba orientação segura para a sua decisão." },
        registro: "OAB/SP 000.000 · CRC 1SP000000/O-0 · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Áreas de atuação", titulo: "Como podemos ajudar", texto: "Assessoria para pessoas e empresas, com orientação clara e responsável.", curto: "Áreas de atuação" },
        processo: { titulo: "Do primeiro contato à solução", texto: "Transparência em cada etapa, com atualizações sobre o andamento do seu caso." },
        depoimentos: { titulo: "A confiança de quem já foi atendido" },
        galeria: { titulo: "Nosso escritório" },
        contato: { titulo: "Agende uma reunião" }
      },
      fotos: {
        hero: "assets/fotos/advocacia/hero.webp",
        sobre: "assets/fotos/advocacia/sobre.webp",
        servicos: ["assets/fotos/advocacia/servico-1.webp", "assets/fotos/advocacia/servico-2.webp", "assets/fotos/advocacia/servico-3.webp"],
        galeria: ["assets/fotos/advocacia/galeria-1.webp", "assets/fotos/advocacia/galeria-2.webp", "assets/fotos/advocacia/galeria-3.webp", "assets/fotos/advocacia/galeria-4.webp", "assets/fotos/advocacia/galeria-5.webp", "assets/fotos/advocacia/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Libre Baskerville", fonteTexto: "Source Sans 3", fundo: "#0E1A2B", superficie: "#14233A", texto: "#F2EEE4", suave: "#B4BAC5", raio: "2px", raioBotao: "2px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.01em", escuro: true },
        direto:        { fonteTitulo: "IBM Plex Sans", fonteTexto: "IBM Plex Sans", fundo: "#F5F5F2", superficie: "#FFFFFF", texto: "#14181F", suave: "#555B66", raio: "6px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.025em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "moveis",
      nome: "Móveis planejados, marcenaria e reformas",
      curto: "Móveis e reformas",
      descricao: "Planejados, marcenaria e reformas",
      icone: "ruler",
      categoria: "casa",
      busca: "moveis planejados marcenaria marceneiro reforma reformas cozinha planejada armario moveis sob medida",
      cores: ["#9C6644", "#5C4033", "#C08552", "#3D5A40", "#2F3E46", "#B5651D"],
      acaoPadrao: "orcamento",
      exemplo: {
        negocio: "Atelier Madeira Nobre",
        titulo: "Ambientes planejados do jeito que a sua casa merece",
        subtitulo: "Móveis sob medida e reformas com projeto, acabamento de qualidade e prazo combinado.",
        sobre: "Trabalhamos com marcenaria sob medida e reformas residenciais e comerciais. Do projeto à instalação, cuidamos de cada etapa com materiais de qualidade e equipe própria, para você receber exatamente o que imaginou.",
        servicos: [
          { nome: "Cozinhas planejadas", desc: "Projeto completo, aproveitando cada centímetro do espaço.", preco: "" },
          { nome: "Dormitórios e closets", desc: "Guarda-roupas, painéis e closets sob medida para a sua rotina.", preco: "" },
          { nome: "Reformas e acabamentos", desc: "Pintura, gesso, pisos e revestimentos com mão de obra própria.", preco: "" }
        ],
        horario: "Seg. a sex., das 8h às 18h · Sáb. até 12h",
        destaques: ["Projeto 3D antes de produzir", "Equipe própria", "Garantia no serviço"],
        iconesServicos: ["home", "ruler", "hammer"],
        rotuloTopo: "Móveis planejados"
      },
      dicas: {
        negocio: "O nome da marcenaria ou da empresa de reformas.",
        titulo: "Fale do ambiente pronto, do sonho do cliente, não só do móvel.",
        subtitulo: "Diga o que você faz (planejados, marcenaria, reformas) e o que garante a qualidade.",
        sobre: "Conte a experiência, se tem equipe e fábrica próprias e como funciona do projeto à entrega.",
        servicos: "Liste os ambientes ou tipos de serviço. Como cada projeto é único, o preço pode ficar vazio."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+15 anos", rotulo: "de marcenaria", icone: "award" }, { valor: "+800", rotulo: "ambientes entregues", icone: "home" }, { valor: "5 anos", rotulo: "de garantia", icone: "shield" }],
        diferenciais: [
          { icone: "ruler", titulo: "Projeto sob medida", texto: "Cada centímetro aproveitado, com projeto feito para o seu espaço." },
          { icone: "home", titulo: "Projeto 3D", texto: "Você vê o ambiente pronto antes de começar a produção." },
          { icone: "hammer", titulo: "Fábrica e equipe próprias", texto: "Controle de qualidade do corte à instalação." },
          { icone: "shield", titulo: "Garantia no serviço", texto: "Materiais de primeira linha e garantia por escrito." }
        ],
        passos: [
          { titulo: "Visita técnica", texto: "Vamos até você para conhecer o espaço e tirar as medidas." },
          { titulo: "Projeto 3D", texto: "Apresentamos o projeto em 3D e ajustamos cada detalhe com você." },
          { titulo: "Produção e instalação", texto: "Produzimos na nossa fábrica e instalamos com equipe própria." },
          { titulo: "Entrega e garantia", texto: "Ambiente limpo, pronto para usar e com garantia." }
        ],
        numeros: [{ valor: "+800", rotulo: "ambientes entregues" }, { valor: "+15", rotulo: "anos de experiência" }, { valor: "30 dias", rotulo: "prazo médio de entrega" }, { valor: "5 anos", rotulo: "de garantia" }],
        depoimentos: [
          { texto: "A cozinha ficou exatamente como no projeto 3D. Acabamento impecável e entrega no prazo.", nome: "Paula Fernandes", cidade: "Cotia – SP", nota: 5 },
          { texto: "Fizeram todos os dormitórios do apartamento. Equipe educada e muito organizada.", nome: "Thiago Moreira", cidade: "Barueri – SP", nota: 5 },
          { texto: "Do orçamento à instalação, tudo muito transparente. Recomendo demais.", nome: "Sandra Oliveira", cidade: "Carapicuíba – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "A visita técnica tem custo?", resposta: "A visita para medição e o orçamento são sem compromisso." },
          { pergunta: "Qual é o prazo de entrega?", resposta: "Em média 30 dias após a aprovação do projeto, dependendo do tamanho do ambiente." },
          { pergunta: "Quais materiais vocês usam?", resposta: "MDF de marcas reconhecidas, ferragens com amortecimento e acabamentos à sua escolha." },
          { pergunta: "Vocês fazem a reforma completa?", resposta: "Sim. Cuidamos de pintura, gesso, pisos e revestimentos junto com os móveis." }
        ],
        chamada: { titulo: "Vamos projetar o seu ambiente?", texto: "Solicite uma visita técnica e receba o seu orçamento sem compromisso." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Ambientes", titulo: "Ambientes sob medida", texto: "Projetos que aproveitam cada espaço, com acabamento de qualidade.", curto: "Ambientes" },
        processo: { titulo: "Do projeto à instalação", texto: "Você acompanha cada etapa, da medição ao ambiente pronto." },
        depoimentos: { titulo: "Clientes com a casa dos sonhos" },
        galeria: { titulo: "Projetos entregues" },
        contato: { titulo: "Peça uma visita técnica" }
      },
      fotos: {
        hero: "assets/fotos/moveis/hero.webp",
        sobre: "assets/fotos/moveis/sobre.webp",
        servicos: ["assets/fotos/moveis/servico-1.webp", "assets/fotos/moveis/servico-2.webp", "assets/fotos/moveis/servico-3.webp"],
        galeria: ["assets/fotos/moveis/galeria-1.webp", "assets/fotos/moveis/galeria-2.webp", "assets/fotos/moveis/galeria-3.webp", "assets/fotos/moveis/galeria-4.webp", "assets/fotos/moveis/galeria-5.webp", "assets/fotos/moveis/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "DM Serif Display", fonteTexto: "Manrope", fundo: "#F4EFE8", superficie: "#FBF8F3", texto: "#2B2520", suave: "#6B6056", raio: "2px", raioBotao: "2px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.015em", escuro: false },
        direto:        { fonteTitulo: "Archivo", fonteTexto: "Archivo", fundo: "#FFFFFF", superficie: "#F4F1EC", texto: "#1B1B1B", suave: "#5B5853", raio: "10px", tituloPeso: 800, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "oficina",
      nome: "Oficina mecânica e auto center",
      curto: "Oficina e auto center",
      descricao: "Mecânica, revisão, pneus e funilaria",
      icone: "wrench",
      categoria: "automotivo",
      busca: "oficina mecanica mecanico auto center carro moto pneu funilaria pintura automotiva troca de oleo revisao autoeletrica",
      cores: ["#E63946", "#F4A100", "#1D70B8", "#2B9348", "#FF5F1F", "#7A8591"],
      acaoPadrao: "orcamento",
      exemplo: {
        negocio: "Auto Center Ponto Certo",
        titulo: "Seu carro em boas mãos, sem surpresa no orçamento",
        subtitulo: "Mecânica geral, revisão e troca de óleo com diagnóstico honesto e peças de qualidade.",
        sobre: "Somos uma oficina de confiança, com mecânicos experientes e equipamentos modernos de diagnóstico. Antes de qualquer serviço você recebe o orçamento detalhado e só aprova o que for realmente necessário.",
        servicos: [
          { nome: "Revisão completa", desc: "Checagem de itens de segurança, fluidos, filtros e suspensão.", preco: "a partir de R$ 180" },
          { nome: "Troca de óleo e filtros", desc: "Óleo recomendado pelo fabricante, feito na hora.", preco: "a partir de R$ 120" },
          { nome: "Freios e suspensão", desc: "Pastilhas, discos, amortecedores e alinhamento com garantia.", preco: "" }
        ],
        horario: "Seg. a sex., das 8h às 18h · Sáb. até 13h",
        destaques: ["Orçamento sem compromisso", "Garantia nos serviços", "Peças de qualidade"],
        iconesServicos: ["gear", "droplet", "car"],
        rotuloTopo: "Oficina mecânica"
      },
      dicas: {
        negocio: "O nome da oficina, como está na placa.",
        titulo: "Fale de confiança e de preço justo: é o que mais pesa na escolha de uma oficina.",
        subtitulo: "Diga os principais serviços e o que te diferencia (garantia, rapidez, diagnóstico).",
        sobre: "Conte há quanto tempo a oficina existe, a experiência da equipe e como funciona o orçamento.",
        servicos: "Liste os serviços mais procurados. Preço \"a partir de\" ajuda o cliente a decidir."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+20 anos", rotulo: "de experiência", icone: "award" }, { valor: "+10.000", rotulo: "veículos atendidos", icone: "car" }, { valor: "4,8", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "gear", titulo: "Diagnóstico computadorizado", texto: "Equipamentos modernos para encontrar o problema com precisão." },
          { icone: "file", titulo: "Orçamento antes do serviço", texto: "Você aprova cada item antes de começarmos." },
          { icone: "shield", titulo: "Garantia por escrito", texto: "Peças de qualidade e garantia em todos os serviços." },
          { icone: "clock", titulo: "Entrega no prazo", texto: "Prazo combinado e aviso pelo WhatsApp quando o carro estiver pronto." }
        ],
        passos: [
          { titulo: "Agende ou venha até nós", texto: "Marque pelo WhatsApp ou traga o carro direto na oficina." },
          { titulo: "Diagnóstico", texto: "Fazemos a avaliação completa e mostramos o que encontramos." },
          { titulo: "Orçamento aprovado", texto: "Você recebe o orçamento detalhado e aprova só o necessário." },
          { titulo: "Entrega com garantia", texto: "Carro revisado, testado e entregue com garantia." }
        ],
        numeros: [{ valor: "+10 mil", rotulo: "veículos atendidos" }, { valor: "+20", rotulo: "anos de mercado" }, { valor: "90 dias", rotulo: "de garantia" }, { valor: "1 dia", rotulo: "para a maioria dos serviços" }],
        depoimentos: [
          { texto: "Explicaram o problema com calma e cobraram exatamente o que foi combinado. Virei cliente.", nome: "Eduardo Santos", cidade: "Osasco – SP", nota: 5 },
          { texto: "Revisão rápida e bem feita. Me mandaram fotos das peças trocadas pelo WhatsApp.", nome: "Cláudia Mendes", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Oficina honesta é difícil de achar. Essa eu indico para toda a família.", nome: "Roberto Lima", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Preciso agendar?", resposta: "Para revisões recomendamos agendar. Para diagnósticos rápidos, você pode vir direto." },
          { pergunta: "O orçamento é cobrado?", resposta: "O orçamento é sem compromisso. Você só paga o que aprovar." },
          { pergunta: "Vocês dão garantia?", resposta: "Sim, todos os serviços e peças têm garantia por escrito." },
          { pergunta: "Atendem todas as marcas?", resposta: "Atendemos carros nacionais e importados, de todas as marcas." }
        ],
        chamada: { titulo: "Seu carro merece um cuidado de confiança", texto: "Peça agora o seu orçamento, sem compromisso." },
        registro: "CNPJ 00.000.000/0001-00 · Inscrição estadual 000.000.000.000"
      },
      secoes: {
        servicos: { titulo: "Serviços para o seu carro", texto: "Manutenção preventiva e corretiva com diagnóstico honesto." },
        processo: { titulo: "Do diagnóstico à entrega do carro", texto: "Você aprova tudo antes e acompanha o serviço pelo WhatsApp." },
        depoimentos: { titulo: "Quem confia o carro com a gente" },
        galeria: { titulo: "Nossa estrutura" },
        contato: { titulo: "Traga o seu carro" }
      },
      fotos: {
        hero: "assets/fotos/oficina/hero.webp",
        sobre: "assets/fotos/oficina/sobre.webp",
        servicos: ["assets/fotos/oficina/servico-1.webp", "assets/fotos/oficina/servico-2.webp", "assets/fotos/oficina/servico-3.webp"],
        galeria: ["assets/fotos/oficina/galeria-1.webp", "assets/fotos/oficina/galeria-2.webp", "assets/fotos/oficina/galeria-3.webp", "assets/fotos/oficina/galeria-4.webp", "assets/fotos/oficina/galeria-5.webp", "assets/fotos/oficina/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Oswald", fonteTexto: "Roboto", fundo: "#131518", superficie: "#1C1F23", texto: "#F1F1F1", suave: "#A7ACB3", raio: "4px", raioBotao: "4px", tituloPeso: 600, tituloCaixa: "uppercase", tituloEspaco: "0.005em", escuro: true },
        direto:        { fonteTitulo: "Barlow Condensed", fonteTexto: "Barlow", fundo: "#FFFFFF", superficie: "#F1F2F4", texto: "#111318", suave: "#535862", raio: "6px", tituloPeso: 800, tituloCaixa: "uppercase", tituloEspaco: "0", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "academia",
      nome: "Academia e personal trainer",
      curto: "Academia e personal",
      descricao: "Musculação, aulas e treino personalizado",
      icone: "dumbbell",
      categoria: "saude",
      busca: "academia personal trainer personal musculacao crossfit funcional pilates treino ginastica luta",
      cores: ["#F77F00", "#84CC16", "#E63946", "#00A6D6", "#FFC300", "#7B2CBF"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Força Total Academia",
        titulo: "Resultado de verdade começa no primeiro treino",
        subtitulo: "Treino com acompanhamento, horários flexíveis e uma equipe que te ajuda a não desistir.",
        sobre: "Somos uma academia de bairro com estrutura completa e professores presentes de verdade. Montamos o seu treino de acordo com o seu objetivo: emagrecer, ganhar massa ou ter mais disposição no dia a dia.",
        servicos: [
          { nome: "Musculação", desc: "Treino montado e acompanhado por professores em todos os horários.", preco: "R$ 99/mês" },
          { nome: "Personal trainer", desc: "Aulas individuais com foco total no seu objetivo.", preco: "a partir de R$ 60/aula" },
          { nome: "Aulas coletivas", desc: "Funcional, dança e alongamento para treinar com energia.", preco: "incluso no plano" }
        ],
        horario: "Seg. a sex., das 6h às 23h · Sáb. e dom., das 8h às 14h",
        destaques: ["Aula experimental grátis", "Aberto todos os dias", "Professores qualificados"],
        iconesServicos: ["dumbbell", "users", "flame"],
        rotuloTopo: "Academia"
      },
      dicas: {
        negocio: "O nome da academia ou o seu nome como personal.",
        titulo: "Fale do resultado e da motivação, não só dos aparelhos.",
        subtitulo: "Diga o que você oferece (musculação, aulas, personal) e o seu diferencial.",
        sobre: "Conte sobre a estrutura, os professores e como é o acompanhamento do aluno.",
        servicos: "Planos, modalidades ou pacotes de aulas. Preço por mês ou por aula."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+10 anos", rotulo: "transformando vidas", icone: "award" }, { valor: "+1.500", rotulo: "alunos ativos", icone: "users" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "users", titulo: "Professores presentes", texto: "Acompanhamento de verdade em todos os horários." },
          { icone: "dumbbell", titulo: "Estrutura completa", texto: "Aparelhos modernos e área de peso livre ampla." },
          { icone: "flame", titulo: "Aulas coletivas", texto: "Funcional, dança e alongamento para treinar com energia." },
          { icone: "clock", titulo: "Horários flexíveis", texto: "Aberto cedo e até tarde, inclusive aos fins de semana." }
        ],
        passos: [
          { titulo: "Aula experimental", texto: "Venha conhecer a estrutura e treinar com a gente sem compromisso." },
          { titulo: "Avaliação física", texto: "Medimos o seu ponto de partida e entendemos o seu objetivo." },
          { titulo: "Treino personalizado", texto: "Montamos o seu treino de acordo com a sua rotina." },
          { titulo: "Evolução", texto: "Reavaliações periódicas para acompanhar os seus resultados." }
        ],
        numeros: [{ valor: "+1.500", rotulo: "alunos ativos" }, { valor: "+40", rotulo: "aulas por semana" }, { valor: "800 m²", rotulo: "de estrutura" }, { valor: "7 dias", rotulo: "por semana" }],
        depoimentos: [
          { texto: "Perdi 12 kg em seis meses com o acompanhamento dos professores. Ambiente que motiva todo dia.", nome: "Gabriela Nunes", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Estrutura excelente e professores que realmente corrigem a execução. Melhor academia da região.", nome: "Lucas Ferreira", cidade: "Osasco – SP", nota: 5 },
          { texto: "As aulas coletivas são o ponto alto da minha semana. Energia lá em cima.", nome: "Beatriz Cardoso", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Posso fazer uma aula experimental?", resposta: "Sim! Agende pelo WhatsApp e venha conhecer a academia sem compromisso." },
          { pergunta: "Preciso de exame médico?", resposta: "Recomendamos um atestado de aptidão física, principalmente se você estiver voltando a treinar." },
          { pergunta: "Quais são os planos?", resposta: "Temos planos mensal, trimestral e anual. Consulte os valores pelo WhatsApp." },
          { pergunta: "O treino é personalizado?", resposta: "Sim. Todo aluno recebe um treino montado de acordo com a avaliação e o objetivo." }
        ],
        chamada: { titulo: "Comece hoje. Seu resultado agradece.", texto: "Agende a sua aula experimental gratuita." },
        registro: "CREF 000000-G/SP · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Modalidades", titulo: "Escolha o seu jeito de treinar", texto: "Planos e modalidades para todos os objetivos e rotinas.", curto: "Planos e modalidades" },
        processo: { titulo: "Do primeiro treino ao resultado", texto: "Acompanhamento de perto para você evoluir com segurança." },
        depoimentos: { titulo: "Quem treina aqui recomenda" },
        galeria: { titulo: "Nosso espaço" },
        contato: { titulo: "Venha treinar com a gente" }
      },
      fotos: {
        hero: "assets/fotos/academia/hero.webp",
        sobre: "assets/fotos/academia/sobre.webp",
        servicos: ["assets/fotos/academia/servico-1.webp", "assets/fotos/academia/servico-2.webp", "assets/fotos/academia/servico-3.webp"],
        galeria: ["assets/fotos/academia/galeria-1.webp", "assets/fotos/academia/galeria-2.webp", "assets/fotos/academia/galeria-3.webp", "assets/fotos/academia/galeria-4.webp", "assets/fotos/academia/galeria-5.webp", "assets/fotos/academia/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Archivo", fonteTexto: "Inter", fundo: "#0C0C0D", superficie: "#17171A", texto: "#FFFFFF", suave: "#A9A9AF", raio: "10px", raioBotao: "10px", tituloPeso: 900, tituloCaixa: "uppercase", tituloEspaco: "-0.025em", escuro: true },
        direto:        { fonteTitulo: "Anton", fonteTexto: "Inter", fundo: "#0D0D0D", superficie: "#1A1A1A", texto: "#FFFFFF", suave: "#B3B3B3", raio: "8px", tituloPeso: 400, tituloCaixa: "uppercase", tituloEspaco: "0.005em", escuro: true }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "beleza",
      nome: "Beleza autônoma: unhas, cílios, sobrancelha e maquiagem",
      curto: "Beleza autônoma",
      descricao: "Unhas, cílios, sobrancelha e maquiagem",
      icone: "brush",
      categoria: "beleza",
      busca: "manicure pedicure unha unhas nail designer cilios lash designer sobrancelha maquiagem maquiadora micropigmentacao autonoma",
      cores: ["#D4868F", "#C9A66B", "#A26769", "#8E7DBE", "#E5989B", "#3B3B3B"],
      acaoPadrao: "agendar",
      exemplo: {
        negocio: "Studio Ana Lima Beauty",
        titulo: "Detalhes que realçam a sua beleza natural",
        subtitulo: "Unhas, cílios e sobrancelhas com atendimento exclusivo, hora marcada e materiais esterilizados.",
        sobre: "Sou especialista em beleza e atendo em um estúdio aconchegante, com hora marcada e atenção total a cada cliente. Uso materiais de qualidade e esterilizados, e cada procedimento é pensado para valorizar o seu rosto e o seu estilo.",
        servicos: [
          { nome: "Alongamento de unhas", desc: "Fibra de vidro ou gel, com acabamento natural e duradouro.", preco: "a partir de R$ 120" },
          { nome: "Extensão de cílios", desc: "Fio a fio ou volume russo, leve e confortável.", preco: "a partir de R$ 150" },
          { nome: "Design de sobrancelha", desc: "Design personalizado, com henna ou brow lamination.", preco: "a partir de R$ 45" }
        ],
        horario: "Ter. a sáb., das 9h às 19h",
        destaques: ["Atendimento exclusivo", "Materiais esterilizados", "Hora marcada"],
        iconesServicos: ["sparkles", "eye", "brush"],
        rotuloTopo: "Beleza e estética"
      },
      dicas: {
        negocio: "Pode ser o seu nome profissional ou o nome do estúdio.",
        titulo: "Fale do resultado: autoestima, praticidade, beleza natural.",
        subtitulo: "Diga as suas especialidades e o que faz o seu atendimento ser especial.",
        sobre: "Conte a sua formação, há quanto tempo atende e como é o seu espaço.",
        servicos: "Liste os procedimentos que você mais faz. Manutenção pode ter preço separado."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+6 anos", rotulo: "de experiência", icone: "award" }, { valor: "+2.500", rotulo: "clientes atendidas", icone: "users" }, { valor: "5,0", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "users", titulo: "Atendimento exclusivo", texto: "Uma cliente por vez, sem pressa e com atenção total." },
          { icone: "shield", titulo: "Biossegurança", texto: "Materiais esterilizados e descartáveis em todos os procedimentos." },
          { icone: "award", titulo: "Cursos e atualização", texto: "Técnicas atuais, aprendidas em cursos de especialização." },
          { icone: "heart", titulo: "Resultado natural", texto: "Cada procedimento pensado para o seu rosto e o seu estilo." }
        ],
        passos: [
          { titulo: "Escolha o horário", texto: "Agende pelo WhatsApp no dia e hora que ficam melhor para você." },
          { titulo: "Conversa rápida", texto: "Entendo o que você deseja e indico o melhor procedimento." },
          { titulo: "Procedimento com calma", texto: "Atendimento confortável, com materiais de qualidade." },
          { titulo: "Dicas de manutenção", texto: "Você sai com orientações para o resultado durar mais." }
        ],
        numeros: [{ valor: "+2.500", rotulo: "clientes atendidas" }, { valor: "+6", rotulo: "anos de experiência" }, { valor: "15", rotulo: "cursos de especialização" }, { valor: "95%", rotulo: "clientes que voltam" }],
        depoimentos: [
          { texto: "Minhas unhas nunca duraram tanto. Atendimento caprichado e um espaço muito cheiroso.", nome: "Larissa Pereira", cidade: "Osasco – SP", nota: 5 },
          { texto: "Fiz os cílios pela primeira vez e ficou super natural. Me senti muito à vontade.", nome: "Bianca Rodrigues", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "A sobrancelha mudou o meu rosto! Pontual, cuidadosa e muito profissional.", nome: "Tatiane Silva", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Quanto tempo dura a extensão de cílios?", resposta: "Em média de 3 a 4 semanas. Recomendo manutenção a cada 15 ou 20 dias." },
          { pergunta: "Os materiais são esterilizados?", resposta: "Sim. Uso autoclave e materiais descartáveis, seguindo as normas de biossegurança." },
          { pergunta: "Posso remarcar o horário?", resposta: "Pode sim, é só avisar com pelo menos 24 horas de antecedência." },
          { pergunta: "Você atende em domicílio?", resposta: "Atendo no estúdio. Para noivas e eventos, consulte o atendimento em domicílio." }
        ],
        chamada: { titulo: "Reserve o seu momento de cuidado", texto: "Escolha o seu horário e venha se sentir ainda mais bonita." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Procedimentos", titulo: "Cuidados feitos para você", texto: "Procedimentos com técnica, materiais de qualidade e acabamento impecável.", curto: "Procedimentos" },
        processo: { titulo: "Do agendamento ao resultado", texto: "Um atendimento exclusivo, pensado nos mínimos detalhes." },
        depoimentos: { titulo: "O que dizem as clientes" },
        galeria: { titulo: "Meus trabalhos" },
        contato: { titulo: "Agende o seu horário" }
      },
      fotos: {
        hero: "assets/fotos/beleza/hero.webp",
        sobre: "assets/fotos/beleza/sobre.webp",
        servicos: ["assets/fotos/beleza/servico-1.webp", "assets/fotos/beleza/servico-2.webp", "assets/fotos/beleza/servico-3.webp"],
        galeria: ["assets/fotos/beleza/galeria-1.webp", "assets/fotos/beleza/galeria-2.webp", "assets/fotos/beleza/galeria-3.webp", "assets/fotos/beleza/galeria-4.webp", "assets/fotos/beleza/galeria-5.webp", "assets/fotos/beleza/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Marcellus", fonteTexto: "Outfit", fundo: "#FBF4F2", superficie: "#FFFFFF", texto: "#2D2224", suave: "#725F62", raio: "18px", raioBotao: "999px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "0em", escuro: false },
        direto:        { fonteTitulo: "Outfit", fonteTexto: "Outfit", fundo: "#FFFFFF", superficie: "#FCEFF1", texto: "#231A1C", suave: "#6A5A5D", raio: "18px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "pet",
      nome: "Pet shop e veterinária",
      curto: "Pet shop e veterinária",
      descricao: "Banho e tosa, clínica e hotelzinho",
      icone: "paw",
      categoria: "saude",
      busca: "pet shop petshop veterinario veterinaria cachorro cao gato banho tosa clinica hotelzinho creche racao animal",
      cores: ["#F28C28", "#2A9D8F", "#3D7DCA", "#E76F8A", "#6A994E", "#7B5EA7"],
      acaoPadrao: "agendar",
      exemplo: {
        negocio: "Patinhas & Cia Pet Center",
        titulo: "Carinho e cuidado de verdade para o seu pet",
        subtitulo: "Banho e tosa, clínica veterinária e hotelzinho com profissionais que amam animais.",
        sobre: "Somos um pet center de bairro feito por quem ama bicho. Aqui o seu cachorro ou gato é atendido com paciência, produtos de qualidade e acompanhamento veterinário, do banho semanal às vacinas.",
        servicos: [
          { nome: "Banho e tosa", desc: "Banho com produtos neutros, tosa higiênica ou na raça e corte de unhas.", preco: "a partir de R$ 60" },
          { nome: "Consulta veterinária", desc: "Avaliação completa, vacinas e acompanhamento da saúde do seu pet.", preco: "R$ 150" },
          { nome: "Hotelzinho e creche", desc: "Hospedagem com passeios, brincadeiras e muito carinho.", preco: "a partir de R$ 70/dia" }
        ],
        horario: "Seg. a sáb., das 8h às 19h",
        destaques: ["Leva e traz", "Veterinário no local", "Produtos hipoalergênicos"],
        iconesServicos: ["droplet", "stethoscope", "home"],
        rotuloTopo: "Pet shop e veterinária"
      },
      dicas: {
        negocio: "O nome do pet shop ou da clínica, como os tutores conhecem.",
        titulo: "Fale do carinho e da segurança: é o que o tutor quer sentir ao deixar o pet.",
        subtitulo: "Diga os serviços principais (banho e tosa, clínica, hotel) e diferenciais como o leva e traz.",
        sobre: "Conte há quanto tempo atende, quem cuida dos animais e como é a estrutura.",
        servicos: "Liste os serviços mais procurados. Banho e tosa costuma variar pelo porte: use \"a partir de\"."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+9 anos", rotulo: "cuidando de pets", icone: "award" }, { valor: "+6.000", rotulo: "pets atendidos", icone: "paw" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "heart", titulo: "Amor por animais", texto: "Equipe treinada para lidar com cada pet com paciência e respeito." },
          { icone: "stethoscope", titulo: "Veterinário no local", texto: "Consultas e vacinas no mesmo lugar do banho e tosa." },
          { icone: "truck", titulo: "Leva e traz", texto: "Buscamos e entregamos o seu pet com segurança." },
          { icone: "shield", titulo: "Produtos seguros", texto: "Shampoos e itens hipoalergênicos, indicados para cada tipo de pelo." }
        ],
        passos: [
          { titulo: "Agende pelo WhatsApp", texto: "Escolha o serviço, o dia e se quer o leva e traz." },
          { titulo: "Recepção com carinho", texto: "Conferimos como o pet está e tiramos as suas dúvidas." },
          { titulo: "Cuidado do começo ao fim", texto: "Banho, tosa ou consulta feitos com calma e atenção." },
          { titulo: "Pet pronto e cheiroso", texto: "Avisamos pelo WhatsApp e mandamos foto quando estiver pronto." }
        ],
        numeros: [{ valor: "+6 mil", rotulo: "pets atendidos" }, { valor: "+9", rotulo: "anos de experiência" }, { valor: "3", rotulo: "veterinários parceiros" }, { valor: "98%", rotulo: "tutores que voltam" }],
        depoimentos: [
          { texto: "O Thor sempre volta feliz e cheiroso. Mandam foto quando ele fica pronto, adoro esse cuidado.", nome: "Daniela Moraes", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Atendimento veterinário excelente, explicaram tudo com paciência e o preço foi justo.", nome: "Felipe Andrade", cidade: "Osasco – SP", nota: 5 },
          { texto: "Deixei a Luna no hotelzinho por uma semana e recebi vídeos todos os dias. Super recomendo.", nome: "Renata Campos", cidade: "Cotia – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Vocês buscam o pet em casa?", resposta: "Sim, temos leva e traz na região. Consulte os bairros atendidos pelo WhatsApp." },
          { pergunta: "Precisa de vacina em dia para o banho?", resposta: "Pedimos a carteirinha de vacinação atualizada, para a segurança de todos os pets." },
          { pergunta: "Quanto tempo demora o banho e tosa?", resposta: "Em média de 1h30 a 3h, dependendo do porte e do tipo de tosa." },
          { pergunta: "Vocês atendem gatos?", resposta: "Sim, atendemos cães e gatos, com horários mais tranquilos para os felinos." }
        ],
        chamada: { titulo: "Seu pet merece esse carinho", texto: "Agende o banho, a consulta ou a estadia em poucos minutos pelo WhatsApp." },
        registro: "CRMV-SP 00000 · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Tudo o que o seu pet precisa", texto: "Higiene, saúde e diversão em um só lugar, com profissionais que amam animais." },
        processo: { titulo: "Do agendamento ao pet cheiroso", texto: "Um atendimento tranquilo para o pet e prático para você." },
        depoimentos: { titulo: "O que dizem os tutores" },
        galeria: { titulo: "Nossos clientes de quatro patas" },
        contato: { titulo: "Traga o seu pet" }
      },
      fotos: {
        hero: "assets/fotos/pet/hero.webp",
        sobre: "assets/fotos/pet/sobre.webp",
        servicos: ["assets/fotos/pet/servico-1.webp", "assets/fotos/pet/servico-2.webp", "assets/fotos/pet/servico-3.webp"],
        galeria: ["assets/fotos/pet/galeria-1.webp", "assets/fotos/pet/galeria-2.webp", "assets/fotos/pet/galeria-3.webp", "assets/fotos/pet/galeria-4.webp", "assets/fotos/pet/galeria-5.webp", "assets/fotos/pet/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Quicksand", fonteTexto: "Nunito", fundo: "#FFF8EF", superficie: "#FFFFFF", texto: "#2B2118", suave: "#6E6257", raio: "24px", raioBotao: "999px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false },
        direto:        { fonteTitulo: "Nunito", fonteTexto: "Nunito", fundo: "#FFFFFF", superficie: "#FFF4E8", texto: "#1F1A16", suave: "#5E554D", raio: "20px", tituloPeso: 850, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "servicos",
      nome: "Prestadores de serviço: eletricista, encanador, pintor, ar-condicionado e dedetização",
      curto: "Prestadores de serviço",
      descricao: "Eletricista, encanador, pintor, ar-condicionado e dedetização",
      icone: "zap",
      categoria: "profissionais",
      busca: "eletricista encanador pintor pintura ar condicionado climatizacao refrigeracao dedetizacao dedetizadora marido de aluguel reparos manutencao hidraulica eletrica desentupidora vidraceiro serralheiro jardineiro",
      cores: ["#1D70B8", "#F4A100", "#2B9348", "#E63946", "#0F4C5C", "#FF7A00"],
      acaoPadrao: "orcamento",
      exemplo: {
        negocio: "Resolve Fácil Serviços",
        titulo: "Serviço bem feito, no horário combinado",
        subtitulo: "Elétrica, hidráulica, pintura e ar-condicionado com orçamento claro e garantia.",
        sobre: "Somos uma equipe de profissionais experientes que atende casas, apartamentos e comércios da região. Chegamos no horário, explicamos o que precisa ser feito, deixamos tudo limpo e damos garantia no serviço.",
        servicos: [
          { nome: "Elétrica", desc: "Instalação de tomadas, chuveiros, disjuntores e quadros de energia.", preco: "a partir de R$ 120" },
          { nome: "Hidráulica", desc: "Vazamentos, desentupimentos e troca de torneiras e registros.", preco: "a partir de R$ 120" },
          { nome: "Ar-condicionado", desc: "Instalação, limpeza e manutenção preventiva.", preco: "a partir de R$ 250" }
        ],
        horario: "Seg. a sáb., das 7h às 19h",
        destaques: ["Orçamento sem compromisso", "Garantia no serviço", "Atendimento rápido"],
        iconesServicos: ["zap", "droplet", "snowflake"],
        rotuloTopo: "Reparos e manutenção"
      },
      dicas: {
        negocio: "O seu nome profissional ou o nome da empresa.",
        titulo: "Fale de confiança e pontualidade: é o que o cliente mais procura.",
        subtitulo: "Diga os serviços que você faz e a região que atende.",
        sobre: "Conte a sua experiência, se trabalha com equipe e se dá garantia.",
        servicos: "Liste os serviços principais. Preço \"a partir de\" ajuda o cliente a pedir orçamento."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+12 anos", rotulo: "de experiência", icone: "award" }, { valor: "+3.000", rotulo: "serviços realizados", icone: "wrench" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "clock", titulo: "Pontualidade", texto: "Chegamos no horário combinado e avisamos pelo WhatsApp." },
          { icone: "file", titulo: "Orçamento claro", texto: "Você sabe o valor antes de começarmos, sem surpresa." },
          { icone: "shield", titulo: "Garantia por escrito", texto: "Todos os serviços têm garantia e nota." },
          { icone: "home", titulo: "Casa limpa", texto: "Protegemos os móveis e deixamos tudo organizado no final." }
        ],
        passos: [
          { titulo: "Conte o problema", texto: "Mande uma mensagem com fotos ou um vídeo pelo WhatsApp." },
          { titulo: "Orçamento rápido", texto: "Passamos o valor e o prazo, sem compromisso." },
          { titulo: "Serviço no dia marcado", texto: "Chegamos no horário, com material e ferramentas." },
          { titulo: "Garantia", texto: "Conferimos tudo com você e entregamos com garantia." }
        ],
        numeros: [{ valor: "+3 mil", rotulo: "serviços realizados" }, { valor: "+12", rotulo: "anos de experiência" }, { valor: "24h", rotulo: "para enviar o orçamento" }, { valor: "90 dias", rotulo: "de garantia" }],
        depoimentos: [
          { texto: "Resolveram um vazamento que outros não acharam. Rápidos, educados e deixaram tudo limpo.", nome: "Marcos Vieira", cidade: "Osasco – SP", nota: 5 },
          { texto: "Instalaram dois ar-condicionados no mesmo dia, com acabamento perfeito.", nome: "Simone Araújo", cidade: "Barueri – SP", nota: 5 },
          { texto: "Preço justo e explicaram tudo antes. Já salvei o contato para sempre.", nome: "Paulo Ribeiro", cidade: "Carapicuíba – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Vocês atendem a minha região?", resposta: "Atendemos a cidade e os bairros vizinhos. Mande o seu endereço no WhatsApp para confirmar." },
          { pergunta: "O orçamento é cobrado?", resposta: "O orçamento por foto ou vídeo é gratuito. Visitas técnicas podem ter uma taxa, descontada do serviço." },
          { pergunta: "Vocês levam o material?", resposta: "Podemos levar o material ou usar o que você já comprou, como preferir." },
          { pergunta: "Atendem emergências?", resposta: "Sim, atendemos emergências conforme a disponibilidade da equipe." }
        ],
        chamada: { titulo: "Precisa de um reparo?", texto: "Mande uma foto do problema e receba o orçamento sem compromisso." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Do reparo rápido à instalação completa", texto: "Profissionais experientes para resolver o problema de primeira." },
        processo: { titulo: "Do orçamento ao serviço pronto", texto: "Preço combinado antes, serviço caprichado e garantia no final." },
        depoimentos: { titulo: "Clientes que recomendam" },
        galeria: { titulo: "Serviços realizados" },
        contato: { titulo: "Peça o seu orçamento" }
      },
      fotos: {
        hero: "assets/fotos/servicos/hero.webp",
        sobre: "assets/fotos/servicos/sobre.webp",
        servicos: ["assets/fotos/servicos/servico-1.webp", "assets/fotos/servicos/servico-2.webp", "assets/fotos/servicos/servico-3.webp"],
        galeria: ["assets/fotos/servicos/galeria-1.webp", "assets/fotos/servicos/galeria-2.webp", "assets/fotos/servicos/galeria-3.webp", "assets/fotos/servicos/galeria-4.webp", "assets/fotos/servicos/galeria-5.webp", "assets/fotos/servicos/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Rubik", fonteTexto: "Inter", fundo: "#F4F6F9", superficie: "#FFFFFF", texto: "#111827", suave: "#4B5563", raio: "12px", raioBotao: "10px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false },
        direto:        { fonteTitulo: "Barlow", fonteTexto: "Barlow", fundo: "#FFFFFF", superficie: "#EEF3F8", texto: "#0F172A", suave: "#475569", raio: "12px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "assistencia",
      nome: "Assistência técnica: celular, informática e eletrodomésticos",
      curto: "Assistência técnica",
      descricao: "Celular, informática e eletrodomésticos",
      icone: "smartphone",
      categoria: "profissionais",
      busca: "assistencia tecnica conserto reparo celular smartphone iphone tela bateria informatica computador notebook pc eletrodomesticos geladeira maquina de lavar microondas tv eletronicos videogame",
      cores: ["#00B4D8", "#7B2CBF", "#2B9348", "#F77F00", "#E63946", "#4361EE"],
      acaoPadrao: "orcamento",
      exemplo: {
        negocio: "TecFix Assistência",
        titulo: "Seu aparelho funcionando de novo, rápido e com garantia",
        subtitulo: "Conserto de celulares, notebooks e eletrodomésticos com diagnóstico gratuito e peças de qualidade.",
        sobre: "Somos uma assistência técnica com técnicos experientes e bancada equipada para consertar celulares, computadores e eletrodomésticos. Fazemos o diagnóstico, passamos o orçamento antes e você só aprova o que precisar.",
        servicos: [
          { nome: "Troca de tela e bateria", desc: "Celulares de todas as marcas, com muitos consertos no mesmo dia.", preco: "a partir de R$ 150" },
          { nome: "Notebooks e computadores", desc: "Formatação, limpeza, upgrade e reparo de placa.", preco: "a partir de R$ 120" },
          { nome: "Eletrodomésticos", desc: "Geladeiras, máquinas de lavar e micro-ondas, com visita técnica.", preco: "" }
        ],
        horario: "Seg. a sex., das 9h às 19h · Sáb. até 14h",
        destaques: ["Diagnóstico gratuito", "Garantia de 90 dias", "Conserto no mesmo dia"],
        iconesServicos: ["smartphone", "laptop", "plug"],
        rotuloTopo: "Assistência técnica"
      },
      dicas: {
        negocio: "O nome da assistência, como os clientes conhecem.",
        titulo: "Fale de rapidez e confiança: o cliente quer o aparelho de volta logo e funcionando.",
        subtitulo: "Diga os aparelhos que você conserta e os diferenciais (garantia, prazo).",
        sobre: "Conte a experiência dos técnicos, a estrutura e como funciona o orçamento.",
        servicos: "Liste os consertos mais procurados. Preço \"a partir de\" ajuda o cliente a decidir."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+10 anos", rotulo: "de experiência", icone: "award" }, { valor: "+15.000", rotulo: "aparelhos consertados", icone: "smartphone" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "activity", titulo: "Diagnóstico gratuito", texto: "Avaliamos o aparelho e explicamos o problema sem custo." },
          { icone: "clock", titulo: "Conserto rápido", texto: "Muitos reparos ficam prontos no mesmo dia." },
          { icone: "shield", titulo: "Garantia de 90 dias", texto: "Peças de qualidade e garantia em todos os serviços." },
          { icone: "file", titulo: "Orçamento antes", texto: "Você aprova o valor antes de qualquer reparo." }
        ],
        passos: [
          { titulo: "Traga ou agende", texto: "Venha até a loja ou agende a coleta pelo WhatsApp." },
          { titulo: "Diagnóstico", texto: "Avaliamos o aparelho e encontramos a causa do problema." },
          { titulo: "Orçamento e aprovação", texto: "Você recebe o valor e o prazo e só aprova se quiser." },
          { titulo: "Retirada com garantia", texto: "Aparelho testado e entregue com garantia." }
        ],
        numeros: [{ valor: "+15 mil", rotulo: "aparelhos consertados" }, { valor: "+10", rotulo: "anos de experiência" }, { valor: "1 dia", rotulo: "prazo da maioria dos reparos" }, { valor: "90 dias", rotulo: "de garantia" }],
        depoimentos: [
          { texto: "Trocaram a tela do meu celular em uma hora e ficou como novo.", nome: "Bruna Cardoso", cidade: "Osasco – SP", nota: 5 },
          { texto: "Meu notebook estava travando e voltou rapidíssimo. Explicaram tudo direitinho.", nome: "Eduardo Prado", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Consertaram a máquina de lavar aqui em casa, com preço justo e garantia.", nome: "Cleide Santos", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "O diagnóstico é cobrado?", resposta: "Não, o diagnóstico é gratuito. Você só paga se aprovar o conserto." },
          { pergunta: "Quanto tempo demora o conserto?", resposta: "Muitos reparos de celular ficam prontos no mesmo dia. Outros aparelhos, em média de 2 a 5 dias." },
          { pergunta: "Vocês dão garantia?", resposta: "Sim, 90 dias de garantia em peças e serviços." },
          { pergunta: "Meus dados ficam seguros?", resposta: "Sim. Seus dados são tratados com sigilo e, quando possível, nem precisamos acessá-los." }
        ],
        chamada: { titulo: "Seu aparelho deu problema?", texto: "Mande uma mensagem e receba o orçamento sem compromisso." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Consertamos o que você precisa", texto: "Celulares, computadores e eletrodomésticos com técnicos experientes." },
        processo: { titulo: "Do diagnóstico à retirada", texto: "Transparência em cada etapa, com orçamento antes do conserto." },
        depoimentos: { titulo: "Clientes satisfeitos" },
        galeria: { titulo: "Nossa bancada" },
        contato: { titulo: "Traga o seu aparelho" }
      },
      fotos: {
        hero: "assets/fotos/assistencia/hero.webp",
        sobre: "assets/fotos/assistencia/sobre.webp",
        servicos: ["assets/fotos/assistencia/servico-1.webp", "assets/fotos/assistencia/servico-2.webp", "assets/fotos/assistencia/servico-3.webp"],
        galeria: ["assets/fotos/assistencia/galeria-1.webp", "assets/fotos/assistencia/galeria-2.webp", "assets/fotos/assistencia/galeria-3.webp", "assets/fotos/assistencia/galeria-4.webp", "assets/fotos/assistencia/galeria-5.webp", "assets/fotos/assistencia/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Space Grotesk", fonteTexto: "Inter", fundo: "#0D1117", superficie: "#161B22", texto: "#E9EEF4", suave: "#9AA6B2", raio: "14px", raioBotao: "10px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: true },
        direto:        { fonteTitulo: "Outfit", fonteTexto: "Outfit", fundo: "#FFFFFF", superficie: "#EDF7FA", texto: "#0E1A20", suave: "#4E5D63", raio: "14px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "construcao",
      nome: "Construção e engenharia",
      curto: "Construção e engenharia",
      descricao: "Construtoras, pedreiros, arquitetos e engenheiros",
      icone: "hardhat",
      categoria: "casa",
      busca: "construtora construcao obra obras pedreiro mestre de obras arquiteto arquiteta arquitetura engenheiro engenheira engenharia reforma projeto casa alvenaria telhado",
      cores: ["#F2A900", "#2F3E46", "#C44536", "#3A6EA5", "#6B705C", "#E07A1F"],
      acaoPadrao: "orcamento",
      exemplo: {
        negocio: "Base Forte Construções",
        titulo: "Sua obra planejada, executada e entregue no prazo",
        subtitulo: "Construção, reforma e projetos com engenheiro responsável e orçamento detalhado.",
        sobre: "Atuamos em construções e reformas residenciais e comerciais, com equipe própria e acompanhamento técnico em todas as fases. Planejamos cada etapa, controlamos os custos e mantemos você informado do começo ao fim da obra.",
        servicos: [
          { nome: "Construção residencial", desc: "Casas e sobrados, do projeto à entrega das chaves.", preco: "" },
          { nome: "Reformas completas", desc: "Ampliações, troca de pisos, telhado e instalações.", preco: "" },
          { nome: "Projetos e regularização", desc: "Projeto arquitetônico, estrutural e aprovação na prefeitura.", preco: "" }
        ],
        horario: "Seg. a sex., das 8h às 18h",
        destaques: ["Engenheiro responsável", "Cronograma de obra", "Orçamento detalhado"],
        iconesServicos: ["building", "hammer", "ruler"],
        rotuloTopo: "Construção e engenharia"
      },
      dicas: {
        negocio: "O nome da construtora, do escritório ou o seu nome profissional.",
        titulo: "Fale de segurança, prazo e qualidade: é o que pesa na escolha.",
        subtitulo: "Diga o que você faz (obras, reformas, projetos) e para quem.",
        sobre: "Conte a experiência, os profissionais envolvidos e como acompanha cada obra.",
        servicos: "Liste os tipos de obra ou projeto. Como cada obra é única, o preço pode ficar vazio."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+18 anos", rotulo: "de mercado", icone: "award" }, { valor: "+250", rotulo: "obras entregues", icone: "building" }, { valor: "100%", rotulo: "com responsável técnico", icone: "shield" }],
        diferenciais: [
          { icone: "clipboard", titulo: "Planejamento", texto: "Cronograma e orçamento detalhados antes de começar." },
          { icone: "hardhat", titulo: "Equipe própria", texto: "Profissionais treinados e equipamentos de segurança." },
          { icone: "file", titulo: "Documentação em dia", texto: "ART, projetos e aprovações junto aos órgãos públicos." },
          { icone: "activity", titulo: "Acompanhamento", texto: "Relatórios e fotos da obra pelo WhatsApp." }
        ],
        passos: [
          { titulo: "Visita e briefing", texto: "Conhecemos o terreno ou o imóvel e entendemos o que você precisa." },
          { titulo: "Projeto e orçamento", texto: "Apresentamos o projeto, o cronograma e o orçamento detalhado." },
          { titulo: "Execução da obra", texto: "Equipe própria e engenheiro acompanhando cada etapa." },
          { titulo: "Entrega das chaves", texto: "Vistoria final com você e garantia da obra." }
        ],
        numeros: [{ valor: "+250", rotulo: "obras entregues" }, { valor: "+18", rotulo: "anos de mercado" }, { valor: "40 mil m²", rotulo: "construídos" }, { valor: "5 anos", rotulo: "de garantia" }],
        depoimentos: [
          { texto: "Construíram a nossa casa no prazo e dentro do orçamento. Recebíamos fotos da obra toda semana.", nome: "Rodrigo Martins", cidade: "Cotia – SP", nota: 5 },
          { texto: "Reforma completa do apartamento sem dor de cabeça. Equipe organizada e muito limpa.", nome: "Helena Duarte", cidade: "São Paulo – SP", nota: 5 },
          { texto: "Cuidaram de toda a documentação e da aprovação na prefeitura. Profissionais sérios.", nome: "André Souza", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Vocês fazem o projeto?", resposta: "Sim, temos arquiteto e engenheiro para o projeto, o cálculo estrutural e a aprovação." },
          { pergunta: "Como funciona o pagamento?", resposta: "Em etapas, conforme o cronograma da obra, tudo descrito no contrato." },
          { pergunta: "Quanto tempo leva uma obra?", resposta: "Depende do tamanho do projeto. O prazo é definido no cronograma antes do início." },
          { pergunta: "Vocês atendem obras pequenas?", resposta: "Sim, fazemos desde pequenas reformas até construções completas." }
        ],
        chamada: { titulo: "Vamos tirar a sua obra do papel?", texto: "Agende uma visita técnica e receba um orçamento detalhado." },
        registro: "CREA-SP 0000000000 · CAU A00000-0 · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Da fundação ao acabamento", texto: "Soluções completas em construção, reforma e projetos." },
        processo: { titulo: "Do projeto à entrega das chaves", texto: "Planejamento, transparência e acompanhamento técnico em cada fase." },
        depoimentos: { titulo: "Clientes que construíram com a gente" },
        galeria: { titulo: "Obras realizadas" },
        contato: { titulo: "Agende uma visita técnica" }
      },
      fotos: {
        hero: "assets/fotos/construcao/hero.webp",
        sobre: "assets/fotos/construcao/sobre.webp",
        servicos: ["assets/fotos/construcao/servico-1.webp", "assets/fotos/construcao/servico-2.webp", "assets/fotos/construcao/servico-3.webp"],
        galeria: ["assets/fotos/construcao/galeria-1.webp", "assets/fotos/construcao/galeria-2.webp", "assets/fotos/construcao/galeria-3.webp", "assets/fotos/construcao/galeria-4.webp", "assets/fotos/construcao/galeria-5.webp", "assets/fotos/construcao/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Sora", fonteTexto: "Inter", fundo: "#F1F0EC", superficie: "#FFFFFF", texto: "#1C1C1A", suave: "#5C5B57", raio: "0px", raioBotao: "0px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.035em", escuro: false },
        direto:        { fonteTitulo: "Archivo", fonteTexto: "Archivo", fundo: "#FFFFFF", superficie: "#F3F2EE", texto: "#161616", suave: "#57564F", raio: "6px", tituloPeso: 800, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "imoveis",
      nome: "Imobiliária e corretor de imóveis",
      curto: "Imobiliária e corretor",
      descricao: "Venda, locação e avaliação de imóveis",
      icone: "key",
      categoria: "casa",
      busca: "imobiliaria imoveis imovel corretor corretora casa apartamento venda aluguel locacao terreno lancamento creci",
      cores: ["#0F4C5C", "#B08D57", "#2E5E4E", "#1F3A5F", "#C0563B", "#5B4A6B"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Morada Certa Imóveis",
        titulo: "O imóvel certo para a sua próxima fase",
        subtitulo: "Venda, locação e avaliação de imóveis com atendimento próximo e toda a segurança na negociação.",
        sobre: "Somos uma imobiliária que conhece a região de perto. Ajudamos você a comprar, vender ou alugar com tranquilidade, cuidando da documentação, da avaliação e de cada detalhe até a entrega das chaves.",
        servicos: [
          { nome: "Venda de imóveis", desc: "Casas, apartamentos e terrenos selecionados na região.", preco: "" },
          { nome: "Locação", desc: "Imóveis para alugar com contrato seguro e vistoria completa.", preco: "" },
          { nome: "Avaliação gratuita", desc: "Descubra quanto vale o seu imóvel com uma análise de mercado.", preco: "" }
        ],
        horario: "Seg. a sex., das 9h às 18h · Sáb. até 13h",
        destaques: ["Documentação segura", "Avaliação gratuita", "Atendimento personalizado"],
        iconesServicos: ["home", "key", "chart"],
        rotuloTopo: "Imobiliária"
      },
      dicas: {
        negocio: "O nome da imobiliária ou o seu nome como corretor.",
        titulo: "Fale do sonho e da segurança: casa nova, bom negócio, tranquilidade.",
        subtitulo: "Diga se trabalha com venda, locação ou ambos e a região que atende.",
        sobre: "Conte a experiência, o CRECI e como acompanha o cliente até a entrega das chaves.",
        servicos: "Liste os serviços (venda, locação, avaliação, administração). O preço pode ficar vazio."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+15 anos", rotulo: "no mercado", icone: "award" }, { valor: "+900", rotulo: "imóveis negociados", icone: "key" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "map", titulo: "Conhece a região", texto: "Indicamos os bairros que combinam com a sua rotina e o seu orçamento." },
          { icone: "file", titulo: "Documentação segura", texto: "Análise completa dos documentos antes de fechar negócio." },
          { icone: "chart", titulo: "Avaliação justa", texto: "Preço de mercado baseado em dados e imóveis semelhantes." },
          { icone: "users", titulo: "Atendimento próximo", texto: "Um corretor acompanha você do primeiro contato às chaves." }
        ],
        passos: [
          { titulo: "Conversa inicial", texto: "Entendemos o que você procura ou o imóvel que quer vender." },
          { titulo: "Seleção e visitas", texto: "Separamos as melhores opções e agendamos as visitas." },
          { titulo: "Negociação segura", texto: "Cuidamos da proposta, da documentação e do contrato." },
          { titulo: "Entrega das chaves", texto: "Acompanhamos a assinatura e a mudança para o novo lar." }
        ],
        numeros: [{ valor: "+900", rotulo: "imóveis negociados" }, { valor: "+15", rotulo: "anos de mercado" }, { valor: "+300", rotulo: "imóveis disponíveis" }, { valor: "30 dias", rotulo: "prazo médio de venda" }],
        depoimentos: [
          { texto: "Encontraram o apartamento ideal em poucas semanas e cuidaram de toda a papelada.", nome: "Juliana Freitas", cidade: "Osasco – SP", nota: 5 },
          { texto: "Venderam a minha casa pelo valor justo e com muita transparência.", nome: "Antônio Carvalho", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Atendimento atencioso do começo ao fim. Me senti seguro em cada etapa.", nome: "Gustavo Lima", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "A avaliação do imóvel tem custo?", resposta: "Não. Fazemos a avaliação de mercado do seu imóvel sem compromisso." },
          { pergunta: "Vocês ajudam com o financiamento?", resposta: "Sim, orientamos e acompanhamos todo o processo de financiamento com os bancos." },
          { pergunta: "Quais documentos preciso para alugar?", resposta: "Documentos pessoais, comprovante de renda e a garantia escolhida, como fiador ou seguro-fiança." },
          { pergunta: "Como vocês divulgam o meu imóvel?", resposta: "Com boas fotos, anúncios nos principais portais e na nossa carteira de clientes." }
        ],
        chamada: { titulo: "Vamos encontrar o seu imóvel?", texto: "Conte o que você procura e receba opções selecionadas para você." },
        registro: "CRECI-SP 00000-J · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Comprar, vender ou alugar com segurança", texto: "Atendimento completo para cada etapa da negociação." },
        processo: { titulo: "Da primeira visita à entrega das chaves", texto: "Um corretor ao seu lado, cuidando de cada detalhe da negociação." },
        depoimentos: { titulo: "Quem encontrou o seu lugar" },
        galeria: { titulo: "Imóveis em destaque" },
        contato: { titulo: "Fale com um corretor" }
      },
      fotos: {
        hero: "assets/fotos/imoveis/hero.webp",
        sobre: "assets/fotos/imoveis/sobre.webp",
        servicos: ["assets/fotos/imoveis/servico-1.webp", "assets/fotos/imoveis/servico-2.webp", "assets/fotos/imoveis/servico-3.webp"],
        galeria: ["assets/fotos/imoveis/galeria-1.webp", "assets/fotos/imoveis/galeria-2.webp", "assets/fotos/imoveis/galeria-3.webp", "assets/fotos/imoveis/galeria-4.webp", "assets/fotos/imoveis/galeria-5.webp", "assets/fotos/imoveis/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Plus Jakarta Sans", fonteTexto: "Plus Jakarta Sans", fundo: "#F6F6F2", superficie: "#FFFFFF", texto: "#15211F", suave: "#56625F", raio: "14px", raioBotao: "10px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.035em", escuro: false },
        direto:        { fonteTitulo: "Manrope", fonteTexto: "Manrope", fundo: "#FFFFFF", superficie: "#EFF4F3", texto: "#111A19", suave: "#4F5B59", raio: "12px", tituloPeso: 800, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "lojas",
      nome: "Lojas: roupas, calçados, presentes e loja de bairro",
      curto: "Lojas",
      descricao: "Roupas, calçados, presentes e loja de bairro",
      icone: "bag",
      categoria: "comercio",
      busca: "loja lojas roupa roupas moda boutique calcados sapatos tenis presentes papelaria utilidades bazar loja de bairro comercio varejo acessorios bolsas bijuteria otica",
      cores: ["#111111", "#E63946", "#2A9D8F", "#C08497", "#5E60CE", "#F4A261"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Vitrine Moda & Presentes",
        titulo: "Estilo para todos os momentos, pertinho de você",
        subtitulo: "Roupas, calçados e acessórios selecionados, com atendimento atencioso e novidades toda semana.",
        sobre: "Somos uma loja de bairro que gosta de atender bem. Selecionamos peças com bom caimento, qualidade e preço justo, e ajudamos você a montar looks para o dia a dia, o trabalho e as ocasiões especiais.",
        servicos: [
          { nome: "Moda feminina e masculina", desc: "Peças para o dia a dia, o trabalho e as festas, do P ao GG.", preco: "a partir de R$ 59" },
          { nome: "Calçados e acessórios", desc: "Tênis, sandálias, bolsas e bijuterias para completar o look.", preco: "a partir de R$ 39" },
          { nome: "Presentes e vale-presente", desc: "Embalagem caprichada e vale-presente de qualquer valor.", preco: "" }
        ],
        horario: "Seg. a sáb., das 9h às 19h",
        destaques: ["Novidades toda semana", "Troca fácil", "Entrega na região"],
        iconesServicos: ["tag", "bag", "gift"],
        rotuloTopo: "Moda e presentes"
      },
      dicas: {
        negocio: "O nome da loja, como está na fachada ou no Instagram.",
        titulo: "Fale do estilo e da experiência de comprar com você.",
        subtitulo: "Diga o que você vende e o que faz o cliente preferir a sua loja.",
        sobre: "Conte a história da loja, o tipo de produto e como é o atendimento.",
        servicos: "Liste as categorias de produtos. Preço \"a partir de\" dá uma boa ideia ao cliente."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+8 anos", rotulo: "no bairro", icone: "award" }, { valor: "+5.000", rotulo: "clientes atendidos", icone: "users" }, { valor: "4,8", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "tag", titulo: "Preço justo", texto: "Peças de qualidade com preço acessível e condições facilitadas." },
          { icone: "sparkles", titulo: "Novidades toda semana", texto: "Coleções atualizadas para você sempre encontrar algo novo." },
          { icone: "gift", titulo: "Embalagem para presente", texto: "Presentes embalados com capricho, sem custo extra." },
          { icone: "truck", titulo: "Entrega na região", texto: "Compre pelo WhatsApp e receba em casa." }
        ],
        passos: [
          { titulo: "Veja as novidades", texto: "Acompanhe os lançamentos pelo Instagram ou pelo WhatsApp." },
          { titulo: "Escolha com ajuda", texto: "Tire dúvidas sobre tamanho, cor e combinações." },
          { titulo: "Pague como preferir", texto: "Pix, cartão em até 6x ou dinheiro." },
          { titulo: "Retire ou receba", texto: "Busque na loja ou receba em casa, na região." }
        ],
        numeros: [{ valor: "+5 mil", rotulo: "clientes atendidos" }, { valor: "+8", rotulo: "anos no bairro" }, { valor: "+300", rotulo: "novidades por mês" }, { valor: "6x", rotulo: "sem juros no cartão" }],
        depoimentos: [
          { texto: "Sempre encontro peças lindas e o atendimento é maravilhoso. Me ajudam a montar o look.", nome: "Priscila Mendes", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Comprei um presente pelo WhatsApp e chegou embalado, no mesmo dia.", nome: "Ricardo Faria", cidade: "Osasco – SP", nota: 5 },
          { texto: "Preço bom e qualidade. Virou a minha loja preferida do bairro.", nome: "Vanessa Rocha", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Vocês fazem troca?", resposta: "Sim, em até 30 dias, com a etiqueta e a nota, por outro tamanho ou outra peça." },
          { pergunta: "Entregam em casa?", resposta: "Entregamos na região. Consulte o valor do frete para o seu bairro." },
          { pergunta: "Posso comprar pelo WhatsApp?", resposta: "Pode sim. Mandamos fotos e medidas, e você paga por Pix ou link de pagamento." },
          { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, dinheiro e cartões de débito e crédito em até 6x sem juros." }
        ],
        chamada: { titulo: "Venha conhecer as novidades", texto: "Chame no WhatsApp e veja as peças que acabaram de chegar." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Produtos", titulo: "O que você encontra aqui", texto: "Peças selecionadas com carinho para cada estilo e ocasião.", curto: "Produtos" },
        processo: { titulo: "Comprar aqui é simples", texto: "Na loja ou pelo WhatsApp, você escolhe do jeito mais prático." },
        depoimentos: { titulo: "Clientes que voltam sempre" },
        galeria: { titulo: "Nossa loja" },
        contato: { titulo: "Venha nos visitar" }
      },
      fotos: {
        hero: "assets/fotos/lojas/hero.webp",
        sobre: "assets/fotos/lojas/sobre.webp",
        servicos: ["assets/fotos/lojas/servico-1.webp", "assets/fotos/lojas/servico-2.webp", "assets/fotos/lojas/servico-3.webp"],
        galeria: ["assets/fotos/lojas/galeria-1.webp", "assets/fotos/lojas/galeria-2.webp", "assets/fotos/lojas/galeria-3.webp", "assets/fotos/lojas/galeria-4.webp", "assets/fotos/lojas/galeria-5.webp", "assets/fotos/lojas/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Syne", fonteTexto: "Inter", fundo: "#FAFAF7", superficie: "#F0EFEA", texto: "#121212", suave: "#5A5A57", raio: "0px", raioBotao: "0px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false },
        direto:        { fonteTitulo: "Poppins", fonteTexto: "Poppins", fundo: "#FFFFFF", superficie: "#F5F5F2", texto: "#141414", suave: "#5C5C5C", raio: "12px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "educacao",
      nome: "Educação: cursos, aulas particulares, idiomas, música e reforço escolar",
      curto: "Educação",
      descricao: "Cursos, aulas particulares, idiomas, música e reforço",
      icone: "graduation",
      categoria: "educacao",
      busca: "escola curso cursos aula aulas particular professor professora idiomas ingles espanhol musica violao piano canto reforco escolar educacao infantil preparatorio",
      cores: ["#4361EE", "#F77F00", "#2A9D8F", "#7B2CBF", "#E63946", "#FFB703"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Saber Mais Cursos",
        titulo: "Aprender fica mais fácil com o acompanhamento certo",
        subtitulo: "Aulas de reforço, idiomas e música com turmas pequenas e professores dedicados.",
        sobre: "Somos uma escola de cursos livres que acredita no ensino próximo e personalizado. Com turmas pequenas e aulas práticas, cada aluno aprende no seu ritmo e com acompanhamento de perto.",
        servicos: [
          { nome: "Reforço escolar", desc: "Apoio em matemática, português e lição de casa no ensino fundamental.", preco: "a partir de R$ 180/mês" },
          { nome: "Inglês para todas as idades", desc: "Aulas dinâmicas com foco em conversação.", preco: "a partir de R$ 220/mês" },
          { nome: "Aulas de música", desc: "Violão, teclado e canto, do iniciante ao avançado.", preco: "a partir de R$ 200/mês" }
        ],
        horario: "Seg. a sex., das 8h às 21h · Sáb. até 13h",
        destaques: ["Turmas pequenas", "Aula experimental grátis", "Material incluso"],
        iconesServicos: ["book", "globe", "music"],
        rotuloTopo: "Cursos e aulas"
      },
      dicas: {
        negocio: "O nome da escola, do curso ou o seu nome como professor.",
        titulo: "Fale do resultado do aluno: aprender, passar de ano, ganhar confiança.",
        subtitulo: "Diga o que você ensina, para quais idades e como são as aulas.",
        sobre: "Conte a sua formação, o método de ensino e como acompanha cada aluno.",
        servicos: "Liste os cursos ou as modalidades, com a mensalidade ou o valor por aula."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+10 anos", rotulo: "ensinando", icone: "award" }, { valor: "+1.800", rotulo: "alunos formados", icone: "graduation" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "users", titulo: "Turmas pequenas", texto: "Mais atenção para cada aluno e mais tempo para tirar dúvidas." },
          { icone: "award", titulo: "Professores qualificados", texto: "Equipe formada e em constante atualização." },
          { icone: "activity", titulo: "Progresso acompanhado", texto: "Avaliações e retorno frequente para alunos e famílias." },
          { icone: "monitor", titulo: "Presencial e on-line", texto: "Aulas na escola ou por vídeo, como for melhor." }
        ],
        passos: [
          { titulo: "Aula experimental", texto: "Conheça a escola e o método sem compromisso." },
          { titulo: "Avaliação de nível", texto: "Identificamos o ponto de partida e o objetivo do aluno." },
          { titulo: "Plano de estudos", texto: "Turma ou aula particular, com conteúdo sob medida." },
          { titulo: "Evolução acompanhada", texto: "Retornos frequentes sobre o progresso do aluno." }
        ],
        numeros: [{ valor: "+1.800", rotulo: "alunos formados" }, { valor: "+10", rotulo: "anos de escola" }, { valor: "8", rotulo: "alunos por turma, no máximo" }, { valor: "96%", rotulo: "de aprovação nas provas" }],
        depoimentos: [
          { texto: "Meu filho voltou a gostar de matemática e passou de ano com folga.", nome: "Cristiane Nogueira", cidade: "Osasco – SP", nota: 5 },
          { texto: "Em um ano já consigo conversar em inglês no trabalho. Aulas muito práticas.", nome: "Rafael Batista", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Comecei o violão do zero e hoje toco nas festas da família. Professor muito paciente.", nome: "Márcia Lopes", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "A aula experimental é gratuita?", resposta: "Sim, a primeira aula é por nossa conta, para você conhecer o método." },
          { pergunta: "A partir de que idade vocês atendem?", resposta: "Temos turmas a partir dos 6 anos e cursos para adultos." },
          { pergunta: "O material está incluso?", resposta: "Sim, o material didático está incluso na mensalidade." },
          { pergunta: "E se eu perder uma aula?", resposta: "Você pode fazer a reposição em outro horário, conforme a disponibilidade." }
        ],
        chamada: { titulo: "Comece a aprender agora", texto: "Agende a sua aula experimental gratuita." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Cursos", titulo: "Cursos para cada objetivo", texto: "Aulas práticas, turmas pequenas e professores que acompanham de perto.", curto: "Cursos" },
        processo: { titulo: "Da aula experimental à evolução", texto: "Um caminho claro para o aluno aprender no seu ritmo." },
        depoimentos: { titulo: "Alunos e famílias que recomendam" },
        galeria: { titulo: "Nossas salas e aulas" },
        contato: { titulo: "Agende uma aula experimental" }
      },
      fotos: {
        hero: "assets/fotos/educacao/hero.webp",
        sobre: "assets/fotos/educacao/sobre.webp",
        servicos: ["assets/fotos/educacao/servico-1.webp", "assets/fotos/educacao/servico-2.webp", "assets/fotos/educacao/servico-3.webp"],
        galeria: ["assets/fotos/educacao/galeria-1.webp", "assets/fotos/educacao/galeria-2.webp", "assets/fotos/educacao/galeria-3.webp", "assets/fotos/educacao/galeria-4.webp", "assets/fotos/educacao/galeria-5.webp", "assets/fotos/educacao/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Fraunces", fonteTexto: "Outfit", fundo: "#F6F7FC", superficie: "#FFFFFF", texto: "#18193A", suave: "#55577A", raio: "20px", raioBotao: "999px", tituloPeso: 650, tituloCaixa: "none", tituloEspaco: "-0.02em", tituloItalico: true, escuro: false },
        direto:        { fonteTitulo: "Nunito", fonteTexto: "Nunito", fundo: "#FFFFFF", superficie: "#EEF1FD", texto: "#181A33", suave: "#555873", raio: "20px", tituloPeso: 850, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "eventos",
      nome: "Eventos e fotografia: fotógrafo, buffet, decoração e DJ",
      curto: "Eventos e fotografia",
      descricao: "Fotógrafo, buffet, decoração e DJ",
      icone: "camera",
      categoria: "educacao",
      busca: "eventos evento fotografo fotografa fotografia filmagem video buffet festa festas decoracao decoradora dj som casamento aniversario formatura cerimonial bolo doces confeitaria",
      cores: ["#C9A66B", "#E07A9B", "#8E7DBE", "#F4A261", "#2A9D8F", "#D64550"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Celebrare Eventos",
        titulo: "Momentos inesquecíveis, cuidados em cada detalhe",
        subtitulo: "Fotografia, buffet e decoração para casamentos, aniversários e eventos corporativos.",
        sobre: "Transformamos datas especiais em lembranças para a vida toda. Cuidamos do planejamento à execução com uma equipe experiente, para que você aproveite cada minuto da sua festa sem preocupação.",
        servicos: [
          { nome: "Fotografia e filmagem", desc: "Cobertura completa do evento, com álbum e vídeo editado.", preco: "a partir de R$ 1.500" },
          { nome: "Buffet completo", desc: "Cardápios personalizados, equipe de garçons e bebidas.", preco: "a partir de R$ 85/pessoa" },
          { nome: "Decoração e DJ", desc: "Decoração temática, som e iluminação para animar a festa.", preco: "" }
        ],
        horario: "Atendimento de seg. a sáb., das 9h às 19h",
        destaques: ["Planejamento completo", "Equipe experiente", "Pacotes personalizados"],
        iconesServicos: ["camera", "cake", "music"],
        rotuloTopo: "Eventos e fotografia"
      },
      dicas: {
        negocio: "O nome da sua empresa ou o seu nome profissional.",
        titulo: "Fale da emoção do evento: é ela que faz o cliente fechar.",
        subtitulo: "Diga os tipos de evento que você atende e os serviços que oferece.",
        sobre: "Conte a sua experiência, quantos eventos já fez e o que torna o seu trabalho único.",
        servicos: "Liste pacotes ou serviços. Preço \"a partir de\" ou por pessoa ajuda no orçamento."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+12 anos", rotulo: "celebrando histórias", icone: "award" }, { valor: "+1.000", rotulo: "eventos realizados", icone: "sparkles" }, { valor: "5,0", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "heart", titulo: "Feito com emoção", texto: "Cada evento é único e pensado a partir da sua história." },
          { icone: "clipboard", titulo: "Planejamento completo", texto: "Cronograma, fornecedores e roteiro organizados para você." },
          { icone: "users", titulo: "Equipe experiente", texto: "Profissionais que cuidam de tudo enquanto você aproveita." },
          { icone: "gift", titulo: "Pacotes sob medida", texto: "Monte o pacote ideal para o seu orçamento." }
        ],
        passos: [
          { titulo: "Conversa inicial", texto: "Você conta o seu sonho, a data e o número de convidados." },
          { titulo: "Proposta personalizada", texto: "Montamos o pacote ideal, com todos os detalhes." },
          { titulo: "Planejamento", texto: "Alinhamos cardápio, decoração, roteiro e cronograma." },
          { titulo: "O grande dia", texto: "Nossa equipe cuida de tudo enquanto você aproveita." }
        ],
        numeros: [{ valor: "+1.000", rotulo: "eventos realizados" }, { valor: "+12", rotulo: "anos de experiência" }, { valor: "+80 mil", rotulo: "convidados atendidos" }, { valor: "100%", rotulo: "dos eventos no horário" }],
        depoimentos: [
          { texto: "Nosso casamento foi perfeito. As fotos ficaram lindas e o buffet foi elogiado por todos.", nome: "Aline Ramos", cidade: "São Paulo – SP", nota: 5 },
          { texto: "Organizaram os 15 anos da minha filha com um carinho enorme.", nome: "Sandra Batista", cidade: "Osasco – SP", nota: 5 },
          { texto: "Evento da empresa impecável, do som à comida. Já fechamos o próximo.", nome: "Leonardo Pires", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Com quanto tempo devo reservar a data?", resposta: "Para casamentos, recomendamos de 6 a 12 meses. Para outros eventos, consulte a disponibilidade." },
          { pergunta: "Posso contratar só um serviço?", resposta: "Sim. Você pode contratar fotografia, buffet ou decoração separadamente." },
          { pergunta: "Vocês atendem fora da cidade?", resposta: "Atendemos a região e outras cidades, com taxa de deslocamento combinada antes." },
          { pergunta: "Como funciona o pagamento?", resposta: "Reserva com sinal e o restante parcelado até a data do evento." }
        ],
        chamada: { titulo: "Vamos celebrar juntos?", texto: "Conte a data e o tipo do seu evento e receba uma proposta personalizada." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "Tudo para a sua festa", texto: "Contrate tudo junto ou só o que precisar, com a mesma qualidade." },
        processo: { titulo: "Do primeiro contato ao grande dia", texto: "Planejamento cuidadoso para você só se preocupar em aproveitar." },
        depoimentos: { titulo: "Quem celebrou com a gente" },
        galeria: { titulo: "Eventos realizados" },
        contato: { titulo: "Reserve a sua data" }
      },
      fotos: {
        hero: "assets/fotos/eventos/hero.webp",
        sobre: "assets/fotos/eventos/sobre.webp",
        servicos: ["assets/fotos/eventos/servico-1.webp", "assets/fotos/eventos/servico-2.webp", "assets/fotos/eventos/servico-3.webp"],
        galeria: ["assets/fotos/eventos/galeria-1.webp", "assets/fotos/eventos/galeria-2.webp", "assets/fotos/eventos/galeria-3.webp", "assets/fotos/eventos/galeria-4.webp", "assets/fotos/eventos/galeria-5.webp", "assets/fotos/eventos/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Playfair Display", fonteTexto: "Outfit", fundo: "#111013", superficie: "#1A181D", texto: "#F5F0E8", suave: "#B7AFA6", raio: "4px", raioBotao: "999px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.01em", tituloItalico: true, escuro: true },
        direto:        { fonteTitulo: "Poppins", fonteTexto: "Poppins", fundo: "#FFFFFF", superficie: "#FBF5EE", texto: "#1C1A17", suave: "#5F5952", raio: "16px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "hospedagem",
      nome: "Hospedagem e turismo: pousada, chácara e espaço para eventos",
      curto: "Hospedagem e turismo",
      descricao: "Pousada, chácara e espaço para eventos",
      icone: "tree",
      categoria: "turismo",
      busca: "pousada hotel hostel chale chacara sitio fazenda espaco para eventos salao de festas turismo passeio viagem hospedagem temporada camping",
      cores: ["#4F772D", "#2A6F97", "#BC6C25", "#6D597A", "#C9A66B", "#386641"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Pousada Recanto da Serra",
        titulo: "Descanso de verdade, pertinho da natureza",
        subtitulo: "Chalés aconchegantes, café da manhã caseiro e um espaço perfeito para relaxar ou celebrar.",
        sobre: "Somos uma pousada familiar cercada de verde, a poucos minutos da cidade. Recebemos casais, famílias e grupos com conforto, comida caseira e aquele atendimento acolhedor que faz você querer voltar.",
        servicos: [
          { nome: "Chalés para casal", desc: "Cama king, hidromassagem e varanda com vista.", preco: "a partir de R$ 380/noite" },
          { nome: "Suítes para a família", desc: "Espaço para até 5 pessoas, com cozinha compacta.", preco: "a partir de R$ 450/noite" },
          { nome: "Espaço para eventos", desc: "Casamentos, aniversários e confraternizações ao ar livre.", preco: "" }
        ],
        horario: "Check-in a partir das 14h · Check-out até 12h",
        destaques: ["Café da manhã incluso", "Piscina e área verde", "Aceita pets"],
        iconesServicos: ["bed", "home", "sun"],
        rotuloTopo: "Pousada e lazer"
      },
      dicas: {
        negocio: "O nome da pousada, da chácara ou do espaço.",
        titulo: "Fale da experiência: descanso, natureza, momentos especiais.",
        subtitulo: "Diga o tipo de hospedagem, a estrutura e o que está incluso.",
        sobre: "Conte a localização, a história do lugar e o que os hóspedes mais elogiam.",
        servicos: "Liste as acomodações ou os pacotes, com o valor por noite ou por pessoa."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+10 anos", rotulo: "recebendo hóspedes", icone: "award" }, { valor: "+8.000", rotulo: "hóspedes felizes", icone: "users" }, { valor: "4,9", rotulo: "nota dos hóspedes", icone: "star" }],
        diferenciais: [
          { icone: "leaf", titulo: "Natureza ao redor", texto: "Trilhas, área verde e silêncio para descansar de verdade." },
          { icone: "coffee", titulo: "Café caseiro", texto: "Café da manhã com pães, bolos e frutas da região." },
          { icone: "waves", titulo: "Lazer completo", texto: "Piscina, redário e espaço para as crianças." },
          { icone: "paw", titulo: "Pet friendly", texto: "O seu pet também é bem-vindo nas acomodações indicadas." }
        ],
        passos: [
          { titulo: "Escolha as datas", texto: "Consulte a disponibilidade pelo WhatsApp." },
          { titulo: "Reserva garantida", texto: "Confirmamos a sua reserva com um sinal via Pix." },
          { titulo: "Chegada tranquila", texto: "Check-in rápido e todas as orientações sobre o lugar." },
          { titulo: "Aproveite cada momento", texto: "Descanse, passeie e conte com a gente no que precisar." }
        ],
        numeros: [{ valor: "+8 mil", rotulo: "hóspedes recebidos" }, { valor: "12", rotulo: "acomodações" }, { valor: "20 mil m²", rotulo: "de área verde" }, { valor: "4,9", rotulo: "nota dos hóspedes" }],
        depoimentos: [
          { texto: "Lugar lindo, silencioso e com um café da manhã maravilhoso. Já queremos voltar.", nome: "Camila Souza", cidade: "São Paulo – SP", nota: 5 },
          { texto: "Fizemos o aniversário da minha mãe no espaço de eventos e foi perfeito.", nome: "Rosana Teixeira", cidade: "Sorocaba – SP", nota: 5 },
          { texto: "Chalé limpíssimo e atendimento muito carinhoso. Levamos o cachorro e ele amou.", nome: "Fábio Nunes", cidade: "Campinas – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "O café da manhã está incluso?", resposta: "Sim, o café da manhã caseiro está incluso em todas as diárias." },
          { pergunta: "Vocês aceitam animais de estimação?", resposta: "Sim, em acomodações selecionadas. Avise na hora da reserva." },
          { pergunta: "Como faço a reserva?", resposta: "Pelo WhatsApp: confirmamos as datas e a reserva é garantida com um sinal via Pix." },
          { pergunta: "Qual é a política de cancelamento?", resposta: "Cancelamentos com até 7 dias de antecedência têm o sinal devolvido ou convertido em crédito." }
        ],
        chamada: { titulo: "Reserve a sua estadia", texto: "Consulte as datas disponíveis e garanta o seu descanso." },
        registro: "Cadastur 00.000000.00.0000-0 · CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { eyebrow: "Acomodações", titulo: "Escolha o seu cantinho", texto: "Acomodações confortáveis e um espaço especial para celebrar.", curto: "Acomodações" },
        processo: { titulo: "Da reserva ao check-out", texto: "Reservar é simples e a estadia é tranquila do começo ao fim." },
        depoimentos: { titulo: "O que dizem os hóspedes" },
        galeria: { titulo: "Conheça o lugar" },
        contato: { titulo: "Como chegar" }
      },
      fotos: {
        hero: "assets/fotos/hospedagem/hero.webp",
        sobre: "assets/fotos/hospedagem/sobre.webp",
        servicos: ["assets/fotos/hospedagem/servico-1.webp", "assets/fotos/hospedagem/servico-2.webp", "assets/fotos/hospedagem/servico-3.webp"],
        galeria: ["assets/fotos/hospedagem/galeria-1.webp", "assets/fotos/hospedagem/galeria-2.webp", "assets/fotos/hospedagem/galeria-3.webp", "assets/fotos/hospedagem/galeria-4.webp", "assets/fotos/hospedagem/galeria-5.webp", "assets/fotos/hospedagem/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Lora", fonteTexto: "Mulish", fundo: "#F4F1E8", superficie: "#FFFDF7", texto: "#22281F", suave: "#5F665A", raio: "18px", raioBotao: "999px", tituloPeso: 600, tituloCaixa: "none", tituloEspaco: "-0.01em", tituloItalico: true, escuro: false },
        direto:        { fonteTitulo: "DM Sans", fonteTexto: "DM Sans", fundo: "#FFFFFF", superficie: "#EFF3EA", texto: "#1A2117", suave: "#555E52", raio: "18px", tituloPeso: 750, tituloCaixa: "none", tituloEspaco: "-0.035em", escuro: false }
      }
    },

    /* ---------------------------------------------------------------- */
    {
      id: "outro",
      nome: "Meu segmento não está aqui",
      curto: "Meu segmento não está aqui",
      descricao: "Use um modelo genérico e conte o seu ramo",
      icone: "compass",
      categoria: "outros",
      outro: true,
      busca: "outro outros outra nao encontrei nao esta aqui generico empresa negocio",
      cores: ["#2563EB", "#0F766E", "#B45309", "#7C3AED", "#BE123C", "#111827"],
      acaoPadrao: "whatsapp",
      exemplo: {
        negocio: "Sua Empresa",
        titulo: "Soluções feitas para quem valoriza qualidade",
        subtitulo: "Atendimento próximo, trabalho bem feito e compromisso com cada cliente.",
        sobre: "Somos um negócio que nasceu para atender bem. Conhecemos as necessidades dos nossos clientes, trabalhamos com responsabilidade e cuidamos de cada detalhe para entregar um resultado que gera confiança.",
        servicos: [
          { nome: "Serviço principal", desc: "Descreva aqui o que você mais vende ou faz.", preco: "" },
          { nome: "Atendimento personalizado", desc: "Soluções pensadas para a necessidade de cada cliente.", preco: "" },
          { nome: "Orçamento sem compromisso", desc: "Fale com a gente e receba uma proposta clara.", preco: "" }
        ],
        horario: "Seg. a sex., das 9h às 18h",
        destaques: ["Atendimento próximo", "Qualidade garantida", "Resposta rápida"],
        iconesServicos: ["star", "users", "file"],
        rotuloTopo: "Seu negócio"
      },
      dicas: {
        negocio: "O nome do seu negócio, como os clientes conhecem.",
        titulo: "Uma frase curta com o principal benefício para o seu cliente.",
        subtitulo: "Diga o que você faz, para quem e o que te diferencia.",
        sobre: "Conte a história do negócio, há quanto tempo existe e como é o atendimento.",
        servicos: "Liste os principais produtos ou serviços. O preço é opcional."
      },
      paginaInstitucional: {
        indicadores: [{ valor: "+5 anos", rotulo: "de experiência", icone: "award" }, { valor: "+1.000", rotulo: "clientes atendidos", icone: "users" }, { valor: "4,9", rotulo: "nota no Google", icone: "star" }],
        diferenciais: [
          { icone: "users", titulo: "Atendimento próximo", texto: "Você fala direto com quem resolve." },
          { icone: "award", titulo: "Qualidade", texto: "Trabalho bem feito, com atenção aos detalhes." },
          { icone: "clock", titulo: "Agilidade", texto: "Respostas rápidas e prazos cumpridos." },
          { icone: "shield", titulo: "Confiança", texto: "Transparência do primeiro contato à entrega." }
        ],
        passos: [
          { titulo: "Primeiro contato", texto: "Você conta o que precisa pelo WhatsApp." },
          { titulo: "Proposta clara", texto: "Enviamos as opções, os valores e os prazos." },
          { titulo: "Execução", texto: "Cuidamos de tudo com atenção e qualidade." },
          { titulo: "Acompanhamento", texto: "Seguimos à disposição depois da entrega." }
        ],
        numeros: [{ valor: "+1.000", rotulo: "clientes atendidos" }, { valor: "+5", rotulo: "anos de experiência" }, { valor: "24h", rotulo: "para responder" }, { valor: "98%", rotulo: "clientes satisfeitos" }],
        depoimentos: [
          { texto: "Atendimento excelente do começo ao fim. Resolveram exatamente o que eu precisava.", nome: "Fernanda Alves", cidade: "Osasco – SP", nota: 5 },
          { texto: "Profissionais sérios, pontuais e com preço justo. Recomendo.", nome: "Carlos Mendes", cidade: "Carapicuíba – SP", nota: 5 },
          { texto: "Responderam rápido e cumpriram tudo o que combinaram.", nome: "Patrícia Gomes", cidade: "Barueri – SP", nota: 5 }
        ],
        perguntas: [
          { pergunta: "Como faço um orçamento?", resposta: "É só chamar no WhatsApp e contar o que você precisa. Respondemos rapidinho." },
          { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, cartões de débito e crédito e dinheiro." },
          { pergunta: "Vocês atendem a minha região?", resposta: "Atendemos a cidade e a região. Consulte pelo WhatsApp." },
          { pergunta: "Qual é o prazo de atendimento?", resposta: "Depende do serviço. Informamos o prazo junto com o orçamento." }
        ],
        chamada: { titulo: "Vamos conversar?", texto: "Fale com a gente e descubra como podemos ajudar." },
        registro: "CNPJ 00.000.000/0001-00"
      },
      secoes: {
        servicos: { titulo: "O que oferecemos", texto: "Conheça os principais serviços e fale com a gente para saber mais." },
        processo: { titulo: "Como trabalhamos", texto: "Um atendimento organizado, claro e sem surpresas em cada etapa." },
        depoimentos: { titulo: "O que dizem os clientes" },
        galeria: { titulo: "Galeria" },
        contato: { titulo: "Fale com a gente" }
      },
      fotos: {
        hero: "assets/fotos/outro/hero.webp",
        sobre: "assets/fotos/outro/sobre.webp",
        servicos: ["assets/fotos/outro/servico-1.webp", "assets/fotos/outro/servico-2.webp", "assets/fotos/outro/servico-3.webp"],
        galeria: ["assets/fotos/outro/galeria-1.webp", "assets/fotos/outro/galeria-2.webp", "assets/fotos/outro/galeria-3.webp", "assets/fotos/outro/galeria-4.webp", "assets/fotos/outro/galeria-5.webp", "assets/fotos/outro/galeria-6.webp"]
      },
      visual: {
        institucional: { fonteTitulo: "Manrope", fonteTexto: "Manrope", fundo: "#F7F7F5", superficie: "#FFFFFF", texto: "#111827", suave: "#4B5563", raio: "14px", raioBotao: "10px", tituloPeso: 750, tituloCaixa: "none", tituloEspaco: "-0.035em", escuro: false },
        direto:        { fonteTitulo: "Inter", fonteTexto: "Inter", fundo: "#FFFFFF", superficie: "#F1F4F9", texto: "#0F172A", suave: "#475569", raio: "12px", tituloPeso: 750, tituloCaixa: "none", tituloEspaco: "-0.03em", escuro: false }
      }
    }
  ]
};
