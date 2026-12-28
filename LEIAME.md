<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-dark.svg"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-light.svg" alt="Rubro" width="260"></picture></h1>

<p align="center">Componentes de interface para <a href="https://github.com/erkamyaman/blood-native">Blood Native</a>, copiados para o seu app como código-fonte que você pode editar.</p>

<p align="center">
<a href="https://www.npmjs.com/package/rubro"><img src="https://img.shields.io/npm/v/rubro?color=c4122f&label=npm" alt="npm"></a>
<a href="https://github.com/caionunespn/rubro/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/caionunespn/rubro/test.yml?branch=main&label=tests" alt="Tests"></a>
<a href="https://github.com/erkamyaman/blood-native"><img src="https://img.shields.io/badge/Blood%20Native-0.2.2%2B-c4122f" alt="Blood Native 0.2.2+"></a>
<a href="#licen%C3%A7a"><img src="https://img.shields.io/badge/license-MIT--0%20%2F%20MIT-555" alt="Licença: MIT-0, MIT"></a>
</p>

<p align="center"><a href="https://rubro-ui.pages.dev/pt/"><b>Documentação e demonstrações</b></a> · <a href="https://rubro-ui.pages.dev/pt/components/">Componentes</a> · <a href="CONTRIBUTING.md">Como contribuir</a> · <a href="README.md">English</a></p>

<p align="center"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/banner.png" alt="Cinco celulares com telas feitas com o Rubro: um formulário, ajustes, uma lista com filtros, um painel e um perfil" width="100%"></p>

## Instalação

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

> [!WARNING]
> O Rubro está em fase alfa inicial. O Blood está em pré-alfa e o Blood Native em alfa inicial, e mudanças em qualquer um deles podem exigir mudanças nos componentes. Até o Rubro 1.0, nomes de funções e parâmetros podem mudar entre versões menores. As mudanças ficam no [changelog](CHANGELOG.md).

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

<table>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/avatar/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/avatar-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/avatar-light.png" alt="O componente avatar" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/avatar/"><b>avatar</b></a><br>A foto de uma pessoa, ou as iniciais quando não há foto</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/button/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-light.png" alt="O componente button" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/button/"><b>button</b></a><br>Um botão para ações principais, secundárias e destrutivas</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/card/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/card-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/card-light.png" alt="O componente card" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/card/"><b>card</b></a><br>Uma caixa que agrupa conteúdo relacionado e pode receber toque</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/checkbox/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/checkbox-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/checkbox-light.png" alt="O componente checkbox" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/checkbox/"><b>checkbox</b></a><br>Uma caixa de marcar com um texto ao lado</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/chip/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-light.png" alt="O componente chip" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/chip/"><b>chip</b></a><br>Um botão compacto para selecionar uma opção, como um filtro</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/dialog/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/dialog-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/dialog-light.png" alt="O componente dialog" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/dialog/"><b>dialog</b></a><br>Uma pergunta no meio da tela, como antes de apagar algo</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/field/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-light.png" alt="O componente field" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/field/"><b>field</b></a><br>Um campo de texto com label e mensagem de dica ou de erro</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/item/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/item-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/item-light.png" alt="O componente item" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/item/"><b>item</b></a><br>Uma linha de lista que abre uma página ou liga e desliga um ajuste</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/progress/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/progress-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/progress-light.png" alt="O componente progress" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/progress/"><b>progress</b></a><br>Uma barra que mostra quanto de uma tarefa foi concluído</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/sheet/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-light.png" alt="O componente sheet" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/sheet/"><b>sheet</b></a><br>Um painel que abre a partir da borda inferior da tela</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/skeleton/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/skeleton-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/skeleton-light.png" alt="O componente skeleton" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/skeleton/"><b>skeleton</b></a><br>Um espaço reservado para o conteúdo que está carregando</td>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/tabs/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-light.png" alt="O componente tabs" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/tabs/"><b>tabs</b></a><br>Abas para alternar entre visões do mesmo conteúdo</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://rubro-ui.pages.dev/pt/components/toast/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-light.png" alt="O componente toast" width="100%"></picture></a><br><a href="https://rubro-ui.pages.dev/pt/components/toast/"><b>toast</b></a><br>Uma mensagem curta que fecha depois de alguns segundos</td>
</tr>
</table>

Todos os componentes usam as cores do `theme`, nos modos claro e escuro.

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
