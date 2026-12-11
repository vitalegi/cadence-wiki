<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

// Cambio lingua alla stessa pagina: le cartelle delle sezioni hanno nomi diversi nelle due lingue.
const SECTIONS: Record<string, string> = {
  famiglie: 'families',
  mosse: 'moves',
  passive: 'passives',
  titoli: 'titles',
  piani: 'floors',
  novita: 'news',
}
const INVERSE = Object.fromEntries(Object.entries(SECTIONS).map(([it, en]) => [en, it]))

const { page } = useData()

const other = computed(() => {
  // `relativePath` non dipende dalla base del sito: `it/0.28.0/famiglie/goblin/index.md`
  const path = `/${page.value.relativePath.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')}`
  const match = path.match(/^\/(it|en)(\/.*)?$/)
  if (!match) return undefined
  const lang = match[1]
  const target = lang === 'it' ? 'en' : 'it'
  const map = lang === 'it' ? SECTIONS : INVERSE
  const parts = (match[2] ?? '/').split('/') // ['', versione, sezione, ...]
  if (parts[2]) parts[2] = map[parts[2]] ?? parts[2]
  return { label: target === 'it' ? 'Italiano' : 'English', href: withBase(`/${target}${parts.join('/')}`) }
})
</script>

<template>
  <a v-if="other" class="lang-switch" :href="other.href">{{ other.label }}</a>
</template>

<style scoped>
.lang-switch {
  margin-left: 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.lang-switch:hover {
  color: var(--vp-c-brand-1);
}
</style>
