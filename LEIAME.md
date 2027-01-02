<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-dark.svg"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-light.svg" alt="Rubro" width="260"></picture></h1>

<p align="center">Componentes de interface para <a href="https://github.com/erkamyaman/blood-native">Blood Native</a> e <a href="https://github.com/anomalyco/blood-web">blood-web</a>.<br>Um comando copia o código-fonte para o seu app, e você edita como quiser.</p>

<p align="center">
<a href="https://www.npmjs.com/package/rubro"><img src="https://img.shields.io/npm/v/rubro?color=c4122f&label=npm" alt="npm"></a>
<a href="https://github.com/caionunespn/rubro/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/caionunespn/rubro/test.yml?branch=main&label=testes" alt="Testes"></a>
<a href="https://github.com/erkamyaman/blood-native"><img src="https://img.shields.io/badge/Blood%20Native-0.2.2%2B-c4122f" alt="Blood Native 0.2.2+"></a>
<a href="https://github.com/anomalyco/blood-web"><img src="https://img.shields.io/badge/blood--web-v4-c4122f" alt="blood-web v4"></a>
<a href="#licen%C3%A7a"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT--0%20%2F%20MIT-555" alt="Licença: MIT-0, MIT"></a>
</p>

<p align="center"><a href="https://rubro-ui.pages.dev/pt/"><b>Documentação e demonstrações</b></a> · <a href="https://rubro-ui.pages.dev/pt/components/">Componentes</a> · <a href="https://rubro-ui.pages.dev/stories/">Catálogo</a> · <a href="CHANGELOG.md">Histórico de versões</a> · <a href="CONTRIBUTING.md">Como contribuir</a> · <a href="README.md">English</a> · <a href="https://x.com/rubroui">X</a></p>

<p align="center"><a href="https://rubro-ui.pages.dev/pt/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/banner.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/demo.webp" alt="Uma página web e um app de celular feitos com o Rubro, lado a lado e fazendo o mesmo: um controle deslizante se move, um dia é escolhido no calendário, um menu abre, e uma cidade é encontrada em uma lista" width="100%"></picture></a></p>

## Comece

Rode na pasta do seu app:

```sh
npx rubro add button chip
```

O `rubro` vê se o app usa Blood Native ou blood-web e copia os arquivos certos para `ui/`. Depois, chame os componentes no `draw`:

```blood
rubro.chip(mut v, "soul", "Soul", s.genre is .Soul, .Pick(.Soul))
rubro.button(mut v, "save", "Salvar", .Primary, .Save)
```

