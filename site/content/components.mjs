// What the source can't say about each component. A component without an entry
// still gets a page, made from its source and gallery/registry.json.
export const notes = {
  accordion: {
    en: {
      use: 'Use an accordion for details that not everybody needs, such as the answers of a list of questions. Keep one <code>bool</code> per line in your state to let several be open, or one <code>Option</code> to let only one. In a list, put them in a <code>group</code> with a <code>divider</code> between them.',
      access: ['The whole title can be pressed and is at least 48 points tall.', 'Screen readers read the title as a button and say whether it is expanded. TalkBack also says it after a press.', 'Closed content is not drawn, so screen readers do not reach it.'],
    },
    pt: {
      use: 'Use um accordion para detalhes de que nem todo mundo precisa, como as respostas de uma lista de perguntas. Guarde um <code>bool</code> por linha no estado para permitir várias abertas, ou um <code>Option</code> para permitir só uma. Em uma lista, coloque-os em um <code>group</code> com um <code>divider</code> entre eles.',
      access: ['O título inteiro aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o título como um botão e diz se está expandido. O TalkBack também avisa depois do toque.', 'O conteúdo fechado não é desenhado, e o leitor de tela não chega até ele.'],
    },
  },
  avatar: {
    en: {
      use: 'Pass the address of the picture in <code>picture</code>, or an empty text if there is none. The initials are visible while the picture loads and when it cannot be loaded.',
      access: ['Screen readers read the name and announce an image.', 'If the name is also written next to the avatar, set one label for the whole row so that it is not read twice.', 'The initials do not grow with the system text size, because the circle has a fixed size.'],
    },
    pt: {
      use: 'Passe o endereço da foto em <code>picture</code>, ou um texto vazio se não houver foto. As iniciais aparecem enquanto a foto carrega e quando ela não pode ser carregada.',
      access: ['O leitor de tela lê o nome e informa que é uma imagem.', 'Se o nome também estiver escrito ao lado, defina um label para a linha inteira, para que ele não seja lido duas vezes.', 'As iniciais não acompanham o tamanho de texto do sistema, porque o círculo tem tamanho fixo.'],
    },
  },
  badge: {
    en: {
      use: 'Use <code>badge</code> for a status and <code>badge_count</code> for how many things are new. For something that can be pressed, use <code>chip</code>. The colors come from <a href="{root}components/tone/">tone</a>.',
      access: ['The text says the status, so it does not depend on color alone.', 'Screen readers read the <code>label</code> of <code>badge_count</code> instead of the number.', 'If the badge is in a line that can be pressed, add what it says to the label of that line.'],
    },
    pt: {
      use: 'Use <code>badge</code> para um status e <code>badge_count</code> para a quantidade de novidades. Para algo que aceita toque, use <code>chip</code>. As cores vêm do <a href="{root}components/tone/">tone</a>.',
      access: ['O texto informa o status, para não depender só da cor.', 'O leitor de tela lê o <code>label</code> do <code>badge_count</code> no lugar do número.', 'Se o badge estiver em uma linha que aceita toque, inclua o que ele diz no label dessa linha.'],
    },
  },
  banner: {
    en: {
      use: 'Use a banner for something that stays true for a while, such as being offline or a payment that failed. Remove it when it is no longer true. To confirm an action, use <code>toast</code>. For a question, use <code>dialog</code>.',
      access: ['Each status has its own icon, so it does not depend on color alone.', 'Screen readers read the title and the text, and skip the icon. Say the status in the title.', 'TalkBack reads a new banner. VoiceOver does not, because Blood Native 0.2.2 has no function for it.'],
    },
    pt: {
      use: 'Use um banner para algo que continua valendo por um tempo, como estar sem internet ou um pagamento recusado. Remova-o quando deixar de valer. Para confirmar uma ação, use <code>toast</code>. Para uma pergunta, use <code>dialog</code>.',
      access: ['Cada status tem o próprio ícone, para não depender só da cor.', 'O leitor de tela lê o título e o texto e ignora o ícone. Diga o status no título.', 'O TalkBack lê um banner novo. O VoiceOver não, porque o Blood Native 0.2.2 não tem uma função para isso.'],
    },
  },
  bar_chart: {
    en: {
      use: 'Compare values across categories, side by side for several <code>Series</code>, <code>stacked: true</code> for parts of a whole, or <code>sideways: true</code> for rankings and long names. Keep a <code>ChartState</code> in your state and pass the width the chart is drawn with in <code>BarLook</code>, because Blood Native does not tell it. Zero is always on the axis, and <code>goal</code> draws a dashed target line when vertical.',
      access: ['Screen readers read a summary with the lowest, highest and last value of each visible series, then each bar group (or row when <code>sideways</code> is on) with all its values.', 'A tap or horizontal drag reads a group, and dragging vertically scrolls the page and cancels the drag. When <code>sideways</code> is on, each row is at least 48 points tall and shows its values directly.', 'Series colors come from <a href="{root}components/theme/">theme</a> and stay distinct for people who do not see every color. Legend items are checkboxes with a 48-point touch area; hidden series have a hollow dot and a line through the name.', 'Empty and summary words are constants at the top of <code>chart.blood</code>. Change them for an app in another language, and pass <code>goal_name</code> in your language.'],
    },
    pt: {
      use: 'Compare valores entre categorias, lado a lado para várias <code>Series</code>, com <code>stacked: true</code> para partes de um todo ou <code>sideways: true</code> para rankings e nomes longos. Guarde um <code>ChartState</code> no seu estado e passe em <code>BarLook</code> a largura com que o gráfico é desenhado, porque o Blood Native não a informa. O zero está sempre no eixo, e <code>goal</code> desenha uma linha tracejada de meta no modo vertical.',
      access: ['O leitor de tela lê um resumo com o menor, o maior e o último valor de cada série visível e, depois, cada grupo de barras (ou cada linha com <code>sideways</code>) com todos os seus valores.', 'Um toque ou um arrasto na horizontal lê um grupo, e arrastar na vertical rola a página e cancela o arrasto. Com <code>sideways</code>, cada linha tem no mínimo 48 pontos de altura e mostra os valores direto na tela.', 'As cores das séries vêm do <a href="{root}components/theme/">theme</a> e continuam distintas para quem não enxerga todas as cores. Os itens da legenda são caixas de seleção com área de toque de 48 pontos; séries ocultas têm um ponto vazado e o nome riscado.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>. Mude-as para um app em português e passe <code>goal_name</code> no seu idioma.'],
    },
  },
  button: {
    en: {
      use: 'Use one <code>.Primary</code> button per screen for the main action, <code>.Soft</code> for other actions and <code>.Danger</code> for actions that cannot be undone. <code>.Outline</code> and <code>.Plain</code> are for less important actions, such as the ones in a card. Use <code>button_with</code> to show a button as busy or disabled.',
      access: ['The button is at least 48 points tall and grows with the system text size.', 'Screen readers read the label, the button role and the busy or disabled state.', 'Busy and disabled buttons do not send a message.'],
    },
    pt: {
      use: 'Use um botão <code>.Primary</code> por tela para a ação principal, <code>.Soft</code> para as demais e <code>.Danger</code> para ações que não podem ser desfeitas. <code>.Outline</code> e <code>.Plain</code> servem para ações menos importantes, como as de um card. Use <code>button_with</code> para mostrar um botão ocupado ou desativado.',
      access: ['O botão tem no mínimo 48 pontos de altura e acompanha o tamanho de texto do sistema.', 'O leitor de tela lê o texto, informa que é um botão e diz se está ocupado ou desativado.', 'Botões ocupados ou desativados não enviam mensagem.'],
    },
  },
  calendar: {
    en: {
      use: 'Keep the month and the picked day in your state. <code>first</code> and <code>last</code> are the limits, and <code>open</code> closes single days, such as Sundays. To choose a day in a form, open the calendar in a <code>sheet</code> from a <code>select</code> that shows <code>rubro.day_text</code>.',
      access: ['Screen readers read the whole date, whether it is today, and whether it is chosen or cannot be chosen.', 'A day that cannot be chosen has a line through it, and today has a ring, so neither depends on color alone.', 'Each day is at least 48 points tall. Its width is a seventh of the calendar.', 'The buttons say which month they open, such as “Next month, January 2027”. TalkBack reads the new month when it changes.', 'The names of the days and months are constants at the top of the file, and so is the first day of the week.'],
    },
    pt: {
      use: 'Guarde o mês e o dia escolhido no seu estado. <code>first</code> e <code>last</code> são os limites, e <code>open</code> fecha dias específicos, como os domingos. Para escolher um dia em um formulário, abra o calendário em um <code>sheet</code> a partir de um <code>select</code> que mostra <code>rubro.day_text</code>.',
      access: ['O leitor de tela lê a data completa e diz se é hoje, se está escolhida ou se não pode ser escolhida.', 'Um dia que não pode ser escolhido aparece riscado, e o dia de hoje tem um contorno, para nada depender só da cor.', 'Cada dia tem no mínimo 48 pontos de altura. A largura é um sétimo do calendário.', 'Os botões dizem qual mês abrem, por exemplo “Next month, January 2027”. O TalkBack lê o mês novo quando ele muda.', 'Os nomes dos dias e dos meses são constantes no início do arquivo, assim como o primeiro dia da semana.'],
    },
  },
  candle_chart: {
    en: {
      use: 'Show open, high, low and close prices over time, such as daily share prices. Keep a <code>ChartState</code> in your state and pass the width in <code>CandleLook</code>. A candle with <code>GAP</code> in any of its four prices is skipped.',
      access: ['Candles that went up are hollow and candles that went down are filled, so telling gains from losses does not depend on green and red alone.', 'Screen readers read a summary of closing prices (lowest, highest and last) and then the four prices of each period.', 'A tap or horizontal drag reads a period, and dragging vertically scrolls the page and cancels the drag.', 'Change <code>CANDLE_OPEN</code>, <code>CANDLE_HIGH</code>, <code>CANDLE_LOW</code> and <code>CANDLE_CLOSE</code> at the top of the file, and the summary constants in <code>chart.blood</code>, for an app in another language.'],
    },
    pt: {
      use: 'Mostre preços de abertura, máxima, mínima e fechamento ao longo do tempo, como a cotação diária de uma ação. Guarde um <code>ChartState</code> no seu estado e passe a largura em <code>CandleLook</code>. Uma vela com <code>GAP</code> em qualquer dos quatro preços é pulada.',
      access: ['As velas que subiram são vazadas e as que caíram são preenchidas, para diferenciar alta e queda sem depender só de verde e vermelho.', 'O leitor de tela lê um resumo dos preços de fechamento (menor, maior e último) e, depois, os quatro preços de cada período.', 'Um toque ou um arrasto na horizontal lê um período, e arrastar na vertical rola a página e cancela o arrasto.', 'Mude <code>CANDLE_OPEN</code>, <code>CANDLE_HIGH</code>, <code>CANDLE_LOW</code> e <code>CANDLE_CLOSE</code> no início do arquivo, além das constantes de resumo em <code>chart.blood</code>, para um app em português.'],
    },
  },
  card: {
    en: {
      use: 'Use <code>card</code> to group content. Use <code>card_button</code> when pressing the card performs one action. For a card with several actions, use <code>card</code> and put the buttons in a <code>card_footer</code>. <code>card_header</code> draws a title and a text.',
      access: ['Screen readers treat <code>card_button</code> as one button and read its <code>label</code> instead of the content. Describe the action in the label.', 'Do not put another button inside a <code>card_button</code>.', 'The texts in a <code>card</code> are read one by one. The card itself is not announced.', 'The title of <code>card_header</code> is a heading, so screen reader users can jump to it. <code>card_title</code> is plain text.'],
    },
    pt: {
      use: 'Use <code>card</code> para agrupar conteúdo. Use <code>card_button</code> quando o toque no card executa uma única ação. Para um card com várias ações, use <code>card</code> e coloque os botões em um <code>card_footer</code>. O <code>card_header</code> desenha um título e um texto.',
      access: ['O leitor de tela trata o <code>card_button</code> como um só botão e lê o <code>label</code> no lugar do conteúdo. Descreva a ação no label.', 'Não coloque outro botão dentro de um <code>card_button</code>.', 'Os textos de um <code>card</code> são lidos um a um. O card em si não é anunciado.', 'O título do <code>card_header</code> é um cabeçalho, e quem usa leitor de tela pode pular até ele. O <code>card_title</code> é texto comum.'],
    },
  },
  chart: {
    en: {
      use: 'Every chart copies this file. Keep a <code>ChartState</code> in your state for interactive charts, pass <code>Series</code> for their data, use <code>GAP</code> for missing values, and format numbers with <code>chart_number</code> or your own <code>shown</code> function (such as currency or units).',
      access: ['Every chart hides its visual drawing from screen readers and exposes a spoken summary plus interactive points and legend checkboxes instead.', 'Tapping a strip reads a point (tapping it again closes it) and dragging sideways scrubs across all points; dragging vertically lets the page scroll and cancels the drag.', 'The eight series colors come from <a href="{root}components/theme/">theme</a>, with at least 3:1 contrast and chosen to stay distinct for people who do not see every color. Legend items use a hollow dot and a line through the name when hidden.', 'Time runs from left to right in every language.', 'Change <code>CHART_EMPTY</code>, <code>CHART_MISSING</code>, <code>CHART_LOWEST</code>, <code>CHART_HIGHEST</code> and <code>CHART_LAST</code> at the top of the file for an app in another language.'],
    },
    pt: {
      use: 'Todos os gráficos copiam este arquivo. Guarde um <code>ChartState</code> no seu estado para gráficos interativos, passe os dados em <code>Series</code>, use <code>GAP</code> para valores ausentes e formate números com <code>chart_number</code> ou uma função <code>shown</code> sua (como moeda ou unidades).',
      access: ['Todos os gráficos escondem o desenho visual do leitor de tela e expõem um resumo falado, além dos pontos interativos e das caixas de seleção da legenda.', 'Um toque em uma faixa lê um ponto (tocar de novo fecha a leitura) e arrastar na horizontal percorre todos os pontos; arrastar na vertical deixa a página rolar e cancela o arrasto.', 'As oito cores de série vêm do <a href="{root}components/theme/">theme</a>, com contraste de no mínimo 3:1 e escolhidas para continuar distintas para quem não enxerga todas as cores. Na legenda, uma série oculta fica com o ponto vazado e o nome riscado.', 'O tempo corre da esquerda para a direita em todos os idiomas.', 'Mude <code>CHART_EMPTY</code>, <code>CHART_MISSING</code>, <code>CHART_LOWEST</code>, <code>CHART_HIGHEST</code> e <code>CHART_LAST</code> no início do arquivo para um app em português.'],
    },
  },
  checkbox: {
    en: {
      use: 'Use a checkbox to accept something or to mark lines of a list. For a setting that takes effect at once, use <code>item_switch</code>. For a choice between short options, use <code>chip</code>. <code>checkbox_with</code> also has a box that is partly on, a disabled one and one with an error.',
      access: ['The whole line can be pressed and is at least 48 points tall.', 'Screen readers read the text, the checkbox role and whether it is checked. TalkBack also says it after a press.', 'The mark shows the state, so it does not depend on color alone.', 'The text wraps, and the box stays at its first line.'],
    },
    pt: {
      use: 'Use um checkbox para aceitar algo ou marcar linhas de uma lista. Para um ajuste que vale na hora, use <code>item_switch</code>. Para escolher entre opções curtas, use <code>chip</code>. O <code>checkbox_with</code> também tem a caixa marcada em parte, a desativada e a com erro.',
      access: ['A linha inteira aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o texto, informa que é uma caixa de seleção e diz se está marcada. O TalkBack também avisa depois do toque.', 'O sinal dentro da caixa mostra o estado, para não depender só da cor.', 'O texto quebra a linha, e a caixa fica na altura da primeira.'],
    },
  },
  chip: {
    en: {
      use: 'Use chips for a small set of short options, such as list filters. Put them in <code>chips</code>, which wraps them onto new lines. Your <code>on</code> function decides whether one or several chips can be selected. <code>chip_with</code> can disable a chip.',
      access: ['The touch area is 48 points tall. The visible chip is 36 points tall.', 'Screen readers read the label, the button role and the selected state.', 'Chips wrap onto a new line when large text does not fit.'],
    },
    pt: {
      use: 'Use chips para poucas opções curtas, como os filtros de uma lista. Coloque-os em <code>chips</code>, que quebra a linha quando falta espaço. A sua função <code>on</code> decide se um ou vários chips podem ficar selecionados. O <code>chip_with</code> pode desativar um chip.',
      access: ['A área de toque tem 48 pontos de altura. O chip visível tem 36.', 'O leitor de tela lê o texto, informa que é um botão e diz se está selecionado.', 'Os chips passam para a linha seguinte quando o texto grande não cabe.'],
    },
  },
  code: {
    en: {
      use: 'Compare the code when it has all its digits, and pass <code>.Error</code> when it is wrong and <code>.Disabled</code> while you check it. <code>send</code> gets only digits, so a pasted “123-456” works.',
      access: ['It is one input under the boxes, so screen readers read one field and not one per digit.', 'The phone can offer the code from a text message, because the input says that it expects one.', 'The box for the next digit has a thicker border.', 'The digits go from left to right in every language.', 'The label says how many digits there are. Change <code>CODE_DIGITS</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Confira o código quando ele tiver todos os dígitos. Passe <code>.Error</code> se estiver errado e <code>.Disabled</code> enquanto você confere. <code>send</code> recebe só os dígitos, então colar “123-456” funciona.',
      access: ['É um campo só embaixo das caixas, e o leitor de tela lê um campo em vez de um por dígito.', 'O celular pode sugerir o código recebido por SMS, porque o campo informa que espera um.', 'A caixa do próximo dígito tem a borda mais grossa.', 'Os dígitos vão da esquerda para a direita em todos os idiomas.', 'O label diz quantos dígitos são. Mude <code>CODE_DIGITS</code> no arquivo para um app em português.'],
    },
  },
  combo_chart: {
    en: {
      use: 'Draw <code>bars</code> with <code>lines</code> over them on the same axis, such as actual sales against a plan. Zero is always on the axis so the bars stay honest. Pass the width in <code>ComboLook</code>, stack the bars with <code>stacked: true</code>, and shape the lines with <code>bend</code>. Bar series appear before line series in the legend.',
      access: ['Screen readers read a summary of all visible bar and line series, then each point with all its values, and legend checkboxes to show or hide any series.', 'A tap or horizontal drag reads a point, and dragging vertically scrolls the page and cancels the drag.', 'Lines have a card-colored outline where they cross bars, colors come from the colorblind-safe palette in <a href="{root}components/theme/">theme</a>, and hidden legend items have a hollow dot and a line through the name.', 'Empty and summary words are constants at the top of <code>chart.blood</code>.'],
    },
    pt: {
      use: 'Desenhe <code>bars</code> com <code>lines</code> por cima no mesmo eixo, como vendas reais e meta planejada. O zero está sempre no eixo para as barras não enganarem. Passe a largura em <code>ComboLook</code>, empilhe as barras com <code>stacked: true</code> e escolha o formato das linhas com <code>bend</code>. As séries de barras aparecem antes das linhas na legenda.',
      access: ['O leitor de tela lê um resumo de todas as séries visíveis de barras e linhas, depois cada ponto com todos os valores e as caixas de seleção da legenda para ocultar ou mostrar qualquer série.', 'Um toque ou um arrasto na horizontal lê um ponto, e arrastar na vertical rola a página e cancela o arrasto.', 'As linhas têm um contorno na cor do card ao cruzar as barras, as cores vêm da paleta acessível do <a href="{root}components/theme/">theme</a> e séries ocultas ficam com o ponto vazado e o nome riscado.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>.'],
    },
  },
  combobox: {
    en: {
      use: 'Use it for tens or hundreds of options. The field on the page is a <a href="{root}components/select/">select</a>, and <code>combobox</code> is the list it opens. Draw it in a <code>v.stack</code>, after the <code>v.screen</code> it covers. Without a search, use <code>select_sheet</code>. It draws the first 60 matches and says that a search shows the others.',
      access: ['Searching ignores accents and capital letters: “sao” finds “São Paulo”.', 'Each option is a radio button for screen readers, which say whether it is chosen.', 'The text “Nothing found” is marked to be read when it appears on Android. On iOS, it is read when somebody reaches it.', 'The texts are constants at the top of the file. Change them for an app in another language.'],
    },
    pt: {
      use: 'Use para dezenas ou centenas de opções. O campo na página é um <a href="{root}components/select/">select</a>, e o <code>combobox</code> é a lista que ele abre. Desenhe-o em um <code>v.stack</code>, depois da <code>v.screen</code> que ele cobre. Sem busca, use <code>select_sheet</code>. Ele desenha os 60 primeiros resultados e avisa que a busca mostra os outros.',
      access: ['A busca ignora acentos e maiúsculas: “sao” encontra “São Paulo”.', 'Cada opção é um botão de opção para o leitor de tela, que diz se está escolhida.', 'O texto “Nothing found” é marcado para ser lido quando aparece no Android. No iOS, ele é lido quando a pessoa chega até ele.', 'Os textos são constantes no início do arquivo. Mude-os para um app em português.'],
    },
  },
  dialog: {
    en: {
      use: 'Use a dialog for a decision that needs an answer before going on, such as deleting. Draw it inside a <code>v.stack</code>, after the <code>v.screen</code> it covers, only while your state says it is open. If the app has a tab bar, use the stack around the bar. For longer content, use <code>sheet</code>.',
      extra: '<p class="note">iOS has not been tested.</p>',
      access: ['Screen readers read the title as a heading and cannot reach the page behind.', 'The Android back button closes the dialog. A tap outside does nothing, so always draw a button that cancels.', 'With large text, the title and the text scroll and the buttons stay in place.'],
    },
    pt: {
      use: 'Use um dialog para uma decisão que precisa de resposta antes de continuar, como apagar algo. Desenhe-o dentro de um <code>v.stack</code>, depois da <code>v.screen</code> que ele cobre, somente enquanto o seu estado indicar que ele está aberto. Se o app tem barra de abas, use a pilha que fica em volta dela. Para conteúdo mais longo, use <code>sheet</code>.',
      extra: '<p class="note">O iOS ainda não foi testado.</p>',
      access: ['O leitor de tela lê o título como um cabeçalho e não alcança a página de trás.', 'O botão voltar do Android fecha o dialog. Um toque fora não faz nada, por isso sempre desenhe um botão de cancelar.', 'Com texto grande, o título e o texto rolam e os botões ficam no lugar.'],
    },
  },
  editable: {
    en: {
      use: 'Use it for a text that people change now and then, such as the title of a task. For a form, use <code>field</code>. If you do not take a text, keep the old one, give back what was typed as the <code>draft</code>, and say why in <code>error</code>.',
      access: ['It is an input with a label, so screen readers say that the text can be edited.', 'The done key or leaving the input takes the text. A button goes back to the old one, and is there only while the text is different.', 'It is at least 48 points tall, and shows a border with the focus.', 'Change <code>EDITABLE_UNDO</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use para um texto que as pessoas mudam de vez em quando, como o título de uma tarefa. Para um formulário, use <code>field</code>. Se você não aceitar um texto, mantenha o antigo, devolva o que foi digitado como <code>draft</code> e diga o motivo em <code>error</code>.',
      access: ['É um campo com label, e o leitor de tela informa que o texto pode ser editado.', 'A tecla de concluir ou sair do campo aceita o texto. Um botão volta ao antigo, e só aparece enquanto o texto está diferente.', 'Tem no mínimo 48 pontos de altura e mostra uma borda com o foco.', 'Mude <code>EDITABLE_UNDO</code> no arquivo para um app em português.'],
    },
  },
  empty: {
    en: {
      use: 'Say in <code>title</code> what is missing and in <code>text</code> what to do about it. For an error, draw a button that tries again. While the content is loading, use <code>skeleton</code> instead.',
      access: ['The title is a heading, so screen reader users can jump to it.', 'Screen readers skip the icon.'],
    },
    pt: {
      use: 'Diga em <code>title</code> o que falta e em <code>text</code> o que fazer. Em caso de erro, desenhe um botão para tentar de novo. Enquanto o conteúdo carrega, use <code>skeleton</code>.',
      access: ['O título é um cabeçalho, e quem usa leitor de tela pode pular até ele.', 'O leitor de tela ignora o ícone.'],
    },
  },
  field: {
    en: {
      use: 'Keep the text in your state and pass it in <code>value</code>. Use <code>note</code> to show a hint or an error below the input. Validate when the form is submitted instead of on every key press.',
      access: ['The label is the accessible name of the input, and the note is read with it.', 'TalkBack reads a new error when it appears. On iOS, it is read when the input gets focus again.', 'Errors have an exclamation mark, so they do not depend on color alone.', 'The input is at least 48 points tall and grows with the system text size.'],
    },
    pt: {
      use: 'Guarde o texto no seu estado e passe-o em <code>value</code>. Use <code>note</code> para mostrar uma dica ou um erro abaixo do campo. Valide no envio do formulário, e não a cada tecla.',
      access: ['O label é o nome acessível do campo, e a nota é lida junto com ele.', 'O TalkBack lê um erro novo quando ele aparece. No iOS, ele é lido quando o campo recebe o foco de novo.', 'Os erros têm um ponto de exclamação, para não depender só da cor.', 'O campo tem no mínimo 48 pontos de altura e acompanha o tamanho de texto do sistema.'],
    },
  },
  gauge: {
    en: {
      use: 'Show a single value between <code>low</code> and <code>high</code>, such as disk usage or a score. It is open at the bottom with both end values shown, or a full ring with <code>whole: true</code>. Pass ordered <code>bands</code> to color the arc from <a href="{root}components/tone/">tone</a> and name the band in the center. For simple task progress, use <a href="{root}components/progress/">progress</a>.',
      access: ['Screen readers read one label with the name, the formatted value and the band name, such as “Disk, 72%, Warning”.', 'The band name is written under the number and notches mark where each band ends, so status does not depend on color alone.', 'The arc always fills clockwise from left to right.', 'Missing values show <code>CHART_MISSING</code> from <code>chart.blood</code>. Change it there for an app in another language.'],
    },
    pt: {
      use: 'Mostre um único valor entre <code>low</code> e <code>high</code>, como o uso de disco ou uma pontuação. Ele é aberto embaixo com os dois extremos escritos, ou um anel fechado com <code>whole: true</code>. Passe <code>bands</code> em ordem para colorir o arco com o <a href="{root}components/tone/">tone</a> e mostrar o nome da faixa no centro. Para o andamento de uma tarefa, use <a href="{root}components/progress/">progress</a>.',
      access: ['O leitor de tela lê um só texto com o nome, o valor formatado e o nome da faixa, por exemplo “Disk, 72%, Warning”.', 'O nome da faixa aparece escrito embaixo do número e pequenas marcas mostram onde cada faixa termina, para o status não depender só da cor.', 'O arco sempre avança no sentido horário, da esquerda para a direita.', 'Valores ausentes mostram <code>CHART_MISSING</code> de <code>chart.blood</code>. Mude essa constante lá para um app em português.'],
    },
  },
  group: {
    en: {
      use: 'Put the lines of <a href="{root}components/item/">item</a>, <code>accordion</code>, <code>checkbox</code> or <code>stepper</code> in a group, with a <code>divider</code> between them. Give each divider its own key. For long lists, use <code>v.feed</code> from Blood Native.',
      access: ['The title is a heading, so screen reader users can jump from group to group.', 'Screen readers skip the dividers.'],
    },
    pt: {
      use: 'Coloque em um group as linhas de <a href="{root}components/item/">item</a>, <code>accordion</code>, <code>checkbox</code> ou <code>stepper</code>, com um <code>divider</code> entre elas. Dê uma chave própria a cada divider. Em listas longas, use o <code>v.feed</code> do Blood Native.',
      access: ['O título é um cabeçalho, e quem usa leitor de tela pode pular de um grupo para outro.', 'O leitor de tela ignora as divisórias.'],
    },
  },
  heat_calendar: {
    en: {
      use: 'Show daily values as shades of <code>accent</code> in weekly columns, such as habits or listening history. Pass <code>values</code> day by day up to <code>last</code> (a <code>Day</code> from <a href="{root}components/calendar/">calendar</a>), with <code>GAP</code> for missing days. It shows as many whole weeks as fit in <code>width</code>, keeping the newest days on the right.',
      access: ['Screen readers read a summary of the whole period and then each week as one item listing all its days, so users do not have to step through hundreds of squares.', 'A tap reads a day and a horizontal drag moves week by week; dragging vertically scrolls the page and cancels the drag.', 'Days without a value show only an outline and the selected day has an ink border, so neither depends on shade alone.', 'Weekday names, month names and the first day of the week come from <code>calendar.blood</code>, and chart texts from <code>chart.blood</code>.'],
    },
    pt: {
      use: 'Mostre valores diários como tons de <code>accent</code> em colunas semanais, como hábitos ou histórico de músicas ouvidas. Passe <code>values</code> dia a dia até <code>last</code> (um <code>Day</code> de <a href="{root}components/calendar/">calendar</a>), usando <code>GAP</code> para dias sem dado. Ele mostra quantas semanas inteiras couberem em <code>width</code>, com os dias mais novos à direita.',
      access: ['O leitor de tela lê um resumo de todo o período e, depois, cada semana como um só item com todos os dias dela, para ninguém precisar passar por centenas de quadrados.', 'Um toque lê um dia e um arrasto na horizontal anda de semana em semana; arrastar na vertical rola a página e cancela o arrasto.', 'Dias sem valor aparecem só com o contorno e o dia selecionado ganha uma borda na cor do texto, para nada depender só do tom.', 'Os nomes dos dias e dos meses e o início da semana vêm de <code>calendar.blood</code>, e os textos do gráfico vêm de <code>chart.blood</code>.'],
    },
  },
  heatmap: {
    en: {
      use: 'Show a grid of values as shades of <code>accent</code>, such as busy hours of each weekday. <code>names</code> are the columns and each <code>Series</code> is a row with its name on the left; use <code>GAP</code> for empty cells. Pass the width in <code>HeatLook</code> and keep a <code>ChartState</code> in your state. For daily values over weeks, use <a href="{root}components/heat_calendar/">heat_calendar</a>.',
      access: ['Screen readers read a summary of all rows and then each row as one item listing all its columns, so users do not have to visit every cell one by one.', 'A tap reads a cell and dragging sideways moves along that row; dragging vertically scrolls the page and cancels the drag.', 'Cells without a value show only an outline and the selected cell has an ink border, so neither depends on shade alone.', 'Empty and summary words are constants at the top of <code>chart.blood</code>.'],
    },
    pt: {
      use: 'Mostre uma grade de valores como tons de <code>accent</code>, como os horários mais movimentados de cada dia da semana. <code>names</code> são as colunas e cada <code>Series</code> é uma linha com o nome à esquerda; use <code>GAP</code> para células vazias. Passe a largura em <code>HeatLook</code> e guarde um <code>ChartState</code> no seu estado. Para valores diários semana a semana, use <a href="{root}components/heat_calendar/">heat_calendar</a>.',
      access: ['O leitor de tela lê um resumo de todas as linhas e, depois, cada linha como um só item com todas as colunas dela, para ninguém precisar percorrer célula por célula.', 'Um toque lê uma célula e arrastar na horizontal anda ao longo daquela linha; arrastar na vertical rola a página e cancela o arrasto.', 'Células sem valor mostram só o contorno e a célula selecionada ganha uma borda na cor do texto, para nada depender só do tom.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>.'],
    },
  },
  icon: {
    en: {
      use: 'Use <code>icon</code> next to a text and <code>icon_button</code> for an action whose icon everybody knows, such as close or search. For other actions, use a <code>button</code> with a text. The icons are drawn in the file, so you can add your own.',
      access: ['Screen readers skip <code>icon</code>. The text next to it has to say the same.', 'The touch area of <code>icon_button</code> is 48 points.', 'Screen readers read the <code>label</code> of <code>icon_button</code> and the button role.', 'The icons do not grow with the system text size.'],
    },
    pt: {
      use: 'Use <code>icon</code> ao lado de um texto e <code>icon_button</code> para uma ação com ícone conhecido por todos, como fechar ou buscar. Para outras ações, use um <code>button</code> com texto. Os ícones são desenhados no arquivo, então você pode acrescentar os seus.',
      access: ['O leitor de tela ignora o <code>icon</code>. O texto ao lado precisa dizer o mesmo.', 'A área de toque do <code>icon_button</code> tem 48 pontos.', 'O leitor de tela lê o <code>label</code> do <code>icon_button</code> e informa que é um botão.', 'Os ícones não acompanham o tamanho de texto do sistema.'],
    },
  },
  item: {
    en: {
      use: 'Use <code>item</code> for a row that opens a page, <code>item_value</code> for a setting with a value, <code>item_switch</code> for one that is on or off and <code>item_text</code> for a row that only shows something. To group rows, put them in a <code>group</code>. For long lists, use <code>v.feed</code> from Blood Native.',
      access: ['The whole row can be pressed and is at least 48 points tall.', 'Screen readers read an <code>item</code> or <code>item_value</code> as one button with all its text, and an <code>item_switch</code> as one switch with its state. TalkBack also says the new state after a press.', 'The arrow is mirrored in right-to-left languages.'],
    },
    pt: {
      use: 'Use <code>item</code> para uma linha que abre uma página, <code>item_value</code> para um ajuste com valor, <code>item_switch</code> para um que liga e desliga e <code>item_text</code> para uma linha que só mostra algo. Para agrupar linhas, coloque-as em um <code>group</code>. Em listas longas, use o <code>v.feed</code> do Blood Native.',
      access: ['A linha inteira aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o <code>item</code> e o <code>item_value</code> como um botão, com todo o texto, e o <code>item_switch</code> como uma chave, com o estado dela. O TalkBack também diz o novo estado depois do toque.', 'A seta é espelhada em idiomas escritos da direita para a esquerda.'],
    },
  },
  line_chart: {
    en: {
      use: 'Show how values change over time with one or more <code>Series</code>. Choose <code>.Curve</code>, <code>.Straight</code> or <code>.Step</code> in <code>bend</code>, and <code>.None</code>, <code>.Area</code> or <code>.Stacked</code> in <code>fill</code> (filled charts always include zero on the axis). Use <code>GAP</code> to break a line where data is missing, and <code>goal</code> for a dashed target line. Pass the width in <code>LineLook</code> and keep a <code>ChartState</code> in your state.',
      access: ['Screen readers read a summary (lowest, highest and last value of each visible series), then strips reading each point, and legend checkboxes to hide or show lines.', 'A tap or horizontal drag reads points across the chart, and dragging vertically scrolls the page and cancels the drag.', 'Series colors come from <a href="{root}components/theme/">theme</a> and stay distinct for people who do not see every color; hidden legend items have a hollow dot and a line through the name.', 'Empty and summary words are constants at the top of <code>chart.blood</code>. Pass <code>goal_name</code> in your language.'],
    },
    pt: {
      use: 'Mostre como os valores mudam ao longo do tempo com uma ou mais <code>Series</code>. Escolha <code>.Curve</code>, <code>.Straight</code> ou <code>.Step</code> em <code>bend</code>, e <code>.None</code>, <code>.Area</code> ou <code>.Stacked</code> em <code>fill</code> (gráficos preenchidos incluem sempre o zero no eixo). Use <code>GAP</code> para interromper uma linha onde falta dado e <code>goal</code> para uma linha tracejada de meta. Passe a largura em <code>LineLook</code> e guarde um <code>ChartState</code> no seu estado.',
      access: ['O leitor de tela lê um resumo (menor, maior e último valor de cada série visível), depois faixas que leem cada ponto e as caixas de seleção da legenda para ocultar ou mostrar linhas.', 'Um toque ou um arrasto na horizontal lê pontos ao longo do gráfico, e arrastar na vertical rola a página e cancela o arrasto.', 'As cores das séries vêm do <a href="{root}components/theme/">theme</a> e continuam distintas para quem não enxerga todas as cores; séries ocultas ficam com o ponto vazado e o nome riscado.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>. Passe <code>goal_name</code> no seu idioma.'],
    },
  },
  menu: {
    en: {
      use: 'Open it with an <code>icon_button</code> of <code>.More</code>. Draw it in a <code>v.stack</code>, after the <code>v.screen</code> it covers, and close it in the same step of your <code>on</code> that does the action. Before an action that cannot be undone, ask with a <code>dialog</code>.',
      access: ['Screen readers read the actions as items of a menu, and say which ones are disabled.', 'Each action is at least 48 points tall.', 'Say in the title what a dangerous action does, such as “Delete”, so it does not depend on color alone.', 'The Android back button closes the menu.'],
    },
    pt: {
      use: 'Abra com um <code>icon_button</code> de <code>.More</code>. Desenhe-o em um <code>v.stack</code>, depois da <code>v.screen</code> que ele cobre, e feche-o no mesmo passo do seu <code>on</code> que executa a ação. Antes de uma ação que não pode ser desfeita, pergunte com um <code>dialog</code>.',
      access: ['O leitor de tela lê as ações como itens de um menu e diz quais estão desativadas.', 'Cada ação tem no mínimo 48 pontos de altura.', 'Diga no título o que uma ação perigosa faz, como “Apagar”, para não depender só da cor.', 'O botão voltar do Android fecha o menu.'],
    },
  },
  modal: {
    en: {
      use: 'Use it to make a window of your own, such as a picture over the page. For the usual ones there are <a href="{root}components/sheet/">sheet</a>, <a href="{root}components/dialog/">dialog</a> and <a href="{root}components/menu/">menu</a>. Draw it in a <code>v.stack</code>, with a <code>modal_title</code> and a button that closes it.',
      access: ['The title is a heading.', 'Screen readers cannot reach the page behind it.', 'The back button of Android closes it, and so does a tap beside the window. Screen readers do not find that place, so always draw a button that closes it.', 'The window stays above the keyboard.'],
    },
    pt: {
      use: 'Use para fazer uma janela sua, como uma foto por cima da página. Para as mais comuns existem <a href="{root}components/sheet/">sheet</a>, <a href="{root}components/dialog/">dialog</a> e <a href="{root}components/menu/">menu</a>. Desenhe-a em um <code>v.stack</code>, com um <code>modal_title</code> e um botão de fechar.',
      access: ['O título é um cabeçalho.', 'O leitor de tela não alcança a página atrás dela.', 'O botão voltar do Android a fecha, e um toque fora da janela também. O leitor de tela não encontra esse lugar, por isso sempre desenhe um botão de fechar.', 'A janela fica acima do teclado.'],
    },
  },
  note: {
    en: {
      use: 'The other inputs copy this file. <code>InputState</code> is what you pass to <code>checkbox_with</code>, <code>radio_with</code>, <code>select_with</code>, <code>code</code> and <code>rating</code> to disable them or to say what is wrong. Use <code>note</code> and <code>note_error</code> under inputs of your own.',
      access: ['An error has a mark besides its color.', 'TalkBack reads an error when it appears. On iOS, it is read with its input.', 'Say how to fix it: “Choose a city.” helps more than “Invalid”.'],
    },
    pt: {
      use: 'Os outros campos copiam este arquivo. <code>InputState</code> é o que você passa para <code>checkbox_with</code>, <code>radio_with</code>, <code>select_with</code>, <code>code</code> e <code>rating</code> para desativá-los ou dizer o que está errado. Use <code>note</code> e <code>note_error</code> embaixo dos seus próprios campos.',
      access: ['Um erro tem um sinal além da cor.', 'O TalkBack lê um erro quando ele aparece. No iOS, ele é lido junto com o campo.', 'Diga como corrigir: “Escolha uma cidade.” ajuda mais do que “Inválido”.'],
    },
  },
  password: {
    en: {
      use: 'Keep the text and whether it is shown in your state, and hide it again when you send the form. Use <code>.Current</code> to sign in and <code>.New</code> to sign up or change it, so that the password manager of the phone knows whether to fill in or suggest one.',
      access: ['The button says “Show password” or “Hide password”. Change <code>PASSWORD_SHOW</code> and <code>PASSWORD_HIDE</code> in the file for an app in another language.', 'The button is beside the input, not over it, so TalkBack finds it. It takes a finger on 48 points.', 'Screen readers read the label with the input, and the hint or error after it.', 'Pasting works, which password managers need.'],
    },
    pt: {
      use: 'Guarde no seu estado o texto e se ele está visível, e esconda a senha de novo ao enviar o formulário. Use <code>.Current</code> para entrar e <code>.New</code> para criar ou trocar a senha. Assim o gerenciador de senhas do celular sabe se deve preencher ou sugerir uma.',
      access: ['O botão diz “Show password” ou “Hide password”. Mude <code>PASSWORD_SHOW</code> e <code>PASSWORD_HIDE</code> no arquivo para um app em português.', 'O botão fica ao lado do campo, e não por cima, para o TalkBack encontrá-lo. A área de toque é de 48 pontos.', 'O leitor de tela lê o label junto com o campo e, depois, a dica ou o erro.', 'Colar funciona, e os gerenciadores de senha precisam disso.'],
    },
  },
  pie_chart: {
    en: {
      use: 'Show parts of a whole, such as sales by genre. It draws a ring with the total in the center (set <code>hole: false</code> for a filled pie) and lists every part with its share and value below. Stick to two to six parts — group small ones into “Other”, or use a <a href="{root}components/bar_chart/">bar_chart</a> for exact comparisons. Keep a <code>ChartState</code> in your state.',
      access: ['Screen readers read the chart name and total as an image, followed by one button per part (at least 48 points tall) with its name, percentage and value.', 'Tapping a slice or its row highlights that part, dims the others and shows it in the center of the ring; tapping it again clears the selection.', 'Every part is always written out with its name, percentage and value, and colors come from <a href="{root}components/theme/">theme</a>, so nothing depends on color alone.', 'Pass <code>total_name</code> in your language, and change <code>CHART_EMPTY</code> in <code>chart.blood</code> if needed.'],
    },
    pt: {
      use: 'Mostre as partes de um todo, como as vendas por gênero. Ele desenha um anel com o total no centro (passe <code>hole: false</code> para uma pizza fechada) e lista cada parte abaixo com a porcentagem e o valor. Fique entre duas e seis partes — junte as pequenas em “Outros” ou use um <a href="{root}components/bar_chart/">bar_chart</a> para comparações exatas. Guarde um <code>ChartState</code> no seu estado.',
      access: ['O leitor de tela lê o nome do gráfico e o total como uma imagem e, em seguida, um botão por parte (com no mínimo 48 pontos de altura) com o nome, a porcentagem e o valor.', 'Tocar em uma fatia ou na linha dela destaca essa parte, suaviza as outras e a mostra no centro do anel; tocar de novo limpa a seleção.', 'Todas as partes ficam sempre escritas com nome, porcentagem e valor, e as cores vêm do <a href="{root}components/theme/">theme</a>, para nada depender só da cor.', 'Passe <code>total_name</code> no seu idioma e mude <code>CHART_EMPTY</code> em <code>chart.blood</code> se precisar.'],
    },
  },
  progress: {
    en: {
      use: 'Use a progress bar when you know how much of the task is complete, such as a download. The bar animates between values. If the progress is unknown, use a busy <a href="{root}components/button/">button</a> or a <a href="{root}components/skeleton/">skeleton</a>.',
      access: ['Screen readers read the label with the percentage, for example “Download, 40%”.', 'The percentage is part of the accessible name, because Blood Native 0.2.2 has no separate value for it.', 'The bar does not show a number. Add a text next to it if you need one.'],
    },
    pt: {
      use: 'Use a barra quando você sabe quanto da tarefa já foi concluído, como em um download. A barra é animada entre um valor e outro. Se o progresso for desconhecido, use um <a href="{root}components/button/">botão</a> ocupado ou um <a href="{root}components/skeleton/">skeleton</a>.',
      access: ['O leitor de tela lê o label com a porcentagem, por exemplo “Download, 40%”.', 'A porcentagem faz parte do nome acessível, porque o Blood Native 0.2.2 não tem um valor separado para ela.', 'A barra não mostra número. Se precisar de um, coloque um texto ao lado.'],
    },
  },
  radar_chart: {
    en: {
      use: 'Compare one to three items across three to eight axes on the same scale (such as ratings from 0 to 10), starting from zero at the center. Pass the width in <code>RadarLook</code> and keep a <code>ChartState</code> in your state. With more than three series, shapes hide each other — use a <a href="{root}components/bar_chart/">bar_chart</a>.',
      access: ['Screen readers read a summary of each visible shape, then a button for each side with all series values on that axis, and legend checkboxes to show or hide shapes.', 'Tapping a wedge or its side label reads that axis; tapping it again closes the readout.', 'Colors come from <a href="{root}components/theme/">theme</a> and stay distinct for people who do not see every color; hidden legend items have a hollow dot and a line through the name.', 'Empty and summary words are constants at the top of <code>chart.blood</code>.'],
    },
    pt: {
      use: 'Compare de um a três itens em três a oito eixos na mesma escala (como notas de 0 a 10), partindo do zero no centro. Passe a largura em <code>RadarLook</code> e guarde um <code>ChartState</code> no seu estado. Com mais de três séries, as formas se cobrem demais — use um <a href="{root}components/bar_chart/">bar_chart</a>.',
      access: ['O leitor de tela lê um resumo de cada forma visível, depois um botão para cada lado com os valores de todas as séries naquele eixo e as caixas de seleção da legenda para ocultar ou mostrar formas.', 'Tocar em um setor ou no nome do lado lê aquele eixo; tocar de novo fecha a leitura.', 'As cores vêm do <a href="{root}components/theme/">theme</a> e continuam distintas para quem não enxerga todas as cores; séries ocultas ficam com o ponto vazado e o nome riscado.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>.'],
    },
  },
  radio: {
    en: {
      use: 'Use a radio for two to about five options when people should see all of them before choosing. For short options, use <code>chip</code>. For many options, use <code>select</code>. For one option that is on or off, use <code>checkbox</code>. An option can be <code>disabled</code>, and <code>radio_with</code> disables all of them or shows an error.',
      access: ['The whole line can be pressed and is at least 48 points tall.', 'Screen readers read the title and the detail, the radio button role and whether it is chosen. TalkBack also says it after a press.', 'The chosen option has a dot, so it does not depend on color alone.'],
    },
    pt: {
      use: 'Use um radio para duas a cerca de cinco opções, quando a pessoa deve ver todas antes de escolher. Para opções curtas, use <code>chip</code>. Para muitas opções, use <code>select</code>. Para uma opção que liga e desliga, use <code>checkbox</code>. Uma opção pode ficar <code>disabled</code>, e o <code>radio_with</code> desativa todas ou mostra um erro.',
      access: ['A linha inteira aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o título e o detalhe, informa que é um botão de opção e diz se está escolhido. O TalkBack também avisa depois do toque.', 'A opção escolhida tem um ponto, para não depender só da cor.'],
    },
  },
  rating: {
    en: {
      use: 'Use a rating to ask for one to five stars. <code>stars</code> is 0 until there is an answer. To only show the average of many people, write it as a text, such as “4.3 of 5”.',
      access: ['Screen readers read a group of five radio buttons, such as “3 of 5 stars”, and say which one is chosen. TalkBack also says it after a press.', 'A chosen star is filled and the others are only an outline, so it does not depend on color alone.', 'Each star has a touch area of 48 points, and they wrap when there is no room.', 'Change <code>STARS_OF</code> and <code>STARS_UNIT</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use um rating para pedir de uma a cinco estrelas. <code>stars</code> é 0 até haver uma resposta. Para só mostrar a média de muitas pessoas, escreva um texto, como “4,3 de 5”.',
      access: ['O leitor de tela lê um grupo de cinco botões de opção, como “3 of 5 stars”, e diz qual está escolhido. O TalkBack também avisa depois do toque.', 'Uma estrela escolhida é preenchida e as outras têm só o contorno, para não depender só da cor.', 'Cada estrela tem área de toque de 48 pontos, e elas quebram a linha quando falta espaço.', 'Mude <code>STARS_OF</code> e <code>STARS_UNIT</code> no arquivo para um app em português.'],
    },
  },
  scatter_chart: {
    en: {
      use: 'Plot pairs of numbers grouped into colored <code>Cloud</code>s, such as release year and price. Give a dot a positive <code>size</code> to turn it into a bubble whose area reflects a third value (larger bubbles draw behind smaller ones). Neither axis is forced to zero. Pass the width in <code>ScatterLook</code> and keep a <code>ChartState</code> in your state. Best for up to a few hundred dots.',
      access: ['Screen readers read a summary with each visible cloud’s dot count and both axis ranges, then each dot as a button with its title and coordinates, and legend checkboxes to hide or show clouds.', 'Tapping a dot highlights it with an ink border, dims the others and opens its values; touch areas expand halfway to the nearest dot so small dots are easier to press.', 'Colors come from <a href="{root}components/theme/">theme</a> and stay distinct for people who do not see every color; hidden legend items have a hollow dot and a line through the name.', 'Empty and summary words are constants at the top of <code>chart.blood</code>.'],
    },
    pt: {
      use: 'Mostre pares de números agrupados em <code>Cloud</code>s coloridas, como ano de lançamento e preço. Dê um <code>size</code> positivo a um ponto para transformá-lo em uma bolha cuja área representa um terceiro valor (bolhas maiores ficam atrás das menores). Nenhum eixo é forçado a começar no zero. Passe a largura em <code>ScatterLook</code> e guarde um <code>ChartState</code> no seu estado. Funciona bem até algumas centenas de pontos.',
      access: ['O leitor de tela lê um resumo com a quantidade de pontos de cada nuvem visível e a faixa dos dois eixos, depois cada ponto como um botão com título e coordenadas, além das caixas de seleção da legenda.', 'Tocar em um ponto destaca-o com uma borda na cor do texto, suaviza os demais e abre os valores dele; a área de toque se expande até a metade do caminho para o ponto mais próximo.', 'As cores vêm do <a href="{root}components/theme/">theme</a> e continuam distintas para quem não enxerga todas as cores; nuvens ocultas ficam com o ponto vazado e o nome riscado.', 'As palavras do estado vazio e do resumo são constantes no início de <code>chart.blood</code>.'],
    },
  },
  search: {
    en: {
      use: 'Keep the text in your state and filter the list in <code>draw</code>. The button that clears the text sends an empty one. When nothing is found, draw an <code>empty</code>.',
      access: ['The label is the accessible name of the input.', 'The input is at least 48 points tall and grows with the system text size.', 'The button says “Clear”. Change <code>SEARCH_CLEAR</code> in the file for an app in another language.', 'The number of results is not announced. Show it as a text above the list.'],
    },
    pt: {
      use: 'Guarde o texto no seu estado e filtre a lista no <code>draw</code>. O botão que limpa a busca envia um texto vazio. Quando nada for encontrado, desenhe um <code>empty</code>.',
      access: ['O label é o nome acessível do campo.', 'O campo tem no mínimo 48 pontos de altura e acompanha o tamanho de texto do sistema.', 'O botão diz “Clear”. Mude <code>SEARCH_CLEAR</code> no arquivo para um app em português.', 'O número de resultados não é anunciado. Mostre-o em um texto acima da lista.'],
    },
  },
  select: {
    en: {
      use: 'Draw <code>select</code> in the form and <code>select_sheet</code> in a <code>v.stack</code>, after the <code>v.screen</code> it covers, only while your state says it is open. Set the choice and close the list in the same step of your <code>on</code>. The list is a <a href="{root}components/sheet/">sheet</a>. For a few options, use <code>radio</code>, and for a very long list <a href="{root}components/combobox/">combobox</a>. <code>select_with</code> can be disabled or show an error.',
      access: ['The field is at least 48 points tall. Screen readers read it as a button with its label and value.', 'Each option is a radio button for screen readers, which say whether it is chosen.', 'The chosen option has a check mark, so it does not depend on color alone.'],
    },
    pt: {
      use: 'Desenhe o <code>select</code> no formulário e o <code>select_sheet</code> em um <code>v.stack</code>, depois da <code>v.screen</code> que ele cobre, somente enquanto o seu estado indicar que ele está aberto. Defina a escolha e feche a lista no mesmo passo do seu <code>on</code>. A lista é um <a href="{root}components/sheet/">sheet</a>. Para poucas opções, use <code>radio</code>, e para uma lista muito longa, <a href="{root}components/combobox/">combobox</a>. O <code>select_with</code> pode ficar desativado ou mostrar um erro.',
      access: ['O campo tem no mínimo 48 pontos de altura. O leitor de tela o lê como um botão, com o label e o valor.', 'Cada opção é um botão de opção para o leitor de tela, que diz se está escolhida.', 'A opção escolhida tem um sinal de visto, para não depender só da cor.'],
    },
  },
  sheet: {
    en: {
      use: 'Draw the sheet inside a <code>v.stack</code>, after the <code>v.screen</code> it covers, only while your state says it is open. If the app has a tab bar, use the stack around the bar, and the sheet covers it too. The header stays in place while the content scrolls.',
      extra: '<p class="note">In a browser, only the button closes the sheet: a tap outside and pulling it down do not work there. Both work on Android. iOS has not been tested.</p>',
      access: ['Screen readers read the title as a heading.', 'The sheet closes with its button, a tap outside, a pull on the header and the Android back button.', 'The touch area of the close button is 48 points.', 'The button says “Close”. Change <code>CLOSE_LABEL</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Desenhe o sheet dentro de um <code>v.stack</code>, depois da <code>v.screen</code> que ele cobre, somente enquanto o seu estado indicar que ele está aberto. Se o app tem barra de abas, use a pilha que fica em volta dela, e o sheet cobre a barra também. O cabeçalho fica fixo enquanto o conteúdo rola.',
      extra: '<p class="note">No navegador, só o botão fecha o sheet: tocar fora e puxar para baixo não funcionam ali. No Android, os dois funcionam. O iOS ainda não foi testado.</p>',
      access: ['O leitor de tela lê o título como um cabeçalho.', 'O sheet fecha pelo botão, com um toque fora dele, ao puxar o cabeçalho para baixo e com o botão voltar do Android.', 'A área de toque do botão de fechar tem 48 pontos.', 'O botão diz “Close”. Mude <code>CLOSE_LABEL</code> no arquivo para um app em português.'],
    },
  },
  skeleton: {
    en: {
      use: 'Give each shape the size of the content it replaces, so the layout does not move when the content arrives. Wrap the shapes in <code>skeletons</code> and remove them when loading ends, because the animation redraws the page on every frame.',
      access: ['Screen readers read the label of <code>skeletons</code>, for example “Loading records”, and skip the shapes.', 'The shapes do not animate when “Reduce motion” is on.'],
    },
    pt: {
      use: 'Dê a cada forma o tamanho do conteúdo que ela substitui, para que o layout não se mova quando o conteúdo chegar. Coloque as formas em <code>skeletons</code> e remova-as quando o carregamento terminar, porque a animação redesenha a página a cada quadro.',
      access: ['O leitor de tela lê o label de <code>skeletons</code>, por exemplo “Carregando discos”, e ignora as formas.', 'As formas não são animadas quando a opção de reduzir movimento está ativada.'],
    },
  },
  slider: {
    en: {
      use: 'Use a slider when the place in a range matters more than the exact number, such as a volume. For an exact number, use <code>stepper</code> or <code>field</code>. Pass the width it is drawn with: Blood Native does not tell it. Choose a <code>step</code> that gets from end to end in about 20 presses of the buttons.',
      access: ['The two buttons do the same as dragging, for people who cannot drag and for screen readers.', 'Screen readers read what a button does, the label and the value, for example “Increase, Volume, 40%”. After a press, TalkBack reads the new value. They do not read the line as a slider, because Blood Native 0.2.2 has no gesture for it.', 'The buttons have a touch area of 48 points, and the line can be dragged anywhere on a height of 48.', 'The low end is on the left in every language.', 'Change <code>SLIDER_LESS</code> and <code>SLIDER_MORE</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use um slider quando o lugar em uma faixa importa mais do que o número exato, como um volume. Para um número exato, use <code>stepper</code> ou <code>field</code>. Passe a largura com que ele é desenhado, porque o Blood Native não a informa. Escolha um <code>step</code> que vá de uma ponta à outra em cerca de 20 toques nos botões.',
      access: ['Os dois botões fazem o mesmo que arrastar, para quem não consegue arrastar e para o leitor de tela.', 'O leitor de tela lê o que o botão faz, o label e o valor, por exemplo “Increase, Volume, 40%”. Depois do toque, o TalkBack lê o novo valor. O leitor não lê a linha como um controle deslizante, porque o Blood Native 0.2.2 não tem um gesto para isso.', 'Os botões têm área de toque de 48 pontos, e a linha pode ser arrastada em qualquer ponto de uma altura de 48.', 'O menor valor fica à esquerda em todos os idiomas.', 'Mude <code>SLIDER_LESS</code> e <code>SLIDER_MORE</code> no arquivo para um app em português.'],
    },
  },
  sortable: {
    en: {
      use: 'Keep a <code>Sort</code> and the list in your state, and give each row a <code>key</code> that stays the same when it moves. <code>settle</code> does the rest: it moves a dropped row in your list and gives back the <code>Sort</code> to keep. The page does not scroll during a drag, so in a list longer than the screen, tap one grip, scroll, and tap the other.',
      access: ['Nobody has to drag: a tap on a grip picks its row up, and a tap on another grip puts it there. Screen readers do the same.', 'TalkBack reads each step, such as “Water the plants, dropped. Position 2 of 4.” For VoiceOver, give <code>said</code> to <code>cmds.announce</code> if your Blood Native has it. Version 0.2.2 does not.', 'The grips are 48 points wide and tall.', 'With reduced motion on, the rows change places without an animation.', 'The texts are constants at the top of the file. Change them for an app in another language.'],
    },
    pt: {
      use: 'Guarde um <code>Sort</code> e a lista no seu estado, e dê a cada linha uma <code>key</code> que não mude quando ela se move. O <code>settle</code> faz o resto: move na sua lista a linha que foi solta e devolve o <code>Sort</code> a guardar. A página não rola enquanto se arrasta. Em uma lista maior que a tela, toque em uma alça, role e toque na outra.',
      access: ['Ninguém precisa arrastar: um toque em uma alça pega a linha, e um toque em outra alça a coloca ali. Com o leitor de tela é igual.', 'O TalkBack lê cada etapa, como “Water the plants, dropped. Position 2 of 4.” Para o VoiceOver, passe <code>said</code> para <code>cmds.announce</code>, se o seu Blood Native tiver. A versão 0.2.2 não tem.', 'As alças têm 48 pontos de largura e de altura.', 'Com a redução de movimento ligada, as linhas trocam de lugar sem animação.', 'Os textos são constantes no início do arquivo. Mude-os para um app em português.'],
    },
  },
  sparkline: {
    en: {
      use: 'Show a quick trend without axes or interaction, such as inside a list row or beside a number. Set <code>bars: true</code> in <code>SparkLook</code> for tiny zero-based bars with the last value highlighted, and use <code>GAP</code> to break the line. For a big number with a change percentage and a sparkline together, use <a href="{root}components/stat/">stat</a>.',
      access: ['Screen readers read one image with <code>label</code> and the lowest, highest and last value formatted by <code>shown</code>.', 'If the same figures are already written in the row, give the whole row one accessible label so they are not repeated.', 'Change <code>CHART_EMPTY</code>, <code>CHART_LOWEST</code>, <code>CHART_HIGHEST</code> and <code>CHART_LAST</code> in <code>chart.blood</code> for an app in another language.'],
    },
    pt: {
      use: 'Mostre uma tendência rápida sem eixos nem interação, como em uma linha de lista ou ao lado de um número. Passe <code>bars: true</code> em <code>SparkLook</code> para barras pequenas a partir do zero com o último valor em destaque, e use <code>GAP</code> para interromper a linha. Para um número grande com variação em porcentagem e sparkline juntos, use <a href="{root}components/stat/">stat</a>.',
      access: ['O leitor de tela lê uma imagem com <code>label</code> e os valores mínimo, máximo e último formatados por <code>shown</code>.', 'Se os mesmos números já estiverem escritos na linha, dê um único label à linha inteira para não repeti-los.', 'Mude <code>CHART_EMPTY</code>, <code>CHART_LOWEST</code>, <code>CHART_HIGHEST</code> e <code>CHART_LAST</code> em <code>chart.blood</code> para um app em português.'],
    },
  },
  stat: {
    en: {
      use: 'Highlight a key number with its <code>name</code>, an optional percentage <code>change</code>, a <code>note</code> such as “since November”, and trend <code>values</code> drawn as a sparkline. Set <code>less_is_good: true</code> when a drop is good, such as waiting time or errors. It has no box of its own: put it in a <a href="{root}components/card/">card</a> or lay several side by side.',
      access: ['Screen readers read one label with the name, value, direction (“up” or “down”), percentage and note, and skip the decorative sparkline.', 'An arrow (<code>↑</code> or <code>↓</code>) always accompanies the color of the change, so direction does not depend on green and red alone.', 'Change <code>STAT_UP</code> and <code>STAT_DOWN</code> at the top of the file for an app in another language.'],
    },
    pt: {
      use: 'Destaque um número importante com o <code>name</code>, uma variação percentual opcional em <code>change</code>, uma <code>note</code> como “desde novembro” e <code>values</code> desenhados como sparkline. Passe <code>less_is_good: true</code> quando cair for bom, como tempo de espera ou erros. Ele não tem caixa própria: coloque em um <a href="{root}components/card/">card</a> ou vários lado a lado.',
      access: ['O leitor de tela lê um só texto com o nome, o valor, a direção (“up” ou “down”), a porcentagem e a nota, e ignora a sparkline decorativa.', 'Uma seta (<code>↑</code> ou <code>↓</code>) acompanha sempre a cor da variação, para a direção não depender só de verde e vermelho.', 'Mude <code>STAT_UP</code> e <code>STAT_DOWN</code> no início do arquivo para um app em português.'],
    },
  },
  stepper: {
    en: {
      use: 'Use a stepper for a small whole number, such as tickets or people. For a number that people would rather type, use <code>field</code> with a number keyboard.',
      access: ['Both buttons have a touch area of 48 points.', 'Screen readers read what the button does, the label and the current value, for example “Increase, Tickets, 2”. After a press, TalkBack reads the new value.', 'At the limit, the button is disabled and sends nothing.', 'The buttons say “Decrease” and “Increase”. Change <code>STEP_LESS</code> and <code>STEP_MORE</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use um stepper para um número inteiro pequeno, como ingressos ou pessoas. Para um número que é mais fácil digitar, use <code>field</code> com teclado numérico.',
      access: ['Os dois botões têm área de toque de 48 pontos.', 'O leitor de tela lê o que o botão faz, o label e o valor atual, por exemplo “Increase, Tickets, 2”. Depois do toque, o TalkBack lê o novo valor.', 'No limite, o botão fica desativado e não envia nada.', 'Os botões dizem “Decrease” e “Increase”. Mude <code>STEP_LESS</code> e <code>STEP_MORE</code> no arquivo para um app em português.'],
    },
  },
  steps: {
    en: {
      use: 'Use steps at the top of a process with a few pages, such as signing up or paying. It only shows the place: go on and back with buttons. For how much of a download is complete, use <code>progress</code>.',
      access: ['Screen readers read one text, such as “Step 2 of 4, Payment”. TalkBack also reads it when the step changes on the same page.', 'The steps to come are thinner, and the place is written, so it does not depend on color alone.', 'Change <code>STEPS_WORD</code> and <code>STEPS_OF</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use steps no topo de um processo com algumas páginas, como um cadastro ou um pagamento. Ele só mostra o lugar: avance e volte com botões. Para a parte concluída de um download, use <code>progress</code>.',
      access: ['O leitor de tela lê um texto só, como “Step 2 of 4, Payment”. O TalkBack também o lê quando a etapa muda na mesma página.', 'As próximas etapas são mais finas e o lugar está escrito, para não depender só da cor.', 'Mude <code>STEPS_WORD</code> e <code>STEPS_OF</code> no arquivo para um app em português.'],
    },
  },
  tabs: {
    en: {
      use: 'Use tabs to switch between two to four views of the same content, and draw the open view below them. For filters, use <code>chip</code>. For the tab bar of the app, use <code>v.tabs</code> from Blood Native.',
      access: ['Each tab is at least 48 points tall.', 'Screen readers read the title and whether the tab is selected. TalkBack also says that it is a tab.', 'The open tab has a thicker line, so it does not depend on color alone.', 'Tabs wrap onto a new line when large text does not fit.'],
    },
    pt: {
      use: 'Use tabs para alternar entre duas a quatro visões do mesmo conteúdo e desenhe a que está aberta logo abaixo. Para filtros, use <code>chip</code>. Para a barra de abas do app, use o <code>v.tabs</code> do Blood Native.',
      access: ['Cada aba tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o título e diz se a aba está selecionada. O TalkBack também informa que é uma aba.', 'A aba aberta tem uma linha mais grossa, para não depender só da cor.', 'As abas passam para a linha seguinte quando o texto grande não cabe.'],
    },
  },
  textarea: {
    en: {
      use: 'Use a textarea for a text of more than one line, such as a review. For one line, use <code>field</code>. A text over the limit is not cut, because nobody sees what a paste has lost. Check <code>rubro.text_count</code> before you send it.',
      access: ['Screen readers read the label, the hint or error, and the count, such as “12 of 200 characters”.', 'Over the limit, the count is bold and red, and on Android it is marked to be read when it changes.', 'The input is at least 120 points tall and grows with its text.', 'Change <code>TEXTAREA_OF</code> and <code>TEXTAREA_UNIT</code> in the file for an app in another language.'],
    },
    pt: {
      use: 'Use um textarea para um texto de mais de uma linha, como uma avaliação. Para uma linha, use <code>field</code>. Um texto acima do limite não é cortado, porque ninguém percebe o que se perdeu ao colar. Confira <code>rubro.text_count</code> antes de enviar.',
      access: ['O leitor de tela lê o label, a dica ou o erro e a contagem, como “12 of 200 characters”.', 'Acima do limite, a contagem fica em negrito e vermelha, e no Android é marcada para ser lida quando muda.', 'O campo tem no mínimo 120 pontos de altura e cresce com o texto.', 'Mude <code>TEXTAREA_OF</code> e <code>TEXTAREA_UNIT</code> no arquivo para um app em português.'],
    },
  },
  theme: {
    en: {
      use: 'The other components copy this file and take their look from it. Call <code>rubro.theme(v.env.dark)</code> to use the same look in your own views. The page of <a href="{root}theming/">themes</a> writes this file for you.',
      access: ['The text on <code>accent</code>, and <code>ink</code>, <code>soft</code> and <code>danger</code> on every surface, have a contrast ratio of at least 4.5:1 in both modes. <code>accent</code>, <code>rim</code> and the colors of charts have at least 3:1 on the page and on a card.', '<code>rubro theme</code> keeps this for any color. Check it yourself when you change the file by hand.'],
    },
    pt: {
      use: 'Os outros componentes copiam este arquivo e tiram a aparência dele. Chame <code>rubro.theme(v.env.dark)</code> para usar a mesma aparência nas suas views. A página de <a href="{root}theming/">temas</a> escreve este arquivo para você.',
      access: ['O texto sobre <code>accent</code>, e <code>ink</code>, <code>soft</code> e <code>danger</code> sobre todas as superfícies, têm contraste de no mínimo 4,5:1 nos dois modos. <code>accent</code>, <code>rim</code> e as cores dos gráficos têm no mínimo 3:1 sobre a página e sobre um card.', 'O <code>rubro theme</code> garante isso para qualquer cor. Confira você mesmo quando mudar o arquivo à mão.'],
    },
  },
  toast: {
    en: {
      use: 'Use a toast to confirm an action that has finished, such as saving a record. Draw it always, last and outside the scrolling view. Do not use it for errors that need a response, because it closes by itself.',
      access: ['TalkBack reads a new toast. VoiceOver does not, because Blood Native 0.2.2 has no function for it. Show important information on the page too.', 'Longer messages stay open longer. A tap closes the toast.', 'The toast is placed above the keyboard and the bottom edge of the screen.'],
    },
    pt: {
      use: 'Use um toast para confirmar uma ação concluída, como salvar um disco. Desenhe-o sempre, por último e fora da área que rola. Não o use para erros que exigem uma resposta, porque ele fecha sozinho.',
      access: ['O TalkBack lê um toast novo. O VoiceOver não, porque o Blood Native 0.2.2 não tem uma função para isso. Mostre as informações importantes também na página.', 'Mensagens mais longas ficam mais tempo na tela. Um toque fecha o toast.', 'O toast fica acima do teclado e da borda inferior da tela.'],
    },
  },
  tone: {
    en: {
      use: '<code>badge</code> and <code>banner</code> copy this file. Call <code>rubro.tone(.Success, v.env.dark)</code> to use the same colors in your own views. To change them, edit the values in the file.',
      access: ['Each <code>ink</code> has a contrast ratio of at least 4.5:1 on its <code>back</code> in both modes.', 'Color alone does not say a status. Add a text or an icon.'],
    },
    pt: {
      use: '<code>badge</code> e <code>banner</code> copiam este arquivo. Chame <code>rubro.tone(.Success, v.env.dark)</code> para usar as mesmas cores nas suas views. Para mudar as cores, edite os valores no arquivo.',
      access: ['Cada <code>ink</code> tem contraste de no mínimo 4,5:1 sobre o seu <code>back</code> nos dois modos.', 'A cor sozinha não informa um status. Acrescente um texto ou um ícone.'],
    },
  },
}

// The meaning of every parameter, value and field, in English and Portuguese.
// `function.parameter` comes before a plain `parameter`.
export const meanings = {
  v: ['The view the component is drawn in.', 'A view em que o componente é desenhado.'],
  key: ['A name that is unique among the children of the view.', 'Um nome único entre os filhos da view.'],
  msg: ['The message sent to <code>on</code> when it is pressed.', 'A mensagem enviada ao <code>on</code> quando ele é tocado.'],
  body: ['Draws the content.', 'Desenha o conteúdo.'],
  label: ['The visible text.', 'O texto visível.'],
  text: ['The visible text.', 'O texto visível.'],
  title: ['The main text.', 'O texto principal.'],
  detail: ['The secondary text below the title. Empty hides it.', 'O texto secundário, abaixo do título. Vazio, não aparece.'],

  'avatar.name': ['The name of the person. It provides the initials and the accessible name.', 'O nome da pessoa. Dele vêm as iniciais e o nome acessível.'],
  'avatar.picture': ['The address of the picture. Empty shows only the initials.', 'O endereço da foto. Vazio, mostra só as iniciais.'],
  'avatar.size': ['The diameter in points.', 'O diâmetro em pontos.'],

  kind: ['The style of the button.', 'O estilo do botão.'],
  state: ['Whether the button is ready, busy or disabled.', 'Se o botão está pronto, ocupado ou desativado.'],
  'ButtonKind.Primary': ['The main action of a screen.', 'A ação principal da tela.'],
  'ButtonKind.Soft': ['Any other action.', 'As demais ações.'],
  'ButtonKind.Outline': ['A quieter action, with only a border.', 'Uma ação com menos destaque, só com borda.'],
  'ButtonKind.Plain': ['The quietest action, with only text.', 'A ação com menos destaque, só com texto.'],
  'ButtonKind.Danger': ['An action that cannot be undone, such as deleting.', 'Uma ação que não pode ser desfeita, como apagar.'],
  'ButtonState.Ready': ['Can be pressed.', 'Aceita o toque.'],
  'ButtonState.Busy': ['Shows a spinner and cannot be pressed.', 'Mostra um indicador de carregamento e não aceita o toque.'],
  'ButtonState.Disabled': ['Cannot be pressed.', 'Não aceita o toque.'],

  'card_header.title': ['The title, announced as a heading.', 'O título, anunciado como cabeçalho.'],
  'card_header.text': ['The text below the title. Empty hides it.', 'O texto abaixo do título. Vazio, não aparece.'],
  'card_footer.body': ['Draws the buttons.', 'Desenha os botões.'],
  'card_button.label': ['The accessible name. Screen readers read it instead of the content.', 'O nome acessível. O leitor de tela o lê no lugar do conteúdo.'],

  'chip.selected': ['Whether the chip is selected.', 'Se o chip está selecionado.'],
  'chips.body': ['Draws the chips.', 'Desenha os chips.'],

  'checkbox.on': ['Whether the box is checked.', 'Se a caixa está marcada.'],
  'checkbox.send': ['Receives the new value and returns the message to send.', 'Recebe o valor novo e devolve a mensagem a enviar.'],

  'dialog.title': ['The question.', 'A pergunta.'],
  'dialog.text': ['What happens next, below the title. Empty hides it.', 'O que acontece em seguida, abaixo do título. Vazio, não aparece.'],
  'dialog.close': ['The message sent by the Android back button. Use the same one as the button that cancels.', 'A mensagem enviada pelo botão voltar do Android. Use a mesma do botão de cancelar.'],
  'dialog.buttons': ['Draws the buttons, one below the other.', 'Desenha os botões, um abaixo do outro.'],

  'field.label': ['The text above the input, also used as its accessible name.', 'O texto acima do campo, usado também como nome acessível.'],
  'field.value': ['The current text of the input.', 'O texto atual do campo.'],
  'field.note': ['The hint or error below the input.', 'A dica ou o erro abaixo do campo.'],
  'field.input': ['The <code>native.Field</code> options, such as the keyboard type, the placeholder or a password.', 'As opções de <code>native.Field</code>, como tipo de teclado, placeholder ou senha.'],
  'field.send': ['Receives the new text and returns the message to send.', 'Recebe o texto novo e devolve a mensagem a enviar.'],
  'FieldNote.None': ['No note.', 'Sem nota.'],
  'FieldNote.Hint(str)': ['A help text.', 'Um texto de ajuda.'],
  'FieldNote.Error(str)': ['An error message, shown with an exclamation mark.', 'Uma mensagem de erro, exibida com um ponto de exclamação.'],

  'item_switch.on': ['Whether the switch is on.', 'Se a chave está ligada.'],
  'item_switch.send': ['Receives the new value and returns the message to send.', 'Recebe o valor novo e devolve a mensagem a enviar.'],

  'progress.label': ['The accessible name of the task. The percentage is added to it.', 'O nome acessível da tarefa. A porcentagem é acrescentada a ele.'],
  'progress.share': ['The completed part, from 0 to 1.', 'A parte concluída, de 0 a 1.'],

  'sheet.title': ['The title in the header.', 'O título do cabeçalho.'],
  'sheet.close': ['The message sent when the user closes the sheet.', 'A mensagem enviada quando a pessoa fecha o sheet.'],

  'skeletons.label': ['The accessible name, such as “Loading records”.', 'O nome acessível, como “Carregando discos”.'],
  'skeletons.body': ['Draws the shapes.', 'Desenha as formas.'],
  'skeleton.shape': ['The size and, optionally, the corner radius. The default radius is 6.', 'O tamanho e, se quiser, o raio dos cantos. O raio padrão é 6.'],
  'skeleton_text.lines': ['The number of text lines.', 'O número de linhas de texto.'],

  'tabs.titles': ['The titles, in order.', 'Os títulos, em ordem.'],
  'tabs.open': ['The position of the open tab, from 0.', 'A posição da aba aberta, a partir de 0.'],
  'tabs.send': ['Receives the position of the pressed tab and returns the message to send.', 'Recebe a posição da aba tocada e devolve a mensagem a enviar.'],

  'theme.dark': ['Whether to return the theme of dark mode. Pass <code>v.env.dark</code>.', 'Se devolve o tema do modo escuro. Passe <code>v.env.dark</code>.'],
  LIGHT: ['The theme of light mode.', 'O tema do modo claro.'],
  DARK: ['The theme of dark mode.', 'O tema do modo escuro.'],
  'Theme.accent': ['The main color, used for primary buttons and selected chips.', 'A cor principal, usada em botões primários e chips selecionados.'],
  'Theme.on_accent': ['Text and icons on <code>accent</code>.', 'Texto e ícones sobre <code>accent</code>.'],
  'Theme.page': ['The background of a screen.', 'O fundo da tela.'],
  'Theme.card': ['The background of cards and inputs.', 'O fundo de cards e campos.'],
  'Theme.fill': ['The background of soft buttons and unselected chips.', 'O fundo de botões secundários e chips não selecionados.'],
  'Theme.line': ['Borders and dividers.', 'Bordas e divisórias.'],
  'Theme.ink': ['The main text color.', 'A cor do texto principal.'],
  'Theme.soft': ['The secondary text color.', 'A cor do texto secundário.'],
  'Theme.danger': ['Errors and destructive actions.', 'Erros e ações destrutivas.'],
  'Theme.rim': ['The outline of an input.', 'O contorno de um campo.'],
  'Theme.edge': ['The outline of a card and of a window.', 'O contorno de um card e de uma janela.'],
  'Theme.edge_width': ['How thick that outline is. 0 shows none.', 'A espessura desse contorno. Com 0, ele não aparece.'],
  'Theme.round': ['How round the corners are. 0 is square, 1 is the look of Rubro, and 2 is twice as round.', 'Quanto os cantos são redondos. 0 é reto, 1 é a aparência do Rubro, e 2 é duas vezes mais redondo.'],
  'Theme.chart': ['The colors of a chart after <code>accent</code>, in order.', 'As cores de um gráfico depois de <code>accent</code>, em ordem.'],

  'toast.text': ['The message. Empty shows no toast.', 'A mensagem. Vazio, o toast não aparece.'],
  'toast.gone': ['The message sent when the toast closes. Clear the text when you receive it.', 'A mensagem enviada quando o toast fecha. Limpe o texto ao recebê-la.'],
  'toast_time.sub': ['The <code>sub</code> that your <code>App.listen</code> gets.', 'O <code>sub</code> que o seu <code>App.listen</code> recebe.'],
  'toast_time.gone': ['The same message as in <code>toast</code>.', 'A mesma mensagem do <code>toast</code>.'],

  'editable.label': ['The accessible name, which is not visible.', 'O nome acessível, que não aparece na tela.'],
  'editable.edit': ['The text and what was typed so far, kept in your state.', 'O texto e o que foi digitado até agora, guardados no seu estado.'],
  'editable.error': ['What is wrong with a text you did not take. Empty shows nothing.', 'O que há de errado com um texto que você não aceitou. Vazio, nada aparece.'],
  'editable.send': ['Receives the new <code>Edit</code> and returns the message to send.', 'Recebe o <code>Edit</code> novo e devolve a mensagem a enviar.'],
  'Edit.text': ['The text that was taken.', 'O texto aceito.'],
  'modal.look': ['The style of the window, such as its <code>padding</code> or <code>max_width</code>.', 'O estilo da janela, como <code>padding</code> ou <code>max_width</code>.'],
  'modal.close': ['The message sent by the Android back button and by a tap beside the window.', 'A mensagem enviada pelo botão voltar do Android e por um toque fora da janela.'],
  'modal_title.look': ['A style that changes the title.', 'Um estilo que muda o título.'],
  'sortable.rows': ['The rows, in order.', 'As linhas, em ordem.'],
  'sortable.sort': ['What is happening to the list, kept in your state.', 'O que está acontecendo com a lista, guardado no seu estado.'],
  'sortable.send': ['Receives the new <code>Sort</code> and returns the message to send.', 'Recebe o <code>Sort</code> novo e devolve a mensagem a enviar.'],
  'sortable.draw': ['Draws the inside of the row at a position.', 'Desenha o conteúdo da linha em uma posição.'],
  'Edit.draft': ['What is typed now, or <code>.None</code> when nobody types.', 'O que está sendo digitado, ou <code>.None</code> quando ninguém digita.'],
  'SortSize.key': ['The key of the row.', 'A chave da linha.'],
  'SortSize.height': ['The height in points.', 'A altura em pontos.'],
  'SortDrop.from': ['The old position, from 0.', 'A posição antiga, a partir de 0.'],
  'SortDrop.to': ['The new position, from 0.', 'A posição nova, a partir de 0.'],
  'Sort.row': ['The key of the row that was picked up. Empty if there is none.', 'A chave da linha que foi pega. Vazio, nenhuma.'],
  'Sort.held': ['Whether a finger is on a grip. The page then does not scroll.', 'Se há um dedo em uma alça. Nesse caso a página não rola.'],
  'Sort.moving': ['Whether the row follows the finger.', 'Se a linha acompanha o dedo.'],
  'Sort.far': ['How far the finger went, in points.', 'Quanto o dedo andou, em pontos.'],
  'Sort.drop': ['The move of a row that was just dropped. <code>settle</code> uses it.', 'O movimento da linha que acabou de ser solta. O <code>settle</code> o usa.'],
  'Sort.said': ['What happened last, in words, for screen readers.', 'A última coisa que aconteceu, em palavras, para o leitor de tela.'],
  'Sort.sizes': ['The heights of the rows. The list measures them.', 'As alturas das linhas. A própria lista as mede.'],
  'Sort.settle.s': ['What <code>send</code> gave you.', 'O que o <code>send</code> entregou.'],
  'Sort.settle.items': ['Your list, in the same order as the rows.', 'A sua lista, na mesma ordem das linhas.'],
  'SortRow.key': ['A name that stays the same when the row moves.', 'Um nome que não muda quando a linha se move.'],
  'SortRow.name': ['What a screen reader calls the row.', 'Como o leitor de tela chama a linha.'],
  'move_row.items': ['The list to change.', 'A lista a alterar.'],
  'move_row.from': ['The old position, from 0.', 'A posição antiga, a partir de 0.'],
  'move_row.to': ['The new position, from 0.', 'A posição nova, a partir de 0.'],

  'accordion.open': ['Whether the content is visible.', 'Se o conteúdo está visível.'],
  'badge.kind': ['The status, which sets the colors.', 'O status, que define as cores.'],
  'badge_count.count': ['The number. 0 shows nothing.', 'O número. Com 0, nada aparece.'],
  'badge_count.label': ['The accessible name, such as “3 new messages”.', 'O nome acessível, como “3 mensagens novas”.'],
  'banner.kind': ['The status, which sets the colors and the icon.', 'O status, que define as cores e o ícone.'],
  'banner.text': ['The text below the title. Empty hides it.', 'O texto abaixo do título. Vazio, não aparece.'],
  'banner.body': ['Draws what comes below the text, such as a button.', 'Desenha o que vem abaixo do texto, como um botão.'],
  'empty.what': ['The icon in the circle.', 'O ícone dentro do círculo.'],
  'empty.title': ['What is missing, announced as a heading.', 'O que falta, anunciado como cabeçalho.'],
  'empty.text': ['The text below the title. Empty hides it.', 'O texto abaixo do título. Vazio, não aparece.'],
  'empty.body': ['Draws what to do next, such as a button.', 'Desenha o que fazer em seguida, como um botão.'],
  'group.title': ['The title above the box, announced as a heading. Empty hides it.', 'O título acima da caixa, anunciado como cabeçalho. Vazio, não aparece.'],
  'group.body': ['Draws the lines and the dividers.', 'Desenha as linhas e as divisórias.'],
  'icon.what': ['Which icon.', 'Qual ícone.'],
  'icon.size': ['The width and height in points.', 'A largura e a altura em pontos.'],
  'icon.color': ['The color of the lines.', 'A cor dos traços.'],
  'icon_button.what': ['Which icon.', 'Qual ícone.'],
  'icon_button.label': ['The accessible name, which is not visible.', 'O nome acessível, que não aparece na tela.'],
  'Icon.Bell': ['Notifications.', 'Notificações.'],
  'Icon.Calendar': ['A date.', 'Uma data.'],
  'Icon.Check': ['Chosen or done.', 'Escolhido ou concluído.'],
  'Icon.Close': ['Closes or clears.', 'Fecha ou limpa.'],
  'Icon.Down': ['Opens what is below.', 'Abre o que está abaixo.'],
  'Icon.Edit': ['Changes something.', 'Edita algo.'],
  'Icon.Error': ['An error.', 'Um erro.'],
  'Icon.Eye': ['Shows something hidden.', 'Mostra algo oculto.'],
  'Icon.EyeOff': ['Hides something.', 'Oculta algo.'],
  'Icon.Heart': ['A favorite.', 'Um favorito.'],
  'Icon.Home': ['The first page.', 'A página inicial.'],
  'Icon.Info': ['Information.', 'Informação.'],
  'Icon.Lock': ['Private or locked.', 'Privado ou bloqueado.'],
  'Icon.Menu': ['Opens a menu.', 'Abre um menu.'],
  'Icon.Minus': ['Takes one away.', 'Diminui.'],
  'Icon.More': ['More actions.', 'Mais ações.'],
  'Icon.Pause': ['Pauses.', 'Pausa.'],
  'Icon.Play': ['Plays.', 'Reproduz.'],
  'Icon.Plus': ['Adds.', 'Adiciona.'],
  'Icon.Search': ['Searches.', 'Busca.'],
  'Icon.Settings': ['Settings.', 'Ajustes.'],
  'Icon.Share': ['Shares.', 'Compartilha.'],
  'Icon.Star': ['A rating.', 'Uma avaliação.'],
  'Icon.Success': ['Something went well.', 'Algo deu certo.'],
  'Icon.Trash': ['Deletes.', 'Apaga.'],
  'Icon.Up': ['Closes what is below.', 'Fecha o que está abaixo.'],
  'Icon.User': ['A person or an account.', 'Uma pessoa ou uma conta.'],
  'Icon.Warning': ['Needs attention.', 'Precisa de atenção.'],
  'item_value.value': ['The current value, at the end of the row.', 'O valor atual, no fim da linha.'],
  'item_text.value': ['The value at the end of the row.', 'O valor no fim da linha.'],
  'radio.label': ['The question above the options.', 'A pergunta acima das opções.'],
  'radio.options': ['The options, in order.', 'As opções, em ordem.'],
  'radio.picked': ['The position of the chosen option, from 0, or <code>.None</code>.', 'A posição da opção escolhida, a partir de 0, ou <code>.None</code>.'],
  'radio.send': ['Receives the position of the pressed option, from 0, and returns the message to send.', 'Recebe a posição da opção tocada, a partir de 0, e devolve a mensagem a enviar.'],
  'search.label': ['The accessible name, visible while the input is empty.', 'O nome acessível, visível enquanto o campo está vazio.'],
  'search.value': ['The current text.', 'O texto atual.'],
  'search.send': ['Receives the new text and returns the message to send.', 'Recebe o texto novo e devolve a mensagem a enviar.'],
  'select.label': ['The text above the field.', 'O texto acima do campo.'],
  'select.value': ['The chosen option. Empty shows <code>hint</code>.', 'A opção escolhida. Vazio, mostra <code>hint</code>.'],
  'select.hint': ['The text visible before there is a choice.', 'O texto visível antes de haver uma escolha.'],
  'select.msg': ['The message that opens the list.', 'A mensagem que abre a lista.'],
  'select_sheet.title': ['The title of the list.', 'O título da lista.'],
  'select_sheet.options': ['The options, in order.', 'As opções, em ordem.'],
  'select_sheet.picked': ['The position of the chosen option, from 0, or <code>.None</code>.', 'A posição da opção escolhida, a partir de 0, ou <code>.None</code>.'],
  'select_sheet.close': ['The message sent when the user closes the list without choosing.', 'A mensagem enviada quando a pessoa fecha a lista sem escolher.'],
  'select_sheet.send': ['Receives the position of the pressed option, from 0, and returns the message to send.', 'Recebe a posição da opção tocada, a partir de 0, e devolve a mensagem a enviar.'],
  'stepper.value': ['The current number.', 'O número atual.'],
  'stepper.low': ['The smallest number.', 'O menor número.'],
  'stepper.high': ['The largest number.', 'O maior número.'],
  'stepper.send': ['Receives the new number and returns the message to send.', 'Recebe o número novo e devolve a mensagem a enviar.'],
  'tone.kind': ['The status.', 'O status.'],
  'tone.dark': ['Whether to return the dark colors. Pass <code>v.env.dark</code>.', 'Se devolve as cores do modo escuro. Passe <code>v.env.dark</code>.'],
  'Tone.Neutral': ['Information without a status.', 'Informação sem status.'],
  'Tone.Success': ['Something went well.', 'Algo deu certo.'],
  'Tone.Warning': ['Needs attention soon.', 'Precisa de atenção em breve.'],
  'Tone.Danger': ['An error.', 'Um erro.'],
  'ToneColors.ink': ['Text and icons on <code>back</code>.', 'Texto e ícones sobre <code>back</code>.'],
  'ToneColors.back': ['The background.', 'O fundo.'],

  disabled: ['Whether it cannot be pressed.', 'Se ele não aceita o toque.'],

  'InputState.Ready': ['Can be used.', 'Pode ser usado.'],
  'InputState.Disabled': ['Can be read, but not changed.', 'Pode ser lido, mas não alterado.'],
  'InputState.Error(str)': ['Can be used, and says what is wrong.', 'Pode ser usado e diz o que está errado.'],

  'Check.Off': ['Not checked.', 'Desmarcada.'],
  'Check.On': ['Checked.', 'Marcada.'],
  'Check.Part': ['Only some of what it stands for is on, such as part of a list.', 'Só uma parte do que ela representa está ligada, como parte de uma lista.'],
  'checkbox_with.check': ['Whether it is off, on or partly on.', 'Se está desmarcada, marcada ou marcada em parte.'],
  'checkbox_with.state': ['Whether it is ready, disabled or wrong.', 'Se está pronta, desativada ou com erro.'],
  'radio_with.state': ['Whether it is ready, disabled or wrong.', 'Se está pronto, desativado ou com erro.'],
  'select_with.state': ['Whether it is ready, disabled or wrong.', 'Se está pronto, desativado ou com erro.'],
  'RadioOption.disabled': ['Whether this option cannot be chosen.', 'Se esta opção não pode ser escolhida.'],
  'search_with.disabled': ['Whether it cannot be typed in.', 'Se não é possível digitar nela.'],
  'tabs_with.disabled': ['The positions of the tabs that cannot be opened, from 0.', 'As posições das abas que não podem ser abertas, a partir de 0.'],

  'password.label': ['The text above the input, also used as its accessible name.', 'O texto acima do campo, usado também como nome acessível.'],
  'password.value': ['The current text.', 'O texto atual.'],
  'password.kind': ['Whether the phone fills in a password or suggests a new one.', 'Se o celular preenche uma senha ou sugere uma nova.'],
  'password.note': ['The hint or error below the input.', 'A dica ou o erro abaixo do campo.'],
  'password.shown': ['Whether the text can be read.', 'Se o texto pode ser lido.'],
  'password.show': ['The message sent when the button with the eye is pressed.', 'A mensagem enviada quando o botão com o olho é tocado.'],
  'password.send': ['Receives the new text and returns the message to send.', 'Recebe o texto novo e devolve a mensagem a enviar.'],
  'PasswordKind.Current': ['The password of an account that exists, to sign in.', 'A senha de uma conta que já existe, para entrar.'],
  'PasswordKind.New': ['A password that somebody makes up now.', 'Uma senha que a pessoa cria agora.'],

  'textarea.label': ['The text above the input, also used as its accessible name.', 'O texto acima do campo, usado também como nome acessível.'],
  'textarea.value': ['The current text.', 'O texto atual.'],
  'textarea.most': ['The most characters. With 0 there is no limit and no count.', 'O máximo de caracteres. Com 0, não há limite nem contagem.'],
  'textarea.note': ['The hint or error below the input.', 'A dica ou o erro abaixo do campo.'],
  'textarea.input': ['The <code>native.Field</code> options, such as the placeholder.', 'As opções de <code>native.Field</code>, como o placeholder.'],
  'textarea.send': ['Receives the new text and returns the message to send.', 'Recebe o texto novo e devolve a mensagem a enviar.'],
  'text_count.text': ['The text to count.', 'O texto a contar.'],

  'code.label': ['The text above the boxes, also used as the accessible name.', 'O texto acima das caixas, usado também como nome acessível.'],
  'code.value': ['The digits so far.', 'Os dígitos até agora.'],
  'code.length': ['How many digits the code has.', 'Quantos dígitos o código tem.'],
  'code.state': ['Whether it is ready, disabled or wrong.', 'Se está pronto, desativado ou com erro.'],
  'code.send': ['Receives the digits and returns the message to send.', 'Recebe os dígitos e devolve a mensagem a enviar.'],

  'rating.label': ['The question above the stars.', 'A pergunta acima das estrelas.'],
  'rating.stars': ['The chosen stars, from 1 to 5, or 0 before there is an answer.', 'As estrelas escolhidas, de 1 a 5, ou 0 antes de haver uma resposta.'],
  'rating.state': ['Whether it is ready, disabled or wrong.', 'Se está pronto, desativado ou com erro.'],
  'rating.send': ['Receives the pressed star, from 1 to 5, and returns the message to send.', 'Recebe a estrela tocada, de 1 a 5, e devolve a mensagem a enviar.'],

  'menu.title': ['What the actions are about.', 'A que as ações se referem.'],
  'menu.items': ['The actions, in order.', 'As ações, em ordem.'],
  'menu.close': ['The message that closes the menu.', 'A mensagem que fecha o menu.'],
  'menu.send': ['Receives the position of the pressed action, from 0, and returns the message to send.', 'Recebe a posição da ação tocada, a partir de 0, e devolve a mensagem a enviar.'],
  'MenuItem.icon': ['The icon before the text, or <code>.None</code>.', 'O ícone antes do texto, ou <code>.None</code>.'],
  'MenuItem.danger': ['Whether the action destroys something. It is drawn in red.', 'Se a ação destrói algo. Ela aparece em vermelho.'],
  'MenuItem.disabled': ['Whether the action cannot be used now.', 'Se a ação não pode ser usada agora.'],

  'steps.titles': ['The titles of all steps, in order.', 'Os títulos de todas as etapas, em ordem.'],
  'steps.now': ['The position of the current step, from 0.', 'A posição da etapa atual, a partir de 0.'],

  'slider.label': ['The text above the line.', 'O texto acima da linha.'],
  'slider.shown': ['The value as people read it, such as “40%”.', 'O valor como as pessoas leem, por exemplo “40%”.'],
  'slider.slide': ['The value and where the drag began, kept in your state.', 'O valor e o ponto em que o arrasto começou, guardados no seu estado.'],
  'slider.scale': ['The limits, the step and the width.', 'Os limites, o passo e a largura.'],
  'slider.send': ['Receives the new <code>Slide</code> and returns the message to send.', 'Recebe o <code>Slide</code> novo e devolve a mensagem a enviar.'],
  'Slide.value': ['The current value.', 'O valor atual.'],
  'Slide.from': ['The value when the drag began. The slider sets it.', 'O valor quando o arrasto começou. O slider o preenche.'],
  'SliderScale.low': ['The smallest value.', 'O menor valor.'],
  'SliderScale.high': ['The largest value.', 'O maior valor.'],
  'SliderScale.step': ['How much one press of a button changes, and what a drag is rounded to.', 'Quanto um toque no botão muda, e o intervalo a que o arrasto se ajusta.'],
  'SliderScale.width': ['The width it is drawn with, in points.', 'A largura com que ele é desenhado, em pontos.'],
  'SliderScale.disabled': ['Whether it cannot be changed.', 'Se não pode ser alterado.'],

  'combobox.title': ['The title of the panel.', 'O título do painel.'],
  'combobox.options': ['All options, in order.', 'Todas as opções, em ordem.'],
  'combobox.picked': ['The position of the chosen option, from 0, or <code>.None</code>.', 'A posição da opção escolhida, a partir de 0, ou <code>.None</code>.'],
  'combobox.find': ['The text of the search.', 'O texto da busca.'],
  'combobox.close': ['The message that closes the list.', 'A mensagem que fecha a lista.'],
  'combobox.typed': ['Receives the new text of the search and returns the message to send.', 'Recebe o texto novo da busca e devolve a mensagem a enviar.'],
  'combobox.send': ['Receives the position of the pressed option among all, from 0, and returns the message to send.', 'Recebe a posição da opção tocada entre todas, a partir de 0, e devolve a mensagem a enviar.'],

  'calendar.page': ['The month, the picked day and the limits.', 'O mês, o dia escolhido e os limites.'],
  'calendar.open': ['Receives a day and returns whether it can be chosen.', 'Recebe um dia e devolve se ele pode ser escolhido.'],
  'calendar.turn': ['Receives the first day of another month and returns the message that shows it.', 'Recebe o primeiro dia de outro mês e devolve a mensagem que o mostra.'],
  'calendar.pick': ['Receives the pressed day and returns the message to send.', 'Recebe o dia tocado e devolve a mensagem a enviar.'],
  'CalendarPage.month': ['Any day of the visible month.', 'Qualquer dia do mês visível.'],
  'CalendarPage.picked': ['The chosen day, or <code>.None</code>.', 'O dia escolhido, ou <code>.None</code>.'],
  'CalendarPage.first': ['The first day that can be chosen.', 'O primeiro dia que pode ser escolhido.'],
  'CalendarPage.last': ['The last day that can be chosen.', 'O último dia que pode ser escolhido.'],
  'Day.year': ['The year, such as 2027.', 'O ano, como 2027.'],
  'Day.month': ['The month, from 1 to 12.', 'O mês, de 1 a 12.'],
  'Day.day': ['The day of the month, from 1.', 'O dia do mês, a partir de 1.'],
  'Day.of.clock': ['The time from <code>v.clock()</code> or <code>cmds.clock()</code>.', 'A hora de <code>v.clock()</code> ou <code>cmds.clock()</code>.'],
  'Day.weekday.d': ['The day.', 'O dia.'],
  'Day.months.d': ['The day to count from.', 'O dia de onde contar.'],
  'Day.months.by': ['How many months later. Negative goes back.', 'Quantos meses depois. Negativo volta.'],
  'day_text.d': ['The day.', 'O dia.'],

  // charts
  GAP: ['A missing value, equal to <code>NaN</code>. Lines break at it, bars and cells are left empty, and it turns off optional values such as <code>goal</code>, <code>size</code> and <code>change</code>.', 'Um valor ausente, igual a <code>NaN</code>. As linhas se interrompem nele, barras e células ficam vazias, e ele desativa valores opcionais como <code>goal</code>, <code>size</code> e <code>change</code>.'],
  'Series.name': ['The name of the series, shown in the legend and when reading a point.', 'O nome da série, mostrado na legenda e ao ler um ponto.'],
  'Series.values': ['The values, in the order of the chart. Use <code>GAP</code> for a missing value.', 'Os valores, na ordem do gráfico. Use <code>GAP</code> para um valor ausente.'],
  'ChartState.at': ['The position of the point being read, from 0, or <code>.None</code>.', 'A posição do ponto que está sendo lido, a partir de 0, ou <code>.None</code>.'],
  'ChartState.from': ['The point that was read before a drag began. The chart sets it so that scrolling can cancel the drag.', 'O ponto que estava sendo lido antes de um arrasto começar. O gráfico o preenche para que a rolagem possa cancelar o arrasto.'],
  'ChartState.hidden': ['A bit mask of hidden series: bit 0 is the first series.', 'Uma máscara de bits das séries ocultas: o bit 0 é a primeira série.'],
  'ChartBend.Curve': ['A smooth curve that never goes above or below the values it connects.', 'Uma curva suave que nunca sobe acima nem desce abaixo dos valores que liga.'],
  'ChartBend.Straight': ['Straight segments from point to point.', 'Segmentos retos de um ponto ao seguinte.'],
  'ChartBend.Step': ['Horizontal and vertical steps, changing halfway between points.', 'Degraus horizontais e verticais, mudando na metade do caminho entre os pontos.'],
  'chart_number.value': ['The number to format.', 'O número a formatar.'],
  'ChartState.shows.s': ['The chart state.', 'O estado do gráfico.'],
  'ChartState.shows.series': ['The position of the series, from 0.', 'A posição da série, a partir de 0.'],

  'BarLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'BarLook.height': ['The height of the drawing in points, without the names and the legend. Ignored when <code>sideways</code> is <code>true</code>.', 'A altura do desenho em pontos, sem os nomes e a legenda. Ignorada quando <code>sideways</code> é <code>true</code>.'],
  'BarLook.stacked': ['Whether the series stand on top of each other instead of side by side.', 'Se as séries ficam empilhadas umas sobre as outras em vez de lado a lado.'],
  'BarLook.sideways': ['Whether each name gets its own row with horizontal bars and its value beside them.', 'Se cada nome ganha uma linha própria com barras horizontais e o valor ao lado.'],
  'BarLook.goal': ['The value of the dashed goal line, or <code>GAP</code> for none. Ignored when <code>sideways</code> is <code>true</code>.', 'O valor da linha tracejada de meta, ou <code>GAP</code> para não desenhá-la. Ignorado quando <code>sideways</code> é <code>true</code>.'],
  'BarLook.goal_name': ['The label written before the goal value.', 'O texto escrito antes do valor da meta.'],
  'bar_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'bar_chart.names': ['The name of each bar or group, from left to right (or top to bottom when <code>sideways</code>).', 'O nome de cada barra ou grupo, da esquerda para a direita (ou de cima para baixo com <code>sideways</code>).'],
  'bar_chart.series': ['The series to draw, in order.', 'As séries a desenhar, em ordem.'],
  'bar_chart.state': ['The point being read and the hidden series, kept in your state.', 'O ponto que está sendo lido e as séries ocultas, guardados no seu estado.'],
  'bar_chart.look': ['The width, height, layout and optional goal line.', 'A largura, a altura, o formato e a linha de meta opcional.'],
  'bar_chart.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'bar_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'Candle.open': ['The first price of the period.', 'O primeiro preço do período.'],
  'Candle.high': ['The highest price of the period.', 'O maior preço do período.'],
  'Candle.low': ['The lowest price of the period.', 'O menor preço do período.'],
  'Candle.close': ['The last price of the period.', 'O último preço do período.'],
  'CandleLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'CandleLook.height': ['The height of the drawing in points, without the names.', 'A altura do desenho em pontos, sem os nomes.'],
  'candle_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'candle_chart.names': ['The name of each period, from left to right.', 'O nome de cada período, da esquerda para a direita.'],
  'candle_chart.candles': ['The prices of each period, in order. Leave any price as <code>GAP</code> to skip a candle.', 'Os preços de cada período, em ordem. Deixe qualquer preço como <code>GAP</code> para pular uma vela.'],
  'candle_chart.state': ['The period being read, kept in your state.', 'O período que está sendo lido, guardado no seu estado.'],
  'candle_chart.look': ['The width and height of the drawing.', 'A largura e a altura do desenho.'],
  'candle_chart.shown': ['Receives a price and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um preço e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'candle_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'ComboLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'ComboLook.height': ['The height of the drawing in points, without the names and the legend.', 'A altura do desenho em pontos, sem os nomes e a legenda.'],
  'ComboLook.stacked': ['Whether the bar series stand on top of each other instead of side by side.', 'Se as séries de barras ficam empilhadas umas sobre as outras em vez de lado a lado.'],
  'ComboLook.bend': ['How the lines go from point to point: curved, straight or stepped.', 'Como as linhas vão de um ponto ao seguinte: curvas, retas ou em degraus.'],
  'combo_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'combo_chart.names': ['The name of each point, from left to right.', 'O nome de cada ponto, da esquerda para a direita.'],
  'combo_chart.bars': ['The series drawn as bars. They come first in the legend.', 'As séries desenhadas como barras. Elas aparecem primeiro na legenda.'],
  'combo_chart.lines': ['The series drawn as lines over the bars.', 'As séries desenhadas como linhas por cima das barras.'],
  'combo_chart.state': ['The point being read and the hidden series, kept in your state.', 'O ponto que está sendo lido e as séries ocultas, guardados no seu estado.'],
  'combo_chart.look': ['The width, height, bar stacking and line style.', 'A largura, a altura, o empilhamento das barras e o estilo das linhas.'],
  'combo_chart.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'combo_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'GaugeBand.to': ['The upper limit of this band. The first band that reaches the value is used.', 'O limite superior desta faixa. A primeira faixa que alcança o valor é usada.'],
  'GaugeBand.name': ['The name shown under the value when the value falls in this band.', 'O nome mostrado abaixo do valor quando ele cai nesta faixa.'],
  'GaugeBand.tone': ['The status tone for the arc and band name, from <code>tone</code>.', 'O tom de status para o arco e o nome da faixa, que vem do <code>tone</code>.'],
  'GaugeLook.size': ['The width and height in points.', 'A largura e a altura em pontos.'],
  'GaugeLook.low': ['The start of the scale.', 'O início da escala.'],
  'GaugeLook.high': ['The end of the scale.', 'O fim da escala.'],
  'GaugeLook.whole': ['Whether to draw a full circle instead of an arc open at the bottom.', 'Se desenha um círculo inteiro em vez de um arco aberto embaixo.'],
  'GaugeLook.bands': ['The ordered bands that set the color and name for the current value, with marks where each band ends.', 'As faixas em ordem que definem a cor e o nome do valor atual, com marcas onde cada faixa termina.'],
  'gauge.label': ['The accessible name of the gauge, read before the value and band name.', 'O nome acessível do medidor, lido antes do valor e do nome da faixa.'],
  'gauge.value': ['The current value, clamped between <code>low</code> and <code>high</code> on the arc.', 'O valor atual, ajustado entre <code>low</code> e <code>high</code> no arco.'],
  'gauge.look': ['The size, scale limits, shape and optional bands.', 'O tamanho, os limites da escala, o formato e as faixas opcionais.'],
  'gauge.shown': ['Receives a value and returns how to write it, for the center and the two ends.', 'Recebe um valor e devolve como escrevê-lo, para o centro e para as duas pontas.'],

  'HeatCalendarLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'HeatCalendarLook.cell': ['The width and height of one day square, in points.', 'A largura e a altura do quadrado de um dia, em pontos.'],
  'heat_calendar.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'heat_calendar.values': ['One value per day, ending on <code>last</code>. Use <code>GAP</code> for days with no value.', 'Um valor por dia, terminando em <code>last</code>. Use <code>GAP</code> para dias sem valor.'],
  'heat_calendar.last': ['The date of the last value in <code>values</code>.', 'A data do último valor em <code>values</code>.'],
  'heat_calendar.state': ['The day being read, kept in your state.', 'O dia que está sendo lido, guardado no seu estado.'],
  'heat_calendar.look': ['The width of the chart and the size of each day square.', 'A largura do gráfico e o tamanho do quadrado de cada dia.'],
  'heat_calendar.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'heat_calendar.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'HeatLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'HeatLook.cell': ['The height of each row, in points.', 'A altura de cada linha, em pontos.'],
  'heatmap.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'heatmap.names': ['The column names, from left to right.', 'Os nomes das colunas, da esquerda para a direita.'],
  'heatmap.series': ['The rows, from top to bottom. Each series name is shown on the left.', 'As linhas, de cima para baixo. O nome de cada série aparece à esquerda.'],
  'heatmap.state': ['The cell being read, kept in your state.', 'A célula que está sendo lida, guardada no seu estado.'],
  'heatmap.look': ['The width of the chart and the height of each row.', 'A largura do gráfico e a altura de cada linha.'],
  'heatmap.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'heatmap.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'LineFill.None': ['Only the lines, with no fill underneath.', 'Só as linhas, sem preenchimento abaixo delas.'],
  'LineFill.Area': ['A light tint under each line down to zero.', 'Um tom leve embaixo de cada linha até o zero.'],
  'LineFill.Stacked': ['Series stacked on top of each other as filled bands, for parts of a whole.', 'Séries empilhadas umas sobre as outras em faixas preenchidas, para partes de um todo.'],
  'LineLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'LineLook.height': ['The height of the drawing in points, without the names and the legend.', 'A altura do desenho em pontos, sem os nomes e a legenda.'],
  'LineLook.bend': ['How each line goes from point to point: curved, straight or stepped.', 'Como cada linha vai de um ponto ao seguinte: curva, reta ou em degraus.'],
  'LineLook.fill': ['Whether to leave the space under the lines empty, fill to zero or stack the series.', 'Se o espaço abaixo das linhas fica vazio, preenchido até o zero ou empilhado.'],
  'LineLook.goal': ['The value of the dashed goal line, or <code>GAP</code> for none.', 'O valor da linha tracejada de meta, ou <code>GAP</code> para não desenhá-la.'],
  'LineLook.goal_name': ['The label written before the goal value.', 'O texto escrito antes do valor da meta.'],
  'line_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'line_chart.names': ['The name of each point, from left to right.', 'O nome de cada ponto, da esquerda para a direita.'],
  'line_chart.series': ['The series to draw, in order.', 'As séries a desenhar, em ordem.'],
  'line_chart.state': ['The point being read and the hidden series, kept in your state.', 'O ponto que está sendo lido e as séries ocultas, guardados no seu estado.'],
  'line_chart.look': ['The width, height, curve style, fill and optional goal line.', 'A largura, a altura, o estilo da curva, o preenchimento e a linha de meta opcional.'],
  'line_chart.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'line_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'PieLook.size': ['The diameter of the ring or pie, in points.', 'O diâmetro do anel ou da pizza, em pontos.'],
  'PieLook.hole': ['Whether to leave the center open for the total or the selected part.', 'Se o centro fica aberto para o total ou para a fatia selecionada.'],
  'PieLook.total_name': ['The label under the total in the center, and in the accessible summary.', 'O texto abaixo do total no centro e no resumo para leitores de tela.'],
  'pie_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'pie_chart.names': ['The name of each part, in the same order as <code>values</code>.', 'O nome de cada parte, na mesma ordem de <code>values</code>.'],
  'pie_chart.values': ['The positive value of each part. Values at or below zero are ignored.', 'O valor positivo de cada parte. Valores iguais ou menores que zero são ignorados.'],
  'pie_chart.state': ['The part being read, kept in your state.', 'A parte que está sendo lida, guardada no seu estado.'],
  'pie_chart.look': ['The diameter, whether it has a hole, and the label for the total.', 'O diâmetro, se tem abertura no centro e o texto do total.'],
  'pie_chart.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'pie_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'RadarLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'RadarLook.height': ['The height of the chart in points, including the names around it.', 'A altura do gráfico em pontos, incluindo os nomes em volta dele.'],
  'radar_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'radar_chart.names': ['The names of the sides around the chart, starting at the top and going clockwise.', 'Os nomes dos lados em volta do gráfico, começando no topo e seguindo no sentido horário.'],
  'radar_chart.series': ['The shapes to compare, in order.', 'As formas a comparar, em ordem.'],
  'radar_chart.state': ['The side being read and the hidden shapes, kept in your state.', 'O lado que está sendo lido e as formas ocultas, guardados no seu estado.'],
  'radar_chart.look': ['The width and height of the chart.', 'A largura e a altura do gráfico.'],
  'radar_chart.shown': ['Receives a value and returns how to write it, such as <code>rubro.chart_number</code>.', 'Recebe um valor e devolve como escrevê-lo, como <code>rubro.chart_number</code>.'],
  'radar_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'Dot.x': ['The position on the horizontal axis.', 'A posição no eixo horizontal.'],
  'Dot.y': ['The position on the vertical axis.', 'A posição no eixo vertical.'],
  'Dot.size': ['An optional third value shown by the area of the bubble, or <code>GAP</code> for equal dots.', 'Um terceiro valor opcional mostrado pela área da bolha, ou <code>GAP</code> para pontos iguais.'],
  'Dot.name': ['The title shown when reading this dot. Empty uses the name of its cloud.', 'O título mostrado ao ler este ponto. Vazio, usa o nome da nuvem dele.'],
  'Cloud.name': ['The name of the group, shown in the legend and as a fallback title for its dots.', 'O nome do grupo, mostrado na legenda e como título padrão dos pontos dele.'],
  'Cloud.dots': ['The dots of this group.', 'Os pontos deste grupo.'],
  'ScatterLook.width': ['The width the chart is drawn with, in points.', 'A largura com que o gráfico é desenhado, em pontos.'],
  'ScatterLook.height': ['The height of the drawing in points, without the axis numbers and the legend.', 'A altura do desenho em pontos, sem os números dos eixos e a legenda.'],
  'ScatterLook.x_name': ['The title of the horizontal axis. Empty hides it.', 'O título do eixo horizontal. Vazio, não aparece.'],
  'ScatterLook.y_name': ['The title of the vertical axis. Empty hides it.', 'O título do eixo vertical. Vazio, não aparece.'],
  'scatter_chart.label': ['The accessible name of the chart, which is not visible.', 'O nome acessível do gráfico, que não aparece na tela.'],
  'scatter_chart.clouds': ['The groups of dots, each in its own color.', 'Os grupos de pontos, cada um com a própria cor.'],
  'scatter_chart.state': ['The dot being read and the hidden clouds, kept in your state.', 'O ponto que está sendo lido e as nuvens ocultas, guardados no seu estado.'],
  'scatter_chart.look': ['The width, height and optional axis titles.', 'A largura, a altura e os títulos opcionais dos eixos.'],
  'scatter_chart.across': ['Receives an <code>x</code> value and returns how to write it.', 'Recebe um valor de <code>x</code> e devolve como escrevê-lo.'],
  'scatter_chart.up': ['Receives a <code>y</code> value and returns how to write it.', 'Recebe um valor de <code>y</code> e devolve como escrevê-lo.'],
  'scatter_chart.send': ['Receives the new <code>ChartState</code> and returns the message to send.', 'Recebe o <code>ChartState</code> novo e devolve a mensagem a enviar.'],

  'SparkLook.width': ['The width in points.', 'A largura em pontos.'],
  'SparkLook.height': ['The height in points.', 'A altura em pontos.'],
  'SparkLook.bars': ['Whether to draw thin bars starting at zero instead of a curved line.', 'Se desenha barras finas a partir do zero em vez de uma linha curva.'],
  'sparkline.label': ['The accessible name of the chart, read with its lowest, highest and last values.', 'O nome acessível do gráfico, lido com os valores mínimo, máximo e último.'],
  'sparkline.values': ['The values, from left to right. Use <code>GAP</code> for a missing value.', 'Os valores, da esquerda para a direita. Use <code>GAP</code> para um valor ausente.'],
  'sparkline.look': ['The width, height and whether to draw bars.', 'A largura, a altura e se desenha barras.'],
  'sparkline.shown': ['Receives a value and returns how to write it in the accessible summary.', 'Recebe um valor e devolve como escrevê-lo no resumo para leitores de tela.'],

  'StatLook.change': ['The percentage change, negative when it went down, or <code>GAP</code> to hide it.', 'A variação em porcentagem, negativa quando caiu, ou <code>GAP</code> para escondê-la.'],
  'StatLook.note': ['The context next to the change, such as “since November”. Empty hides it.', 'O contexto ao lado da variação, como “desde novembro”. Vazio, não aparece.'],
  'StatLook.less_is_good': ['Whether a decrease is positive, such as waiting time or errors, swapping green and red.', 'Se uma queda é positiva, como tempo de espera ou erros, trocando verde e vermelho.'],
  'StatLook.values': ['Optional values drawn as a sparkline beside the number.', 'Valores opcionais desenhados como uma sparkline ao lado do número.'],
  'stat.name': ['The label above the number.', 'O nome acima do número.'],
  'stat.value': ['The formatted value, shown large.', 'O valor já formatado, exibido em destaque.'],
  'stat.look': ['The optional change, note, direction meaning and sparkline.', 'A variação opcional, a nota, o sentido da cor e a sparkline.'],
}
