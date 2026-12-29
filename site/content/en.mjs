export const pages = {
  home: (h) => ({
    title: 'Rubro, UI components for Blood Native',
    description: `${h.count} UI components for Blood Native. The rubro command copies their source code into your app.`,
    h1: 'UI components for Blood Native',
    lead: `${h.count} components for native iOS and Android apps written in Blood with ${h.native}. The <code>rubro</code> command copies the source code into your app, where you can edit it.`,
    pick: 'Select a component',
    read: 'Documentation for',
    first: 'Installation',
    file: {
      title: 'Source code in your project',
      text: `<p><code>rubro add card</code> writes <code>card.blood</code> and <code>theme.blood</code> to <code>src/ui/</code>. You can edit both files. Your app does not depend on a Rubro package.</p>`,
      notes: ['The name of your app. The command changes only this line.', 'The corner radius of the card.', 'The colors, from <code>theme.blood</code>.'],
    },
    keep: {
      title: 'Updating',
      text: `<p><code>rubro diff</code> compares your files with the version of Rubro you run. The command does not overwrite files you edited unless you pass <code>--force</code>.</p>`,
      caption: 'Output after changing the light accent color to blue.',
    },
    list: { title: 'Components' },
    tried: {
      title: 'Platform support',
      rows: h.platforms,
      text: `<p>Rubro, Blood Native and Blood are alpha software, and their APIs can change. See the ${h.link('introduction/#project-status', 'project status')} and the ${h.link('installation/', 'requirements')}.</p>`,
    },
  }),

  introduction: (h) => ({
    title: 'Introduction',
    description: 'What Rubro is, how it works, the platforms it was tested on, and the license.',
    lead: `Rubro is a set of ${h.count.toLowerCase()} UI components for ${h.native}, the framework for native iOS and Android apps written in Blood.`,
    html: `
<h2>How it works</h2>
<p>The <code>rubro</code> command copies the source code of a component into your app:</p>
${h.cmd('npx rubro add card')}
<p>The files become part of your project. You import nothing from Rubro, and you can change any line. All components take their colors from one file, <code>theme.blood</code>, which has a light and a dark version.</p>

<h2>Project status</h2>
<p>Rubro is an early alpha. Blood is in pre-alpha and Blood Native is an early alpha, and changes in either can require changes in the components. Until Rubro 1.0, function names and parameters can change between minor versions. The ${h.link('changelog/', 'changelog')} lists them.</p>
<p>Updating Rubro does not change the files in your app. A new version of Blood or Blood Native can stop a component you copied from compiling.</p>

<h2>Platform support</h2>
${h.table(h.platforms, ['Platform', 'Status'])}
<p>On an Android emulator and an Android phone, every component was tested in light and dark mode and with the system text size at 200%. The components that are new in 0.1.5 were tested on the phone, not on the emulator.</p>

<h2>FAQ</h2>
<h3>Can I use Rubro in a React Native app?</h3>
<p>No. The components are written in Blood and need an app made with Blood Native.</p>
<h3>Does it work on Windows?</h3>
<p>The <code>rubro</code> command does. The tools of Blood Native 0.2.2 do not, so use WSL to build your app.</p>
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
    description: 'Requirements of Rubro, how to create a Blood Native app, and how to add and update components.',
    lead: 'Add Rubro components to a new or existing Blood Native app.',
    html: `
<h2>Requirements</h2>
<ul>
<li>Blood Native 0.2.2 or later</li>
<li>${h.a('https://blood-lang.org', 'Blood')} 0.0.23</li>
<li>${h.a('https://nodejs.org', 'Node')} 22.13 or later</li>
<li>${h.a('https://git-scm.com', 'Git')}, only for <code>rubro diff</code></li>
</ul>
<p class="note"><strong>Windows:</strong> the tools of Blood Native 0.2.2 do not run on Windows. Use ${h.a('https://learn.microsoft.com/windows/wsl/install', 'WSL')} until the next release, which will add support.</p>
<p>The <code>main</code> branch of Blood Native uses Blood 0.0.25. Rubro is tested with it too.</p>

<h2>New app</h2>
<p>Check your computer and create an app with Blood Native:</p>
${h.cmd('npx blood-native doctor\nnpx blood-native new my-app\ncd my-app')}
<p><code>doctor</code> lists missing tools, such as a clang version that can compile to WebAssembly.</p>
<p>Add components and start the app:</p>
${h.cmd('npx rubro add card chip\nnpx expo start')}
<p>Scan the QR code with Expo Go, or run <code>npm run web</code> to open the app in a browser.</p>

<h2>Existing app</h2>
<p>Check the version of Blood Native. Update it if it is older than 0.2.2:</p>
${h.cmd('npm ls blood-native\nnpm install blood-native@latest')}
<p>Then run this in the folder that contains <code>package.json</code>:</p>
${h.cmd('npx rubro add card')}
<p>Rubro does not work in Expo apps written in React, because a Blood Native app does not run React.</p>

<h2>Adding components</h2>
<p><code>rubro add</code> takes one or more names and also copies the files they need:</p>
${h.run('rubro add card chip', h.cli.add)}
<p>Files are written to <code>src/ui/</code>. If your <code>package.json</code> sets another folder for the app code, they are written to <code>ui/</code> inside that folder. Files that are already up to date are skipped:</p>
${h.run('rubro add card', h.cli.again)}

<h3>Overwriting files</h3>
<p>If you edited a file, the command stops without copying anything:</p>
${h.run('rubro add card', h.cli.blocked)}
<p>Pass <code>--force</code> to replace the components you name. Files they need, such as <code>theme.blood</code>, are kept if you edited them:</p>
${h.run('rubro add card --force', h.cli.force)}

<h2>Updating</h2>
<p>Compare your files with the latest version of Rubro:</p>
${h.cmd('npx rubro@latest diff')}
<p>Lines with <code>-</code> are in your file. Lines with <code>+</code> are in Rubro. Copy the changes you want by hand.</p>
<p><code>npx rubro@latest add card</code> updates a component you have not edited. It recognizes the files of every earlier version of Rubro, so your changes are never replaced without <code>--force</code>.</p>
<p>Without names, <code>rubro diff</code> compares every component in your app:</p>
${h.run('rubro diff', h.cli.diff, 'diff')}

<h2>Commands</h2>
${h.table([
    ['<code>rubro add &lt;name...&gt;</code>', 'Copies components and the files they need, and updates the ones you have not edited.'],
    ['<code>rubro add &lt;name...&gt; --force</code>', 'Also replaces the components you name if you edited them.'],
    ['<code>rubro diff [name...]</code>', 'Shows the differences between your files and this version of Rubro.'],
    ['<code>rubro list</code>', 'Lists all components.'],
  ], ['Command', 'Description'])}
<p>Every command accepts <code>--project &lt;folder&gt;</code>, for example in a repository with several apps:</p>
${h.cmd('npx rubro add card --project apps/shop')}

<h2>Troubleshooting</h2>
<dl>
<dt><samp>No package.json here.</samp></dt>
<dd>Run the command in the folder of your app, or pass <code>--project</code>.</dd>
<dt><samp>No src/package.blood here.</samp></dt>
<dd>The app was not created with Blood Native, or its code is in another folder. Set the folder in <code>package.json</code>: <code>"blood-native": { "app": "blood" }</code>.</dd>
<dt><samp>Nothing was copied, because your version is different</samp></dt>
<dd>You edited the file. Run <code>rubro diff</code> to see the changes, then keep your version or pass <code>--force</code>.</dd>
<dt><samp>\`rubro diff\` needs Git, and it was not found.</samp></dt>
<dd>Install Git and open a new terminal. The other commands do not need it.</dd>
<dt>A component does not compile</dt>
<dd>Run <code>npx blood-native --version</code> and <code>blood --version</code>. If they meet the requirements, ${h.repo('/issues', 'open an issue')} with both version numbers.</dd>
</dl>`,
  }),

  usage: (h) => ({
    title: 'Usage',
    description: 'How to call Rubro components, handle their messages, edit the files and test a screen.',
    lead: 'Components are functions that you call from <code>draw</code>. They send messages to your <code>on</code> function.',
    html: `
<h2>Files</h2>
<p><code>npx rubro add chip</code> adds two files to your app:</p>
${h.tree}
<p>Commit them with the rest of your code.</p>

<h2>Namespace</h2>
<p>The copied files use the namespace <code>app.rubro</code>, where <code>app</code> is the name in <code>src/package.blood</code>. Call the functions as <code>rubro.chip</code>. They do not conflict with functions of the same name in your app.</p>

<h2>Drawing a component</h2>
<p>The arguments follow the order used by Blood Native: the view, a unique key, the content, and a message or a block that draws the children.</p>
${h.blood(h.part('chip', 'pub fn draw'))}

<h2>Handling messages</h2>
<p>Components do not keep state. Pass the current value from your state, and update it when the message arrives:</p>
${h.blood(h.part('chip', 'pub fn on'))}
<p>The ${h.link('components/chip/', 'Chip')} page has the complete example.</p>

<h2>Editing a component</h2>
<p>Open the file in <code>src/ui/</code> and change it. To keep the original too, copy the function and give the copy another name.</p>

<h2>Testing</h2>
<p>Blood Native can test a screen without a device. Views are addressed by their keys: the chip <code>soul</code> in the row <code>genres</code> of <code>page</code> is <code>page/genres/soul</code>.</p>
${h.blood(h.example('chip_tests'), 'src/main_tests.blood')}
${h.cmd('npx blood-native test')}
<p>The tests of the components are in the Rubro repository and are not copied to your app.</p>`,
  }),

  theming: (h) => ({
    title: 'Theming',
    description: 'How to change the colors of Rubro components and support dark mode.',
    lead: 'All components take their colors from <code>src/ui/theme.blood</code>.',
    html: `
<h2>Changing colors</h2>
<p>Edit the values in <code>LIGHT</code> and <code>DARK</code>. This example changes the main color in light mode:</p>
${h.run('rubro diff theme', h.cli.theme, 'diff')}
<p>Keep a contrast ratio of at least 4.5:1 between <code>accent</code> and <code>on_accent</code>, the color of the text on it.</p>

<h2>Color reference</h2>
${h.palette}
<p>The ${h.link('components/theme/', 'Theme')} page describes each color.</p>

<h2>Status colors</h2>
<p><code>badge</code> and <code>banner</code> take the colors for success, warning and error from <code>src/ui/tone.blood</code>, which is copied with them. Edit the values there. The ${h.link('components/tone/', 'Tone')} page describes them.</p>

<h2>Dark mode</h2>
<p>The components follow the system setting and need no configuration. In your own views, pass <code>v.env.dark</code> to <code>rubro.theme</code>:</p>
${h.blood('let t = rubro.theme(v.env.dark)\nv.col("page", native.Style { flex: 1.0, background: t.page }) { v => .. }', undefined, ' wrap')}`,
  }),

  components: (h) => ({
    title: 'Components',
    description: `The ${h.count.toLowerCase()} components of Rubro and their colors, with demos, usage and API reference.`,
    lead: `${h.count} components, and the two files with their colors.`,
  }),

  contributing: (h) => ({
    title: 'Contributing',
    description: 'How to set up the Rubro repository, create a component and open a pull request.',
    lead: 'Bug fixes, components and questions are welcome in English or Portuguese. Open an issue before you start a new component.',
    html: `
<h2>Setup</h2>
<p>You need Node 22.13 or later, Git and Blood 0.0.23.</p>
${h.cmd(`git clone ${h.repoUrl}\ncd rubro\nnpm ci --prefix gallery\nnpm --prefix gallery run doctor\nnpm run web`)}
<p><code>doctor</code> lists missing tools. <code>npm run web</code> opens the gallery, an app that shows every component, on port 4800. It reloads when you save a file.</p>
<p class="note"><strong>Windows:</strong> use WSL, or follow the Windows steps in <code>CONTRIBUTING.md</code>.</p>

<h2>Creating a component</h2>
${h.cmd('npm run new rating')}
<p>This creates <code>gallery/src/ui/rating.blood</code> and its test, and adds a line to <code>registry.json</code>. Write the component, then add it to <code>gallery/src/main.blood</code>.</p>

<h2>Requirements for components</h2>
<ul>
<li>It is useful in many apps.</li>
<li>It is one file and depends only on <code>theme</code> or on components listed in <code>needs</code>.</li>
<li>It takes its colors from <code>theme</code> or <code>tone</code> and works in light and dark mode.</li>
<li>Touch areas are at least 48 points, and the layout supports large system text.</li>
<li>Screen readers read its name, role and state.</li>
<li>Every public function has a <code>///</code> comment and tests.</li>
<li>It has no options without a known use.</li>
</ul>

<h2>Pull requests</h2>
<p>Run the tests before you open a pull request:</p>
${h.cmd('npm test\nnpm run test:components\nnpm run test:compiles')}
<p>They test the command, the components, and whether each component compiles by itself in an empty app. In the pull request, list the platforms you tested on. Add a screenshot if the appearance changed.</p>

<h2>Website</h2>
<p>The site is generated by a Node script without dependencies:</p>
${h.cmd('node site/build.mjs\nnode site/serve.mjs')}
<p>The texts are in <code>site/content/</code>, in English and Portuguese. The examples are in <code>site/examples/</code>. Run <code>node --test site/site.test.mjs</code> to compile the examples and check the links.</p>`,
  }),

  changelog: () => ({
    title: 'Changelog',
    description: 'The versions of Rubro and what changed in each one.',
  }),

  platforms: [['Web, browser preview in Chrome', 'Tested'], ['Android emulator', 'Tested'], ['Android phone', 'Tested'], ['iOS', 'Not tested']],

  missing: { title: 'Page not found', lead: 'This page does not exist.', home: 'Home', components: 'Components' },
}
