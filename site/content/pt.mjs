export const pages = {
  home: (h) => ({
    title: 'Rubro, componentes de interface para Blood Native e blood-web',
    description: `${h.count} componentes de interface para Blood Native e blood-web. O comando rubro copia o código-fonte deles para o seu app.`,
    h1: 'Componentes de interface para Blood',
    lead: `${h.count} componentes para apps nativos com ${h.native} e para a web com ${h.web}. O comando <code>rubro</code> copia o código-fonte para o seu app, e você pode editá-lo.`,
    pick: 'Selecione um componente',
    read: 'Documentação de',
    first: 'Instalação',
    file: {
      title: 'Código-fonte no seu projeto',
      text: `<p><code>rubro add card</code> grava o card e o tema dele em <code>src/ui/</code>. Em um app Blood Native são <code>card.blood</code> e <code>theme.blood</code>, e em um app blood-web são <code>card.blood</code>, <code>card.css</code> e <code>theme.css</code>. Você pode editar todos. O seu app não depende de um pacote do Rubro.</p>`,
      notes: {
        native: ['O nome do seu app. O comando altera só esta linha.', 'O raio dos cantos do card.', 'As cores, que vêm do <code>theme.blood</code>.'],
        web: ['O raio dos cantos do card.', 'As cores, que vêm do <code>theme.css</code>.'],
      },
    },
    keep: {
      title: 'Atualização',
      text: `<p><code>rubro diff</code> compara os seus arquivos com a versão do Rubro em uso. O comando não sobrescreve arquivos que você editou, a menos que você use <code>--force</code>.</p>`,
      caption: 'Saída do comando depois de trocar a cor principal do modo claro por azul.',
    },
    list: { title: 'Componentes', more: 'Mais', all: 'Mais componentes' },
    tried: {
      title: 'Plataformas',
      rows: h.platforms,
      text: `<p>O Rubro, o Blood Native, o blood-web e o Blood estão em fase alfa, e as APIs deles podem mudar. Veja a ${h.link('introduction/#situacao-do-projeto', 'situação do projeto')} e os ${h.link('installation/', 'requisitos')}.</p>`,
    },
  }),

  introduction: (h) => ({
    title: 'Introdução',
    description: 'O que é o Rubro, como ele funciona, em que plataformas foi testado e qual é a licença.',
    lead: `O Rubro é um conjunto de componentes de interface para apps escritos em Blood: ${h.counts.native} para o ${h.native}, de iOS e Android, e ${h.counts.web} para o ${h.web}, do navegador.`,
    html: `
<h2>Como funciona</h2>
<p>O comando <code>rubro</code> copia o código-fonte de um componente para o seu app:</p>
${h.cmd('npx rubro add card')}
<p>Os arquivos passam a fazer parte do projeto. Não há nada para importar do Rubro, e você pode alterar qualquer linha. Todos os componentes tiram a aparência de um só arquivo, com uma versão clara e uma escura: <code>theme.blood</code> em um app Blood Native e <code>theme.css</code> em um app blood-web. ${h.link('theming/', 'Um tema')} muda todos de uma vez.</p>

<h2>Dois kits</h2>
<p>Existe um só pacote e um só comando, <code>rubro</code>. Ele olha o seu app e copia a versão para Blood Native ou a versão para blood-web. Os nomes, os parâmetros e a aparência são os mesmos sempre que os dois permitem. A documentação mostra uma versão por vez, e você troca no seletor do topo da página.</p>
<p>Cada versão usa o que a plataforma já faz bem. Na web, o <code>select</code> é a lista do navegador e o <code>dialog</code> é o elemento <code>dialog</code> dele.</p>

<h2>Situação do projeto</h2>
<p>O Rubro está em fase alfa inicial. O Blood está em pré-alfa, o Blood Native em alfa inicial, e o blood-web é experimental: os próprios autores pedem para não depender dele. Mudanças em qualquer um deles podem exigir mudanças nos componentes. Até o Rubro 1.0, nomes de funções e parâmetros podem mudar entre versões menores. O ${h.link('changelog/', 'histórico de versões')} lista as mudanças.</p>
<p>Atualizar o Rubro não altera os arquivos do seu app. Uma versão nova do Blood, do Blood Native ou do blood-web pode fazer um componente já copiado deixar de compilar.</p>

<h2>Plataformas</h2>
${h.table(h.platforms, ['Plataforma', 'Blood Native', 'blood-web'])}
<p>Todos os componentes para Blood Native foram testados nos modos claro e escuro e com o texto do sistema em 200%. Os de blood-web também foram testados só com o teclado, em uma página da direita para a esquerda e com cores forçadas. No Android, os dois kits foram testados com o TalkBack. No iOS, o VoiceOver ainda não foi testado.</p>

<h2>Perguntas frequentes</h2>
<h3>Posso usar o Rubro em um app React Native?</h3>
<p>Não. Os componentes são escritos em Blood e precisam de um app feito com Blood Native ou blood-web.</p>
<h3>Funciona no Windows?</h3>
<p>O comando <code>rubro</code> funciona. As ferramentas do Blood Native 0.2.2, não: use o WSL para compilar um app nativo. Um app blood-web compila no Windows.</p>
<h3>O Rubro adiciona uma dependência ao meu app?</h3>
<p>Não. O seu app contém apenas os arquivos que você copiou.</p>
<h3>Como recebo atualizações?</h3>
<p>Os arquivos do seu app não são atualizados automaticamente. Rode <code>npx rubro@latest diff</code> para ver o que mudou. O passo a passo está em ${h.link('installation/#atualizacao', 'Atualização')}.</p>
<h3>Preciso dar crédito?</h3>
<p>Não. Os componentes têm licença MIT-0 e podem ser usados sem atribuição. O comando e o site têm licença MIT.</p>
<h3>O que significa o nome?</h3>
<p><em>Rubro</em> é um tom de vermelho escuro.</p>`,
  }),

  installation: (h) => ({
    title: 'Instalação',
    description: 'Requisitos do Rubro e como adicionar e atualizar componentes em um app Blood Native ou blood-web.',
    lead: 'Adicione os componentes do Rubro a um app novo ou existente. O seletor do topo da página troca o framework.',
    html: `
<h2>Requisitos</h2>
${h.only('native', `<ul>
<li>Blood Native 0.2.2 ou superior</li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.23</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 ou superior</li>
<li>${h.a('https://git-scm.com', 'Git')}, só para o <code>rubro diff</code></li>
</ul>
${h.note('Windows', `<p>As ferramentas do Blood Native 0.2.2 não rodam no Windows. Use o ${h.a('https://learn.microsoft.com/windows/wsl/install', 'WSL')} até a próxima versão, que vai trazer o suporte.</p>`)}
<p>A branch <code>main</code> do Blood Native usa o Blood 0.0.28. O Rubro também é testado com ela.</p>`)}
${h.only('web', `<ul>
<li>${h.web} v4. O Rubro é testado com o commit <code>${h.rev.slice(0, 7)}</code></li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.28</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 ou superior, só para rodar o <code>rubro</code></li>
<li>${h.a('https://git-scm.com', 'Git')}, só para o <code>rubro diff</code></li>
</ul>
${h.note('O blood-web é experimental', '<p>Os autores dizem que ele pode mudar por completo ou ser removido sem aviso. Deixe o commit fixo no seu <code>package.blood</code> e troque-o só quando quiser.</p>')}`)}

<h2>App novo</h2>
${h.only('native', `<p>Verifique o seu computador e crie um app com o Blood Native:</p>
${h.cmd('npx blood-native doctor\nnpx blood-native new my-app\ncd my-app')}
<p>O <code>doctor</code> lista as ferramentas que faltam, como uma versão do clang que compile para WebAssembly.</p>
<p>Adicione componentes e inicie o app:</p>
${h.cmd('npx rubro add card chip\nnpx expo start')}
<p>Leia o QR code com o Expo Go ou rode <code>npm run web</code> para abrir o app no navegador.</p>`)}
${h.only('web', `<p>O blood-web não tem um comando que cria um app. Comece por um dos ${h.a('https://github.com/anomalyco/blood-web/tree/v4/examples', 'exemplos')} dele ou coloque-o nas <code>deps</code> do seu <code>package.blood</code>. O nome precisa ser <code>web</code>, porque é assim que o <code>rubro</code> reconhece o app:</p>
${h.code(h.manifest, 'package.blood', true)}`)}

<h2>App existente</h2>
${h.only('native', `<p>Verifique a versão do Blood Native e atualize se ela for anterior à 0.2.2:</p>
${h.cmd('npm ls blood-native\nnpm install blood-native@latest')}
<p>Depois, rode este comando na pasta que contém o <code>package.json</code>:</p>
${h.cmd('npx rubro add card')}
<p>O Rubro não funciona em apps Expo escritos em React, porque um app Blood Native não executa React.</p>`)}
${h.only('web', `<p>Rode este comando na pasta que contém o <code>package.blood</code>:</p>
${h.cmd('npx rubro add card')}
<p>Um componente é um arquivo <code>.blood</code> e um <code>.css</code>. Alguns têm também um <code>.js</code>, para o que nem o Blood nem o CSS conseguem fazer em um navegador.</p>
<h3>Estilos e scripts</h3>
<p>Carregue os estilos na página que contém o seu app. A ordem deles não importa. Carregue os scripts como módulos. O <code>rubro add</code> lista os que você precisa:</p>
${h.code('<link rel="stylesheet" href="/ui/theme.css">\n<link rel="stylesheet" href="/ui/icon.css">\n<link rel="stylesheet" href="/ui/menu.css">\n<script type="module" src="/ui/arrows.js"></script>', 'index.html', true)}
<p>Se você gera as páginas com o <code>web_build</code>, <code>site.add_css_bundle</code> junta os estilos em um só arquivo. Este site faz isso.</p>`)}

<h2>Adicionar componentes</h2>
<p><code>rubro add</code> recebe um ou mais nomes e copia também os arquivos de que eles precisam:</p>
${h.only('native', h.run('rubro add card chip', h.cli.native.add))}
${h.only('web', h.run('rubro add card chip', h.cli.web.add))}
<p>Os arquivos são gravados em <code>ui/</code>, na pasta do código do seu app. Ela é <code>src/</code>, a menos que o <code>package.json</code> ou o <code>package.blood</code> diga outra. Arquivos que já estão atualizados são ignorados:</p>
${h.only('native', h.run('rubro add card', h.cli.native.again))}
${h.only('web', h.run('rubro add card', h.cli.web.again))}

<h3>Sobrescrever arquivos</h3>
<p>Se você editou um arquivo, o comando para sem copiar nada:</p>
${h.run('rubro add card', h.cli.native.blocked)}
<p>Use <code>--force</code> para substituir os componentes que você indicar. Os arquivos de que eles precisam, como o tema, são mantidos se você os editou:</p>
${h.only('native', h.run('rubro add card --force', h.cli.native.force))}
${h.only('web', h.run('rubro add card --force', h.cli.web.force))}

<h2>Outras formas de instalar</h2>
<p>O <code>rubro</code> é a melhor forma: ele descobre qual kit o seu app usa, atualiza os arquivos que você não editou e mostra as novidades. Estas formas entregam os mesmos arquivos, sem isso.</p>
<h3>shadcn, pelo GitHub</h3>
${h.only('native', h.cmd('npx shadcn@latest add caionunespn/rubro/card'))}
${h.only('web', `${h.cmd('npx shadcn@latest add caionunespn/rubro/card-web')}
<p>Os nomes dos componentes do blood-web terminam em <code>-web</code>.</p>`)}
<h3>shadcn, como @rubro</h3>
<p>Diga ao shadcn uma vez onde o Rubro está. Isto adiciona uma linha ao seu <code>package.json</code>:</p>
${h.cmd('npx shadcn@latest registry add "@rubro=https://rubro-ui.pages.dev/r/{name}.json"')}
${h.only('native', h.cmd('npx shadcn@latest add @rubro/card'))}
${h.only('web', `${h.cmd('npx shadcn@latest add @rubro/card-web')}
<p>Sem um <code>package.json</code>, use o endereço completo:</p>
${h.cmd('npx shadcn@latest add https://rubro-ui.pages.dev/r/card-web.json')}`)}
<h3>À mão</h3>
<p>Copie os arquivos do fim da página de cada componente e os que ela diz que também são copiados.</p>
<h3>Depois de instalar sem o rubro</h3>
<ul>
<li>Os arquivos começam com <code>namespace app.rubro</code>. Se o nome no seu <code>package.blood</code> não for <code>app</code>, troque essa linha em cada arquivo <code>.blood</code>, por exemplo para <code>namespace shop.rubro</code>.</li>
<li>O shadcn grava em <code>src/ui/</code> no Blood Native e em <code>ui/</code> no blood-web. Se o seu código fica em outra pasta, mova os arquivos.</li>
</ul>

<h2>Atualização</h2>
<p>Compare os seus arquivos com a versão mais recente do Rubro:</p>
${h.cmd('npx rubro@latest diff')}
<p>As linhas com <code>-</code> estão no seu arquivo. As linhas com <code>+</code> estão no Rubro. Copie manualmente as mudanças que quiser.</p>
<p><code>npx rubro@latest add card</code> atualiza um componente que você não editou. Ele reconhece os arquivos de todas as versões anteriores do Rubro, por isso as suas mudanças nunca são substituídas sem <code>--force</code>.</p>
<p>Sem nomes, <code>rubro diff</code> compara todos os componentes do seu app:</p>
${h.only('native', h.run('rubro diff', h.cli.native.diff, 'diff'))}
${h.only('web', h.run('rubro diff', h.cli.web.diff, 'diff'))}

<h2>Comandos</h2>
${h.table([
    ['<code>rubro add &lt;nome...&gt;</code>', 'Copia componentes e os arquivos de que eles precisam e atualiza os que você não editou.'],
    ['<code>rubro add &lt;nome...&gt; --force</code>', 'Substitui também os componentes indicados que você editou.'],
    ['<code>rubro diff [nome...]</code>', 'Mostra as diferenças entre os seus arquivos e esta versão do Rubro.'],
    ['<code>rubro theme [nome]</code>', 'Muda a aparência de todos os componentes. Sem um nome, parte do tema do seu app.'],
    ['<code>rubro list</code>', 'Lista todos os componentes.'],
  ], ['Comando', 'Descrição'])}
<p>Todos os comandos aceitam <code>--project &lt;pasta&gt;</code>, útil em um repositório com vários apps:</p>
${h.cmd('npx rubro add card --project apps/shop')}

<h2>Solução de problemas</h2>
<dl>
<dt><samp lang="en">No package.json here, and no package.blood with blood-web in its deps as "web".</samp></dt>
<dd>Rode o comando na pasta do seu app ou use <code>--project</code>. Em um app blood-web, confira se a dependência se chama <code>web</code>.</dd>
<dt><samp lang="en">No src/package.blood here.</samp></dt>
<dd>O app não foi criado com Blood Native, ou o código está em outra pasta. Defina a pasta no <code>package.json</code>: <code>"blood-native": { "app": "blood" }</code>.</dd>
<dt><samp lang="en">Nothing was copied, because your version is different</samp></dt>
<dd>Você editou o arquivo. Rode <code>rubro diff</code> para ver as mudanças e depois mantenha a sua versão ou use <code>--force</code>.</dd>
<dt><samp lang="en">\`rubro diff\` needs Git, and it was not found.</samp></dt>
<dd>Instale o Git e abra um terminal novo. Os outros comandos não precisam dele.</dd>
<dt>Um componente não compila</dt>
<dd>Compare as versões do Blood e do Blood Native ou do blood-web com os requisitos. Se estiverem certas, ${h.repo('/issues', 'abra uma issue')} com os números.</dd>
<dt>Um componente do blood-web aparece sem estilo ou não responde ao teclado</dt>
<dd>A página não carrega os arquivos <code>.css</code> ou <code>.js</code> dele. A página do componente nesta documentação lista quais são.</dd>
</dl>`,
  }),

  usage: (h) => ({
    title: 'Uso',
    description: 'Como chamar os componentes do Rubro, tratar as mensagens, editar os arquivos e testar uma tela.',
    lead: 'Os componentes são funções que você chama no <code>draw</code>. Eles enviam mensagens para a sua função <code>on</code>.',
    html: `
<h2>Arquivos</h2>
<p><code>npx rubro add chip</code> adiciona estes arquivos ao seu app:</p>
${h.only('native', h.tree(['chip.blood', 'theme.blood']))}
${h.only('web', h.tree(['chip.blood', 'chip.css', 'theme.css']))}
<p>Faça commit deles junto com o resto do código.</p>

<h2>Namespace</h2>
<p>Os arquivos copiados usam o namespace <code>app.rubro</code>, em que <code>app</code> é o nome definido em <code>package.blood</code>. Chame as funções como <code>rubro.chip</code>. Elas não entram em conflito com funções de mesmo nome no seu app.</p>

<h2>Desenhar um componente</h2>
<p>Os argumentos seguem a mesma ordem: a view, uma chave única, o conteúdo e, por fim, uma mensagem ou um bloco que desenha os filhos.</p>
${h.only('native', h.code(h.part('native', 'chip', 'pub fn draw')))}
${h.only('web', h.code(h.part('web', 'chip', 'pub fn draw')))}

<h2>Tratar mensagens</h2>
<p>Os componentes não guardam estado. Passe o valor atual do seu estado e atualize-o quando a mensagem chegar:</p>
${h.only('native', h.code(h.part('native', 'chip', 'pub fn on')))}
${h.only('web', h.code(h.part('web', 'chip', 'pub fn on')))}
<p>A página do ${h.link('components/chip/', 'Chip')} tem o exemplo completo.</p>

<h2>Editar um componente</h2>
<p>Abra o arquivo em <code>src/ui/</code> e faça a alteração. Para manter também o original, copie a função e dê outro nome à cópia.</p>

<h2>Testes</h2>
${h.only('native', `<p>O Blood Native testa uma tela sem precisar de um aparelho. As views são localizadas pelas chaves: o chip <code>soul</code>, na fileira <code>genres</code> de <code>page</code>, é <code>page/genres/soul</code>.</p>
${h.code(h.example('native', 'chip_tests'), 'src/main_tests.blood')}
${h.cmd('npx blood-native test')}`)}
${h.only('web', `<p>O blood-web desenha uma página em HTML sem precisar de um navegador, e um teste pode procurar o que ela precisa ter:</p>
${h.code(h.example('web', 'chip_tests'), 'src/main_tests.blood')}
${h.cmd('blood test')}`)}
<p>Os testes dos componentes ficam no repositório do Rubro e não são copiados para o seu app.</p>`,
  }),

  theming: (h) => ({
    title: 'Temas',
    description: 'Temas para os componentes do Rubro: escolha a cor, os cantos, as letras e o contorno, e copie o comando que grava tudo no seu app.',
    lead: 'Escolha um, mude o que quiser e rode o comando. Ele escreve um arquivo só, e o arquivo é seu.',
    tool: {
      presets: 'Temas prontos',
      about: { rubro: ['Rubro', 'Vermelho, o padrão'], breu: ['Breu', 'Preto, reto'], caju: ['Caju', 'Laranja, redondo'], mata: ['Mata', 'Verde, com serifa'], anil: ['Anil', 'Azul, discreto'], acai: ['Açaí', 'Roxo, macio'] },
      names: { color: 'Cor', grays: 'Cinzas', corners: 'Cantos', titles: 'Títulos', text: 'Texto', outline: 'Contorno' },
      colors: ['Vermelho', 'Laranja', 'Ocre', 'Verde', 'Azul-petróleo', 'Azul', 'Índigo', 'Roxo', 'Rosa', 'Preto'],
      other: 'Outra cor',
      hex: 'Cor em hexadecimal',
      grays: { neutral: 'Neutros', tinted: 'Com a cor', warm: 'Quentes', cool: 'Frios', paper: 'Papel' },
      letters: { system: 'Sistema', serif: 'Serifa', rounded: 'Redonda', mono: 'Mono' },
      outlines: { none: 'Sem', thin: 'Fino', thick: 'Forte' },
      square: 'retos',
      view: 'Prévia',
      caption: 'Componentes do Rubro, rodando com o blood-web e com textos em inglês. Os do Blood Native têm a mesma aparência.',
      link: 'Copiar o link deste tema',
      back: 'Voltar ao {name}',
      file: 'Ver o arquivo',
      moved: { light: 'Para dar leitura, o modo claro usa {light}.', dark: 'Para dar leitura, o modo escuro usa {dark}.', both: 'Para dar leitura, o modo claro usa {light} e o escuro usa {dark}.' },
      rounded: 'Só os aparelhos da Apple têm letras redondas. Os outros mostram as do sistema.',
    },
    html: `
<h2>O comando</h2>
<p>Todos os componentes tiram a aparência de um só arquivo do seu app: <code>src/ui/theme.blood</code> no Blood Native e <code>src/ui/theme.css</code> no blood-web. O <code>rubro theme</code> escreve esse arquivo e nenhum outro.</p>
${h.cmd('npx rubro theme caju --corners 1')}
<p>Sem o nome de um tema, ele parte do que o seu app já tem. Este muda só o contorno:</p>
${h.cmd('npx rubro theme --outline thick')}
${h.table([
    ['<code>--color</code>', 'A cor principal, com seis dígitos, como <code>0A66C2</code>.'],
    ['<code>--grays</code>', 'Os fundos e os textos: <code>neutral</code> (neutros), <code>tinted</code> (com um pouco da cor principal), <code>warm</code> (quentes), <code>cool</code> (frios) ou <code>paper</code> (branco e preto).'],
    ['<code>--corners</code>', 'De 0 a 2. 0 é reto, 1 é a aparência do Rubro, e 2 é duas vezes mais redondo.'],
    ['<code>--titles</code>', 'As letras dos títulos: <code>system</code> (do sistema), <code>serif</code> (com serifa), <code>rounded</code> (redondas), <code>mono</code>, ou o nome de uma fonte.'],
    ['<code>--text</code>', 'As letras de todo o resto, com as mesmas opções.'],
    ['<code>--outline</code>', 'A linha em volta de cards e janelas: <code>none</code> (sem), <code>thin</code> (fina) ou <code>thick</code> (forte).'],
  ], ['Opção', 'O que ela muda'])}
<p><code>npx rubro theme</code> sozinho lista os temas prontos e mostra o comando do tema que o seu app tem.</p>

<h2>Cores que dão leitura</h2>
<p>Você escolhe uma cor, e o comando calcula as outras para os modos claro e escuro. O texto tem contraste de no mínimo 4,5:1. Botões, bordas de campos e cores de gráficos têm no mínimo 3:1 sobre a página e sobre um card. Uma cor clara ou escura demais para isso muda só o necessário, e o comando avisa.</p>
<p>As cores de um gráfico vêm depois da principal, em uma ordem em que as vizinhas são fáceis de distinguir, também para quem não enxerga bem o vermelho ou o verde.</p>

<h2>A sua fonte</h2>
<p>Passe o nome de uma fonte que o seu app tenha:</p>
${h.cmd('npx rubro theme mata --titles "Playfair Display"')}
${h.only('native', `<p>Antes, coloque a fonte no app. Em um app Expo, o plugin ${h.a('https://docs.expo.dev/versions/latest/sdk/font/', '<code>expo-font</code>')} faz isso.</p>`)}
${h.only('web', '<p>Antes, carregue a fonte na sua página, com <code>@font-face</code> ou com um link. Enquanto ela não carrega, a página mostra a fonte do sistema.</p>')}

<h2>Mudar o arquivo</h2>
<p>Você também pode editar o arquivo. Este exemplo troca a cor principal do modo claro:</p>
${h.only('native', h.run('rubro diff theme', h.cli.native.theme, 'diff'))}
${h.only('web', h.run('rubro diff theme', h.cli.web.theme, 'diff'))}
<p>A partir daí, o <code>rubro theme</code> não mexe no que você mudou, a menos que você use <code>--force</code>. Mantenha um contraste de no mínimo 4,5:1 entre a cor principal e o texto sobre ela.</p>
${h.palette}
<p>Na web, os nomes começam com <code>--rubro-</code> e têm hífen, como em <code>--rubro-on-accent</code>. O arquivo também tem os cantos, a espessura do contorno, as letras e as cores dos gráficos. A página do ${h.link('components/theme/', 'Theme')} descreve cada valor.</p>

<h2>As suas views</h2>
<p>Use as cores e as letras do mesmo arquivo, e as suas views mudam junto com o tema:</p>
${h.only('native', h.code('let t = rubro.theme(v.env.dark)\nlet title = rubro.title_font(mut v)\nv.col("page", native.Style { flex: 1.0, background: t.page }) { v =>\n    v.text("title", "Records", native.Style { font: title, color: t.ink, font_size: 28.0 })\n}', undefined, true))}
${h.only('web', h.code('body {\n  background: var(--rubro-page);\n  color: var(--rubro-ink);\n}\nh1 { font-family: var(--rubro-title-font); }\n.cover { border-radius: calc(20px * var(--rubro-round)); }', 'src/app.css'))}

<h2>Modo escuro</h2>
<p>Os componentes seguem a configuração do sistema, sem nenhum ajuste.</p>
${h.only('web', '<p>Para deixar a pessoa escolher, coloque <code>data-theme="light"</code> ou <code>data-theme="dark"</code> no elemento <code>html</code>.</p>')}

<h2>Cores de status</h2>
<p><code>badge</code> e <code>banner</code> usam as cores de sucesso, alerta e erro do ${h.link('components/tone/', 'Tone')}, copiado junto com eles. Um tema não muda essas cores. Edite os valores ali.</p>

<h2>Perto do Material e do iOS</h2>
<p>Estes dois chegam perto de aparências que as pessoas conhecem do celular. Eles mudam as cores, os cantos e o contorno, e os componentes continuam com o mesmo tamanho e o mesmo jeito de funcionar.</p>
<p>Perto do Material:</p>
${h.theme('acai', { color: '6750A4', corners: 0.8 })}
<p>Perto do iOS:</p>
${h.theme('acai', { color: '0068DF', grays: 'cool', corners: 1.4 })}

<h2>Vindo do Rubro 0.1</h2>
<p>Antes da 0.2, o arquivo só tinha cores. Em um app dessa época, rode o comando sem o nome de um tema:</p>
${h.cmd('npx rubro theme')}
<p>Ele mantém as suas cores e acrescenta o resto. Depois lista os componentes de uma versão mais antiga, com o comando que atualiza todos. Se você mudou mais do que as cores, ele não escreve nada, e o <code>rubro diff theme</code> mostra o que há de novo.</p>`,
  }),

  components: (h) => ({
    title: 'Componentes',
    description: `Os ${h.count} componentes do Rubro e as cores deles, com demonstração, exemplos e referência da API.`,
    lead: `${h.counts.native} componentes para Blood Native e ${h.counts.web} para blood-web, e os dois arquivos com a aparência deles. Todos os estados dos nativos estão no ${h.a(h.catalog, 'catálogo')}.`,
  }),

  contributing: (h) => ({
    title: 'Como contribuir',
    description: 'Como configurar o repositório do Rubro, criar um componente e abrir um pull request.',
    lead: 'Correções, componentes e perguntas são bem-vindos, em português ou inglês. Abra uma issue antes de começar um componente novo.',
    html: `
<h2>Configuração</h2>
<p>Você precisa do Node 22.13 ou superior e do Git. Os componentes para Blood Native precisam do Blood 0.0.23, e os do blood-web e este site precisam do Blood 0.0.28.</p>
${h.cmd(`git clone ${h.repoUrl}\ncd rubro\nnpm ci --prefix gallery\nnpm --prefix gallery run doctor\nnpm run web`)}
<p>O <code>doctor</code> lista as ferramentas que faltam. O <code>npm run web</code> abre a galeria, um app que mostra todos os componentes, na porta 4800. Ela recarrega quando você salva um arquivo.</p>
<p>O <code>npm run gallery:web</code> abre a mesma galeria com os componentes para blood-web, na porta 4812.</p>
${h.note('Windows', '<p>Use o WSL ou siga os passos para Windows do <code>CONTRIBUTING.md</code>.</p>')}

<h2>Criar um componente</h2>
${h.cmd('npm run new countdown')}
<p>O comando cria <code>gallery/src/ui/countdown.blood</code> e o teste dele, e adiciona uma linha ao <code>gallery/registry.json</code>. Escreva o componente e inclua-o em <code>gallery/src/main.blood</code>.</p>
<p>A versão para blood-web fica em <code>web/ui/</code>, com os estilos em um arquivo <code>.css</code>, e a galeria dela é <code>web/main.blood</code>. As duas versões têm os mesmos nomes e parâmetros, a menos que a plataforma não permita, e o <code>npm test</code> compara as duas.</p>

<h2>Requisitos para componentes</h2>
<ul>
<li>É útil em muitos apps.</li>
<li>Ocupa um só arquivo e depende apenas do <code>theme</code> ou de componentes listados em <code>needs</code>.</li>
<li>As cores, os cantos, o contorno e as letras vêm do <code>theme</code>, e as cores de status, do <code>tone</code>. Funciona nos modos claro e escuro.</li>
<li>As áreas de toque têm no mínimo 48 pontos, ou 44 pixels na web, e o layout aceita texto grande.</li>
<li>O leitor de tela lê o nome, a função e o estado dele.</li>
<li>Cada função pública tem um comentário <code>///</code> e testes.</li>
<li>Não tem opções sem um uso conhecido.</li>
</ul>

<h2>Pull requests</h2>
<p>Rode os testes antes de abrir um pull request:</p>
${h.cmd('npm test\nnpm run test:components\nnpm run test:web\nnpm run test:compiles\nnpm run test:browser')}
<p>Eles testam o comando, os componentes dos dois kits, se cada componente compila sozinho em um app vazio e os componentes web no Chrome. No pull request, informe em quais plataformas você testou. Inclua uma captura de tela se a aparência mudou.</p>

<h2>Site</h2>
<p>As páginas são desenhadas por <code>site/app</code>, um programa em blood-web que usa o Rubro. Um script Node entrega a ele os textos, os exemplos e os parâmetros:</p>
${h.cmd('node site/build.mjs\nnode site/serve.mjs')}
<p>Os textos ficam em <code>site/content/</code>, em inglês e português. Os exemplos ficam em <code>site/examples/</code>. Rode <code>node --test site/site.test.mjs</code> para compilar os exemplos e verificar os links.</p>`,
  }),

  changelog: () => ({
    title: 'Histórico de versões',
    description: 'As versões do Rubro e o que mudou em cada uma.',
  }),

  platforms: [['Chrome no computador', 'Testado', 'Testado'], ['Emulador Android', 'Testado', 'Testado'], ['Celular Android', 'Testado', 'Testado'], ['iPhone', 'Não testado', 'Não testado'], ['Firefox e Safari', 'Não testado', 'Não testado']],

  missing: { title: 'Página não encontrada', lead: 'Esta página não existe.', home: 'Início', components: 'Componentes' },
}
