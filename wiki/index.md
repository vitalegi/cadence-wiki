---
title: Cadence
---

<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
onMounted(() => {
  const target = navigator.language.toLowerCase().startsWith('it') ? '/it/0.47.5/famiglie/' : '/en/0.47.5/families/'
  window.location.replace(withBase(target))
})
</script>

# Cadence

- [Italiano](/it/0.47.5/famiglie/)
- [English](/en/0.47.5/families/)
