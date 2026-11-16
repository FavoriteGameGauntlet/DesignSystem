<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'

// Only the repository's own README files are rendered here.
const props = defineProps<{ source: string }>()
const html = computed(() => marked.parse(props.source, { async: false }))
</script>

<template>
	<div class="md" v-html="html" />
</template>

<style scoped>
.md { font: var(--type-body); color: var(--text-body); max-width: 760px; }
.md :deep(h1) { font: var(--type-h1); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); margin: 0 0 var(--space-4); }
.md :deep(h2) { font: var(--type-h3); text-transform: uppercase; letter-spacing: var(--tracking-display); color: var(--text-strong); margin: var(--space-8) 0 var(--space-3); }
.md :deep(h3) { font: var(--type-h4); color: var(--text-strong); margin: var(--space-6) 0 var(--space-2); }
.md :deep(p), .md :deep(ul), .md :deep(ol) { margin: 0 0 var(--space-3); }
.md :deep(li) { margin: 0 0 var(--space-1); }
.md :deep(code) { font: var(--type-mono); padding: 1px 5px; background: var(--surface-sunken); border-radius: var(--radius-xs); }
.md :deep(pre) { margin: 0 0 var(--space-3); padding: var(--space-3) var(--space-4); overflow-x: auto; background: var(--surface-sunken); border-radius: var(--radius-md); }
.md :deep(pre code) { padding: 0; background: none; }
.md :deep(table) { width: 100%; margin: 0 0 var(--space-4); border-collapse: collapse; font: var(--type-body-sm); }
.md :deep(th) { text-align: left; font: var(--type-label); letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--text-muted); }
.md :deep(th), .md :deep(td) { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--border-subtle); vertical-align: top; }
.md :deep(a) { color: var(--text-strong); }
</style>
