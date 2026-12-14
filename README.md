# Simulador de site · GMA Soluções Digitais

Projeto **independente** do site principal. A pessoa preenche um formulário em 7 etapas e vê, ao lado, uma prévia do site do negócio dela mudando em tempo real. No final, ela envia tudo para o WhatsApp do Gabriel, (11) 99382-8372, com um link que abre a prévia exatamente como foi montada.

Tudo roda no navegador: **sem login, sem banco de dados e sem backend**. É um site estático (HTML, CSS e JavaScript puro, sem etapa de build).

---

## Estrutura

```
simulador-site/
├── index.html          ← simulador (formulário + prévia)
├── preview.html        ← página carregada dentro do iframe da prévia
├── css/
│   ├── app.css         ← visual do simulador (identidade GMA: #121316 + amarelo)
│   ├── gma-projeto.css ← escolha, formulários e revisão (igual no seucardapio-gma)
│   └── modelos.css     ← visual dos modelos de site (cada nicho com o seu)
├── js/
│   ├── nichos.js       ← ★ CONFIGURAÇÃO: nichos, textos, dicas, cores, modelos
│   ├── precos.js       ← ★ PREÇOS: modelos e montagem pela GMA ("Gabriel faz")
│   ├── gma-projeto.js  ← ★ COMUM aos dois simuladores: endereços, combo, formulários, revisão
│   ├── site-dados.js   ← dados do site (link, prévia, preço); também usado pelo cardápio
│   ├── modelos.js      ← desenho (HTML) de cada layout de modelo
│   ├── icones.js       ← ícones SVG
│   └── app.js          ← lógica: etapas, salvar, link, envio pelo WhatsApp
├── vendor/lz-string.min.js   ← compacta os dados no link da prévia
├── img/gma-logo.svg
├── vercel.json         ← configuração da Vercel
├── _headers            ← cabeçalhos para o Cloudflare Pages
└── tests/teste.mjs     ← teste automático (Playwright), computador e celular
    tests/responsivo.mjs ← procura conteúdo cortado no celular (320, 375 e 414 px)
    tests/edicao.mjs     ← testa a edição direta dos textos na prévia
```

---

## Rodar no computador

Precisa só do Node.js instalado (ou de qualquer servidor estático).

```bash
npm run dev
```

Abra http://localhost:4173. Sem Node, dá para usar o Python:

```bash
python3 -m http.server 4173
```

