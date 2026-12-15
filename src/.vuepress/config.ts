import { viteBundler } from '@vuepress/bundler-vite'
import { searchPlugin } from '@vuepress/plugin-search'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

const hostname = 'https://docs.passtuck.com'
const imports = ['bitwarden', '1password', 'lastpass', 'chrome', 'edge', 'firefox', 'safari', 'proton-pass', 'keepass', 'dashlane', 'nordpass']

const sidebar = (p: string, t: Record<string, string>) => [
  { text: t.start, children: [`${p}guide/`, `${p}guide/start.md`] },
  { text: t.vault, children: [`${p}vault/folders.md`, `${p}vault/items.md`, `${p}vault/requests.md`, `${p}vault/report.md`, `${p}vault/trash.md`] },
  { text: t.team, children: [`${p}team/members.md`, `${p}team/roles.md`, `${p}team/access.md`, `${p}team/approvals.md`, `${p}team/log.md`, `${p}team/settings.md`] },
  { text: t.account, children: [`${p}account/two-factor.md`, `${p}account/unlock.md`, `${p}account/recovery.md`, `${p}account/sessions.md`, `${p}account/profile.md`] },
  { text: t.apps, children: [`${p}apps/web.md`, `${p}apps/desktop.md`, `${p}apps/extension.md`, `${p}apps/telegram.md`] },
  { text: t.import, collapsible: true, children: [`${p}import/`, `${p}import/export.md`, ...imports.map(s => `${p}import/${s}.md`)] },
  { text: t.more, children: [`${p}security/`, `${p}plans.md`, `${p}faq.md`, `${p}open-source.md`] },
]

const navbar = (p: string, t: Record<string, string>) => [
  { text: t.start, link: `${p}guide/start.html` },
  { text: t.team, link: `${p}team/members.html` },
  { text: t.security, link: `${p}security/` },
  { text: t.import, link: `${p}import/` },
  { text: t.faq, link: `${p}faq.html` },
  { text: 'passtuck.com', link: p === '/' ? 'https://passtuck.com' : 'https://passtuck.com/en' },
]

const uk = { start: 'Початок', vault: 'Сховище', team: 'Команда', account: 'Акаунт і безпека', apps: 'Застосунки', import: 'Імпорт і експорт', more: 'Інше', security: 'Безпека', faq: 'Питання' }
const en = { start: 'Get started', vault: 'Vault', team: 'Team', account: 'Account and security', apps: 'Apps', import: 'Import and export', more: 'More', security: 'Security', faq: 'FAQ' }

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
    editLink: true,
    docsRepo: 'https://github.com/passtuck/docs',
    docsBranch: 'main',
    docsDir: 'src',
    themePlugins: {
      seo: { canonical: hostname, fallBackImage: `${hostname}/og.png`, author: { name: 'Passtuck', url: 'https://passtuck.com' } },
      sitemap: {},
    },
    locales: {
      '/': {
        selectLanguageName: 'Українська', selectLanguageText: 'Мова', navbar: navbar('/', uk), sidebar: sidebar('/', uk),
        lastUpdatedText: 'Оновлено', editLinkText: 'Редагувати сторінку на GitHub', prev: 'Назад', next: 'Далі', notFound: ['Такої сторінки немає'], backToHome: 'На головну', toggleColorMode: 'Тема', toggleSidebar: 'Меню', tip: 'Порада', warning: 'Увага', danger: 'Обережно',
      },
      '/en/': { editLinkText: 'Edit this page on GitHub', selectLanguageName: 'English', selectLanguageText: 'Language', navbar: navbar('/en/', en), sidebar: sidebar('/en/', en) },
    },
  }),
  plugins: [
    searchPlugin({ locales: { '/': { placeholder: 'Пошук' }, '/en/': { placeholder: 'Search' } }, maxSuggestions: 10 }),
  ],
})
