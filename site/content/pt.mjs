export const pages = {
  home: (h) => ({
    title: 'Rubro, componentes de interface para Blood Native',
    description: `${h.count} componentes de interface para Blood Native. O comando rubro copia o código-fonte deles para o seu app.`,
    h1: 'Componentes de interface para Blood Native',
    lead: `${h.count} componentes para apps nativos de iOS e Android escritos em Blood com o ${h.native}. O comando <code>rubro</code> copia o código-fonte para o seu app, e você pode editá-lo.`,
    pick: 'Selecione um componente',
    read: 'Documentação de',
    first: 'Instalação',
    file: {
      title: 'Código-fonte no seu projeto',
      text: `<p><code>rubro add card</code> grava <code>card.blood</code> e <code>theme.blood</code> em <code>src/ui/</code>. Você pode editar os dois arquivos. O seu app não depende de um pacote do Rubro.</p>`,
      notes: ['O nome do seu app. O comando altera só esta linha.', 'O raio dos cantos do card.', 'As cores, que vêm do <code>theme.blood</code>.'],
    },
    keep: {
      title: 'Atualização',
      text: `<p><code>rubro diff</code> compara os seus arquivos com a versão do Rubro em uso. O comando não sobrescreve arquivos que você editou, a menos que você use <code>--force</code>.</p>`,
      caption: 'Saída do comando depois de trocar o accent do modo claro por azul.',
    },
    list: { title: 'Componentes' },
    tried: {
      title: 'Plataformas',
      rows: h.platforms,
      text: `<p>O Rubro, o Blood Native e o Blood estão em fase alfa, e as APIs deles podem mudar. Veja a ${h.link('introduction/#situacao-do-projeto', 'situação do projeto')} e os ${h.link('installation/', 'requisitos')}.</p>`,
    },
  }),

  introduction: (h) => ({
    title: 'Introdução',
    description: 'O que é o Rubro, como ele funciona, em que plataformas foi testado e qual é a licença.',
    lead: `O Rubro é um conjunto de ${h.count.toLowerCase()} componentes de interface para o ${h.native}, framework de apps nativos de iOS e Android escritos em Blood.`,
    html: `
<h2>Como funciona</h2>
<p>O comando <code>rubro</code> copia o código-fonte de um componente para o seu app:</p>
${h.cmd('npx rubro add card')}
<p>Os arquivos passam a fazer parte do projeto. Não há nada para importar do Rubro, e você pode alterar qualquer linha. Todos os componentes usam as cores de um só arquivo, <code>theme.blood</code>, que tem uma versão clara e uma escura.</p>

<h2>Situação do projeto</h2>
<p>O Rubro está em fase alfa inicial. O Blood está em pré-alfa e o Blood Native em alfa inicial, e mudanças em qualquer um deles podem exigir mudanças nos componentes. Até o Rubro 1.0, nomes de funções e parâmetros podem mudar entre versões menores. O ${h.link('changelog/', 'changelog')} lista as mudanças.</p>
<p>Atualizar o Rubro não altera os arquivos do seu app. Uma versão nova do Blood ou do Blood Native pode fazer um componente já copiado deixar de compilar.</p>

<h2>Plataformas</h2>
${h.table(h.platforms, ['Plataforma', 'Situação'])}
<p>Em um emulador e em um celular Android, todos os componentes foram testados nos modos claro e escuro e com o texto do sistema em 200%. Os componentes novos da 0.1.5 foram testados no celular, não no emulador.</p>

<h2>Perguntas frequentes</h2>
<h3>Posso usar o Rubro em um app React Native?</h3>
<p>Não. Os componentes são escritos em Blood e precisam de um app feito com Blood Native.</p>
<h3>Funciona no Windows?</h3>
<p>O comando <code>rubro</code> funciona. As ferramentas do Blood Native 0.2.2, não. Use o WSL para compilar o seu app.</p>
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
    description: 'Requisitos do Rubro, como criar um app Blood Native e como adicionar e atualizar componentes.',
    lead: 'Adicione os componentes do Rubro a um app Blood Native novo ou existente.',
    html: `
<h2>Requisitos</h2>
<ul>
<li>Blood Native 0.2.2 ou superior</li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.23</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 ou superior</li>
<li>${h.a('https://git-scm.com', 'Git')}, só para o <code>rubro diff</code></li>
</ul>
<p class="note"><strong>Windows:</strong> as ferramentas do Blood Native 0.2.2 não rodam no Windows. Use o ${h.a('https://learn.microsoft.com/windows/wsl/install', 'WSL')} até a próxima versão, que vai trazer o suporte.</p>
<p>A branch <code>main</code> do Blood Native usa o Blood 0.0.25. O Rubro também é testado com ela.</p>

<h2>App novo</h2>
<p>Verifique o seu computador e crie um app com o Blood Native:</p>
${h.cmd('npx blood-native doctor\nnpx blood-native new my-app\ncd my-app')}
<p>O <code>doctor</code> lista as ferramentas que faltam, como uma versão do clang que compile para WebAssembly.</p>
<p>Adicione componentes e inicie o app:</p>
${h.cmd('npx rubro add card chip\nnpx expo start')}
<p>Leia o QR code com o Expo Go ou rode <code>npm run web</code> para abrir o app no navegador.</p>

<h2>App existente</h2>
<p>Verifique a versão do Blood Native e atualize se ela for anterior à 0.2.2:</p>
${h.cmd('npm ls blood-native\nnpm install blood-native@latest')}
<p>Depois, rode este comando na pasta que contém o <code>package.json</code>:</p>
${h.cmd('npx rubro add card')}
<p>O Rubro não funciona em apps Expo escritos em React, porque um app Blood Native não executa React.</p>

<h2>Adicionar componentes</h2>
<p><code>rubro add</code> recebe um ou mais nomes e copia também os arquivos de que eles precisam:</p>
${h.run('rubro add card chip', h.cli.add)}
<p>Os arquivos são gravados em <code>src/ui/</code>. Se o seu <code>package.json</code> definir outra pasta para o código do app, eles vão para <code>ui/</code> dentro dela. Arquivos que já estão atualizados são ignorados:</p>
${h.run('rubro add card', h.cli.again)}

<h3>Sobrescrever arquivos</h3>
<p>Se você editou um arquivo, o comando para sem copiar nada:</p>
${h.run('rubro add card', h.cli.blocked)}
<p>Use <code>--force</code> para substituir os componentes que você indicar. Os arquivos de que eles precisam, como o <code>theme.blood</code>, são mantidos se você os editou:</p>
${h.run('rubro add card --force', h.cli.force)}

<h2>Atualização</h2>
<p>Compare os seus arquivos com a versão mais recente do Rubro:</p>
${h.cmd('npx rubro@latest diff')}
<p>As linhas com <code>-</code> estão no seu arquivo. As linhas com <code>+</code> estão no Rubro. Copie manualmente as mudanças que quiser.</p>
<p><code>npx rubro@latest add card</code> atualiza um componente que você não editou. Ele reconhece os arquivos de todas as versões anteriores do Rubro, por isso as suas mudanças nunca são substituídas sem <code>--force</code>.</p>
<p>Sem nomes, <code>rubro diff</code> compara todos os componentes do seu app:</p>
${h.run('rubro diff', h.cli.diff, 'diff')}

<h2>Comandos</h2>
${h.table([
    ['<code>rubro add &lt;nome...&gt;</code>', 'Copia componentes e os arquivos de que eles precisam e atualiza os que você não editou.'],
    ['<code>rubro add &lt;nome...&gt; --force</code>', 'Substitui também os componentes indicados que você editou.'],
    ['<code>rubro diff [nome...]</code>', 'Mostra as diferenças entre os seus arquivos e esta versão do Rubro.'],
    ['<code>rubro list</code>', 'Lista todos os componentes.'],
  ], ['Comando', 'Descrição'])}
<p>Todos os comandos aceitam <code>--project &lt;pasta&gt;</code>, útil em um repositório com vários apps:</p>
${h.cmd('npx rubro add card --project apps/shop')}

<h2>Solução de problemas</h2>
<dl>
<dt><samp lang="en">No package.json here.</samp></dt>
<dd>Rode o comando na pasta do seu app ou use <code>--project</code>.</dd>
<dt><samp lang="en">No src/package.blood here.</samp></dt>
<dd>O app não foi criado com Blood Native, ou o código está em outra pasta. Defina a pasta no <code>package.json</code>: <code>"blood-native": { "app": "blood" }</code>.</dd>
<dt><samp lang="en">Nothing was copied, because your version is different</samp></dt>
<dd>Você editou o arquivo. Rode <code>rubro diff</code> para ver as mudanças e depois mantenha a sua versão ou use <code>--force</code>.</dd>
<dt><samp lang="en">\`rubro diff\` needs Git, and it was not found.</samp></dt>
<dd>Instale o Git e abra um terminal novo. Os outros comandos não precisam dele.</dd>
<dt>Um componente não compila</dt>
<dd>Rode <code>npx blood-native --version</code> e <code>blood --version</code>. Se as versões atenderem aos requisitos, ${h.repo('/issues', 'abra uma issue')} com os dois números.</dd>
</dl>`,
  }),

  usage: (h) => ({
    title: 'Uso',
    description: 'Como chamar os componentes do Rubro, tratar as mensagens, editar os arquivos e testar uma tela.',
    lead: 'Os componentes são funções que você chama no <code>draw</code>. Eles enviam mensagens para a sua função <code>on</code>.',
    html: `
<h2>Arquivos</h2>
<p><code>npx rubro add chip</code> adiciona dois arquivos ao seu app:</p>
${h.tree}
<p>Faça commit deles junto com o resto do código.</p>

<h2>Namespace</h2>
<p>Os arquivos copiados usam o namespace <code>app.rubro</code>, em que <code>app</code> é o nome definido em <code>src/package.blood</code>. Chame as funções como <code>rubro.chip</code>. Elas não entram em conflito com funções de mesmo nome no seu app.</p>

<h2>Desenhar um componente</h2>
<p>Os argumentos seguem a ordem usada no Blood Native: a view, uma chave única, o conteúdo e, por fim, uma mensagem ou um bloco que desenha os filhos.</p>
${h.blood(h.part('chip', 'pub fn draw'))}

<h2>Tratar mensagens</h2>
<p>Os componentes não guardam estado. Passe o valor atual do seu estado e atualize-o quando a mensagem chegar:</p>
${h.blood(h.part('chip', 'pub fn on'))}
<p>A página do ${h.link('components/chip/', 'Chip')} tem o exemplo completo.</p>

<h2>Editar um componente</h2>
<p>Abra o arquivo em <code>src/ui/</code> e faça a alteração. Para manter também o original, copie a função e dê outro nome à cópia.</p>

<h2>Testes</h2>
<p>O Blood Native testa uma tela sem precisar de um aparelho. As views são localizadas pelas chaves: o chip <code>soul</code>, na fileira <code>genres</code> de <code>page</code>, é <code>page/genres/soul</code>.</p>
${h.blood(h.example('chip_tests'), 'src/main_tests.blood')}
${h.cmd('npx blood-native test')}
<p>Os testes dos componentes ficam no repositório do Rubro e não são copiados para o seu app.</p>`,
  }),

  theming: (h) => ({
    title: 'Temas',
    description: 'Como trocar as cores dos componentes do Rubro e usar o modo escuro.',
    lead: 'Todos os componentes usam as cores de <code>src/ui/theme.blood</code>.',
    html: `
<h2>Trocar as cores</h2>
<p>Edite os valores de <code>LIGHT</code> e <code>DARK</code>. Este exemplo troca a cor principal do modo claro:</p>
${h.run('rubro diff theme', h.cli.theme, 'diff')}
<p>Mantenha um contraste de no mínimo 4,5:1 entre <code>accent</code> e <code>on_accent</code>, a cor do texto sobre ela.</p>

<h2>Tabela de cores</h2>
${h.palette}
<p>A página do ${h.link('components/theme/', 'Theme')} descreve cada cor.</p>

<h2>Cores de status</h2>
<p><code>badge</code> e <code>banner</code> usam as cores de sucesso, alerta e erro de <code>src/ui/tone.blood</code>, copiado junto com eles. Edite os valores ali. A página do ${h.link('components/tone/', 'Tone')} descreve cada uma.</p>

<h2>Modo escuro</h2>
<p>Os componentes seguem a configuração do sistema, sem nenhum ajuste. Nas suas views, passe <code>v.env.dark</code> para <code>rubro.theme</code>:</p>
${h.blood('let t = rubro.theme(v.env.dark)\nv.col("page", native.Style { flex: 1.0, background: t.page }) { v => .. }', undefined, ' wrap')}`,
  }),

  components: (h) => ({
    title: 'Componentes',
    description: `Os ${h.count.toLowerCase()} componentes do Rubro e as cores deles, com demonstração, exemplos e referência da API.`,
    lead: `${h.count} componentes e os dois arquivos com as cores deles.`,
  }),

  contributing: (h) => ({
    title: 'Como contribuir',
    description: 'Como configurar o repositório do Rubro, criar um componente e abrir um pull request.',
    lead: 'Correções, componentes e perguntas são bem-vindos, em português ou inglês. Abra uma issue antes de começar um componente novo.',
    html: `
<h2>Configuração</h2>
<p>Você precisa do Node 22.13 ou superior, do Git e do Blood 0.0.23.</p>
${h.cmd(`git clone ${h.repoUrl}\ncd rubro\nnpm ci --prefix gallery\nnpm --prefix gallery run doctor\nnpm run web`)}
<p>O <code>doctor</code> lista as ferramentas que faltam. O <code>npm run web</code> abre a galeria, um app que mostra todos os componentes, na porta 4800. Ela recarrega quando você salva um arquivo.</p>
<p class="note"><strong>Windows:</strong> use o WSL ou siga os passos para Windows do <code>CONTRIBUTING.md</code>.</p>

<h2>Criar um componente</h2>
${h.cmd('npm run new rating')}
<p>O comando cria <code>gallery/src/ui/rating.blood</code> e o teste dele, e adiciona uma linha ao <code>registry.json</code>. Escreva o componente e inclua-o em <code>gallery/src/main.blood</code>.</p>

<h2>Requisitos para componentes</h2>
<ul>
<li>É útil em muitos apps.</li>
<li>Ocupa um só arquivo e depende apenas do <code>theme</code> ou de componentes listados em <code>needs</code>.</li>
<li>Usa as cores do <code>theme</code> ou do <code>tone</code> e funciona nos modos claro e escuro.</li>
<li>As áreas de toque têm no mínimo 48 pontos, e o layout aceita texto grande do sistema.</li>
<li>O leitor de tela lê o nome, a função e o estado dele.</li>
<li>Cada função pública tem um comentário <code>///</code> e testes.</li>
<li>Não tem opções sem um uso conhecido.</li>
</ul>

<h2>Pull requests</h2>
<p>Rode os testes antes de abrir um pull request:</p>
${h.cmd('npm test\nnpm run test:components\nnpm run test:compiles')}
<p>Eles testam o comando, os componentes e se cada componente compila sozinho em um app vazio. No pull request, informe em quais plataformas você testou. Inclua uma captura de tela se a aparência mudou.</p>

<h2>Site</h2>
<p>O site é gerado por um script Node sem dependências:</p>
${h.cmd('node site/build.mjs\nnode site/serve.mjs')}
<p>Os textos ficam em <code>site/content/</code>, em inglês e português. Os exemplos ficam em <code>site/examples/</code>. Rode <code>node --test site/site.test.mjs</code> para compilar os exemplos e verificar os links.</p>`,
  }),

  changelog: () => ({
    title: 'Histórico de versões',
    description: 'As versões do Rubro e o que mudou em cada uma.',
  }),

  platforms: [['Web, prévia no Chrome', 'Testado'], ['Emulador Android', 'Testado'], ['Celular Android', 'Testado'], ['iOS', 'Não testado']],

  missing: { title: 'Página não encontrada', lead: 'Esta página não existe.', home: 'Início', components: 'Componentes' },
}
