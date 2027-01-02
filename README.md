<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-dark.svg"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/site/src/public/brand/wordmark-light.svg" alt="Rubro" width="260"></picture></h1>

<p align="center">UI components for <a href="https://github.com/erkamyaman/blood-native">Blood Native</a> and <a href="https://github.com/anomalyco/blood-web">blood-web</a>.<br>One command copies the source code into your app, and it is yours to edit.</p>

<p align="center">
<a href="https://www.npmjs.com/package/rubro"><img src="https://img.shields.io/npm/v/rubro?color=c4122f&label=npm" alt="npm"></a>
<a href="https://github.com/caionunespn/rubro/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/caionunespn/rubro/test.yml?branch=main&label=tests" alt="Tests"></a>
<a href="https://github.com/erkamyaman/blood-native"><img src="https://img.shields.io/badge/Blood%20Native-0.2.2%2B-c4122f" alt="Blood Native 0.2.2+"></a>
<a href="https://github.com/anomalyco/blood-web"><img src="https://img.shields.io/badge/blood--web-v4-c4122f" alt="blood-web v4"></a>
<a href="#license"><img src="https://img.shields.io/badge/license-MIT--0%20%2F%20MIT-555" alt="License: MIT-0, MIT"></a>
</p>

<p align="center"><a href="https://rubro-ui.pages.dev/"><b>Documentation and demos</b></a> · <a href="https://rubro-ui.pages.dev/components/">Components</a> · <a href="https://rubro-ui.pages.dev/stories/">Catalog</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="CONTRIBUTING.md">Contributing</a> · <a href="LEIAME.md">Português</a> · <a href="https://x.com/rubroui">X</a></p>

<p align="center"><a href="https://rubro-ui.pages.dev/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/banner.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/demo.webp" alt="A web page and a phone app made with Rubro, side by side and doing the same: a slider moves, a day is picked in a calendar, a menu opens, and a city is found in a list" width="100%"></picture></a></p>

## Start

Run this in the folder of your app:

```sh
npx rubro add button chip
```

`rubro` sees if the app uses Blood Native or blood-web and copies the right files to `ui/`. Then call the components from `draw`:

```blood
rubro.chip(mut v, "soul", "Soul", s.genre is .Soul, .Pick(.Soul))
rubro.button(mut v, "save", "Save", .Primary, .Save)
```

