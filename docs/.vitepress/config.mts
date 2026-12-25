import { defineConfig } from 'vitepress';

const repo = 'https://github.com/stefanpopa/react-native-launch-arguments';

export default defineConfig({
  title: 'React Native Launch Arguments',
  description:
    'Read launch arguments and command-line parameters in React Native iOS and Android apps.',
  lang: 'en-US',
  // GitHub Pages serves the site from a folder named after the repository
  base: '/react-native-launch-arguments/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: 'API', link: '/reference/api', activeMatch: '/reference/' },
      { text: 'Releases', link: `${repo}/releases` },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Passing arguments', link: '/guide/passing-arguments' },
          { text: 'New intents on Android', link: '/guide/new-intents' },
          { text: 'Detox and Maestro', link: '/guide/e2e-testing' },
          { text: 'Testing with Jest', link: '/guide/jest' },
          { text: 'Security', link: '/guide/security' },
          { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          { text: 'Upgrading to 0.2', link: '/guide/upgrading' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'API', link: '/reference/api' },
          { text: 'Argument formats', link: '/reference/formats' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: repo },
      {
        icon: 'npm',
        link: 'https://www.npmjs.com/package/@adeptus_artifex/react-native-launch-arguments',
      },
    ],
    editLink: { pattern: `${repo}/edit/main/docs/:path` },
    search: { provider: 'local' },
    outline: [2, 3],
    footer: { message: 'Released under the MIT License.' },
  },
});
