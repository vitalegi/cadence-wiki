import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

// La wiki pubblica di Cadence. Le pagine (cartella `wiki/<lingua>/<versione>/`) le genera `pnpm wiki` nel repository
// `cadence`: qui non si scrive a mano nulla. Il sorgente è solo `wiki/`: i documenti interni (`sviluppo/`, ...) non
// vengono pubblicati.

const wikiDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const LANGS = ['it', 'en'] as const
type Lang = (typeof LANGS)[number]

const FAMILIES: Record<Lang, string> = { it: 'famiglie', en: 'families' }
const TEXTS: Record<Lang, { versions: string; description: string }> = {
  it: { versions: 'Versione', description: 'Anagrafica di Cadence: famiglie, forme, mosse, passive, titoli e piani.' },
  en: { versions: 'Version', description: 'Cadence reference: families, forms, moves, passives, titles and floors.' },
}

const compare = (a: string, b: string): number => {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff !== 0) return diff
  }
  return 0
}

/** Le versioni presenti per una lingua, dalla più recente. */
function versionsOf(lang: Lang): string[] {
  const dir = join(wikiDir, lang)
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d+\.\d+\.\d+$/.test(entry.name))
    .map((entry) => entry.name)
    .sort(compare)
    .reverse()
}

/** La barra laterale di ogni versione, già scritta dal generatore (`sidebar.json`). */
function sidebarOf(lang: Lang) {
  return Object.fromEntries(
    versionsOf(lang).map((version) => [
      `/${lang}/${version}/`,
      JSON.parse(readFileSync(join(wikiDir, lang, version, 'sidebar.json'), 'utf8')),
    ]),
  )
}

const locale = (lang: Lang) => ({
  label: lang === 'it' ? 'Italiano' : 'English',
  lang,
  link: `/${lang}/`,
  description: TEXTS[lang].description,
  themeConfig: {
    nav: [
      {
        text: TEXTS[lang].versions,
        items: versionsOf(lang).map((version, index) => ({
          text: index === 0 ? `${version} ★` : version,
          link: `/${lang}/${version}/${FAMILIES[lang]}/`,
        })),
      },
    ],
    sidebar: sidebarOf(lang),
    outline: { level: [2, 3] } as const,
  },
})

export default defineConfig({
  title: 'Cadence',
  base: process.env.WIKI_BASE ?? '/cadence-wiki/',
  cleanUrls: true,
  lastUpdated: false,
  // `pnpm wiki` scrive anche `sidebar.json` accanto alle pagine: non è una pagina
  srcExclude: ['**/sidebar.json'],
  locales: { it: locale('it'), en: locale('en') },
  themeConfig: { search: { provider: 'local' } },
})
