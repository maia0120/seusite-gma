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

  /* Texto do aviso de valor (igual ao briefing) */
  avisoValor: "os sites começam a partir de R$ 300,00, no modelo básico. Se você quiser recursos mais completos, o valor muda de acordo com o que for incluído, e eu te passo o orçamento antes, sem compromisso. Assim você escolhe com calma o que faz sentido para o seu negócio.",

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
     ------------------------------------------------------------------ */
  modelos: {
    institucional: {
      nome: "Institucional",
      layout: "institucional",
      resumo: "Sofisticado e elegante.",
      comoE: "Tipografia refinada, bastante espaço em branco, transições suaves e todas as seções bem completas. Passa a imagem de uma empresa consolidada.",
      paraQuem: "Negócios que querem transmitir confiança, tradição ou um serviço mais premium, e clientes que pesquisam antes de decidir.",
      prioriza: "A imagem da marca e a credibilidade: o cliente conhece a história, os diferenciais e os serviços com calma."
    },
    direto: {
      nome: "Direto",
      layout: "direto",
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
      visual: {
        institucional: { fonteTitulo: "Bodoni Moda", fonteTexto: "Jost", fundo: "#F8F3EF", superficie: "#FFFFFF", texto: "#2B2220", suave: "#6E625D", raio: "0px", tituloPeso: 500, tituloCaixa: "none", tituloEspaco: "-0.01em", tituloItalico: true, escuro: false },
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
      visual: {
        institucional: { fonteTitulo: "Playfair Display", fonteTexto: "Mulish", fundo: "#FBF6F3", superficie: "#FFFFFF", texto: "#3A2E2E", suave: "#7A6A69", raio: "28px", tituloPeso: 500, tituloCaixa: "none", tituloEspaco: "-0.01em", tituloItalico: true, escuro: false },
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
      visual: {
        institucional: { fonteTitulo: "Fraunces", fonteTexto: "Inter", fundo: "#F5F9FA", superficie: "#FFFFFF", texto: "#14313D", suave: "#55707A", raio: "14px", tituloPeso: 600, tituloCaixa: "none", tituloEspaco: "-0.02em", escuro: false },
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
      visual: {
        institucional: { fonteTitulo: "Libre Baskerville", fonteTexto: "Source Sans 3", fundo: "#0F1B2D", superficie: "#16253C", texto: "#F3EFE6", suave: "#B7BCC6", raio: "2px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.01em", escuro: true },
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
      visual: {
        institucional: { fonteTitulo: "DM Serif Display", fonteTexto: "Manrope", fundo: "#F3EEE7", superficie: "#FBF8F3", texto: "#2A231C", suave: "#6B5F52", raio: "4px", tituloPeso: 400, tituloCaixa: "none", tituloEspaco: "-0.015em", escuro: false },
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
      visual: {
        institucional: { fonteTitulo: "Oswald", fonteTexto: "Roboto", fundo: "#15171A", superficie: "#1F2226", texto: "#F2F2F2", suave: "#A9AEB5", raio: "4px", tituloPeso: 600, tituloCaixa: "uppercase", tituloEspaco: "0.01em", escuro: true },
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
      visual: {
        institucional: { fonteTitulo: "Sora", fonteTexto: "Inter", fundo: "#F2F2EF", superficie: "#FFFFFF", texto: "#121212", suave: "#5A5A5A", raio: "12px", tituloPeso: 700, tituloCaixa: "none", tituloEspaco: "-0.04em", escuro: false },
        direto:        { fonteTitulo: "Anton", fonteTexto: "Inter", fundo: "#0D0D0D", superficie: "#1A1A1A", texto: "#FFFFFF", suave: "#B3B3B3", raio: "8px", tituloPeso: 400, tituloCaixa: "uppercase", tituloEspaco: "0.005em", escuro: true }
      }
    }
  ]
};