Essas duas linhas são iguais nos dois kits. Em um app blood-web, a sua página também carrega os arquivos `.css` que vêm com os componentes, e [a documentação](https://rubro-ui.pages.dev/pt/installation/?kit=web) mostra como.

> [!WARNING]
> O Rubro está em alpha inicial, assim como a base dele: o blood-web é um experimento, e os próprios autores avisam para não depender dele. Até o Rubro 1.0, nomes e parâmetros podem mudar entre versões menores. O [histórico](CHANGELOG.md) lista cada mudança.

## Formas de instalar

| | Blood Native | blood-web |
| --- | --- | --- |
| **`rubro`**, a melhor | `npx rubro add calendar` | `npx rubro add calendar` |
| **shadcn**, pelo GitHub | `npx shadcn@latest add caionunespn/rubro/calendar` | `npx shadcn@latest add caionunespn/rubro/calendar-web` |
| **shadcn**, como `@rubro` | `npx shadcn@latest add @rubro/calendar` | `npx shadcn@latest add @rubro/calendar-web` |
| **À mão** | Copie de [`gallery/src/ui`](gallery/src/ui) | Copie de [`web/ui`](web/ui) |

Todas entregam os mesmos arquivos. Só o `rubro` descobre qual kit o seu app usa, atualiza os arquivos que você não editou e mostra as novidades com `rubro diff`.

Para usar `@rubro`, diga ao shadcn uma vez onde ele está. Isto adiciona uma linha ao seu `package.json`:

```sh
npx shadcn@latest registry add "@rubro=https://rubro-ui.pages.dev/r/{name}.json"
```

Sem um `package.json`, use o endereço completo: `npx shadcn@latest add https://rubro-ui.pages.dev/r/calendar-web.json`.

Duas coisas a saber se você não usar o `rubro`:

- Os arquivos começam com `namespace app.rubro`. Se o nome no seu `package.blood` não for `app`, troque essa linha em cada arquivo `.blood`, por exemplo para `namespace shop.rubro`.
- O shadcn grava em `src/ui/` no Blood Native e em `ui/` no blood-web. Se o seu código fica em outra pasta, mova os arquivos. Se copiar à mão, copie também os arquivos de que o componente precisa, listados na página dele na [documentação](https://rubro-ui.pages.dev/pt/components/).

## Por que o Rubro

- **O código é seu.** Não há um pacote Rubro como dependência. Mude qualquer linha, e o `rubro diff` mostra o que há de novo no original.
- **Acessível.** Nomes e estados para leitores de tela, testados com o TalkBack no Android, áreas de toque grandes, espaço para letras grandes do sistema e teclado no navegador.
- **Um arquivo para a aparência.** Cores, cantos, letras e contorno vêm do `theme`, nos modos claro e escuro. Há seis temas prontos, e os textos têm contraste de pelo menos 4,5 para 1 com qualquer cor que você escolher.
- **Testado.** Cada componente tem testes e é compilado sozinho em um app vazio.

## Componentes

<table>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/button/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-light.png" alt="O componente button" width="100%"></picture><br><b>button</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/chip/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-light.png" alt="O componente chip" width="100%"></picture><br><b>chip</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/field/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-light.png" alt="O componente field" width="100%"></picture><br><b>field</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/calendar/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/calendar-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/calendar-light.png" alt="O componente calendar" width="100%"></picture><br><b>calendar</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/menu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/menu-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/menu-light.png" alt="O componente menu" width="100%"></picture><br><b>menu</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/sheet/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-light.png" alt="O componente sheet" width="100%"></picture><br><b>sheet</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/slider/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/slider-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/slider-light.png" alt="O componente slider" width="100%"></picture><br><b>slider</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/tabs/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-light.png" alt="O componente tabs" width="100%"></picture><br><b>tabs</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/rating/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/rating-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/rating-light.png" alt="O componente rating" width="100%"></picture><br><b>rating</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/toast/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-light.png" alt="O componente toast" width="100%"></picture><br><b>toast</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/steps/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/steps-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/steps-light.png" alt="O componente steps" width="100%"></picture><br><b>steps</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/combobox/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/combobox-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/combobox-light.png" alt="O componente combobox" width="100%"></picture><br><b>combobox</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/line_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/line_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/line_chart-light.png" alt="O componente line_chart" width="100%"></picture><br><b>line_chart</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/bar_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/bar_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/bar_chart-light.png" alt="O componente bar_chart" width="100%"></picture><br><b>bar_chart</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/pt/components/pie_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/pie_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/pie_chart-light.png" alt="O componente pie_chart" width="100%"></picture><br><b>pie_chart</b></a></td>
</tr>
</table>

| | |
| --- | --- |
| **Ações** | [button](https://rubro-ui.pages.dev/pt/components/button/), [chip](https://rubro-ui.pages.dev/pt/components/chip/), [icon](https://rubro-ui.pages.dev/pt/components/icon/), [menu](https://rubro-ui.pages.dev/pt/components/menu/) |
| **Formulários** | [calendar](https://rubro-ui.pages.dev/pt/components/calendar/), [checkbox](https://rubro-ui.pages.dev/pt/components/checkbox/), [code](https://rubro-ui.pages.dev/pt/components/code/), [combobox](https://rubro-ui.pages.dev/pt/components/combobox/), [editable](https://rubro-ui.pages.dev/pt/components/editable/), [field](https://rubro-ui.pages.dev/pt/components/field/), [note](https://rubro-ui.pages.dev/pt/components/note/), [password](https://rubro-ui.pages.dev/pt/components/password/), [radio](https://rubro-ui.pages.dev/pt/components/radio/), [rating](https://rubro-ui.pages.dev/pt/components/rating/), [search](https://rubro-ui.pages.dev/pt/components/search/), [select](https://rubro-ui.pages.dev/pt/components/select/), [slider](https://rubro-ui.pages.dev/pt/components/slider/), [stepper](https://rubro-ui.pages.dev/pt/components/stepper/), [textarea](https://rubro-ui.pages.dev/pt/components/textarea/) |
| **Conteúdo** | [accordion](https://rubro-ui.pages.dev/pt/components/accordion/), [avatar](https://rubro-ui.pages.dev/pt/components/avatar/), [badge](https://rubro-ui.pages.dev/pt/components/badge/), [card](https://rubro-ui.pages.dev/pt/components/card/), [empty](https://rubro-ui.pages.dev/pt/components/empty/), [group](https://rubro-ui.pages.dev/pt/components/group/), [item](https://rubro-ui.pages.dev/pt/components/item/), [sortable](https://rubro-ui.pages.dev/pt/components/sortable/), [steps](https://rubro-ui.pages.dev/pt/components/steps/), [tabs](https://rubro-ui.pages.dev/pt/components/tabs/) |
| **Mensagens e janelas** | [banner](https://rubro-ui.pages.dev/pt/components/banner/), [dialog](https://rubro-ui.pages.dev/pt/components/dialog/), [modal](https://rubro-ui.pages.dev/pt/components/modal/), [progress](https://rubro-ui.pages.dev/pt/components/progress/), [sheet](https://rubro-ui.pages.dev/pt/components/sheet/), [skeleton](https://rubro-ui.pages.dev/pt/components/skeleton/), [toast](https://rubro-ui.pages.dev/pt/components/toast/) |
| **Gráficos** | [bar_chart](https://rubro-ui.pages.dev/pt/components/bar_chart/), [candle_chart](https://rubro-ui.pages.dev/pt/components/candle_chart/), [chart](https://rubro-ui.pages.dev/pt/components/chart/), [combo_chart](https://rubro-ui.pages.dev/pt/components/combo_chart/), [gauge](https://rubro-ui.pages.dev/pt/components/gauge/), [heat_calendar](https://rubro-ui.pages.dev/pt/components/heat_calendar/), [heatmap](https://rubro-ui.pages.dev/pt/components/heatmap/), [line_chart](https://rubro-ui.pages.dev/pt/components/line_chart/), [pie_chart](https://rubro-ui.pages.dev/pt/components/pie_chart/), [radar_chart](https://rubro-ui.pages.dev/pt/components/radar_chart/), [scatter_chart](https://rubro-ui.pages.dev/pt/components/scatter_chart/), [sparkline](https://rubro-ui.pages.dev/pt/components/sparkline/), [stat](https://rubro-ui.pages.dev/pt/components/stat/) |
| **Aparência** | [theme](https://rubro-ui.pages.dev/pt/components/theme/), [tone](https://rubro-ui.pages.dev/pt/components/tone/) |

[Todos os componentes, com demonstrações](https://rubro-ui.pages.dev/pt/components/).

Todos os estados dos componentes de Blood Native estão no [catálogo](https://rubro-ui.pages.dev/stories/), onde você pode mudar os valores. Ele é feito com o [Rubrica](https://rubrica-ui.pages.dev/pt/).

## Temas

```sh
npx rubro theme caju
```

O comando escreve o arquivo `theme` do seu app, e todos os componentes o seguem. `rubro`, `breu`, `caju`, `mata`, `anil` e `acai` estão prontos, e cada um é um começo: mude a cor principal, os cinzas, os cantos, as letras ou o contorno, e o comando calcula as outras cores para os modos claro e escuro.

[A página de temas](https://rubro-ui.pages.dev/pt/theming/) mostra tudo em componentes de verdade enquanto você escolhe, e entrega o comando.

## Requisitos

| | Blood Native | blood-web |
| --- | --- | --- |
| Versão | 0.2.2 ou superior | v4, testado com [um commit](web/package.blood) |
| Blood | 0.0.23, ou 0.0.28 com a branch `main` dele | 0.0.28 |
| Testado em | Chrome, emulador Android, celular Android | Chrome, emulador Android, celular Android |
| Não testado em | iPhone | iPhone, Firefox, Safari |

Você também precisa do Node 22.13 ou superior, e do Git para o `rubro diff`. As ferramentas do Blood Native 0.2.2 não rodam no Windows: use o WSL até a próxima versão dele.

## Comandos

| Comando | Descrição |
| --- | --- |
| `rubro add <nome...>` | Copia componentes e os arquivos de que eles precisam, e atualiza os que você não editou |
| `rubro add <nome...> --force` | Também substitui os componentes que você nomear, mesmo editados |
| `rubro diff [nome...]` | Mostra as diferenças entre os seus arquivos e esta versão do Rubro |
| `rubro theme [nome]` | Muda a aparência de todos os componentes. Sem um nome, parte do tema do seu app. `--color`, `--grays`, `--corners`, `--titles`, `--text` e `--outline` mudam uma parte dele |
| `rubro list` | Lista todos os componentes |

Use `--project <pasta>` para um app em outra pasta. Atualizar o Rubro nunca muda o seu app: rode `npx rubro@latest diff` para ver o que há de novo.

## Como contribuir

Correções, componentes e perguntas são bem-vindos, em português ou inglês. O [CONTRIBUTING.md](CONTRIBUTING.md) tem os passos.

## Licença

Os componentes são [MIT-0](gallery/src/ui/LICENSE): use sem atribuição. O comando, o site e os apps de galeria são [MIT](LICENSE).
