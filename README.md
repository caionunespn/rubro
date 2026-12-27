# Rubro

UI components for [Blood Native](https://github.com/erkamyaman/blood-native). The `rubro` command copies their source code into your app, where you can edit it.

[Documentation and demos](https://rubro-ui.pages.dev) · [Português](README.pt-BR.md)

> [!WARNING]
> Rubro is an early alpha. Blood is in pre-alpha and Blood Native is an early alpha, and changes in either can require changes in the components. Until Rubro 1.0, function names and parameters can change between minor versions. The changes are listed in the [changelog](CHANGELOG.md).

## Installation

> [!NOTE]
> Rubro 0.1.0 is not on npm yet. Until then, write `npx github:caionunespn/rubro` instead of `npx rubro`.

Run this in the folder of a Blood Native app:

```sh
npx rubro add card chip
```

```
added    src/ui/card.blood
added    src/ui/theme.blood
added    src/ui/chip.blood
```

The files become part of your app, which does not depend on a Rubro package.

### Requirements

- An app with Blood Native 0.2.2 or later, and Blood 0.0.23
- Node 22.13 or later
- Git, only for `rubro diff`

On Windows, the tools of Blood Native 0.2.2 do not run. Support is in its `main` branch. Use WSL until the next release.

## Usage

Call the components from `draw`. They are in the namespace `app.rubro`, so `rubro.card` does not conflict with a `card` function in your app.

```blood
pub fn draw(s: State, mut v: native.View<Msg>) {
    rubro.chips(mut v, "genres") { v =>
        rubro.chip(mut v, "all", "All", s.genre is .All, .Pick(.All))
        rubro.chip(mut v, "soul", "Soul", s.genre is .Soul, .Pick(.Soul))
    }
    rubro.card_button(mut v, "tim", "Open Tim Maia", .Open) { v =>
        rubro.card_title(mut v, "title", "Tim Maia")
        rubro.card_text(mut v, "text", "12 songs")
    }
}
```

## Components

| Name | Description |
| --- | --- |
| `avatar` | A person's picture, with their initials as a fallback |
| `button` | A button for primary, secondary and destructive actions |
| `card` | A box that groups related content and can be pressed |
| `chip` | A compact button for selecting an option, such as a filter |
| `field` | A text input with a label and a hint or error message |
| `item` | A list row that opens a page or turns a setting on or off |
| `progress` | A bar that shows how much of a task is complete |
| `sheet` | A panel that opens from the bottom of the screen |
| `skeleton` | A placeholder for content that is loading |
| `theme` | The colors of all components in light and dark mode |
| `toast` | A short message that closes after a few seconds |

## Theming

Every component uses the colors in `src/ui/theme.blood`, which is copied with the first component you add. Change `accent` to set the main color. The file has separate values for light and dark mode.

## Commands

| Command | Description |
| --- | --- |
| `rubro add <name...>` | Copies components and the files they need. Does not replace files you edited |
| `rubro add <name...> --force` | Also replaces the components you name if you edited them |
| `rubro diff [name...]` | Shows the differences between your files and this version of Rubro |
| `rubro list` | Lists all components |

Pass `--project <folder>` to use an app in another folder.

## Updating

Updating Rubro does not change the files in your app. A new version of Blood or Blood Native can stop a component you copied from compiling.

Run `npx rubro@latest diff` to compare your files with the latest version, and copy the changes you want.

## Platform support

Rubro is tested with the released version of Blood Native and with its `main` branch. If a component does not compile with one of them, open an issue.

The components were tested in Chrome, on an Android emulator and on an Android phone. They have not been tested on an iPhone.

## Contributing

`npm run new badge` creates a component and its test. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The components are [MIT-0](gallery/src/ui/LICENSE): use them without attribution. The command, the site and the gallery app are [MIT](LICENSE).