> Abrir o `index.html` direto com dois cliques (file://) não funciona bem, porque a prévia fica num iframe. Use um dos comandos acima.

### Teste automático (opcional)

Com o servidor rodando, em outro terminal:

```bash
npm test
```

O teste preenche tudo no computador e num iPhone simulado, troca nicho e modelo, confere a mensagem do WhatsApp, abre o link da prévia, clica em "Editar" e verifica que não há rolagem horizontal. As capturas de tela ficam em `tests/capturas/`. Precisa do Playwright (`npm i -D playwright` e `npx playwright install chromium`).

`node tests/responsivo.mjs` abre o formulário, a prévia e os 18 nichos nos dois modelos em celulares de 320, 375 e 414 px e aponta qualquer elemento que passe da tela ou fique cortado dentro de um bloco.

---

## Publicar

### Opção A · Vercel (igual ao Gestor)

1. Crie um repositório novo no GitHub (ex.: `seusite-gma`) e envie esta pasta:
   ```bash
   git remote add origin https://github.com/maia0120/seusite-gma.git
   git push -u origin main
   ```
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Framework Preset: **Other**. Build Command: deixe vazio. Output Directory: deixe vazio (raiz).
4. **Deploy.** O link sai no formato `seusite-gma.vercel.app`.

Pela linha de comando também funciona: `npx vercel` (prévia) e `npx vercel --prod` (produção), dentro da pasta.

### Opção B · Cloudflare Pages

1. **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
2. Framework preset: **None**. Build command: vazio. Build output directory: `/`.
3. **Save and Deploy.** O link sai no formato `seusite-gma.pages.dev`.

### Depois de publicar

- (Opcional) Em `js/nichos.js`, preencha `urlPublica` com o endereço final, por exemplo `"https://seusite-gma.vercel.app/"`. Assim o link enviado no WhatsApp sempre usa esse endereço, mesmo que a pessoa abra o simulador por um domínio de teste.
- No site principal, os botões podem apontar para o simulador (essa parte será feita em outra tarefa).

---

## Links prontos para prospecção

Use parâmetros na URL para abrir o simulador já com algo selecionado:

| Parâmetro | Valores | Exemplo |
|---|---|---|
| `nicho` | `salao`, `estetica`, `saude`, `advocacia`, `moveis`, `oficina`, `academia` | `/?nicho=salao` |
| `modelo` | `institucional`, `direto` | `/?nicho=oficina&modelo=direto` |
| `cor` | cor em hexadecimal, sem `#` | `/?nicho=estetica&cor=C08497` |

Exemplos:

- Salão: `https://seusite-gma.vercel.app/?nicho=salao`
- Clínica de estética: `https://seusite-gma.vercel.app/?nicho=estetica`
- Saúde: `https://seusite-gma.vercel.app/?nicho=saude`
- Advocacia e contabilidade: `https://seusite-gma.vercel.app/?nicho=advocacia`
- Móveis e reformas: `https://seusite-gma.vercel.app/?nicho=moveis`
- Oficina: `https://seusite-gma.vercel.app/?nicho=oficina&modelo=direto`
- Academia: `https://seusite-gma.vercel.app/?nicho=academia`

---

## Como funciona

- **Prévia em tempo real:** cada tecla atualiza o estado e a prévia é redesenhada no máximo uma vez por quadro (requestAnimationFrame), então não trava ao digitar. Campos de texto vazios mostram o exemplo do nicho, para a prévia nunca ficar vazia.
- **Fotos:** em todo lugar onde iria uma foto aparece um bloco vazio com o ícone de imagem e a frase "Suas fotos serão enviadas pelo WhatsApp."
- **Salvar:** o progresso fica no `localStorage` do aparelho (chave `gma-simulador-v1`). Ao voltar, aparece "Continuar de onde parei".
- **Link da prévia:** os dados preenchidos são compactados com lz-string no próprio link (`/#d=...`). O que vem depois do `#` não é enviado a nenhum servidor. Ao abrir o link aparece "Prévia enviada por [nome] – [negócio]" e o botão **Editar**, que volta para o formulário com tudo preenchido.
- **Modelo Institucional:** site completo, nesta ordem: cabeçalho fixo (transparente no topo, sólido ao rolar, menu lateral no celular), topo com 2 botões e faixa de confiança, sobre com diferenciais, serviços em cartões, como funciona, números, depoimentos de exemplo, galeria em mosaico, perguntas frequentes (abre/fecha), chamada final, contato com área para o mapa, rodapé completo e botão flutuante de WhatsApp. Os blocos aparecem suavemente ao rolar (desligado para quem ativa "reduzir movimento" no aparelho).
- **Fotos ilustrativas:** cada nicho tem as suas fotos em `assets/fotos/ID/` (topo, sobre, 3 serviços e 6 da galeria), definidas em `fotos` no `js/nichos.js`. Para trocar uma foto, substitua o arquivo `.webp` (mesmo nome) ou mude o caminho. Todas mostram o selo "Foto ilustrativa", e as que ficam fora do topo carregam só quando aparecem na tela (lazy loading). Se um arquivo faltar, aparece o bloco vazio. A origem de cada foto está em `CREDITOS.md`.
- **Segmentos:** a tela de segmentos tem busca ("Digite o seu ramo") e agrupa os nichos pelas `categorias` do `js/nichos.js`. A opção "Meu segmento não está aqui" (nicho `outro`) pede "Qual é o seu ramo?", e a resposta aparece na prévia, no link e na mensagem. Também funciona por link: `?nicho=outro&ramo=Floricultura`.
- **Preços:** ficam em `js/precos.js`: o preço de cada modelo (Institucional 300, Direto 200) e `montagemGMA`, o valor somado, por modelo (Direto + 100, Institucional + 150), quando a pessoa escolhe "Quero que o Gabriel faça do zero". O preço do modelo aparece no selo "A partir de R$ ..." da etapa Modelo, no aviso da etapa Finalizar (texto em `avisoValor`, com `{modelo}` e `{preco}` trocados automaticamente) e na mensagem do WhatsApp.
- **Avisos:** os textos dos avisos ficam no `js/nichos.js`: `avisoValor` (preço base por modelo), `avisoEdicao` (o que muda ou não o preço, nas etapas Modelo e Finalizar), `avisoEdicaoResumo` (versão curta na mensagem do WhatsApp) e `avisoFotos` (rodapé da prévia).
- **Envio:** o botão "Enviar para o Gabriel" abre `wa.me/5511993828372` com a mensagem no mesmo formato do briefing do site principal, mais o link da prévia. O número fica em `js/nichos.js` (`whatsapp`).

---

## Adicionar um nicho novo

Abra `js/nichos.js`, copie um bloco inteiro de dentro de `nichos: [ ... ]` e troque:

- `id`: curto, sem espaços nem acentos. É o que vai na URL (`?nicho=id`).
- `nome`, `curto`, `descricao`, `icone` (veja os nomes em `js/icones.js`).
- `cores`: 6 cores sugeridas. A primeira é a padrão.
- `acaoPadrao`: `whatsapp`, `agendar`, `orcamento`, `avaliar`, `trabalhos` ou `endereco`.
- `exemplo`: textos que aparecem na prévia (negócio, título, subtítulo, sobre, 3 serviços, horário, 3 destaques, ícones dos serviços e o rótulo do topo).
- `dicas`: a dica que aparece embaixo de cada campo.
- `categoria` (id de `categorias`) e `busca` (palavras que a busca encontra, sem acentos).
- `secoes`: títulos e subtítulos das seções (`sobre`, `servicos`, `processo`, `depoimentos`, `galeria`, `faq`, `contato`, cada um com `eyebrow`, `titulo`, `texto` e, em serviços, `curto`). O que não for informado vem de `secoesPadrao`.
- `fotos`: caminhos das fotos ilustrativas (`hero`, `sobre`, `servicos` e `galeria`).
- `paginaInstitucional`: textos extras do modelo Institucional: `indicadores` (3, faixa de confiança), `diferenciais` (4), `passos` (4, "Como funciona"), `numeros` (4), `depoimentos` (3, aparecem marcados como "Depoimento de exemplo"), `perguntas` (4), `chamada` (título e texto da chamada final) e `registro` (CNPJ, OAB, CRO etc. no rodapé).
- `visual`: um bloco por modelo, com fontes, cores de fundo, cantos (`raio` e `raioBotao`), peso e caixa do título e `escuro: true/false`. Fontes novas precisam estar na lista `fontes` (nome → parâmetro do Google Fonts).

Pronto: o nicho aparece no formulário, nos links por parâmetro e na mensagem do WhatsApp. Se quiser detalhes visuais exclusivos, adicione regras em `css/modelos.css` com a classe `.n-ID` (veja os exemplos no final do arquivo).

## Adicionar um modelo novo (ex.: o 3º modelo)

1. Em `js/nichos.js`, cadastre o modelo em `modelos` (nome, resumo, "como é", "indicado para", "o que prioriza") e diga qual `layout` ele usa.
   - Pode reaproveitar um layout existente (`"institucional"` ou `"direto"`) só com outro visual, ou
   - criar um layout novo: adicione `LAYOUTS.meulayout = function (d) { ... }` em `js/modelos.js` e os estilos com o prefixo `.m-meulayout` em `css/modelos.css`.
2. Em cada nicho que deve oferecer o modelo, adicione a chave dele dentro de `visual` (ex.: `visual.premium = { ... }`). Nichos sem essa chave continuam mostrando só os modelos que têm.
3. Opcional: textos de explicação específicos para um nicho podem ser colocados no próprio bloco do visual (`comoE`, `paraQuem`, `prioriza`).

A etapa "Modelo" e o seletor de modelos são montados automaticamente a partir dessa configuração.

## Edição direta dos textos

Na prévia há o botão **Editar textos** (e, na etapa Textos, **Editar textos no site**). Com ele ligado, qualquer texto do site pode ser alterado tocando nele: títulos de seções, diferenciais, etapas, números, depoimentos, perguntas, botões, menu e rodapé. As fotos continuam ilustrativas.

- Cada texto dos modelos tem um caminho em `data-ed` (ex.: `pagina.perguntas.2.resposta`, `secoes.faq.titulo`, `fixos.direitos`). Os textos fixos (menu, botões, rótulos, rodapé) têm o padrão em `FIXOS`, no `js/modelos.js`.
- Nome, título, subtítulo, sobre, serviços e contatos editados no site atualizam os campos do formulário.
- Os demais ficam em `textos` no rascunho, vão no link da prévia e aparecem listados na mensagem do WhatsApp. Trocar de segmento volta esses textos ao exemplo do novo segmento.

---

## "Eu monto" ou "Quero que o Gabriel faça do zero"

A tela inicial pergunta como a pessoa quer o site:

- **Eu monto do meu jeito:** o simulador de sempre, com o preço do modelo.
- **Quero que o Gabriel faça do zero:** sem simulador. Abre um formulário curto (nome do negócio, ramo, cidade, WhatsApp, Instagram, principais serviços, estilo, cores, logo e fotos, site de referência e observações) e o preço fica **modelo + montagem pela GMA** (`montagemGMA` em `js/precos.js`; se a pessoa deixar o Gabriel escolher o estilo, vale o modelo mais barato). A tela mostra a diferença de preço e o texto do que está incluso (revisão inclusa; coisas novas são orçadas antes).

Os dois caminhos terminam numa **revisão** (serviço, caminho, preço, total e o lembrete "Revisão inclusa...") e numa mensagem para o WhatsApp do Gabriel que termina com "Mande suas fotos e sua logo aqui na conversa". O formulário fica salvo no aparelho (`gma-simulador-v1-form`).

**Link direto para o formulário "Gabriel faz":** `?caminho=gabriel` abre o formulário em vez da tela inicial (o parâmetro sai do endereço depois). É o que o site da GMA (bloco "Dois jeitos de começar") usa.

## Combo site + cardápio

Entrada: **`https://seusite-gma.vercel.app/?combo=cardapio`** (a barra amarela mostra "Etapa 1 de 2: seu site").

- **Site "Eu monto":** a etapa Contato passa a pedir o WhatsApp (obrigatório, é ele que recebe os pedidos) e os **horários por dia** (os mesmos do cardápio). A prévia já mostra a seção "Cardápio" reservada e o item "Cardápio" no menu. O botão final vira **"Continuar para o cardápio"** e abre o simulador de cardápio com `?site=<link da prévia do site>`.
- **Site "Gabriel faz":** o formulário pede também endereço, horários e logo/fotos (dados que servem para os dois) e pergunta como a pessoa quer o cardápio:
  - "Eu monto no simulador de cardápio" → **"Continuar para o cardápio"** abre `?site=<link com as respostas>`;
  - "Quero que o Gabriel faça também" → abre o **formulário único** no simulador de cardápio (`?combo=gabriel`), já com o que ela digitou.
- O rascunho do combo é separado do rascunho normal (`gma-simulador-v1-combo`), então um não apaga o outro.
- A revisão, o desconto do combo e o envio (uma mensagem só, com o link do projeto completo) acontecem no simulador de cardápio.

**Seção "Cardápio" nos modelos (`js/modelos.js`):** com `d.cardapio` preenchido, os dois modelos ganham a seção `#cardapio` logo depois dos serviços, o item "Cardápio" no menu e o botão principal do topo vira **"Fazer pedido"** (leva à seção). `{ reservado: true }` mostra só o espaço; `{ montar: true }` deixa `#cardapio-app` pronto para o componente do cardápio, que é preservado quando o site é redesenhado. Com `d.publicado` (site exportado), os botões de contato levam ao WhatsApp e ao Instagram de verdade.

**Arquivos lidos pelo simulador de cardápio:** `js/nichos.js`, `js/precos.js`, `js/site-dados.js`, `css/modelos.css`, `js/icones.js` e `js/modelos.js` são carregados pelo seucardapio-gma direto deste endereço. Por isso o `vercel.json` e o `_headers` liberam essas pastas para outros sites (CORS). Ao mudar esses arquivos, o combo já usa a versão nova.

**`js/gma-projeto.js` e `css/gma-projeto.css` são iguais nos dois projetos.** Eles guardam os endereços (`CONFIG.enderecos`; no computador, `localhost:4173` e `localhost:4174`), o número do WhatsApp, os textos dos caminhos, os formulários, a revisão e a mensagem. Ao mudar um deles, copie para o outro projeto (o teste do combo confere).

**Testar o combo:** com os dois simuladores rodando (`npm run dev` aqui, na porta 4173, e no seucardapio-gma, na 4174), rode `npm run test:combo` no seucardapio-gma. Ele percorre todos os caminhos (só site, só cardápio, combo com os 4 caminhos) no computador e no celular, abre o link enviado e testa o site exportado.
