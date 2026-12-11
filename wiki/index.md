---
title: Cadence
---

<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
onMounted(() => {
  const target = navigator.language.toLowerCase().startsWith('it') ? '/it/0.29.1/famiglie/' : '/en/0.29.1/families/'
  window.location.replace(withBase(target))
})
</script>

# Cadence

- [Italiano](/it/0.29.1/famiglie/)
- [English](/en/0.29.1/families/)
