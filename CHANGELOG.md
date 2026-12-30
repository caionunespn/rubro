# Changelog

## 0.1.7 (30 December 2026)

- The components for blood-web work with its newest version, of 30 December 2026, and Blood 0.0.28. For an older one, stay with Rubro 0.1.6.
- `toast` for blood-web closes by itself only with `rubro.toast_time(mut sub, "toast", s.toast, .ToastGone)` in the `App.listen` of your app, where blood-web now has its timers
- `radio` and `rating` for blood-web need `arrows.js` on the page. `rubro add` copies it and says so.
- Components can also be installed with shadcn: `npx shadcn@latest add caionunespn/rubro/calendar`, or `calendar-web` for blood-web
- Tested with Blood 0.0.28 and the `main` branch of Blood Native

## 0.1.6 (30 December 2026)

- Rubro for blood-web: `rubro add` sees which of the two an app uses, and copies the components with their `.css` files, and `.js` for what needs it. 38 components, tested with blood-web v4 and Blood 0.0.26
- The documentation has a selector for the two, and is made with blood-web and Rubro
- New components: `calendar`, `code`, `combobox`, `editable`, `menu`, `modal`, `password`, `rating`, `slider`, `sortable`, `steps` and `textarea`, and `note`, the help and errors under an input
- Disabled: `accordion_with`, `card_button_with`, `chip_with`, `icon_button_with`, `item_with`, `item_value_with`, `item_switch_with`, `search_with`, `stepper_with` and `tabs_with`, and single options of `radio`
- Disabled or with an error: `checkbox_with`, `radio_with` and `select_with`. A checkbox can also be partly on.
- `field` looks and reads disabled when its input has `editable: false`
- TalkBack reads a new `banner` or `toast`, the error of a `field` when it appears, and what a press changed in `accordion`, `checkbox`, `item_switch`, `radio` and `stepper`
- `checkbox` compiles with Blood 0.0.26
- In a browser, `search` shows its text and can be typed in. Its box covered the input.

## 0.1.5 (29 December 2026)

- New components: `accordion`, `badge`, `banner`, `empty`, `group`, `icon`, `radio`, `search`, `select` and `stepper`, and `tone`, the colors of a status
- `icon` has 28 icons, drawn in the file, and `icon_button`
- New rows in `item`: `item_value`, with a value at its end, and `item_text`, which only shows something
- `rubro add` updates files that you never changed, without `--force`. It still stops at a file you changed.
- `rubro diff` says when a file is only from an older version

## 0.1.4 (28 December 2026)

- New components: `checkbox`, `dialog` and `tabs`
- `sheet` keeps the light or dark mode the app chose. On iOS and in a browser, its content went back to the mode of the phone.
- `sheet` dims the page in a browser, and says where to draw it so that it covers a tab bar
- `card_header` and `skeletons` work before other components in a function for any `Msg`. Blood refused some of them.

## 0.1.3 (27 December 2026)

- The npm page shows the README in English. It got the Portuguese one. The components did not change.

## 0.1.2 (27 December 2026)

- New button kinds: `Outline` has only a border, `Plain` only text
- New card parts: `card_header`, with a title that screen readers find as a heading, and `card_footer`, for buttons

## 0.1.1 (27 December 2026)

- `rubro diff` shows the error of Git when Git fails. It could say that Git was not found.
- The README has pictures of the components. The components did not change.

## 0.1.0 (27 December 2026)

Early alpha: names and parameters can change in any minor version until 1.0.

- The `rubro` command: `add`, `diff` and `list`
- Ten components: `avatar`, `button`, `card`, `chip`, `field`, `item`, `progress`, `sheet`, `skeleton` and `toast`, and the `theme` they share