These two lines are the same in both kits. In a blood-web app, your page also loads the `.css` files that come with the components, and [the documentation](https://rubro-ui.pages.dev/installation/?kit=web) shows how.

> [!WARNING]
> Rubro is an early alpha, and so is what it is made for: blood-web is an experiment that its authors say not to rely on. Until Rubro 1.0, names and parameters can change between minor versions. The [changelog](CHANGELOG.md) lists every change.

## Ways to install

| | Blood Native | blood-web |
| --- | --- | --- |
| **`rubro`**, the best one | `npx rubro add calendar` | `npx rubro add calendar` |
| **shadcn**, from GitHub | `npx shadcn@latest add caionunespn/rubro/calendar` | `npx shadcn@latest add caionunespn/rubro/calendar-web` |
| **shadcn**, as `@rubro` | `npx shadcn@latest add @rubro/calendar` | `npx shadcn@latest add @rubro/calendar-web` |
| **By hand** | Copy from [`gallery/src/ui`](gallery/src/ui) | Copy from [`web/ui`](web/ui) |

All of them give you the same files. Only `rubro` finds out which kit your app uses, updates the files you have not edited, and shows what is new with `rubro diff`.

For `@rubro`, tell shadcn once where it is. This adds a line to your `package.json`:

```sh
npx shadcn@latest registry add "@rubro=https://rubro-ui.pages.dev/r/{name}.json"
```

Without a `package.json`, use the full address: `npx shadcn@latest add https://rubro-ui.pages.dev/r/calendar-web.json`.

Two things to know if you do not use `rubro`:

- The files start with `namespace app.rubro`. If the name in your `package.blood` is not `app`, change that line in each `.blood` file, for example to `namespace shop.rubro`.
- shadcn writes to `src/ui/` for Blood Native and to `ui/` for blood-web. If your code is in another folder, move them. If you copy by hand, also copy the files that the component needs, listed on its page in [the documentation](https://rubro-ui.pages.dev/components/).

## Why Rubro

- **The code is yours.** There is no Rubro package to depend on. Change any line, and `rubro diff` shows what is new in the original.
- **Accessible.** Names and states for screen readers, tested with TalkBack on Android, large touch areas, room for large system letters, and the keyboard in the browser.
- **One file for the look.** Colors, corners, letters and outlines come from `theme`, in light and dark mode. Six themes are ready, and text has a contrast of at least 4.5 to 1 with any color you choose.
- **Tested.** Every component has tests, and is compiled alone in an empty app.

## Components

<table>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/button/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/button-light.png" alt="The button component" width="100%"></picture><br><b>button</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/chip/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/chip-light.png" alt="The chip component" width="100%"></picture><br><b>chip</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/field/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/field-light.png" alt="The field component" width="100%"></picture><br><b>field</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/calendar/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/calendar-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/calendar-light.png" alt="The calendar component" width="100%"></picture><br><b>calendar</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/menu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/menu-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/menu-light.png" alt="The menu component" width="100%"></picture><br><b>menu</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/sheet/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/sheet-light.png" alt="The sheet component" width="100%"></picture><br><b>sheet</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/slider/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/slider-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/slider-light.png" alt="The slider component" width="100%"></picture><br><b>slider</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/tabs/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/tabs-light.png" alt="The tabs component" width="100%"></picture><br><b>tabs</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/rating/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/rating-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/rating-light.png" alt="The rating component" width="100%"></picture><br><b>rating</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/toast/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/toast-light.png" alt="The toast component" width="100%"></picture><br><b>toast</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/steps/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/steps-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/steps-light.png" alt="The steps component" width="100%"></picture><br><b>steps</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/combobox/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/combobox-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/combobox-light.png" alt="The combobox component" width="100%"></picture><br><b>combobox</b></a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/line_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/line_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/line_chart-light.png" alt="The line_chart component" width="100%"></picture><br><b>line_chart</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/bar_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/bar_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/bar_chart-light.png" alt="The bar_chart component" width="100%"></picture><br><b>bar_chart</b></a></td>
<td width="33%" align="center"><a href="https://rubro-ui.pages.dev/components/pie_chart/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/pie_chart-dark.png"><img src="https://raw.githubusercontent.com/caionunespn/rubro/main/.github/assets/pie_chart-light.png" alt="The pie_chart component" width="100%"></picture><br><b>pie_chart</b></a></td>
</tr>
</table>

| | |
| --- | --- |
| **Actions** | [button](https://rubro-ui.pages.dev/components/button/), [chip](https://rubro-ui.pages.dev/components/chip/), [icon](https://rubro-ui.pages.dev/components/icon/), [menu](https://rubro-ui.pages.dev/components/menu/) |
| **Forms** | [calendar](https://rubro-ui.pages.dev/components/calendar/), [checkbox](https://rubro-ui.pages.dev/components/checkbox/), [code](https://rubro-ui.pages.dev/components/code/), [combobox](https://rubro-ui.pages.dev/components/combobox/), [editable](https://rubro-ui.pages.dev/components/editable/), [field](https://rubro-ui.pages.dev/components/field/), [note](https://rubro-ui.pages.dev/components/note/), [password](https://rubro-ui.pages.dev/components/password/), [radio](https://rubro-ui.pages.dev/components/radio/), [rating](https://rubro-ui.pages.dev/components/rating/), [search](https://rubro-ui.pages.dev/components/search/), [select](https://rubro-ui.pages.dev/components/select/), [slider](https://rubro-ui.pages.dev/components/slider/), [stepper](https://rubro-ui.pages.dev/components/stepper/), [textarea](https://rubro-ui.pages.dev/components/textarea/) |
| **Content** | [accordion](https://rubro-ui.pages.dev/components/accordion/), [avatar](https://rubro-ui.pages.dev/components/avatar/), [badge](https://rubro-ui.pages.dev/components/badge/), [card](https://rubro-ui.pages.dev/components/card/), [empty](https://rubro-ui.pages.dev/components/empty/), [group](https://rubro-ui.pages.dev/components/group/), [item](https://rubro-ui.pages.dev/components/item/), [sortable](https://rubro-ui.pages.dev/components/sortable/), [steps](https://rubro-ui.pages.dev/components/steps/), [tabs](https://rubro-ui.pages.dev/components/tabs/) |
| **Messages and windows** | [banner](https://rubro-ui.pages.dev/components/banner/), [dialog](https://rubro-ui.pages.dev/components/dialog/), [modal](https://rubro-ui.pages.dev/components/modal/), [progress](https://rubro-ui.pages.dev/components/progress/), [sheet](https://rubro-ui.pages.dev/components/sheet/), [skeleton](https://rubro-ui.pages.dev/components/skeleton/), [toast](https://rubro-ui.pages.dev/components/toast/) |
| **Charts** | [bar_chart](https://rubro-ui.pages.dev/components/bar_chart/), [candle_chart](https://rubro-ui.pages.dev/components/candle_chart/), [chart](https://rubro-ui.pages.dev/components/chart/), [combo_chart](https://rubro-ui.pages.dev/components/combo_chart/), [gauge](https://rubro-ui.pages.dev/components/gauge/), [heat_calendar](https://rubro-ui.pages.dev/components/heat_calendar/), [heatmap](https://rubro-ui.pages.dev/components/heatmap/), [line_chart](https://rubro-ui.pages.dev/components/line_chart/), [pie_chart](https://rubro-ui.pages.dev/components/pie_chart/), [radar_chart](https://rubro-ui.pages.dev/components/radar_chart/), [scatter_chart](https://rubro-ui.pages.dev/components/scatter_chart/), [sparkline](https://rubro-ui.pages.dev/components/sparkline/), [stat](https://rubro-ui.pages.dev/components/stat/) |
| **Look** | [theme](https://rubro-ui.pages.dev/components/theme/), [tone](https://rubro-ui.pages.dev/components/tone/) |

[All components, with live demos](https://rubro-ui.pages.dev/components/).

Every state of the Blood Native components is in [the catalog](https://rubro-ui.pages.dev/stories/), where you can change their values. It is made with [Rubrica](https://rubrica-ui.pages.dev/).

## Themes

```sh
npx rubro theme caju
```

This writes the `theme` file of your app, and every component follows it. `rubro`, `breu`, `caju`, `mata`, `anil` and `acai` are ready, and each one is a start: change the main color, the grays, the corners, the letters or the outlines, and the command works out the other colors for light and dark mode.

[The page of themes](https://rubro-ui.pages.dev/theming/) shows them on real components while you choose, and gives you the command.

## Requirements

| | Blood Native | blood-web |
| --- | --- | --- |
| Version | 0.2.2 or later | v4, tested with [one commit](web/package.blood) |
| Blood | 0.0.23, or 0.0.28 with its `main` branch | 0.0.28 |
| Tested on | Chrome, Android emulator, Android phone | Chrome, Android emulator, Android phone |
| Not tested on | iPhone | iPhone, Firefox, Safari |

You also need Node 22.13 or later, and Git for `rubro diff`. The tools of Blood Native 0.2.2 do not run on Windows: use WSL until its next release.

## Commands

| Command | Description |
| --- | --- |
| `rubro add <name...>` | Copies components and the files they need, and updates the ones you have not edited |
| `rubro add <name...> --force` | Also replaces the components you name if you edited them |
| `rubro diff [name...]` | Shows the differences between your files and this version of Rubro |
| `rubro theme [name]` | Changes the look of all components. Without a name, it starts from the theme of your app. `--color`, `--grays`, `--corners`, `--titles`, `--text` and `--outline` change a part of it |
| `rubro list` | Lists all components |

Pass `--project <folder>` to use an app in another folder. Updating Rubro never changes your app: run `npx rubro@latest diff` to see what is new.

## Contributing

Fixes, components and questions are welcome, in English or Portuguese. [CONTRIBUTING.md](CONTRIBUTING.md) has the steps.

## License

The components are [MIT-0](gallery/src/ui/LICENSE): use them without attribution. The command, the site and the gallery apps are [MIT](LICENSE).
