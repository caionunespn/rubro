# Rubro, visual identity

The name is a Portuguese word for a deep red. The identity uses that red for what you do, and nothing else.

## Mark

- The **wordmark** is "rubro" in lower case, in Atkinson Hyperlegible Next at weight 800. The last "o" is a ring, partly filled with red. The level refers to the bag in the logo of Blood Native.
- The **symbol** is that "o" alone.
- Letters and ring are ink on light and white on dark. The level is `#C4122F` on light and `#F2405C` on dark. On red, everything is white. Never another color, an outline, a shadow or an effect.
- Keep half the height of the "o" free around it. Smallest sizes: wordmark 24 px tall, symbol 16 px.
- Files for others to use: `src/public/brand/`. The drawing itself: `src/brand/mark.json`.

## Color

The site is an app of blood-web that uses Rubro: its colors are those of `web/ui/theme.css`, and its buttons, badges, notes and selector are Rubro components. Change a color there, not here. These are the additions, in `src/style.css`:

| Name | Light | Dark | For |
| --- | --- | --- | --- |
| `do` | `#C4122F` | `#FF7387` | Red as text: commands, links, notes in the margin |
| `field` | `#C4122F` | `#8E0F26` | The large red ground of the home page |
| `str` | `#0B5F6B` | `#7CCBD6` | Text and numbers in code |
| `wrong`, `right` | `#B3261E`, `#17633C` | `#FF8A7D`, `#7FD1A0` | Lines of a diff |

**Red marks what you do.** A command, a link, the place where you are, an instruction. It does not decorate. The one large red area is the top of the home page.

## Type

- **Atkinson Hyperlegible Next** (variable): headings at weight 700, text at 400, 18 px with a line height of 1.65.
- **Atkinson Hyperlegible Mono** (variable): code, commands and file names, nothing else. At least 15 px with a line height of 1.65.
- Small text is at least 15 px. Text has no negative letter spacing. Headings have at most -0.01em and a line height of 1.1 or more.
- Both have the SIL Open Font License and are served by the site. The licenses are in `src/fonts/`.
- A line of text is at most 40 rem wide.

## Copy

- Documentation voice: say what it is, then how to use it. No slogans, metaphors or asides.
- Headings are the words people search for: Installation, Usage, Themes, API reference, Accessibility.
- A component page has one order: description, demo, Installation, Usage, API reference, Accessibility, Source.
- Component names are capitalized in menus and titles (Button) and lower case in code (`button`).

## Two kits

- One page describes a component for both kits. The selector at the top hides what is about the other kit, and remembers the choice. Without JavaScript both parts are there, each with its name.
- What is the same for both is written once. A component of one kit says so in a note at the top, and in the menu.

## Rules

- A thin neutral line separates the menu from the page. The menu shows its scrollbar only under the pointer or with keyboard focus. Each page ends with the symbol, which fills once when it comes into view. With reduced motion it does not animate.
- A demo is always the real component in the phone, never a picture of it. Only the list of components has pictures, and each one links to its demo.
- The page of themes shows colors that are not ours, so its controls are in ink, and only the command is red. What it shows is made by the code of `rubro theme`, never by a copy of it.
- Groups are made with space and thin lines. A box is for code, or for a note people must not miss.
- No blood, drops, gradients or glow. The level in the mark is the only reference.
- The Copy button never covers code.
- Text has a contrast of at least 4.5 to 1, focus is a 3 px outline, and everything works with the keyboard and from 360 px wide.
- Say what is not done yet. No numbers of users, downloads or quotes that do not exist.
