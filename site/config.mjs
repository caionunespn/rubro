// Everything about where Rubro lives. Change it here and nowhere else.
export const site = {
  // The address of the site. Links are relative: only the 404 page, canonical links and social cards need it.
  url: process.env.SITE_URL ?? 'https://rubro-ui.pages.dev/',
  repo: 'https://github.com/caionunespn/rubro',
  // While false, pages say that nothing is out yet, and links to the repository are plain text.
  published: false,
  // Proves to Google Search Console who owns the address. It is public by design.
  google: 'tsZUSZrARB9LIkrGzaRfwxBvAeTHBe31f3FtwP7wNDY',
  bloodNative: 'https://github.com/erkamyaman/blood-native',
}
