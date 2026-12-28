// What the source can't say about each component. A component without an entry
// still gets a page, made from its source and registry.json.
export const notes = {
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
  checkbox: {
    en: {
      use: 'Use a checkbox to accept something or to mark lines of a list. For a setting that takes effect at once, use <code>item_switch</code>. For a choice between short options, use <code>chip</code>.',
      access: ['The whole line can be pressed and is at least 48 points tall.', 'Screen readers read the text, the checkbox role and whether it is checked.', 'The mark shows the state, so it does not depend on color alone.', 'The text wraps, and the box stays at its first line.'],
    },
    pt: {
      use: 'Use um checkbox para aceitar algo ou marcar linhas de uma lista. Para um ajuste que vale na hora, use <code>item_switch</code>. Para escolher entre opções curtas, use <code>chip</code>.',
      access: ['A linha inteira aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o texto, informa que é uma caixa de seleção e diz se está marcada.', 'O sinal dentro da caixa mostra o estado, para não depender só da cor.', 'O texto quebra a linha, e a caixa fica na altura da primeira.'],
    },
  },
  chip: {
    en: {
      use: 'Use chips for a small set of short options, such as list filters. Put them in <code>chips</code>, which wraps them onto new lines. Your <code>on</code> function decides whether one or several chips can be selected.',
      access: ['The touch area is 48 points tall. The visible chip is 36 points tall.', 'Screen readers read the label, the button role and the selected state.', 'Chips wrap onto a new line when large text does not fit.'],
    },
    pt: {
      use: 'Use chips para poucas opções curtas, como os filtros de uma lista. Coloque-os em <code>chips</code>, que quebra a linha quando falta espaço. A sua função <code>on</code> decide se um ou vários chips podem ficar selecionados.',
      access: ['A área de toque tem 48 pontos de altura. O chip visível tem 36.', 'O leitor de tela lê o texto, informa que é um botão e diz se está selecionado.', 'Os chips passam para a linha seguinte quando o texto grande não cabe.'],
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
  field: {
    en: {
      use: 'Keep the text in your state and pass it in <code>value</code>. Use <code>note</code> to show a hint or an error below the input. Validate when the form is submitted instead of on every key press.',
      access: ['The label is the accessible name of the input, and the note is read with it.', 'A new error is not announced automatically, because Blood Native 0.2.2 has no function for it. It is read when the input gets focus again.', 'Errors have an exclamation mark, so they do not depend on color alone.', 'The input is at least 48 points tall and grows with the system text size.'],
    },
    pt: {
      use: 'Guarde o texto no seu estado e passe-o em <code>value</code>. Use <code>note</code> para mostrar uma dica ou um erro abaixo do campo. Valide no envio do formulário, e não a cada tecla.',
      access: ['O label é o nome acessível do campo, e a nota é lida junto com ele.', 'Um erro novo não é anunciado automaticamente, porque o Blood Native 0.2.2 não tem uma função para isso. Ele é lido quando o campo recebe o foco de novo.', 'Os erros têm um ponto de exclamação, para não depender só da cor.', 'O campo tem no mínimo 48 pontos de altura e acompanha o tamanho de texto do sistema.'],
    },
  },
  item: {
    en: {
      use: 'Use <code>item</code> for a row that opens a page or changes a value, and <code>item_switch</code> for a setting that is on or off. To group rows, put them in a view with a background and a border. For long lists, use <code>v.feed</code> from Blood Native.',
      access: ['The whole row can be pressed and is at least 48 points tall.', 'Screen readers read an <code>item</code> as one button with its title and detail, and an <code>item_switch</code> as one switch with its state.', 'The arrow is mirrored in right-to-left languages.'],
    },
    pt: {
      use: 'Use <code>item</code> para uma linha que abre uma página ou muda um valor, e <code>item_switch</code> para um ajuste que liga e desliga. Para agrupar linhas, coloque-as em uma view com fundo e borda. Em listas longas, use o <code>v.feed</code> do Blood Native.',
      access: ['A linha inteira aceita o toque e tem no mínimo 48 pontos de altura.', 'O leitor de tela lê o <code>item</code> como um botão, com título e detalhe, e o <code>item_switch</code> como uma chave, com o estado dela.', 'A seta é espelhada em idiomas escritos da direita para a esquerda.'],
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
  theme: {
    en: {
      use: 'The other components copy this file and take their colors from it. Call <code>rubro.theme(v.env.dark)</code> to use the same colors in your own views. See <a href="{root}theming/">Theming</a> to change them.',
      access: ['White on <code>accent</code>, and <code>ink</code> and <code>soft</code> on every surface, have a contrast ratio of at least 4.5:1 in both modes.', 'Check the contrast again when you change a color. The tests are not copied to your app.'],
    },
    pt: {
      use: 'Os outros componentes copiam este arquivo e usam as cores dele. Chame <code>rubro.theme(v.env.dark)</code> para usar as mesmas cores nas suas views. Para trocar as cores, veja <a href="{root}theming/">Temas</a>.',
      access: ['O branco sobre <code>accent</code>, e <code>ink</code> e <code>soft</code> sobre todas as superfícies, têm contraste de no mínimo 4,5:1 nos dois modos.', 'Confira o contraste de novo ao trocar uma cor. Os testes não são copiados para o seu app.'],
    },
  },
  toast: {
    en: {
      use: 'Use a toast to confirm an action that has finished, such as saving a record. Draw it last and outside the scrolling view. Do not use it for errors that need a response, because it closes by itself.',
      access: ['Screen readers do not announce a new toast, because Blood Native 0.2.2 has no function for it. Show important information on the page too.', 'Longer messages stay open longer. A tap closes the toast.', 'The toast is placed above the keyboard and the bottom edge of the screen.'],
    },
    pt: {
      use: 'Use um toast para confirmar uma ação concluída, como salvar um disco. Desenhe-o por último e fora da área que rola. Não o use para erros que exigem uma resposta, porque ele fecha sozinho.',
      access: ['O leitor de tela não anuncia um toast novo, porque o Blood Native 0.2.2 não tem uma função para isso. Mostre as informações importantes também na página.', 'Mensagens mais longas ficam mais tempo na tela. Um toque fecha o toast.', 'O toast fica acima do teclado e da borda inferior da tela.'],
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

  'theme.dark': ['Whether to return the dark colors. Pass <code>v.env.dark</code>.', 'Se devolve as cores do modo escuro. Passe <code>v.env.dark</code>.'],
  LIGHT: ['The colors for light mode.', 'As cores do modo claro.'],
  DARK: ['The colors for dark mode.', 'As cores do modo escuro.'],
  'Theme.accent': ['The main color, used for primary buttons and selected chips.', 'A cor principal, usada em botões primários e chips selecionados.'],
  'Theme.on_accent': ['Text and icons on <code>accent</code>.', 'Texto e ícones sobre <code>accent</code>.'],
  'Theme.page': ['The background of a screen.', 'O fundo da tela.'],
  'Theme.card': ['The background of cards and inputs.', 'O fundo de cards e campos.'],
  'Theme.fill': ['The background of soft buttons and unselected chips.', 'O fundo de botões secundários e chips não selecionados.'],
  'Theme.line': ['Borders and dividers.', 'Bordas e divisórias.'],
  'Theme.ink': ['The main text color.', 'A cor do texto principal.'],
  'Theme.soft': ['The secondary text color.', 'A cor do texto secundário.'],
  'Theme.danger': ['Errors and destructive actions.', 'Erros e ações destrutivas.'],

  'toast.text': ['The message. Empty shows no toast.', 'A mensagem. Vazio, o toast não aparece.'],
  'toast.gone': ['The message sent when the toast closes. Clear the text when you receive it.', 'A mensagem enviada quando o toast fecha. Limpe o texto ao recebê-la.'],
}
