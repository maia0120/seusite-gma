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
    "Anton": "Anton"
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
      visual: {
        institucional: { fonteTitulo: "Archivo", fonteTexto: "Inter", fundo: "#0C0C0D", superficie: "#17171A", texto: "#FFFFFF", suave: "#A9A9AF", raio: "10px", raioBotao: "10px", tituloPeso: 900, tituloCaixa: "uppercase", tituloEspaco: "-0.025em", escuro: true },
        direto:        { fonteTitulo: "Anton", fonteTexto: "Inter", fundo: "#0D0D0D", superficie: "#1A1A1A", texto: "#FFFFFF", suave: "#B3B3B3", raio: "8px", tituloPeso: 400, tituloCaixa: "uppercase", tituloEspaco: "0.005em", escuro: true }
      }
    }
  ]
};
