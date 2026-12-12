import { viteBundler } from '@vuepress/bundler-vite'
import { searchPlugin } from '@vuepress/plugin-search'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

const hostname = 'https://docs.passtuck.com'
const imports = ['bitwarden', '1password', 'lastpass', 'chrome', 'edge', 'firefox', 'safari', 'proton-pass', 'keepass', 'dashlane', 'nordpass']
const faq = ['general', 'security', 'team', 'plans', 'apps', 'account', 'compare', 'segments', 'tools']

const sidebar = (p: string, t: Record<string, string>) => [
  { text: t.start, children: [`${p}guide/`, `${p}apps/desktop.md`, `${p}apps/extension.md`, `${p}apps/telegram.md`] },
  { text: t.import, collapsible: true, children: [`${p}import/`, ...imports.map(s => `${p}import/${s}.md`)] },
  { text: t.security, children: [`${p}security/`, `${p}security/policy.md`] },
  { text: t.faq, collapsible: true, children: faq.map(s => `${p}faq/${s}.md`) },
  { text: t.dev, children: [`${p}dev/`, `${p}dev/self-hosting.md`, `${p}dev/architecture.md`, `${p}dev/api.md`, `${p}dev/server.md`, `${p}dev/web-client.md`, `${p}dev/extension.md`, `${p}dev/desktop.md`, `${p}dev/contributing.md`, `${p}dev/code-of-conduct.md`] },
]

const navbar = (p: string, t: Record<string, string>) => [
  { text: t.start, link: `${p}guide/` },
  { text: t.import, link: `${p}import/` },
  { text: t.security, link: `${p}security/` },
  { text: t.faq, link: `${p}faq/` },
  { text: t.dev, link: `${p}dev/` },
  { text: 'passtuck.com', link: p === '/' ? 'https://passtuck.com' : 'https://passtuck.com/en' },
]

const uk = { start: 'Початок', import: 'Імпорт', security: 'Безпека', faq: 'Питання', dev: 'Розробникам' }
const en = { start: 'Get started', import: 'Import', security: 'Security', faq: 'FAQ', dev: 'Developers' }

export default defineUserConfig({
  lang: 'uk-UA',
  title: 'Passtuck Docs',
  locales: {
    '/': { lang: 'uk-UA', title: 'Passtuck Docs', description: 'Документація Passtuck: менеджер паролів для команд із наскрізним шифруванням.' },
    '/en/': { lang: 'en-US', title: 'Passtuck Docs', description: 'Passtuck documentation: an end-to-end encrypted password manager for teams.' },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#5c3efc' }],
  ],
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),
  theme: defaultTheme({
    hostname,
    logo: '/logo-light.svg',
    logoDark: '/logo-dark.svg',
    repo: 'passtuck',
    repoLabel: 'GitHub',
    contributors: false,
    themePlugins: {
      seo: { canonical: hostname, fallBackImage: `${hostname}/og.png`, author: { name: 'Passtuck', url: 'https://passtuck.com' } },
      sitemap: {},
    },
    locales: {
      '/': {
        selectLanguageName: 'Українська', selectLanguageText: 'Мова', navbar: navbar('/', uk), sidebar: sidebar('/', uk),
        lastUpdatedText: 'Оновлено', prev: 'Назад', next: 'Далі', notFound: ['Такої сторінки немає'], backToHome: 'На головну', toggleColorMode: 'Тема', toggleSidebar: 'Меню', tip: 'Порада', warning: 'Увага', danger: 'Обережно',
      },
      '/en/': { selectLanguageName: 'English', selectLanguageText: 'Language', navbar: navbar('/en/', en), sidebar: sidebar('/en/', en) },
    },
  }),
  plugins: [
    searchPlugin({ locales: { '/': { placeholder: 'Пошук' }, '/en/': { placeholder: 'Search' } }, maxSuggestions: 10 }),
  ],
})
