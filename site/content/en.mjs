export const pages = {
  home: (h) => ({
    title: 'Rubro, UI components for Blood Native and blood-web',
    description: `${h.count} UI components for Blood Native and blood-web. The rubro command copies their source code into your app.`,
    h1: 'UI components for Blood',
    lead: `${h.count} components for native apps with ${h.native} and for the web with ${h.web}. The <code>rubro</code> command copies the source code into your app, where you can edit it.`,
    pick: 'Select a component',
    read: 'Documentation for',
    first: 'Installation',
    file: {
      title: 'Source code in your project',
      text: `<p><code>rubro add card</code> writes the card and its theme to <code>src/ui/</code>. In a Blood Native app that is <code>card.blood</code> and <code>theme.blood</code>, and in a blood-web app <code>card.blood</code>, <code>card.css</code> and <code>theme.css</code>. You can edit them all. Your app does not depend on a Rubro package.</p>`,
      notes: {
        native: ['The name of your app. The command changes only this line.', 'The corner radius of the card.', 'The colors, from <code>theme.blood</code>.'],
        web: ['The corner radius of the card.', 'The colors, from <code>theme.css</code>.'],
      },
    },
    keep: {
      title: 'Updating',
      text: `<p><code>rubro diff</code> compares your files with the version of Rubro you run. The command does not overwrite files you edited unless you pass <code>--force</code>.</p>`,
      caption: 'Output after changing the light accent color to blue.',
    },
    list: { title: 'Components', more: 'More', all: 'More components' },
    tried: {
      title: 'Platform support',
      rows: h.platforms,
      text: `<p>Rubro, Blood Native, blood-web and Blood are alpha software, and their APIs can change. See the ${h.link('introduction/#project-status', 'project status')} and the ${h.link('installation/', 'requirements')}.</p>`,
    },
  }),

  introduction: (h) => ({
    title: 'Introduction',
    description: 'What Rubro is, how it works, the platforms it was tested on, and the license.',
    lead: `Rubro is a set of UI components for apps written in Blood: ${h.counts.native} for ${h.native}, for iOS and Android, and ${h.counts.web} for ${h.web}, for the browser.`,
    html: `
<h2>How it works</h2>
<p>The <code>rubro</code> command copies the source code of a component into your app:</p>
${h.cmd('npx rubro add card')}
<p>The files become part of your project. You import nothing from Rubro, and you can change any line. All components take their look from one file, with a light and a dark version: <code>theme.blood</code> in a Blood Native app and <code>theme.css</code> in a blood-web app. ${h.link('theming/', 'A theme')} changes them all at once.</p>

<h2>Two kits</h2>
<p>There is one package and one command, <code>rubro</code>. It looks at your app and copies the version for Blood Native or the one for blood-web. The names, the parameters and the look are the same wherever the two allow it. The documentation shows one version at a time, and you change it with the selector at the top of the page.</p>
<p>Each version uses what its platform already does well. On the web, <code>select</code> is the list of the browser and <code>dialog</code> is its <code>dialog</code> element.</p>

<h2>Project status</h2>
<p>Rubro is an early alpha. Blood is in pre-alpha, Blood Native is an early alpha and blood-web is experimental, and its authors say not to rely on it. Changes in any of them can require changes in the components. Until Rubro 1.0, function names and parameters can change between minor versions. The ${h.link('changelog/', 'changelog')} lists them.</p>
<p>Updating Rubro does not change the files in your app. A new version of Blood, Blood Native or blood-web can stop a component you copied from compiling.</p>

<h2>Platform support</h2>
${h.table(h.platforms, ['Platform', 'Blood Native', 'blood-web'])}
<p>Every Blood Native component was tested in light and dark mode and with the system text size at 200%. The blood-web components were also tested with only the keyboard, in a right-to-left page and with forced colors. On Android, both kits were tested with TalkBack. On iOS, VoiceOver was not tested yet.</p>

<h2>FAQ</h2>
<h3>Can I use Rubro in a React Native app?</h3>
<p>No. The components are written in Blood and need an app made with Blood Native or blood-web.</p>
<h3>Does it work on Windows?</h3>
<p>The <code>rubro</code> command does. The tools of Blood Native 0.2.2 do not, so use WSL to build a native app. A blood-web app builds on Windows.</p>
<h3>Does Rubro add a dependency to my app?</h3>
<p>No. Your app contains only the files you copied.</p>
<h3>How do I get updates?</h3>
<p>Files in your app do not update automatically. Run <code>npx rubro@latest diff</code> to see what changed. ${h.link('installation/#updating', 'Updating')} has the steps.</p>
<h3>Do I have to give credit?</h3>
<p>No. The components are MIT-0: use them without attribution. The command and the site are MIT.</p>
<h3>What does the name mean?</h3>
<p><em>Rubro</em> is a Portuguese word for a deep red.</p>`,
  }),

  installation: (h) => ({
    title: 'Installation',
    description: 'Requirements of Rubro, and how to add and update components in a Blood Native or blood-web app.',
    lead: 'Add Rubro components to a new or existing app. The selector at the top of the page changes the framework.',
    html: `
<h2>Requirements</h2>
${h.only('native', `<ul>
<li>Blood Native 0.2.2 or later</li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.23</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 or later</li>
<li>${h.a('https://git-scm.com', 'Git')}, only for <code>rubro diff</code></li>
</ul>
${h.note('Windows', `<p>The tools of Blood Native 0.2.2 do not run on Windows. Use ${h.a('https://learn.microsoft.com/windows/wsl/install', 'WSL')} until the next release, which will add support.</p>`)}
<p>The <code>main</code> branch of Blood Native uses Blood 0.0.28. Rubro is tested with it too.</p>`)}
${h.only('web', `<ul>
<li>${h.web} v4. Rubro is tested with the commit <code>${h.rev.slice(0, 7)}</code></li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.28</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 or later, only to run <code>rubro</code></li>
<li>${h.a('https://git-scm.com', 'Git')}, only for <code>rubro diff</code></li>
</ul>
${h.note('blood-web is experimental', '<p>Its authors say that it can change entirely or be removed without notice. Keep the commit in your <code>package.blood</code>, and change it only when you want to.</p>')}`)}

<h2>New app</h2>
${h.only('native', `<p>Check your computer and create an app with Blood Native:</p>
${h.cmd('npx blood-native doctor\nnpx blood-native new my-app\ncd my-app')}
<p><code>doctor</code> lists missing tools, such as a clang version that can compile to WebAssembly.</p>
<p>Add components and start the app:</p>
${h.cmd('npx rubro add card chip\nnpx expo start')}
<p>Scan the QR code with Expo Go, or run <code>npm run web</code> to open the app in a browser.</p>`)}
${h.only('web', `<p>blood-web has no command that creates an app. Start from one of its ${h.a('https://github.com/anomalyco/blood-web/tree/v4/examples', 'examples')}, or put it in the <code>deps</code> of your <code>package.blood</code>. Its name has to be <code>web</code>, because that is how <code>rubro</code> recognizes the app:</p>
${h.code(h.manifest, 'package.blood', true)}`)}

<h2>Existing app</h2>
${h.only('native', `<p>Check the version of Blood Native. Update it if it is older than 0.2.2:</p>
${h.cmd('npm ls blood-native\nnpm install blood-native@latest')}
<p>Then run this in the folder that contains <code>package.json</code>:</p>
${h.cmd('npx rubro add card')}
<p>Rubro does not work in Expo apps written in React, because a Blood Native app does not run React.</p>`)}
${h.only('web', `<p>Run this in the folder that contains <code>package.blood</code>:</p>
${h.cmd('npx rubro add card')}
<p>A component is a <code>.blood</code> file and a <code>.css</code> file. A few also have a <code>.js</code> file, for what neither Blood nor CSS can do in a browser.</p>
<h3>Styles and scripts</h3>
<p>Load the styles in the page that contains your app. Their order does not matter. Load the scripts as modules. <code>rubro add</code> lists the ones you need:</p>
${h.code('<link rel="stylesheet" href="/ui/theme.css">\n<link rel="stylesheet" href="/ui/icon.css">\n<link rel="stylesheet" href="/ui/menu.css">\n<script type="module" src="/ui/arrows.js"></script>', 'index.html', true)}
<p>If you make your pages with <code>web_build</code>, <code>site.add_css_bundle</code> joins the styles in one file. This site does that.</p>`)}

<h2>Adding components</h2>
<p><code>rubro add</code> takes one or more names and also copies the files they need:</p>
${h.only('native', h.run('rubro add card chip', h.cli.native.add))}
${h.only('web', h.run('rubro add card chip', h.cli.web.add))}
<p>Files are written to <code>ui/</code>, in the folder of your app code. That is <code>src/</code>, unless your <code>package.json</code> or <code>package.blood</code> says another one. Files that are already up to date are skipped:</p>
${h.only('native', h.run('rubro add card', h.cli.native.again))}
${h.only('web', h.run('rubro add card', h.cli.web.again))}

<h3>Overwriting files</h3>
<p>If you edited a file, the command stops without copying anything:</p>
${h.run('rubro add card', h.cli.native.blocked)}
<p>Pass <code>--force</code> to replace the components you name. Files they need, such as the theme, are kept if you edited them:</p>
${h.only('native', h.run('rubro add card --force', h.cli.native.force))}
${h.only('web', h.run('rubro add card --force', h.cli.web.force))}

<h2>Other ways to install</h2>
<p><code>rubro</code> is the best way: it finds out which kit your app uses, updates the files you have not edited, and shows what is new. These ways give you the same files, without that.</p>
<h3>shadcn, from GitHub</h3>
${h.only('native', h.cmd('npx shadcn@latest add caionunespn/rubro/card'))}
${h.only('web', `${h.cmd('npx shadcn@latest add caionunespn/rubro/card-web')}
<p>The names of the blood-web components end in <code>-web</code>.</p>`)}
<h3>shadcn, as @rubro</h3>
<p>Tell shadcn once where Rubro is. This adds a line to your <code>package.json</code>:</p>
${h.cmd('npx shadcn@latest registry add "@rubro=https://rubro-ui.pages.dev/r/{name}.json"')}
${h.only('native', h.cmd('npx shadcn@latest add @rubro/card'))}
${h.only('web', `${h.cmd('npx shadcn@latest add @rubro/card-web')}
<p>Without a <code>package.json</code>, use the full address:</p>
${h.cmd('npx shadcn@latest add https://rubro-ui.pages.dev/r/card-web.json')}`)}
<h3>By hand</h3>
<p>Copy the files from the end of each component page, and the ones it says it also copies.</p>
<h3>After you install without rubro</h3>
<ul>
<li>The files start with <code>namespace app.rubro</code>. If the name in your <code>package.blood</code> is not <code>app</code>, change that line in each <code>.blood</code> file, for example to <code>namespace shop.rubro</code>.</li>
<li>shadcn writes to <code>src/ui/</code> for Blood Native and to <code>ui/</code> for blood-web. If your code is in another folder, move the files.</li>
</ul>

<h2>Updating</h2>
<p>Compare your files with the latest version of Rubro:</p>
${h.cmd('npx rubro@latest diff')}
<p>Lines with <code>-</code> are in your file. Lines with <code>+</code> are in Rubro. Copy the changes you want by hand.</p>
<p><code>npx rubro@latest add card</code> updates a component you have not edited. It recognizes the files of every earlier version of Rubro, so your changes are never replaced without <code>--force</code>.</p>
<p>Without names, <code>rubro diff</code> compares every component in your app:</p>
${h.only('native', h.run('rubro diff', h.cli.native.diff, 'diff'))}
${h.only('web', h.run('rubro diff', h.cli.web.diff, 'diff'))}

<h2>Commands</h2>
${h.table([
    ['<code>rubro add &lt;name...&gt;</code>', 'Copies components and the files they need, and updates the ones you have not edited.'],
    ['<code>rubro add &lt;name...&gt; --force</code>', 'Also replaces the components you name if you edited them.'],
    ['<code>rubro diff [name...]</code>', 'Shows the differences between your files and this version of Rubro.'],
    ['<code>rubro theme [name]</code>', 'Changes the look of all components. Without a name, it starts from the theme of your app.'],
    ['<code>rubro list</code>', 'Lists all components.'],
  ], ['Command', 'Description'])}
<p>Every command accepts <code>--project &lt;folder&gt;</code>, for example in a repository with several apps:</p>
${h.cmd('npx rubro add card --project apps/shop')}

<h2>Troubleshooting</h2>
<dl>
<dt><samp>No package.json here, and no package.blood with blood-web in its deps as "web".</samp></dt>
<dd>Run the command in the folder of your app, or pass <code>--project</code>. In a blood-web app, check that the dependency is called <code>web</code>.</dd>
<dt><samp>No src/package.blood here.</samp></dt>
<dd>The app was not created with Blood Native, or its code is in another folder. Set the folder in <code>package.json</code>: <code>"blood-native": { "app": "blood" }</code>.</dd>
<dt><samp>Nothing was copied, because your version is different</samp></dt>
<dd>You edited the file. Run <code>rubro diff</code> to see the changes, then keep your version or pass <code>--force</code>.</dd>
<dt><samp>\`rubro diff\` needs Git, and it was not found.</samp></dt>
<dd>Install Git and open a new terminal. The other commands do not need it.</dd>
<dt>A component does not compile</dt>
<dd>Compare the versions of Blood and of Blood Native or blood-web with the requirements. If they match, ${h.repo('/issues', 'open an issue')} with the version numbers.</dd>
<dt>A blood-web component has no styles, or does not answer to the keyboard</dt>
<dd>The page does not load its <code>.css</code> or <code>.js</code> files. Its page in this documentation lists them.</dd>
</dl>`,
  }),

  usage: (h) => ({
    title: 'Usage',
    description: 'How to call Rubro components, handle their messages, edit the files and test a screen.',
    lead: 'Components are functions that you call from <code>draw</code>. They send messages to your <code>on</code> function.',
    html: `
<h2>Files</h2>
<p><code>npx rubro add chip</code> adds these files to your app:</p>
${h.only('native', h.tree(['chip.blood', 'theme.blood']))}
${h.only('web', h.tree(['chip.blood', 'chip.css', 'theme.css']))}
<p>Commit them with the rest of your code.</p>

<h2>Namespace</h2>
<p>The copied files use the namespace <code>app.rubro</code>, where <code>app</code> is the name in <code>package.blood</code>. Call the functions as <code>rubro.chip</code>. They do not conflict with functions of the same name in your app.</p>

<h2>Drawing a component</h2>
<p>The arguments have the same order: the view, a unique key, the content, and a message or a block that draws the children.</p>
${h.only('native', h.code(h.part('native', 'chip', 'pub fn draw')))}
${h.only('web', h.code(h.part('web', 'chip', 'pub fn draw')))}

<h2>Handling messages</h2>
<p>Components do not keep state. Pass the current value from your state, and update it when the message arrives:</p>
${h.only('native', h.code(h.part('native', 'chip', 'pub fn on')))}
${h.only('web', h.code(h.part('web', 'chip', 'pub fn on')))}
<p>The ${h.link('components/chip/', 'Chip')} page has the complete example.</p>

<h2>Editing a component</h2>
<p>Open the file in <code>src/ui/</code> and change it. To keep the original too, copy the function and give the copy another name.</p>

<h2>Testing</h2>
${h.only('native', `<p>Blood Native can test a screen without a device. Views are addressed by their keys: the chip <code>soul</code> in the row <code>genres</code> of <code>page</code> is <code>page/genres/soul</code>.</p>
${h.code(h.example('native', 'chip_tests'), 'src/main_tests.blood')}
${h.cmd('npx blood-native test')}`)}
${h.only('web', `<p>blood-web can draw a page to HTML without a browser, so a test can look for what has to be in it:</p>
${h.code(h.example('web', 'chip_tests'), 'src/main_tests.blood')}
${h.cmd('blood test')}`)}
<p>The tests of the components are in the Rubro repository and are not copied to your app.</p>`,
  }),

  theming: (h) => ({
    title: 'Themes',
    description: 'Themes for Rubro components: choose the color, the corners, the letters and the outlines, and copy the command that writes them to your app.',
    lead: 'Choose one, change what you want and run the command. It writes one file, and the file is yours.',
    tool: {
      presets: 'Ready themes',
      about: { rubro: ['Rubro', 'Red, the default'], breu: ['Breu', 'Black, square'], caju: ['Caju', 'Orange, round'], mata: ['Mata', 'Green, with serifs'], anil: ['Anil', 'Blue, quiet'], acai: ['Açaí', 'Purple, soft'] },
      names: { color: 'Color', grays: 'Grays', corners: 'Corners', titles: 'Titles', text: 'Text', outline: 'Outline' },
      colors: ['Red', 'Orange', 'Ochre', 'Green', 'Teal', 'Blue', 'Indigo', 'Purple', 'Pink', 'Black'],
      other: 'Another color',
      hex: 'Color in hexadecimal',
      grays: { neutral: 'Neutral', tinted: 'Tinted', warm: 'Warm', cool: 'Cool', paper: 'Paper' },
      letters: { system: 'System', serif: 'Serif', rounded: 'Rounded', mono: 'Mono' },
      outlines: { none: 'None', thin: 'Thin', thick: 'Thick' },
      square: 'square',
      view: 'Preview',
      caption: 'Rubro components, running with blood-web. Those for Blood Native have the same look.',
      link: 'Copy the link to this theme',
      back: 'Back to {name}',
      file: 'See the file',
      moved: { light: 'To be easy to read, light mode uses {light}.', dark: 'To be easy to read, dark mode uses {dark}.', both: 'To be easy to read, light mode uses {light} and dark mode uses {dark}.' },
      rounded: 'Only Apple devices have rounded letters. The others show the ones of the system.',
    },
    html: `
<h2>The command</h2>
<p>All components take their look from one file of your app: <code>src/ui/theme.blood</code> with Blood Native, and <code>src/ui/theme.css</code> with blood-web. <code>rubro theme</code> writes that file and no other.</p>
${h.cmd('npx rubro theme caju --corners 1')}
<p>Without the name of a theme, it starts from the one your app has. This changes only the outlines:</p>
${h.cmd('npx rubro theme --outline thick')}
${h.table([
    ['<code>--color</code>', 'The main color, in six digits, such as <code>0A66C2</code>.'],
    ['<code>--grays</code>', 'The backgrounds and the texts: <code>neutral</code>, <code>tinted</code> with the main color, <code>warm</code>, <code>cool</code>, or <code>paper</code>, which is white and black.'],
    ['<code>--corners</code>', 'From 0 to 2. 0 is square, 1 is the look of Rubro, and 2 is twice as round.'],
    ['<code>--titles</code>', 'The letters of titles: <code>system</code>, <code>serif</code>, <code>rounded</code>, <code>mono</code>, or the name of a font.'],
    ['<code>--text</code>', 'The letters of everything else, with the same options.'],
    ['<code>--outline</code>', 'The line around cards and windows: <code>none</code>, <code>thin</code> or <code>thick</code>.'],
  ], ['Option', 'What it changes'])}
<p><code>npx rubro theme</code> alone lists the ready themes and shows the command of the one your app has. Their names are words in Portuguese: <em>rubro</em> is a deep red, <em>breu</em> is pitch, <em>caju</em> is the cashew fruit, <em>mata</em> is a forest, <em>anil</em> is indigo and <em>açaí</em> is a purple berry.</p>

<h2>Colors that can be read</h2>
<p>You choose one color, and the command works out the others for light and dark mode. Text has a contrast ratio of at least 4.5:1, and buttons, the edges of inputs and the colors of charts have at least 3:1 on the page and on a card. A color that is too light or too dark for that moves only as far as it has to, and the command says so.</p>
<p>The colors of a chart come after the main one in an order where neighbors are easy to tell apart, also for people who do not see red or green well.</p>

<h2>Your own font</h2>
<p>Give the name of a font that your app has:</p>
${h.cmd('npx rubro theme mata --titles "Playfair Display"')}
${h.only('native', `<p>Put the font in the app first. In an Expo app, the ${h.a('https://docs.expo.dev/versions/latest/sdk/font/', '<code>expo-font</code>')} plugin does it.</p>`)}
${h.only('web', '<p>Load the font in your page first, with <code>@font-face</code> or with a link. Until it loads, the page shows the font of the system.</p>')}

<h2>Changing the file</h2>
<p>You can also edit the file. This example changes the main color in light mode:</p>
${h.only('native', h.run('rubro diff theme', h.cli.native.theme, 'diff'))}
${h.only('web', h.run('rubro diff theme', h.cli.web.theme, 'diff'))}
<p>From then on, <code>rubro theme</code> leaves your changes alone, unless you pass <code>--force</code>. Keep a contrast ratio of at least 4.5:1 between the main color and the text on it.</p>
${h.palette}
<p>On the web, the names start with <code>--rubro-</code> and have hyphens, as in <code>--rubro-on-accent</code>. The file also has the corners, the width of the outlines, the letters and the colors of charts. The ${h.link('components/theme/', 'Theme')} page describes each value.</p>

<h2>Your own views</h2>
<p>Take the colors and the letters from the same file, and your views change with the theme:</p>
${h.only('native', h.code('let t = rubro.theme(v.env.dark)\nlet title = rubro.title_font(mut v)\nv.col("page", native.Style { flex: 1.0, background: t.page }) { v =>\n    v.text("title", "Records", native.Style { font: title, color: t.ink, font_size: 28.0 })\n}', undefined, true))}
${h.only('web', h.code('body {\n  background: var(--rubro-page);\n  color: var(--rubro-ink);\n}\nh1 { font-family: var(--rubro-title-font); }\n.cover { border-radius: calc(20px * var(--rubro-round)); }', 'src/app.css'))}

<h2>Dark mode</h2>
<p>The components follow the setting of the system and need no configuration.</p>
${h.only('web', '<p>To let people choose, put <code>data-theme="light"</code> or <code>data-theme="dark"</code> on the <code>html</code> element.</p>')}

<h2>Status colors</h2>
<p><code>badge</code> and <code>banner</code> take the colors for success, warning and error from ${h.link('components/tone/', 'Tone')}, which is copied with them. A theme does not change them. Edit the values there.</p>

<h2>Near Material and iOS</h2>
<p>These two come near looks that people know from their phones. They change the colors, the corners and the outlines, and the components keep their sizes and the way they work.</p>
<p>Near Material:</p>
${h.theme('acai', { color: '6750A4', corners: 0.8 })}
<p>Near iOS:</p>
${h.theme('acai', { color: '0068DF', grays: 'cool', corners: 1.4 })}

<h2>From Rubro 0.1</h2>
<p>Before 0.2, the file had only colors. Run the command without a theme in an app from that time:</p>
${h.cmd('npx rubro theme')}
<p>It keeps your colors and adds the rest. Then it lists the components that are from an older version, with the command that updates them. If you changed more than the colors, it writes nothing, and <code>rubro diff theme</code> shows what is new.</p>`,
  }),

  components: (h) => ({
    title: 'Components',
    description: `The ${h.count} components of Rubro and their colors, with demos, usage and API reference.`,
    lead: `${h.counts.native} components for Blood Native and ${h.counts.web} for blood-web, and the two files with their look. Every state of the native ones is in ${h.a(h.catalog, 'the catalog')}.`,
  }),

  contributing: (h) => ({
    title: 'Contributing',
    description: 'How to set up the Rubro repository, create a component and open a pull request.',
    lead: 'Bug fixes, components and questions are welcome in English or Portuguese. Open an issue before you start a new component.',
    html: `
<h2>Setup</h2>
<p>You need Node 22.13 or later and Git. The components for Blood Native need Blood 0.0.23, and those for blood-web and this site need Blood 0.0.28.</p>
${h.cmd(`git clone ${h.repoUrl}\ncd rubro\nnpm ci --prefix gallery\nnpm --prefix gallery run doctor\nnpm run web`)}
<p><code>doctor</code> lists missing tools. <code>npm run web</code> opens the gallery, an app that shows every component, on port 4800. It reloads when you save a file.</p>
<p><code>npm run gallery:web</code> opens the same gallery with the components for blood-web, on port 4812.</p>
${h.note('Windows', '<p>Use WSL, or follow the Windows steps in <code>CONTRIBUTING.md</code>.</p>')}

<h2>Creating a component</h2>
${h.cmd('npm run new countdown')}
<p>This creates <code>gallery/src/ui/countdown.blood</code> and its test, and adds a line to <code>gallery/registry.json</code>. Write the component, then add it to <code>gallery/src/main.blood</code>.</p>
<p>The version for blood-web is in <code>web/ui/</code>, with its styles in a <code>.css</code> file, and its gallery is <code>web/main.blood</code>. Both versions have the same names and parameters, unless their platforms do not allow it, and <code>npm test</code> compares them.</p>

<h2>Requirements for components</h2>
<ul>
<li>It is useful in many apps.</li>
<li>It is one file and depends only on <code>theme</code> or on components listed in <code>needs</code>.</li>
<li>Its colors, corners, outlines and letters come from <code>theme</code>, and the colors of a status from <code>tone</code>. It works in light and dark mode.</li>
<li>Touch areas are at least 48 points, or 44 pixels on the web, and the layout supports large text.</li>
<li>Screen readers read its name, role and state.</li>
<li>Every public function has a <code>///</code> comment and tests.</li>
<li>It has no options without a known use.</li>
</ul>

<h2>Pull requests</h2>
<p>Run the tests before you open a pull request:</p>
${h.cmd('npm test\nnpm run test:components\nnpm run test:web\nnpm run test:compiles\nnpm run test:browser')}
<p>They test the command, the components of both kits, whether each component compiles by itself in an empty app, and the web components in Chrome. In the pull request, list the platforms you tested on. Add a screenshot if the appearance changed.</p>

<h2>Website</h2>
<p>The pages are drawn by <code>site/app</code>, a blood-web program that uses Rubro. A Node script gives it the texts, the examples and the parameters:</p>
${h.cmd('node site/build.mjs\nnode site/serve.mjs')}
<p>The texts are in <code>site/content/</code>, in English and Portuguese. The examples are in <code>site/examples/</code>. Run <code>node --test site/site.test.mjs</code> to compile the examples and check the links.</p>`,
  }),

  changelog: () => ({
    title: 'Changelog',
    description: 'The versions of Rubro and what changed in each one.',
  }),

  platforms: [['Chrome on a computer', 'Tested', 'Tested'], ['Android emulator', 'Tested', 'Tested'], ['Android phone', 'Tested', 'Tested'], ['iPhone', 'Not tested', 'Not tested'], ['Firefox and Safari', 'Not tested', 'Not tested']],

  missing: { title: 'Page not found', lead: 'This page does not exist.', home: 'Home', components: 'Components' },
}
