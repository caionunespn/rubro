# Rubro

Componentes de interface para [Blood Native](https://github.com/erkamyaman/blood-native). O comando `rubro` copia o código-fonte deles para o seu app, e você pode editá-lo.

[Documentação e demonstrações](https://rubro-ui.pages.dev/pt/) · [English](README.md)

> [!WARNING]
> O Rubro está em fase alfa inicial. O Blood está em pré-alfa e o Blood Native em alfa inicial, e mudanças em qualquer um deles podem exigir mudanças nos componentes. Até o Rubro 1.0, nomes de funções e parâmetros podem mudar entre versões menores. As mudanças ficam no [changelog](CHANGELOG.md).

## Instalação

> [!NOTE]
> O Rubro 0.1.0 ainda não está no npm. Até lá, use `npx github:caionunespn/rubro` no lugar de `npx rubro`.

Rode na pasta de um app Blood Native:

```sh
npx rubro add card chip
```

```
added    src/ui/card.blood
added    src/ui/theme.blood
added    src/ui/chip.blood
```

Os arquivos passam a fazer parte do seu app, que não depende de um pacote do Rubro.

### Requisitos

- Um app com Blood Native 0.2.2 ou superior, e Blood 0.0.23
- Node 22.13 ou superior
- Git, só para o `rubro diff`

No Windows, as ferramentas do Blood Native 0.2.2 não rodam. O suporte está na branch `main` dele. Use o WSL até a próxima versão.

## Uso

Chame os componentes no `draw`. Eles ficam no namespace `app.rubro`, então `rubro.card` não entra em conflito com uma função `card` do seu app.

```blood
pub fn draw(s: State, mut v: native.View<Msg>) {
    rubro.chips(mut v, "genres") { v =>
        rubro.chip(mut v, "all", "Tudo", s.genre is .All, .Pick(.All))
        rubro.chip(mut v, "soul", "Soul", s.genre is .Soul, .Pick(.Soul))
    }
    rubro.card_button(mut v, "tim", "Abrir Tim Maia", .Open) { v =>
        rubro.card_title(mut v, "title", "Tim Maia")
        rubro.card_text(mut v, "text", "12 músicas")
    }
}
```

## Componentes

| Nome | Descrição |
| --- | --- |
| `avatar` | A foto de uma pessoa, ou as iniciais quando não há foto |
| `button` | Um botão para ações principais, secundárias e destrutivas |
| `card` | Uma caixa que agrupa conteúdo relacionado e pode receber toque |
| `chip` | Um botão compacto para selecionar uma opção, como um filtro |
| `field` | Um campo de texto com label e mensagem de dica ou de erro |
| `item` | Uma linha de lista que abre uma página ou liga e desliga um ajuste |
| `progress` | Uma barra que mostra quanto de uma tarefa foi concluído |
| `sheet` | Um painel que abre a partir da borda inferior da tela |
| `skeleton` | Um espaço reservado para o conteúdo que está carregando |
| `theme` | As cores de todos os componentes nos modos claro e escuro |
| `toast` | Uma mensagem curta que fecha depois de alguns segundos |

## Temas

Todos os componentes usam as cores de `src/ui/theme.blood`, copiado junto com o primeiro componente que você adicionar. Troque o `accent` para definir a cor principal. O arquivo tem valores separados para os modos claro e escuro.

## Comandos

| Comando | Descrição |
| --- | --- |
| `rubro add <nome...>` | Copia componentes e os arquivos de que eles precisam. Não substitui arquivos que você editou |
| `rubro add <nome...> --force` | Substitui também os componentes indicados que você editou |
| `rubro diff [nome...]` | Mostra as diferenças entre os seus arquivos e esta versão do Rubro |
| `rubro list` | Lista todos os componentes |

Use `--project <pasta>` para um app em outra pasta.

## Atualização

Atualizar o Rubro não altera os arquivos do seu app. Uma versão nova do Blood ou do Blood Native pode fazer um componente já copiado deixar de compilar.

Rode `npx rubro@latest diff` para comparar os seus arquivos com a versão mais recente e copie as mudanças que quiser.

## Plataformas

O Rubro é testado com a versão publicada do Blood Native e com a branch `main` dele. Se um componente não compilar em uma das duas, abra uma issue.

Os componentes foram testados no Chrome, em um emulador e em um celular Android. Ainda não foram testados em um iPhone.

## Como contribuir

`npm run new badge` cria um componente e o teste dele. Veja o [CONTRIBUTING.md](CONTRIBUTING.md) (em inglês). Issues em português são bem-vindas.

## Licença

Os componentes têm licença [MIT-0](gallery/src/ui/LICENSE) e podem ser usados sem atribuição. O comando, o site e o app da galeria têm licença [MIT](LICENSE).
