# Contributing

Fixes, components and questions are welcome, in English or Portuguese. For a new component, open an issue first, so that you don't write something that won't fit.

## Set up

There are two kits with the same components: `gallery/` for Blood Native and `web/` for blood-web. You can work on one without the tools of the other.

### Blood Native

You need Node 22.13 or later, Git and [Blood](https://blood-lang.org) 0.0.23.

```sh
npm ci --prefix gallery
npm --prefix gallery run doctor
npm run web
```

`doctor` says what your computer is missing. `web` opens the gallery on port 4800 and reloads when you save.

The gallery uses the released Blood Native, whose tools do not run on Windows yet. There, install Blood 0.0.28, put a build of its `main` branch in place after `npm ci`, and run the component tests in a "x64 Native Tools" prompt with LLVM in the `PATH`:

```sh
cd gallery
npm install --no-save ./vendor/blood-native-main.tgz
```

That build writes 0.0.28 into `gallery/workspace.blood`. Leave that change out of your commit: the file is for the released version.

### blood-web

You need Node 22.13 or later, Git, Blood 0.0.28 and Chrome. This compiles the gallery and shows it on port 4812. Run it again after a change:

```sh
npm run gallery:web
```

## Where things are

| Folder | What is in it |
| --- | --- |
| `gallery/src/ui/` | The Blood Native components and their tests. These files are what people copy |
| `gallery/src/main.blood` | The app that shows them |
| `gallery/stories/` | Every state of the native components, as stories for [Rubrica](https://rubrica-ui.pages.dev/). The site shows them at `/stories/` |
| `gallery/registry.json` | The list of components, and what each one needs |
| `web/` | The same for blood-web: `web/ui/`, with a `.css` file for each component and a `.js` file for a few, `web/main.blood` and `web/registry.json` |
| `lib/`, `bin/` | The `rubro` command |
| `site/` | The website. `build.mjs` collects texts and demos, and `app/` draws the pages with blood-web |

## A new component

```sh
npm run new countdown
```

This makes `countdown.blood`, its test and its line in `gallery/registry.json`. Write it, show it in the gallery, and it is ready when:

- people would otherwise write it again in each app
- it works with the released Blood Native, so it uses nothing that only `main` has
- one file holds it, and it needs only `theme` or another component listed in `needs`
- its colors, corners, outlines and letters come from `theme`, so it follows every theme, and it looks right in light and dark mode
- a finger gets at least 48 points, and large system letters fit
- a screen reader says what it is and in which state
- each public function has a `///` line, and its tests cover what it does
- each state worth seeing is a story in `gallery/stories/`
- it has no option that nobody asked for: people can change the file

The same component for blood-web goes to `web/ui/`, with the same name and the same parameters where that makes sense. It uses the element the browser already has, such as `<dialog>` or `<select>`, and a script only for what neither Blood nor CSS can do. Both kits have the same components. If you can write only one of the two, say so in the pull request and the other can come from somebody else.

## Before you open a pull request

```sh
npm test                    # the command, a few seconds
npm run test:components     # the components
npm run test:compiles       # each component alone in an empty app
npm run test:web            # the components for blood-web
npm run test:browser        # the same in Chrome: focus, keyboard and styles
```

Say on which platforms you looked at it, and add a picture if the look changed.

## Releases

Every change people will notice gets a line in `CHANGELOG.md`. A changed signature is a breaking change, even though nobody's copy breaks: it raises the minor version until 1.0. The version is in `package.json` and `gallery/src/package.blood`, and `npm test` compares the two.

Run `npm run released` last, when the components are final. It adds them to `released.json` and `web/released.json`, which tell `rubro add` whether a file in an app is an old version or was edited, and writes `registry.json`, the list for shadcn.
